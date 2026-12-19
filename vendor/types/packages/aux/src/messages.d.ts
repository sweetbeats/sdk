import { Timestamp } from '../../types/src/index.js';
import { Schema } from 'effect';
export type AuxEntityName = string & {
    _auxEntityNameBrand: 'AuxEntityName';
};
export declare const AuxEntityName: Schema.refine<AuxEntityName, Schema.NonEmptyString>;
export type AuxValueKey = string & {
    _auxValueKeyBrand: 'AuxValueKey';
};
export declare const AuxValueKey: Schema.refine<AuxValueKey, Schema.NonEmptyString>;
export type AuxEventName = string & {
    _auxEventNameBrand: 'AuxEventName';
};
export declare const AuxEventName: Schema.refine<AuxEventName, Schema.NonEmptyString>;
export type AuxEventId = string & {
    _auxEventIdBrand: 'AuxEventId';
};
export declare const AuxEventId: Schema.refine<AuxEventId, Schema.String>;
export type AuxVocabulary = {
    readonly entity: string;
    readonly key: string;
    readonly event: string;
};
export type AuxVocabularyGuards<V extends AuxVocabulary> = {
    readonly isEntity: (value: AuxEntityName) => value is AuxEntityName & V['entity'];
    readonly isKey: (value: AuxValueKey) => value is AuxValueKey & V['key'];
    readonly isEvent: (value: AuxEventName) => value is AuxEventName & V['event'];
};
export declare const watermarkSchema: Schema.Struct<{
    readonly entity: Schema.refine<AuxEntityName, Schema.NonEmptyString>;
    readonly watermark: Schema.refine<Timestamp, Schema.String>;
}>;
export interface Watermark extends Schema.Struct.Type<typeof watermarkSchema.fields> {
}
export declare const watermarksMessageSchema: Schema.Struct<{
    readonly type: Schema.Literal<"watermarks">;
    readonly watermarks: Schema.$Array<Schema.Struct<{
        readonly entity: Schema.refine<AuxEntityName, Schema.NonEmptyString>;
        readonly watermark: Schema.refine<Timestamp, Schema.String>;
    }>>;
}>;
export interface WatermarksMessage extends Schema.Struct.Type<typeof watermarksMessageSchema.fields> {
}
export declare const valueMessageSchema: Schema.Struct<{
    readonly type: Schema.Literal<"value">;
    readonly key: Schema.refine<AuxValueKey, Schema.NonEmptyString>;
    readonly value: Schema.Unknown;
}>;
export interface ValueMessage extends Schema.Struct.Type<typeof valueMessageSchema.fields> {
}
export declare const eventMessageSchema: Schema.Struct<{
    readonly type: Schema.Literal<"event">;
    readonly id: Schema.refine<AuxEventId, Schema.String>;
    readonly at: Schema.refine<Timestamp, Schema.String>;
    readonly name: Schema.refine<AuxEventName, Schema.NonEmptyString>;
    readonly data: Schema.Unknown;
}>;
export interface EventMessage extends Schema.Struct.Type<typeof eventMessageSchema.fields> {
}
export declare const auxMessageSchema: Schema.Union<readonly [Schema.Struct<{
    readonly type: Schema.Literal<"watermarks">;
    readonly watermarks: Schema.$Array<Schema.Struct<{
        readonly entity: Schema.refine<AuxEntityName, Schema.NonEmptyString>;
        readonly watermark: Schema.refine<Timestamp, Schema.String>;
    }>>;
}>, Schema.Struct<{
    readonly type: Schema.Literal<"value">;
    readonly key: Schema.refine<AuxValueKey, Schema.NonEmptyString>;
    readonly value: Schema.Unknown;
}>, Schema.Struct<{
    readonly type: Schema.Literal<"event">;
    readonly id: Schema.refine<AuxEventId, Schema.String>;
    readonly at: Schema.refine<Timestamp, Schema.String>;
    readonly name: Schema.refine<AuxEventName, Schema.NonEmptyString>;
    readonly data: Schema.Unknown;
}>]>;
export type AuxMessage = typeof auxMessageSchema.Type;
export declare const decodeAuxMessage: (input: unknown, options?: import("effect/SchemaAST").ParseOptions) => import("effect/Option").Option<{
    readonly type: "watermarks";
    readonly watermarks: readonly {
        readonly entity: AuxEntityName;
        readonly watermark: Timestamp;
    }[];
} | {
    readonly type: "value";
    readonly key: AuxValueKey;
    readonly value: unknown;
} | {
    readonly type: "event";
    readonly id: AuxEventId;
    readonly at: Timestamp;
    readonly name: AuxEventName;
    readonly data: unknown;
}>;
