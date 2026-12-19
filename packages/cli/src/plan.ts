import type { Track } from '@sweet.beats/db';
import type { Uuid } from '@sweet.beats/types';
import head from 'lodash/head.js';
import isNil from 'lodash/isNil.js';
import type { ContentHash } from './hash.ts';
import type { Inspection } from './inspect.ts';
import type { StationEntries } from './manifest.ts';

// What the station's library lists of a track: the fields the duplicate check
// reads, and the tags a replacement keeps.
export type LibraryTrack = {
  readonly id: Uuid<Track>;
  readonly title: string;
  readonly artist: string | null;
  readonly durationMs: number;
  readonly tags: readonly string[];
};

// What a library match does to a file: `refuse` stops the run before anything
// is written, `skip` leaves the file out, `replace` puts the file's audio on
// the existing track.
export const DuplicatePolicy = ['refuse', 'skip', 'replace'] as const;
export type DuplicatePolicy = (typeof DuplicatePolicy)[number];

export type Candidate = { readonly path: string; readonly inspection: Inspection };

export type PlanItem = Candidate &
  (
    | { readonly action: 'upload' }
    | { readonly action: 'resume'; readonly trackId: Uuid<Track> }
    | {
        readonly action: 'replace';
        readonly trackId: Uuid<Track>;
        readonly keepTags: readonly string[];
      }
    | { readonly action: 'skip-landed'; readonly trackId: Uuid<Track> }
    | { readonly action: 'skip-duplicate'; readonly of: string }
    | { readonly action: 'refuse-duplicate'; readonly of: string }
  );

// The tolerance either side of a stated duration. Two rips of one track rarely
// land on the same millisecond, so the console's check (and this one) matches
// on title alone, and on artist plus duration within this window.
const DUPLICATE_DURATION_TOLERANCE_MS = 1000;

const lower = (text: string): string => text.trim().toLowerCase();

const matchesTrack = (row: LibraryTrack, inspection: Inspection): boolean => {
  const artist = inspection.artist?.trim() ?? '';
  return (
    lower(row.title) === lower(inspection.title) ||
    (artist !== '' &&
      row.artist === artist &&
      Math.abs(row.durationMs - inspection.durationMs) <= DUPLICATE_DURATION_TOLERANCE_MS)
  );
};

export type PlanInput = {
  readonly entries: StationEntries;
  readonly library: readonly LibraryTrack[];
  readonly policy: DuplicatePolicy;
};

type Planned = {
  readonly items: ReadonlyArray<PlanItem>;
  readonly firstOfContent: ReadonlyMap<ContentHash, string>;
};

const planOne = (input: PlanInput, soFar: Planned, candidate: Candidate): PlanItem => {
  const { path, inspection } = candidate;
  const landed = input.entries[path];
  if (!isNil(landed) && landed.sha256 === inspection.sha256) {
    return landed.state === 'ready'
      ? { ...candidate, action: 'skip-landed', trackId: landed.trackId }
      : { ...candidate, action: 'resume', trackId: landed.trackId };
  }
  const sameBytes = soFar.firstOfContent.get(inspection.sha256);
  if (!isNil(sameBytes)) {
    return { ...candidate, action: 'skip-duplicate', of: sameBytes };
  }
  const matches = input.library.filter((row) => matchesTrack(row, inspection));
  const match = head(matches);
  if (isNil(match)) {
    return { ...candidate, action: 'upload' };
  }
  const label = `${match.title}${isNil(match.artist) ? '' : ` by ${match.artist}`}`;
  return input.policy === 'replace'
    ? { ...candidate, action: 'replace', trackId: match.id, keepTags: match.tags }
    : {
        ...candidate,
        action: input.policy === 'skip' ? 'skip-duplicate' : 'refuse-duplicate',
        of: label,
      };
};

// Decides, file by file in the order given, what a run does with each: upload
// it new, resume a track an interrupted run registered, replace an existing
// track's audio, or leave it. Pure: the library, the manifest and the policy
// arrive as values.
export const planUploads = (candidates: readonly Candidate[], input: PlanInput): PlanItem[] =>
  candidates
    .reduce<Planned>(
      (soFar, candidate) => {
        const item = planOne(input, soFar, candidate);
        const claims = !(item.action === 'skip-duplicate' || item.action === 'refuse-duplicate');
        return {
          items: [...soFar.items, item],
          firstOfContent:
            claims && !soFar.firstOfContent.has(candidate.inspection.sha256)
              ? new Map(soFar.firstOfContent).set(candidate.inspection.sha256, candidate.path)
              : soFar.firstOfContent,
        };
      },
      { items: [], firstOfContent: new Map() },
    )
    .items.slice();
