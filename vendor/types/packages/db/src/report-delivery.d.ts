import { Email, Timestamp, Uuid } from '../../types/src/index.js';
import { Schema } from 'effect';
import { CalendarDate } from './calendar-date.js';
import type { Station } from './station.js';
export declare const REPORT_DELIVERY_MAX_RECIPIENTS = 10;
export declare const REPORT_DELIVERY_DELAY_DAYS = 7;
export interface ReportDeliverySettings extends Schema.Struct.Type<typeof reportDeliverySettingsSchema.fields> {
}
export declare const reportDeliverySettingsSchema: Schema.Struct<{
    readonly createdAt: Schema.refine<Timestamp, Schema.String>;
    readonly updatedAt: Schema.refine<Timestamp, Schema.String>;
    readonly deletedAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<Timestamp, Schema.String>>>;
    readonly id: Schema.refine<Uuid<ReportDeliverySettings>, Schema.String>;
    readonly enabled: Schema.Boolean;
    readonly recipients: Schema.$Array<Schema.refine<Email, Schema.String>>;
    readonly format: Schema.Literals<readonly ["general", "soundexchange", "bmi", "ascap", "sesac"]>;
    readonly transmissionCategory: Schema.Literals<readonly ["A", "B", "C", "H", "I", "J", "K"]>;
}>;
export declare const reportDeliverySettingsInputSchema: Schema.Struct<{
    readonly enabled: Schema.Boolean;
    readonly recipients: Schema.$Array<Schema.refine<Email, Schema.String>>;
    readonly format: Schema.Literals<readonly ["general", "soundexchange", "bmi", "ascap", "sesac"]>;
    readonly transmissionCategory: Schema.Literals<readonly ["A", "B", "C", "H", "I", "J", "K"]>;
}>;
export declare const ReportDeliveryOutcome: readonly ['pending', 'sent', 'failed'];
export type ReportDeliveryOutcome = (typeof ReportDeliveryOutcome)[number];
export interface ReportDelivery extends Schema.Struct.Type<typeof reportDeliverySchema.fields> {
}
export declare const reportDeliverySchema: Schema.Struct<{
    readonly createdAt: Schema.refine<Timestamp, Schema.String>;
    readonly updatedAt: Schema.refine<Timestamp, Schema.String>;
    readonly deletedAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<Timestamp, Schema.String>>>;
    readonly id: Schema.refine<Uuid<ReportDelivery>, Schema.String>;
    readonly stationId: Schema.refine<Uuid<Station>, Schema.String>;
    readonly periodFrom: Schema.refine<CalendarDate, Schema.String>;
    readonly periodTo: Schema.refine<CalendarDate, Schema.String>;
    readonly format: Schema.Literals<readonly ["general", "soundexchange", "bmi", "ascap", "sesac", "prs"]>;
    readonly recipients: Schema.$Array<Schema.refine<Email, Schema.String>>;
    readonly outcome: Schema.Literals<readonly ["pending", "sent", "failed"]>;
    readonly attempts: Schema.Int;
    readonly error: Schema.optionalKey<Schema.NullishOr<Schema.String>>;
    readonly claimedAt: Schema.refine<Timestamp, Schema.String>;
    readonly sentAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<Timestamp, Schema.String>>>;
}>;
export declare const decodeReportDeliverySettingsRow: (input: unknown, options?: import("effect/SchemaAST").ParseOptions) => import("effect/Effect").Effect<{
    readonly createdAt: Timestamp;
    readonly updatedAt: Timestamp;
    readonly deletedAt?: Timestamp | null | undefined;
    readonly id: Uuid<ReportDeliverySettings>;
    readonly format: "ascap" | "bmi" | "general" | "sesac" | "soundexchange";
    readonly transmissionCategory: "A" | "B" | "C" | "H" | "I" | "J" | "K";
    readonly enabled: boolean;
    readonly recipients: readonly Email[];
}, Schema.SchemaError, never>;
export declare const decodeReportDeliveryRow: (input: unknown, options?: import("effect/SchemaAST").ParseOptions) => import("effect/Effect").Effect<{
    readonly createdAt: Timestamp;
    readonly updatedAt: Timestamp;
    readonly deletedAt?: Timestamp | null | undefined;
    readonly id: Uuid<ReportDelivery>;
    readonly stationId: Uuid<Station>;
    readonly periodFrom: CalendarDate;
    readonly periodTo: CalendarDate;
    readonly format: "ascap" | "bmi" | "general" | "prs" | "sesac" | "soundexchange";
    readonly outcome: "failed" | "pending" | "sent";
    readonly attempts: number;
    readonly error?: string | null | undefined;
    readonly claimedAt: Timestamp;
    readonly sentAt?: Timestamp | null | undefined;
    readonly recipients: readonly Email[];
}, Schema.SchemaError, never>;
