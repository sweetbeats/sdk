import { toEpochMs, type Timestamp } from '@sweet.beats/types';
import { Option, Schema } from 'effect';

// An advisory lock around a read-modify-write of `credentials.json`, shared by
// every `sweetbeats` process of one person.
//
// The station rotates a refresh token on every use and treats a rotated one
// presented a second time as theft, ending the whole login. Two processes that
// find the access token near expiry (a shell loop, a cron job and a terminal)
// would each present the same refresh token. The lock makes one of them renew
// while the others wait, then read what it wrote.
//
// The lock is a file created exclusively (`LockPort.create`) holding who made it
// and when. A process that dies while holding it leaves the file, so a lock
// older than `LOCK_STALE_MS` is broken by whoever finds it. The holder's own work
// is one request that gives up after `REFRESH_TIMEOUT_MS`, well inside that, so
// a live holder is never judged stale.

export const LOCK_STALE_MS = 15_000;
export const LOCK_WAIT_MS = 20_000;
export const REFRESH_TIMEOUT_MS = 10_000;
const POLL_MS = 100;

// Where the lock lives. Behind a port, beside the store's other files, so the
// logic runs in a test with no disk.
export type LockPort = {
  // A label for the process that holds it, written into the lock for a person
  // who finds one left behind.
  readonly owner: string;
  // Creates the lock holding `text` and answers `true`, or answers `false` when
  // one already exists. Must be atomic: of two callers, one gets `true`.
  readonly create: (text: string) => Promise<boolean>;
  readonly read: () => Promise<string | null>;
  readonly remove: () => Promise<void>;
};

export type Waiting = {
  readonly clock: () => Timestamp;
  readonly sleep: (milliseconds: number, signal: AbortSignal) => Promise<boolean>;
  readonly signal: AbortSignal;
};

export type Locked<A> =
  | { readonly kind: 'done'; readonly value: A }
  // Another process held it for the whole wait.
  | { readonly kind: 'busy' }
  | { readonly kind: 'interrupted' };

const claimSchema = Schema.fromJsonString(
  Schema.Struct({ owner: Schema.String, token: Schema.String, at: Schema.String }),
);

// When a lock was made, or `null` for text that is not a claim (a file another
// program made, or one read while it was still being written).
const madeAt = (text: string): number | null =>
  Option.match(Schema.decodeUnknownOption(claimSchema)(text), {
    onNone: () => null,
    onSome: (claim) => {
      const at = Date.parse(claim.at);
      return Number.isNaN(at) ? null : at;
    },
  });

const isStale = (text: string, now: number, waitStarted: number): boolean => {
  const at = madeAt(text);
  // Text with no time in it is judged by how long this process has been looking
  // at a lock, which is the only clock it has for it.
  return now - (at ?? waitStarted) > LOCK_STALE_MS;
};

// Made at each attempt, so the time in a lock is when it was taken and not when
// its taker began to wait.
const claimText = (port: LockPort, token: string, now: Timestamp): string =>
  Schema.encodeSync(claimSchema)({ owner: port.owner, token, at: now });

const attempt = async <A>(
  port: LockPort,
  waiting: Waiting,
  waitStarted: number,
  token: string,
  run: () => Promise<A>,
): Promise<Locked<A>> => {
  const text = claimText(port, token, waiting.clock());
  if (await port.create(text)) {
    try {
      return { kind: 'done', value: await run() };
    } finally {
      // Only a lock still ours: one broken as stale and retaken is somebody
      // else's now. Failing to release is not worth failing the run for; the
      // lock expires.
      await port
        .read()
        .then((held) => (held === text ? port.remove() : undefined))
        .catch(() => undefined);
    }
  }
  const held = await port.read();
  const now = toEpochMs(waiting.clock());
  if (held !== null && isStale(held, now, waitStarted)) {
    // Re-read before removing, so a lock that was broken and retaken in the
    // meantime is not removed from under its new holder. The window that is left
    // is two processes breaking the same dead lock in the same instant.
    await port.read().then((again) => (again === held ? port.remove() : undefined));
    return attempt(port, waiting, waitStarted, token, run);
  }
  if (now - waitStarted >= LOCK_WAIT_MS) {
    return { kind: 'busy' };
  }
  if (!(await waiting.sleep(POLL_MS, waiting.signal))) {
    return { kind: 'interrupted' };
  }
  return attempt(port, waiting, waitStarted, token, run);
};

export const withLock = <A>(
  port: LockPort,
  waiting: Waiting,
  run: () => Promise<A>,
): Promise<Locked<A>> =>
  attempt(port, waiting, toEpochMs(waiting.clock()), globalThis.crypto.randomUUID(), run);
