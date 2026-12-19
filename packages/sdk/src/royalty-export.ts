import {
  BadRequestSchema,
  ForbiddenSchema,
  NotFoundSchema,
  ROYALTY_CSV_PATH,
  UnauthorizedSchema,
} from '@sweet.beats/console-api';
import type { CalendarDate, RoyaltyExportFormat, TransmissionCategory } from '@sweet.beats/db';
import { isNonNil } from '@sweet.beats/types';
import { Result, Schema } from 'effect';
import { originOf, type SweetBeatsConfig } from './config.ts';

// Downloads a formatted royalty report file (`general`, `soundexchange`, `bmi`,
// `ascap`, or `sesac`) from the native `/api/royalty.csv` route. Mirrors
// `plays-export.ts` so bearer-token SDK and CLI callers share the same
// problem-document error decoding as the generated JSON client.

const REASON_CHARS = 300;

export class RoyaltyExportRefused extends Error {
  readonly status: number;

  constructor(status: number, reason: string) {
    super(`the station answered ${status}${reason === '' ? '' : `: ${reason}`}`);
    this.name = 'RoyaltyExportRefused';
    this.status = status;
  }
}

export type RoyaltyExportOptions = {
  readonly format: RoyaltyExportFormat;
  readonly from?: CalendarDate | undefined;
  readonly to?: CalendarDate | undefined;
  readonly category?: TransmissionCategory | undefined;
};

const problemSchemas = {
  BadRequest: BadRequestSchema,
  Unauthorized: UnauthorizedSchema,
  Forbidden: ForbiddenSchema,
  NotFound: NotFoundSchema,
} as const;

const isProblemTag = (tag: unknown): tag is keyof typeof problemSchemas =>
  typeof tag === 'string' && Object.hasOwn(problemSchemas, tag);

const refusalOf = (status: number, text: string): unknown => {
  const document = Result.try({ try: () => JSON.parse(text), catch: () => undefined });
  if (
    Result.isFailure(document) ||
    typeof document.success !== 'object' ||
    document.success === null
  ) {
    return new RoyaltyExportRefused(status, text.slice(0, REASON_CHARS));
  }
  const tag = Reflect.get(document.success, '_tag');
  if (!isProblemTag(tag)) {
    return new RoyaltyExportRefused(status, text.slice(0, REASON_CHARS));
  }
  const decoded = Schema.decodeUnknownResult(problemSchemas[tag])(document.success);
  return Result.isSuccess(decoded)
    ? decoded.success
    : new RoyaltyExportRefused(status, text.slice(0, REASON_CHARS));
};

const openExport = async (
  config: SweetBeatsConfig,
  options: RoyaltyExportOptions,
): Promise<Response> => {
  const send = isNonNil(config.fetch) ? config.fetch : globalThis.fetch;
  const url = new URL(ROYALTY_CSV_PATH, originOf(config));
  url.searchParams.set('format', options.format);
  if (options.category !== undefined) {
    url.searchParams.set('category', options.category);
  }
  if (options.from !== undefined) {
    url.searchParams.set('from', options.from);
  }
  if (options.to !== undefined) {
    url.searchParams.set('to', options.to);
  }
  const response = await send(url, {
    headers: { authorization: `Bearer ${config.token}`, accept: 'text/csv, text/plain' },
  });
  if (response.ok) {
    return response;
  }
  throw refusalOf(response.status, await response.text());
};

export const exportRoyaltyStream = async (
  config: SweetBeatsConfig,
  options: RoyaltyExportOptions,
): Promise<ReadableStream<Uint8Array>> => {
  const response = await openExport(config, options);
  return response.body ?? new Blob([]).stream();
};

export const exportRoyalty = async (
  config: SweetBeatsConfig,
  options: RoyaltyExportOptions,
): Promise<string> => (await openExport(config, options)).text();
