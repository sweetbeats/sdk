import { CalendarDate } from '../../db/src/index.js';
import { ExternalId, Isrc, Url } from '../../types/src/index.js';
import { Schema } from 'effect';
export declare const importVersion = 1;
export declare const IMPORT_PERMISSION: {
    readonly library: readonly ["upload"];
    readonly schedule: readonly ["edit"];
    readonly show: readonly ["create"];
};
export declare const importPlaylistEntrySchema: Schema.Union<readonly [Schema.Struct<{
    readonly kind: Schema.Literal<"track">;
    readonly track: Schema.Struct<{
        readonly externalId: Schema.refine<ExternalId<"importSource">, Schema.NonEmptyString>;
    }>;
}>, Schema.Struct<{
    readonly kind: Schema.Literal<"rule">;
    readonly tag: Schema.String;
    readonly selects: Schema.Literals<readonly ["track", "tape"]>;
    readonly count: Schema.Int;
}>]>;
export type ImportPlaylistEntry = typeof importPlaylistEntrySchema.Type;
export declare const importTrackSchema: Schema.Struct<{
    readonly externalId: Schema.refine<ExternalId<"importSource">, Schema.NonEmptyString>;
    readonly title: Schema.String;
    readonly artist: Schema.NullishOr<Schema.String>;
    readonly album: Schema.NullishOr<Schema.String>;
    readonly isrc: Schema.optionalKey<Schema.NullishOr<Schema.decodeTo<Schema.refine<Isrc, Schema.String>, Schema.String, never, never>>>;
    readonly label: Schema.optionalKey<Schema.NullishOr<Schema.String>>;
    readonly durationMs: Schema.NullishOr<Schema.Int>;
    readonly tags: Schema.$Array<Schema.String>;
    readonly audioUrl: Schema.NullishOr<Schema.refine<Url, Schema.String>>;
    readonly file: Schema.NullishOr<Schema.String>;
}>;
export type ImportTrack = typeof importTrackSchema.Type;
export declare const importPlaylistSchema: Schema.Struct<{
    readonly externalId: Schema.refine<ExternalId<"importSource">, Schema.NonEmptyString>;
    readonly name: Schema.String;
    readonly description: Schema.NullishOr<Schema.String>;
    readonly entries: Schema.$Array<Schema.Union<readonly [Schema.Struct<{
        readonly kind: Schema.Literal<"track">;
        readonly track: Schema.Struct<{
            readonly externalId: Schema.refine<ExternalId<"importSource">, Schema.NonEmptyString>;
        }>;
    }>, Schema.Struct<{
        readonly kind: Schema.Literal<"rule">;
        readonly tag: Schema.String;
        readonly selects: Schema.Literals<readonly ["track", "tape"]>;
        readonly count: Schema.Int;
    }>]>>;
}>;
export type ImportPlaylist = typeof importPlaylistSchema.Type;
export declare const importShowSchema: Schema.Struct<{
    readonly externalId: Schema.refine<ExternalId<"importSource">, Schema.NonEmptyString>;
    readonly name: Schema.String;
    readonly description: Schema.NullishOr<Schema.String>;
    readonly hostEmail: Schema.NullishOr<Schema.String>;
}>;
export type ImportShow = typeof importShowSchema.Type;
export declare const ImportScheduleSource: readonly ['show', 'playlist', 'tape', 'relay'];
export type ImportScheduleSource = (typeof ImportScheduleSource)[number];
export declare const importScheduleEntrySchema: Schema.Struct<{
    readonly kind: Schema.Literals<readonly ["window", "default"]>;
    readonly source: Schema.Literals<readonly ["show", "playlist", "tape", "relay"]>;
    readonly ref: Schema.NullishOr<Schema.refine<ExternalId<"importSource">, Schema.NonEmptyString>>;
    readonly relayUrl: Schema.NullishOr<Schema.refine<Url, Schema.String>>;
    readonly weekdays: Schema.$Array<Schema.Literals<readonly ["monday", "tuesday", "wednesday", "thursday", "friday", "saturday", "sunday"]>>;
    readonly start: Schema.NullishOr<Schema.String>;
    readonly end: Schema.NullishOr<Schema.String>;
    readonly priority: Schema.Int;
    readonly effectiveFrom: Schema.NullishOr<Schema.refine<CalendarDate, Schema.String>>;
    readonly effectiveUntil: Schema.NullishOr<Schema.refine<CalendarDate, Schema.String>>;
}>;
export type ImportScheduleEntry = typeof importScheduleEntrySchema.Type;
export declare const importDocumentSchema: Schema.Struct<{
    readonly version: Schema.Literal<1>;
    readonly tracks: Schema.$Array<Schema.Struct<{
        readonly externalId: Schema.refine<ExternalId<"importSource">, Schema.NonEmptyString>;
        readonly title: Schema.String;
        readonly artist: Schema.NullishOr<Schema.String>;
        readonly album: Schema.NullishOr<Schema.String>;
        readonly isrc: Schema.optionalKey<Schema.NullishOr<Schema.decodeTo<Schema.refine<Isrc, Schema.String>, Schema.String, never, never>>>;
        readonly label: Schema.optionalKey<Schema.NullishOr<Schema.String>>;
        readonly durationMs: Schema.NullishOr<Schema.Int>;
        readonly tags: Schema.$Array<Schema.String>;
        readonly audioUrl: Schema.NullishOr<Schema.refine<Url, Schema.String>>;
        readonly file: Schema.NullishOr<Schema.String>;
    }>>;
    readonly playlists: Schema.$Array<Schema.Struct<{
        readonly externalId: Schema.refine<ExternalId<"importSource">, Schema.NonEmptyString>;
        readonly name: Schema.String;
        readonly description: Schema.NullishOr<Schema.String>;
        readonly entries: Schema.$Array<Schema.Union<readonly [Schema.Struct<{
            readonly kind: Schema.Literal<"track">;
            readonly track: Schema.Struct<{
                readonly externalId: Schema.refine<ExternalId<"importSource">, Schema.NonEmptyString>;
            }>;
        }>, Schema.Struct<{
            readonly kind: Schema.Literal<"rule">;
            readonly tag: Schema.String;
            readonly selects: Schema.Literals<readonly ["track", "tape"]>;
            readonly count: Schema.Int;
        }>]>>;
    }>>;
    readonly shows: Schema.$Array<Schema.Struct<{
        readonly externalId: Schema.refine<ExternalId<"importSource">, Schema.NonEmptyString>;
        readonly name: Schema.String;
        readonly description: Schema.NullishOr<Schema.String>;
        readonly hostEmail: Schema.NullishOr<Schema.String>;
    }>>;
    readonly schedule: Schema.$Array<Schema.Struct<{
        readonly kind: Schema.Literals<readonly ["window", "default"]>;
        readonly source: Schema.Literals<readonly ["show", "playlist", "tape", "relay"]>;
        readonly ref: Schema.NullishOr<Schema.refine<ExternalId<"importSource">, Schema.NonEmptyString>>;
        readonly relayUrl: Schema.NullishOr<Schema.refine<Url, Schema.String>>;
        readonly weekdays: Schema.$Array<Schema.Literals<readonly ["monday", "tuesday", "wednesday", "thursday", "friday", "saturday", "sunday"]>>;
        readonly start: Schema.NullishOr<Schema.String>;
        readonly end: Schema.NullishOr<Schema.String>;
        readonly priority: Schema.Int;
        readonly effectiveFrom: Schema.NullishOr<Schema.refine<CalendarDate, Schema.String>>;
        readonly effectiveUntil: Schema.NullishOr<Schema.refine<CalendarDate, Schema.String>>;
    }>>;
}>;
export type ImportDocument = typeof importDocumentSchema.Type;
export declare const decodeImportDocument: (input: unknown, options?: import("effect/SchemaAST").ParseOptions) => import("effect/Result").Result<{
    readonly version: 1;
    readonly tracks: readonly {
        readonly externalId: ExternalId<"importSource">;
        readonly title: string;
        readonly artist: string | null | undefined;
        readonly album: string | null | undefined;
        readonly isrc?: Isrc | null | undefined;
        readonly label?: string | null | undefined;
        readonly durationMs: number | null | undefined;
        readonly tags: readonly string[];
        readonly audioUrl: Url | null | undefined;
        readonly file: string | null | undefined;
    }[];
    readonly playlists: readonly {
        readonly externalId: ExternalId<"importSource">;
        readonly name: string;
        readonly description: string | null | undefined;
        readonly entries: readonly ({
            readonly kind: "track";
            readonly track: {
                readonly externalId: ExternalId<"importSource">;
            };
        } | {
            readonly kind: "rule";
            readonly tag: string;
            readonly selects: "tape" | "track";
            readonly count: number;
        })[];
    }[];
    readonly shows: readonly {
        readonly externalId: ExternalId<"importSource">;
        readonly name: string;
        readonly description: string | null | undefined;
        readonly hostEmail: string | null | undefined;
    }[];
    readonly schedule: readonly {
        readonly kind: "default" | "window";
        readonly source: "playlist" | "relay" | "show" | "tape";
        readonly ref: ExternalId<"importSource"> | null | undefined;
        readonly relayUrl: Url | null | undefined;
        readonly weekdays: readonly ("friday" | "monday" | "saturday" | "sunday" | "thursday" | "tuesday" | "wednesday")[];
        readonly start: string | null | undefined;
        readonly end: string | null | undefined;
        readonly priority: number;
        readonly effectiveFrom: CalendarDate | null | undefined;
        readonly effectiveUntil: CalendarDate | null | undefined;
    }[];
}, Schema.SchemaError>;
export declare const ImportAdapter: readonly ['native', 'radiocult', 'radio.co'];
export type ImportAdapter = (typeof ImportAdapter)[number];
export declare const ImportOutcomeKind: readonly ['created', 'updated', 'skipped'];
export type ImportOutcomeKind = (typeof ImportOutcomeKind)[number];
export declare const importOutcomeSchema: Schema.Struct<{
    readonly externalId: Schema.refine<ExternalId<"importSource">, Schema.NonEmptyString>;
    readonly name: Schema.String;
    readonly outcome: Schema.Literals<readonly ["created", "updated", "skipped"]>;
    readonly reason: Schema.NullishOr<Schema.String>;
}>;
export type ImportOutcome = typeof importOutcomeSchema.Type;
export declare const importProblemSchema: Schema.Struct<{
    readonly externalId: Schema.NullishOr<Schema.refine<ExternalId<"importSource">, Schema.NonEmptyString>>;
    readonly message: Schema.String;
}>;
export type ImportProblem = typeof importProblemSchema.Type;
export declare const importPreviewSchema: Schema.Struct<{
    readonly tracks: Schema.$Array<Schema.Struct<{
        readonly externalId: Schema.refine<ExternalId<"importSource">, Schema.NonEmptyString>;
        readonly name: Schema.String;
        readonly outcome: Schema.Literals<readonly ["created", "updated", "skipped"]>;
        readonly reason: Schema.NullishOr<Schema.String>;
    }>>;
    readonly playlists: Schema.$Array<Schema.Struct<{
        readonly externalId: Schema.refine<ExternalId<"importSource">, Schema.NonEmptyString>;
        readonly name: Schema.String;
        readonly outcome: Schema.Literals<readonly ["created", "updated", "skipped"]>;
        readonly reason: Schema.NullishOr<Schema.String>;
    }>>;
    readonly shows: Schema.$Array<Schema.Struct<{
        readonly externalId: Schema.refine<ExternalId<"importSource">, Schema.NonEmptyString>;
        readonly name: Schema.String;
        readonly outcome: Schema.Literals<readonly ["created", "updated", "skipped"]>;
        readonly reason: Schema.NullishOr<Schema.String>;
    }>>;
    readonly schedule: Schema.$Array<Schema.Struct<{
        readonly externalId: Schema.refine<ExternalId<"importSource">, Schema.NonEmptyString>;
        readonly name: Schema.String;
        readonly outcome: Schema.Literals<readonly ["created", "updated", "skipped"]>;
        readonly reason: Schema.NullishOr<Schema.String>;
    }>>;
    readonly problems: Schema.$Array<Schema.Struct<{
        readonly externalId: Schema.NullishOr<Schema.refine<ExternalId<"importSource">, Schema.NonEmptyString>>;
        readonly message: Schema.String;
    }>>;
}>;
export type ImportPreview = typeof importPreviewSchema.Type;
