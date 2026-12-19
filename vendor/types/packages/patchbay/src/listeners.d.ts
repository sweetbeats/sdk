import { Timestamp, type Uuid } from '../../types/src/index.js';
import { Schema } from 'effect';
export declare const ListenerSource: readonly ['sideband', 'stream', 'hls'];
export type ListenerSource = (typeof ListenerSource)[number];
export type SidebandHost = 'delay-line' | 'phase';
export declare const listenerRegionSchema: Schema.Struct<{
    readonly country: Schema.String;
    readonly region: Schema.NullOr<Schema.String>;
    readonly count: Schema.Int;
}>;
export interface ListenerRegion extends Schema.Struct.Type<typeof listenerRegionSchema.fields> {
}
export declare const listenerSummarySchema: Schema.Struct<{
    readonly sideband: Schema.Int;
    readonly stream: Schema.Int;
    readonly hls: Schema.Int;
    readonly total: Schema.Int;
    readonly regions: Schema.$Array<Schema.Struct<{
        readonly country: Schema.String;
        readonly region: Schema.NullOr<Schema.String>;
        readonly count: Schema.Int;
    }>>;
    readonly unplaced: Schema.Int;
    readonly at: Schema.refine<Timestamp, Schema.String>;
}>;
export interface ListenerSummary extends Schema.Struct.Type<typeof listenerSummarySchema.fields> {
}
export type ListenerOpen = {
    id: Uuid<'ListenerSession'>;
    source: ListenerSource;
    ip: string | null;
    colo: string | null;
    country: string | null;
    region: string | null;
    host?: SidebandHost;
};
export declare const listenerTimeSchema: Schema.Struct<{
    readonly listenerMs: Schema.Int;
    readonly at: Schema.refine<Timestamp, Schema.String>;
}>;
export interface ListenerTime extends Schema.Struct.Type<typeof listenerTimeSchema.fields> {
}
export declare const AUX_LISTENERS_KEY = "listeners";
