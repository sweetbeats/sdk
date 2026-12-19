import { RoyaltyExportFormat, TransmissionCategory } from '@sweet.beats/db';
import { calendarDate, exportRoyaltyStream } from '@sweet.beats/sdk';
import { Result } from 'effect';
import isNil from 'lodash/isNil.js';
import { COMMON_OPTIONS, contextFlagsOf, textOf, type Command, type Deps } from './command.ts';
import { resolveContext } from './context.ts';
import { renderFailure } from './failure.ts';

// `reports export --format <general|soundexchange|bmi|ascap|sesac>`: writes
// the formatted royalty file straight to stdout via the SDK's
// `exportRoyaltyStream`.

const isFormat = (value: string): value is RoyaltyExportFormat =>
  RoyaltyExportFormat.some((candidate) => candidate === value);

const isCategory = (value: string): value is TransmissionCategory =>
  TransmissionCategory.some((candidate) => candidate === value);

const parseDate = (value: string | undefined) => {
  if (isNil(value)) {
    return undefined;
  }
  const parsed = Result.try({ try: () => calendarDate(value), catch: () => undefined });
  return Result.isSuccess(parsed) ? parsed.success : null;
};

const copy = async (stream: ReadableStream<Uint8Array>, deps: Deps): Promise<void> => {
  const reader = stream.getReader();
  const next = async (): Promise<void> => {
    const chunk = await reader.read();
    if (chunk.done) {
      return;
    }
    await deps.out.write(chunk.value);
    return next();
  };
  await next();
};

export const reportsExportCommand: Command = {
  words: ['reports', 'export'],
  summary: 'write a royalty report (SoundExchange, BMI, ASCAP, SESAC or general CSV) on stdout',
  positionals: [],
  options: {
    station: COMMON_OPTIONS.station,
    token: COMMON_OPTIONS.token,
    origin: COMMON_OPTIONS.origin,
    help: COMMON_OPTIONS.help,
    format: { type: 'string' },
    from: { type: 'string' },
    to: { type: 'string' },
    category: { type: 'string' },
  },
  passthrough: false,
  help: `usage: sweetbeats reports export --format <general|soundexchange|bmi|ascap|sesac> [options] > report.csv

Writes a formatted royalty report on stdout. With no --from/--to set, uses the
layout's default completed period (last complete month for SoundExchange; last
complete quarter for BMI, ASCAP and general CSV; last complete May–Oct / Nov–Apr
semi-annual window for SESAC). Needs reports:export and plays:view scopes.

  --format <layout>   general, soundexchange, bmi, ascap or sesac (required)
  --from <YYYY-MM-DD> first calendar day of the period (optional; pair with --to)
  --to <YYYY-MM-DD>   last calendar day of the period (optional; pair with --from)
  --category <code>   SoundExchange transmission category A/B/C/H/I/J/K (default A)
  --station <slug>    the station (or SWEETBEATS_STATION, or \`sweetbeats use\`)
  --origin <url>      the station's address when it is not <slug>.sweetbeats.studio
  --token <token>     an API token (or SWEETBEATS_TOKEN, or \`sweetbeats login\`)
  -h, --help          show this
`,
  run: async (call, deps) => {
    const rawFormat = textOf(call, 'format');
    if (isNil(rawFormat) || !isFormat(rawFormat)) {
      deps.out.stderr(
        `sweetbeats: reports export needs --format (${RoyaltyExportFormat.join(', ')})`,
      );
      return 2;
    }
    const rawCategory = textOf(call, 'category');
    if (!isNil(rawCategory) && !isCategory(rawCategory)) {
      deps.out.stderr(`sweetbeats: --category must be one of ${TransmissionCategory.join(', ')}`);
      return 2;
    }
    const from = parseDate(textOf(call, 'from'));
    const to = parseDate(textOf(call, 'to'));
    if (from === null || to === null) {
      deps.out.stderr('sweetbeats: --from and --to must be calendar dates (YYYY-MM-DD)');
      return 2;
    }
    if ((from === undefined) !== (to === undefined)) {
      deps.out.stderr('sweetbeats: pass both --from and --to, or neither');
      return 2;
    }
    const resolution = await resolveContext(
      contextFlagsOf(call),
      deps.env,
      deps.stores,
      deps.clock(),
    );
    if (resolution.kind === 'missing') {
      deps.out.stderr(`sweetbeats: ${resolution.message}`);
      return 2;
    }
    const { config, secrets } = resolution.resolved;
    const stream = await exportRoyaltyStream(
      { ...config, fetch: deps.fetch },
      {
        format: rawFormat,
        ...(from === undefined ? {} : { from }),
        ...(to === undefined ? {} : { to }),
        ...(rawCategory === undefined ? {} : { category: rawCategory }),
      },
    ).then(
      (opened) => opened,
      (error: unknown) => {
        deps.out.stderr(renderFailure(error, { json: false, secrets }));
        return undefined;
      },
    );
    if (isNil(stream)) {
      return 1;
    }
    try {
      await copy(stream, deps);
      return 0;
    } catch (error) {
      deps.out.stderr(
        `sweetbeats: royalty export stopped early\n${renderFailure(error, { json: false, secrets })}`,
      );
      return 1;
    }
  },
};
