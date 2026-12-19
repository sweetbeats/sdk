import type { Track } from '@sweet.beats/db';
import { createClient, uploadTrackAudio, type SweetBeatsConfig } from '@sweet.beats/sdk';
import type { Isrc, MediaType, Uuid } from '@sweet.beats/types';
import isNil from 'lodash/isNil.js';
import type { LibraryTrack } from './plan.ts';
import type { Feed, TrackStatus } from './readiness.ts';

export type Registration = {
  readonly title: string;
  readonly artist: string | null;
  readonly album: string | null;
  readonly isrc: Isrc | null;
  readonly label: string | null;
  readonly composer: string | null;
  readonly durationMs: number;
};

// The calls a batch upload makes on a station, and nothing else. The runner
// takes this rather than the SDK client so it can be driven without a network.
export type Remote = {
  readonly library: () => Promise<readonly LibraryTrack[]>;
  readonly register: (input: Registration) => Promise<Uuid<Track>>;
  readonly update: (trackId: Uuid<Track>, input: Registration) => Promise<void>;
  readonly setTags: (trackId: Uuid<Track>, tags: readonly string[]) => Promise<void>;
  readonly upload: (trackId: Uuid<Track>, body: Blob, contentType: MediaType) => Promise<void>;
  readonly status: (trackId: Uuid<Track>) => Promise<TrackStatus>;
  readonly feed: () => Feed;
};

const PAGE_SIZE = 500;

export const sdkRemote = (config: SweetBeatsConfig): Remote => {
  const client = createClient(config);
  return {
    library: async () => {
      const rows = await Array.fromAsync(
        client.paginate(client.library.tracks, {
          query: { fields: ['id', 'title', 'artist', 'durationMs', 'tags'], limit: PAGE_SIZE },
        }),
      );
      return rows.map((row) => ({
        id: row.id,
        title: row.title,
        artist: row.artist ?? null,
        durationMs: row.durationMs,
        tags: row.tags,
      }));
    },
    register: async (input) => (await client.library.createTrack({ payload: input })).id,
    update: async (trackId, input) => {
      // A file with no ISRC, label or composer in its tags says nothing about
      // the track, so only what the tags do carry overwrites what the library holds.
      const { isrc, label, composer, ...rest } = input;
      await client.library.updateTrack({
        params: { trackId },
        payload: {
          ...rest,
          ...(isrc === null ? {} : { isrc }),
          ...(label === null ? {} : { label }),
          ...(composer === null ? {} : { composer }),
        },
      });
    },
    setTags: async (trackId, tags) => {
      await client.library.setTags({ params: { trackId }, payload: { tags } });
    },
    upload: (trackId, body, contentType) =>
      uploadTrackAudio(config, { trackId, body, contentType }),
    status: async (trackId) => {
      const track = await client.library.get({ params: { trackId } });
      return {
        ready: !isNil(track.manifestKey) && !isNil(track.segmentedAt),
        error: track.segmentError ?? null,
      };
    },
    feed: () => client.events({ types: ['track.ready', 'track.failed'] }),
  };
};
