import { Effect, Exit, Cause, Stream } from 'effect';
import { strongEntries, strongFromEntries } from '@sweet.beats/types';
import { httpLayer, makeClient, type SweetBeatsClient } from './client.ts';
import type { SweetBeatsConfig } from './config.ts';
import { SweetBeatsConnection } from './connection.ts';
import { events, type EventsOptions, type EventsRefused, type SweetBeatsEvent } from './events.ts';
import {
  type clientLists,
  type ListedResource,
  type ListMethod,
  type PromisedListMethod,
} from '@sweet.beats/console-api';
import { paginatePromise } from './paginate.ts';

export type Promised<Node> = {
  readonly [Key in keyof Node]: Node[Key] extends (
    ...args: infer Args
  ) => Effect.Effect<infer Success, infer _Error, infer _Services>
    ? (...args: Args) => Promise<Success>
    : Promised<Node[Key]>;
};

// A list method is generic in its request, which the `infer` in `Promised`
// would erase, so each is read back off its own `ListMethod` type and given the
// same generic form with a Promise for its answer.
type PromisedLists<Group, Listed> = {
  readonly [Name in keyof Listed & keyof Group]: Group[Name] extends ListMethod<
    infer Resource extends ListedResource,
    infer Request,
    infer _Error,
    infer _Services
  >
    ? PromisedListMethod<Resource, Request>
    : never;
};

type PromisedClient<Client> = Promised<Omit<Client, keyof typeof clientLists>> & {
  readonly [Group in keyof typeof clientLists & keyof Client]: Promised<
    Omit<Client[Group], keyof (typeof clientLists)[Group]>
  > &
    PromisedLists<Client[Group], (typeof clientLists)[Group]>;
};

export type EventFeed = AsyncIterable<SweetBeatsEvent> & { readonly close: () => void };

export type SweetBeatsPromiseClient = PromisedClient<SweetBeatsClient> & {
  readonly events: (options?: EventsOptions) => EventFeed;
  readonly paginate: typeof paginatePromise;
};

type EffectMethod = (...args: ReadonlyArray<unknown>) => Effect.Effect<unknown, unknown>;

const isMethod = (value: unknown): value is EffectMethod => typeof value === 'function';

const isNode = (value: unknown): value is Record<string, unknown> =>
  typeof value === 'object' && value !== null;

// A failure rejects with the contract's own error instance, not the
// FiberFailure `Effect.runPromise` would wrap it in, so `instanceof` and `_tag`
// both work on what a caller catches.
const promisify =
  (method: EffectMethod) =>
  async (...args: ReadonlyArray<unknown>): Promise<unknown> => {
    const exit = await Effect.runPromiseExit(method(...args));
    if (Exit.isSuccess(exit)) {
      return exit.value;
    }
    throw Cause.squash(exit.cause);
  };

const adapt = (node: Record<string, unknown>): Record<string, unknown> =>
  strongFromEntries(
    strongEntries(node).map(([key, child]) => [
      key,
      isMethod(child)
        ? Object.assign(promisify(child), child)
        : isNode(child)
          ? adapt(child)
          : child,
    ]),
  );

// The one place the mapped type is taken on trust: the adapter rebuilds the
// client key for key, so the check is that every method became a function and
// every group stayed a group, which is what `Promised` says of it.
const mirrors = (source: unknown, adapted: unknown): boolean =>
  isMethod(source)
    ? typeof adapted === 'function'
    : isNode(source) && isNode(adapted)
      ? strongEntries(source).every(([key, child]) => mirrors(child, adapted[key]))
      : source === adapted;

const isPromised = <Node>(source: Node, adapted: unknown): adapted is PromisedClient<Node> =>
  mirrors(source, adapted);

const feedOf = (stream: Stream.Stream<SweetBeatsEvent, EventsRefused>): EventFeed => {
  const closed = Promise.withResolvers<void>();
  const iterable = Stream.toAsyncIterable(
    Stream.interruptWhen(
      stream,
      Effect.promise(() => closed.promise),
    ),
  );
  return { [Symbol.asyncIterator]: () => iterable[Symbol.asyncIterator](), close: closed.resolve };
};

export const createClient = (config: SweetBeatsConfig): SweetBeatsPromiseClient => {
  const client = Effect.runSync(makeClient(config).pipe(Effect.provide(httpLayer(config))));
  const adapted = adapt(client);
  if (!isPromised(client, adapted)) {
    throw new Error('the Promise client does not mirror the Effect client');
  }
  return {
    ...adapted,
    events: (options) =>
      feedOf(events(options).pipe(Stream.provideService(SweetBeatsConnection, config))),
    paginate: paginatePromise,
  };
};
