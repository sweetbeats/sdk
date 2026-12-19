import { PublicApi, type ListableClient } from '@sweet.beats/console-api';
import type { Effect } from 'effect';
import { HttpClient, HttpClientRequest } from 'effect/unstable/http';
import { HttpApiClient } from 'effect/unstable/httpapi';
import { originOf, type SweetBeatsConfig } from './config.ts';

// The client the contract generates, before the paged lists are typed by what
// a call names (`withListing`, in console-api). Its type is stated by name:
// inferred, the declaration file would spell out every endpoint here, and
// again wherever this is used.
export const makeBaseClient = (
  config: SweetBeatsConfig,
): Effect.Effect<ListableClient, never, HttpClient.HttpClient> =>
  HttpApiClient.make(PublicApi, {
    baseUrl: originOf(config),
    transformClient: HttpClient.mapRequest(HttpClientRequest.bearerToken(config.token)),
  });
