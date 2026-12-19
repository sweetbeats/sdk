import {
  type AuxEntityName,
  type AuxEventId,
  type AuxEventName,
  type AuxValueKey,
  type AuxSocket,
  createAuxSubscriber,
  type OpenAuxSocket,
} from '@sweet.beats/aux';
import { EventsCloseCode, Forbidden, Unauthorized } from '@sweet.beats/console-api';
import { ConsoleEventName } from '@sweet.beats/db';
import { isNonNil, strongValues, type Timestamp } from '@sweet.beats/types';
import { Cause, Effect, Queue, Schema, Stream } from 'effect';
import { originOf } from './config.ts';
import { SweetBeatsConnection } from './connection.ts';

const EVENTS_PATH = '/api/v1/events';
const EVENTS_SUBPROTOCOL = 'bearer';

export type EventName = ConsoleEventName;

export type SweetBeatsEvent = {
  readonly id: AuxEventId;
  readonly at: Timestamp;
  readonly name: EventName;
  readonly data: unknown;
};

export type EventSocket = AuxSocket;

export type OpenEventSocket = OpenAuxSocket;

export type EventsOptions = {
  readonly types?: ReadonlyArray<EventName> | undefined;
  readonly after?: AuxEventId | undefined;
  readonly openSocket?: OpenEventSocket | undefined;
  readonly reconnect?: { readonly minMs: number; readonly maxMs: number } | undefined;
};

export type EventsRefused = Unauthorized | Forbidden;

type EventsVocabulary = { readonly entity: never; readonly key: never; readonly event: EventName };

const isEventName = Schema.is(Schema.Literals(ConsoleEventName));

const REFUSAL = {
  [EventsCloseCode.unauthorized]: () => new Unauthorized(),
  [EventsCloseCode.forbidden]: () => new Forbidden(),
} as const satisfies Record<number, () => EventsRefused>;

const refusalOf = (code: number): EventsRefused | undefined =>
  code === EventsCloseCode.unauthorized || code === EventsCloseCode.forbidden
    ? REFUSAL[code]()
    : undefined;

const socketUrl = (origin: string, types: ReadonlyArray<EventName> | undefined): string => {
  const url = new URL(EVENTS_PATH, origin);
  if (isNonNil(types)) {
    url.searchParams.set('types', types.join(','));
  }
  return url.toString();
};

// Ends with `Unauthorized` or `Forbidden` when the station closes the socket
// with the code for it, because retrying a credential the feed has refused
// cannot succeed. Every other close reconnects with backoff, resuming after the
// last event seen.
export const events = (
  options: EventsOptions = {},
): Stream.Stream<SweetBeatsEvent, EventsRefused, SweetBeatsConnection> =>
  Stream.unwrap(
    Effect.gen(function* () {
      const config = yield* SweetBeatsConnection;
      const { token } = config;
      const url = socketUrl(originOf(config), options.types);
      return Stream.callback<SweetBeatsEvent, EventsRefused>((queue) =>
        Effect.asVoid(
          Effect.acquireRelease(
            Effect.sync(() =>
              createAuxSubscriber<EventsVocabulary>({
                url,
                protocols: [EVENTS_SUBPROTOCOL, token],
                after: options.after,
                reconnect: options.reconnect,
                openSocket: options.openSocket,
                vocabulary: {
                  isEntity: (_value: AuxEntityName): _value is never => false,
                  isKey: (_value: AuxValueKey): _value is never => false,
                  isEvent: (value: AuxEventName): value is AuxEventName & EventName =>
                    isEventName(value),
                },
                terminalCloseCodes: strongValues(EventsCloseCode),
                onTerminalClose: (code) => {
                  const refusal = refusalOf(code);
                  if (isNonNil(refusal)) {
                    Queue.failCauseUnsafe(queue, Cause.fail(refusal));
                  }
                },
                onEvent: (name, data, message) => {
                  Queue.offerUnsafe(queue, { id: message.id, at: message.at, name, data });
                },
              }),
            ),
            (stop) => Effect.sync(stop),
          ),
        ),
      );
    }),
  );
