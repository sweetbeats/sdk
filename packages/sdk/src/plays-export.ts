import {
  BadRequestSchema,
  ForbiddenSchema,
  NotFoundSchema,
  PLAYS_CSV_PATH,
  UnauthorizedSchema,
} from '@sweet.beats/console-api';
import type { PlaysBound } from '@sweet.beats/db';
import { isNonNil } from '@sweet.beats/types';
import { Result, Schema } from 'effect';
import { originOf, type SweetBeatsConfig } from './config.ts';

// The airplay log as CSV. Its answer is `text/csv`, which no schema describes,
// so it is a call of its own beside `uploadTrackAudio` rather than a method of
// the generated client; what it shares with that client is the bearer token and
// the contract's errors, which a refusal rejects with.

// How much of a refusal's body is kept when it is not a problem document: enough
// to read the reason, not a page of HTML from a proxy in front of the station.
const REASON_CHARS = 300;

export class PlaysExportRefused extends Error {
  readonly status: number;

  constructor(status: number, reason: string) {
    super(`the station answered ${status}${reason === '' ? '' : `: ${reason}`}`);
    this.name = 'PlaysExportRefused';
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

const problemSchemas = {
  BadRequest: BadRequestSchema,
  Unauthorized: UnauthorizedSchema,
  Forbidden: ForbiddenSchema,
  NotFound: NotFoundSchema,
} as const;

const isProblemTag = (tag: unknown): tag is keyof typeof problemSchemas =>
  typeof tag === 'string' && Object.hasOwn(problemSchemas, tag);

// The contract's error the station's problem document names, when it names one
// of the four this route answers with.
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

const openExport = async (config: SweetBeatsConfig, range: PlaysExportRange): Promise<Response> => {
  const send = isNonNil(config.fetch) ? config.fetch : globalThis.fetch;
  const url = new URL(PLAYS_CSV_PATH, originOf(config));
  url.searchParams.set('from', range.from);
  url.searchParams.set('to', range.to);
  const response = await send(url, {
    headers: { authorization: `Bearer ${config.token}`, accept: 'text/csv' },
  });
  if (response.ok) {
    return response;
  }
  throw refusalOf(response.status, await response.text());
};

// The airplay log for the period, as a stream of CSV bytes with a header row,
// oldest play first. The station writes it as it reads, so a year of plays is
// not held in memory on either side; read it a chunk at a time. A stream that
// ends in an error is an incomplete file, not a short one: the station never
// closes a download it could not finish. Needs `plays:view`, or `plays:view-own`
// for the plays of the shows the caller hosts. A refusal rejects before any byte.
export const exportPlaysStream = async (
  config: SweetBeatsConfig,
  range: PlaysExportRange,
): Promise<ReadableStream<Uint8Array>> => {
  const response = await openExport(config, range);
  return response.body ?? new Blob([]).stream();
};

// The same file as one string. Holds the whole file in memory: for a long
// period read `exportPlaysStream` instead.
export const exportPlays = async (
  config: SweetBeatsConfig,
  range: PlaysExportRange,
): Promise<string> => (await openExport(config, range)).text();
