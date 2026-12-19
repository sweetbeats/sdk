import type { Track } from '@sweet.beats/db';
import { Uuid } from '@sweet.beats/types';
import { Option, Schema } from 'effect';
import isNil from 'lodash/isNil.js';

// The slice of the SDK's event feed this reads.
export type FeedEvent = { readonly name: string; readonly data: unknown };
export type Feed = AsyncIterable<FeedEvent> & { readonly close: () => void };

export type TrackStatus = { readonly ready: boolean; readonly error: string | null };

type Settled =
  | { readonly state: 'ready' }
  | { readonly state: 'failed'; readonly reason: string }
  | { readonly state: 'timeout' };

export type Readiness = {
  readonly wait: (trackId: Uuid<Track>, timeoutMs: number) => Promise<Settled>;
  readonly close: () => void;
};

const decodeEventData = Schema.decodeUnknownOption(
  Schema.Struct({ trackId: Uuid<Track>(), error: Schema.optional(Schema.String) }),
);

const messageOf = (error: unknown): string =>
  error instanceof Error ? error.message : String(error);

// Answers "is this track playable yet" from the event feed: `track.ready` and
// `track.failed` are moments the station announces, so no read is repeated on
// a timer.
//
// The feed must be opened before the first upload. Two reads of the row
// (`status`) cover what an event cannot: a track that was already cut when
// `wait` started, and one that never announced within the timeout. Only
// `ready` is trusted from the first read, because a failure stamped by an
// earlier attempt stays on the row until a cut succeeds.
export const watchReadiness = (
  feed: Feed,
  status: (trackId: Uuid<Track>) => Promise<TrackStatus>,
): Readiness => {
  const settled = new Map<Uuid<Track>, Settled>();
  const waiting = new Map<Uuid<Track>, (outcome: Settled) => void>();
  const feedEnded: { reason: string | null } = { reason: null };

  const settle = (trackId: Uuid<Track>, outcome: Settled): void => {
    const waiter = waiting.get(trackId);
    if (isNil(waiter)) {
      settled.set(trackId, outcome);
      return;
    }
    waiting.delete(trackId);
    waiter(outcome);
  };

  void (async (): Promise<void> => {
    try {
      for await (const event of feed) {
        const data = decodeEventData(event.data);
        if (
          Option.isNone(data) ||
          (event.name !== 'track.ready' && event.name !== 'track.failed')
        ) {
          continue;
        }
        settle(
          data.value.trackId,
          event.name === 'track.ready'
            ? { state: 'ready' }
            : {
                state: 'failed',
                reason: data.value.error ?? 'the station could not cut the track',
              },
        );
      }
    } catch (error) {
      feedEnded.reason = `the event feed ended: ${messageOf(error)}`;
      const reason = feedEnded.reason;
      waiting.forEach((waiter) => waiter({ state: 'failed', reason }));
      waiting.clear();
    }
  })();

  const wait = async (trackId: Uuid<Track>, timeoutMs: number): Promise<Settled> => {
    const early = settled.get(trackId);
    if (!isNil(early)) {
      return early;
    }
    if (!isNil(feedEnded.reason)) {
      return { state: 'failed', reason: feedEnded.reason };
    }
    if ((await status(trackId)).ready) {
      return { state: 'ready' };
    }
    const announced = settled.get(trackId);
    if (!isNil(announced)) {
      return announced;
    }
    const outcome = await new Promise<Settled>((resolve) => {
      const timer = setTimeout(() => {
        waiting.delete(trackId);
        resolve({ state: 'timeout' });
      }, timeoutMs);
      waiting.set(trackId, (result) => {
        clearTimeout(timer);
        resolve(result);
      });
    });
    if (outcome.state !== 'timeout') {
      return outcome;
    }
    const last = await status(trackId);
    return last.ready
      ? { state: 'ready' }
      : isNil(last.error)
        ? outcome
        : { state: 'failed', reason: last.error };
  };

  return {
    wait,
    close: feed.close,
  };
};
