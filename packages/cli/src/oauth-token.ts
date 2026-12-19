import { Secret, timestamp, toEpochMs, type Timestamp } from '@sweet.beats/types';
import { Option, Schema } from 'effect';
import type { Deps } from './command.ts';

// The station's token endpoint, as the CLI speaks to it: a form in, JSON out.
// Both halves of a login use it (the device-code poll and the refresh), so the
// request, the two answers and the clock arithmetic are here once.

export type Tokens = {
  readonly access: Secret<'oauthAccessToken'>;
  readonly refresh: Secret<'oauthRefreshToken'> | undefined;
  readonly expiresAt: Timestamp;
};

const tokenSetSchema = Schema.Struct({
  access_token: Secret('oauthAccessToken'),
  refresh_token: Schema.optional(Secret('oauthRefreshToken')),
  expires_in: Schema.Number,
});

const failureSchema = Schema.Struct({
  error: Schema.String,
  error_description: Schema.optional(Schema.String),
});

export type OAuthFailure = {
  readonly error: string;
  readonly description: string | undefined;
};

export type Answer =
  | { readonly kind: 'tokens'; readonly tokens: Tokens }
  | { readonly kind: 'failure'; readonly status: number; readonly failure: OAuthFailure | null }
  // The request never got an answer: no connection, or the run was interrupted.
  | { readonly kind: 'unreachable'; readonly reason: string };

export const decodeFailure = (body: unknown): OAuthFailure | null =>
  Option.match(Schema.decodeUnknownOption(failureSchema)(body), {
    onNone: () => null,
    onSome: (failure) => ({ error: failure.error, description: failure.error_description }),
  });

// `expires_in` is seconds from the answer, so the instant is the clock's, plus.
const expiryAfter = (now: Timestamp, seconds: number): Timestamp =>
  timestamp(new Date(toEpochMs(now) + seconds * 1000));

const decodeTokens = (body: unknown, now: Timestamp): Tokens | null =>
  Option.match(Schema.decodeUnknownOption(tokenSetSchema)(body), {
    onNone: () => null,
    onSome: (set) => ({
      access: set.access_token,
      refresh: set.refresh_token,
      expiresAt: expiryAfter(now, set.expires_in),
    }),
  });

const readBody = async (response: Response): Promise<unknown> => {
  try {
    return await response.json();
  } catch {
    return null;
  }
};

// One POST of a form. A failed connection is an answer too, so a caller
// chooses what to do with it: a poll tries again, a refresh may carry on with
// the access token it holds.
export const postForm = async (
  deps: Pick<Deps, 'fetch' | 'clock' | 'signal'>,
  url: string,
  fields: Readonly<Record<string, string>>,
): Promise<{ readonly status: number; readonly body: unknown } | { readonly reason: string }> => {
  const send = deps.fetch ?? globalThis.fetch;
  try {
    const response = await send(url, {
      method: 'POST',
      headers: { 'content-type': 'application/x-www-form-urlencoded', accept: 'application/json' },
      body: new URLSearchParams(fields).toString(),
      signal: deps.signal,
    });
    return { status: response.status, body: await readBody(response) };
  } catch (error) {
    return { reason: error instanceof Error ? error.message : `${error}` };
  }
};

export const answerOf = async (
  deps: Pick<Deps, 'fetch' | 'clock' | 'signal'>,
  url: string,
  fields: Readonly<Record<string, string>>,
): Promise<Answer> => {
  const sent = await postForm(deps, url, fields);
  if ('reason' in sent) {
    return { kind: 'unreachable', reason: sent.reason };
  }
  const tokens = sent.status === 200 ? decodeTokens(sent.body, deps.clock()) : null;
  return tokens === null
    ? { kind: 'failure', status: sent.status, failure: decodeFailure(sent.body) }
    : { kind: 'tokens', tokens };
};
