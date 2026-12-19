import { StationSlug } from '@sweet.beats/db';
import type { SweetBeatsConfig, SweetBeatsToken } from '@sweet.beats/sdk';
import { ApiToken, isNonNil, toEpochMs, type Timestamp, Url } from '@sweet.beats/types';
import { Result, Schema } from 'effect';
import isNil from 'lodash/isNil.js';
import { redact, type ConfigStore, type CredentialStore } from './store.ts';

// Which station, which credential, which address. Flags first, then the
// environment, then what `use` and `login` stored.

export type Env = Readonly<Record<string, string | undefined>>;

export type ContextFlags = {
  readonly station: string | undefined;
  readonly token: string | undefined;
  readonly origin: string | undefined;
};

type Resolved = {
  readonly config: SweetBeatsConfig;
  // Every token text in play, for taking it out of anything printed.
  readonly secrets: readonly string[];
};

export type Resolution =
  | { readonly kind: 'resolved'; readonly resolved: Resolved }
  | { readonly kind: 'missing'; readonly message: string };

const missing = (message: string): Resolution => ({ kind: 'missing', message });

const decodeStation = Schema.decodeUnknownResult(StationSlug);
const decodeApiToken = Schema.decodeUnknownResult(ApiToken);
const decodeUrl = Schema.decodeUnknownResult(Url);

// A decode failure is carried, with the text it rejected taken out: a schema
// error quotes its input, and for a token that is the token.
const decoded = <A>(
  result: Result.Result<A, { readonly message: string }>,
  label: string,
  secret: string,
): Result.Result<A, string> =>
  Result.isSuccess(result)
    ? Result.succeed(result.success)
    : Result.fail(`${label}: ${redact(result.failure.message, [secret])}`);

const expired = (expiresAt: Timestamp | undefined, now: Timestamp): boolean =>
  !isNil(expiresAt) && toEpochMs(expiresAt) <= toEpochMs(now);

const tokenFrom = async (
  station: StationSlug,
  flags: ContextFlags,
  env: Env,
  credentials: CredentialStore,
  now: Timestamp,
): Promise<Result.Result<SweetBeatsToken, string>> => {
  const given = flags.token ?? env['SWEETBEATS_TOKEN'];
  if (!isNil(given)) {
    return decoded(decodeApiToken(given), 'the token is not an API token', given);
  }
  const stored = await credentials.get(station);
  if (isNil(stored)) {
    return Result.fail(
      `no credential for ${station}: pass --token, set SWEETBEATS_TOKEN, or run: sweetbeats login`,
    );
  }
  return expired(stored.expiresAt, now)
    ? Result.fail(`the stored credential for ${station} has expired. Run: sweetbeats login`)
    : Result.succeed(stored.token);
};

export const resolveContext = async (
  flags: ContextFlags,
  env: Env,
  stores: { readonly config: ConfigStore; readonly credentials: CredentialStore },
  now: Timestamp,
): Promise<Resolution> => {
  const config = await stores.config.get();
  const stationText = flags.station ?? env['SWEETBEATS_STATION'] ?? config.station;
  if (isNil(stationText)) {
    return missing(
      'no station: pass --station, set SWEETBEATS_STATION, or run: sweetbeats use <station>',
    );
  }
  const station = decoded(decodeStation(stationText), 'the station is not a station slug', '');
  if (Result.isFailure(station)) {
    return missing(station.failure);
  }
  const token = await tokenFrom(station.success, flags, env, stores.credentials, now);
  if (Result.isFailure(token)) {
    return missing(token.failure);
  }
  // A stored origin is the address of the station it was stored with.
  const storedOrigin = config.station === station.success ? config.origin : undefined;
  const originText = flags.origin ?? env['SWEETBEATS_ORIGIN'] ?? storedOrigin;
  const origin = isNil(originText)
    ? undefined
    : decoded(decodeUrl(originText), 'the origin is not a URL', '');
  if (isNonNil(origin) && Result.isFailure(origin)) {
    return missing(origin.failure);
  }
  return {
    kind: 'resolved',
    resolved: {
      config: {
        station: station.success,
        token: token.success,
        ...(isNil(origin) ? {} : { origin: origin.success }),
      },
      secrets: [token.success],
    },
  };
};

// For a command that only needs the station, which is the one thing a token
// is not needed to name: `login` and `logout`.
export const resolveStation = async (
  flags: Pick<ContextFlags, 'station'>,
  env: Env,
  config: ConfigStore,
): Promise<Result.Result<StationSlug, string>> => {
  const text = flags.station ?? env['SWEETBEATS_STATION'] ?? (await config.get()).station;
  return isNil(text)
    ? Result.fail(
        'no station: pass --station, set SWEETBEATS_STATION, or run: sweetbeats use <station>',
      )
    : decoded(decodeStation(text), 'the station is not a station slug', '');
};

export const decodeToken = (text: string): Result.Result<ApiToken, string> =>
  decoded(decodeApiToken(text), 'the token is not an API token', text);

export type Target = { readonly station: StationSlug; readonly origin: Url | undefined };

// The station and where it answers, with no credential: what a login needs
// before it has one, and what a refresh needs to find the one that is stored.
// The same order as `resolveContext`: flags, the environment, then what `use`
// stored (an origin only when it was stored with this station).
export const resolveTarget = async (
  flags: Pick<ContextFlags, 'station' | 'origin'>,
  env: Env,
  config: ConfigStore,
): Promise<Result.Result<Target, string>> => {
  const stored = await config.get();
  const stationText = flags.station ?? env['SWEETBEATS_STATION'] ?? stored.station;
  if (isNil(stationText)) {
    return Result.fail(
      'no station: pass --station, set SWEETBEATS_STATION, or run: sweetbeats use <station>',
    );
  }
  const station = decoded(decodeStation(stationText), 'the station is not a station slug', '');
  if (Result.isFailure(station)) {
    return Result.fail(station.failure);
  }
  const storedOrigin = stored.station === station.success ? stored.origin : undefined;
  const originText = flags.origin ?? env['SWEETBEATS_ORIGIN'] ?? storedOrigin;
  if (isNil(originText)) {
    return Result.succeed({ station: station.success, origin: undefined });
  }
  const origin = decoded(decodeUrl(originText), 'the origin is not a URL', '');
  return Result.isFailure(origin)
    ? Result.fail(origin.failure)
    : Result.succeed({ station: station.success, origin: origin.success });
};
