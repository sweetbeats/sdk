import { Email, MemberId, Uuid, type Uuid as UuidType } from '../../types/src/index.js';
import { Effect, Schema } from 'effect';
import { type AsCreationAttributes, type AsUpdateAttributes } from './model.js';
import type { Playlist } from './playlist.js';
import { type Intro, IntroKind, type Station } from './station.js';
import type { Tag, Track } from './track.js';
export declare const showSchema: Schema.Struct<{
    readonly createdAt: Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>;
    readonly updatedAt: Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>;
    readonly deletedAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>>>;
    readonly id: Schema.refine<Uuid<Show>, Schema.String>;
    readonly stationId: Schema.refine<Uuid<Station>, Schema.String>;
    readonly hostId: Schema.optionalKey<Schema.NullishOr<Schema.refine<MemberId, Schema.String>>>;
    readonly name: Schema.NonEmptyString;
    readonly description: Schema.optionalKey<Schema.NullishOr<Schema.String>>;
    readonly hostAlias: Schema.optionalKey<Schema.NullishOr<Schema.String>>;
    readonly backupPlaylistId: Schema.optionalKey<Schema.NullishOr<Schema.refine<Uuid<Playlist>, Schema.String>>>;
    readonly recording: Schema.optionalKey<Schema.NullishOr<Schema.Boolean>>;
    readonly intro: Schema.optionalKey<Schema.NullishOr<Schema.Union<readonly [Schema.Struct<{
        readonly kind: Schema.Literal<"none">;
    }>, Schema.Struct<{
        readonly kind: Schema.Literal<"track">;
        readonly trackId: Schema.refine<Uuid<Track>, Schema.String>;
    }>, Schema.Struct<{
        readonly kind: Schema.Literal<"tag">;
        readonly tagId: Schema.refine<Uuid<Tag>, Schema.String>;
    }>]>>>;
    readonly overrunMs: Schema.optionalKey<Schema.NullishOr<Schema.Int>>;
}>;
export interface Show extends Schema.Struct.Type<typeof showSchema.fields> {
}
export declare const showCreateInputSchema: Schema.Struct<{
    readonly hostId: Schema.optionalKey<Schema.NullishOr<Schema.refine<MemberId, Schema.String>>>;
    readonly name: Schema.NonEmptyString;
    readonly description: Schema.optionalKey<Schema.NullishOr<Schema.String>>;
    readonly hostAlias: Schema.optionalKey<Schema.NullishOr<Schema.String>>;
    readonly backupPlaylistId: Schema.optionalKey<Schema.NullishOr<Schema.refine<Uuid<Playlist>, Schema.String>>>;
    readonly recording: Schema.optionalKey<Schema.NullishOr<Schema.Boolean>>;
    readonly intro: Schema.optionalKey<Schema.NullishOr<Schema.Union<readonly [Schema.Struct<{
        readonly kind: Schema.Literal<"none">;
    }>, Schema.Struct<{
        readonly kind: Schema.Literal<"track">;
        readonly trackId: Schema.refine<Uuid<Track>, Schema.String>;
    }>, Schema.Struct<{
        readonly kind: Schema.Literal<"tag">;
        readonly tagId: Schema.refine<Uuid<Tag>, Schema.String>;
    }>]>>>;
    readonly overrunMs: Schema.optionalKey<Schema.NullishOr<Schema.Int>>;
}>;
export declare const showUpdateInputSchema: Schema.Struct<{
    readonly hostId: Schema.optionalKey<Schema.optionalKey<Schema.NullishOr<Schema.refine<MemberId, Schema.String>>>>;
    readonly name: Schema.optionalKey<Schema.NonEmptyString>;
    readonly description: Schema.optionalKey<Schema.optionalKey<Schema.NullishOr<Schema.String>>>;
    readonly hostAlias: Schema.optionalKey<Schema.optionalKey<Schema.NullishOr<Schema.String>>>;
    readonly backupPlaylistId: Schema.optionalKey<Schema.optionalKey<Schema.NullishOr<Schema.refine<Uuid<Playlist>, Schema.String>>>>;
    readonly recording: Schema.optionalKey<Schema.optionalKey<Schema.NullishOr<Schema.Boolean>>>;
    readonly intro: Schema.optionalKey<Schema.optionalKey<Schema.NullishOr<Schema.Union<readonly [Schema.Struct<{
        readonly kind: Schema.Literal<"none">;
    }>, Schema.Struct<{
        readonly kind: Schema.Literal<"track">;
        readonly trackId: Schema.refine<Uuid<Track>, Schema.String>;
    }>, Schema.Struct<{
        readonly kind: Schema.Literal<"tag">;
        readonly tagId: Schema.refine<Uuid<Tag>, Schema.String>;
    }>]>>>>;
    readonly overrunMs: Schema.optionalKey<Schema.optionalKey<Schema.NullishOr<Schema.Int>>>;
}>;
export type ShowCreateInput = Omit<AsCreationAttributes<Show>, 'stationId'>;
export type ShowUpdateInput = AsUpdateAttributes<Omit<Show, 'stationId'>>;
export declare const hostedShowSchema: Schema.Struct<{
    readonly createdAt: Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>;
    readonly updatedAt: Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>;
    readonly deletedAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>>>;
    readonly id: Schema.refine<Uuid<Show>, Schema.String>;
    readonly stationId: Schema.refine<Uuid<Station>, Schema.String>;
    readonly hostId: Schema.optionalKey<Schema.NullishOr<Schema.refine<MemberId, Schema.String>>>;
    readonly name: Schema.NonEmptyString;
    readonly description: Schema.optionalKey<Schema.NullishOr<Schema.String>>;
    readonly hostAlias: Schema.optionalKey<Schema.NullishOr<Schema.String>>;
    readonly backupPlaylistId: Schema.optionalKey<Schema.NullishOr<Schema.refine<Uuid<Playlist>, Schema.String>>>;
    readonly recording: Schema.optionalKey<Schema.NullishOr<Schema.Boolean>>;
    readonly intro: Schema.optionalKey<Schema.NullishOr<Schema.Union<readonly [Schema.Struct<{
        readonly kind: Schema.Literal<"none">;
    }>, Schema.Struct<{
        readonly kind: Schema.Literal<"track">;
        readonly trackId: Schema.refine<Uuid<Track>, Schema.String>;
    }>, Schema.Struct<{
        readonly kind: Schema.Literal<"tag">;
        readonly tagId: Schema.refine<Uuid<Tag>, Schema.String>;
    }>]>>>;
    readonly overrunMs: Schema.optionalKey<Schema.NullishOr<Schema.Int>>;
    readonly hostName: Schema.optionalKey<Schema.NullishOr<Schema.String>>;
    readonly hostEmail: Schema.optionalKey<Schema.NullishOr<Schema.refine<Email, Schema.String>>>;
    readonly scheduledBlocks: Schema.Int;
    readonly tags: Schema.$Array<Schema.NonEmptyString>;
}>;
export interface HostedShow extends Schema.Struct.Type<typeof hostedShowSchema.fields> {
}
export declare const showIntroFromColumns: (columns: {
    readonly introKind: IntroKind | null | undefined;
    readonly introTrackId: UuidType<Track> | null | undefined;
    readonly introTagId: UuidType<Tag> | null | undefined;
}) => Intro | null;
export declare const showIntroToColumns: (intro: Intro | null | undefined) => {
    readonly introKind: IntroKind | null;
    readonly introTrackId: UuidType<Track> | null;
    readonly introTagId: UuidType<Tag> | null;
};
export declare const decodeShow: (row: unknown) => Effect.Effect<{
    createdAt: import("../../types/src/index.js").Timestamp;
    updatedAt: import("../../types/src/index.js").Timestamp;
    deletedAt?: import("../../types/src/index.js").Timestamp | null | undefined;
    id: Uuid<Show>;
    stationId: Uuid<Station>;
    hostId?: MemberId | null | undefined;
    name: string;
    description?: string | null | undefined;
    hostAlias?: string | null | undefined;
    backupPlaylistId?: Uuid<Playlist> | null | undefined;
    overrunMs?: number | null | undefined;
    recording?: boolean | null | undefined;
    intro: {
        readonly kind: "none";
    } | {
        readonly kind: "track";
        readonly trackId: Uuid<Track>;
    } | {
        readonly kind: "tag";
        readonly tagId: Uuid<Tag>;
    } | null;
}, Schema.SchemaError, never>;
export declare const decodeHostedShowFields: (selected: ReadonlySet<string>) => (row: unknown) => Effect.Effect<{
    createdAt: import("../../types/src/index.js").Timestamp;
    updatedAt: import("../../types/src/index.js").Timestamp;
    deletedAt?: import("../../types/src/index.js").Timestamp | null | undefined;
    id: Uuid<Show>;
    stationId: Uuid<Station>;
    hostId?: MemberId | null | undefined;
    name: string;
    description?: string | null | undefined;
    hostAlias?: string | null | undefined;
    backupPlaylistId?: Uuid<Playlist> | null | undefined;
    overrunMs?: number | null | undefined;
    recording?: boolean | null | undefined;
    hostName?: string | null | undefined;
    hostEmail?: Email | null | undefined;
    scheduledBlocks: number;
    intro?: {
        readonly kind: "none";
    } | {
        readonly kind: "track";
        readonly trackId: Uuid<Track>;
    } | {
        readonly kind: "tag";
        readonly tagId: Uuid<Tag>;
    } | null;
    tags?: string[];
}, Schema.SchemaError, never>;
export declare const decodeHostedShow: (row: unknown) => Effect.Effect<{
    createdAt: import("../../types/src/index.js").Timestamp;
    updatedAt: import("../../types/src/index.js").Timestamp;
    deletedAt?: import("../../types/src/index.js").Timestamp | null | undefined;
    id: Uuid<Show>;
    stationId: Uuid<Station>;
    hostId?: MemberId | null | undefined;
    name: string;
    description?: string | null | undefined;
    hostAlias?: string | null | undefined;
    backupPlaylistId?: Uuid<Playlist> | null | undefined;
    overrunMs?: number | null | undefined;
    recording?: boolean | null | undefined;
    hostName?: string | null | undefined;
    hostEmail?: Email | null | undefined;
    scheduledBlocks: number;
    intro: {
        readonly kind: "none";
    } | {
        readonly kind: "track";
        readonly trackId: Uuid<Track>;
    } | {
        readonly kind: "tag";
        readonly tagId: Uuid<Tag>;
    } | null;
    tags: string[];
}, Schema.SchemaError, never>;
