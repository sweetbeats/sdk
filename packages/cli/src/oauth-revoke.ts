import { CLI_OAUTH_CLIENT_ID, DeviceRoutes } from '@sweet.beats/routes';
import type { Secret } from '@sweet.beats/types';
import { REFRESH_TIMEOUT_MS } from './lock.ts';
import type { Deps } from './command.ts';
import { postForm } from './oauth-token.ts';
import type { Credential } from './store.ts';

// Ending a login at the station (RFC 7009). The client is public, so the
// request names the client and the token and carries no secret: the provider
// lets a client revoke only a token it was issued. Revoking the refresh token
// ends this login's renewals and deletes the access tokens issued from it, so
// the access token stops working at once rather than at its hour's end. Other
// logins the member holds are other refresh tokens and are untouched.

export type Revocation =
  | { readonly kind: 'revoked' }
  // The station was not told, so the login stays good there until it lapses or
  // the member revokes it under Installed apps.
  | { readonly kind: 'not-told'; readonly reason: string };

type Held = Extract<Credential, { readonly kind: 'oauth' }>;

const tokenToSend = (
  credential: Held,
): { readonly token: Secret<'oauthRefreshToken' | 'oauthAccessToken'>; readonly hint: string } =>
  credential.refreshToken === undefined
    ? { token: credential.token, hint: 'access_token' }
    : { token: credential.refreshToken, hint: 'refresh_token' };

export const revokeLogin = async (
  deps: Pick<Deps, 'fetch' | 'clock' | 'signal'>,
  origin: string,
  credential: Held,
): Promise<Revocation> => {
  const { token, hint } = tokenToSend(credential);
  const sent = await postForm(
    { ...deps, signal: AbortSignal.any([deps.signal, AbortSignal.timeout(REFRESH_TIMEOUT_MS)]) },
    `${origin}${DeviceRoutes.revoke}`,
    { token, token_type_hint: hint, client_id: CLI_OAUTH_CLIENT_ID },
  );
  if ('reason' in sent) {
    return { kind: 'not-told', reason: `could not reach ${origin}: ${sent.reason}` };
  }
  return sent.status === 200
    ? { kind: 'revoked' }
    : { kind: 'not-told', reason: `the station answered status ${sent.status}` };
};
