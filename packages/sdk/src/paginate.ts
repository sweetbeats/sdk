import type { PageCursor } from '@sweet.beats/console-api';
import { Effect, Option, Stream } from 'effect';
import {
  isListedPage,
  type ListedItem,
  type ListedResult,
  type ListMethod,
  mismatch,
  type ListedResource,
  type PromisedListMethod,
} from '@sweet.beats/console-api';

export type Page<A> = {
  readonly items: ReadonlyArray<A>;
  readonly nextCursor: PageCursor | null;
};

export type CursorRequest = {
  readonly query?: { readonly cursor?: PageCursor | undefined } | undefined;
};

// A page and the response beside it is one answer per call, not a stream of
// rows, so a walk takes only the default response mode.
type DecodedOnly = { readonly responseMode?: undefined };

const withCursor = <Request extends CursorRequest>(
  request: Request,
  cursor: PageCursor | undefined,
): Request => ({ ...request, query: { ...request.query, cursor } });

// Every row of a list, page after page, typed by the `fields` and `expand` the
// request names.
const walk = <Resource extends ListedResource, Request extends CursorRequest, Error, Services>(
  resource: Resource,
  request: Request,
  fetch: (next: Request) => Effect.Effect<ListedResult<Resource, Request>, Error, Services>,
): Stream.Stream<ListedItem<Resource, Request>, Error, Services> =>
  Stream.paginate(request.query?.cursor, (cursor) =>
    Effect.flatMap(fetch(withCursor(request, cursor)), (answer) =>
      isListedPage(resource, request, answer)
        ? Effect.succeed([answer.items, Option.fromNullishOr(answer.nextCursor)] as const)
        : Effect.die(mismatch(request)),
    ),
  );

export const paginate = <
  Resource extends ListedResource,
  Request extends CursorRequest,
  Error,
  Services,
  const Query extends Request & DecodedOnly,
>(
  list: ListMethod<Resource, Request, Error, Services>,
  request: Query,
): Stream.Stream<ListedItem<Resource, Query>, Error, Services> =>
  walk(list.resource, request, (next) => list(next));

export const paginatePromise = <
  Resource extends ListedResource,
  Request extends CursorRequest,
  const Query extends Request & DecodedOnly,
>(
  list: PromisedListMethod<Resource, Request>,
  request: Query,
): AsyncIterable<ListedItem<Resource, Query>> =>
  Stream.toAsyncIterable(
    walk(list.resource, request, (next) =>
      Effect.tryPromise({ try: () => list(next), catch: (error) => error }),
    ),
  );
