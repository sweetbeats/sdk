import {
  CLI_DEFAULT_SCOPES,
  CLI_OAUTH_CLIENT_ID,
  DEVICE_CODE_GRANT_TYPE,
  DeviceRoutes,
  OFFLINE_ACCESS_SCOPE,
  PUBLIC_SERVICE_ADDRESSING,
  stationOrigin,
} from '@sweet.beats/routes';
import { createClient } from '@sweet.beats/sdk';
import { Secret, toEpochMs, type Url } from '@sweet.beats/types';
import { Option, Result, Schema } from 'effect';
import isNil from 'lodash/isNil.js';
import { contextFlagsOf, isSet, textsOf, type Call, type Deps } from './command.ts';
import { resolveTarget } from './context.ts';
import { renderFailure } from './failure.ts';
import { answerOf, decodeFailure, postForm, type Tokens } from './oauth-token.ts';
import { renderJson } from './render.ts';

// `sweetbeats login` with no token: the OAuth device authorization grant
// (RFC 8628). The CLI asks the station for a code, prints it with an address,
// and polls the token endpoint while the member approves it in a browser. What
// it ends up holding is an access token and a refresh token from the station's
// own authorization server, not a session and not an API token.
//
// Everything that reaches outside, the network, the clock, the waiting and the
// interrupt, arrives in `Deps`.

const INTERRUPTED = 130;
// RFC 8628 §3.5: a `slow_down` answer adds five seconds to the interval.
const SLOW_DOWN_MS = 5000;
const DEFAULT_INTERVAL_SECONDS = 5;
// Consecutive polls that got no answer at all before the wait is given up.
const MAX_UNREACHED = 3;

const deviceCodeSchema = Schema.Struct({
  device_code: Secret('oauthDeviceCode'),
  user_code: Schema.NonEmptyString,
  verification_uri: Schema.NonEmptyString,
  verification_uri_complete: Schema.optional(Schema.NonEmptyString),
  expires_in: Schema.Number,
  interval: Schema.optional(Schema.Number),
});
type DeviceGrant = typeof deviceCodeSchema.Type;

const decodeGrant = Schema.decodeUnknownOption(deviceCodeSchema);

const SCOPE_SHAPE = /^[a-z][a-z-]*:[a-z][a-z-]*$/;

// `--scope plays:view --scope show:view`, or one flag with commas or spaces.
const requestedScopes = (call: Call): Result.Result<readonly string[], string> => {
  const given = textsOf(call, 'scope')
    .flatMap((text) => text.split(/[\s,]+/))
    .filter(Boolean);
  const bad = given.find((scope) => !SCOPE_SHAPE.test(scope));
  return isNil(bad)
    ? Result.succeed(given.length === 0 ? CLI_DEFAULT_SCOPES : given)
    : Result.fail(`${bad} is not a scope: a scope is <resource>:<verb>, such as plays:view`);
};

const minutes = (seconds: number): string => {
  const whole = Math.max(1, Math.round(seconds / 60));
  return whole === 1 ? '1 minute' : `${whole} minutes`;
};

const announce = (deps: Deps, grant: DeviceGrant): void => {
  const address = grant.verification_uri_complete ?? grant.verification_uri;
  deps.out.stderr(
    isNil(grant.verification_uri_complete)
      ? `Open ${address} in a browser and enter the code ${grant.user_code}.`
      : `Open this address in a browser, and sign in if it asks:\n  ${address}`,
  );
  deps.out.stderr(`The code is ${grant.user_code}. Check that it matches before you approve.`);
  deps.out.stderr(
    `Waiting for approval. The code expires in ${minutes(grant.expires_in)}. Press Ctrl-C to cancel.`,
  );
};

const requestGrant = async (
  deps: Deps,
  origin: string,
  scopes: readonly string[],
): Promise<Result.Result<DeviceGrant, string>> => {
  const sent = await postForm(deps, `${origin}${DeviceRoutes.code}`, {
    client_id: CLI_OAUTH_CLIENT_ID,
    scope: [...scopes, OFFLINE_ACCESS_SCOPE].join(' '),
  });
  if ('reason' in sent) {
    return Result.fail(`could not reach ${origin}: ${sent.reason}`);
  }
  const grant = sent.status === 200 ? decodeGrant(sent.body) : Option.none();
  if (Option.isSome(grant)) {
    return Result.succeed(grant.value);
  }
  const failure = decodeFailure(sent.body);
  return Result.fail(
    `the station did not start a login (status ${sent.status}${isNil(failure) ? '' : `, ${failure.description ?? failure.error}`}). Mint an API token in the console and run: sweetbeats login --token <token>`,
  );
};

type Outcome =
  | { readonly kind: 'approved'; readonly tokens: Tokens }
  | { readonly kind: 'ended'; readonly message: string; readonly exitCode: number };

const ended = (message: string, exitCode = 1): Outcome => ({ kind: 'ended', message, exitCode });

const cancelled = ended('login cancelled', INTERRUPTED);

const poll = async (
  deps: Deps,
  origin: string,
  grant: DeviceGrant,
  deadline: number,
  intervalMs: number,
  unreached: number,
): Promise<Outcome> => {
  if (!(await deps.sleep(intervalMs, deps.signal))) {
    return cancelled;
  }
  if (toEpochMs(deps.clock()) >= deadline) {
    return ended('the code expired before it was approved. Run sweetbeats login again');
  }
  const answer = await answerOf(deps, `${origin}${DeviceRoutes.token}`, {
    grant_type: DEVICE_CODE_GRANT_TYPE,
    device_code: grant.device_code,
    client_id: CLI_OAUTH_CLIENT_ID,
  });
  if (deps.signal.aborted) {
    return cancelled;
  }
  if (answer.kind === 'tokens') {
    return { kind: 'approved', tokens: answer.tokens };
  }
  if (answer.kind === 'unreachable') {
    return unreached + 1 >= MAX_UNREACHED
      ? ended(`could not reach ${origin}: ${answer.reason}`)
      : poll(deps, origin, grant, deadline, intervalMs, unreached + 1);
  }
  const code = answer.failure?.error;
  if (code === 'authorization_pending') {
    return poll(deps, origin, grant, deadline, intervalMs, 0);
  }
  if (code === 'slow_down' || answer.status === 429) {
    return poll(deps, origin, grant, deadline, intervalMs + SLOW_DOWN_MS, 0);
  }
  if (code === 'access_denied') {
    return ended('the login was denied');
  }
  if (code === 'expired_token') {
    return ended('the code expired before it was approved. Run sweetbeats login again');
  }
  return ended(
    `the station refused the login (status ${answer.status}${isNil(answer.failure) ? '' : `, ${answer.failure.description ?? answer.failure.error}`})`,
  );
};

export const runDeviceLogin = async (call: Call, deps: Deps): Promise<number> => {
  const json = isSet(call, 'json');
  const target = await resolveTarget(contextFlagsOf(call), deps.env, deps.stores.config);
  if (Result.isFailure(target)) {
    deps.out.stderr(`sweetbeats: ${target.failure}`);
    return 2;
  }
  const scopes = requestedScopes(call);
  if (Result.isFailure(scopes)) {
    deps.out.stderr(`sweetbeats: ${scopes.failure}`);
    return 2;
  }
  const { station } = target.success;
  const origin: Url = target.success.origin ?? stationOrigin(PUBLIC_SERVICE_ADDRESSING, station);

  const grant = await requestGrant(deps, origin, scopes.success);
  if (Result.isFailure(grant)) {
    deps.out.stderr(`sweetbeats: ${grant.failure}`);
    return 1;
  }
  announce(deps, grant.success);
  const interval = (grant.success.interval ?? DEFAULT_INTERVAL_SECONDS) * 1000;
  const deadline = toEpochMs(deps.clock()) + grant.success.expires_in * 1000;
  const outcome = await poll(deps, origin, grant.success, deadline, interval, 0);
  if (outcome.kind === 'ended') {
    deps.out.stderr(`sweetbeats: ${outcome.message}`);
    return outcome.exitCode;
  }

  const { tokens } = outcome;
  const secrets = [tokens.access, ...(isNil(tokens.refresh) ? [] : [tokens.refresh])];
  try {
    const viewer = await createClient({
      station,
      token: tokens.access,
      fetch: deps.fetch,
      origin: target.success.origin,
    }).viewer.me();
    await deps.stores.credentials.put(station, {
      kind: 'oauth',
      token: tokens.access,
      ...(isNil(tokens.refresh) ? {} : { refreshToken: tokens.refresh }),
      expiresAt: tokens.expiresAt,
    });
    deps.out.stdout(
      json
        ? renderJson({ station, name: viewer.name, email: viewer.email })
        : `logged in to ${station} as ${viewer.name} <${viewer.email}>`,
    );
    return 0;
  } catch (error) {
    deps.out.stderr(renderFailure(error, { json, secrets }));
    return 1;
  }
};
