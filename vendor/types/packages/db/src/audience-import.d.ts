import { ObjectKey, Timestamp, Uuid } from '../../types/src/index.js';
import { Schema } from 'effect';
import type { Station } from './station.js';
import { TimeZone } from './time-zone.js';
export declare const AudienceRole: readonly ['at', 'average', 'peak', 'seconds', 'group'];
export type AudienceRole = (typeof AudienceRole)[number];
export declare const audienceMappingSchema: Schema.Struct<{
    readonly columns: Schema.Struct<{
        readonly at: Schema.optionalKey<Schema.Int>;
        readonly average: Schema.optionalKey<Schema.Int>;
        readonly peak: Schema.optionalKey<Schema.Int>;
        readonly seconds: Schema.optionalKey<Schema.Int>;
        readonly group: Schema.optionalKey<Schema.Int>;
    }>;
    readonly timeZone: Schema.NullOr<Schema.refine<TimeZone, Schema.String>>;
    readonly dateOrder: Schema.optionalKey<Schema.Literals<readonly ["monthFirst", "dayFirst"]>>;
}>;
export type AudienceMapping = typeof audienceMappingSchema.Type;
export declare const alwaysOnDecisionSchema: Schema.Struct<{
    readonly group: Schema.NullOr<Schema.String>;
    readonly include: Schema.Boolean;
}>;
export type AlwaysOnDecision = typeof alwaysOnDecisionSchema.Type;
export declare const MissingMeans: readonly ['nobody', 'unknown'];
export type MissingMeans = (typeof MissingMeans)[number];
export declare const AudienceImportStatus: readonly ['review', 'applied', 'undone'];
export type AudienceImportStatus = (typeof AudienceImportStatus)[number];
export declare const audienceImportSchema: Schema.Struct<{
    readonly createdAt: Schema.refine<Timestamp, Schema.String>;
    readonly updatedAt: Schema.refine<Timestamp, Schema.String>;
    readonly deletedAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<Timestamp, Schema.String>>>;
    readonly id: Schema.refine<Uuid<AudienceImport>, Schema.String>;
    readonly stationId: Schema.refine<Uuid<Station>, Schema.String>;
    readonly filename: Schema.NonEmptyString;
    readonly bodyKey: Schema.refine<ObjectKey, Schema.NonEmptyString>;
    readonly platform: Schema.String;
    readonly status: Schema.Literals<readonly ["review", "applied", "undone"]>;
    readonly mapping: Schema.Struct<{
        readonly columns: Schema.Struct<{
            readonly at: Schema.optionalKey<Schema.Int>;
            readonly average: Schema.optionalKey<Schema.Int>;
            readonly peak: Schema.optionalKey<Schema.Int>;
            readonly seconds: Schema.optionalKey<Schema.Int>;
            readonly group: Schema.optionalKey<Schema.Int>;
        }>;
        readonly timeZone: Schema.NullOr<Schema.refine<TimeZone, Schema.String>>;
        readonly dateOrder: Schema.optionalKey<Schema.Literals<readonly ["monthFirst", "dayFirst"]>>;
    }>;
    readonly decisions: Schema.$Array<Schema.Struct<{
        readonly group: Schema.NullOr<Schema.String>;
        readonly include: Schema.Boolean;
    }>>;
    readonly missingMeans: Schema.optionalKey<Schema.NullishOr<Schema.Literals<readonly ["nobody", "unknown"]>>>;
    readonly coversFrom: Schema.optionalKey<Schema.NullishOr<Schema.refine<Timestamp, Schema.String>>>;
    readonly coversTo: Schema.optionalKey<Schema.NullishOr<Schema.refine<Timestamp, Schema.String>>>;
    readonly appliedAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<Timestamp, Schema.String>>>;
    readonly countedAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<Timestamp, Schema.String>>>;
    readonly countFailedAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<Timestamp, Schema.String>>>;
    readonly countedKey: Schema.optionalKey<Schema.NullishOr<Schema.refine<ObjectKey, Schema.NonEmptyString>>>;
    readonly undoneAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<Timestamp, Schema.String>>>;
}>;
export interface AudienceImport extends Schema.Struct.Type<typeof audienceImportSchema.fields> {
}
export declare const decodeAudienceImportRow: (input: unknown, options?: import("effect/SchemaAST").ParseOptions) => import("effect/Effect").Effect<{
    readonly createdAt: Timestamp;
    readonly updatedAt: Timestamp;
    readonly deletedAt?: Timestamp | null | undefined;
    readonly id: Uuid<AudienceImport>;
    readonly stationId: Uuid<Station>;
    readonly filename: string;
    readonly bodyKey: ObjectKey;
    readonly platform: string;
    readonly status: "applied" | "review" | "undone";
    readonly missingMeans?: "nobody" | "unknown" | null | undefined;
    readonly coversFrom?: Timestamp | null | undefined;
    readonly coversTo?: Timestamp | null | undefined;
    readonly appliedAt?: Timestamp | null | undefined;
    readonly countedAt?: Timestamp | null | undefined;
    readonly countFailedAt?: Timestamp | null | undefined;
    readonly countedKey?: ObjectKey | null | undefined;
    readonly undoneAt?: Timestamp | null | undefined;
    readonly mapping: {
        readonly columns: {
            readonly at?: number;
            readonly average?: number;
            readonly peak?: number;
            readonly seconds?: number;
            readonly group?: number;
        };
        readonly timeZone: TimeZone | null;
        readonly dateOrder?: "dayFirst" | "monthFirst";
    };
    readonly decisions: readonly {
        readonly group: string | null;
        readonly include: boolean;
    }[];
}, Schema.SchemaError, never>;
