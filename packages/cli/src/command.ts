import type { EventFeed, EventsOptions, SweetBeatsConfig } from '@sweet.beats/sdk';
import type { Timestamp } from '@sweet.beats/types';
import type { ContextFlags, Env } from './context.ts';
import type { ConfigStore, CredentialStore } from './store.ts';
import type { FilePort, Output } from './upload-command.ts';

// What a command is, and what it is handed. Everything that touches the world
// (the environment, the files, the network, the clock, the signal) arrives in
// `Deps`, so a command runs the same under a test as under `main.ts`.

export type Deps = {
  readonly out: Output;
  readonly env: Env;
  readonly stores: { readonly config: ConfigStore; readonly credentials: CredentialStore };
  readonly files: FilePort;
  readonly readText: (path: string) => Promise<string>;
  // Writes a stream to a file, which is left as it was if the stream fails.
  readonly saveFile: (path: string, bytes: ReadableStream<Uint8Array>) => Promise<void>;
  readonly fetch: typeof globalThis.fetch | undefined;
  // Raised when the person interrupts the run.
  readonly signal: AbortSignal;
  readonly clock: () => Timestamp;
  // Waits, and says whether it ran its course: `false` when the signal was
  // raised first. Behind a port so a login that polls for minutes runs in none.
  readonly sleep: (milliseconds: number, signal: AbortSignal) => Promise<boolean>;
  // The event feed, replaceable so `events tail` can be driven without a socket.
  readonly events: ((config: SweetBeatsConfig, options: EventsOptions) => EventFeed) | undefined;
};

export type OptionValue = string | boolean | readonly (string | boolean)[] | undefined;

export type OptionSpec = {
  readonly type: 'string' | 'boolean';
  readonly multiple?: boolean;
  readonly short?: string;
};

export type Call = {
  readonly argv: readonly string[];
  readonly values: Readonly<Record<string, OptionValue>>;
  readonly positionals: readonly string[];
};

type Positional = { readonly name: string; readonly required: boolean };

export type Command = {
  // The words that name it: `['shows', 'list']`, or `['whoami']`.
  readonly words: readonly string[];
  readonly summary: string;
  readonly positionals: readonly Positional[];
  readonly options: Readonly<Record<string, OptionSpec>>;
  readonly help: string;
  // A command that parses its own arguments is handed them whole.
  readonly passthrough: boolean;
  readonly run: (call: Call, deps: Deps) => Promise<number>;
};

export const textOf = (call: Call, name: string): string | undefined => {
  const value = call.values[name];
  return typeof value === 'string' ? value : undefined;
};

export const textsOf = (call: Call, name: string): readonly string[] => {
  const value = call.values[name];
  return typeof value === 'string'
    ? [value]
    : Array.isArray(value)
      ? value.filter((item): item is string => typeof item === 'string')
      : [];
};

export const isSet = (call: Call, name: string): boolean => call.values[name] === true;

export const contextFlagsOf = (call: Call): ContextFlags => ({
  station: textOf(call, 'station'),
  token: textOf(call, 'token'),
  origin: textOf(call, 'origin'),
});

// The options every command takes.
export const COMMON_OPTIONS = {
  station: { type: 'string' },
  token: { type: 'string' },
  origin: { type: 'string' },
  json: { type: 'boolean' },
  help: { type: 'boolean', short: 'h' },
} as const satisfies Record<string, OptionSpec>;

export const COMMON_HELP = `  --station <slug>   the station (or SWEETBEATS_STATION, or \`sweetbeats use\`)
  --origin <url>     the station's address when it is not <slug>.sweetbeats.studio
                     (or SWEETBEATS_ORIGIN)
  --token <token>    an API token (or SWEETBEATS_TOKEN, or \`sweetbeats login\`); the
                     environment keeps it out of shell history
  --json             print JSON on stdout and nothing else
  -h, --help         show this`;
