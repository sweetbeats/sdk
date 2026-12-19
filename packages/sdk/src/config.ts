import type { StationSlug } from '@sweet.beats/db';
import { stationOrigin } from '@sweet.beats/routes/station-origin';
import { PUBLIC_SERVICE_ADDRESSING } from '@sweet.beats/routes/zone';
import { isNonNil, type ApiToken, type Secret, type Url } from '@sweet.beats/types';

export type SweetBeatsToken = ApiToken | Secret<'oauthAccessToken'>;

export type SweetBeatsConfig = {
  readonly station: StationSlug;
  readonly token: SweetBeatsToken;
  readonly fetch?: typeof globalThis.fetch | undefined;
  // Where the station answers when it is not at its own `<slug>.<zone>` on the public service's zone
  // address: a local station under `alchemy dev`.
  readonly origin?: Url | undefined;
};

// The SDK is a client of the public service, which has no deployment to ask a
// zone of; a station elsewhere is reached with `origin`.
export const originOf = (config: SweetBeatsConfig): Url =>
  isNonNil(config.origin)
    ? config.origin
    : stationOrigin(PUBLIC_SERVICE_ADDRESSING, config.station);
