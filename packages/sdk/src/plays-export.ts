import { ForbiddenSchema, NotFoundSchema, UnauthorizedSchema } from '@sweet.beats/console-api';
import type { PlayExport, PlayExportStatus, PlaysBound } from '@sweet.beats/db';
import { isNonNil } from '@sweet.beats/types';
import { Result, Schema } from 'effect';
import { originOf, type SweetBeatsConfig } from './config.ts';
import { createClient } from './promise-client.ts';

// The airplay log as CSV. The station writes it as a job: the call starts one,
// reads its row until it is ready, fetches the zip and inflates the one
// `plays.csv` in it. The zip's bytes are what no schema describes, so this is a
// call of its own beside `uploadTrackAudio`; the job itself is
// `client.playExports`.

// How much of a refusal's body is kept when it is not a problem document: enough
// to read the reason, not a page of HTML from a proxy in front of the station.
const REASON_CHARS = 300;

const FIRST_WAIT_MS = 250;
const LONGEST_WAIT_MS = 5000;
const DEFAULT_TIMEOUT_MS = 15 * 60_000;

// The download answered with something that is not one of the contract's errors.
export class PlaysExportRefused extends Error {
  readonly status: number;

  constructor(status: number, reason: string) {
    super(`the station answered ${status}${reason === '' ? '' : `: ${reason}`}`);
    this.name = 'PlaysExportRefused';
    this.status = status;
  }
}

// The station could not write the file.
export class PlaysExportFailed extends Error {
  readonly exportId: PlayExport['id'];

  constructor(exportId: PlayExport['id']) {
    super(`the station could not write export ${exportId}`);
    this.name = 'PlaysExportFailed';
    this.exportId = exportId;
  }
}

// The file was not ready in time. The station goes on writing it, and
// `downloadPlaysExport` fetches it by `exportId` once it is.
export class PlaysExportTimedOut extends Error {
  readonly exportId: PlayExport['id'];

  constructor(exportId: PlayExport['id']) {
    super(`export ${exportId} was not ready in time`);
    this.name = 'PlaysExportTimedOut';
    this.exportId = exportId;
  }
}

// Asked for the file of an export that the station is still writing.
export class PlaysExportNotReady extends Error {
  readonly exportId: PlayExport['id'];
  readonly status: PlayExportStatus;

  constructor(exportId: PlayExport['id'], status: PlayExportStatus) {
    super(`export ${exportId} is ${status}, so it has no file yet`);
    this.name = 'PlaysExportNotReady';
    this.exportId = exportId;
    this.status = status;
  }
}

export type PlaysExportRange = {
  // Each end is a calendar date or an instant, and the two read differently. A
  // date (`calendarDate('2026-06-30')`) is the whole of that day in the
  // station's own timezone, and as `to` it includes that day. An instant
  // (`timestamp('2026-06-30T12:00:00Z')`) is exactly that moment, inclusive at
  // both ends. A range is at most 400 days.
  readonly from: PlaysBound;
  readonly to: PlaysBound;
};

export type PlaysDownloadOptions = {
  // Ends the download, and the wait of an export before it.
  readonly signal?: AbortSignal;
};

export type PlaysExportOptions = PlaysDownloadOptions & {
  // How long to wait for the file, 15 minutes unless stated.
  readonly timeoutMs?: number;
};

const problemSchemas = {
  Unauthorized: UnauthorizedSchema,
  Forbidden: ForbiddenSchema,
  NotFound: NotFoundSchema,
} as const;

const isProblemTag = (tag: unknown): tag is keyof typeof problemSchemas =>
  typeof tag === 'string' && Object.hasOwn(problemSchemas, tag);

// The contract's error the station's problem document names, when it names one
// of those the download answers with.
const refusalOf = (status: number, text: string): unknown => {
  const document = Result.try({ try: () => JSON.parse(text), catch: () => undefined });
  if (
    Result.isFailure(document) ||
    typeof document.success !== 'object' ||
    document.success === null
  ) {
    return new PlaysExportRefused(status, text.slice(0, REASON_CHARS));
  }
  const tag = Reflect.get(document.success, '_tag');
  if (!isProblemTag(tag)) {
    return new PlaysExportRefused(status, text.slice(0, REASON_CHARS));
  }
  const decoded = Schema.decodeUnknownResult(problemSchemas[tag])(document.success);
  return Result.isSuccess(decoded)
    ? decoded.success
    : new PlaysExportRefused(status, text.slice(0, REASON_CHARS));
};

const pause = (ms: number, signal: AbortSignal | undefined): Promise<void> =>
  new Promise((resolve, reject) => {
    const abandon = () => {
      clearTimeout(timer);
      reject(signal?.reason);
    };
    const timer = setTimeout(() => {
      signal?.removeEventListener('abort', abandon);
      resolve();
    }, ms);
    signal?.addEventListener('abort', abandon, { once: true });
  });

// Starts an export and answers once it is ready. The row is read with a wait
// that doubles up to `LONGEST_WAIT_MS`.
const readyExport = async (
  config: SweetBeatsConfig,
  range: PlaysExportRange,
  { timeoutMs = DEFAULT_TIMEOUT_MS, signal }: PlaysExportOptions,
): Promise<PlayExport> => {
  signal?.throwIfAborted();
  const client = createClient(config);
  const started = await client.playExports.create({
    payload: { from: range.from, to: range.to },
  });
  const deadline = Date.now() + timeoutMs;
  const settle = async (row: PlayExport, wait: number): Promise<PlayExport> => {
    if (row.status === 'ready') {
      return row;
    }
    if (row.status === 'failed') {
      throw new PlaysExportFailed(row.id);
    }
    if (Date.now() >= deadline) {
      throw new PlaysExportTimedOut(row.id);
    }
    await pause(wait, signal);
    return settle(
      await client.playExports.get({ params: { exportId: row.id } }),
      Math.min(wait * 2, LONGEST_WAIT_MS),
    );
  };
  return settle(started, FIRST_WAIT_MS);
};

const LOCAL_HEADER_SIGNATURE = 0x04034b50;
const LOCAL_HEADER_BYTES = 30;

// The compressed bytes of the zip's one entry. Its local header states their
// number, so nothing after them is read.
type Bytes = Uint8Array<ArrayBuffer>;

const firstEntry = (): TransformStream<Bytes, Bytes> => {
  const state: { header: Bytes; remaining: number | null } = {
    header: new Uint8Array(0),
    remaining: null,
  };
  const take = (bytes: Bytes, controller: TransformStreamDefaultController<Bytes>) => {
    const wanted = bytes.subarray(0, state.remaining ?? 0);
    state.remaining = (state.remaining ?? 0) - wanted.length;
    if (wanted.length > 0) {
      controller.enqueue(wanted);
    }
  };
  return new TransformStream<Bytes, Bytes>({
    transform: (chunk, controller) => {
      if (isNonNil(state.remaining)) {
        take(chunk, controller);
        return;
      }
      const held = new Uint8Array(state.header.length + chunk.length);
      held.set(state.header);
      held.set(chunk, state.header.length);
      state.header = held;
      if (held.length < LOCAL_HEADER_BYTES) {
        return;
      }
      const view = new DataView(held.buffer);
      const start = LOCAL_HEADER_BYTES + view.getUint16(26, true) + view.getUint16(28, true);
      if (view.getUint32(0, true) !== LOCAL_HEADER_SIGNATURE) {
        throw new Error('the export is not a zip');
      }
      if (held.length < start) {
        return;
      }
      state.remaining = view.getUint32(18, true);
      take(held.subarray(start), controller);
    },
    flush: () => {
      if (state.remaining !== 0) {
        throw new Error('the export ended before its file did');
      }
    },
  });
};

// The zip of a `ready` export, as the station serves it.
const zipOf = async (
  config: SweetBeatsConfig,
  row: PlayExport,
  { signal }: PlaysDownloadOptions,
): Promise<ReadableStream<Bytes>> => {
  if (row.status === 'failed') {
    throw new PlaysExportFailed(row.id);
  }
  if (row.downloadPath === null) {
    throw new PlaysExportNotReady(row.id, row.status);
  }
  const send = isNonNil(config.fetch) ? config.fetch : globalThis.fetch;
  const response = await send(new URL(row.downloadPath, originOf(config)), {
    headers: { authorization: `Bearer ${config.token}`, accept: 'application/zip' },
    ...(isNonNil(signal) ? { signal } : {}),
  });
  if (!response.ok) {
    throw refusalOf(response.status, await response.text());
  }
  return response.body ?? new Blob([]).stream();
};

const csvIn = (zip: ReadableStream<Bytes>): ReadableStream<Uint8Array> =>
  zip.pipeThrough(firstEntry()).pipeThrough(new DecompressionStream('deflate-raw'));

const rowOf = (config: SweetBeatsConfig, exportId: PlayExport['id']): Promise<PlayExport> =>
  createClient(config).playExports.get({ params: { exportId } });

// The zip of an export already written, by its id: one `plays.csv` in it. An
// export still being written rejects with `PlaysExportNotReady`, one the station
// could not write with `PlaysExportFailed`, and one that is gone, or that the
// caller may not read, with `NotFound`.
export const downloadPlaysExportZip = async (
  config: SweetBeatsConfig,
  exportId: PlayExport['id'],
  options: PlaysDownloadOptions = {},
): Promise<ReadableStream<Uint8Array>> => zipOf(config, await rowOf(config, exportId), options);

// The CSV of an export already written, inflated as it is downloaded. It
// rejects as `downloadPlaysExportZip` does, and errors as `exportPlaysStream`
// does when the file stops early.
export const downloadPlaysExportStream = async (
  config: SweetBeatsConfig,
  exportId: PlayExport['id'],
  options: PlaysDownloadOptions = {},
): Promise<ReadableStream<Uint8Array>> =>
  csvIn(await zipOf(config, await rowOf(config, exportId), options));

// The same file as one string, held whole in memory.
export const downloadPlaysExport = async (
  config: SweetBeatsConfig,
  exportId: PlayExport['id'],
  options: PlaysDownloadOptions = {},
): Promise<string> =>
  new Response(await downloadPlaysExportStream(config, exportId, options)).text();

// The airplay log for the period, as a stream of CSV bytes with a header row,
// oldest play first. Starts an export, waits for it, then inflates it as it is
// downloaded, so a year of plays is not held in memory on either side. A stream
// that ends in an error is an incomplete file, not a short one. Needs
// `plays:view`, or `plays:view-own` for the plays of the shows the caller hosts.
// A refusal, a failed export and one not ready in time all reject before any
// byte.
export const exportPlaysStream = async (
  config: SweetBeatsConfig,
  range: PlaysExportRange,
  options: PlaysExportOptions = {},
): Promise<ReadableStream<Uint8Array>> => {
  const row = await readyExport(config, range, options);
  return csvIn(await zipOf(config, row, options));
};

// The same file as one string. Holds the whole file in memory: for a long
// period read `exportPlaysStream` instead.
export const exportPlays = async (
  config: SweetBeatsConfig,
  range: PlaysExportRange,
  options: PlaysExportOptions = {},
): Promise<string> => new Response(await exportPlaysStream(config, range, options)).text();
