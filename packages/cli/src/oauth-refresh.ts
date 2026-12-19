import {
  CLI_OAUTH_CLIENT_ID,
  DeviceRoutes,
  PUBLIC_SERVICE_ADDRESSING,
  stationOrigin,
} from '@sweet.beats/routes';
import type { StationSlug } from '@sweet.beats/db';
import { toEpochMs } from '@sweet.beats/types';
import { parseArgs } from 'node:util';
import { Result } from 'effect';
import isNil from 'lodash/isNil.js';
import { contextFlagsOf, type Call, type Command, type Deps } from './command.ts';
import { resolveTarget } from './context.ts';
import { LOCK_WAIT_MS, REFRESH_TIMEOUT_MS } from './lock.ts';
import { answerOf } from './oauth-token.ts';
import type { Credential } from './store.ts';

// A stored OAuth credential has an access token that lasts an hour. Before a
// command runs, one that is expired or within a minute of it is traded for a
// new one at the token endpoint.
//
// The server rotates the refresh token on every use and revokes the whole
// family if an old one is presented again. So the new pair is written to the
// store *before* the command reads its credential, which is the order
// `resolveContext` gives it by itself: this step only writes, and the command
// then resolves its token from the store. A write that fails is reported, not
// carried past: the old refresh token is already spent, and a command that went
// on with the new access token alone would leave the next run with nothing.

const MARGIN_MS = 60_000;
const INTERRUPTED = 130;

// Commands that do not present a credential, or that replace it.
const WITHOUT_REFRESH = new Set(['login', 'logout', 'use']);

// A passthrough command parses its own arguments, so the three flags that
// name the station and its credential are read from the line leniently.
const flagsOfLine = (argv: readonly string[]) => {
  const { values } = parseArgs({
    args: [...argv],
    options: {
      station: { type: 'string' },
      origin: { type: 'string' },
      token: { type: 'string' },
    },
    strict: false,
  });
  const text = (value: unknown): string | undefined =>
    typeof value === 'string' ? value : undefined;
  return { station: text(values.station), origin: text(values.origin), token: text(values.token) };
};

const expiredMessage = (station: string): string =>
  `the login for ${station} has expired. Run: sweetbeats login --station ${station}`;

const remainingOf = (credential: Credential, deps: Deps): number =>
  isNil(credential.expiresAt)
    ? Infinity
    : toEpochMs(credential.expiresAt) - toEpochMs(deps.clock());

// With the lock held: what the store holds now, which another process may have
// renewed while this one waited. If it has, there is nothing to send. `null`
// when the command may go on, otherwise the exit code it ends with.
const renew = async (deps: Deps, station: StationSlug, origin: string): Promise<number | null> => {
  const stored = await deps.stores.credentials.get(station);
  if (
    isNil(stored) ||
    stored.kind !== 'oauth' ||
    isNil(stored.refreshToken) ||
    isNil(stored.expiresAt)
  ) {
    return null;
  }
  const remaining = remainingOf(stored, deps);
  if (remaining > MARGIN_MS) {
    return null;
  }
  const answer = await answerOf(
    { ...deps, signal: AbortSignal.any([deps.signal, AbortSignal.timeout(REFRESH_TIMEOUT_MS)]) },
    `${origin}${DeviceRoutes.token}`,
    {
      grant_type: 'refresh_token',
      refresh_token: stored.refreshToken,
      client_id: CLI_OAUTH_CLIENT_ID,
    },
  );
  if (answer.kind === 'unreachable') {
    // Not an answer about the credential: an access token that has not yet
    // expired is still good, so the command goes on with it.
    if (remaining > 0) {
      return null;
    }
    deps.out.stderr(`sweetbeats: could not reach ${origin} to renew the login: ${answer.reason}`);
    return 1;
  }
  if (answer.kind === 'failure') {
    if (answer.failure?.error === 'invalid_grant') {
      deps.out.stderr(`sweetbeats: ${expiredMessage(station)}`);
      return 1;
    }
    deps.out.stderr(
      `sweetbeats: could not renew the login for ${station} (status ${answer.status}${isNil(answer.failure) ? '' : `, ${answer.failure.description ?? answer.failure.error}`})`,
    );
    return 1;
  }
  const { tokens } = answer;
  try {
    await deps.stores.credentials.put(station, {
      kind: 'oauth',
      token: tokens.access,
      // The provider rotates it on every use; one that is absent is still valid.
      refreshToken: tokens.refresh ?? stored.refreshToken,
      expiresAt: tokens.expiresAt,
    });
  } catch (error) {
    deps.out.stderr(
      `sweetbeats: renewed the login for ${station} but could not save it (${error instanceof Error ? error.message : `${error}`}). The old login no longer works. Run: sweetbeats login --station ${station}`,
    );
    return 1;
  }
  return null;
};

// `null` when the command may go on, otherwise the exit code it ends with.
export const refreshBeforeRun = async (
  command: Command,
  call: Call,
  deps: Deps,
): Promise<number | null> => {
  const [first] = command.words;
  if (isNil(first) || WITHOUT_REFRESH.has(first)) {
    return null;
  }
  const flags = command.passthrough ? flagsOfLine(call.argv) : contextFlagsOf(call);
  // A token given on the line or in the environment is what the command uses.
  if (!isNil(flags.token ?? deps.env['SWEETBEATS_TOKEN'])) {
    return null;
  }
  const target = await resolveTarget(flags, deps.env, deps.stores.config);
  if (Result.isFailure(target)) {
    return null;
  }
  const { station } = target.success;
  const stored = await deps.stores.credentials.get(station);
  if (
    isNil(stored) ||
    stored.kind !== 'oauth' ||
    isNil(stored.refreshToken) ||
    isNil(stored.expiresAt)
  ) {
    return null;
  }
  if (remainingOf(stored, deps) > MARGIN_MS) {
    return null;
  }

  const origin = target.success.origin ?? stationOrigin(PUBLIC_SERVICE_ADDRESSING, station);
  // One process renews at a time: the server ends the login if a refresh token
  // it already rotated is presented again (`lock.ts`).
  const locked = await deps.stores.credentials.exclusively(deps, () =>
    renew(deps, station, origin),
  );
  if (locked.kind === 'interrupted') {
    return INTERRUPTED;
  }
  if (locked.kind === 'busy') {
    // The holder is still at it. An access token that has not yet expired is
    // good, so the command goes on with it.
    if (remainingOf(stored, deps) > 0) {
      return null;
    }
    deps.out.stderr(
      `sweetbeats: another sweetbeats process has been renewing the login for ${station} for more than ${LOCK_WAIT_MS / 1000} seconds. Run the command again`,
    );
    return 1;
  }
  return locked.value;
};
