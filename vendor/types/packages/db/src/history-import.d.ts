import { ObjectKey, Timestamp, Uuid } from '../../types/src/index.js';
import { Schema } from 'effect';
import type { Station } from './station.js';
import { TimeZone } from './time-zone.js';
export declare const HistoryRole: readonly ['startedAt', 'endedAt', 'duration', 'title', 'artist', 'album', 'label', 'isrc', 'iswc', 'composer', 'spotifyId', 'show', 'listeners'];
export type HistoryRole = (typeof HistoryRole)[number];
export declare const DurationUnit: readonly ['seconds', 'milliseconds', 'clock'];
export type DurationUnit = (typeof DurationUnit)[number];
export declare const DateOrder: readonly ['monthFirst', 'dayFirst'];
export type DateOrder = (typeof DateOrder)[number];
export declare const historyMappingSchema: Schema.Struct<{
    readonly columns: Schema.Struct<{
        readonly startedAt: Schema.optionalKey<Schema.Int>;
        readonly endedAt: Schema.optionalKey<Schema.Int>;
        readonly duration: Schema.optionalKey<Schema.Int>;
        readonly title: Schema.optionalKey<Schema.Int>;
        readonly artist: Schema.optionalKey<Schema.Int>;
        readonly album: Schema.optionalKey<Schema.Int>;
        readonly label: Schema.optionalKey<Schema.Int>;
        readonly isrc: Schema.optionalKey<Schema.Int>;
        readonly iswc: Schema.optionalKey<Schema.Int>;
        readonly composer: Schema.optionalKey<Schema.Int>;
        readonly spotifyId: Schema.optionalKey<Schema.Int>;
        readonly show: Schema.optionalKey<Schema.Int>;
        readonly listeners: Schema.optionalKey<Schema.Int>;
    }>;
    readonly durationUnit: Schema.Literals<readonly ["seconds", "milliseconds", "clock"]>;
    readonly timeZone: Schema.NullOr<Schema.refine<TimeZone, Schema.String>>;
    readonly dateOrder: Schema.optionalKey<Schema.Literals<readonly ["monthFirst", "dayFirst"]>>;
}>;
export type HistoryMapping = typeof historyMappingSchema.Type;
export declare const HistoryImportStatus: readonly ['review', 'applying', 'applied', 'undoing', 'undone'];
export type HistoryImportStatus = (typeof HistoryImportStatus)[number];
export declare const HistoryImportFailure: readonly ['unanswered', 'stopped'];
export type HistoryImportFailure = (typeof HistoryImportFailure)[number];
export declare const historyImportSchema: Schema.Struct<{
    readonly createdAt: Schema.refine<Timestamp, Schema.String>;
    readonly updatedAt: Schema.refine<Timestamp, Schema.String>;
    readonly deletedAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<Timestamp, Schema.String>>>;
    readonly id: Schema.refine<Uuid<HistoryImport>, Schema.String>;
    readonly stationId: Schema.refine<Uuid<Station>, Schema.String>;
    readonly filename: Schema.NonEmptyString;
    readonly bodyKey: Schema.refine<ObjectKey, Schema.NonEmptyString>;
    readonly status: Schema.Literals<readonly ["review", "applying", "applied", "undoing", "undone"]>;
    readonly mapping: Schema.Struct<{
        readonly columns: Schema.Struct<{
            readonly startedAt: Schema.optionalKey<Schema.Int>;
            readonly endedAt: Schema.optionalKey<Schema.Int>;
            readonly duration: Schema.optionalKey<Schema.Int>;
            readonly title: Schema.optionalKey<Schema.Int>;
            readonly artist: Schema.optionalKey<Schema.Int>;
            readonly album: Schema.optionalKey<Schema.Int>;
            readonly label: Schema.optionalKey<Schema.Int>;
            readonly isrc: Schema.optionalKey<Schema.Int>;
            readonly iswc: Schema.optionalKey<Schema.Int>;
            readonly composer: Schema.optionalKey<Schema.Int>;
            readonly spotifyId: Schema.optionalKey<Schema.Int>;
            readonly show: Schema.optionalKey<Schema.Int>;
            readonly listeners: Schema.optionalKey<Schema.Int>;
        }>;
        readonly durationUnit: Schema.Literals<readonly ["seconds", "milliseconds", "clock"]>;
        readonly timeZone: Schema.NullOr<Schema.refine<TimeZone, Schema.String>>;
        readonly dateOrder: Schema.optionalKey<Schema.Literals<readonly ["monthFirst", "dayFirst"]>>;
    }>;
    readonly keepLines: Schema.$Array<Schema.Int>;
    readonly playsWritten: Schema.Int;
    readonly playsPlanned: Schema.optionalKey<Schema.NullishOr<Schema.Int>>;
    readonly failure: Schema.optionalKey<Schema.NullishOr<Schema.Literals<readonly ["unanswered", "stopped"]>>>;
    readonly appliedAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<Timestamp, Schema.String>>>;
    readonly undoneAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<Timestamp, Schema.String>>>;
}>;
export interface HistoryImport extends Schema.Struct.Type<typeof historyImportSchema.fields> {
}
export declare const decodeHistoryImportRow: (input: unknown, options?: import("effect/SchemaAST").ParseOptions) => import("effect/Effect").Effect<{
    readonly createdAt: Timestamp;
    readonly updatedAt: Timestamp;
    readonly deletedAt?: Timestamp | null | undefined;
    readonly id: Uuid<HistoryImport>;
    readonly stationId: Uuid<Station>;
    readonly filename: string;
    readonly bodyKey: ObjectKey;
    readonly status: "applied" | "applying" | "review" | "undoing" | "undone";
    readonly playsWritten: number;
    readonly playsPlanned?: number | null | undefined;
    readonly failure?: "stopped" | "unanswered" | null | undefined;
    readonly appliedAt?: Timestamp | null | undefined;
    readonly undoneAt?: Timestamp | null | undefined;
    readonly mapping: {
        readonly columns: {
            readonly startedAt?: number;
            readonly endedAt?: number;
            readonly duration?: number;
            readonly title?: number;
            readonly artist?: number;
            readonly album?: number;
            readonly label?: number;
            readonly isrc?: number;
            readonly iswc?: number;
            readonly composer?: number;
            readonly spotifyId?: number;
            readonly show?: number;
            readonly listeners?: number;
        };
        readonly durationUnit: "clock" | "milliseconds" | "seconds";
        readonly timeZone: TimeZone | null;
        readonly dateOrder?: "dayFirst" | "monthFirst";
    };
    readonly keepLines: readonly number[];
}, Schema.SchemaError, never>;
