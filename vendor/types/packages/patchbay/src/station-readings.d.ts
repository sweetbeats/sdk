import { CalendarDate } from '../../db/src/index.js';
import { Timestamp } from '../../types/src/index.js';
import { Schema } from 'effect';
export declare const HealthService: readonly ['reverb', 'impulse', 'console', 'gateway'];
export type HealthService = (typeof HealthService)[number];
export declare const STATION_READINGS_PATH = "/api/stations/:slug/readings";
export declare const STATION_TOKEN_HEADER = "x-sweet-beats-station";
export declare const platformServiceReadingSchema: Schema.Struct<{
    readonly service: Schema.Literals<readonly ["reverb", "impulse", "console", "gateway"]>;
    readonly ok: Schema.Boolean;
    readonly status: Schema.NullOr<Schema.Int>;
    readonly latencyMs: Schema.NullOr<Schema.Int>;
    readonly at: Schema.refine<Timestamp, Schema.String>;
    readonly errors24h: Schema.Int;
}>;
export type PlatformServiceReading = typeof platformServiceReadingSchema.Type;
export declare const stationUsageReadingSchema: Schema.Struct<{
    readonly from: Schema.refine<CalendarDate, Schema.String>;
    readonly to: Schema.refine<CalendarDate, Schema.String>;
    readonly egressBytes: Schema.Int;
    readonly requests: Schema.Int;
}>;
export type StationUsageReading = typeof stationUsageReadingSchema.Type;
export declare const stationAudienceReadingSchema: Schema.Struct<{
    readonly estimatedListeners: Schema.Int;
    readonly sampledAt: Schema.refine<Timestamp, Schema.String>;
    readonly windowMinutes: Schema.Int;
}>;
export type StationAudienceReading = typeof stationAudienceReadingSchema.Type;
export declare const stationListeningReadingSchema: Schema.Struct<{
    readonly periodStart: Schema.refine<Timestamp, Schema.String>;
    readonly through: Schema.refine<Timestamp, Schema.String>;
    readonly listenerHours: Schema.Number;
}>;
export type StationListeningReading = typeof stationListeningReadingSchema.Type;
export declare const stationStorageReadingSchema: Schema.Struct<{
    readonly periodStart: Schema.refine<Timestamp, Schema.String>;
    readonly through: Schema.refine<Timestamp, Schema.String>;
    readonly libraryGbMonths: Schema.Number;
    readonly archiveGbMonths: Schema.Number;
}>;
export type StationStorageReading = typeof stationStorageReadingSchema.Type;
export declare const stationReadingsSchema: Schema.Struct<{
    readonly at: Schema.refine<Timestamp, Schema.String>;
    readonly health: Schema.$Array<Schema.Struct<{
        readonly service: Schema.Literals<readonly ["reverb", "impulse", "console", "gateway"]>;
        readonly ok: Schema.Boolean;
        readonly status: Schema.NullOr<Schema.Int>;
        readonly latencyMs: Schema.NullOr<Schema.Int>;
        readonly at: Schema.refine<Timestamp, Schema.String>;
        readonly errors24h: Schema.Int;
    }>>;
    readonly usage: Schema.NullOr<Schema.Struct<{
        readonly from: Schema.refine<CalendarDate, Schema.String>;
        readonly to: Schema.refine<CalendarDate, Schema.String>;
        readonly egressBytes: Schema.Int;
        readonly requests: Schema.Int;
    }>>;
    readonly audience: Schema.NullOr<Schema.Struct<{
        readonly estimatedListeners: Schema.Int;
        readonly sampledAt: Schema.refine<Timestamp, Schema.String>;
        readonly windowMinutes: Schema.Int;
    }>>;
    readonly listening: Schema.optionalKey<Schema.NullOr<Schema.Struct<{
        readonly periodStart: Schema.refine<Timestamp, Schema.String>;
        readonly through: Schema.refine<Timestamp, Schema.String>;
        readonly listenerHours: Schema.Number;
    }>>>;
    readonly storage: Schema.optionalKey<Schema.NullOr<Schema.Struct<{
        readonly periodStart: Schema.refine<Timestamp, Schema.String>;
        readonly through: Schema.refine<Timestamp, Schema.String>;
        readonly libraryGbMonths: Schema.Number;
        readonly archiveGbMonths: Schema.Number;
    }>>>;
}>;
export type StationReadings = typeof stationReadingsSchema.Type;
export declare const decodeStationReadings: (input: unknown, options?: import("effect/SchemaAST").ParseOptions) => import("effect/Result").Result<{
    readonly at: Timestamp;
    readonly health: readonly {
        readonly service: "console" | "gateway" | "impulse" | "reverb";
        readonly ok: boolean;
        readonly status: number | null;
        readonly latencyMs: number | null;
        readonly at: Timestamp;
        readonly errors24h: number;
    }[];
    readonly usage: {
        readonly from: CalendarDate;
        readonly to: CalendarDate;
        readonly egressBytes: number;
        readonly requests: number;
    } | null;
    readonly audience: {
        readonly estimatedListeners: number;
        readonly sampledAt: Timestamp;
        readonly windowMinutes: number;
    } | null;
    readonly listening?: {
        readonly periodStart: Timestamp;
        readonly through: Timestamp;
        readonly listenerHours: number;
    } | null;
    readonly storage?: {
        readonly periodStart: Timestamp;
        readonly through: Timestamp;
        readonly libraryGbMonths: number;
        readonly archiveGbMonths: number;
    } | null;
}, Schema.SchemaError>;
