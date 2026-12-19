import isNil from 'lodash/isNil.js';
import { parseArgs } from 'node:util';
import type { DuplicatePolicy } from './plan.ts';

// The help documents the public service, so it names that service's hosts.
export const USAGE = `usage: sweetbeats tracks upload <folder> [options]

Uploads every MP3 and AAC file under <folder> as a library track, then waits
for each to be ready to play.

options:
  --tag <name>          tag every uploaded track (repeatable)
  --dry-run             list what would be uploaded and upload nothing
  --skip-duplicates     leave out files that match a track already in the library
  --replace             put a matching file's audio on the existing track
  --json                print one JSON report on stdout and nothing else
  --concurrency <n>     files in flight at once (default 4)
  --timeout <seconds>   how long to wait for one track to be ready (default 600)
  --station <slug>      the station (or SWEETBEATS_STATION)
  --origin <url>        the station's address when it is not <slug>.sweetbeats.studio
                        (or SWEETBEATS_ORIGIN)
  --token <token>       a station API token (or SWEETBEATS_TOKEN; the
                        environment keeps it out of shell history)
  -h, --help            show this

Without --skip-duplicates or --replace, a duplicate stops the run before
anything is uploaded.
`;

const DEFAULT_CONCURRENCY = 4;
const DEFAULT_TIMEOUT_SECONDS = 600;

export type UploadOptions = {
  readonly folder: string;
  readonly tags: readonly string[];
  readonly dryRun: boolean;
  readonly duplicates: DuplicatePolicy;
  readonly json: boolean;
  readonly concurrency: number;
  readonly timeoutSeconds: number;
  readonly station: string | undefined;
  readonly origin: string | undefined;
  readonly token: string | undefined;
};

export type ParsedArgs =
  | { readonly kind: 'help' }
  | { readonly kind: 'usage'; readonly message: string }
  | { readonly kind: 'upload'; readonly options: UploadOptions };

const positiveInteger = (text: string | undefined, fallback: number): number | null => {
  if (isNil(text)) {
    return fallback;
  }
  const value = Number(text);
  return Number.isInteger(value) && value > 0 ? value : null;
};

const parseFlags = (argv: readonly string[]) =>
  parseArgs({
    args: [...argv],
    options: {
      tag: { type: 'string', multiple: true },
      'dry-run': { type: 'boolean', default: false },
      'skip-duplicates': { type: 'boolean', default: false },
      replace: { type: 'boolean', default: false },
      json: { type: 'boolean', default: false },
      concurrency: { type: 'string' },
      timeout: { type: 'string' },
      station: { type: 'string' },
      origin: { type: 'string' },
      token: { type: 'string' },
      help: { type: 'boolean', short: 'h', default: false },
    },
    allowPositionals: true,
    // Strict, so a misspelt flag stops the run instead of being dropped.
    strict: true,
  });

const usage = (message: string): ParsedArgs => ({ kind: 'usage', message });

export const parseCommand = (argv: readonly string[]): ParsedArgs => {
  const parsed = (() => {
    try {
      return parseFlags(argv);
    } catch (error) {
      return error instanceof Error ? error : new Error(String(error));
    }
  })();
  if (parsed instanceof Error) {
    return usage(parsed.message);
  }
  const { values, positionals } = parsed;
  if (values.help) {
    return { kind: 'help' };
  }
  const [group, verb, folder, ...extra] = positionals;
  if (group !== 'tracks' || verb !== 'upload') {
    return usage(`unknown command: ${positionals.join(' ') || '(none)'}`);
  }
  if (isNil(folder)) {
    return usage('tracks upload needs a folder');
  }
  if (extra.length > 0) {
    return usage(`unexpected argument: ${extra.join(' ')}`);
  }
  if (values['skip-duplicates'] && values.replace) {
    return usage('--skip-duplicates and --replace cannot be combined');
  }
  const concurrency = positiveInteger(values.concurrency, DEFAULT_CONCURRENCY);
  if (concurrency === null) {
    return usage('--concurrency takes a whole number of at least 1');
  }
  const timeoutSeconds = positiveInteger(values.timeout, DEFAULT_TIMEOUT_SECONDS);
  if (timeoutSeconds === null) {
    return usage('--timeout takes a whole number of seconds');
  }
  return {
    kind: 'upload',
    options: {
      folder,
      tags: [...new Set((values.tag ?? []).map((tag) => tag.trim()).filter((tag) => tag !== ''))],
      dryRun: values['dry-run'],
      duplicates: values.replace ? 'replace' : values['skip-duplicates'] ? 'skip' : 'refuse',
      json: values.json,
      concurrency,
      timeoutSeconds,
      station: values.station,
      origin: values.origin,
      token: values.token,
    },
  };
};
