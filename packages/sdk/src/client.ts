import { withListing, type ListableClient, type ListingClient } from '@sweet.beats/console-api';
import { isNonNil } from '@sweet.beats/types';
import { Context, Effect, Layer } from 'effect';
import { FetchHttpClient, type HttpClient } from 'effect/unstable/http';
import { makeBaseClient } from './base-client.ts';
import type { SweetBeatsConfig } from './config.ts';
import { SweetBeatsConnection } from './connection.ts';
import { events, type EventsOptions } from './events.ts';
import { paginate } from './paginate.ts';

export type SweetBeatsClient = ListingClient<ListableClient>;

export const makeClient = (
  config: SweetBeatsConfig,
): Effect.Effect<SweetBeatsClient, never, HttpClient.HttpClient> =>
  Effect.map(makeBaseClient(config), withListing);

export const httpLayer = (config: SweetBeatsConfig): Layer.Layer<HttpClient.HttpClient> =>
  isNonNil(config.fetch)
    ? FetchHttpClient.layer.pipe(Layer.provide(Layer.succeed(FetchHttpClient.Fetch, config.fetch)))
    : FetchHttpClient.layer;

export class SweetBeats extends Context.Service<SweetBeats, SweetBeatsClient>()(
  '@sweet.beats/sdk/SweetBeats',
) {
  static readonly layer = (
    config: SweetBeatsConfig,
  ): Layer.Layer<SweetBeats | SweetBeatsConnection> =>
    Layer.mergeAll(
      Layer.effect(SweetBeats, makeClient(config)),
      Layer.succeed(SweetBeatsConnection, config),
    ).pipe(Layer.provide(httpLayer(config)));

  static readonly events = (options?: EventsOptions) => events(options);

  static readonly paginate = paginate;
}
