import { type PlayExport } from '../../db/src/index.js';
import { Uuid } from '../../types/src/index.js';
import { Schema } from 'effect';
import { HttpApiEndpoint, HttpApiGroup, HttpApiSchema } from 'effect/unstable/httpapi';
export declare const PLAY_EXPORTS_PATH = "/api/v1/plays/exports";
export declare const PLAY_EXPORT_FILE_PATH = "/api/v1/plays/exports/:exportId/file";
export declare const playExportRequestSchema: Schema.Struct<{
    readonly from: Schema.optional<Schema.String>;
    readonly to: Schema.optional<Schema.String>;
}>;
export declare const playExportsResource: {
    name: string;
    item: Schema.Struct<{
        readonly createdAt: Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>;
        readonly updatedAt: Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>;
        readonly deletedAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>>>;
        readonly id: Schema.refine<Uuid<PlayExport>, Schema.String>;
        readonly stationId: Schema.refine<Uuid<import("../../db/src/index.js").Station>, Schema.String>;
        readonly ownedBy: Schema.NullOr<Schema.refine<import("../../types/src/index.js").MemberId, Schema.String>>;
        readonly from: Schema.Union<readonly [Schema.refine<import("../../db/src/index.js").CalendarDate, Schema.String>, Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>]>;
        readonly to: Schema.Union<readonly [Schema.refine<import("../../db/src/index.js").CalendarDate, Schema.String>, Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>]>;
        readonly startsAt: Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>;
        readonly endsBefore: Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>;
        readonly status: Schema.Literals<readonly ["queued", "running", "ready", "failed"]>;
        readonly playCount: Schema.Int;
        readonly sizeBytes: Schema.NullOr<Schema.Int>;
        readonly downloadPath: Schema.NullOr<Schema.brand<Schema.String, "PlayExportDownloadPath">>;
        readonly expiresAt: Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>;
    }>;
    key: "id";
    sortable: readonly ["createdAt", "updatedAt"];
    relations: {};
    fields: readonly ("createdAt" | "deletedAt" | "downloadPath" | "endsBefore" | "expiresAt" | "from" | "id" | "ownedBy" | "playCount" | "sizeBytes" | "startsAt" | "stationId" | "status" | "to" | "updatedAt")[];
    full: Schema.Struct<{
        readonly createdAt: Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>;
        readonly updatedAt: Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>;
        readonly deletedAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>>>;
        readonly id: Schema.refine<Uuid<PlayExport>, Schema.String>;
        readonly stationId: Schema.refine<Uuid<import("../../db/src/index.js").Station>, Schema.String>;
        readonly ownedBy: Schema.NullOr<Schema.refine<import("../../types/src/index.js").MemberId, Schema.String>>;
        readonly from: Schema.Union<readonly [Schema.refine<import("../../db/src/index.js").CalendarDate, Schema.String>, Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>]>;
        readonly to: Schema.Union<readonly [Schema.refine<import("../../db/src/index.js").CalendarDate, Schema.String>, Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>]>;
        readonly startsAt: Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>;
        readonly endsBefore: Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>;
        readonly status: Schema.Literals<readonly ["queued", "running", "ready", "failed"]>;
        readonly playCount: Schema.Int;
        readonly sizeBytes: Schema.NullOr<Schema.Int>;
        readonly downloadPath: Schema.NullOr<Schema.brand<Schema.String, "PlayExportDownloadPath">>;
        readonly expiresAt: Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>;
    }>;
    projected: Schema.Struct<{
        readonly id: Schema.refine<Uuid<PlayExport>, Schema.String>;
    } & import("./list-resource.js").OptionalFields<{
        readonly createdAt: Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>;
        readonly updatedAt: Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>;
        readonly deletedAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>>>;
        readonly stationId: Schema.refine<Uuid<import("../../db/src/index.js").Station>, Schema.String>;
        readonly ownedBy: Schema.NullOr<Schema.refine<import("../../types/src/index.js").MemberId, Schema.String>>;
        readonly from: Schema.Union<readonly [Schema.refine<import("../../db/src/index.js").CalendarDate, Schema.String>, Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>]>;
        readonly to: Schema.Union<readonly [Schema.refine<import("../../db/src/index.js").CalendarDate, Schema.String>, Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>]>;
        readonly startsAt: Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>;
        readonly endsBefore: Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>;
        readonly status: Schema.Literals<readonly ["queued", "running", "ready", "failed"]>;
        readonly playCount: Schema.Int;
        readonly sizeBytes: Schema.NullOr<Schema.Int>;
        readonly downloadPath: Schema.NullOr<Schema.brand<Schema.String, "PlayExportDownloadPath">>;
        readonly expiresAt: Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>;
    }> & import("./list-resource.js").RelationFields<{}>>;
    listQuery: {
        sort: Schema.optional<Schema.refine<readonly import("./list-resource.js").SortKey<"createdAt" | "updatedAt">[], Schema.decodeTo<Schema.$Array<Schema.String>, Schema.Union<readonly [Schema.String, Schema.$Array<Schema.String>]>, never, never>>>;
        expand: Schema.optional<Schema.refine<readonly never[], Schema.decodeTo<Schema.$Array<Schema.String>, Schema.Union<readonly [Schema.String, Schema.$Array<Schema.String>]>, never, never>>>;
        fields: Schema.optional<Schema.refine<readonly ("createdAt" | "deletedAt" | "downloadPath" | "endsBefore" | "expiresAt" | "from" | "id" | "ownedBy" | "playCount" | "sizeBytes" | "startsAt" | "stationId" | "status" | "to" | "updatedAt")[], Schema.decodeTo<Schema.$Array<Schema.String>, Schema.Union<readonly [Schema.String, Schema.$Array<Schema.String>]>, never, never>>>;
    };
    extras: {
        sortable: readonly ["createdAt", "updatedAt"];
        expandable: never[];
        selectable: readonly ("createdAt" | "deletedAt" | "downloadPath" | "endsBefore" | "expiresAt" | "from" | "id" | "ownedBy" | "playCount" | "sizeBytes" | "startsAt" | "stationId" | "status" | "to" | "updatedAt")[];
    };
    query: {
        limit: Schema.optional<Schema.decodeTo<Schema.Number, Schema.String, never, never>>;
        cursor: Schema.optional<Schema.refine<import("../../types/src/index.js").PageCursor, Schema.String>>;
        q: Schema.optional<Schema.String>;
        sort: Schema.optional<Schema.refine<readonly import("./list-resource.js").SortKey<"createdAt" | "updatedAt">[], Schema.decodeTo<Schema.$Array<Schema.String>, Schema.Union<readonly [Schema.String, Schema.$Array<Schema.String>]>, never, never>>>;
        expand: Schema.optional<Schema.refine<readonly never[], Schema.decodeTo<Schema.$Array<Schema.String>, Schema.Union<readonly [Schema.String, Schema.$Array<Schema.String>]>, never, never>>>;
        fields: Schema.optional<Schema.refine<readonly ("createdAt" | "deletedAt" | "downloadPath" | "endsBefore" | "expiresAt" | "from" | "id" | "ownedBy" | "playCount" | "sizeBytes" | "startsAt" | "stationId" | "status" | "to" | "updatedAt")[], Schema.decodeTo<Schema.$Array<Schema.String>, Schema.Union<readonly [Schema.String, Schema.$Array<Schema.String>]>, never, never>>>;
    };
    success: Schema.Union<readonly [Schema.Struct<{
        readonly items: Schema.$Array<Schema.Struct<{
            readonly id: Schema.refine<Uuid<PlayExport>, Schema.String>;
        } & import("./list-resource.js").OptionalFields<{
            readonly createdAt: Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>;
            readonly updatedAt: Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>;
            readonly deletedAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>>>;
            readonly stationId: Schema.refine<Uuid<import("../../db/src/index.js").Station>, Schema.String>;
            readonly ownedBy: Schema.NullOr<Schema.refine<import("../../types/src/index.js").MemberId, Schema.String>>;
            readonly from: Schema.Union<readonly [Schema.refine<import("../../db/src/index.js").CalendarDate, Schema.String>, Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>]>;
            readonly to: Schema.Union<readonly [Schema.refine<import("../../db/src/index.js").CalendarDate, Schema.String>, Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>]>;
            readonly startsAt: Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>;
            readonly endsBefore: Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>;
            readonly status: Schema.Literals<readonly ["queued", "running", "ready", "failed"]>;
            readonly playCount: Schema.Int;
            readonly sizeBytes: Schema.NullOr<Schema.Int>;
            readonly downloadPath: Schema.NullOr<Schema.brand<Schema.String, "PlayExportDownloadPath">>;
            readonly expiresAt: Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>;
        }> & import("./list-resource.js").RelationFields<{}>>>;
        readonly nextCursor: Schema.NullOr<Schema.refine<import("../../types/src/index.js").PageCursor, Schema.String>>;
        readonly fields: Schema.$Array<Schema.Literals<readonly ("createdAt" | "deletedAt" | "downloadPath" | "endsBefore" | "expiresAt" | "from" | "id" | "ownedBy" | "playCount" | "sizeBytes" | "startsAt" | "stationId" | "status" | "to" | "updatedAt")[]>>;
    }>, Schema.Struct<{
        readonly items: Schema.$Array<Schema.Struct<{
            readonly createdAt: Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>;
            readonly updatedAt: Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>;
            readonly deletedAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>>>;
            readonly id: Schema.refine<Uuid<PlayExport>, Schema.String>;
            readonly stationId: Schema.refine<Uuid<import("../../db/src/index.js").Station>, Schema.String>;
            readonly ownedBy: Schema.NullOr<Schema.refine<import("../../types/src/index.js").MemberId, Schema.String>>;
            readonly from: Schema.Union<readonly [Schema.refine<import("../../db/src/index.js").CalendarDate, Schema.String>, Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>]>;
            readonly to: Schema.Union<readonly [Schema.refine<import("../../db/src/index.js").CalendarDate, Schema.String>, Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>]>;
            readonly startsAt: Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>;
            readonly endsBefore: Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>;
            readonly status: Schema.Literals<readonly ["queued", "running", "ready", "failed"]>;
            readonly playCount: Schema.Int;
            readonly sizeBytes: Schema.NullOr<Schema.Int>;
            readonly downloadPath: Schema.NullOr<Schema.brand<Schema.String, "PlayExportDownloadPath">>;
            readonly expiresAt: Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>;
        }>>;
        readonly nextCursor: Schema.NullOr<Schema.refine<import("../../types/src/index.js").PageCursor, Schema.String>>;
    }>]>;
};
export declare const playExportsGroup: HttpApiGroup.HttpApiGroup<"playExports", HttpApiEndpoint.HttpApiEndpoint<"create", "POST", "/plays/exports", never, never, Schema.toCodecJson<Schema.Struct<{
    readonly from: Schema.optional<Schema.String>;
    readonly to: Schema.optional<Schema.String>;
}>>, never, Schema.toCodecJson<Schema.Struct<{
    readonly createdAt: Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>;
    readonly updatedAt: Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>;
    readonly deletedAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>>>;
    readonly id: Schema.refine<Uuid<PlayExport>, Schema.String>;
    readonly stationId: Schema.refine<Uuid<import("../../db/src/index.js").Station>, Schema.String>;
    readonly ownedBy: Schema.NullOr<Schema.refine<import("../../types/src/index.js").MemberId, Schema.String>>;
    readonly from: Schema.Union<readonly [Schema.refine<import("../../db/src/index.js").CalendarDate, Schema.String>, Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>]>;
    readonly to: Schema.Union<readonly [Schema.refine<import("../../db/src/index.js").CalendarDate, Schema.String>, Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>]>;
    readonly startsAt: Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>;
    readonly endsBefore: Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>;
    readonly status: Schema.Literals<readonly ["queued", "running", "ready", "failed"]>;
    readonly playCount: Schema.Int;
    readonly sizeBytes: Schema.NullOr<Schema.Int>;
    readonly downloadPath: Schema.NullOr<Schema.brand<Schema.String, "PlayExportDownloadPath">>;
    readonly expiresAt: Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>;
}>>, Schema.toCodecJson<Schema.decodeTo<Schema.Codec<import("./errors.js").BadRequest, {
    readonly _tag: "BadRequest";
    readonly reason: "boundUnreadable" | "creditHeldByTrack" | "cursorDisagreesWithQuery" | "cursorMalformed" | "historyFileEmpty" | "notFilterable" | "notSortable" | "periodIncomplete" | "periodInverted" | "periodTooLong" | "preferenceMalformed" | "royaltyEmailNotAllowed" | "royaltyTransportNotOffered" | "royaltyTransportNotTestable" | "spanTooLong" | "unknownView" | "viewKindImmutable";
}, never, never>, Schema.$Record<Schema.String, Schema.Unknown>, never, never> | Schema.decodeTo<Schema.Codec<import("./errors.js").Forbidden, {
    readonly _tag: "Forbidden";
}, never, never>, Schema.$Record<Schema.String, Schema.Unknown>, never, never> | Schema.decodeTo<Schema.Codec<import("./errors.js").NotFound, {
    readonly _tag: "NotFound";
}, never, never>, Schema.$Record<Schema.String, Schema.Unknown>, never, never> | Schema.decodeTo<Schema.Codec<import("./errors.js").Unauthorized, {
    readonly _tag: "Unauthorized";
}, never, never>, Schema.$Record<Schema.String, Schema.Unknown>, never, never>>, never, never> | HttpApiEndpoint.HttpApiEndpoint<"get", "GET", "/plays/exports/:exportId", Schema.toCodecStringTree<Schema.Struct<{
    exportId: Schema.refine<Uuid<PlayExport>, Schema.String>;
}>>, never, never, never, Schema.toCodecJson<Schema.Struct<{
    readonly createdAt: Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>;
    readonly updatedAt: Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>;
    readonly deletedAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>>>;
    readonly id: Schema.refine<Uuid<PlayExport>, Schema.String>;
    readonly stationId: Schema.refine<Uuid<import("../../db/src/index.js").Station>, Schema.String>;
    readonly ownedBy: Schema.NullOr<Schema.refine<import("../../types/src/index.js").MemberId, Schema.String>>;
    readonly from: Schema.Union<readonly [Schema.refine<import("../../db/src/index.js").CalendarDate, Schema.String>, Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>]>;
    readonly to: Schema.Union<readonly [Schema.refine<import("../../db/src/index.js").CalendarDate, Schema.String>, Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>]>;
    readonly startsAt: Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>;
    readonly endsBefore: Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>;
    readonly status: Schema.Literals<readonly ["queued", "running", "ready", "failed"]>;
    readonly playCount: Schema.Int;
    readonly sizeBytes: Schema.NullOr<Schema.Int>;
    readonly downloadPath: Schema.NullOr<Schema.brand<Schema.String, "PlayExportDownloadPath">>;
    readonly expiresAt: Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>;
}>>, Schema.toCodecJson<Schema.decodeTo<Schema.Codec<import("./errors.js").Forbidden, {
    readonly _tag: "Forbidden";
}, never, never>, Schema.$Record<Schema.String, Schema.Unknown>, never, never> | Schema.decodeTo<Schema.Codec<import("./errors.js").NotFound, {
    readonly _tag: "NotFound";
}, never, never>, Schema.$Record<Schema.String, Schema.Unknown>, never, never> | Schema.decodeTo<Schema.Codec<import("./errors.js").Unauthorized, {
    readonly _tag: "Unauthorized";
}, never, never>, Schema.$Record<Schema.String, Schema.Unknown>, never, never>>, never, never> | HttpApiEndpoint.HttpApiEndpoint<"list", "GET", "/plays/exports", never, Schema.toCodecStringTree<Schema.Struct<{
    limit: Schema.optional<Schema.decodeTo<Schema.Number, Schema.String, never, never>>;
    cursor: Schema.optional<Schema.refine<import("../../types/src/index.js").PageCursor, Schema.String>>;
    q: Schema.optional<Schema.String>;
    sort: Schema.optional<Schema.refine<readonly import("./list-resource.js").SortKey<"createdAt" | "updatedAt">[], Schema.decodeTo<Schema.$Array<Schema.String>, Schema.Union<readonly [Schema.String, Schema.$Array<Schema.String>]>, never, never>>>;
    expand: Schema.optional<Schema.refine<readonly never[], Schema.decodeTo<Schema.$Array<Schema.String>, Schema.Union<readonly [Schema.String, Schema.$Array<Schema.String>]>, never, never>>>;
    fields: Schema.optional<Schema.refine<readonly ("createdAt" | "deletedAt" | "downloadPath" | "endsBefore" | "expiresAt" | "from" | "id" | "ownedBy" | "playCount" | "sizeBytes" | "startsAt" | "stationId" | "status" | "to" | "updatedAt")[], Schema.decodeTo<Schema.$Array<Schema.String>, Schema.Union<readonly [Schema.String, Schema.$Array<Schema.String>]>, never, never>>>;
}>>, never, never, Schema.toCodecJson<Schema.Union<readonly [Schema.Struct<{
    readonly items: Schema.$Array<Schema.Struct<{
        readonly id: Schema.refine<Uuid<PlayExport>, Schema.String>;
    } & import("./list-resource.js").OptionalFields<{
        readonly createdAt: Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>;
        readonly updatedAt: Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>;
        readonly deletedAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>>>;
        readonly stationId: Schema.refine<Uuid<import("../../db/src/index.js").Station>, Schema.String>;
        readonly ownedBy: Schema.NullOr<Schema.refine<import("../../types/src/index.js").MemberId, Schema.String>>;
        readonly from: Schema.Union<readonly [Schema.refine<import("../../db/src/index.js").CalendarDate, Schema.String>, Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>]>;
        readonly to: Schema.Union<readonly [Schema.refine<import("../../db/src/index.js").CalendarDate, Schema.String>, Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>]>;
        readonly startsAt: Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>;
        readonly endsBefore: Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>;
        readonly status: Schema.Literals<readonly ["queued", "running", "ready", "failed"]>;
        readonly playCount: Schema.Int;
        readonly sizeBytes: Schema.NullOr<Schema.Int>;
        readonly downloadPath: Schema.NullOr<Schema.brand<Schema.String, "PlayExportDownloadPath">>;
        readonly expiresAt: Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>;
    }> & import("./list-resource.js").RelationFields<{}>>>;
    readonly nextCursor: Schema.NullOr<Schema.refine<import("../../types/src/index.js").PageCursor, Schema.String>>;
    readonly fields: Schema.$Array<Schema.Literals<readonly ("createdAt" | "deletedAt" | "downloadPath" | "endsBefore" | "expiresAt" | "from" | "id" | "ownedBy" | "playCount" | "sizeBytes" | "startsAt" | "stationId" | "status" | "to" | "updatedAt")[]>>;
}>, Schema.Struct<{
    readonly items: Schema.$Array<Schema.Struct<{
        readonly createdAt: Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>;
        readonly updatedAt: Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>;
        readonly deletedAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>>>;
        readonly id: Schema.refine<Uuid<PlayExport>, Schema.String>;
        readonly stationId: Schema.refine<Uuid<import("../../db/src/index.js").Station>, Schema.String>;
        readonly ownedBy: Schema.NullOr<Schema.refine<import("../../types/src/index.js").MemberId, Schema.String>>;
        readonly from: Schema.Union<readonly [Schema.refine<import("../../db/src/index.js").CalendarDate, Schema.String>, Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>]>;
        readonly to: Schema.Union<readonly [Schema.refine<import("../../db/src/index.js").CalendarDate, Schema.String>, Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>]>;
        readonly startsAt: Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>;
        readonly endsBefore: Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>;
        readonly status: Schema.Literals<readonly ["queued", "running", "ready", "failed"]>;
        readonly playCount: Schema.Int;
        readonly sizeBytes: Schema.NullOr<Schema.Int>;
        readonly downloadPath: Schema.NullOr<Schema.brand<Schema.String, "PlayExportDownloadPath">>;
        readonly expiresAt: Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>;
    }>>;
    readonly nextCursor: Schema.NullOr<Schema.refine<import("../../types/src/index.js").PageCursor, Schema.String>>;
}>]>>, Schema.toCodecJson<Schema.decodeTo<Schema.Codec<import("./errors.js").BadRequest, {
    readonly _tag: "BadRequest";
    readonly reason: "boundUnreadable" | "creditHeldByTrack" | "cursorDisagreesWithQuery" | "cursorMalformed" | "historyFileEmpty" | "notFilterable" | "notSortable" | "periodIncomplete" | "periodInverted" | "periodTooLong" | "preferenceMalformed" | "royaltyEmailNotAllowed" | "royaltyTransportNotOffered" | "royaltyTransportNotTestable" | "spanTooLong" | "unknownView" | "viewKindImmutable";
}, never, never>, Schema.$Record<Schema.String, Schema.Unknown>, never, never> | Schema.decodeTo<Schema.Codec<import("./errors.js").Forbidden, {
    readonly _tag: "Forbidden";
}, never, never>, Schema.$Record<Schema.String, Schema.Unknown>, never, never> | Schema.decodeTo<Schema.Codec<import("./errors.js").NotFound, {
    readonly _tag: "NotFound";
}, never, never>, Schema.$Record<Schema.String, Schema.Unknown>, never, never> | Schema.decodeTo<Schema.Codec<import("./errors.js").Unauthorized, {
    readonly _tag: "Unauthorized";
}, never, never>, Schema.$Record<Schema.String, Schema.Unknown>, never, never>>, never, never> | HttpApiEndpoint.HttpApiEndpoint<"remove", "DELETE", "/plays/exports/:exportId", Schema.toCodecStringTree<Schema.Struct<{
    exportId: Schema.refine<Uuid<PlayExport>, Schema.String>;
}>>, never, never, never, Schema.toCodecJson<HttpApiSchema.NoContent>, Schema.toCodecJson<Schema.decodeTo<Schema.Codec<import("./errors.js").Forbidden, {
    readonly _tag: "Forbidden";
}, never, never>, Schema.$Record<Schema.String, Schema.Unknown>, never, never> | Schema.decodeTo<Schema.Codec<import("./errors.js").NotFound, {
    readonly _tag: "NotFound";
}, never, never>, Schema.$Record<Schema.String, Schema.Unknown>, never, never> | Schema.decodeTo<Schema.Codec<import("./errors.js").Unauthorized, {
    readonly _tag: "Unauthorized";
}, never, never>, Schema.$Record<Schema.String, Schema.Unknown>, never, never>>, never, never>, false>;
