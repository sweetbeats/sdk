import isNil from 'lodash/isNil.js';
import {
  calendarDate,
  exportPlaysStream,
  PlaysExportTimedOut,
  timestamp,
  type PlaysBound,
} from '@sweet.beats/sdk';
import { Result } from 'effect';
import {
  COMMON_OPTIONS,
  contextFlagsOf,
  textOf,
  type Call,
  type Command,
  type Deps,
} from './command.ts';
import { resolveContext } from './context.ts';
import { renderFailure } from './failure.ts';

// `plays export --from --to`: the airplay log as CSV on stdout, through the
// SDK's `exportPlaysStream`, which starts an export on the station, waits for
// it and inflates the zip as it arrives. The file is written chunk by chunk, so
// a year of plays is never held in memory. The contract's own operations on an
// export are the derived `play-exports` commands.

// A bare date, `2026-07-01`, is whole days in the station's timezone; anything
// else must be an ISO 8601 instant. The route reads them; the CLI only decides
// which kind of value the text is.
const bound = (call: Call, name: 'from' | 'to'): PlaysBound | undefined => {
  const text = textOf(call, name);
  if (isNil(text)) {
    return undefined;
  }
  const asDate = Result.try({ try: () => calendarDate(text), catch: () => undefined });
  if (Result.isSuccess(asDate)) {
    return asDate.success;
  }
  const asInstant = Result.try({ try: () => timestamp(text), catch: () => undefined });
  return Result.isSuccess(asInstant) ? asInstant.success : undefined;
};

type Range = { readonly from: PlaysBound; readonly to: PlaysBound };

export const copy = async (stream: ReadableStream<Uint8Array>, deps: Deps): Promise<void> => {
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

// Seconds, as `--wait` gives them, or the SDK's own wait when it is not given.
const waitOf = (call: Call): { readonly timeoutMs?: number } | undefined => {
  const text = textOf(call, 'wait');
  if (isNil(text)) {
    return {};
  }
  const seconds = Number(text);
  return Number.isFinite(seconds) && seconds > 0 ? { timeoutMs: seconds * 1000 } : undefined;
};

const download = async (
  range: Range,
  wait: { readonly timeoutMs?: number },
  call: Call,
  deps: Deps,
): Promise<number> => {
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
  const stream = await exportPlaysStream({ ...config, fetch: deps.fetch }, range, {
    ...wait,
    signal: deps.signal,
  }).then(
    (opened) => opened,
    (error: unknown) => {
      deps.out.stderr(
        error instanceof PlaysExportTimedOut
          ? `sweetbeats: export ${error.exportId} is still being written. Fetch it later with:\n  sweetbeats play-exports download ${error.exportId}`
          : renderFailure(error, { json: false, secrets }),
      );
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
    // A download that breaks after its first byte ends the stream in an error,
    // and what was already written is a file that stops early.
    deps.out.stderr(
      `sweetbeats: the airplay log stopped before its end, so the file is incomplete\n${renderFailure(error, { json: false, secrets })}`,
    );
    return 1;
  }
};

export const playsExportCommand: Command = {
  words: ['plays', 'export'],
  summary: 'write the airplay log for a period as CSV on stdout',
  positionals: [],
  options: {
    station: COMMON_OPTIONS.station,
    token: COMMON_OPTIONS.token,
    origin: COMMON_OPTIONS.origin,
    help: COMMON_OPTIONS.help,
    from: { type: 'string' },
    to: { type: 'string' },
    wait: { type: 'string' },
  },
  passthrough: false,
  help: `usage: sweetbeats plays export --from <date|time> --to <date|time> [options] > plays.csv

Writes the airplay log for a period as CSV, oldest play first, every play in it.
The station first writes the file, and the command waits up to 15 minutes for
it. A wait that runs out names the export, which \`sweetbeats play-exports
download\` fetches once it is written. A long period uses no more memory here than a short one. A period is at most
400 days. Needs the plays:view scope, or plays:view-own for the plays of the
shows you host.

Each end is a date or a time. A date, like 2026-07-01, is that whole day in the
station's own timezone, and --to includes the day it names, so
--from 2026-06-01 --to 2026-06-30 is June. A time, like 2026-07-01T12:00:00Z,
is ISO 8601 and means exactly that moment, inclusive at both ends. A play is in
the file when it started inside the period and has ended.

The kind column says track, talk or station-id. Reports for royalties count
tracks only.

If the download stops early, the command says so and exits 1. The file is then
incomplete: run it again.

The station keeps the zipped file for 7 days. \`sweetbeats play-exports list\`
shows it, and \`sweetbeats play-exports download <id>\` fetches it again.

  --from <date|time>  first day or moment of the period (required)
  --to <date|time>    last day or moment of the period (required)
  --wait <seconds>    how long to wait for the file (default 900)
  --station <slug>    the station (or SWEETBEATS_STATION, or \`sweetbeats use\`)
  --origin <url>      the station's address when it is not <slug>.sweetbeats.studio
  --token <token>     an API token (or SWEETBEATS_TOKEN, or \`sweetbeats login\`)
  -h, --help          show this
`,
  run: async (call, deps) => {
    const from = bound(call, 'from');
    const to = bound(call, 'to');
    if (isNil(from) || isNil(to)) {
      deps.out.stderr(
        'sweetbeats: plays export needs --from and --to, each a date or an ISO 8601 time',
      );
      return 2;
    }
    const wait = waitOf(call);
    if (isNil(wait)) {
      deps.out.stderr('sweetbeats: --wait takes a number of seconds');
      return 2;
    }
    return download({ from, to }, wait, call, deps);
  },
};
