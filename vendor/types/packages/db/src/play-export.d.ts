import { MemberId, Timestamp, Uuid } from '../../types/src/index.js';
import { Schema } from 'effect';
import type { Station } from './station.js';
export declare const PlayExportStatus: readonly ['queued', 'running', 'ready', 'failed'];
export type PlayExportStatus = (typeof PlayExportStatus)[number];
export declare const PLAY_EXPORT_KEPT_DAYS = 7;
export declare const PlayExportDownloadPath: Schema.brand<Schema.String, "PlayExportDownloadPath">;
export type PlayExportDownloadPath = typeof PlayExportDownloadPath.Type;
export declare const playExportSchema: Schema.Struct<{
    readonly createdAt: Schema.refine<Timestamp, Schema.String>;
    readonly updatedAt: Schema.refine<Timestamp, Schema.String>;
    readonly deletedAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<Timestamp, Schema.String>>>;
    readonly id: Schema.refine<Uuid<PlayExport>, Schema.String>;
    readonly stationId: Schema.refine<Uuid<Station>, Schema.String>;
    readonly ownedBy: Schema.NullOr<Schema.refine<MemberId, Schema.String>>;
    readonly from: Schema.Union<readonly [Schema.refine<import("./calendar-date.js").CalendarDate, Schema.String>, Schema.refine<Timestamp, Schema.String>]>;
    readonly to: Schema.Union<readonly [Schema.refine<import("./calendar-date.js").CalendarDate, Schema.String>, Schema.refine<Timestamp, Schema.String>]>;
    readonly startsAt: Schema.refine<Timestamp, Schema.String>;
    readonly endsBefore: Schema.refine<Timestamp, Schema.String>;
    readonly status: Schema.Literals<readonly ["queued", "running", "ready", "failed"]>;
    readonly playCount: Schema.Int;
    readonly sizeBytes: Schema.NullOr<Schema.Int>;
    readonly downloadPath: Schema.NullOr<Schema.brand<Schema.String, "PlayExportDownloadPath">>;
    readonly expiresAt: Schema.refine<Timestamp, Schema.String>;
}>;
export interface PlayExport extends Schema.Struct.Type<typeof playExportSchema.fields> {
}
export declare const decodePlayExport: (input: unknown, options?: import("effect/SchemaAST").ParseOptions) => import("effect/Effect").Effect<{
    readonly createdAt: Timestamp;
    readonly updatedAt: Timestamp;
    readonly deletedAt?: Timestamp | null | undefined;
    readonly id: Uuid<PlayExport>;
    readonly stationId: Uuid<Station>;
    readonly ownedBy: MemberId | null;
    readonly from: import("./calendar-date.js").CalendarDate | Timestamp;
    readonly to: import("./calendar-date.js").CalendarDate | Timestamp;
    readonly startsAt: Timestamp;
    readonly endsBefore: Timestamp;
    readonly status: "failed" | "queued" | "ready" | "running";
    readonly playCount: number;
    readonly sizeBytes: number | null;
    readonly downloadPath: (string & import("effect/Brand").Brand<"PlayExportDownloadPath">) | null;
    readonly expiresAt: Timestamp;
}, Schema.SchemaError, never>;
