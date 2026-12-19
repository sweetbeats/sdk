import type { Track } from '@sweet.beats/db';
import { StationSlug } from '@sweet.beats/db';
import { Timestamp, Uuid } from '@sweet.beats/types';
import { Schema } from 'effect';
import { ContentHash } from './hash.ts';

export const MANIFEST_FILE = '.sweetbeats-uploads.json';

// How far a file got. `registered` and `uploaded` are the states a run can die
// in; a rerun resumes those to the same track rather than registering a second.
export const EntryState = ['registered', 'uploaded', 'ready', 'failed'] as const;
export type EntryState = (typeof EntryState)[number];

const entrySchema = Schema.Struct({
  sha256: ContentHash,
  bytes: Schema.Int,
  trackId: Uuid<Track>(),
  state: Schema.Literals(EntryState),
  at: Timestamp,
});

export type ManifestEntry = typeof entrySchema.Type;

// What landed, per station, keyed by the file's path relative to the folder.
// Per station so the same folder can feed two of them.
const manifestSchema = Schema.Struct({
  version: Schema.Literal(1),
  stations: Schema.Record(StationSlug, Schema.Record(Schema.String, entrySchema)),
});

export type Manifest = typeof manifestSchema.Type;
export type StationEntries = Manifest['stations'][StationSlug];

export const emptyManifest: Manifest = { version: 1, stations: {} };

const decodeManifest = Schema.decodeUnknownResult(Schema.fromJsonString(manifestSchema));
const encodeManifest = Schema.encodeSync(Schema.fromJsonString(manifestSchema, { space: 2 }));

// An absent file is an empty manifest. A file that is present and does not
// decode is an error carrying the schema's own message: treating it as empty
// would upload everything again.
export const parseManifest = (text: string | null): Manifest => {
  if (text === null) {
    return emptyManifest;
  }
  const decoded = decodeManifest(text);
  if (decoded._tag === 'Failure') {
    throw new Error(
      `${MANIFEST_FILE} is not a manifest this version reads: ${String(decoded.failure)}`,
    );
  }
  return decoded.success;
};

export const serializeManifest = (manifest: Manifest): string => `${encodeManifest(manifest)}\n`;

export const entriesFor = (manifest: Manifest, station: StationSlug): StationEntries =>
  manifest.stations[station] ?? {};

export const withEntry = (
  manifest: Manifest,
  station: StationSlug,
  path: string,
  entry: ManifestEntry,
): Manifest => ({
  ...manifest,
  stations: {
    ...manifest.stations,
    [station]: { ...entriesFor(manifest, station), [path]: entry },
  },
});
