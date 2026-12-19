import isNil from 'lodash/isNil.js';
import { StationSlug } from '@sweet.beats/db';
import { ApiToken, isNonNil, Secret, strongValues, Timestamp, Url } from '@sweet.beats/types';
import { Result, Schema } from 'effect';
import { withLock, type LockPort, type Locked, type Waiting } from './lock.ts';

// What the CLI keeps between runs: the current station (`config.json`) and the
// credential for each station (`credentials.json`). Both are decoded through a
// schema, and a file that does not decode is reported and left as it is: the
// next write would otherwise replace something the person may have edited by
// hand, or a credential they cannot recover.

const STORE_FILES = ['config.json', 'credentials.json'] as const;
export type StoreFile = (typeof STORE_FILES)[number];

// Where the files live. Behind a port so the commands run without a home
// directory, and so a login that produces a credential some other way (the
// device flow) writes through the same `CredentialStore`.
export type StorePort = {
  readonly read: (file: StoreFile) => Promise<string | null>;
  readonly write: (file: StoreFile, text: string) => Promise<void>;
  readonly describe: (file: StoreFile) => string;
  // The lock beside the files, for a read-modify-write that must not interleave
  // with another process's (`lock.ts`). A port that has none, a test's, runs
  // the work unlocked.
  readonly lock?: LockPort;
};

export class StoreError extends Error {
  constructor(message: string) {
    super(message);
    this.name = 'StoreError';
  }
}

const configSchema = Schema.Struct({
  station: Schema.optionalKey(StationSlug),
  origin: Schema.optionalKey(Url),
});
type Config = typeof configSchema.Type;

const apiTokenCredential = Schema.Struct({
  kind: Schema.Literal('api-token'),
  token: ApiToken,
  expiresAt: Schema.optionalKey(Timestamp),
});

// The access token lasts an hour. `refreshToken` is what renews it: the server
// rotates it on every use, so a refresh writes the new one back before the new
// access token is used (`oauth-refresh.ts`).
const oauthCredential = Schema.Struct({
  kind: Schema.Literal('oauth'),
  token: Secret('oauthAccessToken'),
  refreshToken: Schema.optionalKey(Secret('oauthRefreshToken')),
  expiresAt: Schema.optionalKey(Timestamp),
});

const credentialSchema = Schema.Union([apiTokenCredential, oauthCredential]);
export type Credential = typeof credentialSchema.Type;

const credentialsSchema = Schema.Record(StationSlug, credentialSchema);
type Credentials = typeof credentialsSchema.Type;

const isRecord = (value: unknown): value is Record<string, unknown> =>
  typeof value === 'object' && isNonNil(value);

// Every token text in a parsed credentials file, so a schema error that quotes
// the value it rejected can be printed with the value taken out.
const tokensIn = (value: unknown): readonly string[] =>
  isRecord(value)
    ? strongValues(value).flatMap((entry) =>
        isRecord(entry)
          ? [entry['token'], entry['refreshToken']].filter(
              (text): text is string => typeof text === 'string',
            )
          : [],
      )
    : [];

export const redact = (text: string, secrets: readonly string[]): string =>
  secrets
    .filter((secret) => secret !== '')
    .reduce((message, secret) => message.replaceAll(secret, '<redacted>'), text);

const parseJson = (text: string): Result.Result<unknown, null> => {
  try {
    return Result.succeed(JSON.parse(text));
  } catch {
    // The parser's message quotes the text it stopped at, which in
    // `credentials.json` is a token.
    return Result.fail(null);
  }
};

const decodeFile = <S extends Schema.Decoder<unknown>>(
  port: StorePort,
  file: StoreFile,
  schema: S,
  text: string,
): S['Type'] => {
  const where = port.describe(file);
  const parsed = parseJson(text);
  if (Result.isFailure(parsed)) {
    throw new StoreError(`${where} is not valid JSON. It has been left as it is.`);
  }
  const decoded = Schema.decodeUnknownResult(schema)(parsed.success);
  if (Result.isFailure(decoded)) {
    throw new StoreError(
      `${where} is not in the expected shape. It has been left as it is.\n${redact(decoded.failure.message, tokensIn(parsed.success))}`,
    );
  }
  return decoded.success;
};

const encodeFile = (text: unknown): string => `${JSON.stringify(text, null, 2)}\n`;

export type ConfigStore = {
  readonly get: () => Promise<Config>;
  // Replaces the whole file: an origin belongs to the station it was set with.
  readonly set: (config: Config) => Promise<void>;
};

export const configStore = (port: StorePort): ConfigStore => ({
  get: async () => {
    const text = await port.read('config.json');
    return isNil(text) ? {} : decodeFile(port, 'config.json', configSchema, text);
  },
  set: (config) => port.write('config.json', encodeFile(Schema.encodeSync(configSchema)(config))),
});

export type CredentialStore = {
  readonly get: (station: StationSlug) => Promise<Credential | null>;
  readonly put: (station: StationSlug, credential: Credential) => Promise<void>;
  // Whether there was a credential to remove.
  readonly remove: (station: StationSlug) => Promise<boolean>;
  // Runs `run` while no other process of this person holds the credentials
  // lock. A caller that reads, asks the station and writes does it here.
  readonly exclusively: <A>(waiting: Waiting, run: () => Promise<A>) => Promise<Locked<A>>;
};

export const credentialStore = (port: StorePort): CredentialStore => {
  const all = async (): Promise<Credentials> => {
    const text = await port.read('credentials.json');
    return isNil(text) ? {} : decodeFile(port, 'credentials.json', credentialsSchema, text);
  };
  const save = (credentials: Credentials): Promise<void> =>
    port.write('credentials.json', encodeFile(Schema.encodeSync(credentialsSchema)(credentials)));
  return {
    get: async (station) => (await all())[station] ?? null,
    put: async (station, credential) => save({ ...(await all()), [station]: credential }),
    remove: async (station) => {
      const { [station]: removed, ...rest } = await all();
      if (isNil(removed)) {
        return false;
      }
      await save(rest);
      return true;
    },
    exclusively: async (waiting, run) =>
      port.lock === undefined
        ? { kind: 'done', value: await run() }
        : withLock(port.lock, waiting, run),
  };
};
