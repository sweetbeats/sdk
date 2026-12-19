import type { StationSlug } from '@sweet.beats/db';
import type { Timestamp, Uuid } from '@sweet.beats/types';
import type { Track } from '@sweet.beats/db';
import isEmpty from 'lodash/isEmpty.js';
import isNil from 'lodash/isNil.js';
import type { UploadOptions } from './args.ts';
import type { FileKind } from './audio.ts';
import type { Inspection } from './inspect.ts';
import {
  entriesFor,
  parseManifest,
  serializeManifest,
  withEntry,
  type EntryState,
  type StationEntries,
} from './manifest.ts';
import { planUploads, type Candidate, type LibraryTrack, type PlanItem } from './plan.ts';
import { mapBounded } from './pool.ts';
import { watchReadiness, type Readiness } from './readiness.ts';
import type { Registration, Remote } from './remote.ts';

type ListedFile = { readonly path: string; readonly kind: FileKind };

// The local side: the folder and the manifest in it. The runner takes this
// rather than `node:fs` so a run can be driven against a table of files.
export type FilePort = {
  readonly list: (folder: string) => Promise<readonly ListedFile[]>;
  readonly inspect: (folder: string, path: string) => Promise<Inspection>;
  readonly blob: (folder: string, path: string) => Promise<Blob>;
  readonly readManifest: (folder: string) => Promise<string | null>;
  readonly writeManifest: (folder: string, text: string) => Promise<void>;
};

export type Output = {
  readonly stdout: (line: string) => void;
  readonly stderr: (line: string) => void;
  // Bytes to stdout exactly as given, no newline added, resolving once the
  // chunk is flushed so a reader that is slower than the station is waited for.
  readonly write: (chunk: Uint8Array) => Promise<void>;
};

export type UploadDeps = {
  readonly files: FilePort;
  // Null when there are no credentials, which only a dry run tolerates.
  readonly remote: Remote | null;
  readonly station: StationSlug | null;
  readonly out: Output;
  readonly clock: () => Timestamp;
};

// `ready`: the track is playable. `failed`: something went wrong, `reason`
// says what. `skipped`: nothing to do. `dry-run`: this is what would happen.
// `refused`: a duplicate stopped the run. `not-run`: the run stopped first.
const FileResult = ['ready', 'failed', 'skipped', 'dry-run', 'refused', 'not-run'] as const;
type FileResult = (typeof FileResult)[number];

type FileReport = {
  readonly path: string;
  readonly action: PlanItem['action'] | 'unreadable' | 'unsupported';
  readonly result: FileResult;
  readonly trackId?: Uuid<Track>;
  readonly title?: string;
  readonly artist?: string | null;
  readonly reason?: string;
};

export type UploadReport = {
  readonly dryRun: boolean;
  readonly summary: Readonly<Record<FileResult, number>>;
  readonly files: readonly FileReport[];
};

export type UploadOutcome = { readonly exitCode: number; readonly report: UploadReport };

const messageOf = (error: unknown): string =>
  error instanceof Error ? error.message : String(error);

const label = (item: Candidate): string => item.path;

const registrationOf = (inspection: Inspection): Registration => ({
  title: inspection.title,
  artist: inspection.artist,
  album: inspection.album,
  isrc: inspection.isrc,
  label: inspection.label,
  composer: inspection.composer,
  durationMs: inspection.durationMs,
});

const summarize = (files: readonly FileReport[]): UploadReport['summary'] => ({
  ready: files.filter((file) => file.result === 'ready').length,
  failed: files.filter((file) => file.result === 'failed').length,
  skipped: files.filter((file) => file.result === 'skipped').length,
  'dry-run': files.filter((file) => file.result === 'dry-run').length,
  refused: files.filter((file) => file.result === 'refused').length,
  'not-run': files.filter((file) => file.result === 'not-run').length,
});

const describeItem = (item: PlanItem): string => {
  switch (item.action) {
    case 'upload':
      return 'upload as a new track';
    case 'resume':
      return `resume track ${item.trackId}`;
    case 'replace':
      return `replace the audio of track ${item.trackId}`;
    case 'skip-landed':
      return 'already uploaded (in the manifest)';
    case 'skip-duplicate':
      return `duplicate of ${item.of}`;
    case 'refuse-duplicate':
      return `duplicate of ${item.of}`;
  }
};

const reportOf = (item: PlanItem, result: FileResult, reason?: string): FileReport => ({
  path: item.path,
  action: item.action,
  result,
  title: item.inspection.title,
  artist: item.inspection.artist,
  ...('trackId' in item ? { trackId: item.trackId } : {}),
  ...(isNil(reason) ? {} : { reason }),
});

const dryRunReport = (item: PlanItem): FileReport => {
  switch (item.action) {
    case 'upload':
    case 'resume':
    case 'replace':
      return reportOf(item, 'dry-run', describeItem(item));
    case 'skip-landed':
    case 'skip-duplicate':
      return reportOf(item, 'skipped', describeItem(item));
    case 'refuse-duplicate':
      return reportOf(item, 'refused', describeItem(item));
  }
};

const text = (report: UploadReport): string[] => {
  const { summary } = report;
  const verb = report.dryRun ? 'would upload' : 'ready';
  const count = report.dryRun ? summary['dry-run'] : summary.ready;
  return [
    `${count} ${verb}, ${summary.skipped} skipped, ${summary.failed} failed` +
      (summary.refused > 0
        ? `, ${summary.refused} duplicate${summary.refused === 1 ? '' : 's'} refused`
        : '') +
      (summary['not-run'] > 0 ? `, ${summary['not-run']} not run` : ''),
  ];
};

const union = (left: readonly string[], right: readonly string[]): string[] => [
  ...new Set([...left, ...right]),
];

// Records a file's progress in the manifest. Writes are chained so two files
// finishing together cannot interleave, and each writes the whole current
// document: whichever lands last is the complete one.
const makeJournal = (
  deps: UploadDeps,
  folder: string,
  station: StationSlug,
  start: string | null,
) => {
  const state = { manifest: parseManifest(start), chain: Promise.resolve() };
  return {
    entries: (): StationEntries => entriesFor(state.manifest, station),
    record: (
      path: string,
      inspection: Inspection,
      trackId: Uuid<Track>,
      entryState: EntryState,
    ) => {
      state.manifest = withEntry(state.manifest, station, path, {
        sha256: inspection.sha256,
        bytes: inspection.bytes,
        trackId,
        state: entryState,
        at: deps.clock(),
      });
      const document = serializeManifest(state.manifest);
      state.chain = state.chain.then(() => deps.files.writeManifest(folder, document));
      return state.chain;
    },
    flushed: () => state.chain,
  };
};

type Journal = ReturnType<typeof makeJournal>;

type Lane = {
  readonly options: UploadOptions;
  readonly deps: UploadDeps;
  readonly remote: Remote;
  readonly journal: Journal;
  readonly readiness: Readiness;
  readonly progress: (line: string) => void;
};

type Settlement =
  | { readonly result: 'ready' }
  | { readonly result: 'failed'; readonly reason: string };

const settleRegistered = async (
  lane: Lane,
  item: Candidate,
  trackId: Uuid<Track>,
): Promise<Settlement> => {
  const { remote, journal, readiness, options, progress } = lane;
  const blob = await lane.deps.files.blob(options.folder, item.path);
  await remote.upload(trackId, blob, item.inspection.contentType);
  await journal.record(item.path, item.inspection, trackId, 'uploaded');
  progress(`${label(item)}: uploaded, waiting for the cut`);
  const settled = await readiness.wait(trackId, options.timeoutSeconds * 1000);
  if (settled.state === 'ready') {
    await journal.record(item.path, item.inspection, trackId, 'ready');
    progress(`${label(item)}: ready`);
    return { result: 'ready' };
  }
  await journal.record(item.path, item.inspection, trackId, 'failed');
  return {
    result: 'failed',
    reason:
      settled.state === 'failed'
        ? settled.reason
        : `not ready after ${options.timeoutSeconds} seconds`,
  };
};

// Registers or resumes the item's track and returns its id, or null when the
// plan leaves the file alone.
const registerFor = async (lane: Lane, item: PlanItem): Promise<Uuid<Track> | null> => {
  const { remote, journal, options, progress } = lane;
  const registration = registrationOf(item.inspection);
  switch (item.action) {
    case 'upload': {
      const created = await remote.register(registration);
      await journal.record(item.path, item.inspection, created, 'registered');
      progress(`${label(item)}: registered as ${created}`);
      if (!isEmpty(options.tags)) {
        await remote.setTags(created, options.tags);
      }
      return created;
    }
    case 'resume':
      if (!isEmpty(options.tags)) {
        await remote.setTags(item.trackId, options.tags);
      }
      progress(`${label(item)}: resuming ${item.trackId}`);
      return item.trackId;
    case 'replace':
      await remote.update(item.trackId, registration);
      await journal.record(item.path, item.inspection, item.trackId, 'registered');
      if (!isEmpty(options.tags)) {
        await remote.setTags(item.trackId, union(item.keepTags, options.tags));
      }
      progress(`${label(item)}: replacing ${item.trackId}`);
      return item.trackId;
    case 'skip-landed':
    case 'skip-duplicate':
    case 'refuse-duplicate':
      return null;
  }
};

// A failure is the file's own result: it is reported and the rest carry on.
const runItem = async (lane: Lane, item: PlanItem): Promise<FileReport> => {
  try {
    const trackId = await registerFor(lane, item);
    if (isNil(trackId)) {
      return reportOf(item, 'skipped', describeItem(item));
    }
    const settled = await settleRegistered(lane, item, trackId);
    if (settled.result === 'failed') {
      lane.progress(`${label(item)}: failed (${settled.reason})`);
      return { ...reportOf(item, 'failed', settled.reason), trackId };
    }
    return { ...reportOf(item, 'ready'), trackId };
  } catch (error) {
    lane.progress(`${label(item)}: failed (${messageOf(error)})`);
    return reportOf(item, 'failed', messageOf(error));
  }
};

const isActionable = (item: PlanItem): boolean =>
  item.action === 'upload' || item.action === 'resume' || item.action === 'replace';

const inspectAll = async (
  options: UploadOptions,
  deps: UploadDeps,
  listed: readonly ListedFile[],
): Promise<{ candidates: Candidate[]; problems: FileReport[] }> => {
  const results = await mapBounded(listed, options.concurrency, async (file) => {
    const inspection = await deps.files.inspect(options.folder, file.path);
    inspection.warnings.forEach((warning) => deps.out.stderr(`${file.path}: ${warning}`));
    return { path: file.path, inspection };
  });
  return {
    candidates: results.flatMap((result) => (result.status === 'fulfilled' ? [result.value] : [])),
    problems: results.flatMap((result, index): FileReport[] => {
      const file = listed[index];
      return result.status === 'rejected' && !isNil(file)
        ? [
            {
              path: file.path,
              action: 'unreadable',
              result: 'failed',
              reason: messageOf(result.reason),
            },
          ]
        : [];
    }),
  };
};

const libraryFor = async (
  options: UploadOptions,
  deps: UploadDeps,
): Promise<readonly LibraryTrack[]> => {
  if (isNil(deps.remote)) {
    deps.out.stderr('duplicate check skipped: no station credentials');
    return [];
  }
  if (!options.dryRun) {
    return deps.remote.library();
  }
  return deps.remote.library().catch((error: unknown) => {
    deps.out.stderr(`duplicate check skipped: ${messageOf(error)}`);
    return [];
  });
};

const finish = (
  deps: UploadDeps,
  options: UploadOptions,
  files: readonly FileReport[],
  exitCode: number,
): UploadOutcome => {
  const report: UploadReport = { dryRun: options.dryRun, summary: summarize(files), files };
  if (options.json) {
    deps.out.stdout(JSON.stringify(report, null, 2));
  } else {
    text(report).forEach((line) => deps.out.stdout(line));
  }
  return { exitCode, report };
};

// The whole command, against whatever `deps` supplies. Exit codes: 0 all done
// (or a dry run), 1 some file failed, 2 duplicates stopped the run before
// anything was uploaded.
export const runUpload = async (
  options: UploadOptions,
  deps: UploadDeps,
): Promise<UploadOutcome> => {
  const progress = (line: string): void =>
    options.json ? deps.out.stderr(line) : deps.out.stdout(line);

  const listed = await deps.files.list(options.folder);
  const unsupported: FileReport[] = listed
    .filter((file) => file.kind === 'uncuttable')
    .map((file) => ({
      path: file.path,
      action: 'unsupported',
      result: 'skipped',
      reason: 'the station cuts MP3 and ADTS AAC only',
    }));
  const { candidates, problems } = await inspectAll(
    options,
    deps,
    listed.filter((file) => file.kind === 'cuttable'),
  );

  const station = deps.station;
  const manifestText = await deps.files.readManifest(options.folder);
  const journal = isNil(station) ? null : makeJournal(deps, options.folder, station, manifestText);
  const library = await libraryFor(options, deps);
  const plan = planUploads(candidates, {
    entries: journal?.entries() ?? {},
    library,
    policy: options.duplicates,
  });

  if (options.dryRun) {
    plan.forEach((item) => progress(`${item.path}: would ${describeItem(item)}`));
    return finish(
      deps,
      options,
      [...plan.map(dryRunReport), ...unsupported, ...problems],
      isEmpty(problems) ? 0 : 1,
    );
  }

  if (isNil(deps.remote) || isNil(journal)) {
    throw new Error('uploading needs a station and a token');
  }

  const refused = plan.filter((item) => item.action === 'refuse-duplicate');
  if (!isEmpty(refused)) {
    refused.forEach((item) => deps.out.stderr(`${item.path}: ${describeItem(item)}`));
    deps.out.stderr('nothing was uploaded: pass --skip-duplicates or --replace');
    return finish(
      deps,
      options,
      [
        ...plan.map((item) =>
          item.action === 'refuse-duplicate'
            ? reportOf(item, 'refused', describeItem(item))
            : isActionable(item)
              ? reportOf(item, 'not-run', 'the run stopped before uploading')
              : reportOf(item, 'skipped', describeItem(item)),
        ),
        ...unsupported,
        ...problems,
      ],
      2,
    );
  }

  const readiness = watchReadiness(deps.remote.feed(), deps.remote.status);
  const lane: Lane = { options, deps, remote: deps.remote, journal, readiness, progress };
  const work = plan.filter(isActionable);
  const settled = await mapBounded(work, options.concurrency, (item) =>
    runItem(lane, item),
  ).finally(() => readiness.close());
  await journal.flushed();

  const ran = new Map(
    work.map((item, index): [PlanItem, FileReport] => {
      const result = settled[index];
      return [
        item,
        result?.status === 'fulfilled'
          ? result.value
          : reportOf(
              item,
              'failed',
              messageOf(result?.status === 'rejected' ? result.reason : 'no result'),
            ),
      ];
    }),
  );
  const files = [
    ...plan.map((item) => ran.get(item) ?? reportOf(item, 'skipped', describeItem(item))),
    ...unsupported,
    ...problems,
  ];
  return finish(deps, options, files, files.some((file) => file.result === 'failed') ? 1 : 0);
};
