import { Timestamp } from '../../types/src/index.js';
import { type AuxEventId, type EventMessage, type AuxVocabulary, type AuxVocabularyGuards } from './messages.js';
export type AuxSocket = {
    readonly send: (data: string) => void;
    readonly close: () => void;
    readonly addEventListener: (type: 'open' | 'message' | 'close' | 'error', listener: (event: unknown) => void) => void;
};
export type OpenAuxSocket = (url: string, protocols: ReadonlyArray<string>) => AuxSocket;
export type DeltaReached = {
    readonly mark: Timestamp;
    readonly complete: boolean;
};
export type ApplyDelta = (since: Timestamp) => Promise<DeltaReached | void>;
export type Watermarks<Entity extends string> = {
    readonly read: (entity: Entity) => Timestamp | undefined;
    readonly write: (mark: {
        readonly entity: Entity;
        readonly watermark: Timestamp;
    }) => Promise<void>;
};
export type SubscriberOptions<V extends AuxVocabulary> = {
    readonly url: string;
    readonly protocols?: ReadonlyArray<string> | undefined;
    readonly openSocket?: OpenAuxSocket | undefined;
    readonly after?: AuxEventId | undefined;
    readonly reconnect?: {
        readonly minMs: number;
        readonly maxMs: number;
    } | undefined;
    readonly terminalCloseCodes?: ReadonlyArray<number> | undefined;
    readonly onTerminalClose?: ((code: number) => void) | undefined;
    readonly appliers?: Readonly<Partial<Record<V['entity'], ApplyDelta>>> | undefined;
    readonly vocabulary: AuxVocabularyGuards<V>;
    readonly watermarks?: Watermarks<V['entity']> | undefined;
    readonly ready?: ((entity: V['entity']) => Promise<void> | undefined) | undefined;
    readonly values?: Readonly<Partial<Record<V['key'], (value: unknown) => void>>> | undefined;
    readonly valuePrefixes?: Readonly<Record<string, (key: V['key'], value: unknown) => void>> | undefined;
    readonly onSnapshot?: (() => void) | undefined;
    readonly onEvent?: ((name: V['event'], data: unknown, message: EventMessage) => void) | undefined;
};
/**
 * Opens the aux send and applies row-level deltas to whatever the appliers
 * write into.
 *
 * Every message carries the server's full watermark map. For each entity ahead
 * of ours we fetch since our own mark and write the changed rows in. Reconnect
 * needs no special handling, because the server sends the map on connect: a
 * client returning from offline takes the identical path as one receiving a live
 * change, and catches up in one request however long it was away.
 *
 * Returns a function that stops it.
 */
export declare const createAuxSubscriber: <V extends AuxVocabulary>(options: SubscriberOptions<V>) => (() => void);
