import { ConsoleAuxEntity, type ConsoleAuxVocabulary } from '../../patchbay/src/aux-vocabulary.js';
import { type Playlist, type PlaylistVersion, type SavedView, type ScheduleEntry, type Play, type Show, type Track } from '../../db/src/index.js';
import { ExternalId, MemberId, Uuid } from '../../types/src/index.js';
import { Schema } from 'effect';
import { HttpApi, HttpApiEndpoint, HttpApiGroup, HttpApiSchema } from 'effect/unstable/httpapi';
import { type ImportRun } from './schemas.js';
export declare const AuxEntity: readonly ["station", "track", "tag", "playlist", "scheduleEntry", "tape", "show", "team", "play", "role", "liveGrant", "audit", "view", "retentionRule", "retentionRun", "reportDelivery", "royaltyTarget", "royaltySubmission", "royaltyIssue", "historyImport", "royaltySurvey", "audienceImport", "preference", "royaltyPeriodCheck", "playExport"];
export type AuxEntity = ConsoleAuxEntity;
export declare const auxVocabulary: import("../../aux/src/index.js").AuxVocabularyGuards<ConsoleAuxVocabulary>;
export type AuxVocabulary = ConsoleAuxVocabulary;
export declare const playlistsFilterSchema: Schema.Struct<{
    readonly showId: Schema.optional<Schema.Union<readonly [Schema.String, Schema.Struct<{
        readonly eq: Schema.optional<Schema.String>;
        readonly ne: Schema.optional<Schema.String>;
        readonly gte: Schema.optional<Schema.String>;
        readonly lte: Schema.optional<Schema.String>;
        readonly in: Schema.optional<Schema.$Array<Schema.String>>;
    }>]>>;
}>;
export declare const showsFilterSchema: Schema.Struct<{
    readonly hostId: Schema.optional<Schema.Union<readonly [Schema.String, Schema.Struct<{
        readonly eq: Schema.optional<Schema.String>;
        readonly ne: Schema.optional<Schema.String>;
        readonly gte: Schema.optional<Schema.String>;
        readonly lte: Schema.optional<Schema.String>;
        readonly in: Schema.optional<Schema.$Array<Schema.String>>;
    }>]>>;
}>;
export declare const scheduleFilterSchema: Schema.Struct<{
    readonly kind: Schema.optional<Schema.Union<readonly [Schema.String, Schema.Struct<{
        readonly eq: Schema.optional<Schema.String>;
        readonly ne: Schema.optional<Schema.String>;
        readonly gte: Schema.optional<Schema.String>;
        readonly lte: Schema.optional<Schema.String>;
        readonly in: Schema.optional<Schema.$Array<Schema.String>>;
    }>]>>;
    readonly source: Schema.optional<Schema.Union<readonly [Schema.String, Schema.Struct<{
        readonly eq: Schema.optional<Schema.String>;
        readonly ne: Schema.optional<Schema.String>;
        readonly gte: Schema.optional<Schema.String>;
        readonly lte: Schema.optional<Schema.String>;
        readonly in: Schema.optional<Schema.$Array<Schema.String>>;
    }>]>>;
    readonly showId: Schema.optional<Schema.Union<readonly [Schema.String, Schema.Struct<{
        readonly eq: Schema.optional<Schema.String>;
        readonly ne: Schema.optional<Schema.String>;
        readonly gte: Schema.optional<Schema.String>;
        readonly lte: Schema.optional<Schema.String>;
        readonly in: Schema.optional<Schema.$Array<Schema.String>>;
    }>]>>;
}>;
export declare const recordingsFilterSchema: Schema.Struct<{
    readonly showId: Schema.optional<Schema.Union<readonly [Schema.String, Schema.Struct<{
        readonly eq: Schema.optional<Schema.String>;
        readonly ne: Schema.optional<Schema.String>;
        readonly gte: Schema.optional<Schema.String>;
        readonly lte: Schema.optional<Schema.String>;
        readonly in: Schema.optional<Schema.$Array<Schema.String>>;
    }>]>>;
}>;
export declare const playsFilterSchema: Schema.Struct<{
    readonly startedAt: Schema.optional<Schema.Union<readonly [Schema.String, Schema.Struct<{
        readonly eq: Schema.optional<Schema.String>;
        readonly ne: Schema.optional<Schema.String>;
        readonly gte: Schema.optional<Schema.String>;
        readonly lte: Schema.optional<Schema.String>;
        readonly in: Schema.optional<Schema.$Array<Schema.String>>;
    }>]>>;
    readonly source: Schema.optional<Schema.Union<readonly [Schema.String, Schema.Struct<{
        readonly eq: Schema.optional<Schema.String>;
        readonly ne: Schema.optional<Schema.String>;
        readonly gte: Schema.optional<Schema.String>;
        readonly lte: Schema.optional<Schema.String>;
        readonly in: Schema.optional<Schema.$Array<Schema.String>>;
    }>]>>;
    readonly showId: Schema.optional<Schema.Union<readonly [Schema.String, Schema.Struct<{
        readonly eq: Schema.optional<Schema.String>;
        readonly ne: Schema.optional<Schema.String>;
        readonly gte: Schema.optional<Schema.String>;
        readonly lte: Schema.optional<Schema.String>;
        readonly in: Schema.optional<Schema.$Array<Schema.String>>;
    }>]>>;
    readonly playlistId: Schema.optional<Schema.Union<readonly [Schema.String, Schema.Struct<{
        readonly eq: Schema.optional<Schema.String>;
        readonly ne: Schema.optional<Schema.String>;
        readonly gte: Schema.optional<Schema.String>;
        readonly lte: Schema.optional<Schema.String>;
        readonly in: Schema.optional<Schema.$Array<Schema.String>>;
    }>]>>;
}>;
export declare const auditFilterSchema: Schema.Struct<{
    readonly actorId: Schema.optional<Schema.Union<readonly [Schema.String, Schema.Struct<{
        readonly eq: Schema.optional<Schema.String>;
        readonly ne: Schema.optional<Schema.String>;
        readonly gte: Schema.optional<Schema.String>;
        readonly lte: Schema.optional<Schema.String>;
        readonly in: Schema.optional<Schema.$Array<Schema.String>>;
    }>]>>;
    readonly kind: Schema.optional<Schema.Union<readonly [Schema.String, Schema.Struct<{
        readonly eq: Schema.optional<Schema.String>;
        readonly ne: Schema.optional<Schema.String>;
        readonly gte: Schema.optional<Schema.String>;
        readonly lte: Schema.optional<Schema.String>;
        readonly in: Schema.optional<Schema.$Array<Schema.String>>;
    }>]>>;
    readonly subjectType: Schema.optional<Schema.Union<readonly [Schema.String, Schema.Struct<{
        readonly eq: Schema.optional<Schema.String>;
        readonly ne: Schema.optional<Schema.String>;
        readonly gte: Schema.optional<Schema.String>;
        readonly lte: Schema.optional<Schema.String>;
        readonly in: Schema.optional<Schema.$Array<Schema.String>>;
    }>]>>;
    readonly subjectId: Schema.optional<Schema.Union<readonly [Schema.String, Schema.Struct<{
        readonly eq: Schema.optional<Schema.String>;
        readonly ne: Schema.optional<Schema.String>;
        readonly gte: Schema.optional<Schema.String>;
        readonly lte: Schema.optional<Schema.String>;
        readonly in: Schema.optional<Schema.$Array<Schema.String>>;
    }>]>>;
    readonly at: Schema.optional<Schema.Union<readonly [Schema.String, Schema.Struct<{
        readonly eq: Schema.optional<Schema.String>;
        readonly ne: Schema.optional<Schema.String>;
        readonly gte: Schema.optional<Schema.String>;
        readonly lte: Schema.optional<Schema.String>;
        readonly in: Schema.optional<Schema.$Array<Schema.String>>;
    }>]>>;
}>;
export declare const PublicApi: HttpApi.HttpApi<"console", HttpApiGroup.HttpApiGroup<"apps", HttpApiEndpoint.HttpApiEndpoint<"approve", "POST", "/api/v1/apps/:appId/approve", Schema.toCodecStringTree<Schema.Struct<{
    appId: Schema.refine<ExternalId<"oauthClient">, Schema.NonEmptyString>;
}>>, never, never, never, Schema.toCodecJson<Schema.Struct<{
    readonly id: Schema.refine<ExternalId<"oauthClient">, Schema.NonEmptyString>;
    readonly name: Schema.String;
    readonly redirectUris: Schema.$Array<Schema.refine<import("../../types/src/index.js").Url, Schema.String>>;
    readonly scopes: Schema.$Record<Schema.String, Schema.$Array<Schema.String>>;
    readonly status: Schema.Literals<readonly ["pending", "approved", "suspended"]>;
    readonly registeredBy: Schema.Union<readonly [Schema.Struct<{
        readonly kind: Schema.Literal<"member">;
        readonly id: Schema.refine<ExternalId<"authUser">, Schema.NonEmptyString>;
    }>, Schema.Struct<{
        readonly kind: Schema.Literal<"staff">;
        readonly id: Schema.refine<ExternalId<"staff">, Schema.NonEmptyString>;
    }>, Schema.Struct<{
        readonly kind: Schema.Literal<"platform">;
    }>, Schema.Struct<{
        readonly kind: Schema.Literal<"dynamic">;
    }>]>;
    readonly createdAt: Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>;
}>>, Schema.toCodecJson<Schema.decodeTo<Schema.Codec<import("./errors.js").Forbidden, {
    readonly _tag: "Forbidden";
}, never, never>, Schema.$Record<Schema.String, Schema.Unknown>, never, never> | Schema.decodeTo<Schema.Codec<import("./errors.js").NotFound, {
    readonly _tag: "NotFound";
}, never, never>, Schema.$Record<Schema.String, Schema.Unknown>, never, never> | Schema.decodeTo<Schema.Codec<import("./errors.js").PlanLimitReached, {
    readonly _tag: "PlanLimitReached";
    readonly key: "archiveBytes" | "archiveRetentionDays" | "auditHorizonDays" | "developerApi" | "libraryBytes" | "listenerHours" | "seats" | "stations" | "whiteLabelEmbed";
    readonly bound: number;
    readonly used: number;
    readonly unit: "bytes" | "count" | "days" | "hours" | "switch";
    readonly reason: string;
}, never, never>, Schema.$Record<Schema.String, Schema.Unknown>, never, never> | Schema.decodeTo<Schema.Codec<import("./errors.js").StationReadOnly, {
    readonly _tag: "StationReadOnly";
    readonly reason: string;
}, never, never>, Schema.$Record<Schema.String, Schema.Unknown>, never, never> | Schema.decodeTo<Schema.Codec<import("./errors.js").Unauthorized, {
    readonly _tag: "Unauthorized";
}, never, never>, Schema.$Record<Schema.String, Schema.Unknown>, never, never>>, never, never> | HttpApiEndpoint.HttpApiEndpoint<"consentClient", "GET", "/api/v1/apps/clients/:clientId", Schema.toCodecStringTree<Schema.Struct<{
    clientId: Schema.refine<ExternalId<"oauthClient">, Schema.NonEmptyString>;
}>>, never, never, never, Schema.toCodecJson<Schema.Struct<{
    readonly id: Schema.refine<ExternalId<"oauthClient">, Schema.NonEmptyString>;
    readonly name: Schema.String;
    readonly registeredByKind: Schema.Literals<readonly ["member", "staff", "platform", "dynamic"]>;
    readonly redirectHosts: Schema.$Array<Schema.String>;
}>>, Schema.toCodecJson<Schema.decodeTo<Schema.Codec<import("./errors.js").NotFound, {
    readonly _tag: "NotFound";
}, never, never>, Schema.$Record<Schema.String, Schema.Unknown>, never, never> | Schema.decodeTo<Schema.Codec<import("./errors.js").Unauthorized, {
    readonly _tag: "Unauthorized";
}, never, never>, Schema.$Record<Schema.String, Schema.Unknown>, never, never>>, never, never> | HttpApiEndpoint.HttpApiEndpoint<"delete", "DELETE", "/api/v1/apps/:appId", Schema.toCodecStringTree<Schema.Struct<{
    appId: Schema.refine<ExternalId<"oauthClient">, Schema.NonEmptyString>;
}>>, never, never, never, Schema.toCodecJson<HttpApiSchema.NoContent>, Schema.toCodecJson<Schema.decodeTo<Schema.Codec<import("./errors.js").Forbidden, {
    readonly _tag: "Forbidden";
}, never, never>, Schema.$Record<Schema.String, Schema.Unknown>, never, never> | Schema.decodeTo<Schema.Codec<import("./errors.js").NotFound, {
    readonly _tag: "NotFound";
}, never, never>, Schema.$Record<Schema.String, Schema.Unknown>, never, never> | Schema.decodeTo<Schema.Codec<import("./errors.js").StationReadOnly, {
    readonly _tag: "StationReadOnly";
    readonly reason: string;
}, never, never>, Schema.$Record<Schema.String, Schema.Unknown>, never, never> | Schema.decodeTo<Schema.Codec<import("./errors.js").Unauthorized, {
    readonly _tag: "Unauthorized";
}, never, never>, Schema.$Record<Schema.String, Schema.Unknown>, never, never>>, never, never> | HttpApiEndpoint.HttpApiEndpoint<"get", "GET", "/api/v1/apps/:appId", Schema.toCodecStringTree<Schema.Struct<{
    appId: Schema.refine<ExternalId<"oauthClient">, Schema.NonEmptyString>;
}>>, never, never, never, Schema.toCodecJson<Schema.Struct<{
    readonly id: Schema.refine<ExternalId<"oauthClient">, Schema.NonEmptyString>;
    readonly name: Schema.String;
    readonly redirectUris: Schema.$Array<Schema.refine<import("../../types/src/index.js").Url, Schema.String>>;
    readonly scopes: Schema.$Record<Schema.String, Schema.$Array<Schema.String>>;
    readonly status: Schema.Literals<readonly ["pending", "approved", "suspended"]>;
    readonly registeredBy: Schema.Union<readonly [Schema.Struct<{
        readonly kind: Schema.Literal<"member">;
        readonly id: Schema.refine<ExternalId<"authUser">, Schema.NonEmptyString>;
    }>, Schema.Struct<{
        readonly kind: Schema.Literal<"staff">;
        readonly id: Schema.refine<ExternalId<"staff">, Schema.NonEmptyString>;
    }>, Schema.Struct<{
        readonly kind: Schema.Literal<"platform">;
    }>, Schema.Struct<{
        readonly kind: Schema.Literal<"dynamic">;
    }>]>;
    readonly createdAt: Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>;
}>>, Schema.toCodecJson<Schema.decodeTo<Schema.Codec<import("./errors.js").Forbidden, {
    readonly _tag: "Forbidden";
}, never, never>, Schema.$Record<Schema.String, Schema.Unknown>, never, never> | Schema.decodeTo<Schema.Codec<import("./errors.js").NotFound, {
    readonly _tag: "NotFound";
}, never, never>, Schema.$Record<Schema.String, Schema.Unknown>, never, never> | Schema.decodeTo<Schema.Codec<import("./errors.js").Unauthorized, {
    readonly _tag: "Unauthorized";
}, never, never>, Schema.$Record<Schema.String, Schema.Unknown>, never, never>>, never, never> | HttpApiEndpoint.HttpApiEndpoint<"installed", "GET", "/api/v1/apps/installed", never, Schema.toCodecStringTree<Schema.Struct<{
    limit: Schema.optional<Schema.decodeTo<Schema.Number, Schema.String, never, never>>;
    cursor: Schema.optional<Schema.refine<import("../../types/src/index.js").PageCursor, Schema.String>>;
    q: Schema.optional<Schema.String>;
    sort: Schema.optional<Schema.refine<readonly import("./list-resource.js").SortKey<"createdAt" | "name">[], Schema.decodeTo<Schema.$Array<Schema.String>, Schema.Union<readonly [Schema.String, Schema.$Array<Schema.String>]>, never, never>>>;
    expand: Schema.optional<Schema.refine<readonly "app"[], Schema.decodeTo<Schema.$Array<Schema.String>, Schema.Union<readonly [Schema.String, Schema.$Array<Schema.String>]>, never, never>>>;
    fields: Schema.optional<Schema.refine<readonly ("clientId" | "consentId" | "createdAt" | "name" | "scopes")[], Schema.decodeTo<Schema.$Array<Schema.String>, Schema.Union<readonly [Schema.String, Schema.$Array<Schema.String>]>, never, never>>>;
}>>, never, never, Schema.toCodecJson<Schema.Union<readonly [Schema.Struct<{
    readonly items: Schema.$Array<Schema.Struct<{
        readonly consentId: Schema.refine<ExternalId<"oauthConsent">, Schema.NonEmptyString>;
    } & import("./list-resource.js").OptionalFields<{
        readonly clientId: Schema.refine<ExternalId<"oauthClient">, Schema.NonEmptyString>;
        readonly name: Schema.String;
        readonly scopes: Schema.$Record<Schema.String, Schema.$Array<Schema.String>>;
        readonly createdAt: Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>;
    }> & import("./list-resource.js").RelationFields<{
        readonly app: import("./list-resource.js").Relation<"clientId", Schema.Struct<{
            readonly id: Schema.refine<ExternalId<"oauthClient">, Schema.NonEmptyString>;
            readonly name: Schema.String;
            readonly redirectUris: Schema.$Array<Schema.refine<import("../../types/src/index.js").Url, Schema.String>>;
            readonly scopes: Schema.$Record<Schema.String, Schema.$Array<Schema.String>>;
            readonly status: Schema.Literals<readonly ["pending", "approved", "suspended"]>;
            readonly registeredBy: Schema.Union<readonly [Schema.Struct<{
                readonly kind: Schema.Literal<"member">;
                readonly id: Schema.refine<ExternalId<"authUser">, Schema.NonEmptyString>;
            }>, Schema.Struct<{
                readonly kind: Schema.Literal<"staff">;
                readonly id: Schema.refine<ExternalId<"staff">, Schema.NonEmptyString>;
            }>, Schema.Struct<{
                readonly kind: Schema.Literal<"platform">;
            }>, Schema.Struct<{
                readonly kind: Schema.Literal<"dynamic">;
            }>]>;
            readonly createdAt: Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>;
        }>>;
    }>>>;
    readonly nextCursor: Schema.NullOr<Schema.refine<import("../../types/src/index.js").PageCursor, Schema.String>>;
    readonly fields: Schema.$Array<Schema.Literals<readonly ("clientId" | "consentId" | "createdAt" | "name" | "scopes")[]>>;
}>, Schema.Struct<{
    readonly items: Schema.$Array<Schema.Struct<{
        readonly consentId: Schema.refine<ExternalId<"oauthConsent">, Schema.NonEmptyString>;
        readonly clientId: Schema.refine<ExternalId<"oauthClient">, Schema.NonEmptyString>;
        readonly name: Schema.String;
        readonly scopes: Schema.$Record<Schema.String, Schema.$Array<Schema.String>>;
        readonly createdAt: Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>;
        readonly app: Schema.optionalKey<Schema.NullOr<Schema.Struct<{
            readonly id: Schema.refine<ExternalId<"oauthClient">, Schema.NonEmptyString>;
            readonly name: Schema.String;
            readonly redirectUris: Schema.$Array<Schema.refine<import("../../types/src/index.js").Url, Schema.String>>;
            readonly scopes: Schema.$Record<Schema.String, Schema.$Array<Schema.String>>;
            readonly status: Schema.Literals<readonly ["pending", "approved", "suspended"]>;
            readonly registeredBy: Schema.Union<readonly [Schema.Struct<{
                readonly kind: Schema.Literal<"member">;
                readonly id: Schema.refine<ExternalId<"authUser">, Schema.NonEmptyString>;
            }>, Schema.Struct<{
                readonly kind: Schema.Literal<"staff">;
                readonly id: Schema.refine<ExternalId<"staff">, Schema.NonEmptyString>;
            }>, Schema.Struct<{
                readonly kind: Schema.Literal<"platform">;
            }>, Schema.Struct<{
                readonly kind: Schema.Literal<"dynamic">;
            }>]>;
            readonly createdAt: Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>;
        }>>>;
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
}, never, never>, Schema.$Record<Schema.String, Schema.Unknown>, never, never>>, never, never> | HttpApiEndpoint.HttpApiEndpoint<"list", "GET", "/api/v1/apps", never, Schema.toCodecStringTree<Schema.Struct<{
    limit: Schema.optional<Schema.decodeTo<Schema.Number, Schema.String, never, never>>;
    cursor: Schema.optional<Schema.refine<import("../../types/src/index.js").PageCursor, Schema.String>>;
    q: Schema.optional<Schema.String>;
    sort: Schema.optional<Schema.refine<readonly import("./list-resource.js").SortKey<"createdAt" | "name" | "status">[], Schema.decodeTo<Schema.$Array<Schema.String>, Schema.Union<readonly [Schema.String, Schema.$Array<Schema.String>]>, never, never>>>;
    expand: Schema.optional<Schema.refine<readonly never[], Schema.decodeTo<Schema.$Array<Schema.String>, Schema.Union<readonly [Schema.String, Schema.$Array<Schema.String>]>, never, never>>>;
    fields: Schema.optional<Schema.refine<readonly ("createdAt" | "id" | "name" | "redirectUris" | "registeredBy" | "scopes" | "status")[], Schema.decodeTo<Schema.$Array<Schema.String>, Schema.Union<readonly [Schema.String, Schema.$Array<Schema.String>]>, never, never>>>;
}>>, never, never, Schema.toCodecJson<Schema.Union<readonly [Schema.Struct<{
    readonly items: Schema.$Array<Schema.Struct<{
        readonly id: Schema.refine<ExternalId<"oauthClient">, Schema.NonEmptyString>;
    } & import("./list-resource.js").OptionalFields<{
        readonly name: Schema.String;
        readonly redirectUris: Schema.$Array<Schema.refine<import("../../types/src/index.js").Url, Schema.String>>;
        readonly scopes: Schema.$Record<Schema.String, Schema.$Array<Schema.String>>;
        readonly status: Schema.Literals<readonly ["pending", "approved", "suspended"]>;
        readonly registeredBy: Schema.Union<readonly [Schema.Struct<{
            readonly kind: Schema.Literal<"member">;
            readonly id: Schema.refine<ExternalId<"authUser">, Schema.NonEmptyString>;
        }>, Schema.Struct<{
            readonly kind: Schema.Literal<"staff">;
            readonly id: Schema.refine<ExternalId<"staff">, Schema.NonEmptyString>;
        }>, Schema.Struct<{
            readonly kind: Schema.Literal<"platform">;
        }>, Schema.Struct<{
            readonly kind: Schema.Literal<"dynamic">;
        }>]>;
        readonly createdAt: Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>;
    }> & import("./list-resource.js").RelationFields<{}>>>;
    readonly nextCursor: Schema.NullOr<Schema.refine<import("../../types/src/index.js").PageCursor, Schema.String>>;
    readonly fields: Schema.$Array<Schema.Literals<readonly ("createdAt" | "id" | "name" | "redirectUris" | "registeredBy" | "scopes" | "status")[]>>;
}>, Schema.Struct<{
    readonly items: Schema.$Array<Schema.Struct<{
        readonly id: Schema.refine<ExternalId<"oauthClient">, Schema.NonEmptyString>;
        readonly name: Schema.String;
        readonly redirectUris: Schema.$Array<Schema.refine<import("../../types/src/index.js").Url, Schema.String>>;
        readonly scopes: Schema.$Record<Schema.String, Schema.$Array<Schema.String>>;
        readonly status: Schema.Literals<readonly ["pending", "approved", "suspended"]>;
        readonly registeredBy: Schema.Union<readonly [Schema.Struct<{
            readonly kind: Schema.Literal<"member">;
            readonly id: Schema.refine<ExternalId<"authUser">, Schema.NonEmptyString>;
        }>, Schema.Struct<{
            readonly kind: Schema.Literal<"staff">;
            readonly id: Schema.refine<ExternalId<"staff">, Schema.NonEmptyString>;
        }>, Schema.Struct<{
            readonly kind: Schema.Literal<"platform">;
        }>, Schema.Struct<{
            readonly kind: Schema.Literal<"dynamic">;
        }>]>;
        readonly createdAt: Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>;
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
}, never, never>, Schema.$Record<Schema.String, Schema.Unknown>, never, never>>, never, never> | HttpApiEndpoint.HttpApiEndpoint<"register", "POST", "/api/v1/apps", never, never, Schema.toCodecJson<Schema.Struct<{
    readonly name: Schema.NonEmptyString;
    readonly redirectUris: Schema.NonEmptyArray<Schema.String>;
    readonly scopes: Schema.$Record<Schema.String, Schema.$Array<Schema.String>>;
}>>, never, Schema.toCodecJson<Schema.Struct<{
    readonly app: Schema.Struct<{
        readonly id: Schema.refine<ExternalId<"oauthClient">, Schema.NonEmptyString>;
        readonly name: Schema.String;
        readonly redirectUris: Schema.$Array<Schema.refine<import("../../types/src/index.js").Url, Schema.String>>;
        readonly scopes: Schema.$Record<Schema.String, Schema.$Array<Schema.String>>;
        readonly status: Schema.Literals<readonly ["pending", "approved", "suspended"]>;
        readonly registeredBy: Schema.Union<readonly [Schema.Struct<{
            readonly kind: Schema.Literal<"member">;
            readonly id: Schema.refine<ExternalId<"authUser">, Schema.NonEmptyString>;
        }>, Schema.Struct<{
            readonly kind: Schema.Literal<"staff">;
            readonly id: Schema.refine<ExternalId<"staff">, Schema.NonEmptyString>;
        }>, Schema.Struct<{
            readonly kind: Schema.Literal<"platform">;
        }>, Schema.Struct<{
            readonly kind: Schema.Literal<"dynamic">;
        }>]>;
        readonly createdAt: Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>;
    }>;
    readonly clientSecret: Schema.refine<import("../../types/src/index.js").Secret<"oauthClientSecret">, Schema.NonEmptyString>;
}>>, Schema.toCodecJson<Schema.decodeTo<Schema.Codec<import("./errors.js").Conflict, {
    readonly _tag: "Conflict";
    readonly reason: "audienceImportChanged" | "audiencePlatformOverlaps" | "builtInRoleImmutable" | "historyImportNotApplied" | "historyImportNotInReview" | "historyImportRunning" | "historyImportUnanswered" | "importFileMalformed" | "importRunOpen" | "lastOwner" | "noAudioToSegment" | "oauthClientRegistrationRefused" | "playNotMatched" | "retentionItemPurged" | "roleInUse" | "roleNameTaken" | "royaltyImportRunning" | "royaltyPeriodAlreadyFiled" | "royaltySurveyRunning" | "royaltyTransitionRefused" | "secretAlreadyIssued" | "sourceKeyExists" | "tokenAlreadyRotated" | "tokenExpired" | "trackNotMatched" | "viewSlugTaken";
}, never, never>, Schema.$Record<Schema.String, Schema.Unknown>, never, never> | Schema.decodeTo<Schema.Codec<import("./errors.js").Forbidden, {
    readonly _tag: "Forbidden";
}, never, never>, Schema.$Record<Schema.String, Schema.Unknown>, never, never> | Schema.decodeTo<Schema.Codec<import("./errors.js").NotFound, {
    readonly _tag: "NotFound";
}, never, never>, Schema.$Record<Schema.String, Schema.Unknown>, never, never> | Schema.decodeTo<Schema.Codec<import("./errors.js").PlanLimitReached, {
    readonly _tag: "PlanLimitReached";
    readonly key: "archiveBytes" | "archiveRetentionDays" | "auditHorizonDays" | "developerApi" | "libraryBytes" | "listenerHours" | "seats" | "stations" | "whiteLabelEmbed";
    readonly bound: number;
    readonly used: number;
    readonly unit: "bytes" | "count" | "days" | "hours" | "switch";
    readonly reason: string;
}, never, never>, Schema.$Record<Schema.String, Schema.Unknown>, never, never> | Schema.decodeTo<Schema.Codec<import("./errors.js").StationReadOnly, {
    readonly _tag: "StationReadOnly";
    readonly reason: string;
}, never, never>, Schema.$Record<Schema.String, Schema.Unknown>, never, never> | Schema.decodeTo<Schema.Codec<import("./errors.js").Unauthorized, {
    readonly _tag: "Unauthorized";
}, never, never>, Schema.$Record<Schema.String, Schema.Unknown>, never, never>>, never, never> | HttpApiEndpoint.HttpApiEndpoint<"revoke", "DELETE", "/api/v1/apps/installed/:consentId", Schema.toCodecStringTree<Schema.Struct<{
    consentId: Schema.refine<ExternalId<"oauthConsent">, Schema.NonEmptyString>;
}>>, never, never, never, Schema.toCodecJson<HttpApiSchema.NoContent>, Schema.toCodecJson<Schema.decodeTo<Schema.Codec<import("./errors.js").Forbidden, {
    readonly _tag: "Forbidden";
}, never, never>, Schema.$Record<Schema.String, Schema.Unknown>, never, never> | Schema.decodeTo<Schema.Codec<import("./errors.js").NotFound, {
    readonly _tag: "NotFound";
}, never, never>, Schema.$Record<Schema.String, Schema.Unknown>, never, never> | Schema.decodeTo<Schema.Codec<import("./errors.js").StationReadOnly, {
    readonly _tag: "StationReadOnly";
    readonly reason: string;
}, never, never>, Schema.$Record<Schema.String, Schema.Unknown>, never, never> | Schema.decodeTo<Schema.Codec<import("./errors.js").Unauthorized, {
    readonly _tag: "Unauthorized";
}, never, never>, Schema.$Record<Schema.String, Schema.Unknown>, never, never>>, never, never> | HttpApiEndpoint.HttpApiEndpoint<"suspend", "POST", "/api/v1/apps/:appId/suspend", Schema.toCodecStringTree<Schema.Struct<{
    appId: Schema.refine<ExternalId<"oauthClient">, Schema.NonEmptyString>;
}>>, never, never, never, Schema.toCodecJson<Schema.Struct<{
    readonly id: Schema.refine<ExternalId<"oauthClient">, Schema.NonEmptyString>;
    readonly name: Schema.String;
    readonly redirectUris: Schema.$Array<Schema.refine<import("../../types/src/index.js").Url, Schema.String>>;
    readonly scopes: Schema.$Record<Schema.String, Schema.$Array<Schema.String>>;
    readonly status: Schema.Literals<readonly ["pending", "approved", "suspended"]>;
    readonly registeredBy: Schema.Union<readonly [Schema.Struct<{
        readonly kind: Schema.Literal<"member">;
        readonly id: Schema.refine<ExternalId<"authUser">, Schema.NonEmptyString>;
    }>, Schema.Struct<{
        readonly kind: Schema.Literal<"staff">;
        readonly id: Schema.refine<ExternalId<"staff">, Schema.NonEmptyString>;
    }>, Schema.Struct<{
        readonly kind: Schema.Literal<"platform">;
    }>, Schema.Struct<{
        readonly kind: Schema.Literal<"dynamic">;
    }>]>;
    readonly createdAt: Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>;
}>>, Schema.toCodecJson<Schema.decodeTo<Schema.Codec<import("./errors.js").Forbidden, {
    readonly _tag: "Forbidden";
}, never, never>, Schema.$Record<Schema.String, Schema.Unknown>, never, never> | Schema.decodeTo<Schema.Codec<import("./errors.js").NotFound, {
    readonly _tag: "NotFound";
}, never, never>, Schema.$Record<Schema.String, Schema.Unknown>, never, never> | Schema.decodeTo<Schema.Codec<import("./errors.js").StationReadOnly, {
    readonly _tag: "StationReadOnly";
    readonly reason: string;
}, never, never>, Schema.$Record<Schema.String, Schema.Unknown>, never, never> | Schema.decodeTo<Schema.Codec<import("./errors.js").Unauthorized, {
    readonly _tag: "Unauthorized";
}, never, never>, Schema.$Record<Schema.String, Schema.Unknown>, never, never>>, never, never>, false> | HttpApiGroup.HttpApiGroup<"audience", HttpApiEndpoint.HttpApiEndpoint<"apply", "POST", "/api/v1/audience-imports/:audienceImportId/apply", Schema.toCodecStringTree<Schema.Struct<{
    audienceImportId: Schema.refine<Uuid<import("../../db/src/index.js").AudienceImport>, Schema.String>;
}>>, never, never, never, Schema.toCodecJson<Schema.Struct<{
    readonly createdAt: Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>;
    readonly updatedAt: Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>;
    readonly deletedAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>>>;
    readonly id: Schema.refine<Uuid<import("../../db/src/index.js").AudienceImport>, Schema.String>;
    readonly stationId: Schema.refine<Uuid<import("../../db/src/index.js").Station>, Schema.String>;
    readonly filename: Schema.NonEmptyString;
    readonly bodyKey: Schema.refine<import("../../types/src/index.js").ObjectKey, Schema.NonEmptyString>;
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
        readonly timeZone: Schema.NullOr<Schema.refine<import("../../db/src/index.js").TimeZone, Schema.String>>;
        readonly dateOrder: Schema.optionalKey<Schema.Literals<readonly ["monthFirst", "dayFirst"]>>;
    }>;
    readonly decisions: Schema.$Array<Schema.Struct<{
        readonly group: Schema.NullOr<Schema.String>;
        readonly include: Schema.Boolean;
    }>>;
    readonly missingMeans: Schema.optionalKey<Schema.NullishOr<Schema.Literals<readonly ["nobody", "unknown"]>>>;
    readonly coversFrom: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>>>;
    readonly coversTo: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>>>;
    readonly appliedAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>>>;
    readonly countedAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>>>;
    readonly countFailedAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>>>;
    readonly countedKey: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").ObjectKey, Schema.NonEmptyString>>>;
    readonly undoneAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>>>;
}>>, Schema.toCodecJson<Schema.decodeTo<Schema.Codec<import("./errors.js").Conflict, {
    readonly _tag: "Conflict";
    readonly reason: "audienceImportChanged" | "audiencePlatformOverlaps" | "builtInRoleImmutable" | "historyImportNotApplied" | "historyImportNotInReview" | "historyImportRunning" | "historyImportUnanswered" | "importFileMalformed" | "importRunOpen" | "lastOwner" | "noAudioToSegment" | "oauthClientRegistrationRefused" | "playNotMatched" | "retentionItemPurged" | "roleInUse" | "roleNameTaken" | "royaltyImportRunning" | "royaltyPeriodAlreadyFiled" | "royaltySurveyRunning" | "royaltyTransitionRefused" | "secretAlreadyIssued" | "sourceKeyExists" | "tokenAlreadyRotated" | "tokenExpired" | "trackNotMatched" | "viewSlugTaken";
}, never, never>, Schema.$Record<Schema.String, Schema.Unknown>, never, never> | Schema.decodeTo<Schema.Codec<import("./errors.js").Forbidden, {
    readonly _tag: "Forbidden";
}, never, never>, Schema.$Record<Schema.String, Schema.Unknown>, never, never> | Schema.decodeTo<Schema.Codec<import("./errors.js").NotFound, {
    readonly _tag: "NotFound";
}, never, never>, Schema.$Record<Schema.String, Schema.Unknown>, never, never> | Schema.decodeTo<Schema.Codec<import("./errors.js").StationReadOnly, {
    readonly _tag: "StationReadOnly";
    readonly reason: string;
}, never, never>, Schema.$Record<Schema.String, Schema.Unknown>, never, never> | Schema.decodeTo<Schema.Codec<import("./errors.js").Unauthorized, {
    readonly _tag: "Unauthorized";
}, never, never>, Schema.$Record<Schema.String, Schema.Unknown>, never, never>>, never, never> | HttpApiEndpoint.HttpApiEndpoint<"discard", "DELETE", "/api/v1/audience-imports/:audienceImportId", Schema.toCodecStringTree<Schema.Struct<{
    audienceImportId: Schema.refine<Uuid<import("../../db/src/index.js").AudienceImport>, Schema.String>;
}>>, never, never, never, Schema.toCodecJson<Schema.Struct<{
    readonly createdAt: Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>;
    readonly updatedAt: Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>;
    readonly deletedAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>>>;
    readonly id: Schema.refine<Uuid<import("../../db/src/index.js").AudienceImport>, Schema.String>;
    readonly stationId: Schema.refine<Uuid<import("../../db/src/index.js").Station>, Schema.String>;
    readonly filename: Schema.NonEmptyString;
    readonly bodyKey: Schema.refine<import("../../types/src/index.js").ObjectKey, Schema.NonEmptyString>;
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
        readonly timeZone: Schema.NullOr<Schema.refine<import("../../db/src/index.js").TimeZone, Schema.String>>;
        readonly dateOrder: Schema.optionalKey<Schema.Literals<readonly ["monthFirst", "dayFirst"]>>;
    }>;
    readonly decisions: Schema.$Array<Schema.Struct<{
        readonly group: Schema.NullOr<Schema.String>;
        readonly include: Schema.Boolean;
    }>>;
    readonly missingMeans: Schema.optionalKey<Schema.NullishOr<Schema.Literals<readonly ["nobody", "unknown"]>>>;
    readonly coversFrom: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>>>;
    readonly coversTo: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>>>;
    readonly appliedAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>>>;
    readonly countedAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>>>;
    readonly countFailedAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>>>;
    readonly countedKey: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").ObjectKey, Schema.NonEmptyString>>>;
    readonly undoneAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>>>;
}>>, Schema.toCodecJson<Schema.decodeTo<Schema.Codec<import("./errors.js").Conflict, {
    readonly _tag: "Conflict";
    readonly reason: "audienceImportChanged" | "audiencePlatformOverlaps" | "builtInRoleImmutable" | "historyImportNotApplied" | "historyImportNotInReview" | "historyImportRunning" | "historyImportUnanswered" | "importFileMalformed" | "importRunOpen" | "lastOwner" | "noAudioToSegment" | "oauthClientRegistrationRefused" | "playNotMatched" | "retentionItemPurged" | "roleInUse" | "roleNameTaken" | "royaltyImportRunning" | "royaltyPeriodAlreadyFiled" | "royaltySurveyRunning" | "royaltyTransitionRefused" | "secretAlreadyIssued" | "sourceKeyExists" | "tokenAlreadyRotated" | "tokenExpired" | "trackNotMatched" | "viewSlugTaken";
}, never, never>, Schema.$Record<Schema.String, Schema.Unknown>, never, never> | Schema.decodeTo<Schema.Codec<import("./errors.js").Forbidden, {
    readonly _tag: "Forbidden";
}, never, never>, Schema.$Record<Schema.String, Schema.Unknown>, never, never> | Schema.decodeTo<Schema.Codec<import("./errors.js").NotFound, {
    readonly _tag: "NotFound";
}, never, never>, Schema.$Record<Schema.String, Schema.Unknown>, never, never> | Schema.decodeTo<Schema.Codec<import("./errors.js").StationReadOnly, {
    readonly _tag: "StationReadOnly";
    readonly reason: string;
}, never, never>, Schema.$Record<Schema.String, Schema.Unknown>, never, never> | Schema.decodeTo<Schema.Codec<import("./errors.js").Unauthorized, {
    readonly _tag: "Unauthorized";
}, never, never>, Schema.$Record<Schema.String, Schema.Unknown>, never, never>>, never, never> | HttpApiEndpoint.HttpApiEndpoint<"list", "GET", "/api/v1/audience-imports", never, Schema.toCodecStringTree<Schema.Struct<{
    limit: Schema.optional<Schema.decodeTo<Schema.Number, Schema.String, never, never>>;
    cursor: Schema.optional<Schema.refine<import("../../types/src/index.js").PageCursor, Schema.String>>;
    q: Schema.optional<Schema.String>;
    sort: Schema.optional<Schema.refine<readonly import("./list-resource.js").SortKey<"createdAt" | "updatedAt">[], Schema.decodeTo<Schema.$Array<Schema.String>, Schema.Union<readonly [Schema.String, Schema.$Array<Schema.String>]>, never, never>>>;
    expand: Schema.optional<Schema.refine<readonly never[], Schema.decodeTo<Schema.$Array<Schema.String>, Schema.Union<readonly [Schema.String, Schema.$Array<Schema.String>]>, never, never>>>;
    fields: Schema.optional<Schema.refine<readonly ("appliedAt" | "bodyKey" | "countFailedAt" | "countedAt" | "countedKey" | "coversFrom" | "coversTo" | "createdAt" | "decisions" | "deletedAt" | "filename" | "id" | "mapping" | "missingMeans" | "platform" | "stationId" | "status" | "undoneAt" | "updatedAt")[], Schema.decodeTo<Schema.$Array<Schema.String>, Schema.Union<readonly [Schema.String, Schema.$Array<Schema.String>]>, never, never>>>;
    since: Schema.optionalKey<Schema.compose<Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>, Schema.String>>;
}>>, never, never, Schema.toCodecJson<Schema.Union<readonly [Schema.Struct<{
    readonly items: Schema.$Array<Schema.Struct<{
        readonly id: Schema.refine<Uuid<import("../../db/src/index.js").AudienceImport>, Schema.String>;
    } & import("./list-resource.js").OptionalFields<{
        readonly createdAt: Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>;
        readonly updatedAt: Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>;
        readonly deletedAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>>>;
        readonly stationId: Schema.refine<Uuid<import("../../db/src/index.js").Station>, Schema.String>;
        readonly filename: Schema.NonEmptyString;
        readonly bodyKey: Schema.refine<import("../../types/src/index.js").ObjectKey, Schema.NonEmptyString>;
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
            readonly timeZone: Schema.NullOr<Schema.refine<import("../../db/src/index.js").TimeZone, Schema.String>>;
            readonly dateOrder: Schema.optionalKey<Schema.Literals<readonly ["monthFirst", "dayFirst"]>>;
        }>;
        readonly decisions: Schema.$Array<Schema.Struct<{
            readonly group: Schema.NullOr<Schema.String>;
            readonly include: Schema.Boolean;
        }>>;
        readonly missingMeans: Schema.optionalKey<Schema.NullishOr<Schema.Literals<readonly ["nobody", "unknown"]>>>;
        readonly coversFrom: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>>>;
        readonly coversTo: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>>>;
        readonly appliedAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>>>;
        readonly countedAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>>>;
        readonly countFailedAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>>>;
        readonly countedKey: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").ObjectKey, Schema.NonEmptyString>>>;
        readonly undoneAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>>>;
    }> & import("./list-resource.js").RelationFields<{}>>>;
    readonly nextCursor: Schema.NullOr<Schema.refine<import("../../types/src/index.js").PageCursor, Schema.String>>;
    readonly fields: Schema.$Array<Schema.Literals<readonly ("appliedAt" | "bodyKey" | "countFailedAt" | "countedAt" | "countedKey" | "coversFrom" | "coversTo" | "createdAt" | "decisions" | "deletedAt" | "filename" | "id" | "mapping" | "missingMeans" | "platform" | "stationId" | "status" | "undoneAt" | "updatedAt")[]>>;
}>, Schema.Struct<{
    readonly items: Schema.$Array<Schema.Struct<{
        readonly createdAt: Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>;
        readonly updatedAt: Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>;
        readonly deletedAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>>>;
        readonly id: Schema.refine<Uuid<import("../../db/src/index.js").AudienceImport>, Schema.String>;
        readonly stationId: Schema.refine<Uuid<import("../../db/src/index.js").Station>, Schema.String>;
        readonly filename: Schema.NonEmptyString;
        readonly bodyKey: Schema.refine<import("../../types/src/index.js").ObjectKey, Schema.NonEmptyString>;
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
            readonly timeZone: Schema.NullOr<Schema.refine<import("../../db/src/index.js").TimeZone, Schema.String>>;
            readonly dateOrder: Schema.optionalKey<Schema.Literals<readonly ["monthFirst", "dayFirst"]>>;
        }>;
        readonly decisions: Schema.$Array<Schema.Struct<{
            readonly group: Schema.NullOr<Schema.String>;
            readonly include: Schema.Boolean;
        }>>;
        readonly missingMeans: Schema.optionalKey<Schema.NullishOr<Schema.Literals<readonly ["nobody", "unknown"]>>>;
        readonly coversFrom: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>>>;
        readonly coversTo: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>>>;
        readonly appliedAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>>>;
        readonly countedAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>>>;
        readonly countFailedAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>>>;
        readonly countedKey: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").ObjectKey, Schema.NonEmptyString>>>;
        readonly undoneAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>>>;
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
}, never, never>, Schema.$Record<Schema.String, Schema.Unknown>, never, never>>, never, never> | HttpApiEndpoint.HttpApiEndpoint<"review", "GET", "/api/v1/audience-imports/:audienceImportId", Schema.toCodecStringTree<Schema.Struct<{
    audienceImportId: Schema.refine<Uuid<import("../../db/src/index.js").AudienceImport>, Schema.String>;
}>>, never, never, never, Schema.toCodecJson<Schema.Struct<{
    readonly audienceImport: Schema.Struct<{
        readonly createdAt: Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>;
        readonly updatedAt: Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>;
        readonly deletedAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>>>;
        readonly id: Schema.refine<Uuid<import("../../db/src/index.js").AudienceImport>, Schema.String>;
        readonly stationId: Schema.refine<Uuid<import("../../db/src/index.js").Station>, Schema.String>;
        readonly filename: Schema.NonEmptyString;
        readonly bodyKey: Schema.refine<import("../../types/src/index.js").ObjectKey, Schema.NonEmptyString>;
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
            readonly timeZone: Schema.NullOr<Schema.refine<import("../../db/src/index.js").TimeZone, Schema.String>>;
            readonly dateOrder: Schema.optionalKey<Schema.Literals<readonly ["monthFirst", "dayFirst"]>>;
        }>;
        readonly decisions: Schema.$Array<Schema.Struct<{
            readonly group: Schema.NullOr<Schema.String>;
            readonly include: Schema.Boolean;
        }>>;
        readonly missingMeans: Schema.optionalKey<Schema.NullishOr<Schema.Literals<readonly ["nobody", "unknown"]>>>;
        readonly coversFrom: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>>>;
        readonly coversTo: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>>>;
        readonly appliedAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>>>;
        readonly countedAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>>>;
        readonly countFailedAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>>>;
        readonly countedKey: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").ObjectKey, Schema.NonEmptyString>>>;
        readonly undoneAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>>>;
    }>;
    readonly header: Schema.$Array<Schema.String>;
    readonly questions: Schema.$Array<Schema.Union<readonly [Schema.Struct<{
        readonly kind: Schema.Literal<"column">;
        readonly role: Schema.Literals<readonly ["at", "listeners"]>;
    }>, Schema.Struct<{
        readonly kind: Schema.Literal<"dateOrder">;
        readonly sample: Schema.String;
        readonly suggested: Schema.Literals<readonly ["monthFirst", "dayFirst"]>;
    }>, Schema.Struct<{
        readonly kind: Schema.Literal<"timeZone">;
        readonly sample: Schema.String;
    }>, Schema.Struct<{
        readonly kind: Schema.Literal<"platform">;
    }>, Schema.Struct<{
        readonly kind: Schema.Literal<"alwaysOn">;
        readonly group: Schema.NullOr<Schema.String>;
    }>, Schema.Struct<{
        readonly kind: Schema.Literal<"missingRows">;
    }>]>>;
    readonly ready: Schema.Boolean;
    readonly from: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>>>;
    readonly to: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>>>;
    readonly bucketSeconds: Schema.Number;
    readonly buckets: Schema.Int;
    readonly missingBuckets: Schema.Int;
    readonly unreadable: Schema.Int;
    readonly repeated: Schema.Int;
    readonly alwaysOn: Schema.$Array<Schema.Struct<{
        readonly group: Schema.NullOr<Schema.String>;
        readonly connections: Schema.Int;
        readonly present: Schema.Int;
        readonly buckets: Schema.Int;
        readonly listenerHours: Schema.Number;
        readonly include: Schema.NullOr<Schema.Boolean>;
    }>>;
    readonly listenerHours: Schema.Number;
    readonly countedListenerHours: Schema.Number;
    readonly addsTo: Schema.$Array<Schema.String>;
    readonly plays: Schema.Int;
}>>, Schema.toCodecJson<Schema.decodeTo<Schema.Codec<import("./errors.js").Forbidden, {
    readonly _tag: "Forbidden";
}, never, never>, Schema.$Record<Schema.String, Schema.Unknown>, never, never> | Schema.decodeTo<Schema.Codec<import("./errors.js").NotFound, {
    readonly _tag: "NotFound";
}, never, never>, Schema.$Record<Schema.String, Schema.Unknown>, never, never> | Schema.decodeTo<Schema.Codec<import("./errors.js").Unauthorized, {
    readonly _tag: "Unauthorized";
}, never, never>, Schema.$Record<Schema.String, Schema.Unknown>, never, never>>, never, never> | HttpApiEndpoint.HttpApiEndpoint<"undo", "POST", "/api/v1/audience-imports/:audienceImportId/undo", Schema.toCodecStringTree<Schema.Struct<{
    audienceImportId: Schema.refine<Uuid<import("../../db/src/index.js").AudienceImport>, Schema.String>;
}>>, never, never, never, Schema.toCodecJson<Schema.Struct<{
    readonly createdAt: Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>;
    readonly updatedAt: Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>;
    readonly deletedAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>>>;
    readonly id: Schema.refine<Uuid<import("../../db/src/index.js").AudienceImport>, Schema.String>;
    readonly stationId: Schema.refine<Uuid<import("../../db/src/index.js").Station>, Schema.String>;
    readonly filename: Schema.NonEmptyString;
    readonly bodyKey: Schema.refine<import("../../types/src/index.js").ObjectKey, Schema.NonEmptyString>;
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
        readonly timeZone: Schema.NullOr<Schema.refine<import("../../db/src/index.js").TimeZone, Schema.String>>;
        readonly dateOrder: Schema.optionalKey<Schema.Literals<readonly ["monthFirst", "dayFirst"]>>;
    }>;
    readonly decisions: Schema.$Array<Schema.Struct<{
        readonly group: Schema.NullOr<Schema.String>;
        readonly include: Schema.Boolean;
    }>>;
    readonly missingMeans: Schema.optionalKey<Schema.NullishOr<Schema.Literals<readonly ["nobody", "unknown"]>>>;
    readonly coversFrom: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>>>;
    readonly coversTo: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>>>;
    readonly appliedAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>>>;
    readonly countedAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>>>;
    readonly countFailedAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>>>;
    readonly countedKey: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").ObjectKey, Schema.NonEmptyString>>>;
    readonly undoneAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>>>;
}>>, Schema.toCodecJson<Schema.decodeTo<Schema.Codec<import("./errors.js").Conflict, {
    readonly _tag: "Conflict";
    readonly reason: "audienceImportChanged" | "audiencePlatformOverlaps" | "builtInRoleImmutable" | "historyImportNotApplied" | "historyImportNotInReview" | "historyImportRunning" | "historyImportUnanswered" | "importFileMalformed" | "importRunOpen" | "lastOwner" | "noAudioToSegment" | "oauthClientRegistrationRefused" | "playNotMatched" | "retentionItemPurged" | "roleInUse" | "roleNameTaken" | "royaltyImportRunning" | "royaltyPeriodAlreadyFiled" | "royaltySurveyRunning" | "royaltyTransitionRefused" | "secretAlreadyIssued" | "sourceKeyExists" | "tokenAlreadyRotated" | "tokenExpired" | "trackNotMatched" | "viewSlugTaken";
}, never, never>, Schema.$Record<Schema.String, Schema.Unknown>, never, never> | Schema.decodeTo<Schema.Codec<import("./errors.js").Forbidden, {
    readonly _tag: "Forbidden";
}, never, never>, Schema.$Record<Schema.String, Schema.Unknown>, never, never> | Schema.decodeTo<Schema.Codec<import("./errors.js").NotFound, {
    readonly _tag: "NotFound";
}, never, never>, Schema.$Record<Schema.String, Schema.Unknown>, never, never> | Schema.decodeTo<Schema.Codec<import("./errors.js").StationReadOnly, {
    readonly _tag: "StationReadOnly";
    readonly reason: string;
}, never, never>, Schema.$Record<Schema.String, Schema.Unknown>, never, never> | Schema.decodeTo<Schema.Codec<import("./errors.js").Unauthorized, {
    readonly _tag: "Unauthorized";
}, never, never>, Schema.$Record<Schema.String, Schema.Unknown>, never, never>>, never, never> | HttpApiEndpoint.HttpApiEndpoint<"update", "PUT", "/api/v1/audience-imports/:audienceImportId", Schema.toCodecStringTree<Schema.Struct<{
    audienceImportId: Schema.refine<Uuid<import("../../db/src/index.js").AudienceImport>, Schema.String>;
}>>, never, Schema.toCodecJson<Schema.Struct<{
    readonly platform: Schema.String;
    readonly mapping: Schema.Struct<{
        readonly columns: Schema.Struct<{
            readonly at: Schema.optionalKey<Schema.Int>;
            readonly average: Schema.optionalKey<Schema.Int>;
            readonly peak: Schema.optionalKey<Schema.Int>;
            readonly seconds: Schema.optionalKey<Schema.Int>;
            readonly group: Schema.optionalKey<Schema.Int>;
        }>;
        readonly timeZone: Schema.NullOr<Schema.refine<import("../../db/src/index.js").TimeZone, Schema.String>>;
        readonly dateOrder: Schema.optionalKey<Schema.Literals<readonly ["monthFirst", "dayFirst"]>>;
    }>;
    readonly decisions: Schema.$Array<Schema.Struct<{
        readonly group: Schema.NullOr<Schema.String>;
        readonly include: Schema.Boolean;
    }>>;
    readonly missingMeans: Schema.NullOr<Schema.Literals<readonly ["nobody", "unknown"]>>;
}>>, never, Schema.toCodecJson<Schema.Struct<{
    readonly audienceImport: Schema.Struct<{
        readonly createdAt: Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>;
        readonly updatedAt: Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>;
        readonly deletedAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>>>;
        readonly id: Schema.refine<Uuid<import("../../db/src/index.js").AudienceImport>, Schema.String>;
        readonly stationId: Schema.refine<Uuid<import("../../db/src/index.js").Station>, Schema.String>;
        readonly filename: Schema.NonEmptyString;
        readonly bodyKey: Schema.refine<import("../../types/src/index.js").ObjectKey, Schema.NonEmptyString>;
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
            readonly timeZone: Schema.NullOr<Schema.refine<import("../../db/src/index.js").TimeZone, Schema.String>>;
            readonly dateOrder: Schema.optionalKey<Schema.Literals<readonly ["monthFirst", "dayFirst"]>>;
        }>;
        readonly decisions: Schema.$Array<Schema.Struct<{
            readonly group: Schema.NullOr<Schema.String>;
            readonly include: Schema.Boolean;
        }>>;
        readonly missingMeans: Schema.optionalKey<Schema.NullishOr<Schema.Literals<readonly ["nobody", "unknown"]>>>;
        readonly coversFrom: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>>>;
        readonly coversTo: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>>>;
        readonly appliedAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>>>;
        readonly countedAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>>>;
        readonly countFailedAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>>>;
        readonly countedKey: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").ObjectKey, Schema.NonEmptyString>>>;
        readonly undoneAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>>>;
    }>;
    readonly header: Schema.$Array<Schema.String>;
    readonly questions: Schema.$Array<Schema.Union<readonly [Schema.Struct<{
        readonly kind: Schema.Literal<"column">;
        readonly role: Schema.Literals<readonly ["at", "listeners"]>;
    }>, Schema.Struct<{
        readonly kind: Schema.Literal<"dateOrder">;
        readonly sample: Schema.String;
        readonly suggested: Schema.Literals<readonly ["monthFirst", "dayFirst"]>;
    }>, Schema.Struct<{
        readonly kind: Schema.Literal<"timeZone">;
        readonly sample: Schema.String;
    }>, Schema.Struct<{
        readonly kind: Schema.Literal<"platform">;
    }>, Schema.Struct<{
        readonly kind: Schema.Literal<"alwaysOn">;
        readonly group: Schema.NullOr<Schema.String>;
    }>, Schema.Struct<{
        readonly kind: Schema.Literal<"missingRows">;
    }>]>>;
    readonly ready: Schema.Boolean;
    readonly from: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>>>;
    readonly to: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>>>;
    readonly bucketSeconds: Schema.Number;
    readonly buckets: Schema.Int;
    readonly missingBuckets: Schema.Int;
    readonly unreadable: Schema.Int;
    readonly repeated: Schema.Int;
    readonly alwaysOn: Schema.$Array<Schema.Struct<{
        readonly group: Schema.NullOr<Schema.String>;
        readonly connections: Schema.Int;
        readonly present: Schema.Int;
        readonly buckets: Schema.Int;
        readonly listenerHours: Schema.Number;
        readonly include: Schema.NullOr<Schema.Boolean>;
    }>>;
    readonly listenerHours: Schema.Number;
    readonly countedListenerHours: Schema.Number;
    readonly addsTo: Schema.$Array<Schema.String>;
    readonly plays: Schema.Int;
}>>, Schema.toCodecJson<Schema.decodeTo<Schema.Codec<import("./errors.js").Conflict, {
    readonly _tag: "Conflict";
    readonly reason: "audienceImportChanged" | "audiencePlatformOverlaps" | "builtInRoleImmutable" | "historyImportNotApplied" | "historyImportNotInReview" | "historyImportRunning" | "historyImportUnanswered" | "importFileMalformed" | "importRunOpen" | "lastOwner" | "noAudioToSegment" | "oauthClientRegistrationRefused" | "playNotMatched" | "retentionItemPurged" | "roleInUse" | "roleNameTaken" | "royaltyImportRunning" | "royaltyPeriodAlreadyFiled" | "royaltySurveyRunning" | "royaltyTransitionRefused" | "secretAlreadyIssued" | "sourceKeyExists" | "tokenAlreadyRotated" | "tokenExpired" | "trackNotMatched" | "viewSlugTaken";
}, never, never>, Schema.$Record<Schema.String, Schema.Unknown>, never, never> | Schema.decodeTo<Schema.Codec<import("./errors.js").Forbidden, {
    readonly _tag: "Forbidden";
}, never, never>, Schema.$Record<Schema.String, Schema.Unknown>, never, never> | Schema.decodeTo<Schema.Codec<import("./errors.js").NotFound, {
    readonly _tag: "NotFound";
}, never, never>, Schema.$Record<Schema.String, Schema.Unknown>, never, never> | Schema.decodeTo<Schema.Codec<import("./errors.js").StationReadOnly, {
    readonly _tag: "StationReadOnly";
    readonly reason: string;
}, never, never>, Schema.$Record<Schema.String, Schema.Unknown>, never, never> | Schema.decodeTo<Schema.Codec<import("./errors.js").Unauthorized, {
    readonly _tag: "Unauthorized";
}, never, never>, Schema.$Record<Schema.String, Schema.Unknown>, never, never>>, never, never> | HttpApiEndpoint.HttpApiEndpoint<"upload", "POST", "/api/v1/audience-imports", never, never, Schema.toCodecJson<Schema.Struct<{
    readonly filename: Schema.NonEmptyString;
    readonly body: Schema.String;
}>>, never, Schema.toCodecJson<Schema.Struct<{
    readonly audienceImport: Schema.Struct<{
        readonly createdAt: Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>;
        readonly updatedAt: Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>;
        readonly deletedAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>>>;
        readonly id: Schema.refine<Uuid<import("../../db/src/index.js").AudienceImport>, Schema.String>;
        readonly stationId: Schema.refine<Uuid<import("../../db/src/index.js").Station>, Schema.String>;
        readonly filename: Schema.NonEmptyString;
        readonly bodyKey: Schema.refine<import("../../types/src/index.js").ObjectKey, Schema.NonEmptyString>;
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
            readonly timeZone: Schema.NullOr<Schema.refine<import("../../db/src/index.js").TimeZone, Schema.String>>;
            readonly dateOrder: Schema.optionalKey<Schema.Literals<readonly ["monthFirst", "dayFirst"]>>;
        }>;
        readonly decisions: Schema.$Array<Schema.Struct<{
            readonly group: Schema.NullOr<Schema.String>;
            readonly include: Schema.Boolean;
        }>>;
        readonly missingMeans: Schema.optionalKey<Schema.NullishOr<Schema.Literals<readonly ["nobody", "unknown"]>>>;
        readonly coversFrom: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>>>;
        readonly coversTo: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>>>;
        readonly appliedAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>>>;
        readonly countedAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>>>;
        readonly countFailedAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>>>;
        readonly countedKey: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").ObjectKey, Schema.NonEmptyString>>>;
        readonly undoneAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>>>;
    }>;
    readonly header: Schema.$Array<Schema.String>;
    readonly questions: Schema.$Array<Schema.Union<readonly [Schema.Struct<{
        readonly kind: Schema.Literal<"column">;
        readonly role: Schema.Literals<readonly ["at", "listeners"]>;
    }>, Schema.Struct<{
        readonly kind: Schema.Literal<"dateOrder">;
        readonly sample: Schema.String;
        readonly suggested: Schema.Literals<readonly ["monthFirst", "dayFirst"]>;
    }>, Schema.Struct<{
        readonly kind: Schema.Literal<"timeZone">;
        readonly sample: Schema.String;
    }>, Schema.Struct<{
        readonly kind: Schema.Literal<"platform">;
    }>, Schema.Struct<{
        readonly kind: Schema.Literal<"alwaysOn">;
        readonly group: Schema.NullOr<Schema.String>;
    }>, Schema.Struct<{
        readonly kind: Schema.Literal<"missingRows">;
    }>]>>;
    readonly ready: Schema.Boolean;
    readonly from: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>>>;
    readonly to: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>>>;
    readonly bucketSeconds: Schema.Number;
    readonly buckets: Schema.Int;
    readonly missingBuckets: Schema.Int;
    readonly unreadable: Schema.Int;
    readonly repeated: Schema.Int;
    readonly alwaysOn: Schema.$Array<Schema.Struct<{
        readonly group: Schema.NullOr<Schema.String>;
        readonly connections: Schema.Int;
        readonly present: Schema.Int;
        readonly buckets: Schema.Int;
        readonly listenerHours: Schema.Number;
        readonly include: Schema.NullOr<Schema.Boolean>;
    }>>;
    readonly listenerHours: Schema.Number;
    readonly countedListenerHours: Schema.Number;
    readonly addsTo: Schema.$Array<Schema.String>;
    readonly plays: Schema.Int;
}>>, Schema.toCodecJson<Schema.decodeTo<Schema.Codec<import("./errors.js").BadRequest, {
    readonly _tag: "BadRequest";
    readonly reason: "boundUnreadable" | "creditHeldByTrack" | "cursorDisagreesWithQuery" | "cursorMalformed" | "historyFileEmpty" | "notFilterable" | "notSortable" | "periodIncomplete" | "periodInverted" | "periodTooLong" | "preferenceMalformed" | "royaltyEmailNotAllowed" | "royaltyTransportNotOffered" | "royaltyTransportNotTestable" | "spanTooLong" | "unknownView" | "viewKindImmutable";
}, never, never>, Schema.$Record<Schema.String, Schema.Unknown>, never, never> | Schema.decodeTo<Schema.Codec<import("./errors.js").Forbidden, {
    readonly _tag: "Forbidden";
}, never, never>, Schema.$Record<Schema.String, Schema.Unknown>, never, never> | Schema.decodeTo<Schema.Codec<import("./errors.js").NotFound, {
    readonly _tag: "NotFound";
}, never, never>, Schema.$Record<Schema.String, Schema.Unknown>, never, never> | Schema.decodeTo<Schema.Codec<import("./errors.js").StationReadOnly, {
    readonly _tag: "StationReadOnly";
    readonly reason: string;
}, never, never>, Schema.$Record<Schema.String, Schema.Unknown>, never, never> | Schema.decodeTo<Schema.Codec<import("./errors.js").Unauthorized, {
    readonly _tag: "Unauthorized";
}, never, never>, Schema.$Record<Schema.String, Schema.Unknown>, never, never>>, never, never>, false> | HttpApiGroup.HttpApiGroup<"audit", HttpApiEndpoint.HttpApiEndpoint<"list", "GET", "/api/v1/audit", never, Schema.toCodecStringTree<Schema.Struct<{
    limit: Schema.optional<Schema.decodeTo<Schema.Number, Schema.String, never, never>>;
    cursor: Schema.optional<Schema.refine<import("../../types/src/index.js").PageCursor, Schema.String>>;
    q: Schema.optional<Schema.String>;
    sort: Schema.optional<Schema.refine<readonly import("./list-resource.js").SortKey<"at" | "kind">[], Schema.decodeTo<Schema.$Array<Schema.String>, Schema.Union<readonly [Schema.String, Schema.$Array<Schema.String>]>, never, never>>>;
    expand: Schema.optional<Schema.refine<readonly never[], Schema.decodeTo<Schema.$Array<Schema.String>, Schema.Union<readonly [Schema.String, Schema.$Array<Schema.String>]>, never, never>>>;
    fields: Schema.optional<Schema.refine<readonly ("actorId" | "actorKind" | "actorLabel" | "at" | "detail" | "id" | "kind" | "requestId" | "stationId" | "subjectId" | "subjectType")[], Schema.decodeTo<Schema.$Array<Schema.String>, Schema.Union<readonly [Schema.String, Schema.$Array<Schema.String>]>, never, never>>>;
    since: Schema.optional<Schema.compose<Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>, Schema.String>>;
    filter: Schema.optional<Schema.fromJsonString<Schema.Struct<{
        readonly actorId: Schema.optional<Schema.Union<readonly [Schema.String, Schema.Struct<{
            readonly eq: Schema.optional<Schema.String>;
            readonly ne: Schema.optional<Schema.String>;
            readonly gte: Schema.optional<Schema.String>;
            readonly lte: Schema.optional<Schema.String>;
            readonly in: Schema.optional<Schema.$Array<Schema.String>>;
        }>]>>;
        readonly kind: Schema.optional<Schema.Union<readonly [Schema.String, Schema.Struct<{
            readonly eq: Schema.optional<Schema.String>;
            readonly ne: Schema.optional<Schema.String>;
            readonly gte: Schema.optional<Schema.String>;
            readonly lte: Schema.optional<Schema.String>;
            readonly in: Schema.optional<Schema.$Array<Schema.String>>;
        }>]>>;
        readonly subjectType: Schema.optional<Schema.Union<readonly [Schema.String, Schema.Struct<{
            readonly eq: Schema.optional<Schema.String>;
            readonly ne: Schema.optional<Schema.String>;
            readonly gte: Schema.optional<Schema.String>;
            readonly lte: Schema.optional<Schema.String>;
            readonly in: Schema.optional<Schema.$Array<Schema.String>>;
        }>]>>;
        readonly subjectId: Schema.optional<Schema.Union<readonly [Schema.String, Schema.Struct<{
            readonly eq: Schema.optional<Schema.String>;
            readonly ne: Schema.optional<Schema.String>;
            readonly gte: Schema.optional<Schema.String>;
            readonly lte: Schema.optional<Schema.String>;
            readonly in: Schema.optional<Schema.$Array<Schema.String>>;
        }>]>>;
        readonly at: Schema.optional<Schema.Union<readonly [Schema.String, Schema.Struct<{
            readonly eq: Schema.optional<Schema.String>;
            readonly ne: Schema.optional<Schema.String>;
            readonly gte: Schema.optional<Schema.String>;
            readonly lte: Schema.optional<Schema.String>;
            readonly in: Schema.optional<Schema.$Array<Schema.String>>;
        }>]>>;
    }>>>;
}>>, never, never, Schema.toCodecJson<Schema.Union<readonly [Schema.Struct<{
    readonly items: Schema.$Array<Schema.Struct<{
        readonly id: Schema.refine<Uuid<import("../../db/src/index.js").AuditEvent>, Schema.String>;
    } & import("./list-resource.js").OptionalFields<{
        readonly at: Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>;
        readonly stationId: Schema.refine<Uuid<import("../../db/src/index.js").Station>, Schema.String>;
        readonly actorKind: Schema.Literals<readonly ["member", "platform", "relay", "station-token", "api-token", "oauth-app", "system"]>;
        readonly actorId: Schema.NullOr<Schema.String>;
        readonly actorLabel: Schema.NullOr<Schema.String>;
        readonly kind: Schema.Union<readonly [Schema.Union<readonly [Schema.Literals<readonly ["auth.signed-in", "auth.signed-out", "auth.session-expired", "auth.passkey-added", "auth.password-changed", "auth.locked-out", "air.went-live", "air.left-air", "air.held", "air.kicked", "air.cut-off", "air.refused", "air.taken-over", "team.invited", "team.joined", "team.role-changed", "team.removed", "token.minted", "token.revoked", "app.approved", "app.revoked", "import.ran", "platform.acted", "webhook.rotated", "royalty.target-updated", "royalty.credentials-cleared", "royalty.credential-removed", "royalty.key-generated", "royalty.submitted", "royalty.submission-acted", "royalty.issue-acted", "royalty.enriched", "history.uploaded", "history.reviewed", "history.applied", "history.undone", "royalty.surveyed", "audience.uploaded", "audience.reviewed", "audience.applied", "audience.undone", "audience.discarded"]>, Schema.TemplateLiteral<readonly [Schema.Literals<readonly ["station", "track", "tag", "playlist", "scheduleEntry", "tape", "show", "team", "play", "role", "liveGrant", "audit", "view", "retentionRule", "retentionRun", "reportDelivery", "royaltyTarget", "royaltySubmission", "royaltyIssue", "historyImport", "royaltySurvey", "audienceImport", "webhook", "sourceKey", "auth", "air"]>, ".", Schema.Literals<readonly ["created", "updated", "deleted", "tagged", "resegmented", "revoked", "rotated", "regenerated", "trashed", "restored", "purged", "archived", "skipped-in-rotation"]>]>]>, Schema.refine<import("../../db/src/index.js").UnrecognisedAuditKind, Schema.String>]>;
        readonly subjectType: Schema.NullOr<Schema.String>;
        readonly subjectId: Schema.NullOr<Schema.String>;
        readonly detail: Schema.Unknown;
        readonly requestId: Schema.NullOr<Schema.refine<ExternalId<"cloudflareRay">, Schema.NonEmptyString>>;
    }> & import("./list-resource.js").RelationFields<{}>>>;
    readonly nextCursor: Schema.NullOr<Schema.refine<import("../../types/src/index.js").PageCursor, Schema.String>>;
    readonly fields: Schema.$Array<Schema.Literals<readonly ("actorId" | "actorKind" | "actorLabel" | "at" | "detail" | "id" | "kind" | "requestId" | "stationId" | "subjectId" | "subjectType")[]>>;
}>, Schema.Struct<{
    readonly items: Schema.$Array<Schema.Struct<{
        readonly id: Schema.refine<Uuid<import("../../db/src/index.js").AuditEvent>, Schema.String>;
        readonly at: Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>;
        readonly stationId: Schema.refine<Uuid<import("../../db/src/index.js").Station>, Schema.String>;
        readonly actorKind: Schema.Literals<readonly ["member", "platform", "relay", "station-token", "api-token", "oauth-app", "system"]>;
        readonly actorId: Schema.NullOr<Schema.String>;
        readonly actorLabel: Schema.NullOr<Schema.String>;
        readonly kind: Schema.Union<readonly [Schema.Union<readonly [Schema.Literals<readonly ["auth.signed-in", "auth.signed-out", "auth.session-expired", "auth.passkey-added", "auth.password-changed", "auth.locked-out", "air.went-live", "air.left-air", "air.held", "air.kicked", "air.cut-off", "air.refused", "air.taken-over", "team.invited", "team.joined", "team.role-changed", "team.removed", "token.minted", "token.revoked", "app.approved", "app.revoked", "import.ran", "platform.acted", "webhook.rotated", "royalty.target-updated", "royalty.credentials-cleared", "royalty.credential-removed", "royalty.key-generated", "royalty.submitted", "royalty.submission-acted", "royalty.issue-acted", "royalty.enriched", "history.uploaded", "history.reviewed", "history.applied", "history.undone", "royalty.surveyed", "audience.uploaded", "audience.reviewed", "audience.applied", "audience.undone", "audience.discarded"]>, Schema.TemplateLiteral<readonly [Schema.Literals<readonly ["station", "track", "tag", "playlist", "scheduleEntry", "tape", "show", "team", "play", "role", "liveGrant", "audit", "view", "retentionRule", "retentionRun", "reportDelivery", "royaltyTarget", "royaltySubmission", "royaltyIssue", "historyImport", "royaltySurvey", "audienceImport", "webhook", "sourceKey", "auth", "air"]>, ".", Schema.Literals<readonly ["created", "updated", "deleted", "tagged", "resegmented", "revoked", "rotated", "regenerated", "trashed", "restored", "purged", "archived", "skipped-in-rotation"]>]>]>, Schema.refine<import("../../db/src/index.js").UnrecognisedAuditKind, Schema.String>]>;
        readonly subjectType: Schema.NullOr<Schema.String>;
        readonly subjectId: Schema.NullOr<Schema.String>;
        readonly detail: Schema.Unknown;
        readonly requestId: Schema.NullOr<Schema.refine<ExternalId<"cloudflareRay">, Schema.NonEmptyString>>;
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
}, never, never>, Schema.$Record<Schema.String, Schema.Unknown>, never, never>>, never, never>, false> | HttpApiGroup.HttpApiGroup<"billing", HttpApiEndpoint.HttpApiEndpoint<"portal", "POST", "/api/v1/billing/portal", never, never, never, never, Schema.toCodecJson<Schema.Struct<{
    readonly url: Schema.NonEmptyString;
}>>, Schema.toCodecJson<Schema.decodeTo<Schema.Codec<import("./errors.js").Forbidden, {
    readonly _tag: "Forbidden";
}, never, never>, Schema.$Record<Schema.String, Schema.Unknown>, never, never> | Schema.decodeTo<Schema.Codec<import("./errors.js").NotFound, {
    readonly _tag: "NotFound";
}, never, never>, Schema.$Record<Schema.String, Schema.Unknown>, never, never> | Schema.decodeTo<Schema.Codec<import("./errors.js").PlatformUnreachable, {
    readonly _tag: "PlatformUnreachable";
    readonly error: string;
}, never, never>, Schema.$Record<Schema.String, Schema.Unknown>, never, never> | Schema.decodeTo<Schema.Codec<import("./errors.js").Unauthorized, {
    readonly _tag: "Unauthorized";
}, never, never>, Schema.$Record<Schema.String, Schema.Unknown>, never, never>>, never, never>, false> | HttpApiGroup.HttpApiGroup<"bugReports", HttpApiEndpoint.HttpApiEndpoint<"create", "POST", "/api/v1/bug-reports", never, never, Schema.toCodecJson<Schema.Struct<{
    body: Schema.refine<import("../../patchbay/src/bug-report.js").BugReportBody, Schema.String>;
    pagePath: Schema.refine<string, Schema.String>;
    consoleVersion: Schema.refine<string, Schema.String>;
    screenshot: Schema.NullOr<Schema.Struct<{
        readonly contentType: Schema.Literals<readonly ["image/png", "image/jpeg", "image/webp"]>;
        readonly data: Schema.refine<import("../../patchbay/src/bug-report.js").Base64Image, Schema.String>;
    }>>;
}>>, never, Schema.toCodecJson<HttpApiSchema.NoContent>, Schema.toCodecJson<Schema.decodeTo<Schema.Codec<import("./errors.js").NotFound, {
    readonly _tag: "NotFound";
}, never, never>, Schema.$Record<Schema.String, Schema.Unknown>, never, never> | Schema.decodeTo<Schema.Codec<import("./errors.js").PlatformUnreachable, {
    readonly _tag: "PlatformUnreachable";
    readonly error: string;
}, never, never>, Schema.$Record<Schema.String, Schema.Unknown>, never, never> | Schema.decodeTo<Schema.Codec<import("./errors.js").TooManyRequests, {
    readonly _tag: "TooManyRequests";
}, never, never>, Schema.$Record<Schema.String, Schema.Unknown>, never, never> | Schema.decodeTo<Schema.Codec<import("./errors.js").Unauthorized, {
    readonly _tag: "Unauthorized";
}, never, never>, Schema.$Record<Schema.String, Schema.Unknown>, never, never>>, never, never>, false> | HttpApiGroup.HttpApiGroup<"history", HttpApiEndpoint.HttpApiEndpoint<"apply", "POST", "/api/v1/history-imports/:historyImportId/apply", Schema.toCodecStringTree<Schema.Struct<{
    historyImportId: Schema.refine<Uuid<import("../../db/src/index.js").HistoryImport>, Schema.String>;
}>>, never, never, never, Schema.toCodecJson<Schema.Struct<{
    readonly createdAt: Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>;
    readonly updatedAt: Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>;
    readonly deletedAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>>>;
    readonly id: Schema.refine<Uuid<import("../../db/src/index.js").HistoryImport>, Schema.String>;
    readonly stationId: Schema.refine<Uuid<import("../../db/src/index.js").Station>, Schema.String>;
    readonly filename: Schema.NonEmptyString;
    readonly bodyKey: Schema.refine<import("../../types/src/index.js").ObjectKey, Schema.NonEmptyString>;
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
        readonly timeZone: Schema.NullOr<Schema.refine<import("../../db/src/index.js").TimeZone, Schema.String>>;
        readonly dateOrder: Schema.optionalKey<Schema.Literals<readonly ["monthFirst", "dayFirst"]>>;
    }>;
    readonly keepLines: Schema.$Array<Schema.Int>;
    readonly playsWritten: Schema.Int;
    readonly playsPlanned: Schema.optionalKey<Schema.NullishOr<Schema.Int>>;
    readonly failure: Schema.optionalKey<Schema.NullishOr<Schema.Literals<readonly ["unanswered", "stopped"]>>>;
    readonly appliedAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>>>;
    readonly undoneAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>>>;
}>>, Schema.toCodecJson<Schema.decodeTo<Schema.Codec<import("./errors.js").Conflict, {
    readonly _tag: "Conflict";
    readonly reason: "audienceImportChanged" | "audiencePlatformOverlaps" | "builtInRoleImmutable" | "historyImportNotApplied" | "historyImportNotInReview" | "historyImportRunning" | "historyImportUnanswered" | "importFileMalformed" | "importRunOpen" | "lastOwner" | "noAudioToSegment" | "oauthClientRegistrationRefused" | "playNotMatched" | "retentionItemPurged" | "roleInUse" | "roleNameTaken" | "royaltyImportRunning" | "royaltyPeriodAlreadyFiled" | "royaltySurveyRunning" | "royaltyTransitionRefused" | "secretAlreadyIssued" | "sourceKeyExists" | "tokenAlreadyRotated" | "tokenExpired" | "trackNotMatched" | "viewSlugTaken";
}, never, never>, Schema.$Record<Schema.String, Schema.Unknown>, never, never> | Schema.decodeTo<Schema.Codec<import("./errors.js").Forbidden, {
    readonly _tag: "Forbidden";
}, never, never>, Schema.$Record<Schema.String, Schema.Unknown>, never, never> | Schema.decodeTo<Schema.Codec<import("./errors.js").NotFound, {
    readonly _tag: "NotFound";
}, never, never>, Schema.$Record<Schema.String, Schema.Unknown>, never, never> | Schema.decodeTo<Schema.Codec<import("./errors.js").StationReadOnly, {
    readonly _tag: "StationReadOnly";
    readonly reason: string;
}, never, never>, Schema.$Record<Schema.String, Schema.Unknown>, never, never> | Schema.decodeTo<Schema.Codec<import("./errors.js").Unauthorized, {
    readonly _tag: "Unauthorized";
}, never, never>, Schema.$Record<Schema.String, Schema.Unknown>, never, never>>, never, never> | HttpApiEndpoint.HttpApiEndpoint<"gaps", "GET", "/api/v1/history-imports/:historyImportId/gaps", Schema.toCodecStringTree<Schema.Struct<{
    historyImportId: Schema.refine<Uuid<import("../../db/src/index.js").HistoryImport>, Schema.String>;
}>>, Schema.toCodecStringTree<Schema.Struct<{
    limit: Schema.optional<Schema.decodeTo<Schema.Number, Schema.String, never, never>>;
    cursor: Schema.optional<Schema.refine<import("../../types/src/index.js").PageCursor, Schema.String>>;
    q: Schema.optional<Schema.String>;
    sort: Schema.optional<Schema.refine<readonly import("./list-resource.js").SortKey<"from">[], Schema.decodeTo<Schema.$Array<Schema.String>, Schema.Union<readonly [Schema.String, Schema.$Array<Schema.String>]>, never, never>>>;
    expand: Schema.optional<Schema.refine<readonly never[], Schema.decodeTo<Schema.$Array<Schema.String>, Schema.Union<readonly [Schema.String, Schema.$Array<Schema.String>]>, never, never>>>;
    fields: Schema.optional<Schema.refine<readonly ("from" | "to")[], Schema.decodeTo<Schema.$Array<Schema.String>, Schema.Union<readonly [Schema.String, Schema.$Array<Schema.String>]>, never, never>>>;
}>>, never, never, Schema.toCodecJson<Schema.Union<readonly [Schema.Struct<{
    readonly items: Schema.$Array<Schema.Struct<{
        readonly from: Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>;
    } & import("./list-resource.js").OptionalFields<{
        readonly to: Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>;
    }> & import("./list-resource.js").RelationFields<{}>>>;
    readonly nextCursor: Schema.NullOr<Schema.refine<import("../../types/src/index.js").PageCursor, Schema.String>>;
    readonly fields: Schema.$Array<Schema.Literals<readonly ("from" | "to")[]>>;
}>, Schema.Struct<{
    readonly items: Schema.$Array<Schema.Struct<{
        readonly from: Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>;
        readonly to: Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>;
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
}, never, never>, Schema.$Record<Schema.String, Schema.Unknown>, never, never>>, never, never> | HttpApiEndpoint.HttpApiEndpoint<"list", "GET", "/api/v1/history-imports", never, Schema.toCodecStringTree<Schema.Struct<{
    limit: Schema.optional<Schema.decodeTo<Schema.Number, Schema.String, never, never>>;
    cursor: Schema.optional<Schema.refine<import("../../types/src/index.js").PageCursor, Schema.String>>;
    q: Schema.optional<Schema.String>;
    sort: Schema.optional<Schema.refine<readonly import("./list-resource.js").SortKey<"createdAt" | "updatedAt">[], Schema.decodeTo<Schema.$Array<Schema.String>, Schema.Union<readonly [Schema.String, Schema.$Array<Schema.String>]>, never, never>>>;
    expand: Schema.optional<Schema.refine<readonly never[], Schema.decodeTo<Schema.$Array<Schema.String>, Schema.Union<readonly [Schema.String, Schema.$Array<Schema.String>]>, never, never>>>;
    fields: Schema.optional<Schema.refine<readonly ("appliedAt" | "bodyKey" | "createdAt" | "deletedAt" | "failure" | "filename" | "id" | "keepLines" | "mapping" | "playsPlanned" | "playsWritten" | "stationId" | "status" | "undoneAt" | "updatedAt")[], Schema.decodeTo<Schema.$Array<Schema.String>, Schema.Union<readonly [Schema.String, Schema.$Array<Schema.String>]>, never, never>>>;
    since: Schema.optionalKey<Schema.compose<Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>, Schema.String>>;
}>>, never, never, Schema.toCodecJson<Schema.Union<readonly [Schema.Struct<{
    readonly items: Schema.$Array<Schema.Struct<{
        readonly id: Schema.refine<Uuid<import("../../db/src/index.js").HistoryImport>, Schema.String>;
    } & import("./list-resource.js").OptionalFields<{
        readonly createdAt: Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>;
        readonly updatedAt: Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>;
        readonly deletedAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>>>;
        readonly stationId: Schema.refine<Uuid<import("../../db/src/index.js").Station>, Schema.String>;
        readonly filename: Schema.NonEmptyString;
        readonly bodyKey: Schema.refine<import("../../types/src/index.js").ObjectKey, Schema.NonEmptyString>;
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
            readonly timeZone: Schema.NullOr<Schema.refine<import("../../db/src/index.js").TimeZone, Schema.String>>;
            readonly dateOrder: Schema.optionalKey<Schema.Literals<readonly ["monthFirst", "dayFirst"]>>;
        }>;
        readonly keepLines: Schema.$Array<Schema.Int>;
        readonly playsWritten: Schema.Int;
        readonly playsPlanned: Schema.optionalKey<Schema.NullishOr<Schema.Int>>;
        readonly failure: Schema.optionalKey<Schema.NullishOr<Schema.Literals<readonly ["unanswered", "stopped"]>>>;
        readonly appliedAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>>>;
        readonly undoneAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>>>;
    }> & import("./list-resource.js").RelationFields<{}>>>;
    readonly nextCursor: Schema.NullOr<Schema.refine<import("../../types/src/index.js").PageCursor, Schema.String>>;
    readonly fields: Schema.$Array<Schema.Literals<readonly ("appliedAt" | "bodyKey" | "createdAt" | "deletedAt" | "failure" | "filename" | "id" | "keepLines" | "mapping" | "playsPlanned" | "playsWritten" | "stationId" | "status" | "undoneAt" | "updatedAt")[]>>;
}>, Schema.Struct<{
    readonly items: Schema.$Array<Schema.Struct<{
        readonly createdAt: Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>;
        readonly updatedAt: Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>;
        readonly deletedAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>>>;
        readonly id: Schema.refine<Uuid<import("../../db/src/index.js").HistoryImport>, Schema.String>;
        readonly stationId: Schema.refine<Uuid<import("../../db/src/index.js").Station>, Schema.String>;
        readonly filename: Schema.NonEmptyString;
        readonly bodyKey: Schema.refine<import("../../types/src/index.js").ObjectKey, Schema.NonEmptyString>;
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
            readonly timeZone: Schema.NullOr<Schema.refine<import("../../db/src/index.js").TimeZone, Schema.String>>;
            readonly dateOrder: Schema.optionalKey<Schema.Literals<readonly ["monthFirst", "dayFirst"]>>;
        }>;
        readonly keepLines: Schema.$Array<Schema.Int>;
        readonly playsWritten: Schema.Int;
        readonly playsPlanned: Schema.optionalKey<Schema.NullishOr<Schema.Int>>;
        readonly failure: Schema.optionalKey<Schema.NullishOr<Schema.Literals<readonly ["unanswered", "stopped"]>>>;
        readonly appliedAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>>>;
        readonly undoneAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>>>;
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
}, never, never>, Schema.$Record<Schema.String, Schema.Unknown>, never, never>>, never, never> | HttpApiEndpoint.HttpApiEndpoint<"open", "GET", "/api/v1/history-imports/:historyImportId/open", Schema.toCodecStringTree<Schema.Struct<{
    historyImportId: Schema.refine<Uuid<import("../../db/src/index.js").HistoryImport>, Schema.String>;
}>>, Schema.toCodecStringTree<Schema.Struct<{
    limit: Schema.optional<Schema.decodeTo<Schema.Number, Schema.String, never, never>>;
    cursor: Schema.optional<Schema.refine<import("../../types/src/index.js").PageCursor, Schema.String>>;
    q: Schema.optional<Schema.String>;
    sort: Schema.optional<Schema.refine<readonly import("./list-resource.js").SortKey<"line" | "startedAt">[], Schema.decodeTo<Schema.$Array<Schema.String>, Schema.Union<readonly [Schema.String, Schema.$Array<Schema.String>]>, never, never>>>;
    expand: Schema.optional<Schema.refine<readonly never[], Schema.decodeTo<Schema.$Array<Schema.String>, Schema.Union<readonly [Schema.String, Schema.$Array<Schema.String>]>, never, never>>>;
    fields: Schema.optional<Schema.refine<readonly ("line" | "startedAt" | "title")[], Schema.decodeTo<Schema.$Array<Schema.String>, Schema.Union<readonly [Schema.String, Schema.$Array<Schema.String>]>, never, never>>>;
}>>, never, never, Schema.toCodecJson<Schema.Union<readonly [Schema.Struct<{
    readonly items: Schema.$Array<Schema.Struct<{
        readonly line: Schema.Int;
    } & import("./list-resource.js").OptionalFields<{
        readonly title: Schema.String;
        readonly startedAt: Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>;
    }> & import("./list-resource.js").RelationFields<{}>>>;
    readonly nextCursor: Schema.NullOr<Schema.refine<import("../../types/src/index.js").PageCursor, Schema.String>>;
    readonly fields: Schema.$Array<Schema.Literals<readonly ("line" | "startedAt" | "title")[]>>;
}>, Schema.Struct<{
    readonly items: Schema.$Array<Schema.Struct<{
        readonly line: Schema.Int;
        readonly title: Schema.String;
        readonly startedAt: Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>;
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
}, never, never>, Schema.$Record<Schema.String, Schema.Unknown>, never, never>>, never, never> | HttpApiEndpoint.HttpApiEndpoint<"refused", "GET", "/api/v1/history-imports/:historyImportId/refused", Schema.toCodecStringTree<Schema.Struct<{
    historyImportId: Schema.refine<Uuid<import("../../db/src/index.js").HistoryImport>, Schema.String>;
}>>, Schema.toCodecStringTree<Schema.Struct<{
    limit: Schema.optional<Schema.decodeTo<Schema.Number, Schema.String, never, never>>;
    cursor: Schema.optional<Schema.refine<import("../../types/src/index.js").PageCursor, Schema.String>>;
    q: Schema.optional<Schema.String>;
    sort: Schema.optional<Schema.refine<readonly import("./list-resource.js").SortKey<"line" | "startedAt">[], Schema.decodeTo<Schema.$Array<Schema.String>, Schema.Union<readonly [Schema.String, Schema.$Array<Schema.String>]>, never, never>>>;
    expand: Schema.optional<Schema.refine<readonly never[], Schema.decodeTo<Schema.$Array<Schema.String>, Schema.Union<readonly [Schema.String, Schema.$Array<Schema.String>]>, never, never>>>;
    fields: Schema.optional<Schema.refine<readonly ("blockedBy" | "line" | "startedAt" | "title")[], Schema.decodeTo<Schema.$Array<Schema.String>, Schema.Union<readonly [Schema.String, Schema.$Array<Schema.String>]>, never, never>>>;
}>>, never, never, Schema.toCodecJson<Schema.Union<readonly [Schema.Struct<{
    readonly items: Schema.$Array<Schema.Struct<{
        readonly line: Schema.Int;
    } & import("./list-resource.js").OptionalFields<{
        readonly title: Schema.String;
        readonly startedAt: Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>;
        readonly blockedBy: Schema.Struct<{
            readonly from: Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>;
            readonly to: Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>;
        }>;
    }> & import("./list-resource.js").RelationFields<{}>>>;
    readonly nextCursor: Schema.NullOr<Schema.refine<import("../../types/src/index.js").PageCursor, Schema.String>>;
    readonly fields: Schema.$Array<Schema.Literals<readonly ("blockedBy" | "line" | "startedAt" | "title")[]>>;
}>, Schema.Struct<{
    readonly items: Schema.$Array<Schema.Struct<{
        readonly line: Schema.Int;
        readonly title: Schema.String;
        readonly startedAt: Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>;
        readonly blockedBy: Schema.Struct<{
            readonly from: Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>;
            readonly to: Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>;
        }>;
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
}, never, never>, Schema.$Record<Schema.String, Schema.Unknown>, never, never>>, never, never> | HttpApiEndpoint.HttpApiEndpoint<"removals", "GET", "/api/v1/history-imports/:historyImportId/removals", Schema.toCodecStringTree<Schema.Struct<{
    historyImportId: Schema.refine<Uuid<import("../../db/src/index.js").HistoryImport>, Schema.String>;
}>>, Schema.toCodecStringTree<Schema.Struct<{
    limit: Schema.optional<Schema.decodeTo<Schema.Number, Schema.String, never, never>>;
    cursor: Schema.optional<Schema.refine<import("../../types/src/index.js").PageCursor, Schema.String>>;
    q: Schema.optional<Schema.String>;
    sort: Schema.optional<Schema.refine<readonly import("./list-resource.js").SortKey<"line" | "startedAt">[], Schema.decodeTo<Schema.$Array<Schema.String>, Schema.Union<readonly [Schema.String, Schema.$Array<Schema.String>]>, never, never>>>;
    expand: Schema.optional<Schema.refine<readonly never[], Schema.decodeTo<Schema.$Array<Schema.String>, Schema.Union<readonly [Schema.String, Schema.$Array<Schema.String>]>, never, never>>>;
    fields: Schema.optional<Schema.refine<readonly ("artist" | "keptArtist" | "keptLine" | "keptTitle" | "kind" | "line" | "secondsBeforeNext" | "startedAt" | "title")[], Schema.decodeTo<Schema.$Array<Schema.String>, Schema.Union<readonly [Schema.String, Schema.$Array<Schema.String>]>, never, never>>>;
}>>, never, never, Schema.toCodecJson<Schema.Union<readonly [Schema.Struct<{
    readonly items: Schema.$Array<Schema.Struct<{
        readonly line: Schema.Int;
    } & import("./list-resource.js").OptionalFields<{
        readonly kind: Schema.Literals<readonly ["repeat", "revised"]>;
        readonly title: Schema.String;
        readonly artist: Schema.optionalKey<Schema.NullishOr<Schema.String>>;
        readonly startedAt: Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>;
        readonly secondsBeforeNext: Schema.Int;
        readonly keptLine: Schema.Int;
        readonly keptTitle: Schema.String;
        readonly keptArtist: Schema.optionalKey<Schema.NullishOr<Schema.String>>;
    }> & import("./list-resource.js").RelationFields<{}>>>;
    readonly nextCursor: Schema.NullOr<Schema.refine<import("../../types/src/index.js").PageCursor, Schema.String>>;
    readonly fields: Schema.$Array<Schema.Literals<readonly ("artist" | "keptArtist" | "keptLine" | "keptTitle" | "kind" | "line" | "secondsBeforeNext" | "startedAt" | "title")[]>>;
}>, Schema.Struct<{
    readonly items: Schema.$Array<Schema.Struct<{
        readonly kind: Schema.Literals<readonly ["repeat", "revised"]>;
        readonly line: Schema.Int;
        readonly title: Schema.String;
        readonly artist: Schema.optionalKey<Schema.NullishOr<Schema.String>>;
        readonly startedAt: Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>;
        readonly secondsBeforeNext: Schema.Int;
        readonly keptLine: Schema.Int;
        readonly keptTitle: Schema.String;
        readonly keptArtist: Schema.optionalKey<Schema.NullishOr<Schema.String>>;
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
}, never, never>, Schema.$Record<Schema.String, Schema.Unknown>, never, never>>, never, never> | HttpApiEndpoint.HttpApiEndpoint<"review", "GET", "/api/v1/history-imports/:historyImportId", Schema.toCodecStringTree<Schema.Struct<{
    historyImportId: Schema.refine<Uuid<import("../../db/src/index.js").HistoryImport>, Schema.String>;
}>>, never, never, never, Schema.toCodecJson<Schema.Struct<{
    readonly header: Schema.$Array<Schema.String>;
    readonly rows: Schema.Int;
    readonly proposals: Schema.$Array<Schema.Struct<{
        readonly role: Schema.Literals<readonly ["startedAt", "endedAt", "duration", "title", "artist", "album", "label", "isrc", "iswc", "composer", "spotifyId", "show", "listeners"]>;
        readonly column: Schema.NullOr<Schema.Int>;
        readonly chosen: Schema.NullOr<Schema.Struct<{
            readonly column: Schema.Int;
            readonly header: Schema.String;
            readonly headerScore: Schema.Number;
            readonly shapeShare: Schema.Number;
            readonly score: Schema.Number;
        }>>;
        readonly alternatives: Schema.$Array<Schema.Struct<{
            readonly column: Schema.Int;
            readonly header: Schema.String;
            readonly headerScore: Schema.Number;
            readonly shapeShare: Schema.Number;
            readonly score: Schema.Number;
        }>>;
    }>>;
    readonly questions: Schema.$Array<Schema.Union<readonly [Schema.Struct<{
        readonly kind: Schema.Literal<"column">;
        readonly role: Schema.Literals<readonly ["startedAt", "title"]>;
    }>, Schema.Struct<{
        readonly kind: Schema.Literal<"dateOrder">;
        readonly column: Schema.Int;
        readonly sample: Schema.String;
        readonly suggested: Schema.Literals<readonly ["monthFirst", "dayFirst"]>;
    }>, Schema.Struct<{
        readonly kind: Schema.Literal<"timeZone">;
        readonly column: Schema.Int;
        readonly sample: Schema.String;
    }>]>>;
    readonly ready: Schema.Boolean;
    readonly unreadable: Schema.Int;
    readonly removals: Schema.Int;
    readonly open: Schema.Int;
    readonly gaps: Schema.Int;
    readonly coverage: Schema.NullOr<Schema.Struct<{
        readonly from: Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>;
        readonly to: Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>;
    }>>;
    readonly refused: Schema.Int;
    readonly plays: Schema.Int;
    readonly playsWithoutIsrc: Schema.Int;
    readonly historyImport: Schema.Struct<{
        readonly createdAt: Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>;
        readonly updatedAt: Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>;
        readonly deletedAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>>>;
        readonly id: Schema.refine<Uuid<import("../../db/src/index.js").HistoryImport>, Schema.String>;
        readonly stationId: Schema.refine<Uuid<import("../../db/src/index.js").Station>, Schema.String>;
        readonly filename: Schema.NonEmptyString;
        readonly bodyKey: Schema.refine<import("../../types/src/index.js").ObjectKey, Schema.NonEmptyString>;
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
            readonly timeZone: Schema.NullOr<Schema.refine<import("../../db/src/index.js").TimeZone, Schema.String>>;
            readonly dateOrder: Schema.optionalKey<Schema.Literals<readonly ["monthFirst", "dayFirst"]>>;
        }>;
        readonly keepLines: Schema.$Array<Schema.Int>;
        readonly playsWritten: Schema.Int;
        readonly playsPlanned: Schema.optionalKey<Schema.NullishOr<Schema.Int>>;
        readonly failure: Schema.optionalKey<Schema.NullishOr<Schema.Literals<readonly ["unanswered", "stopped"]>>>;
        readonly appliedAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>>>;
        readonly undoneAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>>>;
    }>;
}>>, Schema.toCodecJson<Schema.decodeTo<Schema.Codec<import("./errors.js").Forbidden, {
    readonly _tag: "Forbidden";
}, never, never>, Schema.$Record<Schema.String, Schema.Unknown>, never, never> | Schema.decodeTo<Schema.Codec<import("./errors.js").NotFound, {
    readonly _tag: "NotFound";
}, never, never>, Schema.$Record<Schema.String, Schema.Unknown>, never, never> | Schema.decodeTo<Schema.Codec<import("./errors.js").Unauthorized, {
    readonly _tag: "Unauthorized";
}, never, never>, Schema.$Record<Schema.String, Schema.Unknown>, never, never>>, never, never> | HttpApiEndpoint.HttpApiEndpoint<"undo", "POST", "/api/v1/history-imports/:historyImportId/undo", Schema.toCodecStringTree<Schema.Struct<{
    historyImportId: Schema.refine<Uuid<import("../../db/src/index.js").HistoryImport>, Schema.String>;
}>>, never, never, never, Schema.toCodecJson<Schema.Struct<{
    readonly createdAt: Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>;
    readonly updatedAt: Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>;
    readonly deletedAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>>>;
    readonly id: Schema.refine<Uuid<import("../../db/src/index.js").HistoryImport>, Schema.String>;
    readonly stationId: Schema.refine<Uuid<import("../../db/src/index.js").Station>, Schema.String>;
    readonly filename: Schema.NonEmptyString;
    readonly bodyKey: Schema.refine<import("../../types/src/index.js").ObjectKey, Schema.NonEmptyString>;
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
        readonly timeZone: Schema.NullOr<Schema.refine<import("../../db/src/index.js").TimeZone, Schema.String>>;
        readonly dateOrder: Schema.optionalKey<Schema.Literals<readonly ["monthFirst", "dayFirst"]>>;
    }>;
    readonly keepLines: Schema.$Array<Schema.Int>;
    readonly playsWritten: Schema.Int;
    readonly playsPlanned: Schema.optionalKey<Schema.NullishOr<Schema.Int>>;
    readonly failure: Schema.optionalKey<Schema.NullishOr<Schema.Literals<readonly ["unanswered", "stopped"]>>>;
    readonly appliedAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>>>;
    readonly undoneAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>>>;
}>>, Schema.toCodecJson<Schema.decodeTo<Schema.Codec<import("./errors.js").Conflict, {
    readonly _tag: "Conflict";
    readonly reason: "audienceImportChanged" | "audiencePlatformOverlaps" | "builtInRoleImmutable" | "historyImportNotApplied" | "historyImportNotInReview" | "historyImportRunning" | "historyImportUnanswered" | "importFileMalformed" | "importRunOpen" | "lastOwner" | "noAudioToSegment" | "oauthClientRegistrationRefused" | "playNotMatched" | "retentionItemPurged" | "roleInUse" | "roleNameTaken" | "royaltyImportRunning" | "royaltyPeriodAlreadyFiled" | "royaltySurveyRunning" | "royaltyTransitionRefused" | "secretAlreadyIssued" | "sourceKeyExists" | "tokenAlreadyRotated" | "tokenExpired" | "trackNotMatched" | "viewSlugTaken";
}, never, never>, Schema.$Record<Schema.String, Schema.Unknown>, never, never> | Schema.decodeTo<Schema.Codec<import("./errors.js").Forbidden, {
    readonly _tag: "Forbidden";
}, never, never>, Schema.$Record<Schema.String, Schema.Unknown>, never, never> | Schema.decodeTo<Schema.Codec<import("./errors.js").NotFound, {
    readonly _tag: "NotFound";
}, never, never>, Schema.$Record<Schema.String, Schema.Unknown>, never, never> | Schema.decodeTo<Schema.Codec<import("./errors.js").StationReadOnly, {
    readonly _tag: "StationReadOnly";
    readonly reason: string;
}, never, never>, Schema.$Record<Schema.String, Schema.Unknown>, never, never> | Schema.decodeTo<Schema.Codec<import("./errors.js").Unauthorized, {
    readonly _tag: "Unauthorized";
}, never, never>, Schema.$Record<Schema.String, Schema.Unknown>, never, never>>, never, never> | HttpApiEndpoint.HttpApiEndpoint<"unreadable", "GET", "/api/v1/history-imports/:historyImportId/unreadable", Schema.toCodecStringTree<Schema.Struct<{
    historyImportId: Schema.refine<Uuid<import("../../db/src/index.js").HistoryImport>, Schema.String>;
}>>, Schema.toCodecStringTree<Schema.Struct<{
    limit: Schema.optional<Schema.decodeTo<Schema.Number, Schema.String, never, never>>;
    cursor: Schema.optional<Schema.refine<import("../../types/src/index.js").PageCursor, Schema.String>>;
    q: Schema.optional<Schema.String>;
    sort: Schema.optional<Schema.refine<readonly import("./list-resource.js").SortKey<"line">[], Schema.decodeTo<Schema.$Array<Schema.String>, Schema.Union<readonly [Schema.String, Schema.$Array<Schema.String>]>, never, never>>>;
    expand: Schema.optional<Schema.refine<readonly never[], Schema.decodeTo<Schema.$Array<Schema.String>, Schema.Union<readonly [Schema.String, Schema.$Array<Schema.String>]>, never, never>>>;
    fields: Schema.optional<Schema.refine<readonly ("line" | "problem" | "value")[], Schema.decodeTo<Schema.$Array<Schema.String>, Schema.Union<readonly [Schema.String, Schema.$Array<Schema.String>]>, never, never>>>;
}>>, never, never, Schema.toCodecJson<Schema.Union<readonly [Schema.Struct<{
    readonly items: Schema.$Array<Schema.Struct<{
        readonly line: Schema.Int;
    } & import("./list-resource.js").OptionalFields<{
        readonly problem: Schema.Literals<readonly ["noStart", "unreadableStart", "noTitle", "needsTimeZone"]>;
        readonly value: Schema.String;
    }> & import("./list-resource.js").RelationFields<{}>>>;
    readonly nextCursor: Schema.NullOr<Schema.refine<import("../../types/src/index.js").PageCursor, Schema.String>>;
    readonly fields: Schema.$Array<Schema.Literals<readonly ("line" | "problem" | "value")[]>>;
}>, Schema.Struct<{
    readonly items: Schema.$Array<Schema.Struct<{
        readonly line: Schema.Int;
        readonly problem: Schema.Literals<readonly ["noStart", "unreadableStart", "noTitle", "needsTimeZone"]>;
        readonly value: Schema.String;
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
}, never, never>, Schema.$Record<Schema.String, Schema.Unknown>, never, never>>, never, never> | HttpApiEndpoint.HttpApiEndpoint<"update", "PUT", "/api/v1/history-imports/:historyImportId", Schema.toCodecStringTree<Schema.Struct<{
    historyImportId: Schema.refine<Uuid<import("../../db/src/index.js").HistoryImport>, Schema.String>;
}>>, never, Schema.toCodecJson<Schema.Struct<{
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
        readonly timeZone: Schema.NullOr<Schema.refine<import("../../db/src/index.js").TimeZone, Schema.String>>;
        readonly dateOrder: Schema.optionalKey<Schema.Literals<readonly ["monthFirst", "dayFirst"]>>;
    }>;
    readonly keepLines: Schema.$Array<Schema.Int>;
}>>, never, Schema.toCodecJson<Schema.Struct<{
    readonly header: Schema.$Array<Schema.String>;
    readonly rows: Schema.Int;
    readonly proposals: Schema.$Array<Schema.Struct<{
        readonly role: Schema.Literals<readonly ["startedAt", "endedAt", "duration", "title", "artist", "album", "label", "isrc", "iswc", "composer", "spotifyId", "show", "listeners"]>;
        readonly column: Schema.NullOr<Schema.Int>;
        readonly chosen: Schema.NullOr<Schema.Struct<{
            readonly column: Schema.Int;
            readonly header: Schema.String;
            readonly headerScore: Schema.Number;
            readonly shapeShare: Schema.Number;
            readonly score: Schema.Number;
        }>>;
        readonly alternatives: Schema.$Array<Schema.Struct<{
            readonly column: Schema.Int;
            readonly header: Schema.String;
            readonly headerScore: Schema.Number;
            readonly shapeShare: Schema.Number;
            readonly score: Schema.Number;
        }>>;
    }>>;
    readonly questions: Schema.$Array<Schema.Union<readonly [Schema.Struct<{
        readonly kind: Schema.Literal<"column">;
        readonly role: Schema.Literals<readonly ["startedAt", "title"]>;
    }>, Schema.Struct<{
        readonly kind: Schema.Literal<"dateOrder">;
        readonly column: Schema.Int;
        readonly sample: Schema.String;
        readonly suggested: Schema.Literals<readonly ["monthFirst", "dayFirst"]>;
    }>, Schema.Struct<{
        readonly kind: Schema.Literal<"timeZone">;
        readonly column: Schema.Int;
        readonly sample: Schema.String;
    }>]>>;
    readonly ready: Schema.Boolean;
    readonly unreadable: Schema.Int;
    readonly removals: Schema.Int;
    readonly open: Schema.Int;
    readonly gaps: Schema.Int;
    readonly coverage: Schema.NullOr<Schema.Struct<{
        readonly from: Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>;
        readonly to: Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>;
    }>>;
    readonly refused: Schema.Int;
    readonly plays: Schema.Int;
    readonly playsWithoutIsrc: Schema.Int;
    readonly historyImport: Schema.Struct<{
        readonly createdAt: Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>;
        readonly updatedAt: Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>;
        readonly deletedAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>>>;
        readonly id: Schema.refine<Uuid<import("../../db/src/index.js").HistoryImport>, Schema.String>;
        readonly stationId: Schema.refine<Uuid<import("../../db/src/index.js").Station>, Schema.String>;
        readonly filename: Schema.NonEmptyString;
        readonly bodyKey: Schema.refine<import("../../types/src/index.js").ObjectKey, Schema.NonEmptyString>;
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
            readonly timeZone: Schema.NullOr<Schema.refine<import("../../db/src/index.js").TimeZone, Schema.String>>;
            readonly dateOrder: Schema.optionalKey<Schema.Literals<readonly ["monthFirst", "dayFirst"]>>;
        }>;
        readonly keepLines: Schema.$Array<Schema.Int>;
        readonly playsWritten: Schema.Int;
        readonly playsPlanned: Schema.optionalKey<Schema.NullishOr<Schema.Int>>;
        readonly failure: Schema.optionalKey<Schema.NullishOr<Schema.Literals<readonly ["unanswered", "stopped"]>>>;
        readonly appliedAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>>>;
        readonly undoneAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>>>;
    }>;
}>>, Schema.toCodecJson<Schema.decodeTo<Schema.Codec<import("./errors.js").Conflict, {
    readonly _tag: "Conflict";
    readonly reason: "audienceImportChanged" | "audiencePlatformOverlaps" | "builtInRoleImmutable" | "historyImportNotApplied" | "historyImportNotInReview" | "historyImportRunning" | "historyImportUnanswered" | "importFileMalformed" | "importRunOpen" | "lastOwner" | "noAudioToSegment" | "oauthClientRegistrationRefused" | "playNotMatched" | "retentionItemPurged" | "roleInUse" | "roleNameTaken" | "royaltyImportRunning" | "royaltyPeriodAlreadyFiled" | "royaltySurveyRunning" | "royaltyTransitionRefused" | "secretAlreadyIssued" | "sourceKeyExists" | "tokenAlreadyRotated" | "tokenExpired" | "trackNotMatched" | "viewSlugTaken";
}, never, never>, Schema.$Record<Schema.String, Schema.Unknown>, never, never> | Schema.decodeTo<Schema.Codec<import("./errors.js").Forbidden, {
    readonly _tag: "Forbidden";
}, never, never>, Schema.$Record<Schema.String, Schema.Unknown>, never, never> | Schema.decodeTo<Schema.Codec<import("./errors.js").NotFound, {
    readonly _tag: "NotFound";
}, never, never>, Schema.$Record<Schema.String, Schema.Unknown>, never, never> | Schema.decodeTo<Schema.Codec<import("./errors.js").StationReadOnly, {
    readonly _tag: "StationReadOnly";
    readonly reason: string;
}, never, never>, Schema.$Record<Schema.String, Schema.Unknown>, never, never> | Schema.decodeTo<Schema.Codec<import("./errors.js").Unauthorized, {
    readonly _tag: "Unauthorized";
}, never, never>, Schema.$Record<Schema.String, Schema.Unknown>, never, never>>, never, never> | HttpApiEndpoint.HttpApiEndpoint<"upload", "POST", "/api/v1/history-imports", never, never, Schema.toCodecJson<Schema.Struct<{
    readonly filename: Schema.NonEmptyString;
    readonly body: Schema.String;
}>>, never, Schema.toCodecJson<Schema.Struct<{
    readonly header: Schema.$Array<Schema.String>;
    readonly rows: Schema.Int;
    readonly proposals: Schema.$Array<Schema.Struct<{
        readonly role: Schema.Literals<readonly ["startedAt", "endedAt", "duration", "title", "artist", "album", "label", "isrc", "iswc", "composer", "spotifyId", "show", "listeners"]>;
        readonly column: Schema.NullOr<Schema.Int>;
        readonly chosen: Schema.NullOr<Schema.Struct<{
            readonly column: Schema.Int;
            readonly header: Schema.String;
            readonly headerScore: Schema.Number;
            readonly shapeShare: Schema.Number;
            readonly score: Schema.Number;
        }>>;
        readonly alternatives: Schema.$Array<Schema.Struct<{
            readonly column: Schema.Int;
            readonly header: Schema.String;
            readonly headerScore: Schema.Number;
            readonly shapeShare: Schema.Number;
            readonly score: Schema.Number;
        }>>;
    }>>;
    readonly questions: Schema.$Array<Schema.Union<readonly [Schema.Struct<{
        readonly kind: Schema.Literal<"column">;
        readonly role: Schema.Literals<readonly ["startedAt", "title"]>;
    }>, Schema.Struct<{
        readonly kind: Schema.Literal<"dateOrder">;
        readonly column: Schema.Int;
        readonly sample: Schema.String;
        readonly suggested: Schema.Literals<readonly ["monthFirst", "dayFirst"]>;
    }>, Schema.Struct<{
        readonly kind: Schema.Literal<"timeZone">;
        readonly column: Schema.Int;
        readonly sample: Schema.String;
    }>]>>;
    readonly ready: Schema.Boolean;
    readonly unreadable: Schema.Int;
    readonly removals: Schema.Int;
    readonly open: Schema.Int;
    readonly gaps: Schema.Int;
    readonly coverage: Schema.NullOr<Schema.Struct<{
        readonly from: Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>;
        readonly to: Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>;
    }>>;
    readonly refused: Schema.Int;
    readonly plays: Schema.Int;
    readonly playsWithoutIsrc: Schema.Int;
    readonly historyImport: Schema.Struct<{
        readonly createdAt: Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>;
        readonly updatedAt: Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>;
        readonly deletedAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>>>;
        readonly id: Schema.refine<Uuid<import("../../db/src/index.js").HistoryImport>, Schema.String>;
        readonly stationId: Schema.refine<Uuid<import("../../db/src/index.js").Station>, Schema.String>;
        readonly filename: Schema.NonEmptyString;
        readonly bodyKey: Schema.refine<import("../../types/src/index.js").ObjectKey, Schema.NonEmptyString>;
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
            readonly timeZone: Schema.NullOr<Schema.refine<import("../../db/src/index.js").TimeZone, Schema.String>>;
            readonly dateOrder: Schema.optionalKey<Schema.Literals<readonly ["monthFirst", "dayFirst"]>>;
        }>;
        readonly keepLines: Schema.$Array<Schema.Int>;
        readonly playsWritten: Schema.Int;
        readonly playsPlanned: Schema.optionalKey<Schema.NullishOr<Schema.Int>>;
        readonly failure: Schema.optionalKey<Schema.NullishOr<Schema.Literals<readonly ["unanswered", "stopped"]>>>;
        readonly appliedAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>>>;
        readonly undoneAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>>>;
    }>;
}>>, Schema.toCodecJson<Schema.decodeTo<Schema.Codec<import("./errors.js").BadRequest, {
    readonly _tag: "BadRequest";
    readonly reason: "boundUnreadable" | "creditHeldByTrack" | "cursorDisagreesWithQuery" | "cursorMalformed" | "historyFileEmpty" | "notFilterable" | "notSortable" | "periodIncomplete" | "periodInverted" | "periodTooLong" | "preferenceMalformed" | "royaltyEmailNotAllowed" | "royaltyTransportNotOffered" | "royaltyTransportNotTestable" | "spanTooLong" | "unknownView" | "viewKindImmutable";
}, never, never>, Schema.$Record<Schema.String, Schema.Unknown>, never, never> | Schema.decodeTo<Schema.Codec<import("./errors.js").Forbidden, {
    readonly _tag: "Forbidden";
}, never, never>, Schema.$Record<Schema.String, Schema.Unknown>, never, never> | Schema.decodeTo<Schema.Codec<import("./errors.js").NotFound, {
    readonly _tag: "NotFound";
}, never, never>, Schema.$Record<Schema.String, Schema.Unknown>, never, never> | Schema.decodeTo<Schema.Codec<import("./errors.js").StationReadOnly, {
    readonly _tag: "StationReadOnly";
    readonly reason: string;
}, never, never>, Schema.$Record<Schema.String, Schema.Unknown>, never, never> | Schema.decodeTo<Schema.Codec<import("./errors.js").Unauthorized, {
    readonly _tag: "Unauthorized";
}, never, never>, Schema.$Record<Schema.String, Schema.Unknown>, never, never>>, never, never>, false> | HttpApiGroup.HttpApiGroup<"import", HttpApiEndpoint.HttpApiEndpoint<"apply", "POST", "/api/v1/import", never, never, Schema.toCodecJson<Schema.Struct<{
    readonly adapter: Schema.Literals<readonly ["native", "radiocult", "radio.co"]>;
    readonly body: Schema.String;
}>>, never, Schema.toCodecJson<Schema.Struct<{
    readonly id: Schema.refine<Uuid<ImportRun>, Schema.String>;
    readonly adapter: Schema.Literals<readonly ["native", "radiocult", "radio.co"]>;
    readonly status: Schema.Literals<readonly ["pending", "running", "completed", "failed"]>;
    readonly counts: Schema.optionalKey<Schema.NullishOr<Schema.Struct<{
        readonly tracks: Schema.Struct<{
            readonly created: Schema.Int;
            readonly updated: Schema.Int;
            readonly skipped: Schema.Int;
        }>;
        readonly playlists: Schema.Struct<{
            readonly created: Schema.Int;
            readonly updated: Schema.Int;
            readonly skipped: Schema.Int;
        }>;
        readonly shows: Schema.Struct<{
            readonly created: Schema.Int;
            readonly updated: Schema.Int;
            readonly skipped: Schema.Int;
        }>;
        readonly schedule: Schema.Struct<{
            readonly created: Schema.Int;
            readonly updated: Schema.Int;
            readonly skipped: Schema.Int;
        }>;
    }>>>;
    readonly log: Schema.$Array<Schema.String>;
    readonly createdAt: Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>;
    readonly updatedAt: Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>;
    readonly completedAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>>>;
}>>, Schema.toCodecJson<Schema.decodeTo<Schema.Codec<import("./errors.js").Conflict, {
    readonly _tag: "Conflict";
    readonly reason: "audienceImportChanged" | "audiencePlatformOverlaps" | "builtInRoleImmutable" | "historyImportNotApplied" | "historyImportNotInReview" | "historyImportRunning" | "historyImportUnanswered" | "importFileMalformed" | "importRunOpen" | "lastOwner" | "noAudioToSegment" | "oauthClientRegistrationRefused" | "playNotMatched" | "retentionItemPurged" | "roleInUse" | "roleNameTaken" | "royaltyImportRunning" | "royaltyPeriodAlreadyFiled" | "royaltySurveyRunning" | "royaltyTransitionRefused" | "secretAlreadyIssued" | "sourceKeyExists" | "tokenAlreadyRotated" | "tokenExpired" | "trackNotMatched" | "viewSlugTaken";
}, never, never>, Schema.$Record<Schema.String, Schema.Unknown>, never, never> | Schema.decodeTo<Schema.Codec<import("./errors.js").Forbidden, {
    readonly _tag: "Forbidden";
}, never, never>, Schema.$Record<Schema.String, Schema.Unknown>, never, never> | Schema.decodeTo<Schema.Codec<import("./errors.js").NotFound, {
    readonly _tag: "NotFound";
}, never, never>, Schema.$Record<Schema.String, Schema.Unknown>, never, never> | Schema.decodeTo<Schema.Codec<import("./errors.js").StationReadOnly, {
    readonly _tag: "StationReadOnly";
    readonly reason: string;
}, never, never>, Schema.$Record<Schema.String, Schema.Unknown>, never, never> | Schema.decodeTo<Schema.Codec<import("./errors.js").Unauthorized, {
    readonly _tag: "Unauthorized";
}, never, never>, Schema.$Record<Schema.String, Schema.Unknown>, never, never>>, never, never> | HttpApiEndpoint.HttpApiEndpoint<"preview", "POST", "/api/v1/import/preview", never, never, Schema.toCodecJson<Schema.Struct<{
    readonly adapter: Schema.Literals<readonly ["native", "radiocult", "radio.co"]>;
    readonly body: Schema.String;
}>>, never, Schema.toCodecJson<Schema.Struct<{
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
}>>, Schema.toCodecJson<Schema.decodeTo<Schema.Codec<import("./errors.js").Forbidden, {
    readonly _tag: "Forbidden";
}, never, never>, Schema.$Record<Schema.String, Schema.Unknown>, never, never> | Schema.decodeTo<Schema.Codec<import("./errors.js").NotFound, {
    readonly _tag: "NotFound";
}, never, never>, Schema.$Record<Schema.String, Schema.Unknown>, never, never> | Schema.decodeTo<Schema.Codec<import("./errors.js").StationReadOnly, {
    readonly _tag: "StationReadOnly";
    readonly reason: string;
}, never, never>, Schema.$Record<Schema.String, Schema.Unknown>, never, never> | Schema.decodeTo<Schema.Codec<import("./errors.js").Unauthorized, {
    readonly _tag: "Unauthorized";
}, never, never>, Schema.$Record<Schema.String, Schema.Unknown>, never, never>>, never, never> | HttpApiEndpoint.HttpApiEndpoint<"run", "GET", "/api/v1/import/runs/:importId", Schema.toCodecStringTree<Schema.Struct<{
    importId: Schema.refine<Uuid<ImportRun>, Schema.String>;
}>>, never, never, never, Schema.toCodecJson<Schema.Struct<{
    readonly id: Schema.refine<Uuid<ImportRun>, Schema.String>;
    readonly adapter: Schema.Literals<readonly ["native", "radiocult", "radio.co"]>;
    readonly status: Schema.Literals<readonly ["pending", "running", "completed", "failed"]>;
    readonly counts: Schema.optionalKey<Schema.NullishOr<Schema.Struct<{
        readonly tracks: Schema.Struct<{
            readonly created: Schema.Int;
            readonly updated: Schema.Int;
            readonly skipped: Schema.Int;
        }>;
        readonly playlists: Schema.Struct<{
            readonly created: Schema.Int;
            readonly updated: Schema.Int;
            readonly skipped: Schema.Int;
        }>;
        readonly shows: Schema.Struct<{
            readonly created: Schema.Int;
            readonly updated: Schema.Int;
            readonly skipped: Schema.Int;
        }>;
        readonly schedule: Schema.Struct<{
            readonly created: Schema.Int;
            readonly updated: Schema.Int;
            readonly skipped: Schema.Int;
        }>;
    }>>>;
    readonly log: Schema.$Array<Schema.String>;
    readonly createdAt: Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>;
    readonly updatedAt: Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>;
    readonly completedAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>>>;
}>>, Schema.toCodecJson<Schema.decodeTo<Schema.Codec<import("./errors.js").Forbidden, {
    readonly _tag: "Forbidden";
}, never, never>, Schema.$Record<Schema.String, Schema.Unknown>, never, never> | Schema.decodeTo<Schema.Codec<import("./errors.js").NotFound, {
    readonly _tag: "NotFound";
}, never, never>, Schema.$Record<Schema.String, Schema.Unknown>, never, never> | Schema.decodeTo<Schema.Codec<import("./errors.js").Unauthorized, {
    readonly _tag: "Unauthorized";
}, never, never>, Schema.$Record<Schema.String, Schema.Unknown>, never, never>>, never, never> | HttpApiEndpoint.HttpApiEndpoint<"runs", "GET", "/api/v1/import/runs", never, Schema.toCodecStringTree<Schema.Struct<{
    limit: Schema.optional<Schema.decodeTo<Schema.Number, Schema.String, never, never>>;
    cursor: Schema.optional<Schema.refine<import("../../types/src/index.js").PageCursor, Schema.String>>;
    q: Schema.optional<Schema.String>;
    sort: Schema.optional<Schema.refine<readonly import("./list-resource.js").SortKey<"adapter" | "completedAt" | "createdAt" | "status" | "updatedAt">[], Schema.decodeTo<Schema.$Array<Schema.String>, Schema.Union<readonly [Schema.String, Schema.$Array<Schema.String>]>, never, never>>>;
    expand: Schema.optional<Schema.refine<readonly never[], Schema.decodeTo<Schema.$Array<Schema.String>, Schema.Union<readonly [Schema.String, Schema.$Array<Schema.String>]>, never, never>>>;
    fields: Schema.optional<Schema.refine<readonly ("adapter" | "completedAt" | "counts" | "createdAt" | "id" | "log" | "status" | "updatedAt")[], Schema.decodeTo<Schema.$Array<Schema.String>, Schema.Union<readonly [Schema.String, Schema.$Array<Schema.String>]>, never, never>>>;
}>>, never, never, Schema.toCodecJson<Schema.Union<readonly [Schema.Struct<{
    readonly items: Schema.$Array<Schema.Struct<{
        readonly id: Schema.refine<Uuid<ImportRun>, Schema.String>;
    } & import("./list-resource.js").OptionalFields<{
        readonly adapter: Schema.Literals<readonly ["native", "radiocult", "radio.co"]>;
        readonly status: Schema.Literals<readonly ["pending", "running", "completed", "failed"]>;
        readonly counts: Schema.optionalKey<Schema.NullishOr<Schema.Struct<{
            readonly tracks: Schema.Struct<{
                readonly created: Schema.Int;
                readonly updated: Schema.Int;
                readonly skipped: Schema.Int;
            }>;
            readonly playlists: Schema.Struct<{
                readonly created: Schema.Int;
                readonly updated: Schema.Int;
                readonly skipped: Schema.Int;
            }>;
            readonly shows: Schema.Struct<{
                readonly created: Schema.Int;
                readonly updated: Schema.Int;
                readonly skipped: Schema.Int;
            }>;
            readonly schedule: Schema.Struct<{
                readonly created: Schema.Int;
                readonly updated: Schema.Int;
                readonly skipped: Schema.Int;
            }>;
        }>>>;
        readonly log: Schema.$Array<Schema.String>;
        readonly createdAt: Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>;
        readonly updatedAt: Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>;
        readonly completedAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>>>;
    }> & import("./list-resource.js").RelationFields<{}>>>;
    readonly nextCursor: Schema.NullOr<Schema.refine<import("../../types/src/index.js").PageCursor, Schema.String>>;
    readonly fields: Schema.$Array<Schema.Literals<readonly ("adapter" | "completedAt" | "counts" | "createdAt" | "id" | "log" | "status" | "updatedAt")[]>>;
}>, Schema.Struct<{
    readonly items: Schema.$Array<Schema.Struct<{
        readonly id: Schema.refine<Uuid<ImportRun>, Schema.String>;
        readonly adapter: Schema.Literals<readonly ["native", "radiocult", "radio.co"]>;
        readonly status: Schema.Literals<readonly ["pending", "running", "completed", "failed"]>;
        readonly counts: Schema.optionalKey<Schema.NullishOr<Schema.Struct<{
            readonly tracks: Schema.Struct<{
                readonly created: Schema.Int;
                readonly updated: Schema.Int;
                readonly skipped: Schema.Int;
            }>;
            readonly playlists: Schema.Struct<{
                readonly created: Schema.Int;
                readonly updated: Schema.Int;
                readonly skipped: Schema.Int;
            }>;
            readonly shows: Schema.Struct<{
                readonly created: Schema.Int;
                readonly updated: Schema.Int;
                readonly skipped: Schema.Int;
            }>;
            readonly schedule: Schema.Struct<{
                readonly created: Schema.Int;
                readonly updated: Schema.Int;
                readonly skipped: Schema.Int;
            }>;
        }>>>;
        readonly log: Schema.$Array<Schema.String>;
        readonly createdAt: Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>;
        readonly updatedAt: Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>;
        readonly completedAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>>>;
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
}, never, never>, Schema.$Record<Schema.String, Schema.Unknown>, never, never>>, never, never>, false> | HttpApiGroup.HttpApiGroup<"library", HttpApiEndpoint.HttpApiEndpoint<"createTrack", "POST", "/api/v1/tracks", never, never, Schema.toCodecJson<Schema.Struct<{
    readonly title: Schema.NonEmptyString;
    readonly artist: Schema.optionalKey<Schema.NullishOr<Schema.String>>;
    readonly album: Schema.optionalKey<Schema.NullishOr<Schema.String>>;
    readonly isrc: Schema.optionalKey<Schema.NullishOr<Schema.decodeTo<Schema.refine<import("../../types/src/index.js").Isrc, Schema.String>, Schema.String, never, never>>>;
    readonly label: Schema.optionalKey<Schema.NullishOr<Schema.String>>;
    readonly composer: Schema.optionalKey<Schema.NullishOr<Schema.String>>;
    readonly iswc: Schema.optionalKey<Schema.NullishOr<Schema.decodeTo<Schema.refine<import("../../types/src/index.js").Iswc, Schema.String>, Schema.String, never, never>>>;
    readonly durationMs: Schema.Int;
}>>, never, Schema.toCodecJson<Schema.Struct<{
    readonly createdAt: Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>;
    readonly updatedAt: Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>;
    readonly deletedAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>>>;
    readonly id: Schema.refine<Uuid<Track>, Schema.String>;
    readonly title: Schema.NonEmptyString;
    readonly artist: Schema.optionalKey<Schema.NullishOr<Schema.String>>;
    readonly album: Schema.optionalKey<Schema.NullishOr<Schema.String>>;
    readonly isrc: Schema.optionalKey<Schema.NullishOr<Schema.decodeTo<Schema.refine<import("../../types/src/index.js").Isrc, Schema.String>, Schema.String, never, never>>>;
    readonly label: Schema.optionalKey<Schema.NullishOr<Schema.String>>;
    readonly composer: Schema.optionalKey<Schema.NullishOr<Schema.String>>;
    readonly iswc: Schema.optionalKey<Schema.NullishOr<Schema.decodeTo<Schema.refine<import("../../types/src/index.js").Iswc, Schema.String>, Schema.String, never, never>>>;
    readonly durationMs: Schema.Int;
    readonly objectKey: Schema.refine<import("../../types/src/index.js").ObjectKey, Schema.NonEmptyString>;
    readonly contentType: Schema.refine<import("../../types/src/index.js").MediaType, Schema.String>;
    readonly bytes: Schema.Int;
    readonly uploadedAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>>>;
    readonly manifestKey: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").ObjectKey, Schema.NonEmptyString>>>;
    readonly segmentedAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>>>;
    readonly segmentError: Schema.optionalKey<Schema.NullishOr<Schema.String>>;
    readonly playCount: Schema.Int;
    readonly lastPlayedAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>>>;
    readonly uploadedBy: Schema.optionalKey<Schema.NullishOr<Schema.refine<MemberId, Schema.String>>>;
    readonly purgedAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>>>;
    readonly matchedTitle: Schema.optionalKey<Schema.NullishOr<Schema.NonEmptyString>>;
    readonly matchedArtist: Schema.optionalKey<Schema.NullishOr<Schema.String>>;
    readonly matchedAlbum: Schema.optionalKey<Schema.NullishOr<Schema.String>>;
    readonly artworkUrl: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Url, Schema.String>>>;
    readonly artworkSource: Schema.optionalKey<Schema.NullishOr<Schema.Literals<readonly ["spotify", "appleMusic", "tidal"]>>>;
    readonly spotifyId: Schema.optionalKey<Schema.NullishOr<Schema.refine<ExternalId<"spotifyTrack">, Schema.NonEmptyString>>>;
    readonly appleMusicId: Schema.optionalKey<Schema.NullishOr<Schema.refine<ExternalId<"appleMusicSong">, Schema.NonEmptyString>>>;
    readonly tidalId: Schema.optionalKey<Schema.NullishOr<Schema.refine<ExternalId<"tidalTrack">, Schema.NonEmptyString>>>;
    readonly correlation: Schema.optionalKey<Schema.NullishOr<Schema.Literals<readonly ["pending", "matched", "no-match", "rejected"]>>>;
    readonly correlatedAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>>>;
    readonly correlationAskedAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>>>;
    readonly isrcSource: Schema.optionalKey<Schema.NullishOr<Schema.Literals<readonly ["match"]>>>;
    readonly labelSource: Schema.optionalKey<Schema.NullishOr<Schema.Literals<readonly ["match"]>>>;
    readonly composerSource: Schema.optionalKey<Schema.NullishOr<Schema.Literals<readonly ["match"]>>>;
    readonly iswcSource: Schema.optionalKey<Schema.NullishOr<Schema.Literals<readonly ["match"]>>>;
    readonly tags: Schema.$Array<Schema.NonEmptyString>;
}>>, Schema.toCodecJson<Schema.decodeTo<Schema.Codec<import("./errors.js").Forbidden, {
    readonly _tag: "Forbidden";
}, never, never>, Schema.$Record<Schema.String, Schema.Unknown>, never, never> | Schema.decodeTo<Schema.Codec<import("./errors.js").NotFound, {
    readonly _tag: "NotFound";
}, never, never>, Schema.$Record<Schema.String, Schema.Unknown>, never, never> | Schema.decodeTo<Schema.Codec<import("./errors.js").StationReadOnly, {
    readonly _tag: "StationReadOnly";
    readonly reason: string;
}, never, never>, Schema.$Record<Schema.String, Schema.Unknown>, never, never> | Schema.decodeTo<Schema.Codec<import("./errors.js").Unauthorized, {
    readonly _tag: "Unauthorized";
}, never, never>, Schema.$Record<Schema.String, Schema.Unknown>, never, never>>, never, never> | HttpApiEndpoint.HttpApiEndpoint<"get", "GET", "/api/v1/tracks/:trackId", Schema.toCodecStringTree<Schema.Struct<{
    trackId: Schema.refine<Uuid<Track>, Schema.String>;
}>>, never, never, never, Schema.toCodecJson<Schema.Struct<{
    readonly createdAt: Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>;
    readonly updatedAt: Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>;
    readonly deletedAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>>>;
    readonly id: Schema.refine<Uuid<Track>, Schema.String>;
    readonly title: Schema.NonEmptyString;
    readonly artist: Schema.optionalKey<Schema.NullishOr<Schema.String>>;
    readonly album: Schema.optionalKey<Schema.NullishOr<Schema.String>>;
    readonly isrc: Schema.optionalKey<Schema.NullishOr<Schema.decodeTo<Schema.refine<import("../../types/src/index.js").Isrc, Schema.String>, Schema.String, never, never>>>;
    readonly label: Schema.optionalKey<Schema.NullishOr<Schema.String>>;
    readonly composer: Schema.optionalKey<Schema.NullishOr<Schema.String>>;
    readonly iswc: Schema.optionalKey<Schema.NullishOr<Schema.decodeTo<Schema.refine<import("../../types/src/index.js").Iswc, Schema.String>, Schema.String, never, never>>>;
    readonly durationMs: Schema.Int;
    readonly objectKey: Schema.refine<import("../../types/src/index.js").ObjectKey, Schema.NonEmptyString>;
    readonly contentType: Schema.refine<import("../../types/src/index.js").MediaType, Schema.String>;
    readonly bytes: Schema.Int;
    readonly uploadedAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>>>;
    readonly manifestKey: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").ObjectKey, Schema.NonEmptyString>>>;
    readonly segmentedAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>>>;
    readonly segmentError: Schema.optionalKey<Schema.NullishOr<Schema.String>>;
    readonly playCount: Schema.Int;
    readonly lastPlayedAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>>>;
    readonly uploadedBy: Schema.optionalKey<Schema.NullishOr<Schema.refine<MemberId, Schema.String>>>;
    readonly purgedAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>>>;
    readonly matchedTitle: Schema.optionalKey<Schema.NullishOr<Schema.NonEmptyString>>;
    readonly matchedArtist: Schema.optionalKey<Schema.NullishOr<Schema.String>>;
    readonly matchedAlbum: Schema.optionalKey<Schema.NullishOr<Schema.String>>;
    readonly artworkUrl: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Url, Schema.String>>>;
    readonly artworkSource: Schema.optionalKey<Schema.NullishOr<Schema.Literals<readonly ["spotify", "appleMusic", "tidal"]>>>;
    readonly spotifyId: Schema.optionalKey<Schema.NullishOr<Schema.refine<ExternalId<"spotifyTrack">, Schema.NonEmptyString>>>;
    readonly appleMusicId: Schema.optionalKey<Schema.NullishOr<Schema.refine<ExternalId<"appleMusicSong">, Schema.NonEmptyString>>>;
    readonly tidalId: Schema.optionalKey<Schema.NullishOr<Schema.refine<ExternalId<"tidalTrack">, Schema.NonEmptyString>>>;
    readonly correlation: Schema.optionalKey<Schema.NullishOr<Schema.Literals<readonly ["pending", "matched", "no-match", "rejected"]>>>;
    readonly correlatedAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>>>;
    readonly correlationAskedAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>>>;
    readonly isrcSource: Schema.optionalKey<Schema.NullishOr<Schema.Literals<readonly ["match"]>>>;
    readonly labelSource: Schema.optionalKey<Schema.NullishOr<Schema.Literals<readonly ["match"]>>>;
    readonly composerSource: Schema.optionalKey<Schema.NullishOr<Schema.Literals<readonly ["match"]>>>;
    readonly iswcSource: Schema.optionalKey<Schema.NullishOr<Schema.Literals<readonly ["match"]>>>;
    readonly tags: Schema.$Array<Schema.NonEmptyString>;
}>>, Schema.toCodecJson<Schema.decodeTo<Schema.Codec<import("./errors.js").Forbidden, {
    readonly _tag: "Forbidden";
}, never, never>, Schema.$Record<Schema.String, Schema.Unknown>, never, never> | Schema.decodeTo<Schema.Codec<import("./errors.js").NotFound, {
    readonly _tag: "NotFound";
}, never, never>, Schema.$Record<Schema.String, Schema.Unknown>, never, never> | Schema.decodeTo<Schema.Codec<import("./errors.js").Unauthorized, {
    readonly _tag: "Unauthorized";
}, never, never>, Schema.$Record<Schema.String, Schema.Unknown>, never, never>>, never, never> | HttpApiEndpoint.HttpApiEndpoint<"processing", "GET", "/api/v1/processing", never, Schema.toCodecStringTree<Schema.Struct<{
    limit: Schema.optional<Schema.decodeTo<Schema.Number, Schema.String, never, never>>;
    cursor: Schema.optional<Schema.refine<import("../../types/src/index.js").PageCursor, Schema.String>>;
    q: Schema.optional<Schema.String>;
    sort: Schema.optional<Schema.refine<readonly import("./list-resource.js").SortKey<"createdAt" | "title" | "updatedAt">[], Schema.decodeTo<Schema.$Array<Schema.String>, Schema.Union<readonly [Schema.String, Schema.$Array<Schema.String>]>, never, never>>>;
    expand: Schema.optional<Schema.refine<readonly never[], Schema.decodeTo<Schema.$Array<Schema.String>, Schema.Union<readonly [Schema.String, Schema.$Array<Schema.String>]>, never, never>>>;
    fields: Schema.optional<Schema.refine<readonly ("album" | "appleMusicId" | "artist" | "artworkSource" | "artworkUrl" | "bytes" | "composer" | "composerSource" | "contentType" | "correlatedAt" | "correlation" | "correlationAskedAt" | "createdAt" | "deletedAt" | "durationMs" | "id" | "isrc" | "isrcSource" | "iswc" | "iswcSource" | "label" | "labelSource" | "lastPlayedAt" | "manifestKey" | "matchedAlbum" | "matchedArtist" | "matchedTitle" | "objectKey" | "playCount" | "purgedAt" | "segmentError" | "segmentedAt" | "spotifyId" | "tags" | "tidalId" | "title" | "updatedAt" | "uploadedAt" | "uploadedBy")[], Schema.decodeTo<Schema.$Array<Schema.String>, Schema.Union<readonly [Schema.String, Schema.$Array<Schema.String>]>, never, never>>>;
}>>, never, never, Schema.toCodecJson<Schema.Union<readonly [Schema.Struct<{
    readonly items: Schema.$Array<Schema.Struct<{
        readonly id: Schema.refine<Uuid<Track>, Schema.String>;
    } & import("./list-resource.js").OptionalFields<{
        readonly createdAt: Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>;
        readonly updatedAt: Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>;
        readonly deletedAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>>>;
        readonly title: Schema.NonEmptyString;
        readonly artist: Schema.optionalKey<Schema.NullishOr<Schema.String>>;
        readonly album: Schema.optionalKey<Schema.NullishOr<Schema.String>>;
        readonly isrc: Schema.optionalKey<Schema.NullishOr<Schema.decodeTo<Schema.refine<import("../../types/src/index.js").Isrc, Schema.String>, Schema.String, never, never>>>;
        readonly label: Schema.optionalKey<Schema.NullishOr<Schema.String>>;
        readonly composer: Schema.optionalKey<Schema.NullishOr<Schema.String>>;
        readonly iswc: Schema.optionalKey<Schema.NullishOr<Schema.decodeTo<Schema.refine<import("../../types/src/index.js").Iswc, Schema.String>, Schema.String, never, never>>>;
        readonly durationMs: Schema.Int;
        readonly objectKey: Schema.refine<import("../../types/src/index.js").ObjectKey, Schema.NonEmptyString>;
        readonly contentType: Schema.refine<import("../../types/src/index.js").MediaType, Schema.String>;
        readonly bytes: Schema.Int;
        readonly uploadedAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>>>;
        readonly manifestKey: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").ObjectKey, Schema.NonEmptyString>>>;
        readonly segmentedAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>>>;
        readonly segmentError: Schema.optionalKey<Schema.NullishOr<Schema.String>>;
        readonly playCount: Schema.Int;
        readonly lastPlayedAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>>>;
        readonly uploadedBy: Schema.optionalKey<Schema.NullishOr<Schema.refine<MemberId, Schema.String>>>;
        readonly purgedAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>>>;
        readonly matchedTitle: Schema.optionalKey<Schema.NullishOr<Schema.NonEmptyString>>;
        readonly matchedArtist: Schema.optionalKey<Schema.NullishOr<Schema.String>>;
        readonly matchedAlbum: Schema.optionalKey<Schema.NullishOr<Schema.String>>;
        readonly artworkUrl: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Url, Schema.String>>>;
        readonly artworkSource: Schema.optionalKey<Schema.NullishOr<Schema.Literals<readonly ["spotify", "appleMusic", "tidal"]>>>;
        readonly spotifyId: Schema.optionalKey<Schema.NullishOr<Schema.refine<ExternalId<"spotifyTrack">, Schema.NonEmptyString>>>;
        readonly appleMusicId: Schema.optionalKey<Schema.NullishOr<Schema.refine<ExternalId<"appleMusicSong">, Schema.NonEmptyString>>>;
        readonly tidalId: Schema.optionalKey<Schema.NullishOr<Schema.refine<ExternalId<"tidalTrack">, Schema.NonEmptyString>>>;
        readonly correlation: Schema.optionalKey<Schema.NullishOr<Schema.Literals<readonly ["pending", "matched", "no-match", "rejected"]>>>;
        readonly correlatedAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>>>;
        readonly correlationAskedAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>>>;
        readonly isrcSource: Schema.optionalKey<Schema.NullishOr<Schema.Literals<readonly ["match"]>>>;
        readonly labelSource: Schema.optionalKey<Schema.NullishOr<Schema.Literals<readonly ["match"]>>>;
        readonly composerSource: Schema.optionalKey<Schema.NullishOr<Schema.Literals<readonly ["match"]>>>;
        readonly iswcSource: Schema.optionalKey<Schema.NullishOr<Schema.Literals<readonly ["match"]>>>;
        readonly tags: Schema.$Array<Schema.NonEmptyString>;
    }> & import("./list-resource.js").RelationFields<{}>>>;
    readonly nextCursor: Schema.NullOr<Schema.refine<import("../../types/src/index.js").PageCursor, Schema.String>>;
    readonly fields: Schema.$Array<Schema.Literals<readonly ("album" | "appleMusicId" | "artist" | "artworkSource" | "artworkUrl" | "bytes" | "composer" | "composerSource" | "contentType" | "correlatedAt" | "correlation" | "correlationAskedAt" | "createdAt" | "deletedAt" | "durationMs" | "id" | "isrc" | "isrcSource" | "iswc" | "iswcSource" | "label" | "labelSource" | "lastPlayedAt" | "manifestKey" | "matchedAlbum" | "matchedArtist" | "matchedTitle" | "objectKey" | "playCount" | "purgedAt" | "segmentError" | "segmentedAt" | "spotifyId" | "tags" | "tidalId" | "title" | "updatedAt" | "uploadedAt" | "uploadedBy")[]>>;
}>, Schema.Struct<{
    readonly items: Schema.$Array<Schema.Struct<{
        readonly createdAt: Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>;
        readonly updatedAt: Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>;
        readonly deletedAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>>>;
        readonly id: Schema.refine<Uuid<Track>, Schema.String>;
        readonly title: Schema.NonEmptyString;
        readonly artist: Schema.optionalKey<Schema.NullishOr<Schema.String>>;
        readonly album: Schema.optionalKey<Schema.NullishOr<Schema.String>>;
        readonly isrc: Schema.optionalKey<Schema.NullishOr<Schema.decodeTo<Schema.refine<import("../../types/src/index.js").Isrc, Schema.String>, Schema.String, never, never>>>;
        readonly label: Schema.optionalKey<Schema.NullishOr<Schema.String>>;
        readonly composer: Schema.optionalKey<Schema.NullishOr<Schema.String>>;
        readonly iswc: Schema.optionalKey<Schema.NullishOr<Schema.decodeTo<Schema.refine<import("../../types/src/index.js").Iswc, Schema.String>, Schema.String, never, never>>>;
        readonly durationMs: Schema.Int;
        readonly objectKey: Schema.refine<import("../../types/src/index.js").ObjectKey, Schema.NonEmptyString>;
        readonly contentType: Schema.refine<import("../../types/src/index.js").MediaType, Schema.String>;
        readonly bytes: Schema.Int;
        readonly uploadedAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>>>;
        readonly manifestKey: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").ObjectKey, Schema.NonEmptyString>>>;
        readonly segmentedAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>>>;
        readonly segmentError: Schema.optionalKey<Schema.NullishOr<Schema.String>>;
        readonly playCount: Schema.Int;
        readonly lastPlayedAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>>>;
        readonly uploadedBy: Schema.optionalKey<Schema.NullishOr<Schema.refine<MemberId, Schema.String>>>;
        readonly purgedAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>>>;
        readonly matchedTitle: Schema.optionalKey<Schema.NullishOr<Schema.NonEmptyString>>;
        readonly matchedArtist: Schema.optionalKey<Schema.NullishOr<Schema.String>>;
        readonly matchedAlbum: Schema.optionalKey<Schema.NullishOr<Schema.String>>;
        readonly artworkUrl: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Url, Schema.String>>>;
        readonly artworkSource: Schema.optionalKey<Schema.NullishOr<Schema.Literals<readonly ["spotify", "appleMusic", "tidal"]>>>;
        readonly spotifyId: Schema.optionalKey<Schema.NullishOr<Schema.refine<ExternalId<"spotifyTrack">, Schema.NonEmptyString>>>;
        readonly appleMusicId: Schema.optionalKey<Schema.NullishOr<Schema.refine<ExternalId<"appleMusicSong">, Schema.NonEmptyString>>>;
        readonly tidalId: Schema.optionalKey<Schema.NullishOr<Schema.refine<ExternalId<"tidalTrack">, Schema.NonEmptyString>>>;
        readonly correlation: Schema.optionalKey<Schema.NullishOr<Schema.Literals<readonly ["pending", "matched", "no-match", "rejected"]>>>;
        readonly correlatedAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>>>;
        readonly correlationAskedAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>>>;
        readonly isrcSource: Schema.optionalKey<Schema.NullishOr<Schema.Literals<readonly ["match"]>>>;
        readonly labelSource: Schema.optionalKey<Schema.NullishOr<Schema.Literals<readonly ["match"]>>>;
        readonly composerSource: Schema.optionalKey<Schema.NullishOr<Schema.Literals<readonly ["match"]>>>;
        readonly iswcSource: Schema.optionalKey<Schema.NullishOr<Schema.Literals<readonly ["match"]>>>;
        readonly tags: Schema.$Array<Schema.NonEmptyString>;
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
}, never, never>, Schema.$Record<Schema.String, Schema.Unknown>, never, never>>, never, never> | HttpApiEndpoint.HttpApiEndpoint<"rejectMatch", "POST", "/api/v1/tracks/:trackId/reject-match", Schema.toCodecStringTree<Schema.Struct<{
    trackId: Schema.refine<Uuid<Track>, Schema.String>;
}>>, never, never, never, Schema.toCodecJson<Schema.Struct<{
    readonly createdAt: Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>;
    readonly updatedAt: Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>;
    readonly deletedAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>>>;
    readonly id: Schema.refine<Uuid<Track>, Schema.String>;
    readonly title: Schema.NonEmptyString;
    readonly artist: Schema.optionalKey<Schema.NullishOr<Schema.String>>;
    readonly album: Schema.optionalKey<Schema.NullishOr<Schema.String>>;
    readonly isrc: Schema.optionalKey<Schema.NullishOr<Schema.decodeTo<Schema.refine<import("../../types/src/index.js").Isrc, Schema.String>, Schema.String, never, never>>>;
    readonly label: Schema.optionalKey<Schema.NullishOr<Schema.String>>;
    readonly composer: Schema.optionalKey<Schema.NullishOr<Schema.String>>;
    readonly iswc: Schema.optionalKey<Schema.NullishOr<Schema.decodeTo<Schema.refine<import("../../types/src/index.js").Iswc, Schema.String>, Schema.String, never, never>>>;
    readonly durationMs: Schema.Int;
    readonly objectKey: Schema.refine<import("../../types/src/index.js").ObjectKey, Schema.NonEmptyString>;
    readonly contentType: Schema.refine<import("../../types/src/index.js").MediaType, Schema.String>;
    readonly bytes: Schema.Int;
    readonly uploadedAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>>>;
    readonly manifestKey: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").ObjectKey, Schema.NonEmptyString>>>;
    readonly segmentedAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>>>;
    readonly segmentError: Schema.optionalKey<Schema.NullishOr<Schema.String>>;
    readonly playCount: Schema.Int;
    readonly lastPlayedAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>>>;
    readonly uploadedBy: Schema.optionalKey<Schema.NullishOr<Schema.refine<MemberId, Schema.String>>>;
    readonly purgedAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>>>;
    readonly matchedTitle: Schema.optionalKey<Schema.NullishOr<Schema.NonEmptyString>>;
    readonly matchedArtist: Schema.optionalKey<Schema.NullishOr<Schema.String>>;
    readonly matchedAlbum: Schema.optionalKey<Schema.NullishOr<Schema.String>>;
    readonly artworkUrl: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Url, Schema.String>>>;
    readonly artworkSource: Schema.optionalKey<Schema.NullishOr<Schema.Literals<readonly ["spotify", "appleMusic", "tidal"]>>>;
    readonly spotifyId: Schema.optionalKey<Schema.NullishOr<Schema.refine<ExternalId<"spotifyTrack">, Schema.NonEmptyString>>>;
    readonly appleMusicId: Schema.optionalKey<Schema.NullishOr<Schema.refine<ExternalId<"appleMusicSong">, Schema.NonEmptyString>>>;
    readonly tidalId: Schema.optionalKey<Schema.NullishOr<Schema.refine<ExternalId<"tidalTrack">, Schema.NonEmptyString>>>;
    readonly correlation: Schema.optionalKey<Schema.NullishOr<Schema.Literals<readonly ["pending", "matched", "no-match", "rejected"]>>>;
    readonly correlatedAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>>>;
    readonly correlationAskedAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>>>;
    readonly isrcSource: Schema.optionalKey<Schema.NullishOr<Schema.Literals<readonly ["match"]>>>;
    readonly labelSource: Schema.optionalKey<Schema.NullishOr<Schema.Literals<readonly ["match"]>>>;
    readonly composerSource: Schema.optionalKey<Schema.NullishOr<Schema.Literals<readonly ["match"]>>>;
    readonly iswcSource: Schema.optionalKey<Schema.NullishOr<Schema.Literals<readonly ["match"]>>>;
    readonly tags: Schema.$Array<Schema.NonEmptyString>;
}>>, Schema.toCodecJson<Schema.decodeTo<Schema.Codec<import("./errors.js").Conflict, {
    readonly _tag: "Conflict";
    readonly reason: "audienceImportChanged" | "audiencePlatformOverlaps" | "builtInRoleImmutable" | "historyImportNotApplied" | "historyImportNotInReview" | "historyImportRunning" | "historyImportUnanswered" | "importFileMalformed" | "importRunOpen" | "lastOwner" | "noAudioToSegment" | "oauthClientRegistrationRefused" | "playNotMatched" | "retentionItemPurged" | "roleInUse" | "roleNameTaken" | "royaltyImportRunning" | "royaltyPeriodAlreadyFiled" | "royaltySurveyRunning" | "royaltyTransitionRefused" | "secretAlreadyIssued" | "sourceKeyExists" | "tokenAlreadyRotated" | "tokenExpired" | "trackNotMatched" | "viewSlugTaken";
}, never, never>, Schema.$Record<Schema.String, Schema.Unknown>, never, never> | Schema.decodeTo<Schema.Codec<import("./errors.js").Forbidden, {
    readonly _tag: "Forbidden";
}, never, never>, Schema.$Record<Schema.String, Schema.Unknown>, never, never> | Schema.decodeTo<Schema.Codec<import("./errors.js").NotFound, {
    readonly _tag: "NotFound";
}, never, never>, Schema.$Record<Schema.String, Schema.Unknown>, never, never> | Schema.decodeTo<Schema.Codec<import("./errors.js").StationReadOnly, {
    readonly _tag: "StationReadOnly";
    readonly reason: string;
}, never, never>, Schema.$Record<Schema.String, Schema.Unknown>, never, never> | Schema.decodeTo<Schema.Codec<import("./errors.js").Unauthorized, {
    readonly _tag: "Unauthorized";
}, never, never>, Schema.$Record<Schema.String, Schema.Unknown>, never, never>>, never, never> | HttpApiEndpoint.HttpApiEndpoint<"removeTrack", "DELETE", "/api/v1/tracks/:trackId", Schema.toCodecStringTree<Schema.Struct<{
    trackId: Schema.refine<Uuid<Track>, Schema.String>;
}>>, never, never, never, Schema.toCodecJson<HttpApiSchema.NoContent>, Schema.toCodecJson<Schema.decodeTo<Schema.Codec<import("./errors.js").Forbidden, {
    readonly _tag: "Forbidden";
}, never, never>, Schema.$Record<Schema.String, Schema.Unknown>, never, never> | Schema.decodeTo<Schema.Codec<import("./errors.js").NotFound, {
    readonly _tag: "NotFound";
}, never, never>, Schema.$Record<Schema.String, Schema.Unknown>, never, never> | Schema.decodeTo<Schema.Codec<import("./errors.js").StationReadOnly, {
    readonly _tag: "StationReadOnly";
    readonly reason: string;
}, never, never>, Schema.$Record<Schema.String, Schema.Unknown>, never, never> | Schema.decodeTo<Schema.Codec<import("./errors.js").Unauthorized, {
    readonly _tag: "Unauthorized";
}, never, never>, Schema.$Record<Schema.String, Schema.Unknown>, never, never>>, never, never> | HttpApiEndpoint.HttpApiEndpoint<"resegment", "POST", "/api/v1/tracks/:trackId/segment", Schema.toCodecStringTree<Schema.Struct<{
    trackId: Schema.refine<Uuid<Track>, Schema.String>;
}>>, never, never, never, Schema.toCodecJson<Schema.Struct<{
    readonly createdAt: Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>;
    readonly updatedAt: Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>;
    readonly deletedAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>>>;
    readonly id: Schema.refine<Uuid<Track>, Schema.String>;
    readonly title: Schema.NonEmptyString;
    readonly artist: Schema.optionalKey<Schema.NullishOr<Schema.String>>;
    readonly album: Schema.optionalKey<Schema.NullishOr<Schema.String>>;
    readonly isrc: Schema.optionalKey<Schema.NullishOr<Schema.decodeTo<Schema.refine<import("../../types/src/index.js").Isrc, Schema.String>, Schema.String, never, never>>>;
    readonly label: Schema.optionalKey<Schema.NullishOr<Schema.String>>;
    readonly composer: Schema.optionalKey<Schema.NullishOr<Schema.String>>;
    readonly iswc: Schema.optionalKey<Schema.NullishOr<Schema.decodeTo<Schema.refine<import("../../types/src/index.js").Iswc, Schema.String>, Schema.String, never, never>>>;
    readonly durationMs: Schema.Int;
    readonly objectKey: Schema.refine<import("../../types/src/index.js").ObjectKey, Schema.NonEmptyString>;
    readonly contentType: Schema.refine<import("../../types/src/index.js").MediaType, Schema.String>;
    readonly bytes: Schema.Int;
    readonly uploadedAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>>>;
    readonly manifestKey: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").ObjectKey, Schema.NonEmptyString>>>;
    readonly segmentedAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>>>;
    readonly segmentError: Schema.optionalKey<Schema.NullishOr<Schema.String>>;
    readonly playCount: Schema.Int;
    readonly lastPlayedAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>>>;
    readonly uploadedBy: Schema.optionalKey<Schema.NullishOr<Schema.refine<MemberId, Schema.String>>>;
    readonly purgedAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>>>;
    readonly matchedTitle: Schema.optionalKey<Schema.NullishOr<Schema.NonEmptyString>>;
    readonly matchedArtist: Schema.optionalKey<Schema.NullishOr<Schema.String>>;
    readonly matchedAlbum: Schema.optionalKey<Schema.NullishOr<Schema.String>>;
    readonly artworkUrl: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Url, Schema.String>>>;
    readonly artworkSource: Schema.optionalKey<Schema.NullishOr<Schema.Literals<readonly ["spotify", "appleMusic", "tidal"]>>>;
    readonly spotifyId: Schema.optionalKey<Schema.NullishOr<Schema.refine<ExternalId<"spotifyTrack">, Schema.NonEmptyString>>>;
    readonly appleMusicId: Schema.optionalKey<Schema.NullishOr<Schema.refine<ExternalId<"appleMusicSong">, Schema.NonEmptyString>>>;
    readonly tidalId: Schema.optionalKey<Schema.NullishOr<Schema.refine<ExternalId<"tidalTrack">, Schema.NonEmptyString>>>;
    readonly correlation: Schema.optionalKey<Schema.NullishOr<Schema.Literals<readonly ["pending", "matched", "no-match", "rejected"]>>>;
    readonly correlatedAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>>>;
    readonly correlationAskedAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>>>;
    readonly isrcSource: Schema.optionalKey<Schema.NullishOr<Schema.Literals<readonly ["match"]>>>;
    readonly labelSource: Schema.optionalKey<Schema.NullishOr<Schema.Literals<readonly ["match"]>>>;
    readonly composerSource: Schema.optionalKey<Schema.NullishOr<Schema.Literals<readonly ["match"]>>>;
    readonly iswcSource: Schema.optionalKey<Schema.NullishOr<Schema.Literals<readonly ["match"]>>>;
    readonly tags: Schema.$Array<Schema.NonEmptyString>;
}>>, Schema.toCodecJson<Schema.decodeTo<Schema.Codec<import("./errors.js").Conflict, {
    readonly _tag: "Conflict";
    readonly reason: "audienceImportChanged" | "audiencePlatformOverlaps" | "builtInRoleImmutable" | "historyImportNotApplied" | "historyImportNotInReview" | "historyImportRunning" | "historyImportUnanswered" | "importFileMalformed" | "importRunOpen" | "lastOwner" | "noAudioToSegment" | "oauthClientRegistrationRefused" | "playNotMatched" | "retentionItemPurged" | "roleInUse" | "roleNameTaken" | "royaltyImportRunning" | "royaltyPeriodAlreadyFiled" | "royaltySurveyRunning" | "royaltyTransitionRefused" | "secretAlreadyIssued" | "sourceKeyExists" | "tokenAlreadyRotated" | "tokenExpired" | "trackNotMatched" | "viewSlugTaken";
}, never, never>, Schema.$Record<Schema.String, Schema.Unknown>, never, never> | Schema.decodeTo<Schema.Codec<import("./errors.js").Forbidden, {
    readonly _tag: "Forbidden";
}, never, never>, Schema.$Record<Schema.String, Schema.Unknown>, never, never> | Schema.decodeTo<Schema.Codec<import("./errors.js").NotFound, {
    readonly _tag: "NotFound";
}, never, never>, Schema.$Record<Schema.String, Schema.Unknown>, never, never> | Schema.decodeTo<Schema.Codec<import("./errors.js").StationReadOnly, {
    readonly _tag: "StationReadOnly";
    readonly reason: string;
}, never, never>, Schema.$Record<Schema.String, Schema.Unknown>, never, never> | Schema.decodeTo<Schema.Codec<import("./errors.js").Unauthorized, {
    readonly _tag: "Unauthorized";
}, never, never>, Schema.$Record<Schema.String, Schema.Unknown>, never, never>>, never, never> | HttpApiEndpoint.HttpApiEndpoint<"setTags", "PUT", "/api/v1/tracks/:trackId/tags", Schema.toCodecStringTree<Schema.Struct<{
    trackId: Schema.refine<Uuid<Track>, Schema.String>;
}>>, never, Schema.toCodecJson<Schema.Struct<{
    readonly tags: Schema.$Array<Schema.NonEmptyString>;
}>>, never, Schema.toCodecJson<Schema.Struct<{
    readonly createdAt: Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>;
    readonly updatedAt: Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>;
    readonly deletedAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>>>;
    readonly id: Schema.refine<Uuid<Track>, Schema.String>;
    readonly title: Schema.NonEmptyString;
    readonly artist: Schema.optionalKey<Schema.NullishOr<Schema.String>>;
    readonly album: Schema.optionalKey<Schema.NullishOr<Schema.String>>;
    readonly isrc: Schema.optionalKey<Schema.NullishOr<Schema.decodeTo<Schema.refine<import("../../types/src/index.js").Isrc, Schema.String>, Schema.String, never, never>>>;
    readonly label: Schema.optionalKey<Schema.NullishOr<Schema.String>>;
    readonly composer: Schema.optionalKey<Schema.NullishOr<Schema.String>>;
    readonly iswc: Schema.optionalKey<Schema.NullishOr<Schema.decodeTo<Schema.refine<import("../../types/src/index.js").Iswc, Schema.String>, Schema.String, never, never>>>;
    readonly durationMs: Schema.Int;
    readonly objectKey: Schema.refine<import("../../types/src/index.js").ObjectKey, Schema.NonEmptyString>;
    readonly contentType: Schema.refine<import("../../types/src/index.js").MediaType, Schema.String>;
    readonly bytes: Schema.Int;
    readonly uploadedAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>>>;
    readonly manifestKey: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").ObjectKey, Schema.NonEmptyString>>>;
    readonly segmentedAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>>>;
    readonly segmentError: Schema.optionalKey<Schema.NullishOr<Schema.String>>;
    readonly playCount: Schema.Int;
    readonly lastPlayedAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>>>;
    readonly uploadedBy: Schema.optionalKey<Schema.NullishOr<Schema.refine<MemberId, Schema.String>>>;
    readonly purgedAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>>>;
    readonly matchedTitle: Schema.optionalKey<Schema.NullishOr<Schema.NonEmptyString>>;
    readonly matchedArtist: Schema.optionalKey<Schema.NullishOr<Schema.String>>;
    readonly matchedAlbum: Schema.optionalKey<Schema.NullishOr<Schema.String>>;
    readonly artworkUrl: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Url, Schema.String>>>;
    readonly artworkSource: Schema.optionalKey<Schema.NullishOr<Schema.Literals<readonly ["spotify", "appleMusic", "tidal"]>>>;
    readonly spotifyId: Schema.optionalKey<Schema.NullishOr<Schema.refine<ExternalId<"spotifyTrack">, Schema.NonEmptyString>>>;
    readonly appleMusicId: Schema.optionalKey<Schema.NullishOr<Schema.refine<ExternalId<"appleMusicSong">, Schema.NonEmptyString>>>;
    readonly tidalId: Schema.optionalKey<Schema.NullishOr<Schema.refine<ExternalId<"tidalTrack">, Schema.NonEmptyString>>>;
    readonly correlation: Schema.optionalKey<Schema.NullishOr<Schema.Literals<readonly ["pending", "matched", "no-match", "rejected"]>>>;
    readonly correlatedAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>>>;
    readonly correlationAskedAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>>>;
    readonly isrcSource: Schema.optionalKey<Schema.NullishOr<Schema.Literals<readonly ["match"]>>>;
    readonly labelSource: Schema.optionalKey<Schema.NullishOr<Schema.Literals<readonly ["match"]>>>;
    readonly composerSource: Schema.optionalKey<Schema.NullishOr<Schema.Literals<readonly ["match"]>>>;
    readonly iswcSource: Schema.optionalKey<Schema.NullishOr<Schema.Literals<readonly ["match"]>>>;
    readonly tags: Schema.$Array<Schema.NonEmptyString>;
}>>, Schema.toCodecJson<Schema.decodeTo<Schema.Codec<import("./errors.js").Forbidden, {
    readonly _tag: "Forbidden";
}, never, never>, Schema.$Record<Schema.String, Schema.Unknown>, never, never> | Schema.decodeTo<Schema.Codec<import("./errors.js").NotFound, {
    readonly _tag: "NotFound";
}, never, never>, Schema.$Record<Schema.String, Schema.Unknown>, never, never> | Schema.decodeTo<Schema.Codec<import("./errors.js").StationReadOnly, {
    readonly _tag: "StationReadOnly";
    readonly reason: string;
}, never, never>, Schema.$Record<Schema.String, Schema.Unknown>, never, never> | Schema.decodeTo<Schema.Codec<import("./errors.js").Unauthorized, {
    readonly _tag: "Unauthorized";
}, never, never>, Schema.$Record<Schema.String, Schema.Unknown>, never, never>>, never, never> | HttpApiEndpoint.HttpApiEndpoint<"tags", "GET", "/api/v1/tags", never, Schema.toCodecStringTree<Schema.Struct<{
    limit: Schema.optional<Schema.decodeTo<Schema.Number, Schema.String, never, never>>;
    cursor: Schema.optional<Schema.refine<import("../../types/src/index.js").PageCursor, Schema.String>>;
    q: Schema.optional<Schema.String>;
    sort: Schema.optional<Schema.refine<readonly import("./list-resource.js").SortKey<"createdAt" | "name" | "updatedAt">[], Schema.decodeTo<Schema.$Array<Schema.String>, Schema.Union<readonly [Schema.String, Schema.$Array<Schema.String>]>, never, never>>>;
    expand: Schema.optional<Schema.refine<readonly never[], Schema.decodeTo<Schema.$Array<Schema.String>, Schema.Union<readonly [Schema.String, Schema.$Array<Schema.String>]>, never, never>>>;
    fields: Schema.optional<Schema.refine<readonly ("createdAt" | "deletedAt" | "id" | "name" | "updatedAt")[], Schema.decodeTo<Schema.$Array<Schema.String>, Schema.Union<readonly [Schema.String, Schema.$Array<Schema.String>]>, never, never>>>;
    since: Schema.optional<Schema.compose<Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>, Schema.String>>;
}>>, never, never, Schema.toCodecJson<Schema.Union<readonly [Schema.Struct<{
    readonly items: Schema.$Array<Schema.Struct<{
        readonly id: Schema.refine<Uuid<import("../../db/src/index.js").Tag>, Schema.String>;
    } & import("./list-resource.js").OptionalFields<{
        readonly createdAt: Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>;
        readonly updatedAt: Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>;
        readonly deletedAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>>>;
        readonly name: Schema.NonEmptyString;
    }> & import("./list-resource.js").RelationFields<{}>>>;
    readonly nextCursor: Schema.NullOr<Schema.refine<import("../../types/src/index.js").PageCursor, Schema.String>>;
    readonly fields: Schema.$Array<Schema.Literals<readonly ("createdAt" | "deletedAt" | "id" | "name" | "updatedAt")[]>>;
}>, Schema.Struct<{
    readonly items: Schema.$Array<Schema.Struct<{
        readonly createdAt: Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>;
        readonly updatedAt: Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>;
        readonly deletedAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>>>;
        readonly id: Schema.refine<Uuid<import("../../db/src/index.js").Tag>, Schema.String>;
        readonly name: Schema.NonEmptyString;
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
}, never, never>, Schema.$Record<Schema.String, Schema.Unknown>, never, never>>, never, never> | HttpApiEndpoint.HttpApiEndpoint<"tracks", "GET", "/api/v1/tracks", never, Schema.toCodecStringTree<Schema.Struct<{
    limit: Schema.optional<Schema.decodeTo<Schema.Number, Schema.String, never, never>>;
    cursor: Schema.optional<Schema.refine<import("../../types/src/index.js").PageCursor, Schema.String>>;
    q: Schema.optional<Schema.String>;
    sort: Schema.optional<Schema.refine<readonly import("./list-resource.js").SortKey<"createdAt" | "durationMs" | "playCount" | "title" | "updatedAt">[], Schema.decodeTo<Schema.$Array<Schema.String>, Schema.Union<readonly [Schema.String, Schema.$Array<Schema.String>]>, never, never>>>;
    expand: Schema.optional<Schema.refine<readonly "uploader"[], Schema.decodeTo<Schema.$Array<Schema.String>, Schema.Union<readonly [Schema.String, Schema.$Array<Schema.String>]>, never, never>>>;
    fields: Schema.optional<Schema.refine<readonly ("album" | "appleMusicId" | "artist" | "artworkSource" | "artworkUrl" | "bytes" | "composer" | "composerSource" | "contentType" | "correlatedAt" | "correlation" | "correlationAskedAt" | "createdAt" | "deletedAt" | "durationMs" | "id" | "isrc" | "isrcSource" | "iswc" | "iswcSource" | "label" | "labelSource" | "lastPlayedAt" | "manifestKey" | "matchedAlbum" | "matchedArtist" | "matchedTitle" | "objectKey" | "playCount" | "purgedAt" | "segmentError" | "segmentedAt" | "spotifyId" | "tags" | "tidalId" | "title" | "updatedAt" | "uploadedAt" | "uploadedBy")[], Schema.decodeTo<Schema.$Array<Schema.String>, Schema.Union<readonly [Schema.String, Schema.$Array<Schema.String>]>, never, never>>>;
    since: Schema.optional<Schema.compose<Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>, Schema.String>>;
    search: Schema.optional<Schema.String>;
    tag: Schema.optional<Schema.$Array<Schema.String>>;
    view: Schema.optional<Schema.Union<readonly [Schema.refine<Uuid<SavedView>, Schema.String>, Schema.refine<import("../../types/src/index.js").Slug<SavedView>, Schema.String>]>>;
}>>, never, never, Schema.toCodecJson<Schema.Union<readonly [Schema.Struct<{
    readonly items: Schema.$Array<Schema.Struct<{
        readonly id: Schema.refine<Uuid<Track>, Schema.String>;
    } & import("./list-resource.js").OptionalFields<{
        readonly createdAt: Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>;
        readonly updatedAt: Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>;
        readonly deletedAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>>>;
        readonly title: Schema.NonEmptyString;
        readonly artist: Schema.optionalKey<Schema.NullishOr<Schema.String>>;
        readonly album: Schema.optionalKey<Schema.NullishOr<Schema.String>>;
        readonly isrc: Schema.optionalKey<Schema.NullishOr<Schema.decodeTo<Schema.refine<import("../../types/src/index.js").Isrc, Schema.String>, Schema.String, never, never>>>;
        readonly label: Schema.optionalKey<Schema.NullishOr<Schema.String>>;
        readonly composer: Schema.optionalKey<Schema.NullishOr<Schema.String>>;
        readonly iswc: Schema.optionalKey<Schema.NullishOr<Schema.decodeTo<Schema.refine<import("../../types/src/index.js").Iswc, Schema.String>, Schema.String, never, never>>>;
        readonly durationMs: Schema.Int;
        readonly objectKey: Schema.refine<import("../../types/src/index.js").ObjectKey, Schema.NonEmptyString>;
        readonly contentType: Schema.refine<import("../../types/src/index.js").MediaType, Schema.String>;
        readonly bytes: Schema.Int;
        readonly uploadedAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>>>;
        readonly manifestKey: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").ObjectKey, Schema.NonEmptyString>>>;
        readonly segmentedAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>>>;
        readonly segmentError: Schema.optionalKey<Schema.NullishOr<Schema.String>>;
        readonly playCount: Schema.Int;
        readonly lastPlayedAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>>>;
        readonly uploadedBy: Schema.optionalKey<Schema.NullishOr<Schema.refine<MemberId, Schema.String>>>;
        readonly purgedAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>>>;
        readonly matchedTitle: Schema.optionalKey<Schema.NullishOr<Schema.NonEmptyString>>;
        readonly matchedArtist: Schema.optionalKey<Schema.NullishOr<Schema.String>>;
        readonly matchedAlbum: Schema.optionalKey<Schema.NullishOr<Schema.String>>;
        readonly artworkUrl: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Url, Schema.String>>>;
        readonly artworkSource: Schema.optionalKey<Schema.NullishOr<Schema.Literals<readonly ["spotify", "appleMusic", "tidal"]>>>;
        readonly spotifyId: Schema.optionalKey<Schema.NullishOr<Schema.refine<ExternalId<"spotifyTrack">, Schema.NonEmptyString>>>;
        readonly appleMusicId: Schema.optionalKey<Schema.NullishOr<Schema.refine<ExternalId<"appleMusicSong">, Schema.NonEmptyString>>>;
        readonly tidalId: Schema.optionalKey<Schema.NullishOr<Schema.refine<ExternalId<"tidalTrack">, Schema.NonEmptyString>>>;
        readonly correlation: Schema.optionalKey<Schema.NullishOr<Schema.Literals<readonly ["pending", "matched", "no-match", "rejected"]>>>;
        readonly correlatedAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>>>;
        readonly correlationAskedAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>>>;
        readonly isrcSource: Schema.optionalKey<Schema.NullishOr<Schema.Literals<readonly ["match"]>>>;
        readonly labelSource: Schema.optionalKey<Schema.NullishOr<Schema.Literals<readonly ["match"]>>>;
        readonly composerSource: Schema.optionalKey<Schema.NullishOr<Schema.Literals<readonly ["match"]>>>;
        readonly iswcSource: Schema.optionalKey<Schema.NullishOr<Schema.Literals<readonly ["match"]>>>;
        readonly tags: Schema.$Array<Schema.NonEmptyString>;
    }> & import("./list-resource.js").RelationFields<{
        readonly uploader: import("./list-resource.js").Relation<"uploadedBy", Schema.Struct<{
            readonly id: Schema.refine<MemberId, Schema.String>;
            readonly name: Schema.String;
            readonly email: Schema.refine<import("../../types/src/index.js").Email, Schema.String>;
            readonly displayName: Schema.optionalKey<Schema.NullishOr<Schema.String>>;
        }>>;
    }>>>;
    readonly nextCursor: Schema.NullOr<Schema.refine<import("../../types/src/index.js").PageCursor, Schema.String>>;
    readonly fields: Schema.$Array<Schema.Literals<readonly ("album" | "appleMusicId" | "artist" | "artworkSource" | "artworkUrl" | "bytes" | "composer" | "composerSource" | "contentType" | "correlatedAt" | "correlation" | "correlationAskedAt" | "createdAt" | "deletedAt" | "durationMs" | "id" | "isrc" | "isrcSource" | "iswc" | "iswcSource" | "label" | "labelSource" | "lastPlayedAt" | "manifestKey" | "matchedAlbum" | "matchedArtist" | "matchedTitle" | "objectKey" | "playCount" | "purgedAt" | "segmentError" | "segmentedAt" | "spotifyId" | "tags" | "tidalId" | "title" | "updatedAt" | "uploadedAt" | "uploadedBy")[]>>;
}>, Schema.Struct<{
    readonly items: Schema.$Array<Schema.Struct<{
        readonly createdAt: Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>;
        readonly updatedAt: Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>;
        readonly deletedAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>>>;
        readonly id: Schema.refine<Uuid<Track>, Schema.String>;
        readonly title: Schema.NonEmptyString;
        readonly artist: Schema.optionalKey<Schema.NullishOr<Schema.String>>;
        readonly album: Schema.optionalKey<Schema.NullishOr<Schema.String>>;
        readonly isrc: Schema.optionalKey<Schema.NullishOr<Schema.decodeTo<Schema.refine<import("../../types/src/index.js").Isrc, Schema.String>, Schema.String, never, never>>>;
        readonly label: Schema.optionalKey<Schema.NullishOr<Schema.String>>;
        readonly composer: Schema.optionalKey<Schema.NullishOr<Schema.String>>;
        readonly iswc: Schema.optionalKey<Schema.NullishOr<Schema.decodeTo<Schema.refine<import("../../types/src/index.js").Iswc, Schema.String>, Schema.String, never, never>>>;
        readonly durationMs: Schema.Int;
        readonly objectKey: Schema.refine<import("../../types/src/index.js").ObjectKey, Schema.NonEmptyString>;
        readonly contentType: Schema.refine<import("../../types/src/index.js").MediaType, Schema.String>;
        readonly bytes: Schema.Int;
        readonly uploadedAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>>>;
        readonly manifestKey: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").ObjectKey, Schema.NonEmptyString>>>;
        readonly segmentedAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>>>;
        readonly segmentError: Schema.optionalKey<Schema.NullishOr<Schema.String>>;
        readonly playCount: Schema.Int;
        readonly lastPlayedAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>>>;
        readonly uploadedBy: Schema.optionalKey<Schema.NullishOr<Schema.refine<MemberId, Schema.String>>>;
        readonly purgedAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>>>;
        readonly matchedTitle: Schema.optionalKey<Schema.NullishOr<Schema.NonEmptyString>>;
        readonly matchedArtist: Schema.optionalKey<Schema.NullishOr<Schema.String>>;
        readonly matchedAlbum: Schema.optionalKey<Schema.NullishOr<Schema.String>>;
        readonly artworkUrl: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Url, Schema.String>>>;
        readonly artworkSource: Schema.optionalKey<Schema.NullishOr<Schema.Literals<readonly ["spotify", "appleMusic", "tidal"]>>>;
        readonly spotifyId: Schema.optionalKey<Schema.NullishOr<Schema.refine<ExternalId<"spotifyTrack">, Schema.NonEmptyString>>>;
        readonly appleMusicId: Schema.optionalKey<Schema.NullishOr<Schema.refine<ExternalId<"appleMusicSong">, Schema.NonEmptyString>>>;
        readonly tidalId: Schema.optionalKey<Schema.NullishOr<Schema.refine<ExternalId<"tidalTrack">, Schema.NonEmptyString>>>;
        readonly correlation: Schema.optionalKey<Schema.NullishOr<Schema.Literals<readonly ["pending", "matched", "no-match", "rejected"]>>>;
        readonly correlatedAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>>>;
        readonly correlationAskedAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>>>;
        readonly isrcSource: Schema.optionalKey<Schema.NullishOr<Schema.Literals<readonly ["match"]>>>;
        readonly labelSource: Schema.optionalKey<Schema.NullishOr<Schema.Literals<readonly ["match"]>>>;
        readonly composerSource: Schema.optionalKey<Schema.NullishOr<Schema.Literals<readonly ["match"]>>>;
        readonly iswcSource: Schema.optionalKey<Schema.NullishOr<Schema.Literals<readonly ["match"]>>>;
        readonly tags: Schema.$Array<Schema.NonEmptyString>;
        readonly uploader: Schema.optionalKey<Schema.NullOr<Schema.Struct<{
            readonly id: Schema.refine<MemberId, Schema.String>;
            readonly name: Schema.String;
            readonly email: Schema.refine<import("../../types/src/index.js").Email, Schema.String>;
            readonly displayName: Schema.optionalKey<Schema.NullishOr<Schema.String>>;
        }>>>;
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
}, never, never>, Schema.$Record<Schema.String, Schema.Unknown>, never, never>>, never, never> | HttpApiEndpoint.HttpApiEndpoint<"updateTrack", "PATCH", "/api/v1/tracks/:trackId", Schema.toCodecStringTree<Schema.Struct<{
    trackId: Schema.refine<Uuid<Track>, Schema.String>;
}>>, never, Schema.toCodecJson<Schema.Struct<{
    readonly title: Schema.optionalKey<Schema.NonEmptyString>;
    readonly artist: Schema.optionalKey<Schema.optionalKey<Schema.NullishOr<Schema.String>>>;
    readonly album: Schema.optionalKey<Schema.optionalKey<Schema.NullishOr<Schema.String>>>;
    readonly isrc: Schema.optionalKey<Schema.optionalKey<Schema.NullishOr<Schema.decodeTo<Schema.refine<import("../../types/src/index.js").Isrc, Schema.String>, Schema.String, never, never>>>>;
    readonly label: Schema.optionalKey<Schema.optionalKey<Schema.NullishOr<Schema.String>>>;
    readonly composer: Schema.optionalKey<Schema.optionalKey<Schema.NullishOr<Schema.String>>>;
    readonly iswc: Schema.optionalKey<Schema.optionalKey<Schema.NullishOr<Schema.decodeTo<Schema.refine<import("../../types/src/index.js").Iswc, Schema.String>, Schema.String, never, never>>>>;
    readonly durationMs: Schema.optionalKey<Schema.Int>;
}>>, never, Schema.toCodecJson<Schema.Struct<{
    readonly createdAt: Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>;
    readonly updatedAt: Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>;
    readonly deletedAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>>>;
    readonly id: Schema.refine<Uuid<Track>, Schema.String>;
    readonly title: Schema.NonEmptyString;
    readonly artist: Schema.optionalKey<Schema.NullishOr<Schema.String>>;
    readonly album: Schema.optionalKey<Schema.NullishOr<Schema.String>>;
    readonly isrc: Schema.optionalKey<Schema.NullishOr<Schema.decodeTo<Schema.refine<import("../../types/src/index.js").Isrc, Schema.String>, Schema.String, never, never>>>;
    readonly label: Schema.optionalKey<Schema.NullishOr<Schema.String>>;
    readonly composer: Schema.optionalKey<Schema.NullishOr<Schema.String>>;
    readonly iswc: Schema.optionalKey<Schema.NullishOr<Schema.decodeTo<Schema.refine<import("../../types/src/index.js").Iswc, Schema.String>, Schema.String, never, never>>>;
    readonly durationMs: Schema.Int;
    readonly objectKey: Schema.refine<import("../../types/src/index.js").ObjectKey, Schema.NonEmptyString>;
    readonly contentType: Schema.refine<import("../../types/src/index.js").MediaType, Schema.String>;
    readonly bytes: Schema.Int;
    readonly uploadedAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>>>;
    readonly manifestKey: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").ObjectKey, Schema.NonEmptyString>>>;
    readonly segmentedAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>>>;
    readonly segmentError: Schema.optionalKey<Schema.NullishOr<Schema.String>>;
    readonly playCount: Schema.Int;
    readonly lastPlayedAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>>>;
    readonly uploadedBy: Schema.optionalKey<Schema.NullishOr<Schema.refine<MemberId, Schema.String>>>;
    readonly purgedAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>>>;
    readonly matchedTitle: Schema.optionalKey<Schema.NullishOr<Schema.NonEmptyString>>;
    readonly matchedArtist: Schema.optionalKey<Schema.NullishOr<Schema.String>>;
    readonly matchedAlbum: Schema.optionalKey<Schema.NullishOr<Schema.String>>;
    readonly artworkUrl: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Url, Schema.String>>>;
    readonly artworkSource: Schema.optionalKey<Schema.NullishOr<Schema.Literals<readonly ["spotify", "appleMusic", "tidal"]>>>;
    readonly spotifyId: Schema.optionalKey<Schema.NullishOr<Schema.refine<ExternalId<"spotifyTrack">, Schema.NonEmptyString>>>;
    readonly appleMusicId: Schema.optionalKey<Schema.NullishOr<Schema.refine<ExternalId<"appleMusicSong">, Schema.NonEmptyString>>>;
    readonly tidalId: Schema.optionalKey<Schema.NullishOr<Schema.refine<ExternalId<"tidalTrack">, Schema.NonEmptyString>>>;
    readonly correlation: Schema.optionalKey<Schema.NullishOr<Schema.Literals<readonly ["pending", "matched", "no-match", "rejected"]>>>;
    readonly correlatedAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>>>;
    readonly correlationAskedAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>>>;
    readonly isrcSource: Schema.optionalKey<Schema.NullishOr<Schema.Literals<readonly ["match"]>>>;
    readonly labelSource: Schema.optionalKey<Schema.NullishOr<Schema.Literals<readonly ["match"]>>>;
    readonly composerSource: Schema.optionalKey<Schema.NullishOr<Schema.Literals<readonly ["match"]>>>;
    readonly iswcSource: Schema.optionalKey<Schema.NullishOr<Schema.Literals<readonly ["match"]>>>;
    readonly tags: Schema.$Array<Schema.NonEmptyString>;
}>>, Schema.toCodecJson<Schema.decodeTo<Schema.Codec<import("./errors.js").Forbidden, {
    readonly _tag: "Forbidden";
}, never, never>, Schema.$Record<Schema.String, Schema.Unknown>, never, never> | Schema.decodeTo<Schema.Codec<import("./errors.js").NotFound, {
    readonly _tag: "NotFound";
}, never, never>, Schema.$Record<Schema.String, Schema.Unknown>, never, never> | Schema.decodeTo<Schema.Codec<import("./errors.js").StationReadOnly, {
    readonly _tag: "StationReadOnly";
    readonly reason: string;
}, never, never>, Schema.$Record<Schema.String, Schema.Unknown>, never, never> | Schema.decodeTo<Schema.Codec<import("./errors.js").Unauthorized, {
    readonly _tag: "Unauthorized";
}, never, never>, Schema.$Record<Schema.String, Schema.Unknown>, never, never>>, never, never>, false> | HttpApiGroup.HttpApiGroup<"liveGrants", HttpApiEndpoint.HttpApiEndpoint<"list", "GET", "/api/v1/live-grants", never, Schema.toCodecStringTree<Schema.Struct<{
    limit: Schema.optional<Schema.decodeTo<Schema.Number, Schema.String, never, never>>;
    cursor: Schema.optional<Schema.refine<import("../../types/src/index.js").PageCursor, Schema.String>>;
    q: Schema.optional<Schema.String>;
    sort: Schema.optional<Schema.refine<readonly import("./list-resource.js").SortKey<"capability" | "granted" | "role">[], Schema.decodeTo<Schema.$Array<Schema.String>, Schema.Union<readonly [Schema.String, Schema.$Array<Schema.String>]>, never, never>>>;
    expand: Schema.optional<Schema.refine<readonly never[], Schema.decodeTo<Schema.$Array<Schema.String>, Schema.Union<readonly [Schema.String, Schema.$Array<Schema.String>]>, never, never>>>;
    fields: Schema.optional<Schema.refine<readonly ("capability" | "granted" | "id" | "role")[], Schema.decodeTo<Schema.$Array<Schema.String>, Schema.Union<readonly [Schema.String, Schema.$Array<Schema.String>]>, never, never>>>;
}>>, never, never, Schema.toCodecJson<Schema.Union<readonly [Schema.Struct<{
    readonly items: Schema.$Array<Schema.Struct<{
        readonly id: Schema.refine<import("../../db/src/index.js").LiveGrantKey, Schema.String>;
    } & import("./list-resource.js").OptionalFields<{
        readonly role: Schema.Union<readonly [Schema.Literals<readonly ["owner", "manager", "dj", "observer", "guest"]>, Schema.refine<import("../../db/src/index.js").CustomRoleName, Schema.String>]>;
        readonly capability: Schema.Literals<readonly ["go-live-anytime", "go-live-when-clear", "override-backup", "override-scheduled", "kick", "takeover"]>;
        readonly granted: Schema.Boolean;
    }> & import("./list-resource.js").RelationFields<{}>>>;
    readonly nextCursor: Schema.NullOr<Schema.refine<import("../../types/src/index.js").PageCursor, Schema.String>>;
    readonly fields: Schema.$Array<Schema.Literals<readonly ("capability" | "granted" | "id" | "role")[]>>;
}>, Schema.Struct<{
    readonly items: Schema.$Array<Schema.Struct<{
        readonly id: Schema.refine<import("../../db/src/index.js").LiveGrantKey, Schema.String>;
        readonly role: Schema.Union<readonly [Schema.Literals<readonly ["owner", "manager", "dj", "observer", "guest"]>, Schema.refine<import("../../db/src/index.js").CustomRoleName, Schema.String>]>;
        readonly capability: Schema.Literals<readonly ["go-live-anytime", "go-live-when-clear", "override-backup", "override-scheduled", "kick", "takeover"]>;
        readonly granted: Schema.Boolean;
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
}, never, never>, Schema.$Record<Schema.String, Schema.Unknown>, never, never>>, never, never> | HttpApiEndpoint.HttpApiEndpoint<"update", "PATCH", "/api/v1/live-grants", never, never, Schema.toCodecJson<Schema.Struct<{
    readonly role: Schema.Union<readonly [Schema.Literals<readonly ["owner", "manager", "dj", "observer", "guest"]>, Schema.refine<import("../../db/src/index.js").CustomRoleName, Schema.String>]>;
    readonly capability: Schema.Literals<readonly ["go-live-anytime", "go-live-when-clear", "override-backup", "override-scheduled", "kick", "takeover"]>;
    readonly granted: Schema.Boolean;
}>>, never, Schema.toCodecJson<Schema.Struct<{
    readonly id: Schema.refine<import("../../db/src/index.js").LiveGrantKey, Schema.String>;
    readonly role: Schema.Union<readonly [Schema.Literals<readonly ["owner", "manager", "dj", "observer", "guest"]>, Schema.refine<import("../../db/src/index.js").CustomRoleName, Schema.String>]>;
    readonly capability: Schema.Literals<readonly ["go-live-anytime", "go-live-when-clear", "override-backup", "override-scheduled", "kick", "takeover"]>;
    readonly granted: Schema.Boolean;
}>>, Schema.toCodecJson<Schema.decodeTo<Schema.Codec<import("./errors.js").BadRequest, {
    readonly _tag: "BadRequest";
    readonly reason: "boundUnreadable" | "creditHeldByTrack" | "cursorDisagreesWithQuery" | "cursorMalformed" | "historyFileEmpty" | "notFilterable" | "notSortable" | "periodIncomplete" | "periodInverted" | "periodTooLong" | "preferenceMalformed" | "royaltyEmailNotAllowed" | "royaltyTransportNotOffered" | "royaltyTransportNotTestable" | "spanTooLong" | "unknownView" | "viewKindImmutable";
}, never, never>, Schema.$Record<Schema.String, Schema.Unknown>, never, never> | Schema.decodeTo<Schema.Codec<import("./errors.js").Conflict, {
    readonly _tag: "Conflict";
    readonly reason: "audienceImportChanged" | "audiencePlatformOverlaps" | "builtInRoleImmutable" | "historyImportNotApplied" | "historyImportNotInReview" | "historyImportRunning" | "historyImportUnanswered" | "importFileMalformed" | "importRunOpen" | "lastOwner" | "noAudioToSegment" | "oauthClientRegistrationRefused" | "playNotMatched" | "retentionItemPurged" | "roleInUse" | "roleNameTaken" | "royaltyImportRunning" | "royaltyPeriodAlreadyFiled" | "royaltySurveyRunning" | "royaltyTransitionRefused" | "secretAlreadyIssued" | "sourceKeyExists" | "tokenAlreadyRotated" | "tokenExpired" | "trackNotMatched" | "viewSlugTaken";
}, never, never>, Schema.$Record<Schema.String, Schema.Unknown>, never, never> | Schema.decodeTo<Schema.Codec<import("./errors.js").Forbidden, {
    readonly _tag: "Forbidden";
}, never, never>, Schema.$Record<Schema.String, Schema.Unknown>, never, never> | Schema.decodeTo<Schema.Codec<import("./errors.js").NotFound, {
    readonly _tag: "NotFound";
}, never, never>, Schema.$Record<Schema.String, Schema.Unknown>, never, never> | Schema.decodeTo<Schema.Codec<import("./errors.js").StationReadOnly, {
    readonly _tag: "StationReadOnly";
    readonly reason: string;
}, never, never>, Schema.$Record<Schema.String, Schema.Unknown>, never, never> | Schema.decodeTo<Schema.Codec<import("./errors.js").Unauthorized, {
    readonly _tag: "Unauthorized";
}, never, never>, Schema.$Record<Schema.String, Schema.Unknown>, never, never>>, never, never>, false> | HttpApiGroup.HttpApiGroup<"playExports", HttpApiEndpoint.HttpApiEndpoint<"create", "POST", "/api/v1/plays/exports", never, never, Schema.toCodecJson<Schema.Struct<{
    readonly from: Schema.optional<Schema.String>;
    readonly to: Schema.optional<Schema.String>;
}>>, never, Schema.toCodecJson<Schema.Struct<{
    readonly createdAt: Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>;
    readonly updatedAt: Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>;
    readonly deletedAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>>>;
    readonly id: Schema.refine<Uuid<import("../../db/src/index.js").PlayExport>, Schema.String>;
    readonly stationId: Schema.refine<Uuid<import("../../db/src/index.js").Station>, Schema.String>;
    readonly ownedBy: Schema.NullOr<Schema.refine<MemberId, Schema.String>>;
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
}, never, never>, Schema.$Record<Schema.String, Schema.Unknown>, never, never>>, never, never> | HttpApiEndpoint.HttpApiEndpoint<"get", "GET", "/api/v1/plays/exports/:exportId", Schema.toCodecStringTree<Schema.Struct<{
    exportId: Schema.refine<Uuid<import("../../db/src/index.js").PlayExport>, Schema.String>;
}>>, never, never, never, Schema.toCodecJson<Schema.Struct<{
    readonly createdAt: Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>;
    readonly updatedAt: Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>;
    readonly deletedAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>>>;
    readonly id: Schema.refine<Uuid<import("../../db/src/index.js").PlayExport>, Schema.String>;
    readonly stationId: Schema.refine<Uuid<import("../../db/src/index.js").Station>, Schema.String>;
    readonly ownedBy: Schema.NullOr<Schema.refine<MemberId, Schema.String>>;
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
}, never, never>, Schema.$Record<Schema.String, Schema.Unknown>, never, never>>, never, never> | HttpApiEndpoint.HttpApiEndpoint<"list", "GET", "/api/v1/plays/exports", never, Schema.toCodecStringTree<Schema.Struct<{
    limit: Schema.optional<Schema.decodeTo<Schema.Number, Schema.String, never, never>>;
    cursor: Schema.optional<Schema.refine<import("../../types/src/index.js").PageCursor, Schema.String>>;
    q: Schema.optional<Schema.String>;
    sort: Schema.optional<Schema.refine<readonly import("./list-resource.js").SortKey<"createdAt" | "updatedAt">[], Schema.decodeTo<Schema.$Array<Schema.String>, Schema.Union<readonly [Schema.String, Schema.$Array<Schema.String>]>, never, never>>>;
    expand: Schema.optional<Schema.refine<readonly never[], Schema.decodeTo<Schema.$Array<Schema.String>, Schema.Union<readonly [Schema.String, Schema.$Array<Schema.String>]>, never, never>>>;
    fields: Schema.optional<Schema.refine<readonly ("createdAt" | "deletedAt" | "downloadPath" | "endsBefore" | "expiresAt" | "from" | "id" | "ownedBy" | "playCount" | "sizeBytes" | "startsAt" | "stationId" | "status" | "to" | "updatedAt")[], Schema.decodeTo<Schema.$Array<Schema.String>, Schema.Union<readonly [Schema.String, Schema.$Array<Schema.String>]>, never, never>>>;
}>>, never, never, Schema.toCodecJson<Schema.Union<readonly [Schema.Struct<{
    readonly items: Schema.$Array<Schema.Struct<{
        readonly id: Schema.refine<Uuid<import("../../db/src/index.js").PlayExport>, Schema.String>;
    } & import("./list-resource.js").OptionalFields<{
        readonly createdAt: Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>;
        readonly updatedAt: Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>;
        readonly deletedAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>>>;
        readonly stationId: Schema.refine<Uuid<import("../../db/src/index.js").Station>, Schema.String>;
        readonly ownedBy: Schema.NullOr<Schema.refine<MemberId, Schema.String>>;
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
        readonly id: Schema.refine<Uuid<import("../../db/src/index.js").PlayExport>, Schema.String>;
        readonly stationId: Schema.refine<Uuid<import("../../db/src/index.js").Station>, Schema.String>;
        readonly ownedBy: Schema.NullOr<Schema.refine<MemberId, Schema.String>>;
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
}, never, never>, Schema.$Record<Schema.String, Schema.Unknown>, never, never>>, never, never> | HttpApiEndpoint.HttpApiEndpoint<"remove", "DELETE", "/api/v1/plays/exports/:exportId", Schema.toCodecStringTree<Schema.Struct<{
    exportId: Schema.refine<Uuid<import("../../db/src/index.js").PlayExport>, Schema.String>;
}>>, never, never, never, Schema.toCodecJson<HttpApiSchema.NoContent>, Schema.toCodecJson<Schema.decodeTo<Schema.Codec<import("./errors.js").Forbidden, {
    readonly _tag: "Forbidden";
}, never, never>, Schema.$Record<Schema.String, Schema.Unknown>, never, never> | Schema.decodeTo<Schema.Codec<import("./errors.js").NotFound, {
    readonly _tag: "NotFound";
}, never, never>, Schema.$Record<Schema.String, Schema.Unknown>, never, never> | Schema.decodeTo<Schema.Codec<import("./errors.js").Unauthorized, {
    readonly _tag: "Unauthorized";
}, never, never>, Schema.$Record<Schema.String, Schema.Unknown>, never, never>>, never, never>, false> | HttpApiGroup.HttpApiGroup<"playlists", HttpApiEndpoint.HttpApiEndpoint<"create", "POST", "/api/v1/playlists", never, never, Schema.toCodecJson<Schema.Struct<{
    readonly name: Schema.NonEmptyString;
    readonly description: Schema.optionalKey<Schema.NullishOr<Schema.String>>;
    readonly showId: Schema.optionalKey<Schema.NullishOr<Schema.refine<Uuid<Show>, Schema.String>>>;
}>>, never, Schema.toCodecJson<Schema.Struct<{
    readonly createdAt: Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>;
    readonly updatedAt: Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>;
    readonly deletedAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>>>;
    readonly id: Schema.refine<Uuid<Playlist>, Schema.String>;
    readonly name: Schema.NonEmptyString;
    readonly description: Schema.optionalKey<Schema.NullishOr<Schema.String>>;
    readonly showId: Schema.optionalKey<Schema.NullishOr<Schema.refine<Uuid<Show>, Schema.String>>>;
}>>, Schema.toCodecJson<Schema.decodeTo<Schema.Codec<import("./errors.js").Forbidden, {
    readonly _tag: "Forbidden";
}, never, never>, Schema.$Record<Schema.String, Schema.Unknown>, never, never> | Schema.decodeTo<Schema.Codec<import("./errors.js").NotFound, {
    readonly _tag: "NotFound";
}, never, never>, Schema.$Record<Schema.String, Schema.Unknown>, never, never> | Schema.decodeTo<Schema.Codec<import("./errors.js").StationReadOnly, {
    readonly _tag: "StationReadOnly";
    readonly reason: string;
}, never, never>, Schema.$Record<Schema.String, Schema.Unknown>, never, never> | Schema.decodeTo<Schema.Codec<import("./errors.js").Unauthorized, {
    readonly _tag: "Unauthorized";
}, never, never>, Schema.$Record<Schema.String, Schema.Unknown>, never, never>>, never, never> | HttpApiEndpoint.HttpApiEndpoint<"entries", "GET", "/api/v1/playlists/:playlistId/entries", Schema.toCodecStringTree<Schema.Struct<{
    playlistId: Schema.refine<Uuid<Playlist>, Schema.String>;
}>>, Schema.toCodecStringTree<Schema.Struct<{
    limit: Schema.optional<Schema.decodeTo<Schema.Number, Schema.String, never, never>>;
    cursor: Schema.optional<Schema.refine<import("../../types/src/index.js").PageCursor, Schema.String>>;
    q: Schema.optional<Schema.String>;
    sort: Schema.optional<Schema.refine<readonly import("./list-resource.js").SortKey<"createdAt" | "position">[], Schema.decodeTo<Schema.$Array<Schema.String>, Schema.Union<readonly [Schema.String, Schema.$Array<Schema.String>]>, never, never>>>;
    expand: Schema.optional<Schema.refine<readonly ("tag" | "tape" | "track")[], Schema.decodeTo<Schema.$Array<Schema.String>, Schema.Union<readonly [Schema.String, Schema.$Array<Schema.String>]>, never, never>>>;
    fields: Schema.optional<Schema.refine<readonly ("artist" | "count" | "createdAt" | "deletedAt" | "durationMs" | "id" | "kind" | "playlistId" | "position" | "selection" | "selects" | "tagId" | "tagName" | "tapeId" | "title" | "trackId" | "updatedAt")[], Schema.decodeTo<Schema.$Array<Schema.String>, Schema.Union<readonly [Schema.String, Schema.$Array<Schema.String>]>, never, never>>>;
}>>, never, never, Schema.toCodecJson<Schema.Union<readonly [Schema.Struct<{
    readonly items: Schema.$Array<Schema.Struct<{
        readonly id: Schema.refine<Uuid<import("../../db/src/index.js").PlaylistEntry>, Schema.String>;
    } & import("./list-resource.js").OptionalFields<{
        readonly createdAt: Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>;
        readonly updatedAt: Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>;
        readonly deletedAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>>>;
        readonly playlistId: Schema.refine<Uuid<Playlist>, Schema.String>;
        readonly position: Schema.Int;
        readonly kind: Schema.Literals<readonly ["track", "tape", "rule"]>;
        readonly trackId: Schema.optionalKey<Schema.NullishOr<Schema.refine<Uuid<Track>, Schema.String>>>;
        readonly tapeId: Schema.optionalKey<Schema.NullishOr<Schema.refine<Uuid<import("../../db/src/index.js").Tape>, Schema.String>>>;
        readonly selects: Schema.optionalKey<Schema.NullishOr<Schema.Literals<readonly ["track", "tape"]>>>;
        readonly tagId: Schema.optionalKey<Schema.NullishOr<Schema.refine<Uuid<import("../../db/src/index.js").Tag>, Schema.String>>>;
        readonly count: Schema.optionalKey<Schema.NullishOr<Schema.Int>>;
        readonly selection: Schema.optionalKey<Schema.NullishOr<Schema.Literals<readonly ["random", "newest", "oldest"]>>>;
        readonly title: Schema.optionalKey<Schema.NullishOr<Schema.String>>;
        readonly artist: Schema.optionalKey<Schema.NullishOr<Schema.String>>;
        readonly tagName: Schema.optionalKey<Schema.NullishOr<Schema.String>>;
        readonly durationMs: Schema.optionalKey<Schema.NullishOr<Schema.Int>>;
    }> & import("./list-resource.js").RelationFields<{
        readonly track: import("./list-resource.js").Relation<"trackId", Schema.Struct<{
            readonly createdAt: Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>;
            readonly updatedAt: Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>;
            readonly deletedAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>>>;
            readonly id: Schema.refine<Uuid<Track>, Schema.String>;
            readonly title: Schema.NonEmptyString;
            readonly artist: Schema.optionalKey<Schema.NullishOr<Schema.String>>;
            readonly album: Schema.optionalKey<Schema.NullishOr<Schema.String>>;
            readonly isrc: Schema.optionalKey<Schema.NullishOr<Schema.decodeTo<Schema.refine<import("../../types/src/index.js").Isrc, Schema.String>, Schema.String, never, never>>>;
            readonly label: Schema.optionalKey<Schema.NullishOr<Schema.String>>;
            readonly composer: Schema.optionalKey<Schema.NullishOr<Schema.String>>;
            readonly iswc: Schema.optionalKey<Schema.NullishOr<Schema.decodeTo<Schema.refine<import("../../types/src/index.js").Iswc, Schema.String>, Schema.String, never, never>>>;
            readonly durationMs: Schema.Int;
            readonly objectKey: Schema.refine<import("../../types/src/index.js").ObjectKey, Schema.NonEmptyString>;
            readonly contentType: Schema.refine<import("../../types/src/index.js").MediaType, Schema.String>;
            readonly bytes: Schema.Int;
            readonly uploadedAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>>>;
            readonly manifestKey: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").ObjectKey, Schema.NonEmptyString>>>;
            readonly segmentedAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>>>;
            readonly segmentError: Schema.optionalKey<Schema.NullishOr<Schema.String>>;
            readonly playCount: Schema.Int;
            readonly lastPlayedAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>>>;
            readonly uploadedBy: Schema.optionalKey<Schema.NullishOr<Schema.refine<MemberId, Schema.String>>>;
            readonly purgedAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>>>;
            readonly matchedTitle: Schema.optionalKey<Schema.NullishOr<Schema.NonEmptyString>>;
            readonly matchedArtist: Schema.optionalKey<Schema.NullishOr<Schema.String>>;
            readonly matchedAlbum: Schema.optionalKey<Schema.NullishOr<Schema.String>>;
            readonly artworkUrl: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Url, Schema.String>>>;
            readonly artworkSource: Schema.optionalKey<Schema.NullishOr<Schema.Literals<readonly ["spotify", "appleMusic", "tidal"]>>>;
            readonly spotifyId: Schema.optionalKey<Schema.NullishOr<Schema.refine<ExternalId<"spotifyTrack">, Schema.NonEmptyString>>>;
            readonly appleMusicId: Schema.optionalKey<Schema.NullishOr<Schema.refine<ExternalId<"appleMusicSong">, Schema.NonEmptyString>>>;
            readonly tidalId: Schema.optionalKey<Schema.NullishOr<Schema.refine<ExternalId<"tidalTrack">, Schema.NonEmptyString>>>;
            readonly correlation: Schema.optionalKey<Schema.NullishOr<Schema.Literals<readonly ["pending", "matched", "no-match", "rejected"]>>>;
            readonly correlatedAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>>>;
            readonly correlationAskedAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>>>;
            readonly isrcSource: Schema.optionalKey<Schema.NullishOr<Schema.Literals<readonly ["match"]>>>;
            readonly labelSource: Schema.optionalKey<Schema.NullishOr<Schema.Literals<readonly ["match"]>>>;
            readonly composerSource: Schema.optionalKey<Schema.NullishOr<Schema.Literals<readonly ["match"]>>>;
            readonly iswcSource: Schema.optionalKey<Schema.NullishOr<Schema.Literals<readonly ["match"]>>>;
            readonly tags: Schema.$Array<Schema.NonEmptyString>;
        }>>;
        readonly tape: import("./list-resource.js").Relation<"tapeId", Schema.Union<readonly [Schema.Struct<{
            readonly createdAt: Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>;
            readonly updatedAt: Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>;
            readonly deletedAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>>>;
            readonly id: Schema.refine<Uuid<import("../../db/src/index.js").Tape>, Schema.String>;
            readonly stationId: Schema.refine<Uuid<import("../../db/src/index.js").Station>, Schema.String>;
            readonly slug: Schema.refine<import("../../types/src/index.js").Slug<import("../../db/src/index.js").Tape>, Schema.String>;
            readonly title: Schema.NonEmptyString;
            readonly description: Schema.optionalKey<Schema.NullishOr<Schema.String>>;
            readonly durationMs: Schema.Int;
            readonly recordedAt: Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>;
            readonly publishedAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>>>;
            readonly hasAudio: Schema.decodeTo<Schema.Boolean, Schema.Number, never, never>;
            readonly airingId: Schema.optionalKey<Schema.NullishOr<Schema.refine<Uuid<import("../../db/src/index.js").Airing>, Schema.String>>>;
            readonly playCount: Schema.Int;
            readonly lastPlayedAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>>>;
            readonly purgedAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>>>;
            readonly kind: Schema.Literal<"file">;
            readonly objectKey: Schema.refine<import("../../types/src/index.js").ObjectKey, Schema.NonEmptyString>;
            readonly contentType: Schema.refine<import("../../types/src/index.js").MediaType, Schema.String>;
            readonly bytes: Schema.Int;
            readonly manifestKey: Schema.Null;
            readonly tags: Schema.$Array<Schema.NonEmptyString>;
            readonly showId: Schema.optionalKey<Schema.NullishOr<Schema.refine<Uuid<Show>, Schema.String>>>;
        }>, Schema.Struct<{
            readonly createdAt: Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>;
            readonly updatedAt: Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>;
            readonly deletedAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>>>;
            readonly id: Schema.refine<Uuid<import("../../db/src/index.js").Tape>, Schema.String>;
            readonly stationId: Schema.refine<Uuid<import("../../db/src/index.js").Station>, Schema.String>;
            readonly slug: Schema.refine<import("../../types/src/index.js").Slug<import("../../db/src/index.js").Tape>, Schema.String>;
            readonly title: Schema.NonEmptyString;
            readonly description: Schema.optionalKey<Schema.NullishOr<Schema.String>>;
            readonly durationMs: Schema.Int;
            readonly recordedAt: Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>;
            readonly publishedAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>>>;
            readonly hasAudio: Schema.decodeTo<Schema.Boolean, Schema.Number, never, never>;
            readonly airingId: Schema.optionalKey<Schema.NullishOr<Schema.refine<Uuid<import("../../db/src/index.js").Airing>, Schema.String>>>;
            readonly playCount: Schema.Int;
            readonly lastPlayedAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>>>;
            readonly purgedAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>>>;
            readonly kind: Schema.Literal<"manifest">;
            readonly objectKey: Schema.Null;
            readonly contentType: Schema.Null;
            readonly bytes: Schema.Null;
            readonly manifestKey: Schema.refine<import("../../types/src/index.js").ObjectKey, Schema.NonEmptyString>;
            readonly tags: Schema.$Array<Schema.NonEmptyString>;
            readonly showId: Schema.optionalKey<Schema.NullishOr<Schema.refine<Uuid<Show>, Schema.String>>>;
        }>]>>;
        readonly tag: import("./list-resource.js").Relation<"tagId", Schema.Struct<{
            readonly createdAt: Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>;
            readonly updatedAt: Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>;
            readonly deletedAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>>>;
            readonly id: Schema.refine<Uuid<import("../../db/src/index.js").Tag>, Schema.String>;
            readonly name: Schema.NonEmptyString;
        }>>;
    }>>>;
    readonly nextCursor: Schema.NullOr<Schema.refine<import("../../types/src/index.js").PageCursor, Schema.String>>;
    readonly fields: Schema.$Array<Schema.Literals<readonly ("artist" | "count" | "createdAt" | "deletedAt" | "durationMs" | "id" | "kind" | "playlistId" | "position" | "selection" | "selects" | "tagId" | "tagName" | "tapeId" | "title" | "trackId" | "updatedAt")[]>>;
}>, Schema.Struct<{
    readonly items: Schema.$Array<Schema.Struct<{
        readonly createdAt: Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>;
        readonly updatedAt: Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>;
        readonly deletedAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>>>;
        readonly id: Schema.refine<Uuid<import("../../db/src/index.js").PlaylistEntry>, Schema.String>;
        readonly playlistId: Schema.refine<Uuid<Playlist>, Schema.String>;
        readonly position: Schema.Int;
        readonly kind: Schema.Literals<readonly ["track", "tape", "rule"]>;
        readonly trackId: Schema.optionalKey<Schema.NullishOr<Schema.refine<Uuid<Track>, Schema.String>>>;
        readonly tapeId: Schema.optionalKey<Schema.NullishOr<Schema.refine<Uuid<import("../../db/src/index.js").Tape>, Schema.String>>>;
        readonly selects: Schema.optionalKey<Schema.NullishOr<Schema.Literals<readonly ["track", "tape"]>>>;
        readonly tagId: Schema.optionalKey<Schema.NullishOr<Schema.refine<Uuid<import("../../db/src/index.js").Tag>, Schema.String>>>;
        readonly count: Schema.optionalKey<Schema.NullishOr<Schema.Int>>;
        readonly selection: Schema.optionalKey<Schema.NullishOr<Schema.Literals<readonly ["random", "newest", "oldest"]>>>;
        readonly title: Schema.optionalKey<Schema.NullishOr<Schema.String>>;
        readonly artist: Schema.optionalKey<Schema.NullishOr<Schema.String>>;
        readonly tagName: Schema.optionalKey<Schema.NullishOr<Schema.String>>;
        readonly durationMs: Schema.optionalKey<Schema.NullishOr<Schema.Int>>;
        readonly track: Schema.optionalKey<Schema.NullOr<Schema.Struct<{
            readonly createdAt: Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>;
            readonly updatedAt: Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>;
            readonly deletedAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>>>;
            readonly id: Schema.refine<Uuid<Track>, Schema.String>;
            readonly title: Schema.NonEmptyString;
            readonly artist: Schema.optionalKey<Schema.NullishOr<Schema.String>>;
            readonly album: Schema.optionalKey<Schema.NullishOr<Schema.String>>;
            readonly isrc: Schema.optionalKey<Schema.NullishOr<Schema.decodeTo<Schema.refine<import("../../types/src/index.js").Isrc, Schema.String>, Schema.String, never, never>>>;
            readonly label: Schema.optionalKey<Schema.NullishOr<Schema.String>>;
            readonly composer: Schema.optionalKey<Schema.NullishOr<Schema.String>>;
            readonly iswc: Schema.optionalKey<Schema.NullishOr<Schema.decodeTo<Schema.refine<import("../../types/src/index.js").Iswc, Schema.String>, Schema.String, never, never>>>;
            readonly durationMs: Schema.Int;
            readonly objectKey: Schema.refine<import("../../types/src/index.js").ObjectKey, Schema.NonEmptyString>;
            readonly contentType: Schema.refine<import("../../types/src/index.js").MediaType, Schema.String>;
            readonly bytes: Schema.Int;
            readonly uploadedAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>>>;
            readonly manifestKey: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").ObjectKey, Schema.NonEmptyString>>>;
            readonly segmentedAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>>>;
            readonly segmentError: Schema.optionalKey<Schema.NullishOr<Schema.String>>;
            readonly playCount: Schema.Int;
            readonly lastPlayedAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>>>;
            readonly uploadedBy: Schema.optionalKey<Schema.NullishOr<Schema.refine<MemberId, Schema.String>>>;
            readonly purgedAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>>>;
            readonly matchedTitle: Schema.optionalKey<Schema.NullishOr<Schema.NonEmptyString>>;
            readonly matchedArtist: Schema.optionalKey<Schema.NullishOr<Schema.String>>;
            readonly matchedAlbum: Schema.optionalKey<Schema.NullishOr<Schema.String>>;
            readonly artworkUrl: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Url, Schema.String>>>;
            readonly artworkSource: Schema.optionalKey<Schema.NullishOr<Schema.Literals<readonly ["spotify", "appleMusic", "tidal"]>>>;
            readonly spotifyId: Schema.optionalKey<Schema.NullishOr<Schema.refine<ExternalId<"spotifyTrack">, Schema.NonEmptyString>>>;
            readonly appleMusicId: Schema.optionalKey<Schema.NullishOr<Schema.refine<ExternalId<"appleMusicSong">, Schema.NonEmptyString>>>;
            readonly tidalId: Schema.optionalKey<Schema.NullishOr<Schema.refine<ExternalId<"tidalTrack">, Schema.NonEmptyString>>>;
            readonly correlation: Schema.optionalKey<Schema.NullishOr<Schema.Literals<readonly ["pending", "matched", "no-match", "rejected"]>>>;
            readonly correlatedAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>>>;
            readonly correlationAskedAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>>>;
            readonly isrcSource: Schema.optionalKey<Schema.NullishOr<Schema.Literals<readonly ["match"]>>>;
            readonly labelSource: Schema.optionalKey<Schema.NullishOr<Schema.Literals<readonly ["match"]>>>;
            readonly composerSource: Schema.optionalKey<Schema.NullishOr<Schema.Literals<readonly ["match"]>>>;
            readonly iswcSource: Schema.optionalKey<Schema.NullishOr<Schema.Literals<readonly ["match"]>>>;
            readonly tags: Schema.$Array<Schema.NonEmptyString>;
        }>>>;
        readonly tape: Schema.optionalKey<Schema.NullOr<Schema.Union<readonly [Schema.Struct<{
            readonly createdAt: Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>;
            readonly updatedAt: Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>;
            readonly deletedAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>>>;
            readonly id: Schema.refine<Uuid<import("../../db/src/index.js").Tape>, Schema.String>;
            readonly stationId: Schema.refine<Uuid<import("../../db/src/index.js").Station>, Schema.String>;
            readonly slug: Schema.refine<import("../../types/src/index.js").Slug<import("../../db/src/index.js").Tape>, Schema.String>;
            readonly title: Schema.NonEmptyString;
            readonly description: Schema.optionalKey<Schema.NullishOr<Schema.String>>;
            readonly durationMs: Schema.Int;
            readonly recordedAt: Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>;
            readonly publishedAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>>>;
            readonly hasAudio: Schema.decodeTo<Schema.Boolean, Schema.Number, never, never>;
            readonly airingId: Schema.optionalKey<Schema.NullishOr<Schema.refine<Uuid<import("../../db/src/index.js").Airing>, Schema.String>>>;
            readonly playCount: Schema.Int;
            readonly lastPlayedAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>>>;
            readonly purgedAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>>>;
            readonly kind: Schema.Literal<"file">;
            readonly objectKey: Schema.refine<import("../../types/src/index.js").ObjectKey, Schema.NonEmptyString>;
            readonly contentType: Schema.refine<import("../../types/src/index.js").MediaType, Schema.String>;
            readonly bytes: Schema.Int;
            readonly manifestKey: Schema.Null;
            readonly tags: Schema.$Array<Schema.NonEmptyString>;
            readonly showId: Schema.optionalKey<Schema.NullishOr<Schema.refine<Uuid<Show>, Schema.String>>>;
        }>, Schema.Struct<{
            readonly createdAt: Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>;
            readonly updatedAt: Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>;
            readonly deletedAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>>>;
            readonly id: Schema.refine<Uuid<import("../../db/src/index.js").Tape>, Schema.String>;
            readonly stationId: Schema.refine<Uuid<import("../../db/src/index.js").Station>, Schema.String>;
            readonly slug: Schema.refine<import("../../types/src/index.js").Slug<import("../../db/src/index.js").Tape>, Schema.String>;
            readonly title: Schema.NonEmptyString;
            readonly description: Schema.optionalKey<Schema.NullishOr<Schema.String>>;
            readonly durationMs: Schema.Int;
            readonly recordedAt: Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>;
            readonly publishedAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>>>;
            readonly hasAudio: Schema.decodeTo<Schema.Boolean, Schema.Number, never, never>;
            readonly airingId: Schema.optionalKey<Schema.NullishOr<Schema.refine<Uuid<import("../../db/src/index.js").Airing>, Schema.String>>>;
            readonly playCount: Schema.Int;
            readonly lastPlayedAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>>>;
            readonly purgedAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>>>;
            readonly kind: Schema.Literal<"manifest">;
            readonly objectKey: Schema.Null;
            readonly contentType: Schema.Null;
            readonly bytes: Schema.Null;
            readonly manifestKey: Schema.refine<import("../../types/src/index.js").ObjectKey, Schema.NonEmptyString>;
            readonly tags: Schema.$Array<Schema.NonEmptyString>;
            readonly showId: Schema.optionalKey<Schema.NullishOr<Schema.refine<Uuid<Show>, Schema.String>>>;
        }>]>>>;
        readonly tag: Schema.optionalKey<Schema.NullOr<Schema.Struct<{
            readonly createdAt: Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>;
            readonly updatedAt: Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>;
            readonly deletedAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>>>;
            readonly id: Schema.refine<Uuid<import("../../db/src/index.js").Tag>, Schema.String>;
            readonly name: Schema.NonEmptyString;
        }>>>;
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
}, never, never>, Schema.$Record<Schema.String, Schema.Unknown>, never, never>>, never, never> | HttpApiEndpoint.HttpApiEndpoint<"get", "GET", "/api/v1/playlists/:playlistId", Schema.toCodecStringTree<Schema.Struct<{
    playlistId: Schema.refine<Uuid<Playlist>, Schema.String>;
}>>, never, never, never, Schema.toCodecJson<Schema.Struct<{
    readonly createdAt: Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>;
    readonly updatedAt: Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>;
    readonly deletedAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>>>;
    readonly id: Schema.refine<Uuid<Playlist>, Schema.String>;
    readonly name: Schema.NonEmptyString;
    readonly description: Schema.optionalKey<Schema.NullishOr<Schema.String>>;
    readonly showId: Schema.optionalKey<Schema.NullishOr<Schema.refine<Uuid<Show>, Schema.String>>>;
    readonly ownerName: Schema.optionalKey<Schema.NullishOr<Schema.String>>;
    readonly entryCount: Schema.Int;
    readonly ruleCount: Schema.Int;
    readonly totalDurationMs: Schema.Int;
    readonly tags: Schema.$Array<Schema.NonEmptyString>;
}>>, Schema.toCodecJson<Schema.decodeTo<Schema.Codec<import("./errors.js").Forbidden, {
    readonly _tag: "Forbidden";
}, never, never>, Schema.$Record<Schema.String, Schema.Unknown>, never, never> | Schema.decodeTo<Schema.Codec<import("./errors.js").NotFound, {
    readonly _tag: "NotFound";
}, never, never>, Schema.$Record<Schema.String, Schema.Unknown>, never, never> | Schema.decodeTo<Schema.Codec<import("./errors.js").Unauthorized, {
    readonly _tag: "Unauthorized";
}, never, never>, Schema.$Record<Schema.String, Schema.Unknown>, never, never>>, never, never> | HttpApiEndpoint.HttpApiEndpoint<"history", "GET", "/api/v1/playlists/:playlistId/history", Schema.toCodecStringTree<Schema.Struct<{
    playlistId: Schema.refine<Uuid<Playlist>, Schema.String>;
}>>, Schema.toCodecStringTree<Schema.Struct<{
    limit: Schema.optional<Schema.decodeTo<Schema.Number, Schema.String, never, never>>;
    cursor: Schema.optional<Schema.refine<import("../../types/src/index.js").PageCursor, Schema.String>>;
    q: Schema.optional<Schema.String>;
    sort: Schema.optional<Schema.refine<readonly import("./list-resource.js").SortKey<"createdAt" | "playedAt" | "resolvedDay">[], Schema.decodeTo<Schema.$Array<Schema.String>, Schema.Union<readonly [Schema.String, Schema.$Array<Schema.String>]>, never, never>>>;
    expand: Schema.optional<Schema.refine<readonly ("tape" | "track")[], Schema.decodeTo<Schema.$Array<Schema.String>, Schema.Union<readonly [Schema.String, Schema.$Array<Schema.String>]>, never, never>>>;
    fields: Schema.optional<Schema.refine<readonly ("createdAt" | "id" | "playedAt" | "playlistEntryId" | "playlistId" | "resolvedDay" | "tapeId" | "title" | "trackId")[], Schema.decodeTo<Schema.$Array<Schema.String>, Schema.Union<readonly [Schema.String, Schema.$Array<Schema.String>]>, never, never>>>;
}>>, never, never, Schema.toCodecJson<Schema.Union<readonly [Schema.Struct<{
    readonly items: Schema.$Array<Schema.Struct<{
        readonly id: Schema.refine<Uuid<import("../../db/src/index.js").PlaylistEntryPlay>, Schema.String>;
    } & import("./list-resource.js").OptionalFields<{
        readonly createdAt: Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>;
        readonly playlistId: Schema.refine<Uuid<Playlist>, Schema.String>;
        readonly playlistEntryId: Schema.refine<Uuid<import("../../db/src/index.js").PlaylistEntry>, Schema.String>;
        readonly resolvedDay: Schema.refine<import("../../db/src/index.js").CalendarDate, Schema.String>;
        readonly trackId: Schema.optionalKey<Schema.NullishOr<Schema.refine<Uuid<Track>, Schema.String>>>;
        readonly tapeId: Schema.optionalKey<Schema.NullishOr<Schema.refine<Uuid<import("../../db/src/index.js").Tape>, Schema.String>>>;
        readonly playedAt: Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>;
        readonly title: Schema.optionalKey<Schema.NullishOr<Schema.String>>;
    }> & import("./list-resource.js").RelationFields<{
        readonly track: import("./list-resource.js").Relation<"trackId", Schema.Struct<{
            readonly createdAt: Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>;
            readonly updatedAt: Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>;
            readonly deletedAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>>>;
            readonly id: Schema.refine<Uuid<Track>, Schema.String>;
            readonly title: Schema.NonEmptyString;
            readonly artist: Schema.optionalKey<Schema.NullishOr<Schema.String>>;
            readonly album: Schema.optionalKey<Schema.NullishOr<Schema.String>>;
            readonly isrc: Schema.optionalKey<Schema.NullishOr<Schema.decodeTo<Schema.refine<import("../../types/src/index.js").Isrc, Schema.String>, Schema.String, never, never>>>;
            readonly label: Schema.optionalKey<Schema.NullishOr<Schema.String>>;
            readonly composer: Schema.optionalKey<Schema.NullishOr<Schema.String>>;
            readonly iswc: Schema.optionalKey<Schema.NullishOr<Schema.decodeTo<Schema.refine<import("../../types/src/index.js").Iswc, Schema.String>, Schema.String, never, never>>>;
            readonly durationMs: Schema.Int;
            readonly objectKey: Schema.refine<import("../../types/src/index.js").ObjectKey, Schema.NonEmptyString>;
            readonly contentType: Schema.refine<import("../../types/src/index.js").MediaType, Schema.String>;
            readonly bytes: Schema.Int;
            readonly uploadedAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>>>;
            readonly manifestKey: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").ObjectKey, Schema.NonEmptyString>>>;
            readonly segmentedAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>>>;
            readonly segmentError: Schema.optionalKey<Schema.NullishOr<Schema.String>>;
            readonly playCount: Schema.Int;
            readonly lastPlayedAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>>>;
            readonly uploadedBy: Schema.optionalKey<Schema.NullishOr<Schema.refine<MemberId, Schema.String>>>;
            readonly purgedAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>>>;
            readonly matchedTitle: Schema.optionalKey<Schema.NullishOr<Schema.NonEmptyString>>;
            readonly matchedArtist: Schema.optionalKey<Schema.NullishOr<Schema.String>>;
            readonly matchedAlbum: Schema.optionalKey<Schema.NullishOr<Schema.String>>;
            readonly artworkUrl: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Url, Schema.String>>>;
            readonly artworkSource: Schema.optionalKey<Schema.NullishOr<Schema.Literals<readonly ["spotify", "appleMusic", "tidal"]>>>;
            readonly spotifyId: Schema.optionalKey<Schema.NullishOr<Schema.refine<ExternalId<"spotifyTrack">, Schema.NonEmptyString>>>;
            readonly appleMusicId: Schema.optionalKey<Schema.NullishOr<Schema.refine<ExternalId<"appleMusicSong">, Schema.NonEmptyString>>>;
            readonly tidalId: Schema.optionalKey<Schema.NullishOr<Schema.refine<ExternalId<"tidalTrack">, Schema.NonEmptyString>>>;
            readonly correlation: Schema.optionalKey<Schema.NullishOr<Schema.Literals<readonly ["pending", "matched", "no-match", "rejected"]>>>;
            readonly correlatedAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>>>;
            readonly correlationAskedAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>>>;
            readonly isrcSource: Schema.optionalKey<Schema.NullishOr<Schema.Literals<readonly ["match"]>>>;
            readonly labelSource: Schema.optionalKey<Schema.NullishOr<Schema.Literals<readonly ["match"]>>>;
            readonly composerSource: Schema.optionalKey<Schema.NullishOr<Schema.Literals<readonly ["match"]>>>;
            readonly iswcSource: Schema.optionalKey<Schema.NullishOr<Schema.Literals<readonly ["match"]>>>;
            readonly tags: Schema.$Array<Schema.NonEmptyString>;
        }>>;
        readonly tape: import("./list-resource.js").Relation<"tapeId", Schema.Union<readonly [Schema.Struct<{
            readonly createdAt: Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>;
            readonly updatedAt: Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>;
            readonly deletedAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>>>;
            readonly id: Schema.refine<Uuid<import("../../db/src/index.js").Tape>, Schema.String>;
            readonly stationId: Schema.refine<Uuid<import("../../db/src/index.js").Station>, Schema.String>;
            readonly slug: Schema.refine<import("../../types/src/index.js").Slug<import("../../db/src/index.js").Tape>, Schema.String>;
            readonly title: Schema.NonEmptyString;
            readonly description: Schema.optionalKey<Schema.NullishOr<Schema.String>>;
            readonly durationMs: Schema.Int;
            readonly recordedAt: Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>;
            readonly publishedAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>>>;
            readonly hasAudio: Schema.decodeTo<Schema.Boolean, Schema.Number, never, never>;
            readonly airingId: Schema.optionalKey<Schema.NullishOr<Schema.refine<Uuid<import("../../db/src/index.js").Airing>, Schema.String>>>;
            readonly playCount: Schema.Int;
            readonly lastPlayedAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>>>;
            readonly purgedAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>>>;
            readonly kind: Schema.Literal<"file">;
            readonly objectKey: Schema.refine<import("../../types/src/index.js").ObjectKey, Schema.NonEmptyString>;
            readonly contentType: Schema.refine<import("../../types/src/index.js").MediaType, Schema.String>;
            readonly bytes: Schema.Int;
            readonly manifestKey: Schema.Null;
            readonly tags: Schema.$Array<Schema.NonEmptyString>;
            readonly showId: Schema.optionalKey<Schema.NullishOr<Schema.refine<Uuid<Show>, Schema.String>>>;
        }>, Schema.Struct<{
            readonly createdAt: Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>;
            readonly updatedAt: Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>;
            readonly deletedAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>>>;
            readonly id: Schema.refine<Uuid<import("../../db/src/index.js").Tape>, Schema.String>;
            readonly stationId: Schema.refine<Uuid<import("../../db/src/index.js").Station>, Schema.String>;
            readonly slug: Schema.refine<import("../../types/src/index.js").Slug<import("../../db/src/index.js").Tape>, Schema.String>;
            readonly title: Schema.NonEmptyString;
            readonly description: Schema.optionalKey<Schema.NullishOr<Schema.String>>;
            readonly durationMs: Schema.Int;
            readonly recordedAt: Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>;
            readonly publishedAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>>>;
            readonly hasAudio: Schema.decodeTo<Schema.Boolean, Schema.Number, never, never>;
            readonly airingId: Schema.optionalKey<Schema.NullishOr<Schema.refine<Uuid<import("../../db/src/index.js").Airing>, Schema.String>>>;
            readonly playCount: Schema.Int;
            readonly lastPlayedAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>>>;
            readonly purgedAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>>>;
            readonly kind: Schema.Literal<"manifest">;
            readonly objectKey: Schema.Null;
            readonly contentType: Schema.Null;
            readonly bytes: Schema.Null;
            readonly manifestKey: Schema.refine<import("../../types/src/index.js").ObjectKey, Schema.NonEmptyString>;
            readonly tags: Schema.$Array<Schema.NonEmptyString>;
            readonly showId: Schema.optionalKey<Schema.NullishOr<Schema.refine<Uuid<Show>, Schema.String>>>;
        }>]>>;
    }>>>;
    readonly nextCursor: Schema.NullOr<Schema.refine<import("../../types/src/index.js").PageCursor, Schema.String>>;
    readonly fields: Schema.$Array<Schema.Literals<readonly ("createdAt" | "id" | "playedAt" | "playlistEntryId" | "playlistId" | "resolvedDay" | "tapeId" | "title" | "trackId")[]>>;
}>, Schema.Struct<{
    readonly items: Schema.$Array<Schema.Struct<{
        readonly id: Schema.refine<Uuid<import("../../db/src/index.js").PlaylistEntryPlay>, Schema.String>;
        readonly createdAt: Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>;
        readonly playlistId: Schema.refine<Uuid<Playlist>, Schema.String>;
        readonly playlistEntryId: Schema.refine<Uuid<import("../../db/src/index.js").PlaylistEntry>, Schema.String>;
        readonly resolvedDay: Schema.refine<import("../../db/src/index.js").CalendarDate, Schema.String>;
        readonly trackId: Schema.optionalKey<Schema.NullishOr<Schema.refine<Uuid<Track>, Schema.String>>>;
        readonly tapeId: Schema.optionalKey<Schema.NullishOr<Schema.refine<Uuid<import("../../db/src/index.js").Tape>, Schema.String>>>;
        readonly playedAt: Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>;
        readonly title: Schema.optionalKey<Schema.NullishOr<Schema.String>>;
        readonly track: Schema.optionalKey<Schema.NullOr<Schema.Struct<{
            readonly createdAt: Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>;
            readonly updatedAt: Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>;
            readonly deletedAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>>>;
            readonly id: Schema.refine<Uuid<Track>, Schema.String>;
            readonly title: Schema.NonEmptyString;
            readonly artist: Schema.optionalKey<Schema.NullishOr<Schema.String>>;
            readonly album: Schema.optionalKey<Schema.NullishOr<Schema.String>>;
            readonly isrc: Schema.optionalKey<Schema.NullishOr<Schema.decodeTo<Schema.refine<import("../../types/src/index.js").Isrc, Schema.String>, Schema.String, never, never>>>;
            readonly label: Schema.optionalKey<Schema.NullishOr<Schema.String>>;
            readonly composer: Schema.optionalKey<Schema.NullishOr<Schema.String>>;
            readonly iswc: Schema.optionalKey<Schema.NullishOr<Schema.decodeTo<Schema.refine<import("../../types/src/index.js").Iswc, Schema.String>, Schema.String, never, never>>>;
            readonly durationMs: Schema.Int;
            readonly objectKey: Schema.refine<import("../../types/src/index.js").ObjectKey, Schema.NonEmptyString>;
            readonly contentType: Schema.refine<import("../../types/src/index.js").MediaType, Schema.String>;
            readonly bytes: Schema.Int;
            readonly uploadedAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>>>;
            readonly manifestKey: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").ObjectKey, Schema.NonEmptyString>>>;
            readonly segmentedAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>>>;
            readonly segmentError: Schema.optionalKey<Schema.NullishOr<Schema.String>>;
            readonly playCount: Schema.Int;
            readonly lastPlayedAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>>>;
            readonly uploadedBy: Schema.optionalKey<Schema.NullishOr<Schema.refine<MemberId, Schema.String>>>;
            readonly purgedAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>>>;
            readonly matchedTitle: Schema.optionalKey<Schema.NullishOr<Schema.NonEmptyString>>;
            readonly matchedArtist: Schema.optionalKey<Schema.NullishOr<Schema.String>>;
            readonly matchedAlbum: Schema.optionalKey<Schema.NullishOr<Schema.String>>;
            readonly artworkUrl: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Url, Schema.String>>>;
            readonly artworkSource: Schema.optionalKey<Schema.NullishOr<Schema.Literals<readonly ["spotify", "appleMusic", "tidal"]>>>;
            readonly spotifyId: Schema.optionalKey<Schema.NullishOr<Schema.refine<ExternalId<"spotifyTrack">, Schema.NonEmptyString>>>;
            readonly appleMusicId: Schema.optionalKey<Schema.NullishOr<Schema.refine<ExternalId<"appleMusicSong">, Schema.NonEmptyString>>>;
            readonly tidalId: Schema.optionalKey<Schema.NullishOr<Schema.refine<ExternalId<"tidalTrack">, Schema.NonEmptyString>>>;
            readonly correlation: Schema.optionalKey<Schema.NullishOr<Schema.Literals<readonly ["pending", "matched", "no-match", "rejected"]>>>;
            readonly correlatedAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>>>;
            readonly correlationAskedAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>>>;
            readonly isrcSource: Schema.optionalKey<Schema.NullishOr<Schema.Literals<readonly ["match"]>>>;
            readonly labelSource: Schema.optionalKey<Schema.NullishOr<Schema.Literals<readonly ["match"]>>>;
            readonly composerSource: Schema.optionalKey<Schema.NullishOr<Schema.Literals<readonly ["match"]>>>;
            readonly iswcSource: Schema.optionalKey<Schema.NullishOr<Schema.Literals<readonly ["match"]>>>;
            readonly tags: Schema.$Array<Schema.NonEmptyString>;
        }>>>;
        readonly tape: Schema.optionalKey<Schema.NullOr<Schema.Union<readonly [Schema.Struct<{
            readonly createdAt: Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>;
            readonly updatedAt: Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>;
            readonly deletedAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>>>;
            readonly id: Schema.refine<Uuid<import("../../db/src/index.js").Tape>, Schema.String>;
            readonly stationId: Schema.refine<Uuid<import("../../db/src/index.js").Station>, Schema.String>;
            readonly slug: Schema.refine<import("../../types/src/index.js").Slug<import("../../db/src/index.js").Tape>, Schema.String>;
            readonly title: Schema.NonEmptyString;
            readonly description: Schema.optionalKey<Schema.NullishOr<Schema.String>>;
            readonly durationMs: Schema.Int;
            readonly recordedAt: Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>;
            readonly publishedAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>>>;
            readonly hasAudio: Schema.decodeTo<Schema.Boolean, Schema.Number, never, never>;
            readonly airingId: Schema.optionalKey<Schema.NullishOr<Schema.refine<Uuid<import("../../db/src/index.js").Airing>, Schema.String>>>;
            readonly playCount: Schema.Int;
            readonly lastPlayedAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>>>;
            readonly purgedAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>>>;
            readonly kind: Schema.Literal<"file">;
            readonly objectKey: Schema.refine<import("../../types/src/index.js").ObjectKey, Schema.NonEmptyString>;
            readonly contentType: Schema.refine<import("../../types/src/index.js").MediaType, Schema.String>;
            readonly bytes: Schema.Int;
            readonly manifestKey: Schema.Null;
            readonly tags: Schema.$Array<Schema.NonEmptyString>;
            readonly showId: Schema.optionalKey<Schema.NullishOr<Schema.refine<Uuid<Show>, Schema.String>>>;
        }>, Schema.Struct<{
            readonly createdAt: Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>;
            readonly updatedAt: Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>;
            readonly deletedAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>>>;
            readonly id: Schema.refine<Uuid<import("../../db/src/index.js").Tape>, Schema.String>;
            readonly stationId: Schema.refine<Uuid<import("../../db/src/index.js").Station>, Schema.String>;
            readonly slug: Schema.refine<import("../../types/src/index.js").Slug<import("../../db/src/index.js").Tape>, Schema.String>;
            readonly title: Schema.NonEmptyString;
            readonly description: Schema.optionalKey<Schema.NullishOr<Schema.String>>;
            readonly durationMs: Schema.Int;
            readonly recordedAt: Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>;
            readonly publishedAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>>>;
            readonly hasAudio: Schema.decodeTo<Schema.Boolean, Schema.Number, never, never>;
            readonly airingId: Schema.optionalKey<Schema.NullishOr<Schema.refine<Uuid<import("../../db/src/index.js").Airing>, Schema.String>>>;
            readonly playCount: Schema.Int;
            readonly lastPlayedAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>>>;
            readonly purgedAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>>>;
            readonly kind: Schema.Literal<"manifest">;
            readonly objectKey: Schema.Null;
            readonly contentType: Schema.Null;
            readonly bytes: Schema.Null;
            readonly manifestKey: Schema.refine<import("../../types/src/index.js").ObjectKey, Schema.NonEmptyString>;
            readonly tags: Schema.$Array<Schema.NonEmptyString>;
            readonly showId: Schema.optionalKey<Schema.NullishOr<Schema.refine<Uuid<Show>, Schema.String>>>;
        }>]>>>;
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
}, never, never>, Schema.$Record<Schema.String, Schema.Unknown>, never, never>>, never, never> | HttpApiEndpoint.HttpApiEndpoint<"list", "GET", "/api/v1/playlists", never, Schema.toCodecStringTree<Schema.Struct<{
    limit: Schema.optional<Schema.decodeTo<Schema.Number, Schema.String, never, never>>;
    cursor: Schema.optional<Schema.refine<import("../../types/src/index.js").PageCursor, Schema.String>>;
    q: Schema.optional<Schema.String>;
    sort: Schema.optional<Schema.refine<readonly import("./list-resource.js").SortKey<"createdAt" | "name" | "updatedAt">[], Schema.decodeTo<Schema.$Array<Schema.String>, Schema.Union<readonly [Schema.String, Schema.$Array<Schema.String>]>, never, never>>>;
    expand: Schema.optional<Schema.refine<readonly "show"[], Schema.decodeTo<Schema.$Array<Schema.String>, Schema.Union<readonly [Schema.String, Schema.$Array<Schema.String>]>, never, never>>>;
    fields: Schema.optional<Schema.refine<readonly ("createdAt" | "deletedAt" | "description" | "entryCount" | "id" | "name" | "ownerName" | "ruleCount" | "showId" | "tags" | "totalDurationMs" | "updatedAt")[], Schema.decodeTo<Schema.$Array<Schema.String>, Schema.Union<readonly [Schema.String, Schema.$Array<Schema.String>]>, never, never>>>;
    since: Schema.optional<Schema.compose<Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>, Schema.String>>;
    view: Schema.optional<Schema.Union<readonly [Schema.refine<Uuid<SavedView>, Schema.String>, Schema.refine<import("../../types/src/index.js").Slug<SavedView>, Schema.String>]>>;
    filter: Schema.optional<Schema.fromJsonString<Schema.Struct<{
        readonly showId: Schema.optional<Schema.Union<readonly [Schema.String, Schema.Struct<{
            readonly eq: Schema.optional<Schema.String>;
            readonly ne: Schema.optional<Schema.String>;
            readonly gte: Schema.optional<Schema.String>;
            readonly lte: Schema.optional<Schema.String>;
            readonly in: Schema.optional<Schema.$Array<Schema.String>>;
        }>]>>;
    }>>>;
}>>, never, never, Schema.toCodecJson<Schema.Union<readonly [Schema.Struct<{
    readonly items: Schema.$Array<Schema.Struct<{
        readonly id: Schema.refine<Uuid<Playlist>, Schema.String>;
    } & import("./list-resource.js").OptionalFields<{
        readonly createdAt: Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>;
        readonly updatedAt: Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>;
        readonly deletedAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>>>;
        readonly name: Schema.NonEmptyString;
        readonly description: Schema.optionalKey<Schema.NullishOr<Schema.String>>;
        readonly showId: Schema.optionalKey<Schema.NullishOr<Schema.refine<Uuid<Show>, Schema.String>>>;
        readonly ownerName: Schema.optionalKey<Schema.NullishOr<Schema.String>>;
        readonly entryCount: Schema.Int;
        readonly ruleCount: Schema.Int;
        readonly totalDurationMs: Schema.Int;
        readonly tags: Schema.$Array<Schema.NonEmptyString>;
    }> & import("./list-resource.js").RelationFields<{
        readonly show: import("./list-resource.js").Relation<"showId", Schema.Struct<{
            readonly createdAt: Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>;
            readonly updatedAt: Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>;
            readonly deletedAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>>>;
            readonly id: Schema.refine<Uuid<Show>, Schema.String>;
            readonly stationId: Schema.refine<Uuid<import("../../db/src/index.js").Station>, Schema.String>;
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
                readonly tagId: Schema.refine<Uuid<import("../../db/src/index.js").Tag>, Schema.String>;
            }>]>>>;
            readonly overrunMs: Schema.optionalKey<Schema.NullishOr<Schema.Int>>;
            readonly hostName: Schema.optionalKey<Schema.NullishOr<Schema.String>>;
            readonly hostEmail: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Email, Schema.String>>>;
            readonly scheduledBlocks: Schema.Int;
            readonly tags: Schema.$Array<Schema.NonEmptyString>;
        }>>;
    }>>>;
    readonly nextCursor: Schema.NullOr<Schema.refine<import("../../types/src/index.js").PageCursor, Schema.String>>;
    readonly fields: Schema.$Array<Schema.Literals<readonly ("createdAt" | "deletedAt" | "description" | "entryCount" | "id" | "name" | "ownerName" | "ruleCount" | "showId" | "tags" | "totalDurationMs" | "updatedAt")[]>>;
}>, Schema.Struct<{
    readonly items: Schema.$Array<Schema.Struct<{
        readonly createdAt: Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>;
        readonly updatedAt: Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>;
        readonly deletedAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>>>;
        readonly id: Schema.refine<Uuid<Playlist>, Schema.String>;
        readonly name: Schema.NonEmptyString;
        readonly description: Schema.optionalKey<Schema.NullishOr<Schema.String>>;
        readonly showId: Schema.optionalKey<Schema.NullishOr<Schema.refine<Uuid<Show>, Schema.String>>>;
        readonly ownerName: Schema.optionalKey<Schema.NullishOr<Schema.String>>;
        readonly entryCount: Schema.Int;
        readonly ruleCount: Schema.Int;
        readonly totalDurationMs: Schema.Int;
        readonly tags: Schema.$Array<Schema.NonEmptyString>;
        readonly show: Schema.optionalKey<Schema.NullOr<Schema.Struct<{
            readonly createdAt: Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>;
            readonly updatedAt: Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>;
            readonly deletedAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>>>;
            readonly id: Schema.refine<Uuid<Show>, Schema.String>;
            readonly stationId: Schema.refine<Uuid<import("../../db/src/index.js").Station>, Schema.String>;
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
                readonly tagId: Schema.refine<Uuid<import("../../db/src/index.js").Tag>, Schema.String>;
            }>]>>>;
            readonly overrunMs: Schema.optionalKey<Schema.NullishOr<Schema.Int>>;
            readonly hostName: Schema.optionalKey<Schema.NullishOr<Schema.String>>;
            readonly hostEmail: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Email, Schema.String>>>;
            readonly scheduledBlocks: Schema.Int;
            readonly tags: Schema.$Array<Schema.NonEmptyString>;
        }>>>;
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
}, never, never>, Schema.$Record<Schema.String, Schema.Unknown>, never, never>>, never, never> | HttpApiEndpoint.HttpApiEndpoint<"restoreVersion", "POST", "/api/v1/playlists/:playlistId/versions/:versionId/restore", Schema.toCodecStringTree<Schema.Struct<{
    playlistId: Schema.refine<Uuid<Playlist>, Schema.String>;
    versionId: Schema.refine<Uuid<PlaylistVersion>, Schema.String>;
}>>, never, never, never, Schema.toCodecJson<Schema.$Array<Schema.Struct<{
    readonly createdAt: Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>;
    readonly updatedAt: Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>;
    readonly deletedAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>>>;
    readonly id: Schema.refine<Uuid<import("../../db/src/index.js").PlaylistEntry>, Schema.String>;
    readonly playlistId: Schema.refine<Uuid<Playlist>, Schema.String>;
    readonly position: Schema.Int;
    readonly kind: Schema.Literals<readonly ["track", "tape", "rule"]>;
    readonly trackId: Schema.optionalKey<Schema.NullishOr<Schema.refine<Uuid<Track>, Schema.String>>>;
    readonly tapeId: Schema.optionalKey<Schema.NullishOr<Schema.refine<Uuid<import("../../db/src/index.js").Tape>, Schema.String>>>;
    readonly selects: Schema.optionalKey<Schema.NullishOr<Schema.Literals<readonly ["track", "tape"]>>>;
    readonly tagId: Schema.optionalKey<Schema.NullishOr<Schema.refine<Uuid<import("../../db/src/index.js").Tag>, Schema.String>>>;
    readonly count: Schema.optionalKey<Schema.NullishOr<Schema.Int>>;
    readonly selection: Schema.optionalKey<Schema.NullishOr<Schema.Literals<readonly ["random", "newest", "oldest"]>>>;
    readonly title: Schema.optionalKey<Schema.NullishOr<Schema.String>>;
    readonly artist: Schema.optionalKey<Schema.NullishOr<Schema.String>>;
    readonly tagName: Schema.optionalKey<Schema.NullishOr<Schema.String>>;
    readonly durationMs: Schema.optionalKey<Schema.NullishOr<Schema.Int>>;
}>>>, Schema.toCodecJson<Schema.decodeTo<Schema.Codec<import("./errors.js").Forbidden, {
    readonly _tag: "Forbidden";
}, never, never>, Schema.$Record<Schema.String, Schema.Unknown>, never, never> | Schema.decodeTo<Schema.Codec<import("./errors.js").NotFound, {
    readonly _tag: "NotFound";
}, never, never>, Schema.$Record<Schema.String, Schema.Unknown>, never, never> | Schema.decodeTo<Schema.Codec<import("./errors.js").StationReadOnly, {
    readonly _tag: "StationReadOnly";
    readonly reason: string;
}, never, never>, Schema.$Record<Schema.String, Schema.Unknown>, never, never> | Schema.decodeTo<Schema.Codec<import("./errors.js").Unauthorized, {
    readonly _tag: "Unauthorized";
}, never, never>, Schema.$Record<Schema.String, Schema.Unknown>, never, never>>, never, never> | HttpApiEndpoint.HttpApiEndpoint<"setEntries", "PUT", "/api/v1/playlists/:playlistId/entries", Schema.toCodecStringTree<Schema.Struct<{
    playlistId: Schema.refine<Uuid<Playlist>, Schema.String>;
}>>, never, Schema.toCodecJson<Schema.Struct<{
    readonly entries: Schema.$Array<Schema.Struct<{
        readonly position: Schema.Int;
        readonly kind: Schema.Literals<readonly ["track", "tape", "rule"]>;
        readonly trackId: Schema.optionalKey<Schema.NullishOr<Schema.refine<Uuid<Track>, Schema.String>>>;
        readonly tapeId: Schema.optionalKey<Schema.NullishOr<Schema.refine<Uuid<import("../../db/src/index.js").Tape>, Schema.String>>>;
        readonly selects: Schema.optionalKey<Schema.NullishOr<Schema.Literals<readonly ["track", "tape"]>>>;
        readonly tagId: Schema.optionalKey<Schema.NullishOr<Schema.refine<Uuid<import("../../db/src/index.js").Tag>, Schema.String>>>;
        readonly count: Schema.optionalKey<Schema.NullishOr<Schema.Int>>;
        readonly selection: Schema.optionalKey<Schema.NullishOr<Schema.Literals<readonly ["random", "newest", "oldest"]>>>;
    }>>;
}>>, Schema.toCodecStringTree<Schema.Struct<{
    'if-match': Schema.optional<Schema.String>;
}>>, Schema.toCodecJson<Schema.$Array<Schema.Struct<{
    readonly createdAt: Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>;
    readonly updatedAt: Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>;
    readonly deletedAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>>>;
    readonly id: Schema.refine<Uuid<import("../../db/src/index.js").PlaylistEntry>, Schema.String>;
    readonly playlistId: Schema.refine<Uuid<Playlist>, Schema.String>;
    readonly position: Schema.Int;
    readonly kind: Schema.Literals<readonly ["track", "tape", "rule"]>;
    readonly trackId: Schema.optionalKey<Schema.NullishOr<Schema.refine<Uuid<Track>, Schema.String>>>;
    readonly tapeId: Schema.optionalKey<Schema.NullishOr<Schema.refine<Uuid<import("../../db/src/index.js").Tape>, Schema.String>>>;
    readonly selects: Schema.optionalKey<Schema.NullishOr<Schema.Literals<readonly ["track", "tape"]>>>;
    readonly tagId: Schema.optionalKey<Schema.NullishOr<Schema.refine<Uuid<import("../../db/src/index.js").Tag>, Schema.String>>>;
    readonly count: Schema.optionalKey<Schema.NullishOr<Schema.Int>>;
    readonly selection: Schema.optionalKey<Schema.NullishOr<Schema.Literals<readonly ["random", "newest", "oldest"]>>>;
    readonly title: Schema.optionalKey<Schema.NullishOr<Schema.String>>;
    readonly artist: Schema.optionalKey<Schema.NullishOr<Schema.String>>;
    readonly tagName: Schema.optionalKey<Schema.NullishOr<Schema.String>>;
    readonly durationMs: Schema.optionalKey<Schema.NullishOr<Schema.Int>>;
}>>>, Schema.toCodecJson<Schema.decodeTo<Schema.Codec<import("./errors.js").Forbidden, {
    readonly _tag: "Forbidden";
}, never, never>, Schema.$Record<Schema.String, Schema.Unknown>, never, never> | Schema.decodeTo<Schema.Codec<import("./errors.js").NotFound, {
    readonly _tag: "NotFound";
}, never, never>, Schema.$Record<Schema.String, Schema.Unknown>, never, never> | Schema.decodeTo<Schema.Codec<import("./errors.js").PreconditionFailed, {
    readonly _tag: "PreconditionFailed";
    readonly current: string;
}, never, never>, Schema.$Record<Schema.String, Schema.Unknown>, never, never> | Schema.decodeTo<Schema.Codec<import("./errors.js").StationReadOnly, {
    readonly _tag: "StationReadOnly";
    readonly reason: string;
}, never, never>, Schema.$Record<Schema.String, Schema.Unknown>, never, never> | Schema.decodeTo<Schema.Codec<import("./errors.js").Unauthorized, {
    readonly _tag: "Unauthorized";
}, never, never>, Schema.$Record<Schema.String, Schema.Unknown>, never, never>>, never, never> | HttpApiEndpoint.HttpApiEndpoint<"setTags", "PUT", "/api/v1/playlists/:playlistId/tags", Schema.toCodecStringTree<Schema.Struct<{
    playlistId: Schema.refine<Uuid<Playlist>, Schema.String>;
}>>, never, Schema.toCodecJson<Schema.Struct<{
    readonly tags: Schema.$Array<Schema.NonEmptyString>;
}>>, never, Schema.toCodecJson<Schema.Struct<{
    readonly createdAt: Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>;
    readonly updatedAt: Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>;
    readonly deletedAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>>>;
    readonly id: Schema.refine<Uuid<Playlist>, Schema.String>;
    readonly name: Schema.NonEmptyString;
    readonly description: Schema.optionalKey<Schema.NullishOr<Schema.String>>;
    readonly showId: Schema.optionalKey<Schema.NullishOr<Schema.refine<Uuid<Show>, Schema.String>>>;
    readonly ownerName: Schema.optionalKey<Schema.NullishOr<Schema.String>>;
    readonly entryCount: Schema.Int;
    readonly ruleCount: Schema.Int;
    readonly totalDurationMs: Schema.Int;
    readonly tags: Schema.$Array<Schema.NonEmptyString>;
}>>, Schema.toCodecJson<Schema.decodeTo<Schema.Codec<import("./errors.js").Forbidden, {
    readonly _tag: "Forbidden";
}, never, never>, Schema.$Record<Schema.String, Schema.Unknown>, never, never> | Schema.decodeTo<Schema.Codec<import("./errors.js").NotFound, {
    readonly _tag: "NotFound";
}, never, never>, Schema.$Record<Schema.String, Schema.Unknown>, never, never> | Schema.decodeTo<Schema.Codec<import("./errors.js").StationReadOnly, {
    readonly _tag: "StationReadOnly";
    readonly reason: string;
}, never, never>, Schema.$Record<Schema.String, Schema.Unknown>, never, never> | Schema.decodeTo<Schema.Codec<import("./errors.js").Unauthorized, {
    readonly _tag: "Unauthorized";
}, never, never>, Schema.$Record<Schema.String, Schema.Unknown>, never, never>>, never, never> | HttpApiEndpoint.HttpApiEndpoint<"versions", "GET", "/api/v1/playlists/:playlistId/versions", Schema.toCodecStringTree<Schema.Struct<{
    playlistId: Schema.refine<Uuid<Playlist>, Schema.String>;
}>>, Schema.toCodecStringTree<Schema.Struct<{
    limit: Schema.optional<Schema.decodeTo<Schema.Number, Schema.String, never, never>>;
    cursor: Schema.optional<Schema.refine<import("../../types/src/index.js").PageCursor, Schema.String>>;
    q: Schema.optional<Schema.String>;
    sort: Schema.optional<Schema.refine<readonly import("./list-resource.js").SortKey<"createdAt">[], Schema.decodeTo<Schema.$Array<Schema.String>, Schema.Union<readonly [Schema.String, Schema.$Array<Schema.String>]>, never, never>>>;
    expand: Schema.optional<Schema.refine<readonly never[], Schema.decodeTo<Schema.$Array<Schema.String>, Schema.Union<readonly [Schema.String, Schema.$Array<Schema.String>]>, never, never>>>;
    fields: Schema.optional<Schema.refine<readonly ("createdAt" | "entries" | "id" | "playlistId")[], Schema.decodeTo<Schema.$Array<Schema.String>, Schema.Union<readonly [Schema.String, Schema.$Array<Schema.String>]>, never, never>>>;
}>>, never, never, Schema.toCodecJson<Schema.Union<readonly [Schema.Struct<{
    readonly items: Schema.$Array<Schema.Struct<{
        readonly id: Schema.refine<Uuid<PlaylistVersion>, Schema.String>;
    } & import("./list-resource.js").OptionalFields<{
        readonly createdAt: Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>;
        readonly playlistId: Schema.refine<Uuid<Playlist>, Schema.String>;
        readonly entries: Schema.fromJsonString<Schema.$Array<Schema.Struct<{
            readonly position: Schema.Int;
            readonly kind: Schema.Literals<readonly ["track", "tape", "rule"]>;
            readonly trackId: Schema.optionalKey<Schema.NullishOr<Schema.refine<Uuid<Track>, Schema.String>>>;
            readonly tapeId: Schema.optionalKey<Schema.NullishOr<Schema.refine<Uuid<import("../../db/src/index.js").Tape>, Schema.String>>>;
            readonly selects: Schema.optionalKey<Schema.NullishOr<Schema.Literals<readonly ["track", "tape"]>>>;
            readonly tagId: Schema.optionalKey<Schema.NullishOr<Schema.refine<Uuid<import("../../db/src/index.js").Tag>, Schema.String>>>;
            readonly count: Schema.optionalKey<Schema.NullishOr<Schema.Int>>;
            readonly selection: Schema.optionalKey<Schema.NullishOr<Schema.Literals<readonly ["random", "newest", "oldest"]>>>;
        }>>>;
    }> & import("./list-resource.js").RelationFields<{}>>>;
    readonly nextCursor: Schema.NullOr<Schema.refine<import("../../types/src/index.js").PageCursor, Schema.String>>;
    readonly fields: Schema.$Array<Schema.Literals<readonly ("createdAt" | "entries" | "id" | "playlistId")[]>>;
}>, Schema.Struct<{
    readonly items: Schema.$Array<Schema.Struct<{
        readonly id: Schema.refine<Uuid<PlaylistVersion>, Schema.String>;
        readonly createdAt: Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>;
        readonly playlistId: Schema.refine<Uuid<Playlist>, Schema.String>;
        readonly entries: Schema.fromJsonString<Schema.$Array<Schema.Struct<{
            readonly position: Schema.Int;
            readonly kind: Schema.Literals<readonly ["track", "tape", "rule"]>;
            readonly trackId: Schema.optionalKey<Schema.NullishOr<Schema.refine<Uuid<Track>, Schema.String>>>;
            readonly tapeId: Schema.optionalKey<Schema.NullishOr<Schema.refine<Uuid<import("../../db/src/index.js").Tape>, Schema.String>>>;
            readonly selects: Schema.optionalKey<Schema.NullishOr<Schema.Literals<readonly ["track", "tape"]>>>;
            readonly tagId: Schema.optionalKey<Schema.NullishOr<Schema.refine<Uuid<import("../../db/src/index.js").Tag>, Schema.String>>>;
            readonly count: Schema.optionalKey<Schema.NullishOr<Schema.Int>>;
            readonly selection: Schema.optionalKey<Schema.NullishOr<Schema.Literals<readonly ["random", "newest", "oldest"]>>>;
        }>>>;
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
}, never, never>, Schema.$Record<Schema.String, Schema.Unknown>, never, never>>, never, never>, false> | HttpApiGroup.HttpApiGroup<"plays", HttpApiEndpoint.HttpApiEndpoint<"applyCredits", "POST", "/api/v1/plays/:playId/credits/others", Schema.toCodecStringTree<Schema.Struct<{
    playId: Schema.refine<Uuid<Play>, Schema.String>;
}>>, never, never, never, Schema.toCodecJson<Schema.Struct<{
    readonly playId: Schema.refine<Uuid<Play>, Schema.String>;
    readonly title: Schema.NonEmptyString;
    readonly artist: Schema.NullOr<Schema.String>;
    readonly isrc: Schema.NullOr<Schema.decodeTo<Schema.refine<import("../../types/src/index.js").Isrc, Schema.String>, Schema.String, never, never>>;
    readonly composer: Schema.NullOr<Schema.String>;
    readonly trackId: Schema.NullOr<Schema.refine<Uuid<Track>, Schema.String>>;
    readonly corrected: Schema.Struct<{
        readonly artist: Schema.Boolean;
        readonly isrc: Schema.Boolean;
        readonly composer: Schema.Boolean;
    }>;
    readonly others: Schema.Int;
    readonly editable: Schema.Struct<{
        readonly artist: Schema.Boolean;
        readonly isrc: Schema.Boolean;
        readonly composer: Schema.Boolean;
    }>;
}>>, Schema.toCodecJson<Schema.decodeTo<Schema.Codec<import("./errors.js").Forbidden, {
    readonly _tag: "Forbidden";
}, never, never>, Schema.$Record<Schema.String, Schema.Unknown>, never, never> | Schema.decodeTo<Schema.Codec<import("./errors.js").NotFound, {
    readonly _tag: "NotFound";
}, never, never>, Schema.$Record<Schema.String, Schema.Unknown>, never, never> | Schema.decodeTo<Schema.Codec<import("./errors.js").StationReadOnly, {
    readonly _tag: "StationReadOnly";
    readonly reason: string;
}, never, never>, Schema.$Record<Schema.String, Schema.Unknown>, never, never> | Schema.decodeTo<Schema.Codec<import("./errors.js").Unauthorized, {
    readonly _tag: "Unauthorized";
}, never, never>, Schema.$Record<Schema.String, Schema.Unknown>, never, never>>, never, never> | HttpApiEndpoint.HttpApiEndpoint<"credits", "GET", "/api/v1/plays/:playId/credits", Schema.toCodecStringTree<Schema.Struct<{
    playId: Schema.refine<Uuid<Play>, Schema.String>;
}>>, never, never, never, Schema.toCodecJson<Schema.Struct<{
    readonly playId: Schema.refine<Uuid<Play>, Schema.String>;
    readonly title: Schema.NonEmptyString;
    readonly artist: Schema.NullOr<Schema.String>;
    readonly isrc: Schema.NullOr<Schema.decodeTo<Schema.refine<import("../../types/src/index.js").Isrc, Schema.String>, Schema.String, never, never>>;
    readonly composer: Schema.NullOr<Schema.String>;
    readonly trackId: Schema.NullOr<Schema.refine<Uuid<Track>, Schema.String>>;
    readonly corrected: Schema.Struct<{
        readonly artist: Schema.Boolean;
        readonly isrc: Schema.Boolean;
        readonly composer: Schema.Boolean;
    }>;
    readonly others: Schema.Int;
    readonly editable: Schema.Struct<{
        readonly artist: Schema.Boolean;
        readonly isrc: Schema.Boolean;
        readonly composer: Schema.Boolean;
    }>;
}>>, Schema.toCodecJson<Schema.decodeTo<Schema.Codec<import("./errors.js").Forbidden, {
    readonly _tag: "Forbidden";
}, never, never>, Schema.$Record<Schema.String, Schema.Unknown>, never, never> | Schema.decodeTo<Schema.Codec<import("./errors.js").NotFound, {
    readonly _tag: "NotFound";
}, never, never>, Schema.$Record<Schema.String, Schema.Unknown>, never, never> | Schema.decodeTo<Schema.Codec<import("./errors.js").Unauthorized, {
    readonly _tag: "Unauthorized";
}, never, never>, Schema.$Record<Schema.String, Schema.Unknown>, never, never>>, never, never> | HttpApiEndpoint.HttpApiEndpoint<"list", "GET", "/api/v1/plays", never, Schema.toCodecStringTree<Schema.Struct<{
    limit: Schema.optional<Schema.decodeTo<Schema.Number, Schema.String, never, never>>;
    cursor: Schema.optional<Schema.refine<import("../../types/src/index.js").PageCursor, Schema.String>>;
    q: Schema.optional<Schema.String>;
    sort: Schema.optional<Schema.refine<readonly import("./list-resource.js").SortKey<"createdAt" | "listeners" | "startedAt" | "title" | "updatedAt">[], Schema.decodeTo<Schema.$Array<Schema.String>, Schema.Union<readonly [Schema.String, Schema.$Array<Schema.String>]>, never, never>>>;
    expand: Schema.optional<Schema.refine<readonly ("playlist" | "show" | "tape" | "track")[], Schema.decodeTo<Schema.$Array<Schema.String>, Schema.Union<readonly [Schema.String, Schema.$Array<Schema.String>]>, never, never>>>;
    fields: Schema.optional<Schema.refine<readonly ("airingId" | "album" | "appleMusicId" | "artist" | "artworkSource" | "artworkUrl" | "composer" | "correctedArtist" | "correctedComposer" | "correctedIsrc" | "correlatedAt" | "correlation" | "createdAt" | "deletedAt" | "endedAt" | "historyImportId" | "id" | "isrc" | "iswc" | "kind" | "label" | "listeners" | "matchedAlbum" | "matchedArtist" | "matchedTitle" | "playlistEntryId" | "playlistId" | "rule" | "showId" | "source" | "spotifyId" | "startedAt" | "stationId" | "stationTrackId" | "tapeId" | "tidalId" | "title" | "trackId" | "updatedAt")[], Schema.decodeTo<Schema.$Array<Schema.String>, Schema.Union<readonly [Schema.String, Schema.$Array<Schema.String>]>, never, never>>>;
    since: Schema.optional<Schema.compose<Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>, Schema.String>>;
    filter: Schema.optional<Schema.fromJsonString<Schema.Struct<{
        readonly startedAt: Schema.optional<Schema.Union<readonly [Schema.String, Schema.Struct<{
            readonly eq: Schema.optional<Schema.String>;
            readonly ne: Schema.optional<Schema.String>;
            readonly gte: Schema.optional<Schema.String>;
            readonly lte: Schema.optional<Schema.String>;
            readonly in: Schema.optional<Schema.$Array<Schema.String>>;
        }>]>>;
        readonly source: Schema.optional<Schema.Union<readonly [Schema.String, Schema.Struct<{
            readonly eq: Schema.optional<Schema.String>;
            readonly ne: Schema.optional<Schema.String>;
            readonly gte: Schema.optional<Schema.String>;
            readonly lte: Schema.optional<Schema.String>;
            readonly in: Schema.optional<Schema.$Array<Schema.String>>;
        }>]>>;
        readonly showId: Schema.optional<Schema.Union<readonly [Schema.String, Schema.Struct<{
            readonly eq: Schema.optional<Schema.String>;
            readonly ne: Schema.optional<Schema.String>;
            readonly gte: Schema.optional<Schema.String>;
            readonly lte: Schema.optional<Schema.String>;
            readonly in: Schema.optional<Schema.$Array<Schema.String>>;
        }>]>>;
        readonly playlistId: Schema.optional<Schema.Union<readonly [Schema.String, Schema.Struct<{
            readonly eq: Schema.optional<Schema.String>;
            readonly ne: Schema.optional<Schema.String>;
            readonly gte: Schema.optional<Schema.String>;
            readonly lte: Schema.optional<Schema.String>;
            readonly in: Schema.optional<Schema.$Array<Schema.String>>;
        }>]>>;
    }>>>;
}>>, never, never, Schema.toCodecJson<Schema.Union<readonly [Schema.Struct<{
    readonly items: Schema.$Array<Schema.Struct<{
        readonly id: Schema.refine<Uuid<Play>, Schema.String>;
    } & import("./list-resource.js").OptionalFields<{
        readonly createdAt: Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>;
        readonly updatedAt: Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>;
        readonly deletedAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>>>;
        readonly stationId: Schema.refine<Uuid<import("../../db/src/index.js").Station>, Schema.String>;
        readonly source: Schema.Literals<readonly ["live", "backup", "clock", "import"]>;
        readonly title: Schema.NonEmptyString;
        readonly artist: Schema.optionalKey<Schema.NullishOr<Schema.String>>;
        readonly album: Schema.optionalKey<Schema.NullishOr<Schema.String>>;
        readonly trackId: Schema.optionalKey<Schema.NullishOr<Schema.refine<Uuid<Track>, Schema.String>>>;
        readonly tapeId: Schema.optionalKey<Schema.NullishOr<Schema.refine<Uuid<import("../../db/src/index.js").Tape>, Schema.String>>>;
        readonly stationTrackId: Schema.optionalKey<Schema.NullishOr<Schema.refine<Uuid<import("../../db/src/index.js").StationTrack>, Schema.String>>>;
        readonly airingId: Schema.optionalKey<Schema.NullishOr<Schema.refine<Uuid<import("../../db/src/index.js").Airing>, Schema.String>>>;
        readonly showId: Schema.optionalKey<Schema.NullishOr<Schema.refine<Uuid<Show>, Schema.String>>>;
        readonly playlistId: Schema.optionalKey<Schema.NullishOr<Schema.refine<Uuid<Playlist>, Schema.String>>>;
        readonly playlistEntryId: Schema.optionalKey<Schema.NullishOr<Schema.refine<Uuid<import("../../db/src/index.js").PlaylistEntry>, Schema.String>>>;
        readonly rule: Schema.optionalKey<Schema.NullishOr<Schema.String>>;
        readonly startedAt: Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>;
        readonly endedAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>>>;
        readonly listeners: Schema.Int;
        readonly isrc: Schema.optionalKey<Schema.NullishOr<Schema.decodeTo<Schema.refine<import("../../types/src/index.js").Isrc, Schema.String>, Schema.String, never, never>>>;
        readonly label: Schema.optionalKey<Schema.NullishOr<Schema.String>>;
        readonly composer: Schema.optionalKey<Schema.NullishOr<Schema.String>>;
        readonly iswc: Schema.optionalKey<Schema.NullishOr<Schema.decodeTo<Schema.refine<import("../../types/src/index.js").Iswc, Schema.String>, Schema.String, never, never>>>;
        readonly correctedIsrc: Schema.optionalKey<Schema.NullishOr<Schema.decodeTo<Schema.refine<import("../../types/src/index.js").Isrc, Schema.String>, Schema.String, never, never>>>;
        readonly correctedArtist: Schema.optionalKey<Schema.NullishOr<Schema.String>>;
        readonly correctedComposer: Schema.optionalKey<Schema.NullishOr<Schema.String>>;
        readonly matchedTitle: Schema.optionalKey<Schema.NullishOr<Schema.NonEmptyString>>;
        readonly matchedArtist: Schema.optionalKey<Schema.NullishOr<Schema.String>>;
        readonly matchedAlbum: Schema.optionalKey<Schema.NullishOr<Schema.String>>;
        readonly artworkUrl: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Url, Schema.String>>>;
        readonly artworkSource: Schema.optionalKey<Schema.NullishOr<Schema.Literals<readonly ["spotify", "appleMusic", "tidal"]>>>;
        readonly spotifyId: Schema.optionalKey<Schema.NullishOr<Schema.refine<ExternalId<"spotifyTrack">, Schema.NonEmptyString>>>;
        readonly appleMusicId: Schema.optionalKey<Schema.NullishOr<Schema.refine<ExternalId<"appleMusicSong">, Schema.NonEmptyString>>>;
        readonly tidalId: Schema.optionalKey<Schema.NullishOr<Schema.refine<ExternalId<"tidalTrack">, Schema.NonEmptyString>>>;
        readonly correlation: Schema.optionalKey<Schema.NullishOr<Schema.Literals<readonly ["pending", "matched", "no-match", "rejected"]>>>;
        readonly correlatedAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>>>;
        readonly kind: Schema.Literals<readonly ["track", "talk", "station-id"]>;
        readonly historyImportId: Schema.optionalKey<Schema.NullishOr<Schema.refine<Uuid<import("../../db/src/index.js").HistoryImport>, Schema.String>>>;
    }> & import("./list-resource.js").RelationFields<{
        readonly track: import("./list-resource.js").Relation<"trackId", Schema.Struct<{
            readonly createdAt: Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>;
            readonly updatedAt: Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>;
            readonly deletedAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>>>;
            readonly id: Schema.refine<Uuid<Track>, Schema.String>;
            readonly title: Schema.NonEmptyString;
            readonly artist: Schema.optionalKey<Schema.NullishOr<Schema.String>>;
            readonly album: Schema.optionalKey<Schema.NullishOr<Schema.String>>;
            readonly isrc: Schema.optionalKey<Schema.NullishOr<Schema.decodeTo<Schema.refine<import("../../types/src/index.js").Isrc, Schema.String>, Schema.String, never, never>>>;
            readonly label: Schema.optionalKey<Schema.NullishOr<Schema.String>>;
            readonly composer: Schema.optionalKey<Schema.NullishOr<Schema.String>>;
            readonly iswc: Schema.optionalKey<Schema.NullishOr<Schema.decodeTo<Schema.refine<import("../../types/src/index.js").Iswc, Schema.String>, Schema.String, never, never>>>;
            readonly durationMs: Schema.Int;
            readonly objectKey: Schema.refine<import("../../types/src/index.js").ObjectKey, Schema.NonEmptyString>;
            readonly contentType: Schema.refine<import("../../types/src/index.js").MediaType, Schema.String>;
            readonly bytes: Schema.Int;
            readonly uploadedAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>>>;
            readonly manifestKey: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").ObjectKey, Schema.NonEmptyString>>>;
            readonly segmentedAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>>>;
            readonly segmentError: Schema.optionalKey<Schema.NullishOr<Schema.String>>;
            readonly playCount: Schema.Int;
            readonly lastPlayedAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>>>;
            readonly uploadedBy: Schema.optionalKey<Schema.NullishOr<Schema.refine<MemberId, Schema.String>>>;
            readonly purgedAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>>>;
            readonly matchedTitle: Schema.optionalKey<Schema.NullishOr<Schema.NonEmptyString>>;
            readonly matchedArtist: Schema.optionalKey<Schema.NullishOr<Schema.String>>;
            readonly matchedAlbum: Schema.optionalKey<Schema.NullishOr<Schema.String>>;
            readonly artworkUrl: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Url, Schema.String>>>;
            readonly artworkSource: Schema.optionalKey<Schema.NullishOr<Schema.Literals<readonly ["spotify", "appleMusic", "tidal"]>>>;
            readonly spotifyId: Schema.optionalKey<Schema.NullishOr<Schema.refine<ExternalId<"spotifyTrack">, Schema.NonEmptyString>>>;
            readonly appleMusicId: Schema.optionalKey<Schema.NullishOr<Schema.refine<ExternalId<"appleMusicSong">, Schema.NonEmptyString>>>;
            readonly tidalId: Schema.optionalKey<Schema.NullishOr<Schema.refine<ExternalId<"tidalTrack">, Schema.NonEmptyString>>>;
            readonly correlation: Schema.optionalKey<Schema.NullishOr<Schema.Literals<readonly ["pending", "matched", "no-match", "rejected"]>>>;
            readonly correlatedAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>>>;
            readonly correlationAskedAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>>>;
            readonly isrcSource: Schema.optionalKey<Schema.NullishOr<Schema.Literals<readonly ["match"]>>>;
            readonly labelSource: Schema.optionalKey<Schema.NullishOr<Schema.Literals<readonly ["match"]>>>;
            readonly composerSource: Schema.optionalKey<Schema.NullishOr<Schema.Literals<readonly ["match"]>>>;
            readonly iswcSource: Schema.optionalKey<Schema.NullishOr<Schema.Literals<readonly ["match"]>>>;
            readonly tags: Schema.$Array<Schema.NonEmptyString>;
        }>>;
        readonly tape: import("./list-resource.js").Relation<"tapeId", Schema.Union<readonly [Schema.Struct<{
            readonly createdAt: Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>;
            readonly updatedAt: Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>;
            readonly deletedAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>>>;
            readonly id: Schema.refine<Uuid<import("../../db/src/index.js").Tape>, Schema.String>;
            readonly stationId: Schema.refine<Uuid<import("../../db/src/index.js").Station>, Schema.String>;
            readonly slug: Schema.refine<import("../../types/src/index.js").Slug<import("../../db/src/index.js").Tape>, Schema.String>;
            readonly title: Schema.NonEmptyString;
            readonly description: Schema.optionalKey<Schema.NullishOr<Schema.String>>;
            readonly durationMs: Schema.Int;
            readonly recordedAt: Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>;
            readonly publishedAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>>>;
            readonly hasAudio: Schema.decodeTo<Schema.Boolean, Schema.Number, never, never>;
            readonly airingId: Schema.optionalKey<Schema.NullishOr<Schema.refine<Uuid<import("../../db/src/index.js").Airing>, Schema.String>>>;
            readonly playCount: Schema.Int;
            readonly lastPlayedAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>>>;
            readonly purgedAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>>>;
            readonly kind: Schema.Literal<"file">;
            readonly objectKey: Schema.refine<import("../../types/src/index.js").ObjectKey, Schema.NonEmptyString>;
            readonly contentType: Schema.refine<import("../../types/src/index.js").MediaType, Schema.String>;
            readonly bytes: Schema.Int;
            readonly manifestKey: Schema.Null;
            readonly tags: Schema.$Array<Schema.NonEmptyString>;
            readonly showId: Schema.optionalKey<Schema.NullishOr<Schema.refine<Uuid<Show>, Schema.String>>>;
        }>, Schema.Struct<{
            readonly createdAt: Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>;
            readonly updatedAt: Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>;
            readonly deletedAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>>>;
            readonly id: Schema.refine<Uuid<import("../../db/src/index.js").Tape>, Schema.String>;
            readonly stationId: Schema.refine<Uuid<import("../../db/src/index.js").Station>, Schema.String>;
            readonly slug: Schema.refine<import("../../types/src/index.js").Slug<import("../../db/src/index.js").Tape>, Schema.String>;
            readonly title: Schema.NonEmptyString;
            readonly description: Schema.optionalKey<Schema.NullishOr<Schema.String>>;
            readonly durationMs: Schema.Int;
            readonly recordedAt: Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>;
            readonly publishedAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>>>;
            readonly hasAudio: Schema.decodeTo<Schema.Boolean, Schema.Number, never, never>;
            readonly airingId: Schema.optionalKey<Schema.NullishOr<Schema.refine<Uuid<import("../../db/src/index.js").Airing>, Schema.String>>>;
            readonly playCount: Schema.Int;
            readonly lastPlayedAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>>>;
            readonly purgedAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>>>;
            readonly kind: Schema.Literal<"manifest">;
            readonly objectKey: Schema.Null;
            readonly contentType: Schema.Null;
            readonly bytes: Schema.Null;
            readonly manifestKey: Schema.refine<import("../../types/src/index.js").ObjectKey, Schema.NonEmptyString>;
            readonly tags: Schema.$Array<Schema.NonEmptyString>;
            readonly showId: Schema.optionalKey<Schema.NullishOr<Schema.refine<Uuid<Show>, Schema.String>>>;
        }>]>>;
        readonly show: import("./list-resource.js").Relation<"showId", Schema.Struct<{
            readonly createdAt: Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>;
            readonly updatedAt: Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>;
            readonly deletedAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>>>;
            readonly id: Schema.refine<Uuid<Show>, Schema.String>;
            readonly stationId: Schema.refine<Uuid<import("../../db/src/index.js").Station>, Schema.String>;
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
                readonly tagId: Schema.refine<Uuid<import("../../db/src/index.js").Tag>, Schema.String>;
            }>]>>>;
            readonly overrunMs: Schema.optionalKey<Schema.NullishOr<Schema.Int>>;
            readonly hostName: Schema.optionalKey<Schema.NullishOr<Schema.String>>;
            readonly hostEmail: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Email, Schema.String>>>;
            readonly scheduledBlocks: Schema.Int;
            readonly tags: Schema.$Array<Schema.NonEmptyString>;
        }>>;
        readonly playlist: import("./list-resource.js").Relation<"playlistId", Schema.Struct<{
            readonly createdAt: Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>;
            readonly updatedAt: Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>;
            readonly deletedAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>>>;
            readonly id: Schema.refine<Uuid<Playlist>, Schema.String>;
            readonly name: Schema.NonEmptyString;
            readonly description: Schema.optionalKey<Schema.NullishOr<Schema.String>>;
            readonly showId: Schema.optionalKey<Schema.NullishOr<Schema.refine<Uuid<Show>, Schema.String>>>;
            readonly ownerName: Schema.optionalKey<Schema.NullishOr<Schema.String>>;
            readonly entryCount: Schema.Int;
            readonly ruleCount: Schema.Int;
            readonly totalDurationMs: Schema.Int;
            readonly tags: Schema.$Array<Schema.NonEmptyString>;
        }>>;
    }>>>;
    readonly nextCursor: Schema.NullOr<Schema.refine<import("../../types/src/index.js").PageCursor, Schema.String>>;
    readonly fields: Schema.$Array<Schema.Literals<readonly ("airingId" | "album" | "appleMusicId" | "artist" | "artworkSource" | "artworkUrl" | "composer" | "correctedArtist" | "correctedComposer" | "correctedIsrc" | "correlatedAt" | "correlation" | "createdAt" | "deletedAt" | "endedAt" | "historyImportId" | "id" | "isrc" | "iswc" | "kind" | "label" | "listeners" | "matchedAlbum" | "matchedArtist" | "matchedTitle" | "playlistEntryId" | "playlistId" | "rule" | "showId" | "source" | "spotifyId" | "startedAt" | "stationId" | "stationTrackId" | "tapeId" | "tidalId" | "title" | "trackId" | "updatedAt")[]>>;
}>, Schema.Struct<{
    readonly items: Schema.$Array<Schema.Struct<{
        readonly createdAt: Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>;
        readonly updatedAt: Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>;
        readonly deletedAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>>>;
        readonly id: Schema.refine<Uuid<Play>, Schema.String>;
        readonly stationId: Schema.refine<Uuid<import("../../db/src/index.js").Station>, Schema.String>;
        readonly source: Schema.Literals<readonly ["live", "backup", "clock", "import"]>;
        readonly title: Schema.NonEmptyString;
        readonly artist: Schema.optionalKey<Schema.NullishOr<Schema.String>>;
        readonly album: Schema.optionalKey<Schema.NullishOr<Schema.String>>;
        readonly trackId: Schema.optionalKey<Schema.NullishOr<Schema.refine<Uuid<Track>, Schema.String>>>;
        readonly tapeId: Schema.optionalKey<Schema.NullishOr<Schema.refine<Uuid<import("../../db/src/index.js").Tape>, Schema.String>>>;
        readonly stationTrackId: Schema.optionalKey<Schema.NullishOr<Schema.refine<Uuid<import("../../db/src/index.js").StationTrack>, Schema.String>>>;
        readonly airingId: Schema.optionalKey<Schema.NullishOr<Schema.refine<Uuid<import("../../db/src/index.js").Airing>, Schema.String>>>;
        readonly showId: Schema.optionalKey<Schema.NullishOr<Schema.refine<Uuid<Show>, Schema.String>>>;
        readonly playlistId: Schema.optionalKey<Schema.NullishOr<Schema.refine<Uuid<Playlist>, Schema.String>>>;
        readonly playlistEntryId: Schema.optionalKey<Schema.NullishOr<Schema.refine<Uuid<import("../../db/src/index.js").PlaylistEntry>, Schema.String>>>;
        readonly rule: Schema.optionalKey<Schema.NullishOr<Schema.String>>;
        readonly startedAt: Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>;
        readonly endedAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>>>;
        readonly listeners: Schema.Int;
        readonly isrc: Schema.optionalKey<Schema.NullishOr<Schema.decodeTo<Schema.refine<import("../../types/src/index.js").Isrc, Schema.String>, Schema.String, never, never>>>;
        readonly label: Schema.optionalKey<Schema.NullishOr<Schema.String>>;
        readonly composer: Schema.optionalKey<Schema.NullishOr<Schema.String>>;
        readonly iswc: Schema.optionalKey<Schema.NullishOr<Schema.decodeTo<Schema.refine<import("../../types/src/index.js").Iswc, Schema.String>, Schema.String, never, never>>>;
        readonly correctedIsrc: Schema.optionalKey<Schema.NullishOr<Schema.decodeTo<Schema.refine<import("../../types/src/index.js").Isrc, Schema.String>, Schema.String, never, never>>>;
        readonly correctedArtist: Schema.optionalKey<Schema.NullishOr<Schema.String>>;
        readonly correctedComposer: Schema.optionalKey<Schema.NullishOr<Schema.String>>;
        readonly matchedTitle: Schema.optionalKey<Schema.NullishOr<Schema.NonEmptyString>>;
        readonly matchedArtist: Schema.optionalKey<Schema.NullishOr<Schema.String>>;
        readonly matchedAlbum: Schema.optionalKey<Schema.NullishOr<Schema.String>>;
        readonly artworkUrl: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Url, Schema.String>>>;
        readonly artworkSource: Schema.optionalKey<Schema.NullishOr<Schema.Literals<readonly ["spotify", "appleMusic", "tidal"]>>>;
        readonly spotifyId: Schema.optionalKey<Schema.NullishOr<Schema.refine<ExternalId<"spotifyTrack">, Schema.NonEmptyString>>>;
        readonly appleMusicId: Schema.optionalKey<Schema.NullishOr<Schema.refine<ExternalId<"appleMusicSong">, Schema.NonEmptyString>>>;
        readonly tidalId: Schema.optionalKey<Schema.NullishOr<Schema.refine<ExternalId<"tidalTrack">, Schema.NonEmptyString>>>;
        readonly correlation: Schema.optionalKey<Schema.NullishOr<Schema.Literals<readonly ["pending", "matched", "no-match", "rejected"]>>>;
        readonly correlatedAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>>>;
        readonly kind: Schema.Literals<readonly ["track", "talk", "station-id"]>;
        readonly historyImportId: Schema.optionalKey<Schema.NullishOr<Schema.refine<Uuid<import("../../db/src/index.js").HistoryImport>, Schema.String>>>;
        readonly track: Schema.optionalKey<Schema.NullOr<Schema.Struct<{
            readonly createdAt: Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>;
            readonly updatedAt: Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>;
            readonly deletedAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>>>;
            readonly id: Schema.refine<Uuid<Track>, Schema.String>;
            readonly title: Schema.NonEmptyString;
            readonly artist: Schema.optionalKey<Schema.NullishOr<Schema.String>>;
            readonly album: Schema.optionalKey<Schema.NullishOr<Schema.String>>;
            readonly isrc: Schema.optionalKey<Schema.NullishOr<Schema.decodeTo<Schema.refine<import("../../types/src/index.js").Isrc, Schema.String>, Schema.String, never, never>>>;
            readonly label: Schema.optionalKey<Schema.NullishOr<Schema.String>>;
            readonly composer: Schema.optionalKey<Schema.NullishOr<Schema.String>>;
            readonly iswc: Schema.optionalKey<Schema.NullishOr<Schema.decodeTo<Schema.refine<import("../../types/src/index.js").Iswc, Schema.String>, Schema.String, never, never>>>;
            readonly durationMs: Schema.Int;
            readonly objectKey: Schema.refine<import("../../types/src/index.js").ObjectKey, Schema.NonEmptyString>;
            readonly contentType: Schema.refine<import("../../types/src/index.js").MediaType, Schema.String>;
            readonly bytes: Schema.Int;
            readonly uploadedAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>>>;
            readonly manifestKey: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").ObjectKey, Schema.NonEmptyString>>>;
            readonly segmentedAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>>>;
            readonly segmentError: Schema.optionalKey<Schema.NullishOr<Schema.String>>;
            readonly playCount: Schema.Int;
            readonly lastPlayedAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>>>;
            readonly uploadedBy: Schema.optionalKey<Schema.NullishOr<Schema.refine<MemberId, Schema.String>>>;
            readonly purgedAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>>>;
            readonly matchedTitle: Schema.optionalKey<Schema.NullishOr<Schema.NonEmptyString>>;
            readonly matchedArtist: Schema.optionalKey<Schema.NullishOr<Schema.String>>;
            readonly matchedAlbum: Schema.optionalKey<Schema.NullishOr<Schema.String>>;
            readonly artworkUrl: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Url, Schema.String>>>;
            readonly artworkSource: Schema.optionalKey<Schema.NullishOr<Schema.Literals<readonly ["spotify", "appleMusic", "tidal"]>>>;
            readonly spotifyId: Schema.optionalKey<Schema.NullishOr<Schema.refine<ExternalId<"spotifyTrack">, Schema.NonEmptyString>>>;
            readonly appleMusicId: Schema.optionalKey<Schema.NullishOr<Schema.refine<ExternalId<"appleMusicSong">, Schema.NonEmptyString>>>;
            readonly tidalId: Schema.optionalKey<Schema.NullishOr<Schema.refine<ExternalId<"tidalTrack">, Schema.NonEmptyString>>>;
            readonly correlation: Schema.optionalKey<Schema.NullishOr<Schema.Literals<readonly ["pending", "matched", "no-match", "rejected"]>>>;
            readonly correlatedAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>>>;
            readonly correlationAskedAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>>>;
            readonly isrcSource: Schema.optionalKey<Schema.NullishOr<Schema.Literals<readonly ["match"]>>>;
            readonly labelSource: Schema.optionalKey<Schema.NullishOr<Schema.Literals<readonly ["match"]>>>;
            readonly composerSource: Schema.optionalKey<Schema.NullishOr<Schema.Literals<readonly ["match"]>>>;
            readonly iswcSource: Schema.optionalKey<Schema.NullishOr<Schema.Literals<readonly ["match"]>>>;
            readonly tags: Schema.$Array<Schema.NonEmptyString>;
        }>>>;
        readonly tape: Schema.optionalKey<Schema.NullOr<Schema.Union<readonly [Schema.Struct<{
            readonly createdAt: Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>;
            readonly updatedAt: Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>;
            readonly deletedAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>>>;
            readonly id: Schema.refine<Uuid<import("../../db/src/index.js").Tape>, Schema.String>;
            readonly stationId: Schema.refine<Uuid<import("../../db/src/index.js").Station>, Schema.String>;
            readonly slug: Schema.refine<import("../../types/src/index.js").Slug<import("../../db/src/index.js").Tape>, Schema.String>;
            readonly title: Schema.NonEmptyString;
            readonly description: Schema.optionalKey<Schema.NullishOr<Schema.String>>;
            readonly durationMs: Schema.Int;
            readonly recordedAt: Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>;
            readonly publishedAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>>>;
            readonly hasAudio: Schema.decodeTo<Schema.Boolean, Schema.Number, never, never>;
            readonly airingId: Schema.optionalKey<Schema.NullishOr<Schema.refine<Uuid<import("../../db/src/index.js").Airing>, Schema.String>>>;
            readonly playCount: Schema.Int;
            readonly lastPlayedAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>>>;
            readonly purgedAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>>>;
            readonly kind: Schema.Literal<"file">;
            readonly objectKey: Schema.refine<import("../../types/src/index.js").ObjectKey, Schema.NonEmptyString>;
            readonly contentType: Schema.refine<import("../../types/src/index.js").MediaType, Schema.String>;
            readonly bytes: Schema.Int;
            readonly manifestKey: Schema.Null;
            readonly tags: Schema.$Array<Schema.NonEmptyString>;
            readonly showId: Schema.optionalKey<Schema.NullishOr<Schema.refine<Uuid<Show>, Schema.String>>>;
        }>, Schema.Struct<{
            readonly createdAt: Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>;
            readonly updatedAt: Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>;
            readonly deletedAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>>>;
            readonly id: Schema.refine<Uuid<import("../../db/src/index.js").Tape>, Schema.String>;
            readonly stationId: Schema.refine<Uuid<import("../../db/src/index.js").Station>, Schema.String>;
            readonly slug: Schema.refine<import("../../types/src/index.js").Slug<import("../../db/src/index.js").Tape>, Schema.String>;
            readonly title: Schema.NonEmptyString;
            readonly description: Schema.optionalKey<Schema.NullishOr<Schema.String>>;
            readonly durationMs: Schema.Int;
            readonly recordedAt: Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>;
            readonly publishedAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>>>;
            readonly hasAudio: Schema.decodeTo<Schema.Boolean, Schema.Number, never, never>;
            readonly airingId: Schema.optionalKey<Schema.NullishOr<Schema.refine<Uuid<import("../../db/src/index.js").Airing>, Schema.String>>>;
            readonly playCount: Schema.Int;
            readonly lastPlayedAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>>>;
            readonly purgedAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>>>;
            readonly kind: Schema.Literal<"manifest">;
            readonly objectKey: Schema.Null;
            readonly contentType: Schema.Null;
            readonly bytes: Schema.Null;
            readonly manifestKey: Schema.refine<import("../../types/src/index.js").ObjectKey, Schema.NonEmptyString>;
            readonly tags: Schema.$Array<Schema.NonEmptyString>;
            readonly showId: Schema.optionalKey<Schema.NullishOr<Schema.refine<Uuid<Show>, Schema.String>>>;
        }>]>>>;
        readonly show: Schema.optionalKey<Schema.NullOr<Schema.Struct<{
            readonly createdAt: Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>;
            readonly updatedAt: Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>;
            readonly deletedAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>>>;
            readonly id: Schema.refine<Uuid<Show>, Schema.String>;
            readonly stationId: Schema.refine<Uuid<import("../../db/src/index.js").Station>, Schema.String>;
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
                readonly tagId: Schema.refine<Uuid<import("../../db/src/index.js").Tag>, Schema.String>;
            }>]>>>;
            readonly overrunMs: Schema.optionalKey<Schema.NullishOr<Schema.Int>>;
            readonly hostName: Schema.optionalKey<Schema.NullishOr<Schema.String>>;
            readonly hostEmail: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Email, Schema.String>>>;
            readonly scheduledBlocks: Schema.Int;
            readonly tags: Schema.$Array<Schema.NonEmptyString>;
        }>>>;
        readonly playlist: Schema.optionalKey<Schema.NullOr<Schema.Struct<{
            readonly createdAt: Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>;
            readonly updatedAt: Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>;
            readonly deletedAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>>>;
            readonly id: Schema.refine<Uuid<Playlist>, Schema.String>;
            readonly name: Schema.NonEmptyString;
            readonly description: Schema.optionalKey<Schema.NullishOr<Schema.String>>;
            readonly showId: Schema.optionalKey<Schema.NullishOr<Schema.refine<Uuid<Show>, Schema.String>>>;
            readonly ownerName: Schema.optionalKey<Schema.NullishOr<Schema.String>>;
            readonly entryCount: Schema.Int;
            readonly ruleCount: Schema.Int;
            readonly totalDurationMs: Schema.Int;
            readonly tags: Schema.$Array<Schema.NonEmptyString>;
        }>>>;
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
}, never, never>, Schema.$Record<Schema.String, Schema.Unknown>, never, never>>, never, never> | HttpApiEndpoint.HttpApiEndpoint<"rejectMatch", "POST", "/api/v1/plays/:playId/reject-match", Schema.toCodecStringTree<Schema.Struct<{
    playId: Schema.refine<Uuid<Play>, Schema.String>;
}>>, never, never, never, Schema.toCodecJson<Schema.Struct<{
    readonly createdAt: Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>;
    readonly updatedAt: Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>;
    readonly deletedAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>>>;
    readonly id: Schema.refine<Uuid<Play>, Schema.String>;
    readonly stationId: Schema.refine<Uuid<import("../../db/src/index.js").Station>, Schema.String>;
    readonly source: Schema.Literals<readonly ["live", "backup", "clock", "import"]>;
    readonly title: Schema.NonEmptyString;
    readonly artist: Schema.optionalKey<Schema.NullishOr<Schema.String>>;
    readonly album: Schema.optionalKey<Schema.NullishOr<Schema.String>>;
    readonly trackId: Schema.optionalKey<Schema.NullishOr<Schema.refine<Uuid<Track>, Schema.String>>>;
    readonly tapeId: Schema.optionalKey<Schema.NullishOr<Schema.refine<Uuid<import("../../db/src/index.js").Tape>, Schema.String>>>;
    readonly stationTrackId: Schema.optionalKey<Schema.NullishOr<Schema.refine<Uuid<import("../../db/src/index.js").StationTrack>, Schema.String>>>;
    readonly airingId: Schema.optionalKey<Schema.NullishOr<Schema.refine<Uuid<import("../../db/src/index.js").Airing>, Schema.String>>>;
    readonly showId: Schema.optionalKey<Schema.NullishOr<Schema.refine<Uuid<Show>, Schema.String>>>;
    readonly playlistId: Schema.optionalKey<Schema.NullishOr<Schema.refine<Uuid<Playlist>, Schema.String>>>;
    readonly playlistEntryId: Schema.optionalKey<Schema.NullishOr<Schema.refine<Uuid<import("../../db/src/index.js").PlaylistEntry>, Schema.String>>>;
    readonly rule: Schema.optionalKey<Schema.NullishOr<Schema.String>>;
    readonly startedAt: Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>;
    readonly endedAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>>>;
    readonly listeners: Schema.Int;
    readonly isrc: Schema.optionalKey<Schema.NullishOr<Schema.decodeTo<Schema.refine<import("../../types/src/index.js").Isrc, Schema.String>, Schema.String, never, never>>>;
    readonly label: Schema.optionalKey<Schema.NullishOr<Schema.String>>;
    readonly composer: Schema.optionalKey<Schema.NullishOr<Schema.String>>;
    readonly iswc: Schema.optionalKey<Schema.NullishOr<Schema.decodeTo<Schema.refine<import("../../types/src/index.js").Iswc, Schema.String>, Schema.String, never, never>>>;
    readonly correctedIsrc: Schema.optionalKey<Schema.NullishOr<Schema.decodeTo<Schema.refine<import("../../types/src/index.js").Isrc, Schema.String>, Schema.String, never, never>>>;
    readonly correctedArtist: Schema.optionalKey<Schema.NullishOr<Schema.String>>;
    readonly correctedComposer: Schema.optionalKey<Schema.NullishOr<Schema.String>>;
    readonly matchedTitle: Schema.optionalKey<Schema.NullishOr<Schema.NonEmptyString>>;
    readonly matchedArtist: Schema.optionalKey<Schema.NullishOr<Schema.String>>;
    readonly matchedAlbum: Schema.optionalKey<Schema.NullishOr<Schema.String>>;
    readonly artworkUrl: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Url, Schema.String>>>;
    readonly artworkSource: Schema.optionalKey<Schema.NullishOr<Schema.Literals<readonly ["spotify", "appleMusic", "tidal"]>>>;
    readonly spotifyId: Schema.optionalKey<Schema.NullishOr<Schema.refine<ExternalId<"spotifyTrack">, Schema.NonEmptyString>>>;
    readonly appleMusicId: Schema.optionalKey<Schema.NullishOr<Schema.refine<ExternalId<"appleMusicSong">, Schema.NonEmptyString>>>;
    readonly tidalId: Schema.optionalKey<Schema.NullishOr<Schema.refine<ExternalId<"tidalTrack">, Schema.NonEmptyString>>>;
    readonly correlation: Schema.optionalKey<Schema.NullishOr<Schema.Literals<readonly ["pending", "matched", "no-match", "rejected"]>>>;
    readonly correlatedAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>>>;
    readonly kind: Schema.Literals<readonly ["track", "talk", "station-id"]>;
    readonly historyImportId: Schema.optionalKey<Schema.NullishOr<Schema.refine<Uuid<import("../../db/src/index.js").HistoryImport>, Schema.String>>>;
}>>, Schema.toCodecJson<Schema.decodeTo<Schema.Codec<import("./errors.js").Conflict, {
    readonly _tag: "Conflict";
    readonly reason: "audienceImportChanged" | "audiencePlatformOverlaps" | "builtInRoleImmutable" | "historyImportNotApplied" | "historyImportNotInReview" | "historyImportRunning" | "historyImportUnanswered" | "importFileMalformed" | "importRunOpen" | "lastOwner" | "noAudioToSegment" | "oauthClientRegistrationRefused" | "playNotMatched" | "retentionItemPurged" | "roleInUse" | "roleNameTaken" | "royaltyImportRunning" | "royaltyPeriodAlreadyFiled" | "royaltySurveyRunning" | "royaltyTransitionRefused" | "secretAlreadyIssued" | "sourceKeyExists" | "tokenAlreadyRotated" | "tokenExpired" | "trackNotMatched" | "viewSlugTaken";
}, never, never>, Schema.$Record<Schema.String, Schema.Unknown>, never, never> | Schema.decodeTo<Schema.Codec<import("./errors.js").Forbidden, {
    readonly _tag: "Forbidden";
}, never, never>, Schema.$Record<Schema.String, Schema.Unknown>, never, never> | Schema.decodeTo<Schema.Codec<import("./errors.js").NotFound, {
    readonly _tag: "NotFound";
}, never, never>, Schema.$Record<Schema.String, Schema.Unknown>, never, never> | Schema.decodeTo<Schema.Codec<import("./errors.js").StationReadOnly, {
    readonly _tag: "StationReadOnly";
    readonly reason: string;
}, never, never>, Schema.$Record<Schema.String, Schema.Unknown>, never, never> | Schema.decodeTo<Schema.Codec<import("./errors.js").Unauthorized, {
    readonly _tag: "Unauthorized";
}, never, never>, Schema.$Record<Schema.String, Schema.Unknown>, never, never>>, never, never> | HttpApiEndpoint.HttpApiEndpoint<"setCredits", "PATCH", "/api/v1/plays/:playId/credits", Schema.toCodecStringTree<Schema.Struct<{
    playId: Schema.refine<Uuid<Play>, Schema.String>;
}>>, never, Schema.toCodecJson<Schema.Struct<{
    readonly artist: Schema.optionalKey<Schema.NullOr<Schema.NonEmptyString>>;
    readonly isrc: Schema.optionalKey<Schema.NullOr<Schema.decodeTo<Schema.refine<import("../../types/src/index.js").Isrc, Schema.String>, Schema.String, never, never>>>;
    readonly composer: Schema.optionalKey<Schema.NullOr<Schema.NonEmptyString>>;
}>>, never, Schema.toCodecJson<Schema.Struct<{
    readonly playId: Schema.refine<Uuid<Play>, Schema.String>;
    readonly title: Schema.NonEmptyString;
    readonly artist: Schema.NullOr<Schema.String>;
    readonly isrc: Schema.NullOr<Schema.decodeTo<Schema.refine<import("../../types/src/index.js").Isrc, Schema.String>, Schema.String, never, never>>;
    readonly composer: Schema.NullOr<Schema.String>;
    readonly trackId: Schema.NullOr<Schema.refine<Uuid<Track>, Schema.String>>;
    readonly corrected: Schema.Struct<{
        readonly artist: Schema.Boolean;
        readonly isrc: Schema.Boolean;
        readonly composer: Schema.Boolean;
    }>;
    readonly others: Schema.Int;
    readonly editable: Schema.Struct<{
        readonly artist: Schema.Boolean;
        readonly isrc: Schema.Boolean;
        readonly composer: Schema.Boolean;
    }>;
}>>, Schema.toCodecJson<Schema.decodeTo<Schema.Codec<import("./errors.js").BadRequest, {
    readonly _tag: "BadRequest";
    readonly reason: "boundUnreadable" | "creditHeldByTrack" | "cursorDisagreesWithQuery" | "cursorMalformed" | "historyFileEmpty" | "notFilterable" | "notSortable" | "periodIncomplete" | "periodInverted" | "periodTooLong" | "preferenceMalformed" | "royaltyEmailNotAllowed" | "royaltyTransportNotOffered" | "royaltyTransportNotTestable" | "spanTooLong" | "unknownView" | "viewKindImmutable";
}, never, never>, Schema.$Record<Schema.String, Schema.Unknown>, never, never> | Schema.decodeTo<Schema.Codec<import("./errors.js").Forbidden, {
    readonly _tag: "Forbidden";
}, never, never>, Schema.$Record<Schema.String, Schema.Unknown>, never, never> | Schema.decodeTo<Schema.Codec<import("./errors.js").NotFound, {
    readonly _tag: "NotFound";
}, never, never>, Schema.$Record<Schema.String, Schema.Unknown>, never, never> | Schema.decodeTo<Schema.Codec<import("./errors.js").StationReadOnly, {
    readonly _tag: "StationReadOnly";
    readonly reason: string;
}, never, never>, Schema.$Record<Schema.String, Schema.Unknown>, never, never> | Schema.decodeTo<Schema.Codec<import("./errors.js").Unauthorized, {
    readonly _tag: "Unauthorized";
}, never, never>, Schema.$Record<Schema.String, Schema.Unknown>, never, never>>, never, never> | HttpApiEndpoint.HttpApiEndpoint<"setKind", "PUT", "/api/v1/plays/:playId/kind", Schema.toCodecStringTree<Schema.Struct<{
    playId: Schema.refine<Uuid<Play>, Schema.String>;
}>>, never, Schema.toCodecJson<Schema.Struct<{
    readonly kind: Schema.Literals<readonly ["track", "talk", "station-id"]>;
}>>, never, Schema.toCodecJson<Schema.Struct<{
    readonly createdAt: Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>;
    readonly updatedAt: Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>;
    readonly deletedAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>>>;
    readonly id: Schema.refine<Uuid<Play>, Schema.String>;
    readonly stationId: Schema.refine<Uuid<import("../../db/src/index.js").Station>, Schema.String>;
    readonly source: Schema.Literals<readonly ["live", "backup", "clock", "import"]>;
    readonly title: Schema.NonEmptyString;
    readonly artist: Schema.optionalKey<Schema.NullishOr<Schema.String>>;
    readonly album: Schema.optionalKey<Schema.NullishOr<Schema.String>>;
    readonly trackId: Schema.optionalKey<Schema.NullishOr<Schema.refine<Uuid<Track>, Schema.String>>>;
    readonly tapeId: Schema.optionalKey<Schema.NullishOr<Schema.refine<Uuid<import("../../db/src/index.js").Tape>, Schema.String>>>;
    readonly stationTrackId: Schema.optionalKey<Schema.NullishOr<Schema.refine<Uuid<import("../../db/src/index.js").StationTrack>, Schema.String>>>;
    readonly airingId: Schema.optionalKey<Schema.NullishOr<Schema.refine<Uuid<import("../../db/src/index.js").Airing>, Schema.String>>>;
    readonly showId: Schema.optionalKey<Schema.NullishOr<Schema.refine<Uuid<Show>, Schema.String>>>;
    readonly playlistId: Schema.optionalKey<Schema.NullishOr<Schema.refine<Uuid<Playlist>, Schema.String>>>;
    readonly playlistEntryId: Schema.optionalKey<Schema.NullishOr<Schema.refine<Uuid<import("../../db/src/index.js").PlaylistEntry>, Schema.String>>>;
    readonly rule: Schema.optionalKey<Schema.NullishOr<Schema.String>>;
    readonly startedAt: Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>;
    readonly endedAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>>>;
    readonly listeners: Schema.Int;
    readonly isrc: Schema.optionalKey<Schema.NullishOr<Schema.decodeTo<Schema.refine<import("../../types/src/index.js").Isrc, Schema.String>, Schema.String, never, never>>>;
    readonly label: Schema.optionalKey<Schema.NullishOr<Schema.String>>;
    readonly composer: Schema.optionalKey<Schema.NullishOr<Schema.String>>;
    readonly iswc: Schema.optionalKey<Schema.NullishOr<Schema.decodeTo<Schema.refine<import("../../types/src/index.js").Iswc, Schema.String>, Schema.String, never, never>>>;
    readonly correctedIsrc: Schema.optionalKey<Schema.NullishOr<Schema.decodeTo<Schema.refine<import("../../types/src/index.js").Isrc, Schema.String>, Schema.String, never, never>>>;
    readonly correctedArtist: Schema.optionalKey<Schema.NullishOr<Schema.String>>;
    readonly correctedComposer: Schema.optionalKey<Schema.NullishOr<Schema.String>>;
    readonly matchedTitle: Schema.optionalKey<Schema.NullishOr<Schema.NonEmptyString>>;
    readonly matchedArtist: Schema.optionalKey<Schema.NullishOr<Schema.String>>;
    readonly matchedAlbum: Schema.optionalKey<Schema.NullishOr<Schema.String>>;
    readonly artworkUrl: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Url, Schema.String>>>;
    readonly artworkSource: Schema.optionalKey<Schema.NullishOr<Schema.Literals<readonly ["spotify", "appleMusic", "tidal"]>>>;
    readonly spotifyId: Schema.optionalKey<Schema.NullishOr<Schema.refine<ExternalId<"spotifyTrack">, Schema.NonEmptyString>>>;
    readonly appleMusicId: Schema.optionalKey<Schema.NullishOr<Schema.refine<ExternalId<"appleMusicSong">, Schema.NonEmptyString>>>;
    readonly tidalId: Schema.optionalKey<Schema.NullishOr<Schema.refine<ExternalId<"tidalTrack">, Schema.NonEmptyString>>>;
    readonly correlation: Schema.optionalKey<Schema.NullishOr<Schema.Literals<readonly ["pending", "matched", "no-match", "rejected"]>>>;
    readonly correlatedAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>>>;
    readonly kind: Schema.Literals<readonly ["track", "talk", "station-id"]>;
    readonly historyImportId: Schema.optionalKey<Schema.NullishOr<Schema.refine<Uuid<import("../../db/src/index.js").HistoryImport>, Schema.String>>>;
}>>, Schema.toCodecJson<Schema.decodeTo<Schema.Codec<import("./errors.js").BadRequest, {
    readonly _tag: "BadRequest";
    readonly reason: "boundUnreadable" | "creditHeldByTrack" | "cursorDisagreesWithQuery" | "cursorMalformed" | "historyFileEmpty" | "notFilterable" | "notSortable" | "periodIncomplete" | "periodInverted" | "periodTooLong" | "preferenceMalformed" | "royaltyEmailNotAllowed" | "royaltyTransportNotOffered" | "royaltyTransportNotTestable" | "spanTooLong" | "unknownView" | "viewKindImmutable";
}, never, never>, Schema.$Record<Schema.String, Schema.Unknown>, never, never> | Schema.decodeTo<Schema.Codec<import("./errors.js").Forbidden, {
    readonly _tag: "Forbidden";
}, never, never>, Schema.$Record<Schema.String, Schema.Unknown>, never, never> | Schema.decodeTo<Schema.Codec<import("./errors.js").NotFound, {
    readonly _tag: "NotFound";
}, never, never>, Schema.$Record<Schema.String, Schema.Unknown>, never, never> | Schema.decodeTo<Schema.Codec<import("./errors.js").StationReadOnly, {
    readonly _tag: "StationReadOnly";
    readonly reason: string;
}, never, never>, Schema.$Record<Schema.String, Schema.Unknown>, never, never> | Schema.decodeTo<Schema.Codec<import("./errors.js").Unauthorized, {
    readonly _tag: "Unauthorized";
}, never, never>, Schema.$Record<Schema.String, Schema.Unknown>, never, never>>, never, never>, false> | HttpApiGroup.HttpApiGroup<"recordings", HttpApiEndpoint.HttpApiEndpoint<"get", "GET", "/api/v1/recordings/:tapeSlug", Schema.toCodecStringTree<Schema.Struct<{
    tapeSlug: Schema.refine<import("../../types/src/index.js").Slug<import("../../db/src/index.js").Tape>, Schema.String>;
}>>, never, never, never, Schema.toCodecJson<Schema.Union<readonly [Schema.Struct<{
    readonly createdAt: Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>;
    readonly updatedAt: Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>;
    readonly deletedAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>>>;
    readonly id: Schema.refine<Uuid<import("../../db/src/index.js").Tape>, Schema.String>;
    readonly stationId: Schema.refine<Uuid<import("../../db/src/index.js").Station>, Schema.String>;
    readonly slug: Schema.refine<import("../../types/src/index.js").Slug<import("../../db/src/index.js").Tape>, Schema.String>;
    readonly title: Schema.NonEmptyString;
    readonly description: Schema.optionalKey<Schema.NullishOr<Schema.String>>;
    readonly durationMs: Schema.Int;
    readonly recordedAt: Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>;
    readonly publishedAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>>>;
    readonly hasAudio: Schema.decodeTo<Schema.Boolean, Schema.Number, never, never>;
    readonly airingId: Schema.optionalKey<Schema.NullishOr<Schema.refine<Uuid<import("../../db/src/index.js").Airing>, Schema.String>>>;
    readonly playCount: Schema.Int;
    readonly lastPlayedAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>>>;
    readonly purgedAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>>>;
    readonly kind: Schema.Literal<"file">;
    readonly objectKey: Schema.refine<import("../../types/src/index.js").ObjectKey, Schema.NonEmptyString>;
    readonly contentType: Schema.refine<import("../../types/src/index.js").MediaType, Schema.String>;
    readonly bytes: Schema.Int;
    readonly manifestKey: Schema.Null;
    readonly tags: Schema.$Array<Schema.NonEmptyString>;
    readonly showId: Schema.optionalKey<Schema.NullishOr<Schema.refine<Uuid<Show>, Schema.String>>>;
}>, Schema.Struct<{
    readonly createdAt: Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>;
    readonly updatedAt: Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>;
    readonly deletedAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>>>;
    readonly id: Schema.refine<Uuid<import("../../db/src/index.js").Tape>, Schema.String>;
    readonly stationId: Schema.refine<Uuid<import("../../db/src/index.js").Station>, Schema.String>;
    readonly slug: Schema.refine<import("../../types/src/index.js").Slug<import("../../db/src/index.js").Tape>, Schema.String>;
    readonly title: Schema.NonEmptyString;
    readonly description: Schema.optionalKey<Schema.NullishOr<Schema.String>>;
    readonly durationMs: Schema.Int;
    readonly recordedAt: Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>;
    readonly publishedAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>>>;
    readonly hasAudio: Schema.decodeTo<Schema.Boolean, Schema.Number, never, never>;
    readonly airingId: Schema.optionalKey<Schema.NullishOr<Schema.refine<Uuid<import("../../db/src/index.js").Airing>, Schema.String>>>;
    readonly playCount: Schema.Int;
    readonly lastPlayedAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>>>;
    readonly purgedAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>>>;
    readonly kind: Schema.Literal<"manifest">;
    readonly objectKey: Schema.Null;
    readonly contentType: Schema.Null;
    readonly bytes: Schema.Null;
    readonly manifestKey: Schema.refine<import("../../types/src/index.js").ObjectKey, Schema.NonEmptyString>;
    readonly tags: Schema.$Array<Schema.NonEmptyString>;
    readonly showId: Schema.optionalKey<Schema.NullishOr<Schema.refine<Uuid<Show>, Schema.String>>>;
}>]>>, Schema.toCodecJson<Schema.decodeTo<Schema.Codec<import("./errors.js").Forbidden, {
    readonly _tag: "Forbidden";
}, never, never>, Schema.$Record<Schema.String, Schema.Unknown>, never, never> | Schema.decodeTo<Schema.Codec<import("./errors.js").NotFound, {
    readonly _tag: "NotFound";
}, never, never>, Schema.$Record<Schema.String, Schema.Unknown>, never, never> | Schema.decodeTo<Schema.Codec<import("./errors.js").Unauthorized, {
    readonly _tag: "Unauthorized";
}, never, never>, Schema.$Record<Schema.String, Schema.Unknown>, never, never>>, never, never> | HttpApiEndpoint.HttpApiEndpoint<"list", "GET", "/api/v1/recordings", never, Schema.toCodecStringTree<Schema.Struct<{
    limit: Schema.optional<Schema.decodeTo<Schema.Number, Schema.String, never, never>>;
    cursor: Schema.optional<Schema.refine<import("../../types/src/index.js").PageCursor, Schema.String>>;
    q: Schema.optional<Schema.String>;
    sort: Schema.optional<Schema.refine<readonly import("./list-resource.js").SortKey<"createdAt" | "durationMs" | "playCount" | "recordedAt" | "title" | "updatedAt">[], Schema.decodeTo<Schema.$Array<Schema.String>, Schema.Union<readonly [Schema.String, Schema.$Array<Schema.String>]>, never, never>>>;
    expand: Schema.optional<Schema.refine<readonly "show"[], Schema.decodeTo<Schema.$Array<Schema.String>, Schema.Union<readonly [Schema.String, Schema.$Array<Schema.String>]>, never, never>>>;
    fields: Schema.optional<Schema.refine<readonly ("airingId" | "bytes" | "contentType" | "createdAt" | "deletedAt" | "description" | "durationMs" | "hasAudio" | "id" | "kind" | "lastPlayedAt" | "manifestKey" | "objectKey" | "playCount" | "publishedAt" | "purgedAt" | "recordedAt" | "showId" | "slug" | "stationId" | "tags" | "title" | "updatedAt")[], Schema.decodeTo<Schema.$Array<Schema.String>, Schema.Union<readonly [Schema.String, Schema.$Array<Schema.String>]>, never, never>>>;
    since: Schema.optional<Schema.compose<Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>, Schema.String>>;
    view: Schema.optional<Schema.Union<readonly [Schema.refine<Uuid<SavedView>, Schema.String>, Schema.refine<import("../../types/src/index.js").Slug<SavedView>, Schema.String>]>>;
    filter: Schema.optional<Schema.fromJsonString<Schema.Struct<{
        readonly showId: Schema.optional<Schema.Union<readonly [Schema.String, Schema.Struct<{
            readonly eq: Schema.optional<Schema.String>;
            readonly ne: Schema.optional<Schema.String>;
            readonly gte: Schema.optional<Schema.String>;
            readonly lte: Schema.optional<Schema.String>;
            readonly in: Schema.optional<Schema.$Array<Schema.String>>;
        }>]>>;
    }>>>;
}>>, never, never, Schema.toCodecJson<Schema.Union<readonly [Schema.Struct<{
    readonly items: Schema.$Array<Schema.Union<readonly [Schema.Struct<{
        readonly id: Schema.refine<Uuid<import("../../db/src/index.js").Tape>, Schema.String>;
    } & import("./list-resource.js").OptionalFields<{
        readonly createdAt: Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>;
        readonly updatedAt: Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>;
        readonly deletedAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>>>;
        readonly stationId: Schema.refine<Uuid<import("../../db/src/index.js").Station>, Schema.String>;
        readonly slug: Schema.refine<import("../../types/src/index.js").Slug<import("../../db/src/index.js").Tape>, Schema.String>;
        readonly title: Schema.NonEmptyString;
        readonly description: Schema.optionalKey<Schema.NullishOr<Schema.String>>;
        readonly durationMs: Schema.Int;
        readonly recordedAt: Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>;
        readonly publishedAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>>>;
        readonly hasAudio: Schema.decodeTo<Schema.Boolean, Schema.Number, never, never>;
        readonly airingId: Schema.optionalKey<Schema.NullishOr<Schema.refine<Uuid<import("../../db/src/index.js").Airing>, Schema.String>>>;
        readonly playCount: Schema.Int;
        readonly lastPlayedAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>>>;
        readonly purgedAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>>>;
        readonly kind: Schema.Literal<"file">;
        readonly objectKey: Schema.refine<import("../../types/src/index.js").ObjectKey, Schema.NonEmptyString>;
        readonly contentType: Schema.refine<import("../../types/src/index.js").MediaType, Schema.String>;
        readonly bytes: Schema.Int;
        readonly manifestKey: Schema.Null;
        readonly tags: Schema.$Array<Schema.NonEmptyString>;
        readonly showId: Schema.optionalKey<Schema.NullishOr<Schema.refine<Uuid<Show>, Schema.String>>>;
    }> & import("./list-resource.js").RelationFields<{
        show: import("./list-resource.js").Relation<"showId", Schema.Struct<{
            readonly createdAt: Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>;
            readonly updatedAt: Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>;
            readonly deletedAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>>>;
            readonly id: Schema.refine<Uuid<Show>, Schema.String>;
            readonly stationId: Schema.refine<Uuid<import("../../db/src/index.js").Station>, Schema.String>;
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
                readonly tagId: Schema.refine<Uuid<import("../../db/src/index.js").Tag>, Schema.String>;
            }>]>>>;
            readonly overrunMs: Schema.optionalKey<Schema.NullishOr<Schema.Int>>;
            readonly hostName: Schema.optionalKey<Schema.NullishOr<Schema.String>>;
            readonly hostEmail: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Email, Schema.String>>>;
            readonly scheduledBlocks: Schema.Int;
            readonly tags: Schema.$Array<Schema.NonEmptyString>;
        }>>;
    }>>, Schema.Struct<{
        readonly id: Schema.refine<Uuid<import("../../db/src/index.js").Tape>, Schema.String>;
    } & import("./list-resource.js").OptionalFields<{
        readonly createdAt: Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>;
        readonly updatedAt: Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>;
        readonly deletedAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>>>;
        readonly stationId: Schema.refine<Uuid<import("../../db/src/index.js").Station>, Schema.String>;
        readonly slug: Schema.refine<import("../../types/src/index.js").Slug<import("../../db/src/index.js").Tape>, Schema.String>;
        readonly title: Schema.NonEmptyString;
        readonly description: Schema.optionalKey<Schema.NullishOr<Schema.String>>;
        readonly durationMs: Schema.Int;
        readonly recordedAt: Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>;
        readonly publishedAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>>>;
        readonly hasAudio: Schema.decodeTo<Schema.Boolean, Schema.Number, never, never>;
        readonly airingId: Schema.optionalKey<Schema.NullishOr<Schema.refine<Uuid<import("../../db/src/index.js").Airing>, Schema.String>>>;
        readonly playCount: Schema.Int;
        readonly lastPlayedAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>>>;
        readonly purgedAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>>>;
        readonly kind: Schema.Literal<"manifest">;
        readonly objectKey: Schema.Null;
        readonly contentType: Schema.Null;
        readonly bytes: Schema.Null;
        readonly manifestKey: Schema.refine<import("../../types/src/index.js").ObjectKey, Schema.NonEmptyString>;
        readonly tags: Schema.$Array<Schema.NonEmptyString>;
        readonly showId: Schema.optionalKey<Schema.NullishOr<Schema.refine<Uuid<Show>, Schema.String>>>;
    }> & import("./list-resource.js").RelationFields<{
        show: import("./list-resource.js").Relation<"showId", Schema.Struct<{
            readonly createdAt: Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>;
            readonly updatedAt: Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>;
            readonly deletedAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>>>;
            readonly id: Schema.refine<Uuid<Show>, Schema.String>;
            readonly stationId: Schema.refine<Uuid<import("../../db/src/index.js").Station>, Schema.String>;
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
                readonly tagId: Schema.refine<Uuid<import("../../db/src/index.js").Tag>, Schema.String>;
            }>]>>>;
            readonly overrunMs: Schema.optionalKey<Schema.NullishOr<Schema.Int>>;
            readonly hostName: Schema.optionalKey<Schema.NullishOr<Schema.String>>;
            readonly hostEmail: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Email, Schema.String>>>;
            readonly scheduledBlocks: Schema.Int;
            readonly tags: Schema.$Array<Schema.NonEmptyString>;
        }>>;
    }>>]>>;
    readonly nextCursor: Schema.NullOr<Schema.refine<import("../../types/src/index.js").PageCursor, Schema.String>>;
    readonly fields: Schema.$Array<Schema.Literals<readonly ("airingId" | "bytes" | "contentType" | "createdAt" | "deletedAt" | "description" | "durationMs" | "hasAudio" | "id" | "kind" | "lastPlayedAt" | "manifestKey" | "objectKey" | "playCount" | "publishedAt" | "purgedAt" | "recordedAt" | "showId" | "slug" | "stationId" | "tags" | "title" | "updatedAt")[]>>;
}>, Schema.Struct<{
    readonly items: Schema.$Array<Schema.Union<readonly [Schema.Struct<{
        readonly createdAt: Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>;
        readonly updatedAt: Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>;
        readonly deletedAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>>>;
        readonly id: Schema.refine<Uuid<import("../../db/src/index.js").Tape>, Schema.String>;
        readonly stationId: Schema.refine<Uuid<import("../../db/src/index.js").Station>, Schema.String>;
        readonly slug: Schema.refine<import("../../types/src/index.js").Slug<import("../../db/src/index.js").Tape>, Schema.String>;
        readonly title: Schema.NonEmptyString;
        readonly description: Schema.optionalKey<Schema.NullishOr<Schema.String>>;
        readonly durationMs: Schema.Int;
        readonly recordedAt: Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>;
        readonly publishedAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>>>;
        readonly hasAudio: Schema.decodeTo<Schema.Boolean, Schema.Number, never, never>;
        readonly airingId: Schema.optionalKey<Schema.NullishOr<Schema.refine<Uuid<import("../../db/src/index.js").Airing>, Schema.String>>>;
        readonly playCount: Schema.Int;
        readonly lastPlayedAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>>>;
        readonly purgedAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>>>;
        readonly kind: Schema.Literal<"file">;
        readonly objectKey: Schema.refine<import("../../types/src/index.js").ObjectKey, Schema.NonEmptyString>;
        readonly contentType: Schema.refine<import("../../types/src/index.js").MediaType, Schema.String>;
        readonly bytes: Schema.Int;
        readonly manifestKey: Schema.Null;
        readonly tags: Schema.$Array<Schema.NonEmptyString>;
        readonly showId: Schema.optionalKey<Schema.NullishOr<Schema.refine<Uuid<Show>, Schema.String>>>;
        readonly show: Schema.optionalKey<Schema.NullOr<Schema.Struct<{
            readonly createdAt: Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>;
            readonly updatedAt: Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>;
            readonly deletedAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>>>;
            readonly id: Schema.refine<Uuid<Show>, Schema.String>;
            readonly stationId: Schema.refine<Uuid<import("../../db/src/index.js").Station>, Schema.String>;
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
                readonly tagId: Schema.refine<Uuid<import("../../db/src/index.js").Tag>, Schema.String>;
            }>]>>>;
            readonly overrunMs: Schema.optionalKey<Schema.NullishOr<Schema.Int>>;
            readonly hostName: Schema.optionalKey<Schema.NullishOr<Schema.String>>;
            readonly hostEmail: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Email, Schema.String>>>;
            readonly scheduledBlocks: Schema.Int;
            readonly tags: Schema.$Array<Schema.NonEmptyString>;
        }>>>;
    }>, Schema.Struct<{
        readonly createdAt: Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>;
        readonly updatedAt: Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>;
        readonly deletedAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>>>;
        readonly id: Schema.refine<Uuid<import("../../db/src/index.js").Tape>, Schema.String>;
        readonly stationId: Schema.refine<Uuid<import("../../db/src/index.js").Station>, Schema.String>;
        readonly slug: Schema.refine<import("../../types/src/index.js").Slug<import("../../db/src/index.js").Tape>, Schema.String>;
        readonly title: Schema.NonEmptyString;
        readonly description: Schema.optionalKey<Schema.NullishOr<Schema.String>>;
        readonly durationMs: Schema.Int;
        readonly recordedAt: Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>;
        readonly publishedAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>>>;
        readonly hasAudio: Schema.decodeTo<Schema.Boolean, Schema.Number, never, never>;
        readonly airingId: Schema.optionalKey<Schema.NullishOr<Schema.refine<Uuid<import("../../db/src/index.js").Airing>, Schema.String>>>;
        readonly playCount: Schema.Int;
        readonly lastPlayedAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>>>;
        readonly purgedAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>>>;
        readonly kind: Schema.Literal<"manifest">;
        readonly objectKey: Schema.Null;
        readonly contentType: Schema.Null;
        readonly bytes: Schema.Null;
        readonly manifestKey: Schema.refine<import("../../types/src/index.js").ObjectKey, Schema.NonEmptyString>;
        readonly tags: Schema.$Array<Schema.NonEmptyString>;
        readonly showId: Schema.optionalKey<Schema.NullishOr<Schema.refine<Uuid<Show>, Schema.String>>>;
        readonly show: Schema.optionalKey<Schema.NullOr<Schema.Struct<{
            readonly createdAt: Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>;
            readonly updatedAt: Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>;
            readonly deletedAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>>>;
            readonly id: Schema.refine<Uuid<Show>, Schema.String>;
            readonly stationId: Schema.refine<Uuid<import("../../db/src/index.js").Station>, Schema.String>;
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
                readonly tagId: Schema.refine<Uuid<import("../../db/src/index.js").Tag>, Schema.String>;
            }>]>>>;
            readonly overrunMs: Schema.optionalKey<Schema.NullishOr<Schema.Int>>;
            readonly hostName: Schema.optionalKey<Schema.NullishOr<Schema.String>>;
            readonly hostEmail: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Email, Schema.String>>>;
            readonly scheduledBlocks: Schema.Int;
            readonly tags: Schema.$Array<Schema.NonEmptyString>;
        }>>>;
    }>]>>;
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
}, never, never>, Schema.$Record<Schema.String, Schema.Unknown>, never, never>>, never, never> | HttpApiEndpoint.HttpApiEndpoint<"previewUrl", "POST", "/api/v1/recordings/:tapeSlug/preview-url", Schema.toCodecStringTree<Schema.Struct<{
    tapeSlug: Schema.refine<import("../../types/src/index.js").Slug<import("../../db/src/index.js").Tape>, Schema.String>;
}>>, never, never, never, Schema.toCodecJson<Schema.Struct<{
    readonly url: Schema.refine<import("../../types/src/index.js").Url, Schema.String>;
    readonly expiresAt: Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>;
}>>, Schema.toCodecJson<Schema.decodeTo<Schema.Codec<import("./errors.js").Forbidden, {
    readonly _tag: "Forbidden";
}, never, never>, Schema.$Record<Schema.String, Schema.Unknown>, never, never> | Schema.decodeTo<Schema.Codec<import("./errors.js").NotFound, {
    readonly _tag: "NotFound";
}, never, never>, Schema.$Record<Schema.String, Schema.Unknown>, never, never> | Schema.decodeTo<Schema.Codec<import("./errors.js").StationReadOnly, {
    readonly _tag: "StationReadOnly";
    readonly reason: string;
}, never, never>, Schema.$Record<Schema.String, Schema.Unknown>, never, never> | Schema.decodeTo<Schema.Codec<import("./errors.js").Unauthorized, {
    readonly _tag: "Unauthorized";
}, never, never>, Schema.$Record<Schema.String, Schema.Unknown>, never, never>>, never, never> | HttpApiEndpoint.HttpApiEndpoint<"setPublished", "PATCH", "/api/v1/recordings/:tapeSlug", Schema.toCodecStringTree<Schema.Struct<{
    tapeSlug: Schema.refine<import("../../types/src/index.js").Slug<import("../../db/src/index.js").Tape>, Schema.String>;
}>>, never, Schema.toCodecJson<Schema.Struct<{
    readonly published: Schema.Boolean;
}>>, never, Schema.toCodecJson<Schema.Union<readonly [Schema.Struct<{
    readonly createdAt: Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>;
    readonly updatedAt: Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>;
    readonly deletedAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>>>;
    readonly id: Schema.refine<Uuid<import("../../db/src/index.js").Tape>, Schema.String>;
    readonly stationId: Schema.refine<Uuid<import("../../db/src/index.js").Station>, Schema.String>;
    readonly slug: Schema.refine<import("../../types/src/index.js").Slug<import("../../db/src/index.js").Tape>, Schema.String>;
    readonly title: Schema.NonEmptyString;
    readonly description: Schema.optionalKey<Schema.NullishOr<Schema.String>>;
    readonly durationMs: Schema.Int;
    readonly recordedAt: Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>;
    readonly publishedAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>>>;
    readonly hasAudio: Schema.decodeTo<Schema.Boolean, Schema.Number, never, never>;
    readonly airingId: Schema.optionalKey<Schema.NullishOr<Schema.refine<Uuid<import("../../db/src/index.js").Airing>, Schema.String>>>;
    readonly playCount: Schema.Int;
    readonly lastPlayedAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>>>;
    readonly purgedAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>>>;
    readonly kind: Schema.Literal<"file">;
    readonly objectKey: Schema.refine<import("../../types/src/index.js").ObjectKey, Schema.NonEmptyString>;
    readonly contentType: Schema.refine<import("../../types/src/index.js").MediaType, Schema.String>;
    readonly bytes: Schema.Int;
    readonly manifestKey: Schema.Null;
    readonly tags: Schema.$Array<Schema.NonEmptyString>;
    readonly showId: Schema.optionalKey<Schema.NullishOr<Schema.refine<Uuid<Show>, Schema.String>>>;
}>, Schema.Struct<{
    readonly createdAt: Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>;
    readonly updatedAt: Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>;
    readonly deletedAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>>>;
    readonly id: Schema.refine<Uuid<import("../../db/src/index.js").Tape>, Schema.String>;
    readonly stationId: Schema.refine<Uuid<import("../../db/src/index.js").Station>, Schema.String>;
    readonly slug: Schema.refine<import("../../types/src/index.js").Slug<import("../../db/src/index.js").Tape>, Schema.String>;
    readonly title: Schema.NonEmptyString;
    readonly description: Schema.optionalKey<Schema.NullishOr<Schema.String>>;
    readonly durationMs: Schema.Int;
    readonly recordedAt: Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>;
    readonly publishedAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>>>;
    readonly hasAudio: Schema.decodeTo<Schema.Boolean, Schema.Number, never, never>;
    readonly airingId: Schema.optionalKey<Schema.NullishOr<Schema.refine<Uuid<import("../../db/src/index.js").Airing>, Schema.String>>>;
    readonly playCount: Schema.Int;
    readonly lastPlayedAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>>>;
    readonly purgedAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>>>;
    readonly kind: Schema.Literal<"manifest">;
    readonly objectKey: Schema.Null;
    readonly contentType: Schema.Null;
    readonly bytes: Schema.Null;
    readonly manifestKey: Schema.refine<import("../../types/src/index.js").ObjectKey, Schema.NonEmptyString>;
    readonly tags: Schema.$Array<Schema.NonEmptyString>;
    readonly showId: Schema.optionalKey<Schema.NullishOr<Schema.refine<Uuid<Show>, Schema.String>>>;
}>]>>, Schema.toCodecJson<Schema.decodeTo<Schema.Codec<import("./errors.js").Forbidden, {
    readonly _tag: "Forbidden";
}, never, never>, Schema.$Record<Schema.String, Schema.Unknown>, never, never> | Schema.decodeTo<Schema.Codec<import("./errors.js").NotFound, {
    readonly _tag: "NotFound";
}, never, never>, Schema.$Record<Schema.String, Schema.Unknown>, never, never> | Schema.decodeTo<Schema.Codec<import("./errors.js").StationReadOnly, {
    readonly _tag: "StationReadOnly";
    readonly reason: string;
}, never, never>, Schema.$Record<Schema.String, Schema.Unknown>, never, never> | Schema.decodeTo<Schema.Codec<import("./errors.js").Unauthorized, {
    readonly _tag: "Unauthorized";
}, never, never>, Schema.$Record<Schema.String, Schema.Unknown>, never, never>>, never, never> | HttpApiEndpoint.HttpApiEndpoint<"setTags", "PUT", "/api/v1/recordings/:tapeSlug/tags", Schema.toCodecStringTree<Schema.Struct<{
    tapeSlug: Schema.refine<import("../../types/src/index.js").Slug<import("../../db/src/index.js").Tape>, Schema.String>;
}>>, never, Schema.toCodecJson<Schema.Struct<{
    readonly tags: Schema.$Array<Schema.NonEmptyString>;
}>>, never, Schema.toCodecJson<Schema.Union<readonly [Schema.Struct<{
    readonly createdAt: Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>;
    readonly updatedAt: Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>;
    readonly deletedAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>>>;
    readonly id: Schema.refine<Uuid<import("../../db/src/index.js").Tape>, Schema.String>;
    readonly stationId: Schema.refine<Uuid<import("../../db/src/index.js").Station>, Schema.String>;
    readonly slug: Schema.refine<import("../../types/src/index.js").Slug<import("../../db/src/index.js").Tape>, Schema.String>;
    readonly title: Schema.NonEmptyString;
    readonly description: Schema.optionalKey<Schema.NullishOr<Schema.String>>;
    readonly durationMs: Schema.Int;
    readonly recordedAt: Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>;
    readonly publishedAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>>>;
    readonly hasAudio: Schema.decodeTo<Schema.Boolean, Schema.Number, never, never>;
    readonly airingId: Schema.optionalKey<Schema.NullishOr<Schema.refine<Uuid<import("../../db/src/index.js").Airing>, Schema.String>>>;
    readonly playCount: Schema.Int;
    readonly lastPlayedAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>>>;
    readonly purgedAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>>>;
    readonly kind: Schema.Literal<"file">;
    readonly objectKey: Schema.refine<import("../../types/src/index.js").ObjectKey, Schema.NonEmptyString>;
    readonly contentType: Schema.refine<import("../../types/src/index.js").MediaType, Schema.String>;
    readonly bytes: Schema.Int;
    readonly manifestKey: Schema.Null;
    readonly tags: Schema.$Array<Schema.NonEmptyString>;
    readonly showId: Schema.optionalKey<Schema.NullishOr<Schema.refine<Uuid<Show>, Schema.String>>>;
}>, Schema.Struct<{
    readonly createdAt: Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>;
    readonly updatedAt: Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>;
    readonly deletedAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>>>;
    readonly id: Schema.refine<Uuid<import("../../db/src/index.js").Tape>, Schema.String>;
    readonly stationId: Schema.refine<Uuid<import("../../db/src/index.js").Station>, Schema.String>;
    readonly slug: Schema.refine<import("../../types/src/index.js").Slug<import("../../db/src/index.js").Tape>, Schema.String>;
    readonly title: Schema.NonEmptyString;
    readonly description: Schema.optionalKey<Schema.NullishOr<Schema.String>>;
    readonly durationMs: Schema.Int;
    readonly recordedAt: Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>;
    readonly publishedAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>>>;
    readonly hasAudio: Schema.decodeTo<Schema.Boolean, Schema.Number, never, never>;
    readonly airingId: Schema.optionalKey<Schema.NullishOr<Schema.refine<Uuid<import("../../db/src/index.js").Airing>, Schema.String>>>;
    readonly playCount: Schema.Int;
    readonly lastPlayedAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>>>;
    readonly purgedAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>>>;
    readonly kind: Schema.Literal<"manifest">;
    readonly objectKey: Schema.Null;
    readonly contentType: Schema.Null;
    readonly bytes: Schema.Null;
    readonly manifestKey: Schema.refine<import("../../types/src/index.js").ObjectKey, Schema.NonEmptyString>;
    readonly tags: Schema.$Array<Schema.NonEmptyString>;
    readonly showId: Schema.optionalKey<Schema.NullishOr<Schema.refine<Uuid<Show>, Schema.String>>>;
}>]>>, Schema.toCodecJson<Schema.decodeTo<Schema.Codec<import("./errors.js").Forbidden, {
    readonly _tag: "Forbidden";
}, never, never>, Schema.$Record<Schema.String, Schema.Unknown>, never, never> | Schema.decodeTo<Schema.Codec<import("./errors.js").NotFound, {
    readonly _tag: "NotFound";
}, never, never>, Schema.$Record<Schema.String, Schema.Unknown>, never, never> | Schema.decodeTo<Schema.Codec<import("./errors.js").StationReadOnly, {
    readonly _tag: "StationReadOnly";
    readonly reason: string;
}, never, never>, Schema.$Record<Schema.String, Schema.Unknown>, never, never> | Schema.decodeTo<Schema.Codec<import("./errors.js").Unauthorized, {
    readonly _tag: "Unauthorized";
}, never, never>, Schema.$Record<Schema.String, Schema.Unknown>, never, never>>, never, never>, false> | HttpApiGroup.HttpApiGroup<"reports", HttpApiEndpoint.HttpApiEndpoint<"actIssue", "POST", "/api/v1/reports/issues/:issueId/action", Schema.toCodecStringTree<Schema.Struct<{
    issueId: Schema.refine<Uuid<import("../../db/src/index.js").RoyaltyIssue>, Schema.String>;
}>>, never, Schema.toCodecJson<Schema.Struct<{
    readonly kind: Schema.Literals<readonly ["remediate", "diagnose", "send_reply", "resolve", "escalate"]>;
    readonly note: Schema.optionalKey<Schema.String>;
    readonly replyTo: Schema.optionalKey<Schema.refine<import("../../types/src/index.js").Email, Schema.String>>;
    readonly replySubject: Schema.optionalKey<Schema.NonEmptyString>;
    readonly replyBody: Schema.optionalKey<Schema.NonEmptyString>;
}>>, never, Schema.toCodecJson<Schema.Struct<{
    readonly createdAt: Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>;
    readonly updatedAt: Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>;
    readonly deletedAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>>>;
    readonly id: Schema.refine<Uuid<import("../../db/src/index.js").RoyaltyIssue>, Schema.String>;
    readonly stationId: Schema.refine<Uuid<import("../../db/src/index.js").Station>, Schema.String>;
    readonly submissionId: Schema.optionalKey<Schema.NullishOr<Schema.refine<Uuid<import("../../db/src/index.js").RoyaltySubmission>, Schema.String>>>;
    readonly target: Schema.Literals<readonly ["soundexchange", "bmi", "ascap", "sesac"]>;
    readonly source: Schema.Literals<readonly ["preflight", "email", "portal"]>;
    readonly tier: Schema.Literals<readonly [1, 2, 3, 4]>;
    readonly category: Schema.Literals<readonly ["format_error", "missing_isrc", "missing_metadata", "ath_mismatch", "duplicate_period", "audit_request", "billing_dispute", "auth_failed", "other"]>;
    readonly summary: Schema.NonEmptyString;
    readonly rawMailKey: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").ObjectKey, Schema.NonEmptyString>>>;
    readonly affectedRows: Schema.$Array<Schema.String>;
    readonly status: Schema.Literals<readonly ["open", "auto_remediating", "awaiting_approval", "resolved", "escalated"]>;
    readonly proposedAction: Schema.optionalKey<Schema.NullishOr<Schema.String>>;
    readonly resolutionNote: Schema.optionalKey<Schema.NullishOr<Schema.String>>;
    readonly agentAnalysis: Schema.optionalKey<Schema.NullishOr<Schema.String>>;
    readonly draftReplyTo: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Email, Schema.String>>>;
    readonly draftReplySubject: Schema.optionalKey<Schema.NullishOr<Schema.String>>;
    readonly draftReplyBody: Schema.optionalKey<Schema.NullishOr<Schema.String>>;
    readonly replySentAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>>>;
}>>, Schema.toCodecJson<Schema.decodeTo<Schema.Codec<import("./errors.js").BadRequest, {
    readonly _tag: "BadRequest";
    readonly reason: "boundUnreadable" | "creditHeldByTrack" | "cursorDisagreesWithQuery" | "cursorMalformed" | "historyFileEmpty" | "notFilterable" | "notSortable" | "periodIncomplete" | "periodInverted" | "periodTooLong" | "preferenceMalformed" | "royaltyEmailNotAllowed" | "royaltyTransportNotOffered" | "royaltyTransportNotTestable" | "spanTooLong" | "unknownView" | "viewKindImmutable";
}, never, never>, Schema.$Record<Schema.String, Schema.Unknown>, never, never> | Schema.decodeTo<Schema.Codec<import("./errors.js").Forbidden, {
    readonly _tag: "Forbidden";
}, never, never>, Schema.$Record<Schema.String, Schema.Unknown>, never, never> | Schema.decodeTo<Schema.Codec<import("./errors.js").NotFound, {
    readonly _tag: "NotFound";
}, never, never>, Schema.$Record<Schema.String, Schema.Unknown>, never, never> | Schema.decodeTo<Schema.Codec<import("./errors.js").StationReadOnly, {
    readonly _tag: "StationReadOnly";
    readonly reason: string;
}, never, never>, Schema.$Record<Schema.String, Schema.Unknown>, never, never> | Schema.decodeTo<Schema.Codec<import("./errors.js").Unauthorized, {
    readonly _tag: "Unauthorized";
}, never, never>, Schema.$Record<Schema.String, Schema.Unknown>, never, never>>, never, never> | HttpApiEndpoint.HttpApiEndpoint<"actSubmission", "POST", "/api/v1/reports/submissions/:submissionId/action", Schema.toCodecStringTree<Schema.Struct<{
    submissionId: Schema.refine<Uuid<import("../../db/src/index.js").RoyaltySubmission>, Schema.String>;
}>>, never, Schema.toCodecJson<Schema.Struct<{
    readonly kind: Schema.Literals<readonly ["approve", "decline", "resume_mfa"]>;
    readonly otpCode: Schema.optionalKey<Schema.String>;
    readonly financials: Schema.optionalKey<Schema.Struct<{
        readonly advertisingRevenue: Schema.optionalKey<Schema.String>;
        readonly commissionsAndReferralFees: Schema.optionalKey<Schema.String>;
        readonly donationsAndContributions: Schema.optionalKey<Schema.String>;
        readonly tradeAndBarter: Schema.optionalKey<Schema.String>;
        readonly badDebtsRecovered: Schema.optionalKey<Schema.String>;
        readonly lessAgencyCommissions: Schema.optionalKey<Schema.String>;
        readonly lessBadDebts: Schema.optionalKey<Schema.String>;
        readonly note: Schema.optionalKey<Schema.String>;
    }>>;
    readonly transport: Schema.optionalKey<Schema.Literals<readonly ["email", "sftp", "browser"]>>;
}>>, never, Schema.toCodecJson<Schema.Struct<{
    readonly createdAt: Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>;
    readonly updatedAt: Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>;
    readonly deletedAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>>>;
    readonly id: Schema.refine<Uuid<import("../../db/src/index.js").RoyaltySubmission>, Schema.String>;
    readonly stationId: Schema.refine<Uuid<import("../../db/src/index.js").Station>, Schema.String>;
    readonly target: Schema.Literals<readonly ["soundexchange", "bmi", "ascap", "sesac"]>;
    readonly transport: Schema.Literals<readonly ["email", "sftp", "browser"]>;
    readonly periodFrom: Schema.refine<import("../../db/src/index.js").CalendarDate, Schema.String>;
    readonly periodTo: Schema.refine<import("../../db/src/index.js").CalendarDate, Schema.String>;
    readonly status: Schema.Literals<readonly ["pending", "preflight_failed", "awaiting_approval", "awaiting_mfa", "submitting", "submitted", "filed_elsewhere", "accepted", "rejected", "remediating", "needs_human"]>;
    readonly attempt: Schema.Int;
    readonly workflowInstanceId: Schema.optionalKey<Schema.NullishOr<Schema.refine<ExternalId<"workflowInstance">, Schema.NonEmptyString>>>;
    readonly artifactKey: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").ObjectKey, Schema.NonEmptyString>>>;
    readonly proofKey: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").ObjectKey, Schema.NonEmptyString>>>;
    readonly liveViewUrl: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Url, Schema.String>>>;
    readonly preflightIssues: Schema.$Array<Schema.Struct<{
        readonly severity: Schema.Literals<readonly ["error", "warning"]>;
        readonly code: Schema.Literals<readonly ["missing_isrc_and_fallback", "missing_artist", "missing_artist_and_writer", "missing_writer", "missing_service_url", "lossy_ascii", "unknown_audience"]>;
        readonly count: Schema.Int;
    }>>;
    readonly agentTrace: Schema.$Array<Schema.String>;
    readonly externalReference: Schema.optionalKey<Schema.NullishOr<Schema.String>>;
    readonly lastError: Schema.optionalKey<Schema.NullishOr<Schema.String>>;
    readonly submittedAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>>>;
    readonly resolvedAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>>>;
}>>, Schema.toCodecJson<Schema.decodeTo<Schema.Codec<import("./errors.js").BadRequest, {
    readonly _tag: "BadRequest";
    readonly reason: "boundUnreadable" | "creditHeldByTrack" | "cursorDisagreesWithQuery" | "cursorMalformed" | "historyFileEmpty" | "notFilterable" | "notSortable" | "periodIncomplete" | "periodInverted" | "periodTooLong" | "preferenceMalformed" | "royaltyEmailNotAllowed" | "royaltyTransportNotOffered" | "royaltyTransportNotTestable" | "spanTooLong" | "unknownView" | "viewKindImmutable";
}, never, never>, Schema.$Record<Schema.String, Schema.Unknown>, never, never> | Schema.decodeTo<Schema.Codec<import("./errors.js").Conflict, {
    readonly _tag: "Conflict";
    readonly reason: "audienceImportChanged" | "audiencePlatformOverlaps" | "builtInRoleImmutable" | "historyImportNotApplied" | "historyImportNotInReview" | "historyImportRunning" | "historyImportUnanswered" | "importFileMalformed" | "importRunOpen" | "lastOwner" | "noAudioToSegment" | "oauthClientRegistrationRefused" | "playNotMatched" | "retentionItemPurged" | "roleInUse" | "roleNameTaken" | "royaltyImportRunning" | "royaltyPeriodAlreadyFiled" | "royaltySurveyRunning" | "royaltyTransitionRefused" | "secretAlreadyIssued" | "sourceKeyExists" | "tokenAlreadyRotated" | "tokenExpired" | "trackNotMatched" | "viewSlugTaken";
}, never, never>, Schema.$Record<Schema.String, Schema.Unknown>, never, never> | Schema.decodeTo<Schema.Codec<import("./errors.js").Forbidden, {
    readonly _tag: "Forbidden";
}, never, never>, Schema.$Record<Schema.String, Schema.Unknown>, never, never> | Schema.decodeTo<Schema.Codec<import("./errors.js").NotFound, {
    readonly _tag: "NotFound";
}, never, never>, Schema.$Record<Schema.String, Schema.Unknown>, never, never> | Schema.decodeTo<Schema.Codec<import("./errors.js").StationReadOnly, {
    readonly _tag: "StationReadOnly";
    readonly reason: string;
}, never, never>, Schema.$Record<Schema.String, Schema.Unknown>, never, never> | Schema.decodeTo<Schema.Codec<import("./errors.js").Unauthorized, {
    readonly _tag: "Unauthorized";
}, never, never>, Schema.$Record<Schema.String, Schema.Unknown>, never, never>>, never, never> | HttpApiEndpoint.HttpApiEndpoint<"audience", "GET", "/api/v1/reports/audience", never, Schema.toCodecStringTree<Schema.Struct<{
    from: Schema.optional<Schema.refine<import("../../db/src/index.js").CalendarDate, Schema.String>>;
    to: Schema.optional<Schema.refine<import("../../db/src/index.js").CalendarDate, Schema.String>>;
    span: Schema.optional<Schema.Literals<readonly ["quarter", "month", "half-may"]>>;
}>>, never, never, Schema.toCodecJson<Schema.Struct<{
    readonly period: Schema.Struct<{
        readonly from: Schema.refine<import("../../db/src/index.js").CalendarDate, Schema.String>;
        readonly to: Schema.refine<import("../../db/src/index.js").CalendarDate, Schema.String>;
        readonly timeZone: Schema.refine<import("../../db/src/index.js").TimeZone, Schema.String>;
        readonly startsAt: Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>;
        readonly endsBefore: Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>;
        readonly isDefault: Schema.Boolean;
    }>;
    readonly shows: Schema.$Array<Schema.Struct<{
        readonly plays: Schema.Int;
        readonly playedSeconds: Schema.Int;
        readonly peakListeners: Schema.Int;
        readonly averageListeners: Schema.Finite;
        readonly listenerHours: Schema.Finite;
        readonly showId: Schema.optionalKey<Schema.NullishOr<Schema.refine<Uuid<Show>, Schema.String>>>;
        readonly name: Schema.optionalKey<Schema.NullishOr<Schema.String>>;
        readonly airingCount: Schema.Int;
        readonly airings: Schema.$Array<Schema.Struct<{
            readonly plays: Schema.Int;
            readonly playedSeconds: Schema.Int;
            readonly peakListeners: Schema.Int;
            readonly averageListeners: Schema.Finite;
            readonly listenerHours: Schema.Finite;
            readonly airingId: Schema.refine<Uuid<import("../../db/src/index.js").Airing>, Schema.String>;
            readonly startedAt: Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>;
            readonly endedAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>>>;
            readonly filledBy: Schema.Literals<readonly ["live", "backup"]>;
        }>>;
    }>>;
    readonly unattributedPlays: Schema.Int;
}>>, Schema.toCodecJson<Schema.decodeTo<Schema.Codec<import("./errors.js").BadRequest, {
    readonly _tag: "BadRequest";
    readonly reason: "boundUnreadable" | "creditHeldByTrack" | "cursorDisagreesWithQuery" | "cursorMalformed" | "historyFileEmpty" | "notFilterable" | "notSortable" | "periodIncomplete" | "periodInverted" | "periodTooLong" | "preferenceMalformed" | "royaltyEmailNotAllowed" | "royaltyTransportNotOffered" | "royaltyTransportNotTestable" | "spanTooLong" | "unknownView" | "viewKindImmutable";
}, never, never>, Schema.$Record<Schema.String, Schema.Unknown>, never, never> | Schema.decodeTo<Schema.Codec<import("./errors.js").Forbidden, {
    readonly _tag: "Forbidden";
}, never, never>, Schema.$Record<Schema.String, Schema.Unknown>, never, never> | Schema.decodeTo<Schema.Codec<import("./errors.js").NotFound, {
    readonly _tag: "NotFound";
}, never, never>, Schema.$Record<Schema.String, Schema.Unknown>, never, never> | Schema.decodeTo<Schema.Codec<import("./errors.js").Unauthorized, {
    readonly _tag: "Unauthorized";
}, never, never>, Schema.$Record<Schema.String, Schema.Unknown>, never, never>>, never, never> | HttpApiEndpoint.HttpApiEndpoint<"clearTargetCredentials", "DELETE", "/api/v1/reports/targets/:target/credentials", Schema.toCodecStringTree<Schema.Struct<{
    target: Schema.Literals<readonly ["soundexchange", "bmi", "ascap", "sesac"]>;
}>>, never, never, never, Schema.toCodecJson<Schema.Struct<{
    readonly createdAt: Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>;
    readonly updatedAt: Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>;
    readonly deletedAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>>>;
    readonly id: Schema.refine<Uuid<import("../../db/src/index.js").RoyaltyTargetConfig>, Schema.String>;
    readonly stationId: Schema.refine<Uuid<import("../../db/src/index.js").Station>, Schema.String>;
    readonly target: Schema.Literals<readonly ["soundexchange", "bmi", "ascap", "sesac"]>;
    readonly enabled: Schema.Boolean;
    readonly transport: Schema.Literals<readonly ["email", "sftp", "browser"]>;
    readonly transmissionCategory: Schema.Literals<readonly ["A", "B", "C", "H", "I", "J", "K"]>;
    readonly accountNumber: Schema.optionalKey<Schema.NullishOr<Schema.String>>;
    readonly destinationEmail: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Email, Schema.String>>>;
    readonly sftpHost: Schema.optionalKey<Schema.NullishOr<Schema.String>>;
    readonly sftpPort: Schema.Int;
    readonly sftpPath: Schema.optionalKey<Schema.NullishOr<Schema.String>>;
    readonly sftpHostKeyFingerprint: Schema.optionalKey<Schema.NullishOr<Schema.decodeTo<Schema.refine<import("../../types/src/index.js").SshHostKeyFingerprint, Schema.String>, Schema.String, never, never>>>;
    readonly sftpPublicKey: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").SshPublicKey, Schema.String>>>;
    readonly requireApproval: Schema.Boolean;
    readonly hasCredentials: Schema.Boolean;
    readonly credentialFields: Schema.optionalKey<Schema.NullishOr<Schema.$Array<Schema.Literals<readonly ["username", "password", "totpSeed", "sftpPrivateKey"]>>>>;
    readonly credentialsUpdatedAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>>>;
    readonly hasSessionState: Schema.Boolean;
    readonly addedAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>>>;
}>>, Schema.toCodecJson<Schema.decodeTo<Schema.Codec<import("./errors.js").Forbidden, {
    readonly _tag: "Forbidden";
}, never, never>, Schema.$Record<Schema.String, Schema.Unknown>, never, never> | Schema.decodeTo<Schema.Codec<import("./errors.js").NotFound, {
    readonly _tag: "NotFound";
}, never, never>, Schema.$Record<Schema.String, Schema.Unknown>, never, never> | Schema.decodeTo<Schema.Codec<import("./errors.js").StationReadOnly, {
    readonly _tag: "StationReadOnly";
    readonly reason: string;
}, never, never>, Schema.$Record<Schema.String, Schema.Unknown>, never, never> | Schema.decodeTo<Schema.Codec<import("./errors.js").Unauthorized, {
    readonly _tag: "Unauthorized";
}, never, never>, Schema.$Record<Schema.String, Schema.Unknown>, never, never>>, never, never> | HttpApiEndpoint.HttpApiEndpoint<"dataGaps", "GET", "/api/v1/reports/data-gaps", never, Schema.toCodecStringTree<Schema.Struct<{
    limit: Schema.optional<Schema.decodeTo<Schema.Number, Schema.String, never, never>>;
    cursor: Schema.optional<Schema.refine<import("../../types/src/index.js").PageCursor, Schema.String>>;
    q: Schema.optional<Schema.String>;
    sort: Schema.optional<Schema.refine<readonly import("./list-resource.js").SortKey<"from">[], Schema.decodeTo<Schema.$Array<Schema.String>, Schema.Union<readonly [Schema.String, Schema.$Array<Schema.String>]>, never, never>>>;
    expand: Schema.optional<Schema.refine<readonly never[], Schema.decodeTo<Schema.$Array<Schema.String>, Schema.Union<readonly [Schema.String, Schema.$Array<Schema.String>]>, never, never>>>;
    fields: Schema.optional<Schema.refine<readonly ("from" | "missing" | "to")[], Schema.decodeTo<Schema.$Array<Schema.String>, Schema.Union<readonly [Schema.String, Schema.$Array<Schema.String>]>, never, never>>>;
    from: Schema.refine<import("../../db/src/index.js").CalendarDate, Schema.String>;
    to: Schema.refine<import("../../db/src/index.js").CalendarDate, Schema.String>;
}>>, never, never, Schema.toCodecJson<Schema.Union<readonly [Schema.Struct<{
    readonly items: Schema.$Array<Schema.Struct<{
        readonly from: Schema.refine<import("../../db/src/index.js").CalendarDate, Schema.String>;
    } & import("./list-resource.js").OptionalFields<{
        readonly to: Schema.refine<import("../../db/src/index.js").CalendarDate, Schema.String>;
        readonly missing: Schema.Literals<readonly ["plays", "audience"]>;
    }> & import("./list-resource.js").RelationFields<{}>>>;
    readonly nextCursor: Schema.NullOr<Schema.refine<import("../../types/src/index.js").PageCursor, Schema.String>>;
    readonly fields: Schema.$Array<Schema.Literals<readonly ("from" | "missing" | "to")[]>>;
}>, Schema.Struct<{
    readonly items: Schema.$Array<Schema.Struct<{
        readonly from: Schema.refine<import("../../db/src/index.js").CalendarDate, Schema.String>;
        readonly to: Schema.refine<import("../../db/src/index.js").CalendarDate, Schema.String>;
        readonly missing: Schema.Literals<readonly ["plays", "audience"]>;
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
}, never, never>, Schema.$Record<Schema.String, Schema.Unknown>, never, never>>, never, never> | HttpApiEndpoint.HttpApiEndpoint<"deliveries", "GET", "/api/v1/reports/deliveries", never, Schema.toCodecStringTree<Schema.Struct<{
    limit: Schema.optional<Schema.decodeTo<Schema.Number, Schema.String, never, never>>;
    cursor: Schema.optional<Schema.refine<import("../../types/src/index.js").PageCursor, Schema.String>>;
    q: Schema.optional<Schema.String>;
    sort: Schema.optional<Schema.refine<readonly import("./list-resource.js").SortKey<"createdAt" | "updatedAt">[], Schema.decodeTo<Schema.$Array<Schema.String>, Schema.Union<readonly [Schema.String, Schema.$Array<Schema.String>]>, never, never>>>;
    expand: Schema.optional<Schema.refine<readonly never[], Schema.decodeTo<Schema.$Array<Schema.String>, Schema.Union<readonly [Schema.String, Schema.$Array<Schema.String>]>, never, never>>>;
    fields: Schema.optional<Schema.refine<readonly ("attempts" | "claimedAt" | "createdAt" | "deletedAt" | "error" | "format" | "id" | "outcome" | "periodFrom" | "periodTo" | "recipients" | "sentAt" | "stationId" | "updatedAt")[], Schema.decodeTo<Schema.$Array<Schema.String>, Schema.Union<readonly [Schema.String, Schema.$Array<Schema.String>]>, never, never>>>;
    since: Schema.optionalKey<Schema.compose<Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>, Schema.String>>;
}>>, never, never, Schema.toCodecJson<Schema.Union<readonly [Schema.Struct<{
    readonly items: Schema.$Array<Schema.Struct<{
        readonly id: Schema.refine<Uuid<import("../../db/src/index.js").ReportDelivery>, Schema.String>;
    } & import("./list-resource.js").OptionalFields<{
        readonly createdAt: Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>;
        readonly updatedAt: Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>;
        readonly deletedAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>>>;
        readonly stationId: Schema.refine<Uuid<import("../../db/src/index.js").Station>, Schema.String>;
        readonly periodFrom: Schema.refine<import("../../db/src/index.js").CalendarDate, Schema.String>;
        readonly periodTo: Schema.refine<import("../../db/src/index.js").CalendarDate, Schema.String>;
        readonly format: Schema.Literals<readonly ["general", "soundexchange", "bmi", "ascap", "sesac", "prs"]>;
        readonly recipients: Schema.$Array<Schema.refine<import("../../types/src/index.js").Email, Schema.String>>;
        readonly outcome: Schema.Literals<readonly ["pending", "sent", "failed"]>;
        readonly attempts: Schema.Int;
        readonly error: Schema.optionalKey<Schema.NullishOr<Schema.String>>;
        readonly claimedAt: Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>;
        readonly sentAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>>>;
    }> & import("./list-resource.js").RelationFields<{}>>>;
    readonly nextCursor: Schema.NullOr<Schema.refine<import("../../types/src/index.js").PageCursor, Schema.String>>;
    readonly fields: Schema.$Array<Schema.Literals<readonly ("attempts" | "claimedAt" | "createdAt" | "deletedAt" | "error" | "format" | "id" | "outcome" | "periodFrom" | "periodTo" | "recipients" | "sentAt" | "stationId" | "updatedAt")[]>>;
}>, Schema.Struct<{
    readonly items: Schema.$Array<Schema.Struct<{
        readonly createdAt: Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>;
        readonly updatedAt: Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>;
        readonly deletedAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>>>;
        readonly id: Schema.refine<Uuid<import("../../db/src/index.js").ReportDelivery>, Schema.String>;
        readonly stationId: Schema.refine<Uuid<import("../../db/src/index.js").Station>, Schema.String>;
        readonly periodFrom: Schema.refine<import("../../db/src/index.js").CalendarDate, Schema.String>;
        readonly periodTo: Schema.refine<import("../../db/src/index.js").CalendarDate, Schema.String>;
        readonly format: Schema.Literals<readonly ["general", "soundexchange", "bmi", "ascap", "sesac", "prs"]>;
        readonly recipients: Schema.$Array<Schema.refine<import("../../types/src/index.js").Email, Schema.String>>;
        readonly outcome: Schema.Literals<readonly ["pending", "sent", "failed"]>;
        readonly attempts: Schema.Int;
        readonly error: Schema.optionalKey<Schema.NullishOr<Schema.String>>;
        readonly claimedAt: Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>;
        readonly sentAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>>>;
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
}, never, never>, Schema.$Record<Schema.String, Schema.Unknown>, never, never>>, never, never> | HttpApiEndpoint.HttpApiEndpoint<"deliverySettings", "GET", "/api/v1/reports/delivery", never, never, never, never, Schema.toCodecJson<Schema.Struct<{
    readonly createdAt: Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>;
    readonly updatedAt: Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>;
    readonly deletedAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>>>;
    readonly id: Schema.refine<Uuid<import("../../db/src/index.js").ReportDeliverySettings>, Schema.String>;
    readonly enabled: Schema.Boolean;
    readonly recipients: Schema.$Array<Schema.refine<import("../../types/src/index.js").Email, Schema.String>>;
    readonly format: Schema.Literals<readonly ["general", "soundexchange", "bmi", "ascap", "sesac"]>;
    readonly transmissionCategory: Schema.Literals<readonly ["A", "B", "C", "H", "I", "J", "K"]>;
}>>, Schema.toCodecJson<Schema.decodeTo<Schema.Codec<import("./errors.js").Forbidden, {
    readonly _tag: "Forbidden";
}, never, never>, Schema.$Record<Schema.String, Schema.Unknown>, never, never> | Schema.decodeTo<Schema.Codec<import("./errors.js").NotFound, {
    readonly _tag: "NotFound";
}, never, never>, Schema.$Record<Schema.String, Schema.Unknown>, never, never> | Schema.decodeTo<Schema.Codec<import("./errors.js").Unauthorized, {
    readonly _tag: "Unauthorized";
}, never, never>, Schema.$Record<Schema.String, Schema.Unknown>, never, never>>, never, never> | HttpApiEndpoint.HttpApiEndpoint<"enrich", "POST", "/api/v1/reports/enrich", never, never, Schema.toCodecJson<Schema.Struct<{
    readonly from: Schema.optionalKey<Schema.refine<import("../../db/src/index.js").CalendarDate, Schema.String>>;
    readonly to: Schema.optionalKey<Schema.refine<import("../../db/src/index.js").CalendarDate, Schema.String>>;
    readonly span: Schema.optionalKey<Schema.Literals<readonly ["quarter", "month", "half-may"]>>;
}>>, never, Schema.toCodecJson<Schema.Struct<{
    readonly from: Schema.refine<import("../../db/src/index.js").CalendarDate, Schema.String>;
    readonly to: Schema.refine<import("../../db/src/index.js").CalendarDate, Schema.String>;
    readonly requeuedPlays: Schema.Int;
}>>, Schema.toCodecJson<Schema.decodeTo<Schema.Codec<import("./errors.js").BadRequest, {
    readonly _tag: "BadRequest";
    readonly reason: "boundUnreadable" | "creditHeldByTrack" | "cursorDisagreesWithQuery" | "cursorMalformed" | "historyFileEmpty" | "notFilterable" | "notSortable" | "periodIncomplete" | "periodInverted" | "periodTooLong" | "preferenceMalformed" | "royaltyEmailNotAllowed" | "royaltyTransportNotOffered" | "royaltyTransportNotTestable" | "spanTooLong" | "unknownView" | "viewKindImmutable";
}, never, never>, Schema.$Record<Schema.String, Schema.Unknown>, never, never> | Schema.decodeTo<Schema.Codec<import("./errors.js").Forbidden, {
    readonly _tag: "Forbidden";
}, never, never>, Schema.$Record<Schema.String, Schema.Unknown>, never, never> | Schema.decodeTo<Schema.Codec<import("./errors.js").NotFound, {
    readonly _tag: "NotFound";
}, never, never>, Schema.$Record<Schema.String, Schema.Unknown>, never, never> | Schema.decodeTo<Schema.Codec<import("./errors.js").StationReadOnly, {
    readonly _tag: "StationReadOnly";
    readonly reason: string;
}, never, never>, Schema.$Record<Schema.String, Schema.Unknown>, never, never> | Schema.decodeTo<Schema.Codec<import("./errors.js").Unauthorized, {
    readonly _tag: "Unauthorized";
}, never, never>, Schema.$Record<Schema.String, Schema.Unknown>, never, never>>, never, never> | HttpApiEndpoint.HttpApiEndpoint<"filingCheck", "GET", "/api/v1/reports/submissions/:submissionId/check", Schema.toCodecStringTree<Schema.Struct<{
    submissionId: Schema.refine<Uuid<import("../../db/src/index.js").RoyaltySubmission>, Schema.String>;
}>>, never, never, never, Schema.toCodecJson<Schema.Struct<{
    readonly stale: Schema.Boolean;
}>>, Schema.toCodecJson<Schema.decodeTo<Schema.Codec<import("./errors.js").BadRequest, {
    readonly _tag: "BadRequest";
    readonly reason: "boundUnreadable" | "creditHeldByTrack" | "cursorDisagreesWithQuery" | "cursorMalformed" | "historyFileEmpty" | "notFilterable" | "notSortable" | "periodIncomplete" | "periodInverted" | "periodTooLong" | "preferenceMalformed" | "royaltyEmailNotAllowed" | "royaltyTransportNotOffered" | "royaltyTransportNotTestable" | "spanTooLong" | "unknownView" | "viewKindImmutable";
}, never, never>, Schema.$Record<Schema.String, Schema.Unknown>, never, never> | Schema.decodeTo<Schema.Codec<import("./errors.js").Forbidden, {
    readonly _tag: "Forbidden";
}, never, never>, Schema.$Record<Schema.String, Schema.Unknown>, never, never> | Schema.decodeTo<Schema.Codec<import("./errors.js").NotFound, {
    readonly _tag: "NotFound";
}, never, never>, Schema.$Record<Schema.String, Schema.Unknown>, never, never> | Schema.decodeTo<Schema.Codec<import("./errors.js").Unauthorized, {
    readonly _tag: "Unauthorized";
}, never, never>, Schema.$Record<Schema.String, Schema.Unknown>, never, never>>, never, never> | HttpApiEndpoint.HttpApiEndpoint<"filingPreview", "GET", "/api/v1/reports/submissions/:submissionId/preview", Schema.toCodecStringTree<Schema.Struct<{
    submissionId: Schema.refine<Uuid<import("../../db/src/index.js").RoyaltySubmission>, Schema.String>;
}>>, never, never, never, Schema.toCodecJson<Schema.Struct<{
    readonly filename: Schema.NonEmptyString;
    readonly rowCount: Schema.Int;
    readonly totals: Schema.Struct<{
        readonly recordings: Schema.Int;
        readonly performances: Schema.Int;
        readonly listenerPerformances: Schema.Int;
        readonly playedSeconds: Schema.Int;
        readonly listenerHours: Schema.Finite;
        readonly recordingsWithoutIsrc: Schema.Int;
        readonly performancesWithoutIsrc: Schema.Int;
        readonly recordingsFixableInLibrary: Schema.Int;
        readonly performancesWithoutLibraryTrack: Schema.Int;
        readonly playsWithUnknownAudience: Schema.Int;
    }>;
    readonly listenerHours: Schema.Finite;
    readonly columns: Schema.$Array<Schema.Struct<{
        readonly name: Schema.String;
        readonly field: Schema.NullOr<Schema.Literals<readonly ["title", "artist", "album", "label", "isrc", "writer", "plays", "listeners"]>>;
        readonly constant: Schema.NullOr<Schema.String>;
    }>>;
    readonly missing: Schema.$Array<Schema.Struct<{
        readonly field: Schema.Literals<readonly ["title", "artist", "album", "label", "isrc", "writer"]>;
        readonly rows: Schema.Int;
    }>>;
    readonly submissionId: Schema.refine<Uuid<import("../../db/src/index.js").RoyaltySubmission>, Schema.String>;
    readonly transport: Schema.Literals<readonly ["email", "sftp", "browser"]>;
    readonly mail: Schema.NullOr<Schema.Struct<{
        readonly to: Schema.refine<import("../../types/src/index.js").Email, Schema.String>;
        readonly replyTo: Schema.refine<import("../../types/src/index.js").Email, Schema.String>;
        readonly subject: Schema.String;
        readonly text: Schema.String;
    }>>;
    readonly problem: Schema.NullOr<Schema.String>;
}>>, Schema.toCodecJson<Schema.decodeTo<Schema.Codec<import("./errors.js").BadRequest, {
    readonly _tag: "BadRequest";
    readonly reason: "boundUnreadable" | "creditHeldByTrack" | "cursorDisagreesWithQuery" | "cursorMalformed" | "historyFileEmpty" | "notFilterable" | "notSortable" | "periodIncomplete" | "periodInverted" | "periodTooLong" | "preferenceMalformed" | "royaltyEmailNotAllowed" | "royaltyTransportNotOffered" | "royaltyTransportNotTestable" | "spanTooLong" | "unknownView" | "viewKindImmutable";
}, never, never>, Schema.$Record<Schema.String, Schema.Unknown>, never, never> | Schema.decodeTo<Schema.Codec<import("./errors.js").Forbidden, {
    readonly _tag: "Forbidden";
}, never, never>, Schema.$Record<Schema.String, Schema.Unknown>, never, never> | Schema.decodeTo<Schema.Codec<import("./errors.js").NotFound, {
    readonly _tag: "NotFound";
}, never, never>, Schema.$Record<Schema.String, Schema.Unknown>, never, never> | Schema.decodeTo<Schema.Codec<import("./errors.js").Unauthorized, {
    readonly _tag: "Unauthorized";
}, never, never>, Schema.$Record<Schema.String, Schema.Unknown>, never, never>>, never, never> | HttpApiEndpoint.HttpApiEndpoint<"filingRows", "GET", "/api/v1/reports/submissions/:submissionId/rows", Schema.toCodecStringTree<Schema.Struct<{
    submissionId: Schema.refine<Uuid<import("../../db/src/index.js").RoyaltySubmission>, Schema.String>;
}>>, Schema.toCodecStringTree<Schema.Struct<{
    limit: Schema.optional<Schema.decodeTo<Schema.Number, Schema.String, never, never>>;
    cursor: Schema.optional<Schema.refine<import("../../types/src/index.js").PageCursor, Schema.String>>;
    sort: Schema.optional<Schema.refine<readonly import("./list-resource.js").SortKey<"album" | "artist" | "isrc" | "label" | "line" | "listeners" | "plays" | "title" | "writer">[], Schema.decodeTo<Schema.$Array<Schema.String>, Schema.Union<readonly [Schema.String, Schema.$Array<Schema.String>]>, never, never>>>;
    expand: Schema.optional<Schema.refine<readonly never[], Schema.decodeTo<Schema.$Array<Schema.String>, Schema.Union<readonly [Schema.String, Schema.$Array<Schema.String>]>, never, never>>>;
    fields: Schema.optional<Schema.refine<readonly ("album" | "artist" | "cells" | "isrc" | "label" | "line" | "listeners" | "playId" | "plays" | "title" | "writer")[], Schema.decodeTo<Schema.$Array<Schema.String>, Schema.Union<readonly [Schema.String, Schema.$Array<Schema.String>]>, never, never>>>;
    q: Schema.optionalKey<Schema.String>;
    missing: Schema.optionalKey<Schema.Literals<readonly ["title", "artist", "album", "label", "isrc", "writer"]>>;
}>>, never, never, Schema.toCodecJson<Schema.Union<readonly [Schema.Struct<{
    readonly items: Schema.$Array<Schema.Struct<{
        readonly line: Schema.Int;
    } & import("./list-resource.js").OptionalFields<{
        readonly playId: Schema.NullOr<Schema.refine<Uuid<Play>, Schema.String>>;
        readonly title: Schema.String;
        readonly artist: Schema.String;
        readonly album: Schema.String;
        readonly label: Schema.String;
        readonly isrc: Schema.String;
        readonly writer: Schema.String;
        readonly plays: Schema.Int;
        readonly listeners: Schema.Int;
        readonly cells: Schema.$Array<Schema.String>;
    }> & import("./list-resource.js").RelationFields<{}>>>;
    readonly nextCursor: Schema.NullOr<Schema.refine<import("../../types/src/index.js").PageCursor, Schema.String>>;
    readonly fields: Schema.$Array<Schema.Literals<readonly ("album" | "artist" | "cells" | "isrc" | "label" | "line" | "listeners" | "playId" | "plays" | "title" | "writer")[]>>;
}>, Schema.Struct<{
    readonly items: Schema.$Array<Schema.Struct<{
        readonly line: Schema.Int;
        readonly playId: Schema.NullOr<Schema.refine<Uuid<Play>, Schema.String>>;
        readonly title: Schema.String;
        readonly artist: Schema.String;
        readonly album: Schema.String;
        readonly label: Schema.String;
        readonly isrc: Schema.String;
        readonly writer: Schema.String;
        readonly plays: Schema.Int;
        readonly listeners: Schema.Int;
        readonly cells: Schema.$Array<Schema.String>;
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
}, never, never>, Schema.$Record<Schema.String, Schema.Unknown>, never, never>>, never, never> | HttpApiEndpoint.HttpApiEndpoint<"generateTargetKey", "POST", "/api/v1/reports/targets/:target/ssh-key", Schema.toCodecStringTree<Schema.Struct<{
    target: Schema.Literals<readonly ["soundexchange", "bmi", "ascap", "sesac"]>;
}>>, never, never, never, Schema.toCodecJson<Schema.Struct<{
    readonly createdAt: Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>;
    readonly updatedAt: Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>;
    readonly deletedAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>>>;
    readonly id: Schema.refine<Uuid<import("../../db/src/index.js").RoyaltyTargetConfig>, Schema.String>;
    readonly stationId: Schema.refine<Uuid<import("../../db/src/index.js").Station>, Schema.String>;
    readonly target: Schema.Literals<readonly ["soundexchange", "bmi", "ascap", "sesac"]>;
    readonly enabled: Schema.Boolean;
    readonly transport: Schema.Literals<readonly ["email", "sftp", "browser"]>;
    readonly transmissionCategory: Schema.Literals<readonly ["A", "B", "C", "H", "I", "J", "K"]>;
    readonly accountNumber: Schema.optionalKey<Schema.NullishOr<Schema.String>>;
    readonly destinationEmail: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Email, Schema.String>>>;
    readonly sftpHost: Schema.optionalKey<Schema.NullishOr<Schema.String>>;
    readonly sftpPort: Schema.Int;
    readonly sftpPath: Schema.optionalKey<Schema.NullishOr<Schema.String>>;
    readonly sftpHostKeyFingerprint: Schema.optionalKey<Schema.NullishOr<Schema.decodeTo<Schema.refine<import("../../types/src/index.js").SshHostKeyFingerprint, Schema.String>, Schema.String, never, never>>>;
    readonly sftpPublicKey: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").SshPublicKey, Schema.String>>>;
    readonly requireApproval: Schema.Boolean;
    readonly hasCredentials: Schema.Boolean;
    readonly credentialFields: Schema.optionalKey<Schema.NullishOr<Schema.$Array<Schema.Literals<readonly ["username", "password", "totpSeed", "sftpPrivateKey"]>>>>;
    readonly credentialsUpdatedAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>>>;
    readonly hasSessionState: Schema.Boolean;
    readonly addedAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>>>;
}>>, Schema.toCodecJson<Schema.decodeTo<Schema.Codec<import("./errors.js").BadRequest, {
    readonly _tag: "BadRequest";
    readonly reason: "boundUnreadable" | "creditHeldByTrack" | "cursorDisagreesWithQuery" | "cursorMalformed" | "historyFileEmpty" | "notFilterable" | "notSortable" | "periodIncomplete" | "periodInverted" | "periodTooLong" | "preferenceMalformed" | "royaltyEmailNotAllowed" | "royaltyTransportNotOffered" | "royaltyTransportNotTestable" | "spanTooLong" | "unknownView" | "viewKindImmutable";
}, never, never>, Schema.$Record<Schema.String, Schema.Unknown>, never, never> | Schema.decodeTo<Schema.Codec<import("./errors.js").Forbidden, {
    readonly _tag: "Forbidden";
}, never, never>, Schema.$Record<Schema.String, Schema.Unknown>, never, never> | Schema.decodeTo<Schema.Codec<import("./errors.js").NotFound, {
    readonly _tag: "NotFound";
}, never, never>, Schema.$Record<Schema.String, Schema.Unknown>, never, never> | Schema.decodeTo<Schema.Codec<import("./errors.js").StationReadOnly, {
    readonly _tag: "StationReadOnly";
    readonly reason: string;
}, never, never>, Schema.$Record<Schema.String, Schema.Unknown>, never, never> | Schema.decodeTo<Schema.Codec<import("./errors.js").Unauthorized, {
    readonly _tag: "Unauthorized";
}, never, never>, Schema.$Record<Schema.String, Schema.Unknown>, never, never>>, never, never> | HttpApiEndpoint.HttpApiEndpoint<"issues", "GET", "/api/v1/reports/issues", never, Schema.toCodecStringTree<Schema.Struct<{
    limit: Schema.optional<Schema.decodeTo<Schema.Number, Schema.String, never, never>>;
    cursor: Schema.optional<Schema.refine<import("../../types/src/index.js").PageCursor, Schema.String>>;
    q: Schema.optional<Schema.String>;
    sort: Schema.optional<Schema.refine<readonly import("./list-resource.js").SortKey<"createdAt" | "updatedAt">[], Schema.decodeTo<Schema.$Array<Schema.String>, Schema.Union<readonly [Schema.String, Schema.$Array<Schema.String>]>, never, never>>>;
    expand: Schema.optional<Schema.refine<readonly never[], Schema.decodeTo<Schema.$Array<Schema.String>, Schema.Union<readonly [Schema.String, Schema.$Array<Schema.String>]>, never, never>>>;
    fields: Schema.optional<Schema.refine<readonly ("affectedRows" | "agentAnalysis" | "category" | "createdAt" | "deletedAt" | "draftReplyBody" | "draftReplySubject" | "draftReplyTo" | "id" | "proposedAction" | "rawMailKey" | "replySentAt" | "resolutionNote" | "source" | "stationId" | "status" | "submissionId" | "summary" | "target" | "tier" | "updatedAt")[], Schema.decodeTo<Schema.$Array<Schema.String>, Schema.Union<readonly [Schema.String, Schema.$Array<Schema.String>]>, never, never>>>;
    since: Schema.optionalKey<Schema.compose<Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>, Schema.String>>;
}>>, never, never, Schema.toCodecJson<Schema.Union<readonly [Schema.Struct<{
    readonly items: Schema.$Array<Schema.Struct<{
        readonly id: Schema.refine<Uuid<import("../../db/src/index.js").RoyaltyIssue>, Schema.String>;
    } & import("./list-resource.js").OptionalFields<{
        readonly createdAt: Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>;
        readonly updatedAt: Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>;
        readonly deletedAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>>>;
        readonly stationId: Schema.refine<Uuid<import("../../db/src/index.js").Station>, Schema.String>;
        readonly submissionId: Schema.optionalKey<Schema.NullishOr<Schema.refine<Uuid<import("../../db/src/index.js").RoyaltySubmission>, Schema.String>>>;
        readonly target: Schema.Literals<readonly ["soundexchange", "bmi", "ascap", "sesac"]>;
        readonly source: Schema.Literals<readonly ["preflight", "email", "portal"]>;
        readonly tier: Schema.Literals<readonly [1, 2, 3, 4]>;
        readonly category: Schema.Literals<readonly ["format_error", "missing_isrc", "missing_metadata", "ath_mismatch", "duplicate_period", "audit_request", "billing_dispute", "auth_failed", "other"]>;
        readonly summary: Schema.NonEmptyString;
        readonly rawMailKey: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").ObjectKey, Schema.NonEmptyString>>>;
        readonly affectedRows: Schema.$Array<Schema.String>;
        readonly status: Schema.Literals<readonly ["open", "auto_remediating", "awaiting_approval", "resolved", "escalated"]>;
        readonly proposedAction: Schema.optionalKey<Schema.NullishOr<Schema.String>>;
        readonly resolutionNote: Schema.optionalKey<Schema.NullishOr<Schema.String>>;
        readonly agentAnalysis: Schema.optionalKey<Schema.NullishOr<Schema.String>>;
        readonly draftReplyTo: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Email, Schema.String>>>;
        readonly draftReplySubject: Schema.optionalKey<Schema.NullishOr<Schema.String>>;
        readonly draftReplyBody: Schema.optionalKey<Schema.NullishOr<Schema.String>>;
        readonly replySentAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>>>;
    }> & import("./list-resource.js").RelationFields<{}>>>;
    readonly nextCursor: Schema.NullOr<Schema.refine<import("../../types/src/index.js").PageCursor, Schema.String>>;
    readonly fields: Schema.$Array<Schema.Literals<readonly ("affectedRows" | "agentAnalysis" | "category" | "createdAt" | "deletedAt" | "draftReplyBody" | "draftReplySubject" | "draftReplyTo" | "id" | "proposedAction" | "rawMailKey" | "replySentAt" | "resolutionNote" | "source" | "stationId" | "status" | "submissionId" | "summary" | "target" | "tier" | "updatedAt")[]>>;
}>, Schema.Struct<{
    readonly items: Schema.$Array<Schema.Struct<{
        readonly createdAt: Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>;
        readonly updatedAt: Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>;
        readonly deletedAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>>>;
        readonly id: Schema.refine<Uuid<import("../../db/src/index.js").RoyaltyIssue>, Schema.String>;
        readonly stationId: Schema.refine<Uuid<import("../../db/src/index.js").Station>, Schema.String>;
        readonly submissionId: Schema.optionalKey<Schema.NullishOr<Schema.refine<Uuid<import("../../db/src/index.js").RoyaltySubmission>, Schema.String>>>;
        readonly target: Schema.Literals<readonly ["soundexchange", "bmi", "ascap", "sesac"]>;
        readonly source: Schema.Literals<readonly ["preflight", "email", "portal"]>;
        readonly tier: Schema.Literals<readonly [1, 2, 3, 4]>;
        readonly category: Schema.Literals<readonly ["format_error", "missing_isrc", "missing_metadata", "ath_mismatch", "duplicate_period", "audit_request", "billing_dispute", "auth_failed", "other"]>;
        readonly summary: Schema.NonEmptyString;
        readonly rawMailKey: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").ObjectKey, Schema.NonEmptyString>>>;
        readonly affectedRows: Schema.$Array<Schema.String>;
        readonly status: Schema.Literals<readonly ["open", "auto_remediating", "awaiting_approval", "resolved", "escalated"]>;
        readonly proposedAction: Schema.optionalKey<Schema.NullishOr<Schema.String>>;
        readonly resolutionNote: Schema.optionalKey<Schema.NullishOr<Schema.String>>;
        readonly agentAnalysis: Schema.optionalKey<Schema.NullishOr<Schema.String>>;
        readonly draftReplyTo: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Email, Schema.String>>>;
        readonly draftReplySubject: Schema.optionalKey<Schema.NullishOr<Schema.String>>;
        readonly draftReplyBody: Schema.optionalKey<Schema.NullishOr<Schema.String>>;
        readonly replySentAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>>>;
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
}, never, never>, Schema.$Record<Schema.String, Schema.Unknown>, never, never>>, never, never> | HttpApiEndpoint.HttpApiEndpoint<"preflight", "GET", "/api/v1/reports/preflight", never, Schema.toCodecStringTree<Schema.Struct<{
    from: Schema.optional<Schema.refine<import("../../db/src/index.js").CalendarDate, Schema.String>>;
    to: Schema.optional<Schema.refine<import("../../db/src/index.js").CalendarDate, Schema.String>>;
    span: Schema.optional<Schema.Literals<readonly ["quarter", "month", "half-may"]>>;
    target: Schema.optional<Schema.Literals<readonly ["soundexchange", "bmi", "ascap", "sesac"]>>;
}>>, never, never, Schema.toCodecJson<Schema.$Array<Schema.Struct<{
    readonly target: Schema.Literals<readonly ["soundexchange", "bmi", "ascap", "sesac"]>;
    readonly from: Schema.refine<import("../../db/src/index.js").CalendarDate, Schema.String>;
    readonly to: Schema.refine<import("../../db/src/index.js").CalendarDate, Schema.String>;
    readonly ready: Schema.Boolean;
    readonly blockingCount: Schema.Int;
    readonly warningCount: Schema.Int;
    readonly listenerPerformances: Schema.Int;
    readonly listenerHours: Schema.Finite;
    readonly replyAddress: Schema.refine<import("../../types/src/index.js").Email, Schema.String>;
    readonly issues: Schema.$Array<Schema.Struct<{
        readonly severity: Schema.Literals<readonly ["error", "warning"]>;
        readonly code: Schema.Literals<readonly ["missing_isrc_and_fallback", "missing_artist", "missing_artist_and_writer", "missing_writer", "missing_service_url", "lossy_ascii", "unknown_audience"]>;
        readonly count: Schema.Int;
    }>>;
}>>>, Schema.toCodecJson<Schema.decodeTo<Schema.Codec<import("./errors.js").BadRequest, {
    readonly _tag: "BadRequest";
    readonly reason: "boundUnreadable" | "creditHeldByTrack" | "cursorDisagreesWithQuery" | "cursorMalformed" | "historyFileEmpty" | "notFilterable" | "notSortable" | "periodIncomplete" | "periodInverted" | "periodTooLong" | "preferenceMalformed" | "royaltyEmailNotAllowed" | "royaltyTransportNotOffered" | "royaltyTransportNotTestable" | "spanTooLong" | "unknownView" | "viewKindImmutable";
}, never, never>, Schema.$Record<Schema.String, Schema.Unknown>, never, never> | Schema.decodeTo<Schema.Codec<import("./errors.js").Forbidden, {
    readonly _tag: "Forbidden";
}, never, never>, Schema.$Record<Schema.String, Schema.Unknown>, never, never> | Schema.decodeTo<Schema.Codec<import("./errors.js").NotFound, {
    readonly _tag: "NotFound";
}, never, never>, Schema.$Record<Schema.String, Schema.Unknown>, never, never> | Schema.decodeTo<Schema.Codec<import("./errors.js").Unauthorized, {
    readonly _tag: "Unauthorized";
}, never, never>, Schema.$Record<Schema.String, Schema.Unknown>, never, never>>, never, never> | HttpApiEndpoint.HttpApiEndpoint<"readTargetHostKey", "POST", "/api/v1/reports/targets/:target/host-key", Schema.toCodecStringTree<Schema.Struct<{
    target: Schema.Literals<readonly ["soundexchange", "bmi", "ascap", "sesac"]>;
}>>, never, Schema.toCodecJson<Schema.Struct<{
    readonly host: Schema.refine<import("../../types/src/index.js").Hostname, Schema.String>;
    readonly port: Schema.Int;
}>>, never, Schema.toCodecJson<Schema.Union<readonly [Schema.Struct<{
    readonly ok: Schema.Literal<true>;
    readonly hostKey: Schema.Struct<{
        readonly host: Schema.refine<import("../../types/src/index.js").Hostname, Schema.String>;
        readonly port: Schema.Int;
        readonly fingerprint: Schema.decodeTo<Schema.refine<import("../../types/src/index.js").SshHostKeyFingerprint, Schema.String>, Schema.String, never, never>;
    }>;
}>, Schema.Struct<{
    readonly ok: Schema.Literal<false>;
    readonly failure: Schema.Literals<readonly ["not_configured", "service_unavailable", "host_not_allowed", "unreachable", "host_key_mismatch", "auth_failed", "path_missing", "permission_denied", "mfa_required", "captcha", "portal_off_origin", "portal_refused", "page_not_loaded", "login_not_confirmed", "model_unavailable", "unknown"]>;
}>]>>, Schema.toCodecJson<Schema.decodeTo<Schema.Codec<import("./errors.js").BadRequest, {
    readonly _tag: "BadRequest";
    readonly reason: "boundUnreadable" | "creditHeldByTrack" | "cursorDisagreesWithQuery" | "cursorMalformed" | "historyFileEmpty" | "notFilterable" | "notSortable" | "periodIncomplete" | "periodInverted" | "periodTooLong" | "preferenceMalformed" | "royaltyEmailNotAllowed" | "royaltyTransportNotOffered" | "royaltyTransportNotTestable" | "spanTooLong" | "unknownView" | "viewKindImmutable";
}, never, never>, Schema.$Record<Schema.String, Schema.Unknown>, never, never> | Schema.decodeTo<Schema.Codec<import("./errors.js").Forbidden, {
    readonly _tag: "Forbidden";
}, never, never>, Schema.$Record<Schema.String, Schema.Unknown>, never, never> | Schema.decodeTo<Schema.Codec<import("./errors.js").NotFound, {
    readonly _tag: "NotFound";
}, never, never>, Schema.$Record<Schema.String, Schema.Unknown>, never, never> | Schema.decodeTo<Schema.Codec<import("./errors.js").StationReadOnly, {
    readonly _tag: "StationReadOnly";
    readonly reason: string;
}, never, never>, Schema.$Record<Schema.String, Schema.Unknown>, never, never> | Schema.decodeTo<Schema.Codec<import("./errors.js").Unauthorized, {
    readonly _tag: "Unauthorized";
}, never, never>, Schema.$Record<Schema.String, Schema.Unknown>, never, never>>, never, never> | HttpApiEndpoint.HttpApiEndpoint<"removeTargetCredential", "DELETE", "/api/v1/reports/targets/:target/credentials/:field", Schema.toCodecStringTree<Schema.Struct<{
    target: Schema.Literals<readonly ["soundexchange", "bmi", "ascap", "sesac"]>;
    field: Schema.Literals<readonly ["username", "password", "totpSeed", "sftpPrivateKey"]>;
}>>, never, never, never, Schema.toCodecJson<Schema.Struct<{
    readonly createdAt: Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>;
    readonly updatedAt: Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>;
    readonly deletedAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>>>;
    readonly id: Schema.refine<Uuid<import("../../db/src/index.js").RoyaltyTargetConfig>, Schema.String>;
    readonly stationId: Schema.refine<Uuid<import("../../db/src/index.js").Station>, Schema.String>;
    readonly target: Schema.Literals<readonly ["soundexchange", "bmi", "ascap", "sesac"]>;
    readonly enabled: Schema.Boolean;
    readonly transport: Schema.Literals<readonly ["email", "sftp", "browser"]>;
    readonly transmissionCategory: Schema.Literals<readonly ["A", "B", "C", "H", "I", "J", "K"]>;
    readonly accountNumber: Schema.optionalKey<Schema.NullishOr<Schema.String>>;
    readonly destinationEmail: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Email, Schema.String>>>;
    readonly sftpHost: Schema.optionalKey<Schema.NullishOr<Schema.String>>;
    readonly sftpPort: Schema.Int;
    readonly sftpPath: Schema.optionalKey<Schema.NullishOr<Schema.String>>;
    readonly sftpHostKeyFingerprint: Schema.optionalKey<Schema.NullishOr<Schema.decodeTo<Schema.refine<import("../../types/src/index.js").SshHostKeyFingerprint, Schema.String>, Schema.String, never, never>>>;
    readonly sftpPublicKey: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").SshPublicKey, Schema.String>>>;
    readonly requireApproval: Schema.Boolean;
    readonly hasCredentials: Schema.Boolean;
    readonly credentialFields: Schema.optionalKey<Schema.NullishOr<Schema.$Array<Schema.Literals<readonly ["username", "password", "totpSeed", "sftpPrivateKey"]>>>>;
    readonly credentialsUpdatedAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>>>;
    readonly hasSessionState: Schema.Boolean;
    readonly addedAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>>>;
}>>, Schema.toCodecJson<Schema.decodeTo<Schema.Codec<import("./errors.js").Forbidden, {
    readonly _tag: "Forbidden";
}, never, never>, Schema.$Record<Schema.String, Schema.Unknown>, never, never> | Schema.decodeTo<Schema.Codec<import("./errors.js").NotFound, {
    readonly _tag: "NotFound";
}, never, never>, Schema.$Record<Schema.String, Schema.Unknown>, never, never> | Schema.decodeTo<Schema.Codec<import("./errors.js").StationReadOnly, {
    readonly _tag: "StationReadOnly";
    readonly reason: string;
}, never, never>, Schema.$Record<Schema.String, Schema.Unknown>, never, never> | Schema.decodeTo<Schema.Codec<import("./errors.js").Unauthorized, {
    readonly _tag: "Unauthorized";
}, never, never>, Schema.$Record<Schema.String, Schema.Unknown>, never, never>>, never, never> | HttpApiEndpoint.HttpApiEndpoint<"royalty", "GET", "/api/v1/reports/royalty", never, Schema.toCodecStringTree<Schema.Struct<{
    from: Schema.optional<Schema.refine<import("../../db/src/index.js").CalendarDate, Schema.String>>;
    to: Schema.optional<Schema.refine<import("../../db/src/index.js").CalendarDate, Schema.String>>;
    span: Schema.optional<Schema.Literals<readonly ["quarter", "month", "half-may"]>>;
}>>, never, never, Schema.toCodecJson<Schema.Struct<{
    readonly period: Schema.Struct<{
        readonly from: Schema.refine<import("../../db/src/index.js").CalendarDate, Schema.String>;
        readonly to: Schema.refine<import("../../db/src/index.js").CalendarDate, Schema.String>;
        readonly timeZone: Schema.refine<import("../../db/src/index.js").TimeZone, Schema.String>;
        readonly startsAt: Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>;
        readonly endsBefore: Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>;
        readonly isDefault: Schema.Boolean;
    }>;
    readonly rows: Schema.$Array<Schema.Struct<{
        readonly title: Schema.NonEmptyString;
        readonly artist: Schema.optionalKey<Schema.NullishOr<Schema.String>>;
        readonly album: Schema.optionalKey<Schema.NullishOr<Schema.String>>;
        readonly label: Schema.optionalKey<Schema.NullishOr<Schema.String>>;
        readonly isrc: Schema.optionalKey<Schema.NullishOr<Schema.decodeTo<Schema.refine<import("../../types/src/index.js").Isrc, Schema.String>, Schema.String, never, never>>>;
        readonly composer: Schema.optionalKey<Schema.NullishOr<Schema.String>>;
        readonly iswc: Schema.optionalKey<Schema.NullishOr<Schema.decodeTo<Schema.refine<import("../../types/src/index.js").Iswc, Schema.String>, Schema.String, never, never>>>;
        readonly trackId: Schema.optionalKey<Schema.NullishOr<Schema.refine<Uuid<Track>, Schema.String>>>;
        readonly playId: Schema.optionalKey<Schema.NullishOr<Schema.refine<Uuid<Play>, Schema.String>>>;
        readonly reportedTitle: Schema.optionalKey<Schema.NullishOr<Schema.NonEmptyString>>;
        readonly reportedArtist: Schema.optionalKey<Schema.NullishOr<Schema.String>>;
        readonly performances: Schema.Int;
        readonly listenerPerformances: Schema.Int;
        readonly playedSeconds: Schema.Int;
        readonly listenerHours: Schema.Finite;
    }>>;
    readonly totals: Schema.Struct<{
        readonly recordings: Schema.Int;
        readonly performances: Schema.Int;
        readonly listenerPerformances: Schema.Int;
        readonly playedSeconds: Schema.Int;
        readonly listenerHours: Schema.Finite;
        readonly recordingsWithoutIsrc: Schema.Int;
        readonly performancesWithoutIsrc: Schema.Int;
        readonly recordingsFixableInLibrary: Schema.Int;
        readonly performancesWithoutLibraryTrack: Schema.Int;
        readonly playsWithUnknownAudience: Schema.Int;
    }>;
    readonly webcast: Schema.Struct<{
        readonly listenerHours: Schema.Finite;
        readonly transmittedHours: Schema.Finite;
        readonly tracksPerHour: Schema.Finite;
        readonly estimatedPerformances: Schema.Finite;
    }>;
    readonly excluded: Schema.Struct<{
        readonly tapePerformances: Schema.Int;
        readonly openPlays: Schema.Int;
        readonly nonTrackPlays: Schema.Int;
    }>;
}>>, Schema.toCodecJson<Schema.decodeTo<Schema.Codec<import("./errors.js").BadRequest, {
    readonly _tag: "BadRequest";
    readonly reason: "boundUnreadable" | "creditHeldByTrack" | "cursorDisagreesWithQuery" | "cursorMalformed" | "historyFileEmpty" | "notFilterable" | "notSortable" | "periodIncomplete" | "periodInverted" | "periodTooLong" | "preferenceMalformed" | "royaltyEmailNotAllowed" | "royaltyTransportNotOffered" | "royaltyTransportNotTestable" | "spanTooLong" | "unknownView" | "viewKindImmutable";
}, never, never>, Schema.$Record<Schema.String, Schema.Unknown>, never, never> | Schema.decodeTo<Schema.Codec<import("./errors.js").Forbidden, {
    readonly _tag: "Forbidden";
}, never, never>, Schema.$Record<Schema.String, Schema.Unknown>, never, never> | Schema.decodeTo<Schema.Codec<import("./errors.js").NotFound, {
    readonly _tag: "NotFound";
}, never, never>, Schema.$Record<Schema.String, Schema.Unknown>, never, never> | Schema.decodeTo<Schema.Codec<import("./errors.js").Unauthorized, {
    readonly _tag: "Unauthorized";
}, never, never>, Schema.$Record<Schema.String, Schema.Unknown>, never, never>>, never, never> | HttpApiEndpoint.HttpApiEndpoint<"station", "GET", "/api/v1/report", never, never, never, never, Schema.toCodecJson<Schema.Struct<{
    readonly tracks: Schema.Int;
    readonly tracksAwaitingAudio: Schema.Int;
    readonly playlists: Schema.Int;
    readonly tags: Schema.Int;
    readonly recordings: Schema.Int;
    readonly publishedRecordings: Schema.Int;
    readonly hasFallback: Schema.Boolean;
    readonly storageBytes: Schema.Int;
}>>, Schema.toCodecJson<Schema.decodeTo<Schema.Codec<import("./errors.js").Forbidden, {
    readonly _tag: "Forbidden";
}, never, never>, Schema.$Record<Schema.String, Schema.Unknown>, never, never> | Schema.decodeTo<Schema.Codec<import("./errors.js").NotFound, {
    readonly _tag: "NotFound";
}, never, never>, Schema.$Record<Schema.String, Schema.Unknown>, never, never> | Schema.decodeTo<Schema.Codec<import("./errors.js").Unauthorized, {
    readonly _tag: "Unauthorized";
}, never, never>, Schema.$Record<Schema.String, Schema.Unknown>, never, never>>, never, never> | HttpApiEndpoint.HttpApiEndpoint<"submissions", "GET", "/api/v1/reports/submissions", never, Schema.toCodecStringTree<Schema.Struct<{
    limit: Schema.optional<Schema.decodeTo<Schema.Number, Schema.String, never, never>>;
    cursor: Schema.optional<Schema.refine<import("../../types/src/index.js").PageCursor, Schema.String>>;
    q: Schema.optional<Schema.String>;
    sort: Schema.optional<Schema.refine<readonly import("./list-resource.js").SortKey<"createdAt" | "updatedAt">[], Schema.decodeTo<Schema.$Array<Schema.String>, Schema.Union<readonly [Schema.String, Schema.$Array<Schema.String>]>, never, never>>>;
    expand: Schema.optional<Schema.refine<readonly never[], Schema.decodeTo<Schema.$Array<Schema.String>, Schema.Union<readonly [Schema.String, Schema.$Array<Schema.String>]>, never, never>>>;
    fields: Schema.optional<Schema.refine<readonly ("agentTrace" | "artifactKey" | "attempt" | "createdAt" | "deletedAt" | "externalReference" | "id" | "lastError" | "liveViewUrl" | "periodFrom" | "periodTo" | "preflightIssues" | "proofKey" | "resolvedAt" | "stationId" | "status" | "submittedAt" | "target" | "transport" | "updatedAt" | "workflowInstanceId")[], Schema.decodeTo<Schema.$Array<Schema.String>, Schema.Union<readonly [Schema.String, Schema.$Array<Schema.String>]>, never, never>>>;
    since: Schema.optionalKey<Schema.compose<Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>, Schema.String>>;
}>>, never, never, Schema.toCodecJson<Schema.Union<readonly [Schema.Struct<{
    readonly items: Schema.$Array<Schema.Struct<{
        readonly id: Schema.refine<Uuid<import("../../db/src/index.js").RoyaltySubmission>, Schema.String>;
    } & import("./list-resource.js").OptionalFields<{
        readonly createdAt: Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>;
        readonly updatedAt: Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>;
        readonly deletedAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>>>;
        readonly stationId: Schema.refine<Uuid<import("../../db/src/index.js").Station>, Schema.String>;
        readonly target: Schema.Literals<readonly ["soundexchange", "bmi", "ascap", "sesac"]>;
        readonly transport: Schema.Literals<readonly ["email", "sftp", "browser"]>;
        readonly periodFrom: Schema.refine<import("../../db/src/index.js").CalendarDate, Schema.String>;
        readonly periodTo: Schema.refine<import("../../db/src/index.js").CalendarDate, Schema.String>;
        readonly status: Schema.Literals<readonly ["pending", "preflight_failed", "awaiting_approval", "awaiting_mfa", "submitting", "submitted", "filed_elsewhere", "accepted", "rejected", "remediating", "needs_human"]>;
        readonly attempt: Schema.Int;
        readonly workflowInstanceId: Schema.optionalKey<Schema.NullishOr<Schema.refine<ExternalId<"workflowInstance">, Schema.NonEmptyString>>>;
        readonly artifactKey: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").ObjectKey, Schema.NonEmptyString>>>;
        readonly proofKey: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").ObjectKey, Schema.NonEmptyString>>>;
        readonly liveViewUrl: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Url, Schema.String>>>;
        readonly preflightIssues: Schema.$Array<Schema.Struct<{
            readonly severity: Schema.Literals<readonly ["error", "warning"]>;
            readonly code: Schema.Literals<readonly ["missing_isrc_and_fallback", "missing_artist", "missing_artist_and_writer", "missing_writer", "missing_service_url", "lossy_ascii", "unknown_audience"]>;
            readonly count: Schema.Int;
        }>>;
        readonly agentTrace: Schema.$Array<Schema.String>;
        readonly externalReference: Schema.optionalKey<Schema.NullishOr<Schema.String>>;
        readonly lastError: Schema.optionalKey<Schema.NullishOr<Schema.String>>;
        readonly submittedAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>>>;
        readonly resolvedAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>>>;
    }> & import("./list-resource.js").RelationFields<{}>>>;
    readonly nextCursor: Schema.NullOr<Schema.refine<import("../../types/src/index.js").PageCursor, Schema.String>>;
    readonly fields: Schema.$Array<Schema.Literals<readonly ("agentTrace" | "artifactKey" | "attempt" | "createdAt" | "deletedAt" | "externalReference" | "id" | "lastError" | "liveViewUrl" | "periodFrom" | "periodTo" | "preflightIssues" | "proofKey" | "resolvedAt" | "stationId" | "status" | "submittedAt" | "target" | "transport" | "updatedAt" | "workflowInstanceId")[]>>;
}>, Schema.Struct<{
    readonly items: Schema.$Array<Schema.Struct<{
        readonly createdAt: Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>;
        readonly updatedAt: Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>;
        readonly deletedAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>>>;
        readonly id: Schema.refine<Uuid<import("../../db/src/index.js").RoyaltySubmission>, Schema.String>;
        readonly stationId: Schema.refine<Uuid<import("../../db/src/index.js").Station>, Schema.String>;
        readonly target: Schema.Literals<readonly ["soundexchange", "bmi", "ascap", "sesac"]>;
        readonly transport: Schema.Literals<readonly ["email", "sftp", "browser"]>;
        readonly periodFrom: Schema.refine<import("../../db/src/index.js").CalendarDate, Schema.String>;
        readonly periodTo: Schema.refine<import("../../db/src/index.js").CalendarDate, Schema.String>;
        readonly status: Schema.Literals<readonly ["pending", "preflight_failed", "awaiting_approval", "awaiting_mfa", "submitting", "submitted", "filed_elsewhere", "accepted", "rejected", "remediating", "needs_human"]>;
        readonly attempt: Schema.Int;
        readonly workflowInstanceId: Schema.optionalKey<Schema.NullishOr<Schema.refine<ExternalId<"workflowInstance">, Schema.NonEmptyString>>>;
        readonly artifactKey: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").ObjectKey, Schema.NonEmptyString>>>;
        readonly proofKey: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").ObjectKey, Schema.NonEmptyString>>>;
        readonly liveViewUrl: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Url, Schema.String>>>;
        readonly preflightIssues: Schema.$Array<Schema.Struct<{
            readonly severity: Schema.Literals<readonly ["error", "warning"]>;
            readonly code: Schema.Literals<readonly ["missing_isrc_and_fallback", "missing_artist", "missing_artist_and_writer", "missing_writer", "missing_service_url", "lossy_ascii", "unknown_audience"]>;
            readonly count: Schema.Int;
        }>>;
        readonly agentTrace: Schema.$Array<Schema.String>;
        readonly externalReference: Schema.optionalKey<Schema.NullishOr<Schema.String>>;
        readonly lastError: Schema.optionalKey<Schema.NullishOr<Schema.String>>;
        readonly submittedAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>>>;
        readonly resolvedAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>>>;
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
}, never, never>, Schema.$Record<Schema.String, Schema.Unknown>, never, never>>, never, never> | HttpApiEndpoint.HttpApiEndpoint<"submitPeriod", "POST", "/api/v1/reports/submissions", never, never, Schema.toCodecJson<Schema.Struct<{
    readonly target: Schema.Literals<readonly ["soundexchange", "bmi", "ascap", "sesac"]>;
    readonly from: Schema.optionalKey<Schema.refine<import("../../db/src/index.js").CalendarDate, Schema.String>>;
    readonly to: Schema.optionalKey<Schema.refine<import("../../db/src/index.js").CalendarDate, Schema.String>>;
    readonly force: Schema.optionalKey<Schema.Boolean>;
    readonly hold: Schema.optionalKey<Schema.Boolean>;
}>>, never, Schema.toCodecJson<Schema.Struct<{
    readonly createdAt: Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>;
    readonly updatedAt: Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>;
    readonly deletedAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>>>;
    readonly id: Schema.refine<Uuid<import("../../db/src/index.js").RoyaltySubmission>, Schema.String>;
    readonly stationId: Schema.refine<Uuid<import("../../db/src/index.js").Station>, Schema.String>;
    readonly target: Schema.Literals<readonly ["soundexchange", "bmi", "ascap", "sesac"]>;
    readonly transport: Schema.Literals<readonly ["email", "sftp", "browser"]>;
    readonly periodFrom: Schema.refine<import("../../db/src/index.js").CalendarDate, Schema.String>;
    readonly periodTo: Schema.refine<import("../../db/src/index.js").CalendarDate, Schema.String>;
    readonly status: Schema.Literals<readonly ["pending", "preflight_failed", "awaiting_approval", "awaiting_mfa", "submitting", "submitted", "filed_elsewhere", "accepted", "rejected", "remediating", "needs_human"]>;
    readonly attempt: Schema.Int;
    readonly workflowInstanceId: Schema.optionalKey<Schema.NullishOr<Schema.refine<ExternalId<"workflowInstance">, Schema.NonEmptyString>>>;
    readonly artifactKey: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").ObjectKey, Schema.NonEmptyString>>>;
    readonly proofKey: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").ObjectKey, Schema.NonEmptyString>>>;
    readonly liveViewUrl: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Url, Schema.String>>>;
    readonly preflightIssues: Schema.$Array<Schema.Struct<{
        readonly severity: Schema.Literals<readonly ["error", "warning"]>;
        readonly code: Schema.Literals<readonly ["missing_isrc_and_fallback", "missing_artist", "missing_artist_and_writer", "missing_writer", "missing_service_url", "lossy_ascii", "unknown_audience"]>;
        readonly count: Schema.Int;
    }>>;
    readonly agentTrace: Schema.$Array<Schema.String>;
    readonly externalReference: Schema.optionalKey<Schema.NullishOr<Schema.String>>;
    readonly lastError: Schema.optionalKey<Schema.NullishOr<Schema.String>>;
    readonly submittedAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>>>;
    readonly resolvedAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>>>;
}>>, Schema.toCodecJson<Schema.decodeTo<Schema.Codec<import("./errors.js").BadRequest, {
    readonly _tag: "BadRequest";
    readonly reason: "boundUnreadable" | "creditHeldByTrack" | "cursorDisagreesWithQuery" | "cursorMalformed" | "historyFileEmpty" | "notFilterable" | "notSortable" | "periodIncomplete" | "periodInverted" | "periodTooLong" | "preferenceMalformed" | "royaltyEmailNotAllowed" | "royaltyTransportNotOffered" | "royaltyTransportNotTestable" | "spanTooLong" | "unknownView" | "viewKindImmutable";
}, never, never>, Schema.$Record<Schema.String, Schema.Unknown>, never, never> | Schema.decodeTo<Schema.Codec<import("./errors.js").Conflict, {
    readonly _tag: "Conflict";
    readonly reason: "audienceImportChanged" | "audiencePlatformOverlaps" | "builtInRoleImmutable" | "historyImportNotApplied" | "historyImportNotInReview" | "historyImportRunning" | "historyImportUnanswered" | "importFileMalformed" | "importRunOpen" | "lastOwner" | "noAudioToSegment" | "oauthClientRegistrationRefused" | "playNotMatched" | "retentionItemPurged" | "roleInUse" | "roleNameTaken" | "royaltyImportRunning" | "royaltyPeriodAlreadyFiled" | "royaltySurveyRunning" | "royaltyTransitionRefused" | "secretAlreadyIssued" | "sourceKeyExists" | "tokenAlreadyRotated" | "tokenExpired" | "trackNotMatched" | "viewSlugTaken";
}, never, never>, Schema.$Record<Schema.String, Schema.Unknown>, never, never> | Schema.decodeTo<Schema.Codec<import("./errors.js").Forbidden, {
    readonly _tag: "Forbidden";
}, never, never>, Schema.$Record<Schema.String, Schema.Unknown>, never, never> | Schema.decodeTo<Schema.Codec<import("./errors.js").NotFound, {
    readonly _tag: "NotFound";
}, never, never>, Schema.$Record<Schema.String, Schema.Unknown>, never, never> | Schema.decodeTo<Schema.Codec<import("./errors.js").StationReadOnly, {
    readonly _tag: "StationReadOnly";
    readonly reason: string;
}, never, never>, Schema.$Record<Schema.String, Schema.Unknown>, never, never> | Schema.decodeTo<Schema.Codec<import("./errors.js").Unauthorized, {
    readonly _tag: "Unauthorized";
}, never, never>, Schema.$Record<Schema.String, Schema.Unknown>, never, never>>, never, never> | HttpApiEndpoint.HttpApiEndpoint<"surveyTarget", "POST", "/api/v1/reports/targets/:target/survey", Schema.toCodecStringTree<Schema.Struct<{
    target: Schema.Literals<readonly ["soundexchange", "bmi", "ascap", "sesac"]>;
}>>, never, never, never, Schema.toCodecJson<Schema.Struct<{
    readonly createdAt: Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>;
    readonly updatedAt: Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>;
    readonly deletedAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>>>;
    readonly id: Schema.refine<Uuid<import("../../db/src/index.js").PortalSurvey>, Schema.String>;
    readonly stationId: Schema.refine<Uuid<import("../../db/src/index.js").Station>, Schema.String>;
    readonly target: Schema.Literals<readonly ["soundexchange", "bmi", "ascap", "sesac"]>;
    readonly status: Schema.Literals<readonly ["running", "complete", "failed"]>;
    readonly failure: Schema.optionalKey<Schema.NullishOr<Schema.Literals<readonly ["not_configured", "service_unavailable", "host_not_allowed", "unreachable", "host_key_mismatch", "auth_failed", "path_missing", "permission_denied", "mfa_required", "captcha", "portal_off_origin", "portal_refused", "page_not_loaded", "login_not_confirmed", "model_unavailable", "unknown", "survey_incomplete"]>>>;
    readonly result: Schema.optionalKey<Schema.NullishOr<Schema.Struct<{
        readonly accountNumber: Schema.optionalKey<Schema.NullishOr<Schema.String>>;
        readonly licenseeName: Schema.optionalKey<Schema.NullishOr<Schema.String>>;
        readonly licenses: Schema.$Array<Schema.Struct<{
            readonly name: Schema.NonEmptyString;
            readonly status: Schema.optionalKey<Schema.NullishOr<Schema.String>>;
            readonly startsOn: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../db/src/index.js").CalendarDate, Schema.String>>>;
            readonly endsOn: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../db/src/index.js").CalendarDate, Schema.String>>>;
            readonly evidence: Schema.NonEmptyString;
        }>>;
        readonly balance: Schema.optionalKey<Schema.NullishOr<Schema.String>>;
        readonly sections: Schema.optionalKey<Schema.NullishOr<Schema.$Array<Schema.Struct<{
            readonly section: Schema.Literals<readonly ["due", "past", "balance", "licenses"]>;
            readonly access: Schema.Literals<readonly ["shown", "unavailable"]>;
            readonly evidence: Schema.NonEmptyString;
            readonly readAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>>>;
        }>>>>;
        readonly notices: Schema.$Array<Schema.NonEmptyString>;
        readonly periods: Schema.$Array<Schema.Struct<{
            readonly from: Schema.refine<import("../../db/src/index.js").CalendarDate, Schema.String>;
            readonly to: Schema.refine<import("../../db/src/index.js").CalendarDate, Schema.String>;
            readonly status: Schema.Literals<readonly ["filed", "outstanding", "in_progress", "unknown"]>;
            readonly kind: Schema.String;
            readonly dueOn: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../db/src/index.js").CalendarDate, Schema.String>>>;
            readonly reference: Schema.optionalKey<Schema.NullishOr<Schema.String>>;
            readonly stage: Schema.optionalKey<Schema.NullishOr<Schema.Literals<readonly ["started", "received", "processing", "approved", "not_required"]>>>;
            readonly filedOn: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../db/src/index.js").CalendarDate, Schema.String>>>;
            readonly amount: Schema.optionalKey<Schema.NullishOr<Schema.String>>;
            readonly evidence: Schema.NonEmptyString;
            readonly source: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Url, Schema.String>>>;
        }>>;
        readonly incomplete: Schema.optionalKey<Schema.NullishOr<Schema.Boolean>>;
    }>>>;
    readonly agentTrace: Schema.$Array<Schema.String>;
    readonly workflowInstanceId: Schema.optionalKey<Schema.NullishOr<Schema.refine<ExternalId<"workflowInstance">, Schema.NonEmptyString>>>;
    readonly finishedAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>>>;
}>>, Schema.toCodecJson<Schema.decodeTo<Schema.Codec<import("./errors.js").Conflict, {
    readonly _tag: "Conflict";
    readonly reason: "audienceImportChanged" | "audiencePlatformOverlaps" | "builtInRoleImmutable" | "historyImportNotApplied" | "historyImportNotInReview" | "historyImportRunning" | "historyImportUnanswered" | "importFileMalformed" | "importRunOpen" | "lastOwner" | "noAudioToSegment" | "oauthClientRegistrationRefused" | "playNotMatched" | "retentionItemPurged" | "roleInUse" | "roleNameTaken" | "royaltyImportRunning" | "royaltyPeriodAlreadyFiled" | "royaltySurveyRunning" | "royaltyTransitionRefused" | "secretAlreadyIssued" | "sourceKeyExists" | "tokenAlreadyRotated" | "tokenExpired" | "trackNotMatched" | "viewSlugTaken";
}, never, never>, Schema.$Record<Schema.String, Schema.Unknown>, never, never> | Schema.decodeTo<Schema.Codec<import("./errors.js").Forbidden, {
    readonly _tag: "Forbidden";
}, never, never>, Schema.$Record<Schema.String, Schema.Unknown>, never, never> | Schema.decodeTo<Schema.Codec<import("./errors.js").NotFound, {
    readonly _tag: "NotFound";
}, never, never>, Schema.$Record<Schema.String, Schema.Unknown>, never, never> | Schema.decodeTo<Schema.Codec<import("./errors.js").StationReadOnly, {
    readonly _tag: "StationReadOnly";
    readonly reason: string;
}, never, never>, Schema.$Record<Schema.String, Schema.Unknown>, never, never> | Schema.decodeTo<Schema.Codec<import("./errors.js").Unauthorized, {
    readonly _tag: "Unauthorized";
}, never, never>, Schema.$Record<Schema.String, Schema.Unknown>, never, never>>, never, never> | HttpApiEndpoint.HttpApiEndpoint<"surveys", "GET", "/api/v1/reports/surveys", never, Schema.toCodecStringTree<Schema.Struct<{
    limit: Schema.optional<Schema.decodeTo<Schema.Number, Schema.String, never, never>>;
    cursor: Schema.optional<Schema.refine<import("../../types/src/index.js").PageCursor, Schema.String>>;
    q: Schema.optional<Schema.String>;
    sort: Schema.optional<Schema.refine<readonly import("./list-resource.js").SortKey<"createdAt" | "updatedAt">[], Schema.decodeTo<Schema.$Array<Schema.String>, Schema.Union<readonly [Schema.String, Schema.$Array<Schema.String>]>, never, never>>>;
    expand: Schema.optional<Schema.refine<readonly never[], Schema.decodeTo<Schema.$Array<Schema.String>, Schema.Union<readonly [Schema.String, Schema.$Array<Schema.String>]>, never, never>>>;
    fields: Schema.optional<Schema.refine<readonly ("agentTrace" | "createdAt" | "deletedAt" | "failure" | "finishedAt" | "id" | "result" | "stationId" | "status" | "target" | "updatedAt" | "workflowInstanceId")[], Schema.decodeTo<Schema.$Array<Schema.String>, Schema.Union<readonly [Schema.String, Schema.$Array<Schema.String>]>, never, never>>>;
    since: Schema.optionalKey<Schema.compose<Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>, Schema.String>>;
}>>, never, never, Schema.toCodecJson<Schema.Union<readonly [Schema.Struct<{
    readonly items: Schema.$Array<Schema.Struct<{
        readonly id: Schema.refine<Uuid<import("../../db/src/index.js").PortalSurvey>, Schema.String>;
    } & import("./list-resource.js").OptionalFields<{
        readonly createdAt: Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>;
        readonly updatedAt: Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>;
        readonly deletedAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>>>;
        readonly stationId: Schema.refine<Uuid<import("../../db/src/index.js").Station>, Schema.String>;
        readonly target: Schema.Literals<readonly ["soundexchange", "bmi", "ascap", "sesac"]>;
        readonly status: Schema.Literals<readonly ["running", "complete", "failed"]>;
        readonly failure: Schema.optionalKey<Schema.NullishOr<Schema.Literals<readonly ["not_configured", "service_unavailable", "host_not_allowed", "unreachable", "host_key_mismatch", "auth_failed", "path_missing", "permission_denied", "mfa_required", "captcha", "portal_off_origin", "portal_refused", "page_not_loaded", "login_not_confirmed", "model_unavailable", "unknown", "survey_incomplete"]>>>;
        readonly result: Schema.optionalKey<Schema.NullishOr<Schema.Struct<{
            readonly accountNumber: Schema.optionalKey<Schema.NullishOr<Schema.String>>;
            readonly licenseeName: Schema.optionalKey<Schema.NullishOr<Schema.String>>;
            readonly licenses: Schema.$Array<Schema.Struct<{
                readonly name: Schema.NonEmptyString;
                readonly status: Schema.optionalKey<Schema.NullishOr<Schema.String>>;
                readonly startsOn: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../db/src/index.js").CalendarDate, Schema.String>>>;
                readonly endsOn: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../db/src/index.js").CalendarDate, Schema.String>>>;
                readonly evidence: Schema.NonEmptyString;
            }>>;
            readonly balance: Schema.optionalKey<Schema.NullishOr<Schema.String>>;
            readonly sections: Schema.optionalKey<Schema.NullishOr<Schema.$Array<Schema.Struct<{
                readonly section: Schema.Literals<readonly ["due", "past", "balance", "licenses"]>;
                readonly access: Schema.Literals<readonly ["shown", "unavailable"]>;
                readonly evidence: Schema.NonEmptyString;
                readonly readAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>>>;
            }>>>>;
            readonly notices: Schema.$Array<Schema.NonEmptyString>;
            readonly periods: Schema.$Array<Schema.Struct<{
                readonly from: Schema.refine<import("../../db/src/index.js").CalendarDate, Schema.String>;
                readonly to: Schema.refine<import("../../db/src/index.js").CalendarDate, Schema.String>;
                readonly status: Schema.Literals<readonly ["filed", "outstanding", "in_progress", "unknown"]>;
                readonly kind: Schema.String;
                readonly dueOn: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../db/src/index.js").CalendarDate, Schema.String>>>;
                readonly reference: Schema.optionalKey<Schema.NullishOr<Schema.String>>;
                readonly stage: Schema.optionalKey<Schema.NullishOr<Schema.Literals<readonly ["started", "received", "processing", "approved", "not_required"]>>>;
                readonly filedOn: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../db/src/index.js").CalendarDate, Schema.String>>>;
                readonly amount: Schema.optionalKey<Schema.NullishOr<Schema.String>>;
                readonly evidence: Schema.NonEmptyString;
                readonly source: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Url, Schema.String>>>;
            }>>;
            readonly incomplete: Schema.optionalKey<Schema.NullishOr<Schema.Boolean>>;
        }>>>;
        readonly agentTrace: Schema.$Array<Schema.String>;
        readonly workflowInstanceId: Schema.optionalKey<Schema.NullishOr<Schema.refine<ExternalId<"workflowInstance">, Schema.NonEmptyString>>>;
        readonly finishedAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>>>;
    }> & import("./list-resource.js").RelationFields<{}>>>;
    readonly nextCursor: Schema.NullOr<Schema.refine<import("../../types/src/index.js").PageCursor, Schema.String>>;
    readonly fields: Schema.$Array<Schema.Literals<readonly ("agentTrace" | "createdAt" | "deletedAt" | "failure" | "finishedAt" | "id" | "result" | "stationId" | "status" | "target" | "updatedAt" | "workflowInstanceId")[]>>;
}>, Schema.Struct<{
    readonly items: Schema.$Array<Schema.Struct<{
        readonly createdAt: Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>;
        readonly updatedAt: Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>;
        readonly deletedAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>>>;
        readonly id: Schema.refine<Uuid<import("../../db/src/index.js").PortalSurvey>, Schema.String>;
        readonly stationId: Schema.refine<Uuid<import("../../db/src/index.js").Station>, Schema.String>;
        readonly target: Schema.Literals<readonly ["soundexchange", "bmi", "ascap", "sesac"]>;
        readonly status: Schema.Literals<readonly ["running", "complete", "failed"]>;
        readonly failure: Schema.optionalKey<Schema.NullishOr<Schema.Literals<readonly ["not_configured", "service_unavailable", "host_not_allowed", "unreachable", "host_key_mismatch", "auth_failed", "path_missing", "permission_denied", "mfa_required", "captcha", "portal_off_origin", "portal_refused", "page_not_loaded", "login_not_confirmed", "model_unavailable", "unknown", "survey_incomplete"]>>>;
        readonly result: Schema.optionalKey<Schema.NullishOr<Schema.Struct<{
            readonly accountNumber: Schema.optionalKey<Schema.NullishOr<Schema.String>>;
            readonly licenseeName: Schema.optionalKey<Schema.NullishOr<Schema.String>>;
            readonly licenses: Schema.$Array<Schema.Struct<{
                readonly name: Schema.NonEmptyString;
                readonly status: Schema.optionalKey<Schema.NullishOr<Schema.String>>;
                readonly startsOn: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../db/src/index.js").CalendarDate, Schema.String>>>;
                readonly endsOn: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../db/src/index.js").CalendarDate, Schema.String>>>;
                readonly evidence: Schema.NonEmptyString;
            }>>;
            readonly balance: Schema.optionalKey<Schema.NullishOr<Schema.String>>;
            readonly sections: Schema.optionalKey<Schema.NullishOr<Schema.$Array<Schema.Struct<{
                readonly section: Schema.Literals<readonly ["due", "past", "balance", "licenses"]>;
                readonly access: Schema.Literals<readonly ["shown", "unavailable"]>;
                readonly evidence: Schema.NonEmptyString;
                readonly readAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>>>;
            }>>>>;
            readonly notices: Schema.$Array<Schema.NonEmptyString>;
            readonly periods: Schema.$Array<Schema.Struct<{
                readonly from: Schema.refine<import("../../db/src/index.js").CalendarDate, Schema.String>;
                readonly to: Schema.refine<import("../../db/src/index.js").CalendarDate, Schema.String>;
                readonly status: Schema.Literals<readonly ["filed", "outstanding", "in_progress", "unknown"]>;
                readonly kind: Schema.String;
                readonly dueOn: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../db/src/index.js").CalendarDate, Schema.String>>>;
                readonly reference: Schema.optionalKey<Schema.NullishOr<Schema.String>>;
                readonly stage: Schema.optionalKey<Schema.NullishOr<Schema.Literals<readonly ["started", "received", "processing", "approved", "not_required"]>>>;
                readonly filedOn: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../db/src/index.js").CalendarDate, Schema.String>>>;
                readonly amount: Schema.optionalKey<Schema.NullishOr<Schema.String>>;
                readonly evidence: Schema.NonEmptyString;
                readonly source: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Url, Schema.String>>>;
            }>>;
            readonly incomplete: Schema.optionalKey<Schema.NullishOr<Schema.Boolean>>;
        }>>>;
        readonly agentTrace: Schema.$Array<Schema.String>;
        readonly workflowInstanceId: Schema.optionalKey<Schema.NullishOr<Schema.refine<ExternalId<"workflowInstance">, Schema.NonEmptyString>>>;
        readonly finishedAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>>>;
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
}, never, never>, Schema.$Record<Schema.String, Schema.Unknown>, never, never>>, never, never> | HttpApiEndpoint.HttpApiEndpoint<"targets", "GET", "/api/v1/reports/targets", never, never, never, never, Schema.toCodecJson<Schema.$Array<Schema.Struct<{
    readonly createdAt: Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>;
    readonly updatedAt: Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>;
    readonly deletedAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>>>;
    readonly id: Schema.refine<Uuid<import("../../db/src/index.js").RoyaltyTargetConfig>, Schema.String>;
    readonly stationId: Schema.refine<Uuid<import("../../db/src/index.js").Station>, Schema.String>;
    readonly target: Schema.Literals<readonly ["soundexchange", "bmi", "ascap", "sesac"]>;
    readonly enabled: Schema.Boolean;
    readonly transport: Schema.Literals<readonly ["email", "sftp", "browser"]>;
    readonly transmissionCategory: Schema.Literals<readonly ["A", "B", "C", "H", "I", "J", "K"]>;
    readonly accountNumber: Schema.optionalKey<Schema.NullishOr<Schema.String>>;
    readonly destinationEmail: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Email, Schema.String>>>;
    readonly sftpHost: Schema.optionalKey<Schema.NullishOr<Schema.String>>;
    readonly sftpPort: Schema.Int;
    readonly sftpPath: Schema.optionalKey<Schema.NullishOr<Schema.String>>;
    readonly sftpHostKeyFingerprint: Schema.optionalKey<Schema.NullishOr<Schema.decodeTo<Schema.refine<import("../../types/src/index.js").SshHostKeyFingerprint, Schema.String>, Schema.String, never, never>>>;
    readonly sftpPublicKey: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").SshPublicKey, Schema.String>>>;
    readonly requireApproval: Schema.Boolean;
    readonly hasCredentials: Schema.Boolean;
    readonly credentialFields: Schema.optionalKey<Schema.NullishOr<Schema.$Array<Schema.Literals<readonly ["username", "password", "totpSeed", "sftpPrivateKey"]>>>>;
    readonly credentialsUpdatedAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>>>;
    readonly hasSessionState: Schema.Boolean;
    readonly addedAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>>>;
}>>>, Schema.toCodecJson<Schema.decodeTo<Schema.Codec<import("./errors.js").Forbidden, {
    readonly _tag: "Forbidden";
}, never, never>, Schema.$Record<Schema.String, Schema.Unknown>, never, never> | Schema.decodeTo<Schema.Codec<import("./errors.js").NotFound, {
    readonly _tag: "NotFound";
}, never, never>, Schema.$Record<Schema.String, Schema.Unknown>, never, never> | Schema.decodeTo<Schema.Codec<import("./errors.js").Unauthorized, {
    readonly _tag: "Unauthorized";
}, never, never>, Schema.$Record<Schema.String, Schema.Unknown>, never, never>>, never, never> | HttpApiEndpoint.HttpApiEndpoint<"testTarget", "POST", "/api/v1/reports/targets/:target/test", Schema.toCodecStringTree<Schema.Struct<{
    target: Schema.Literals<readonly ["soundexchange", "bmi", "ascap", "sesac"]>;
}>>, never, never, never, Schema.toCodecJson<Schema.Union<readonly [Schema.Struct<{
    readonly ok: Schema.Literal<true>;
    readonly transport: Schema.Literals<readonly ["sftp", "browser"]>;
    readonly checkedAt: Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>;
}>, Schema.Struct<{
    readonly ok: Schema.Literal<false>;
    readonly transport: Schema.Literals<readonly ["sftp", "browser"]>;
    readonly failure: Schema.Literals<readonly ["not_configured", "service_unavailable", "host_not_allowed", "unreachable", "host_key_mismatch", "auth_failed", "path_missing", "permission_denied", "mfa_required", "captcha", "portal_off_origin", "portal_refused", "page_not_loaded", "login_not_confirmed", "model_unavailable", "unknown"]>;
    readonly host: Schema.optionalKey<Schema.refine<import("../../types/src/index.js").Hostname, Schema.String>>;
    readonly checkedAt: Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>;
}>]>>, Schema.toCodecJson<Schema.decodeTo<Schema.Codec<import("./errors.js").BadRequest, {
    readonly _tag: "BadRequest";
    readonly reason: "boundUnreadable" | "creditHeldByTrack" | "cursorDisagreesWithQuery" | "cursorMalformed" | "historyFileEmpty" | "notFilterable" | "notSortable" | "periodIncomplete" | "periodInverted" | "periodTooLong" | "preferenceMalformed" | "royaltyEmailNotAllowed" | "royaltyTransportNotOffered" | "royaltyTransportNotTestable" | "spanTooLong" | "unknownView" | "viewKindImmutable";
}, never, never>, Schema.$Record<Schema.String, Schema.Unknown>, never, never> | Schema.decodeTo<Schema.Codec<import("./errors.js").Forbidden, {
    readonly _tag: "Forbidden";
}, never, never>, Schema.$Record<Schema.String, Schema.Unknown>, never, never> | Schema.decodeTo<Schema.Codec<import("./errors.js").NotFound, {
    readonly _tag: "NotFound";
}, never, never>, Schema.$Record<Schema.String, Schema.Unknown>, never, never> | Schema.decodeTo<Schema.Codec<import("./errors.js").StationReadOnly, {
    readonly _tag: "StationReadOnly";
    readonly reason: string;
}, never, never>, Schema.$Record<Schema.String, Schema.Unknown>, never, never> | Schema.decodeTo<Schema.Codec<import("./errors.js").Unauthorized, {
    readonly _tag: "Unauthorized";
}, never, never>, Schema.$Record<Schema.String, Schema.Unknown>, never, never>>, never, never> | HttpApiEndpoint.HttpApiEndpoint<"updateDeliverySettings", "PUT", "/api/v1/reports/delivery", never, never, Schema.toCodecJson<Schema.Struct<{
    readonly enabled: Schema.Boolean;
    readonly recipients: Schema.$Array<Schema.refine<import("../../types/src/index.js").Email, Schema.String>>;
    readonly format: Schema.Literals<readonly ["general", "soundexchange", "bmi", "ascap", "sesac"]>;
    readonly transmissionCategory: Schema.Literals<readonly ["A", "B", "C", "H", "I", "J", "K"]>;
}>>, never, Schema.toCodecJson<Schema.Struct<{
    readonly createdAt: Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>;
    readonly updatedAt: Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>;
    readonly deletedAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>>>;
    readonly id: Schema.refine<Uuid<import("../../db/src/index.js").ReportDeliverySettings>, Schema.String>;
    readonly enabled: Schema.Boolean;
    readonly recipients: Schema.$Array<Schema.refine<import("../../types/src/index.js").Email, Schema.String>>;
    readonly format: Schema.Literals<readonly ["general", "soundexchange", "bmi", "ascap", "sesac"]>;
    readonly transmissionCategory: Schema.Literals<readonly ["A", "B", "C", "H", "I", "J", "K"]>;
}>>, Schema.toCodecJson<Schema.decodeTo<Schema.Codec<import("./errors.js").Forbidden, {
    readonly _tag: "Forbidden";
}, never, never>, Schema.$Record<Schema.String, Schema.Unknown>, never, never> | Schema.decodeTo<Schema.Codec<import("./errors.js").NotFound, {
    readonly _tag: "NotFound";
}, never, never>, Schema.$Record<Schema.String, Schema.Unknown>, never, never> | Schema.decodeTo<Schema.Codec<import("./errors.js").StationReadOnly, {
    readonly _tag: "StationReadOnly";
    readonly reason: string;
}, never, never>, Schema.$Record<Schema.String, Schema.Unknown>, never, never> | Schema.decodeTo<Schema.Codec<import("./errors.js").Unauthorized, {
    readonly _tag: "Unauthorized";
}, never, never>, Schema.$Record<Schema.String, Schema.Unknown>, never, never>>, never, never> | HttpApiEndpoint.HttpApiEndpoint<"updateTarget", "PUT", "/api/v1/reports/targets/:target", Schema.toCodecStringTree<Schema.Struct<{
    target: Schema.Literals<readonly ["soundexchange", "bmi", "ascap", "sesac"]>;
}>>, never, Schema.toCodecJson<Schema.Struct<{
    readonly enabled: Schema.Boolean;
    readonly transport: Schema.Literals<readonly ["email", "sftp", "browser"]>;
    readonly transmissionCategory: Schema.Literals<readonly ["A", "B", "C", "H", "I", "J", "K"]>;
    readonly accountNumber: Schema.optionalKey<Schema.NullishOr<Schema.String>>;
    readonly destinationEmail: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Email, Schema.String>>>;
    readonly sftpHost: Schema.optionalKey<Schema.NullishOr<Schema.String>>;
    readonly sftpPort: Schema.optionalKey<Schema.Int>;
    readonly sftpPath: Schema.optionalKey<Schema.NullishOr<Schema.String>>;
    readonly sftpHostKeyFingerprint: Schema.optionalKey<Schema.NullishOr<Schema.decodeTo<Schema.refine<import("../../types/src/index.js").SshHostKeyFingerprint, Schema.String>, Schema.String, never, never>>>;
    readonly requireApproval: Schema.Boolean;
    readonly added: Schema.optionalKey<Schema.Boolean>;
    readonly credentials: Schema.optionalKey<Schema.Struct<{
        readonly username: Schema.optionalKey<Schema.NullishOr<Schema.String>>;
        readonly password: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Secret<"royaltyCredential">, Schema.NonEmptyString>>>;
        readonly totpSeed: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Secret<"royaltyCredential">, Schema.NonEmptyString>>>;
        readonly sftpPrivateKey: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Secret<"royaltyCredential">, Schema.NonEmptyString>>>;
        readonly accountNumber: Schema.optionalKey<Schema.NullishOr<Schema.String>>;
    }>>;
}>>, never, Schema.toCodecJson<Schema.Struct<{
    readonly createdAt: Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>;
    readonly updatedAt: Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>;
    readonly deletedAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>>>;
    readonly id: Schema.refine<Uuid<import("../../db/src/index.js").RoyaltyTargetConfig>, Schema.String>;
    readonly stationId: Schema.refine<Uuid<import("../../db/src/index.js").Station>, Schema.String>;
    readonly target: Schema.Literals<readonly ["soundexchange", "bmi", "ascap", "sesac"]>;
    readonly enabled: Schema.Boolean;
    readonly transport: Schema.Literals<readonly ["email", "sftp", "browser"]>;
    readonly transmissionCategory: Schema.Literals<readonly ["A", "B", "C", "H", "I", "J", "K"]>;
    readonly accountNumber: Schema.optionalKey<Schema.NullishOr<Schema.String>>;
    readonly destinationEmail: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Email, Schema.String>>>;
    readonly sftpHost: Schema.optionalKey<Schema.NullishOr<Schema.String>>;
    readonly sftpPort: Schema.Int;
    readonly sftpPath: Schema.optionalKey<Schema.NullishOr<Schema.String>>;
    readonly sftpHostKeyFingerprint: Schema.optionalKey<Schema.NullishOr<Schema.decodeTo<Schema.refine<import("../../types/src/index.js").SshHostKeyFingerprint, Schema.String>, Schema.String, never, never>>>;
    readonly sftpPublicKey: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").SshPublicKey, Schema.String>>>;
    readonly requireApproval: Schema.Boolean;
    readonly hasCredentials: Schema.Boolean;
    readonly credentialFields: Schema.optionalKey<Schema.NullishOr<Schema.$Array<Schema.Literals<readonly ["username", "password", "totpSeed", "sftpPrivateKey"]>>>>;
    readonly credentialsUpdatedAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>>>;
    readonly hasSessionState: Schema.Boolean;
    readonly addedAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>>>;
}>>, Schema.toCodecJson<Schema.decodeTo<Schema.Codec<import("./errors.js").BadRequest, {
    readonly _tag: "BadRequest";
    readonly reason: "boundUnreadable" | "creditHeldByTrack" | "cursorDisagreesWithQuery" | "cursorMalformed" | "historyFileEmpty" | "notFilterable" | "notSortable" | "periodIncomplete" | "periodInverted" | "periodTooLong" | "preferenceMalformed" | "royaltyEmailNotAllowed" | "royaltyTransportNotOffered" | "royaltyTransportNotTestable" | "spanTooLong" | "unknownView" | "viewKindImmutable";
}, never, never>, Schema.$Record<Schema.String, Schema.Unknown>, never, never> | Schema.decodeTo<Schema.Codec<import("./errors.js").Forbidden, {
    readonly _tag: "Forbidden";
}, never, never>, Schema.$Record<Schema.String, Schema.Unknown>, never, never> | Schema.decodeTo<Schema.Codec<import("./errors.js").NotFound, {
    readonly _tag: "NotFound";
}, never, never>, Schema.$Record<Schema.String, Schema.Unknown>, never, never> | Schema.decodeTo<Schema.Codec<import("./errors.js").StationReadOnly, {
    readonly _tag: "StationReadOnly";
    readonly reason: string;
}, never, never>, Schema.$Record<Schema.String, Schema.Unknown>, never, never> | Schema.decodeTo<Schema.Codec<import("./errors.js").Unauthorized, {
    readonly _tag: "Unauthorized";
}, never, never>, Schema.$Record<Schema.String, Schema.Unknown>, never, never>>, never, never>, false> | HttpApiGroup.HttpApiGroup<"retention", HttpApiEndpoint.HttpApiEndpoint<"createRule", "POST", "/api/v1/retention/rules", never, never, Schema.toCodecJson<Schema.Struct<{
    readonly name: Schema.NonEmptyString;
    readonly match: Schema.Struct<{
        readonly kind: Schema.optionalKey<Schema.Literals<readonly ["track", "recording"]>>;
        readonly tags: Schema.optionalKey<Schema.Struct<{
            readonly mode: Schema.Literals<readonly ["any", "all", "none"]>;
            readonly tags: Schema.$Array<Schema.NonEmptyString>;
        }>>;
        readonly age: Schema.optionalKey<Schema.Struct<{
            readonly field: Schema.Literals<readonly ["created", "lastPlayed"]>;
            readonly olderThanDays: Schema.Int;
        }>>;
        readonly size: Schema.optionalKey<Schema.Struct<{
            readonly overBytes: Schema.Int;
        }>>;
        readonly showId: Schema.optionalKey<Schema.refine<Uuid<Show>, Schema.String>>;
    }>;
    readonly action: Schema.Union<readonly [Schema.Struct<{
        readonly kind: Schema.Literal<"keep">;
    }>, Schema.Struct<{
        readonly kind: Schema.Literal<"delete">;
    }>]>;
    readonly priority: Schema.optionalKey<Schema.Int>;
    readonly enabled: Schema.optionalKey<Schema.Boolean>;
}>>, never, Schema.toCodecJson<Schema.Struct<{
    readonly createdAt: Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>;
    readonly updatedAt: Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>;
    readonly deletedAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>>>;
    readonly id: Schema.refine<Uuid<import("../../db/src/index.js").RetentionRule>, Schema.String>;
    readonly stationId: Schema.refine<Uuid<import("../../db/src/index.js").Station>, Schema.String>;
    readonly name: Schema.NonEmptyString;
    readonly priority: Schema.Int;
    readonly enabled: Schema.Boolean;
    readonly match: Schema.Struct<{
        readonly kind: Schema.optionalKey<Schema.Literals<readonly ["track", "recording"]>>;
        readonly tags: Schema.optionalKey<Schema.Struct<{
            readonly mode: Schema.Literals<readonly ["any", "all", "none"]>;
            readonly tags: Schema.$Array<Schema.NonEmptyString>;
        }>>;
        readonly age: Schema.optionalKey<Schema.Struct<{
            readonly field: Schema.Literals<readonly ["created", "lastPlayed"]>;
            readonly olderThanDays: Schema.Int;
        }>>;
        readonly size: Schema.optionalKey<Schema.Struct<{
            readonly overBytes: Schema.Int;
        }>>;
        readonly showId: Schema.optionalKey<Schema.refine<Uuid<Show>, Schema.String>>;
    }>;
    readonly action: Schema.Union<readonly [Schema.Struct<{
        readonly kind: Schema.Literal<"keep">;
    }>, Schema.Struct<{
        readonly kind: Schema.Literal<"delete">;
    }>]>;
}>>, Schema.toCodecJson<Schema.decodeTo<Schema.Codec<import("./errors.js").BadRequest, {
    readonly _tag: "BadRequest";
    readonly reason: "boundUnreadable" | "creditHeldByTrack" | "cursorDisagreesWithQuery" | "cursorMalformed" | "historyFileEmpty" | "notFilterable" | "notSortable" | "periodIncomplete" | "periodInverted" | "periodTooLong" | "preferenceMalformed" | "royaltyEmailNotAllowed" | "royaltyTransportNotOffered" | "royaltyTransportNotTestable" | "spanTooLong" | "unknownView" | "viewKindImmutable";
}, never, never>, Schema.$Record<Schema.String, Schema.Unknown>, never, never> | Schema.decodeTo<Schema.Codec<import("./errors.js").Forbidden, {
    readonly _tag: "Forbidden";
}, never, never>, Schema.$Record<Schema.String, Schema.Unknown>, never, never> | Schema.decodeTo<Schema.Codec<import("./errors.js").NotFound, {
    readonly _tag: "NotFound";
}, never, never>, Schema.$Record<Schema.String, Schema.Unknown>, never, never> | Schema.decodeTo<Schema.Codec<import("./errors.js").StationReadOnly, {
    readonly _tag: "StationReadOnly";
    readonly reason: string;
}, never, never>, Schema.$Record<Schema.String, Schema.Unknown>, never, never> | Schema.decodeTo<Schema.Codec<import("./errors.js").Unauthorized, {
    readonly _tag: "Unauthorized";
}, never, never>, Schema.$Record<Schema.String, Schema.Unknown>, never, never>>, never, never> | HttpApiEndpoint.HttpApiEndpoint<"dryRun", "POST", "/api/v1/retention/dry-run", never, never, Schema.toCodecJson<Schema.Struct<{
    readonly rules: Schema.$Array<Schema.Struct<{
        readonly name: Schema.NonEmptyString;
        readonly match: Schema.Struct<{
            readonly kind: Schema.optionalKey<Schema.Literals<readonly ["track", "recording"]>>;
            readonly tags: Schema.optionalKey<Schema.Struct<{
                readonly mode: Schema.Literals<readonly ["any", "all", "none"]>;
                readonly tags: Schema.$Array<Schema.NonEmptyString>;
            }>>;
            readonly age: Schema.optionalKey<Schema.Struct<{
                readonly field: Schema.Literals<readonly ["created", "lastPlayed"]>;
                readonly olderThanDays: Schema.Int;
            }>>;
            readonly size: Schema.optionalKey<Schema.Struct<{
                readonly overBytes: Schema.Int;
            }>>;
            readonly showId: Schema.optionalKey<Schema.refine<Uuid<Show>, Schema.String>>;
        }>;
        readonly action: Schema.Union<readonly [Schema.Struct<{
            readonly kind: Schema.Literal<"keep">;
        }>, Schema.Struct<{
            readonly kind: Schema.Literal<"delete">;
        }>]>;
        readonly priority: Schema.optionalKey<Schema.Int>;
        readonly enabled: Schema.optionalKey<Schema.Boolean>;
        readonly id: Schema.refine<Uuid<import("../../db/src/index.js").RetentionRule>, Schema.String>;
    }>>;
}>>, never, Schema.toCodecJson<Schema.Struct<{
    readonly decisions: Schema.$Array<Schema.Union<readonly [Schema.Struct<{
        readonly itemLabel: Schema.String;
        readonly outcome: Schema.Literals<readonly ["trashed", "restored", "kept", "skippedInRotation", "unmatched"]>;
        readonly ruleId: Schema.NullOr<Schema.Union<readonly [Schema.refine<Uuid<import("../../db/src/index.js").RetentionRule>, Schema.String>, Schema.Literal<"plan-tier-retention">]>>;
        readonly ruleName: Schema.NullOr<Schema.String>;
        readonly itemKind: Schema.Literal<"track">;
        readonly itemId: Schema.refine<Uuid<Track>, Schema.String>;
    }>, Schema.Struct<{
        readonly itemLabel: Schema.String;
        readonly outcome: Schema.Literals<readonly ["trashed", "restored", "kept", "skippedInRotation", "unmatched"]>;
        readonly ruleId: Schema.NullOr<Schema.Union<readonly [Schema.refine<Uuid<import("../../db/src/index.js").RetentionRule>, Schema.String>, Schema.Literal<"plan-tier-retention">]>>;
        readonly ruleName: Schema.NullOr<Schema.String>;
        readonly itemKind: Schema.Literal<"recording">;
        readonly itemId: Schema.refine<Uuid<import("../../db/src/index.js").Tape>, Schema.String>;
    }>]>>;
}>>, Schema.toCodecJson<Schema.decodeTo<Schema.Codec<import("./errors.js").BadRequest, {
    readonly _tag: "BadRequest";
    readonly reason: "boundUnreadable" | "creditHeldByTrack" | "cursorDisagreesWithQuery" | "cursorMalformed" | "historyFileEmpty" | "notFilterable" | "notSortable" | "periodIncomplete" | "periodInverted" | "periodTooLong" | "preferenceMalformed" | "royaltyEmailNotAllowed" | "royaltyTransportNotOffered" | "royaltyTransportNotTestable" | "spanTooLong" | "unknownView" | "viewKindImmutable";
}, never, never>, Schema.$Record<Schema.String, Schema.Unknown>, never, never> | Schema.decodeTo<Schema.Codec<import("./errors.js").Forbidden, {
    readonly _tag: "Forbidden";
}, never, never>, Schema.$Record<Schema.String, Schema.Unknown>, never, never> | Schema.decodeTo<Schema.Codec<import("./errors.js").NotFound, {
    readonly _tag: "NotFound";
}, never, never>, Schema.$Record<Schema.String, Schema.Unknown>, never, never> | Schema.decodeTo<Schema.Codec<import("./errors.js").StationReadOnly, {
    readonly _tag: "StationReadOnly";
    readonly reason: string;
}, never, never>, Schema.$Record<Schema.String, Schema.Unknown>, never, never> | Schema.decodeTo<Schema.Codec<import("./errors.js").Unauthorized, {
    readonly _tag: "Unauthorized";
}, never, never>, Schema.$Record<Schema.String, Schema.Unknown>, never, never>>, never, never> | HttpApiEndpoint.HttpApiEndpoint<"listRules", "GET", "/api/v1/retention/rules", never, Schema.toCodecStringTree<Schema.Struct<{
    limit: Schema.optional<Schema.decodeTo<Schema.Number, Schema.String, never, never>>;
    cursor: Schema.optional<Schema.refine<import("../../types/src/index.js").PageCursor, Schema.String>>;
    q: Schema.optional<Schema.String>;
    sort: Schema.optional<Schema.refine<readonly import("./list-resource.js").SortKey<"createdAt" | "enabled" | "name" | "priority" | "updatedAt">[], Schema.decodeTo<Schema.$Array<Schema.String>, Schema.Union<readonly [Schema.String, Schema.$Array<Schema.String>]>, never, never>>>;
    expand: Schema.optional<Schema.refine<readonly never[], Schema.decodeTo<Schema.$Array<Schema.String>, Schema.Union<readonly [Schema.String, Schema.$Array<Schema.String>]>, never, never>>>;
    fields: Schema.optional<Schema.refine<readonly ("action" | "createdAt" | "deletedAt" | "enabled" | "id" | "match" | "name" | "priority" | "stationId" | "updatedAt")[], Schema.decodeTo<Schema.$Array<Schema.String>, Schema.Union<readonly [Schema.String, Schema.$Array<Schema.String>]>, never, never>>>;
    since: Schema.optionalKey<Schema.compose<Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>, Schema.String>>;
}>>, never, never, Schema.toCodecJson<Schema.Union<readonly [Schema.Struct<{
    readonly items: Schema.$Array<Schema.Struct<{
        readonly id: Schema.refine<Uuid<import("../../db/src/index.js").RetentionRule>, Schema.String>;
    } & import("./list-resource.js").OptionalFields<{
        readonly createdAt: Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>;
        readonly updatedAt: Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>;
        readonly deletedAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>>>;
        readonly stationId: Schema.refine<Uuid<import("../../db/src/index.js").Station>, Schema.String>;
        readonly name: Schema.NonEmptyString;
        readonly priority: Schema.Int;
        readonly enabled: Schema.Boolean;
        readonly match: Schema.Struct<{
            readonly kind: Schema.optionalKey<Schema.Literals<readonly ["track", "recording"]>>;
            readonly tags: Schema.optionalKey<Schema.Struct<{
                readonly mode: Schema.Literals<readonly ["any", "all", "none"]>;
                readonly tags: Schema.$Array<Schema.NonEmptyString>;
            }>>;
            readonly age: Schema.optionalKey<Schema.Struct<{
                readonly field: Schema.Literals<readonly ["created", "lastPlayed"]>;
                readonly olderThanDays: Schema.Int;
            }>>;
            readonly size: Schema.optionalKey<Schema.Struct<{
                readonly overBytes: Schema.Int;
            }>>;
            readonly showId: Schema.optionalKey<Schema.refine<Uuid<Show>, Schema.String>>;
        }>;
        readonly action: Schema.Union<readonly [Schema.Struct<{
            readonly kind: Schema.Literal<"keep">;
        }>, Schema.Struct<{
            readonly kind: Schema.Literal<"delete">;
        }>]>;
    }> & import("./list-resource.js").RelationFields<{}>>>;
    readonly nextCursor: Schema.NullOr<Schema.refine<import("../../types/src/index.js").PageCursor, Schema.String>>;
    readonly fields: Schema.$Array<Schema.Literals<readonly ("action" | "createdAt" | "deletedAt" | "enabled" | "id" | "match" | "name" | "priority" | "stationId" | "updatedAt")[]>>;
}>, Schema.Struct<{
    readonly items: Schema.$Array<Schema.Struct<{
        readonly createdAt: Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>;
        readonly updatedAt: Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>;
        readonly deletedAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>>>;
        readonly id: Schema.refine<Uuid<import("../../db/src/index.js").RetentionRule>, Schema.String>;
        readonly stationId: Schema.refine<Uuid<import("../../db/src/index.js").Station>, Schema.String>;
        readonly name: Schema.NonEmptyString;
        readonly priority: Schema.Int;
        readonly enabled: Schema.Boolean;
        readonly match: Schema.Struct<{
            readonly kind: Schema.optionalKey<Schema.Literals<readonly ["track", "recording"]>>;
            readonly tags: Schema.optionalKey<Schema.Struct<{
                readonly mode: Schema.Literals<readonly ["any", "all", "none"]>;
                readonly tags: Schema.$Array<Schema.NonEmptyString>;
            }>>;
            readonly age: Schema.optionalKey<Schema.Struct<{
                readonly field: Schema.Literals<readonly ["created", "lastPlayed"]>;
                readonly olderThanDays: Schema.Int;
            }>>;
            readonly size: Schema.optionalKey<Schema.Struct<{
                readonly overBytes: Schema.Int;
            }>>;
            readonly showId: Schema.optionalKey<Schema.refine<Uuid<Show>, Schema.String>>;
        }>;
        readonly action: Schema.Union<readonly [Schema.Struct<{
            readonly kind: Schema.Literal<"keep">;
        }>, Schema.Struct<{
            readonly kind: Schema.Literal<"delete">;
        }>]>;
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
}, never, never>, Schema.$Record<Schema.String, Schema.Unknown>, never, never>>, never, never> | HttpApiEndpoint.HttpApiEndpoint<"listRuns", "GET", "/api/v1/retention/runs", never, Schema.toCodecStringTree<Schema.Struct<{
    limit: Schema.optional<Schema.decodeTo<Schema.Number, Schema.String, never, never>>;
    cursor: Schema.optional<Schema.refine<import("../../types/src/index.js").PageCursor, Schema.String>>;
    q: Schema.optional<Schema.String>;
    sort: Schema.optional<Schema.refine<readonly import("./list-resource.js").SortKey<"completedAt" | "createdAt" | "startedAt" | "status">[], Schema.decodeTo<Schema.$Array<Schema.String>, Schema.Union<readonly [Schema.String, Schema.$Array<Schema.String>]>, never, never>>>;
    expand: Schema.optional<Schema.refine<readonly never[], Schema.decodeTo<Schema.$Array<Schema.String>, Schema.Union<readonly [Schema.String, Schema.$Array<Schema.String>]>, never, never>>>;
    fields: Schema.optional<Schema.refine<readonly ("completedAt" | "createdAt" | "cursorId" | "cursorKind" | "deletedAt" | "id" | "startedAt" | "stationId" | "stats" | "status" | "updatedAt")[], Schema.decodeTo<Schema.$Array<Schema.String>, Schema.Union<readonly [Schema.String, Schema.$Array<Schema.String>]>, never, never>>>;
}>>, never, never, Schema.toCodecJson<Schema.Union<readonly [Schema.Struct<{
    readonly items: Schema.$Array<Schema.Union<readonly [Schema.Struct<{
        readonly id: Schema.refine<Uuid<import("../../db/src/index.js").RetentionRunBase>, Schema.String>;
    } & import("./list-resource.js").OptionalFields<{
        readonly createdAt: Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>;
        readonly updatedAt: Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>;
        readonly deletedAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>>>;
        readonly stationId: Schema.refine<Uuid<import("../../db/src/index.js").Station>, Schema.String>;
        readonly status: Schema.Literals<readonly ["running", "completed", "failed"]>;
        readonly startedAt: Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>;
        readonly completedAt: Schema.NullOr<Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>>;
        readonly stats: Schema.Struct<{
            readonly trashed: Schema.Int;
            readonly kept: Schema.Int;
            readonly skippedInRotation: Schema.Int;
            readonly scanned: Schema.Int;
        }>;
        readonly cursorKind: Schema.Null;
        readonly cursorId: Schema.Null;
    }> & import("./list-resource.js").RelationFields<{}>>, Schema.Struct<{
        readonly id: Schema.refine<Uuid<import("../../db/src/index.js").RetentionRunBase>, Schema.String>;
    } & import("./list-resource.js").OptionalFields<{
        readonly createdAt: Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>;
        readonly updatedAt: Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>;
        readonly deletedAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>>>;
        readonly stationId: Schema.refine<Uuid<import("../../db/src/index.js").Station>, Schema.String>;
        readonly status: Schema.Literals<readonly ["running", "completed", "failed"]>;
        readonly startedAt: Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>;
        readonly completedAt: Schema.NullOr<Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>>;
        readonly stats: Schema.Struct<{
            readonly trashed: Schema.Int;
            readonly kept: Schema.Int;
            readonly skippedInRotation: Schema.Int;
            readonly scanned: Schema.Int;
        }>;
        readonly cursorKind: Schema.Literal<"track">;
        readonly cursorId: Schema.NullOr<Schema.refine<Uuid<Track>, Schema.String>>;
    }> & import("./list-resource.js").RelationFields<{}>>, Schema.Struct<{
        readonly id: Schema.refine<Uuid<import("../../db/src/index.js").RetentionRunBase>, Schema.String>;
    } & import("./list-resource.js").OptionalFields<{
        readonly createdAt: Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>;
        readonly updatedAt: Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>;
        readonly deletedAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>>>;
        readonly stationId: Schema.refine<Uuid<import("../../db/src/index.js").Station>, Schema.String>;
        readonly status: Schema.Literals<readonly ["running", "completed", "failed"]>;
        readonly startedAt: Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>;
        readonly completedAt: Schema.NullOr<Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>>;
        readonly stats: Schema.Struct<{
            readonly trashed: Schema.Int;
            readonly kept: Schema.Int;
            readonly skippedInRotation: Schema.Int;
            readonly scanned: Schema.Int;
        }>;
        readonly cursorKind: Schema.Literal<"recording">;
        readonly cursorId: Schema.NullOr<Schema.refine<Uuid<import("../../db/src/index.js").Tape>, Schema.String>>;
    }> & import("./list-resource.js").RelationFields<{}>>]>>;
    readonly nextCursor: Schema.NullOr<Schema.refine<import("../../types/src/index.js").PageCursor, Schema.String>>;
    readonly fields: Schema.$Array<Schema.Literals<readonly ("completedAt" | "createdAt" | "cursorId" | "cursorKind" | "deletedAt" | "id" | "startedAt" | "stationId" | "stats" | "status" | "updatedAt")[]>>;
}>, Schema.Struct<{
    readonly items: Schema.$Array<Schema.Union<readonly [Schema.Struct<{
        readonly createdAt: Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>;
        readonly updatedAt: Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>;
        readonly deletedAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>>>;
        readonly id: Schema.refine<Uuid<import("../../db/src/index.js").RetentionRunBase>, Schema.String>;
        readonly stationId: Schema.refine<Uuid<import("../../db/src/index.js").Station>, Schema.String>;
        readonly status: Schema.Literals<readonly ["running", "completed", "failed"]>;
        readonly startedAt: Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>;
        readonly completedAt: Schema.NullOr<Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>>;
        readonly stats: Schema.Struct<{
            readonly trashed: Schema.Int;
            readonly kept: Schema.Int;
            readonly skippedInRotation: Schema.Int;
            readonly scanned: Schema.Int;
        }>;
        readonly cursorKind: Schema.Null;
        readonly cursorId: Schema.Null;
    }>, Schema.Struct<{
        readonly createdAt: Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>;
        readonly updatedAt: Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>;
        readonly deletedAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>>>;
        readonly id: Schema.refine<Uuid<import("../../db/src/index.js").RetentionRunBase>, Schema.String>;
        readonly stationId: Schema.refine<Uuid<import("../../db/src/index.js").Station>, Schema.String>;
        readonly status: Schema.Literals<readonly ["running", "completed", "failed"]>;
        readonly startedAt: Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>;
        readonly completedAt: Schema.NullOr<Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>>;
        readonly stats: Schema.Struct<{
            readonly trashed: Schema.Int;
            readonly kept: Schema.Int;
            readonly skippedInRotation: Schema.Int;
            readonly scanned: Schema.Int;
        }>;
        readonly cursorKind: Schema.Literal<"track">;
        readonly cursorId: Schema.NullOr<Schema.refine<Uuid<Track>, Schema.String>>;
    }>, Schema.Struct<{
        readonly createdAt: Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>;
        readonly updatedAt: Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>;
        readonly deletedAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>>>;
        readonly id: Schema.refine<Uuid<import("../../db/src/index.js").RetentionRunBase>, Schema.String>;
        readonly stationId: Schema.refine<Uuid<import("../../db/src/index.js").Station>, Schema.String>;
        readonly status: Schema.Literals<readonly ["running", "completed", "failed"]>;
        readonly startedAt: Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>;
        readonly completedAt: Schema.NullOr<Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>>;
        readonly stats: Schema.Struct<{
            readonly trashed: Schema.Int;
            readonly kept: Schema.Int;
            readonly skippedInRotation: Schema.Int;
            readonly scanned: Schema.Int;
        }>;
        readonly cursorKind: Schema.Literal<"recording">;
        readonly cursorId: Schema.NullOr<Schema.refine<Uuid<import("../../db/src/index.js").Tape>, Schema.String>>;
    }>]>>;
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
}, never, never>, Schema.$Record<Schema.String, Schema.Unknown>, never, never>>, never, never> | HttpApiEndpoint.HttpApiEndpoint<"removeRule", "DELETE", "/api/v1/retention/rules/:ruleId", Schema.toCodecStringTree<Schema.Struct<{
    ruleId: Schema.refine<Uuid<import("../../db/src/index.js").RetentionRule>, Schema.String>;
}>>, never, never, never, Schema.toCodecJson<HttpApiSchema.NoContent>, Schema.toCodecJson<Schema.decodeTo<Schema.Codec<import("./errors.js").Forbidden, {
    readonly _tag: "Forbidden";
}, never, never>, Schema.$Record<Schema.String, Schema.Unknown>, never, never> | Schema.decodeTo<Schema.Codec<import("./errors.js").NotFound, {
    readonly _tag: "NotFound";
}, never, never>, Schema.$Record<Schema.String, Schema.Unknown>, never, never> | Schema.decodeTo<Schema.Codec<import("./errors.js").StationReadOnly, {
    readonly _tag: "StationReadOnly";
    readonly reason: string;
}, never, never>, Schema.$Record<Schema.String, Schema.Unknown>, never, never> | Schema.decodeTo<Schema.Codec<import("./errors.js").Unauthorized, {
    readonly _tag: "Unauthorized";
}, never, never>, Schema.$Record<Schema.String, Schema.Unknown>, never, never>>, never, never> | HttpApiEndpoint.HttpApiEndpoint<"restore", "POST", "/api/v1/retention/trash/:kind/:itemId/restore", Schema.toCodecStringTree<Schema.Struct<{
    readonly kind: Schema.Literals<readonly ["track", "recording"]>;
    readonly itemId: Schema.refine<Uuid<import("../../db/src/index.js").Tape | Track>, Schema.String>;
}>>, never, never, never, Schema.toCodecJson<HttpApiSchema.NoContent>, Schema.toCodecJson<Schema.decodeTo<Schema.Codec<import("./errors.js").Conflict, {
    readonly _tag: "Conflict";
    readonly reason: "audienceImportChanged" | "audiencePlatformOverlaps" | "builtInRoleImmutable" | "historyImportNotApplied" | "historyImportNotInReview" | "historyImportRunning" | "historyImportUnanswered" | "importFileMalformed" | "importRunOpen" | "lastOwner" | "noAudioToSegment" | "oauthClientRegistrationRefused" | "playNotMatched" | "retentionItemPurged" | "roleInUse" | "roleNameTaken" | "royaltyImportRunning" | "royaltyPeriodAlreadyFiled" | "royaltySurveyRunning" | "royaltyTransitionRefused" | "secretAlreadyIssued" | "sourceKeyExists" | "tokenAlreadyRotated" | "tokenExpired" | "trackNotMatched" | "viewSlugTaken";
}, never, never>, Schema.$Record<Schema.String, Schema.Unknown>, never, never> | Schema.decodeTo<Schema.Codec<import("./errors.js").Forbidden, {
    readonly _tag: "Forbidden";
}, never, never>, Schema.$Record<Schema.String, Schema.Unknown>, never, never> | Schema.decodeTo<Schema.Codec<import("./errors.js").NotFound, {
    readonly _tag: "NotFound";
}, never, never>, Schema.$Record<Schema.String, Schema.Unknown>, never, never> | Schema.decodeTo<Schema.Codec<import("./errors.js").StationReadOnly, {
    readonly _tag: "StationReadOnly";
    readonly reason: string;
}, never, never>, Schema.$Record<Schema.String, Schema.Unknown>, never, never> | Schema.decodeTo<Schema.Codec<import("./errors.js").Unauthorized, {
    readonly _tag: "Unauthorized";
}, never, never>, Schema.$Record<Schema.String, Schema.Unknown>, never, never>>, never, never> | HttpApiEndpoint.HttpApiEndpoint<"trash", "GET", "/api/v1/retention/trash", never, Schema.toCodecStringTree<Schema.Struct<{
    limit: Schema.optional<Schema.decodeTo<Schema.Number, Schema.String, never, never>>;
    cursor: Schema.optional<Schema.refine<import("../../types/src/index.js").PageCursor, Schema.String>>;
    q: Schema.optional<Schema.String>;
    sort: Schema.optional<Schema.refine<readonly import("./list-resource.js").SortKey<"bytes" | "deletedAt" | "kind" | "purgeAt" | "title">[], Schema.decodeTo<Schema.$Array<Schema.String>, Schema.Union<readonly [Schema.String, Schema.$Array<Schema.String>]>, never, never>>>;
    expand: Schema.optional<Schema.refine<readonly never[], Schema.decodeTo<Schema.$Array<Schema.String>, Schema.Union<readonly [Schema.String, Schema.$Array<Schema.String>]>, never, never>>>;
    fields: Schema.optional<Schema.refine<readonly ("bytes" | "deletedAt" | "id" | "kind" | "purgeAt" | "title")[], Schema.decodeTo<Schema.$Array<Schema.String>, Schema.Union<readonly [Schema.String, Schema.$Array<Schema.String>]>, never, never>>>;
}>>, never, never, Schema.toCodecJson<Schema.Union<readonly [Schema.Struct<{
    readonly items: Schema.$Array<Schema.Union<readonly [Schema.Struct<{
        readonly id: Schema.refine<Uuid<Track>, Schema.String>;
    } & import("./list-resource.js").OptionalFields<{
        readonly title: Schema.NonEmptyString;
        readonly bytes: Schema.NullOr<Schema.Int>;
        readonly deletedAt: Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>;
        readonly purgeAt: Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>;
        readonly kind: Schema.Literal<"track">;
    }> & import("./list-resource.js").RelationFields<{}>>, Schema.Struct<{
        readonly id: Schema.refine<Uuid<import("../../db/src/index.js").Tape>, Schema.String>;
    } & import("./list-resource.js").OptionalFields<{
        readonly title: Schema.NonEmptyString;
        readonly bytes: Schema.NullOr<Schema.Int>;
        readonly deletedAt: Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>;
        readonly purgeAt: Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>;
        readonly kind: Schema.Literal<"recording">;
    }> & import("./list-resource.js").RelationFields<{}>>]>>;
    readonly nextCursor: Schema.NullOr<Schema.refine<import("../../types/src/index.js").PageCursor, Schema.String>>;
    readonly fields: Schema.$Array<Schema.Literals<readonly ("bytes" | "deletedAt" | "id" | "kind" | "purgeAt" | "title")[]>>;
}>, Schema.Struct<{
    readonly items: Schema.$Array<Schema.Union<readonly [Schema.Struct<{
        readonly title: Schema.NonEmptyString;
        readonly bytes: Schema.NullOr<Schema.Int>;
        readonly deletedAt: Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>;
        readonly purgeAt: Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>;
        readonly kind: Schema.Literal<"track">;
        readonly id: Schema.refine<Uuid<Track>, Schema.String>;
    }>, Schema.Struct<{
        readonly title: Schema.NonEmptyString;
        readonly bytes: Schema.NullOr<Schema.Int>;
        readonly deletedAt: Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>;
        readonly purgeAt: Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>;
        readonly kind: Schema.Literal<"recording">;
        readonly id: Schema.refine<Uuid<import("../../db/src/index.js").Tape>, Schema.String>;
    }>]>>;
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
}, never, never>, Schema.$Record<Schema.String, Schema.Unknown>, never, never>>, never, never> | HttpApiEndpoint.HttpApiEndpoint<"updateRule", "PATCH", "/api/v1/retention/rules/:ruleId", Schema.toCodecStringTree<Schema.Struct<{
    ruleId: Schema.refine<Uuid<import("../../db/src/index.js").RetentionRule>, Schema.String>;
}>>, never, Schema.toCodecJson<Schema.Struct<{
    readonly name: Schema.optionalKey<Schema.NonEmptyString>;
    readonly match: Schema.optionalKey<Schema.Struct<{
        readonly kind: Schema.optionalKey<Schema.Literals<readonly ["track", "recording"]>>;
        readonly tags: Schema.optionalKey<Schema.Struct<{
            readonly mode: Schema.Literals<readonly ["any", "all", "none"]>;
            readonly tags: Schema.$Array<Schema.NonEmptyString>;
        }>>;
        readonly age: Schema.optionalKey<Schema.Struct<{
            readonly field: Schema.Literals<readonly ["created", "lastPlayed"]>;
            readonly olderThanDays: Schema.Int;
        }>>;
        readonly size: Schema.optionalKey<Schema.Struct<{
            readonly overBytes: Schema.Int;
        }>>;
        readonly showId: Schema.optionalKey<Schema.refine<Uuid<Show>, Schema.String>>;
    }>>;
    readonly action: Schema.optionalKey<Schema.Union<readonly [Schema.Struct<{
        readonly kind: Schema.Literal<"keep">;
    }>, Schema.Struct<{
        readonly kind: Schema.Literal<"delete">;
    }>]>>;
    readonly priority: Schema.optionalKey<Schema.optionalKey<Schema.Int>>;
    readonly enabled: Schema.optionalKey<Schema.optionalKey<Schema.Boolean>>;
}>>, never, Schema.toCodecJson<Schema.Struct<{
    readonly createdAt: Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>;
    readonly updatedAt: Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>;
    readonly deletedAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>>>;
    readonly id: Schema.refine<Uuid<import("../../db/src/index.js").RetentionRule>, Schema.String>;
    readonly stationId: Schema.refine<Uuid<import("../../db/src/index.js").Station>, Schema.String>;
    readonly name: Schema.NonEmptyString;
    readonly priority: Schema.Int;
    readonly enabled: Schema.Boolean;
    readonly match: Schema.Struct<{
        readonly kind: Schema.optionalKey<Schema.Literals<readonly ["track", "recording"]>>;
        readonly tags: Schema.optionalKey<Schema.Struct<{
            readonly mode: Schema.Literals<readonly ["any", "all", "none"]>;
            readonly tags: Schema.$Array<Schema.NonEmptyString>;
        }>>;
        readonly age: Schema.optionalKey<Schema.Struct<{
            readonly field: Schema.Literals<readonly ["created", "lastPlayed"]>;
            readonly olderThanDays: Schema.Int;
        }>>;
        readonly size: Schema.optionalKey<Schema.Struct<{
            readonly overBytes: Schema.Int;
        }>>;
        readonly showId: Schema.optionalKey<Schema.refine<Uuid<Show>, Schema.String>>;
    }>;
    readonly action: Schema.Union<readonly [Schema.Struct<{
        readonly kind: Schema.Literal<"keep">;
    }>, Schema.Struct<{
        readonly kind: Schema.Literal<"delete">;
    }>]>;
}>>, Schema.toCodecJson<Schema.decodeTo<Schema.Codec<import("./errors.js").BadRequest, {
    readonly _tag: "BadRequest";
    readonly reason: "boundUnreadable" | "creditHeldByTrack" | "cursorDisagreesWithQuery" | "cursorMalformed" | "historyFileEmpty" | "notFilterable" | "notSortable" | "periodIncomplete" | "periodInverted" | "periodTooLong" | "preferenceMalformed" | "royaltyEmailNotAllowed" | "royaltyTransportNotOffered" | "royaltyTransportNotTestable" | "spanTooLong" | "unknownView" | "viewKindImmutable";
}, never, never>, Schema.$Record<Schema.String, Schema.Unknown>, never, never> | Schema.decodeTo<Schema.Codec<import("./errors.js").Conflict, {
    readonly _tag: "Conflict";
    readonly reason: "audienceImportChanged" | "audiencePlatformOverlaps" | "builtInRoleImmutable" | "historyImportNotApplied" | "historyImportNotInReview" | "historyImportRunning" | "historyImportUnanswered" | "importFileMalformed" | "importRunOpen" | "lastOwner" | "noAudioToSegment" | "oauthClientRegistrationRefused" | "playNotMatched" | "retentionItemPurged" | "roleInUse" | "roleNameTaken" | "royaltyImportRunning" | "royaltyPeriodAlreadyFiled" | "royaltySurveyRunning" | "royaltyTransitionRefused" | "secretAlreadyIssued" | "sourceKeyExists" | "tokenAlreadyRotated" | "tokenExpired" | "trackNotMatched" | "viewSlugTaken";
}, never, never>, Schema.$Record<Schema.String, Schema.Unknown>, never, never> | Schema.decodeTo<Schema.Codec<import("./errors.js").Forbidden, {
    readonly _tag: "Forbidden";
}, never, never>, Schema.$Record<Schema.String, Schema.Unknown>, never, never> | Schema.decodeTo<Schema.Codec<import("./errors.js").NotFound, {
    readonly _tag: "NotFound";
}, never, never>, Schema.$Record<Schema.String, Schema.Unknown>, never, never> | Schema.decodeTo<Schema.Codec<import("./errors.js").StationReadOnly, {
    readonly _tag: "StationReadOnly";
    readonly reason: string;
}, never, never>, Schema.$Record<Schema.String, Schema.Unknown>, never, never> | Schema.decodeTo<Schema.Codec<import("./errors.js").Unauthorized, {
    readonly _tag: "Unauthorized";
}, never, never>, Schema.$Record<Schema.String, Schema.Unknown>, never, never>>, never, never>, false> | HttpApiGroup.HttpApiGroup<"roles", HttpApiEndpoint.HttpApiEndpoint<"create", "POST", "/api/v1/roles", never, never, Schema.toCodecJson<Schema.Struct<{
    readonly name: Schema.refine<import("../../db/src/index.js").CustomRoleName, Schema.String>;
    readonly duplicateFrom: Schema.optionalKey<Schema.refine<ExternalId<"authRole">, Schema.NonEmptyString>>;
    readonly permissions: Schema.optionalKey<Schema.$Record<Schema.String, Schema.$Array<Schema.String>>>;
}>>, never, Schema.toCodecJson<Schema.Struct<{
    readonly id: Schema.refine<ExternalId<"authRole">, Schema.NonEmptyString>;
    readonly name: Schema.Union<readonly [Schema.Literals<readonly ["owner", "manager", "dj", "observer", "guest"]>, Schema.refine<import("../../db/src/index.js").CustomRoleName, Schema.String>]>;
    readonly builtIn: Schema.Boolean;
    readonly permissions: Schema.$Record<Schema.String, Schema.$Array<Schema.String>>;
}>>, Schema.toCodecJson<Schema.decodeTo<Schema.Codec<import("./errors.js").Conflict, {
    readonly _tag: "Conflict";
    readonly reason: "audienceImportChanged" | "audiencePlatformOverlaps" | "builtInRoleImmutable" | "historyImportNotApplied" | "historyImportNotInReview" | "historyImportRunning" | "historyImportUnanswered" | "importFileMalformed" | "importRunOpen" | "lastOwner" | "noAudioToSegment" | "oauthClientRegistrationRefused" | "playNotMatched" | "retentionItemPurged" | "roleInUse" | "roleNameTaken" | "royaltyImportRunning" | "royaltyPeriodAlreadyFiled" | "royaltySurveyRunning" | "royaltyTransitionRefused" | "secretAlreadyIssued" | "sourceKeyExists" | "tokenAlreadyRotated" | "tokenExpired" | "trackNotMatched" | "viewSlugTaken";
}, never, never>, Schema.$Record<Schema.String, Schema.Unknown>, never, never> | Schema.decodeTo<Schema.Codec<import("./errors.js").Forbidden, {
    readonly _tag: "Forbidden";
}, never, never>, Schema.$Record<Schema.String, Schema.Unknown>, never, never> | Schema.decodeTo<Schema.Codec<import("./errors.js").NotFound, {
    readonly _tag: "NotFound";
}, never, never>, Schema.$Record<Schema.String, Schema.Unknown>, never, never> | Schema.decodeTo<Schema.Codec<import("./errors.js").StationReadOnly, {
    readonly _tag: "StationReadOnly";
    readonly reason: string;
}, never, never>, Schema.$Record<Schema.String, Schema.Unknown>, never, never> | Schema.decodeTo<Schema.Codec<import("./errors.js").Unauthorized, {
    readonly _tag: "Unauthorized";
}, never, never>, Schema.$Record<Schema.String, Schema.Unknown>, never, never>>, never, never> | HttpApiEndpoint.HttpApiEndpoint<"get", "GET", "/api/v1/roles/:roleId", Schema.toCodecStringTree<Schema.Struct<{
    roleId: Schema.refine<ExternalId<"authRole">, Schema.NonEmptyString>;
}>>, never, never, never, Schema.toCodecJson<Schema.Struct<{
    readonly id: Schema.refine<ExternalId<"authRole">, Schema.NonEmptyString>;
    readonly name: Schema.Union<readonly [Schema.Literals<readonly ["owner", "manager", "dj", "observer", "guest"]>, Schema.refine<import("../../db/src/index.js").CustomRoleName, Schema.String>]>;
    readonly builtIn: Schema.Boolean;
    readonly permissions: Schema.$Record<Schema.String, Schema.$Array<Schema.String>>;
}>>, Schema.toCodecJson<Schema.decodeTo<Schema.Codec<import("./errors.js").Forbidden, {
    readonly _tag: "Forbidden";
}, never, never>, Schema.$Record<Schema.String, Schema.Unknown>, never, never> | Schema.decodeTo<Schema.Codec<import("./errors.js").NotFound, {
    readonly _tag: "NotFound";
}, never, never>, Schema.$Record<Schema.String, Schema.Unknown>, never, never> | Schema.decodeTo<Schema.Codec<import("./errors.js").Unauthorized, {
    readonly _tag: "Unauthorized";
}, never, never>, Schema.$Record<Schema.String, Schema.Unknown>, never, never>>, never, never> | HttpApiEndpoint.HttpApiEndpoint<"list", "GET", "/api/v1/roles", never, Schema.toCodecStringTree<Schema.Struct<{
    limit: Schema.optional<Schema.decodeTo<Schema.Number, Schema.String, never, never>>;
    cursor: Schema.optional<Schema.refine<import("../../types/src/index.js").PageCursor, Schema.String>>;
    q: Schema.optional<Schema.String>;
    sort: Schema.optional<Schema.refine<readonly import("./list-resource.js").SortKey<"name">[], Schema.decodeTo<Schema.$Array<Schema.String>, Schema.Union<readonly [Schema.String, Schema.$Array<Schema.String>]>, never, never>>>;
    expand: Schema.optional<Schema.refine<readonly never[], Schema.decodeTo<Schema.$Array<Schema.String>, Schema.Union<readonly [Schema.String, Schema.$Array<Schema.String>]>, never, never>>>;
    fields: Schema.optional<Schema.refine<readonly ("builtIn" | "id" | "name" | "permissions")[], Schema.decodeTo<Schema.$Array<Schema.String>, Schema.Union<readonly [Schema.String, Schema.$Array<Schema.String>]>, never, never>>>;
}>>, never, never, Schema.toCodecJson<Schema.Union<readonly [Schema.Struct<{
    readonly items: Schema.$Array<Schema.Struct<{
        readonly id: Schema.refine<ExternalId<"authRole">, Schema.NonEmptyString>;
    } & import("./list-resource.js").OptionalFields<{
        readonly name: Schema.Union<readonly [Schema.Literals<readonly ["owner", "manager", "dj", "observer", "guest"]>, Schema.refine<import("../../db/src/index.js").CustomRoleName, Schema.String>]>;
        readonly builtIn: Schema.Boolean;
        readonly permissions: Schema.$Record<Schema.String, Schema.$Array<Schema.String>>;
    }> & import("./list-resource.js").RelationFields<{}>>>;
    readonly nextCursor: Schema.NullOr<Schema.refine<import("../../types/src/index.js").PageCursor, Schema.String>>;
    readonly fields: Schema.$Array<Schema.Literals<readonly ("builtIn" | "id" | "name" | "permissions")[]>>;
}>, Schema.Struct<{
    readonly items: Schema.$Array<Schema.Struct<{
        readonly id: Schema.refine<ExternalId<"authRole">, Schema.NonEmptyString>;
        readonly name: Schema.Union<readonly [Schema.Literals<readonly ["owner", "manager", "dj", "observer", "guest"]>, Schema.refine<import("../../db/src/index.js").CustomRoleName, Schema.String>]>;
        readonly builtIn: Schema.Boolean;
        readonly permissions: Schema.$Record<Schema.String, Schema.$Array<Schema.String>>;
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
}, never, never>, Schema.$Record<Schema.String, Schema.Unknown>, never, never>>, never, never> | HttpApiEndpoint.HttpApiEndpoint<"remove", "DELETE", "/api/v1/roles/:roleId", Schema.toCodecStringTree<Schema.Struct<{
    roleId: Schema.refine<ExternalId<"authRole">, Schema.NonEmptyString>;
}>>, never, never, never, Schema.toCodecJson<HttpApiSchema.NoContent>, Schema.toCodecJson<Schema.decodeTo<Schema.Codec<import("./errors.js").Conflict, {
    readonly _tag: "Conflict";
    readonly reason: "audienceImportChanged" | "audiencePlatformOverlaps" | "builtInRoleImmutable" | "historyImportNotApplied" | "historyImportNotInReview" | "historyImportRunning" | "historyImportUnanswered" | "importFileMalformed" | "importRunOpen" | "lastOwner" | "noAudioToSegment" | "oauthClientRegistrationRefused" | "playNotMatched" | "retentionItemPurged" | "roleInUse" | "roleNameTaken" | "royaltyImportRunning" | "royaltyPeriodAlreadyFiled" | "royaltySurveyRunning" | "royaltyTransitionRefused" | "secretAlreadyIssued" | "sourceKeyExists" | "tokenAlreadyRotated" | "tokenExpired" | "trackNotMatched" | "viewSlugTaken";
}, never, never>, Schema.$Record<Schema.String, Schema.Unknown>, never, never> | Schema.decodeTo<Schema.Codec<import("./errors.js").Forbidden, {
    readonly _tag: "Forbidden";
}, never, never>, Schema.$Record<Schema.String, Schema.Unknown>, never, never> | Schema.decodeTo<Schema.Codec<import("./errors.js").NotFound, {
    readonly _tag: "NotFound";
}, never, never>, Schema.$Record<Schema.String, Schema.Unknown>, never, never> | Schema.decodeTo<Schema.Codec<import("./errors.js").StationReadOnly, {
    readonly _tag: "StationReadOnly";
    readonly reason: string;
}, never, never>, Schema.$Record<Schema.String, Schema.Unknown>, never, never> | Schema.decodeTo<Schema.Codec<import("./errors.js").Unauthorized, {
    readonly _tag: "Unauthorized";
}, never, never>, Schema.$Record<Schema.String, Schema.Unknown>, never, never>>, never, never> | HttpApiEndpoint.HttpApiEndpoint<"update", "PATCH", "/api/v1/roles/:roleId", Schema.toCodecStringTree<Schema.Struct<{
    roleId: Schema.refine<ExternalId<"authRole">, Schema.NonEmptyString>;
}>>, never, Schema.toCodecJson<Schema.Struct<{
    readonly name: Schema.optionalKey<Schema.refine<import("../../db/src/index.js").CustomRoleName, Schema.String>>;
    readonly permissions: Schema.optionalKey<Schema.$Record<Schema.String, Schema.$Array<Schema.String>>>;
}>>, never, Schema.toCodecJson<Schema.Struct<{
    readonly id: Schema.refine<ExternalId<"authRole">, Schema.NonEmptyString>;
    readonly name: Schema.Union<readonly [Schema.Literals<readonly ["owner", "manager", "dj", "observer", "guest"]>, Schema.refine<import("../../db/src/index.js").CustomRoleName, Schema.String>]>;
    readonly builtIn: Schema.Boolean;
    readonly permissions: Schema.$Record<Schema.String, Schema.$Array<Schema.String>>;
}>>, Schema.toCodecJson<Schema.decodeTo<Schema.Codec<import("./errors.js").Conflict, {
    readonly _tag: "Conflict";
    readonly reason: "audienceImportChanged" | "audiencePlatformOverlaps" | "builtInRoleImmutable" | "historyImportNotApplied" | "historyImportNotInReview" | "historyImportRunning" | "historyImportUnanswered" | "importFileMalformed" | "importRunOpen" | "lastOwner" | "noAudioToSegment" | "oauthClientRegistrationRefused" | "playNotMatched" | "retentionItemPurged" | "roleInUse" | "roleNameTaken" | "royaltyImportRunning" | "royaltyPeriodAlreadyFiled" | "royaltySurveyRunning" | "royaltyTransitionRefused" | "secretAlreadyIssued" | "sourceKeyExists" | "tokenAlreadyRotated" | "tokenExpired" | "trackNotMatched" | "viewSlugTaken";
}, never, never>, Schema.$Record<Schema.String, Schema.Unknown>, never, never> | Schema.decodeTo<Schema.Codec<import("./errors.js").Forbidden, {
    readonly _tag: "Forbidden";
}, never, never>, Schema.$Record<Schema.String, Schema.Unknown>, never, never> | Schema.decodeTo<Schema.Codec<import("./errors.js").NotFound, {
    readonly _tag: "NotFound";
}, never, never>, Schema.$Record<Schema.String, Schema.Unknown>, never, never> | Schema.decodeTo<Schema.Codec<import("./errors.js").StationReadOnly, {
    readonly _tag: "StationReadOnly";
    readonly reason: string;
}, never, never>, Schema.$Record<Schema.String, Schema.Unknown>, never, never> | Schema.decodeTo<Schema.Codec<import("./errors.js").Unauthorized, {
    readonly _tag: "Unauthorized";
}, never, never>, Schema.$Record<Schema.String, Schema.Unknown>, never, never>>, never, never>, false> | HttpApiGroup.HttpApiGroup<"schedule", HttpApiEndpoint.HttpApiEndpoint<"create", "POST", "/api/v1/schedule", never, never, Schema.toCodecJson<Schema.Struct<{
    readonly kind: Schema.Literals<readonly ["default", "window"]>;
    readonly source: Schema.Literals<readonly ["show", "tape", "playlist", "relay"]>;
    readonly showId: Schema.optionalKey<Schema.NullishOr<Schema.refine<Uuid<Show>, Schema.String>>>;
    readonly tapeId: Schema.optionalKey<Schema.NullishOr<Schema.refine<Uuid<import("../../db/src/index.js").Tape>, Schema.String>>>;
    readonly playlistId: Schema.optionalKey<Schema.NullishOr<Schema.refine<Uuid<Playlist>, Schema.String>>>;
    readonly relayUrl: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Url, Schema.String>>>;
    readonly startMinute: Schema.optionalKey<Schema.NullishOr<Schema.Int>>;
    readonly endMinute: Schema.optionalKey<Schema.NullishOr<Schema.Int>>;
    readonly weekdayMask: Schema.optionalKey<Schema.NullishOr<Schema.Int>>;
    readonly effectiveFrom: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../db/src/index.js").CalendarDate, Schema.String>>>;
    readonly effectiveUntil: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../db/src/index.js").CalendarDate, Schema.String>>>;
    readonly recurrenceInterval: Schema.optionalKey<Schema.NullishOr<Schema.Int>>;
    readonly weekdayOrdinal: Schema.optionalKey<Schema.NullishOr<Schema.Literals<readonly [1, 2, 3, 4, 5, -1]>>>;
    readonly priority: Schema.Int;
}>>, never, Schema.toCodecJson<Schema.Struct<{
    readonly createdAt: Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>;
    readonly updatedAt: Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>;
    readonly deletedAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>>>;
    readonly id: Schema.refine<Uuid<ScheduleEntry>, Schema.String>;
    readonly stationId: Schema.refine<Uuid<import("../../db/src/index.js").Station>, Schema.String>;
    readonly kind: Schema.Literals<readonly ["default", "window"]>;
    readonly source: Schema.Literals<readonly ["show", "tape", "playlist", "relay"]>;
    readonly showId: Schema.optionalKey<Schema.NullishOr<Schema.refine<Uuid<Show>, Schema.String>>>;
    readonly tapeId: Schema.optionalKey<Schema.NullishOr<Schema.refine<Uuid<import("../../db/src/index.js").Tape>, Schema.String>>>;
    readonly playlistId: Schema.optionalKey<Schema.NullishOr<Schema.refine<Uuid<Playlist>, Schema.String>>>;
    readonly relayUrl: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Url, Schema.String>>>;
    readonly startMinute: Schema.optionalKey<Schema.NullishOr<Schema.Int>>;
    readonly endMinute: Schema.optionalKey<Schema.NullishOr<Schema.Int>>;
    readonly weekdayMask: Schema.optionalKey<Schema.NullishOr<Schema.Int>>;
    readonly effectiveFrom: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../db/src/index.js").CalendarDate, Schema.String>>>;
    readonly effectiveUntil: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../db/src/index.js").CalendarDate, Schema.String>>>;
    readonly recurrenceInterval: Schema.optionalKey<Schema.NullishOr<Schema.Int>>;
    readonly weekdayOrdinal: Schema.optionalKey<Schema.NullishOr<Schema.Literals<readonly [1, 2, 3, 4, 5, -1]>>>;
    readonly priority: Schema.Int;
}>>, Schema.toCodecJson<Schema.decodeTo<Schema.Codec<import("./errors.js").Forbidden, {
    readonly _tag: "Forbidden";
}, never, never>, Schema.$Record<Schema.String, Schema.Unknown>, never, never> | Schema.decodeTo<Schema.Codec<import("./errors.js").NotFound, {
    readonly _tag: "NotFound";
}, never, never>, Schema.$Record<Schema.String, Schema.Unknown>, never, never> | Schema.decodeTo<Schema.Codec<import("./errors.js").StationReadOnly, {
    readonly _tag: "StationReadOnly";
    readonly reason: string;
}, never, never>, Schema.$Record<Schema.String, Schema.Unknown>, never, never> | Schema.decodeTo<Schema.Codec<import("./errors.js").Unauthorized, {
    readonly _tag: "Unauthorized";
}, never, never>, Schema.$Record<Schema.String, Schema.Unknown>, never, never>>, never, never> | HttpApiEndpoint.HttpApiEndpoint<"faults", "GET", "/api/v1/schedule/faults", never, Schema.toCodecStringTree<Schema.Struct<{
    limit: Schema.optional<Schema.decodeTo<Schema.Number, Schema.String, never, never>>;
    cursor: Schema.optional<Schema.refine<import("../../types/src/index.js").PageCursor, Schema.String>>;
    q: Schema.optional<Schema.String>;
    sort: Schema.optional<Schema.refine<readonly never[], Schema.decodeTo<Schema.$Array<Schema.String>, Schema.Union<readonly [Schema.String, Schema.$Array<Schema.String>]>, never, never>>>;
    expand: Schema.optional<Schema.refine<readonly never[], Schema.decodeTo<Schema.$Array<Schema.String>, Schema.Union<readonly [Schema.String, Schema.$Array<Schema.String>]>, never, never>>>;
    fields: Schema.optional<Schema.refine<readonly ("blockIds" | "id" | "kind")[], Schema.decodeTo<Schema.$Array<Schema.String>, Schema.Union<readonly [Schema.String, Schema.$Array<Schema.String>]>, never, never>>>;
}>>, never, never, Schema.toCodecJson<Schema.Union<readonly [Schema.Struct<{
    readonly items: Schema.$Array<Schema.Struct<{
        readonly id: Schema.refine<import("../../db/src/index.js").ScheduleFaultKey, Schema.String>;
        readonly kind: Schema.optionalKey<Schema.Literals<("empty-rule" | "live-without-backup" | "playlist-too-short" | "recurrence-without-anchor" | "relay-without-url" | "show-without-host" | "tape-without-audio" | "window-expired")[]>>;
        readonly blockIds: Schema.optionalKey<Schema.$Array<Schema.refine<Uuid<ScheduleEntry>, Schema.String>>>;
    }>>;
    readonly nextCursor: Schema.NullOr<Schema.refine<import("../../types/src/index.js").PageCursor, Schema.String>>;
    readonly fields: Schema.$Array<Schema.Literals<readonly ("blockIds" | "id" | "kind")[]>>;
}>, Schema.Struct<{
    readonly items: Schema.$Array<Schema.Union<readonly [Schema.Struct<{
        readonly kind: Schema.Literal<"live-without-backup">;
        readonly showId: Schema.refine<Uuid<Show>, Schema.String>;
        readonly blockIds: Schema.$Array<Schema.refine<Uuid<ScheduleEntry>, Schema.String>>;
        readonly id: Schema.refine<import("../../db/src/index.js").ScheduleFaultKey, Schema.String>;
    }>, Schema.Struct<{
        readonly kind: Schema.Literal<"show-without-host">;
        readonly showId: Schema.refine<Uuid<Show>, Schema.String>;
        readonly blockIds: Schema.$Array<Schema.refine<Uuid<ScheduleEntry>, Schema.String>>;
        readonly id: Schema.refine<import("../../db/src/index.js").ScheduleFaultKey, Schema.String>;
    }>, Schema.Struct<{
        readonly kind: Schema.Literal<"empty-rule">;
        readonly playlistId: Schema.refine<Uuid<Playlist>, Schema.String>;
        readonly entryId: Schema.refine<Uuid<import("../../db/src/index.js").PlaylistEntry>, Schema.String>;
        readonly selects: Schema.Literals<readonly ["track", "tape"]>;
        readonly blockIds: Schema.$Array<Schema.refine<Uuid<ScheduleEntry>, Schema.String>>;
        readonly id: Schema.refine<import("../../db/src/index.js").ScheduleFaultKey, Schema.String>;
    }>, Schema.Struct<{
        readonly kind: Schema.Literal<"playlist-too-short">;
        readonly playlistId: Schema.refine<Uuid<Playlist>, Schema.String>;
        readonly shortfallMs: Schema.Finite;
        readonly blockIds: Schema.$Array<Schema.refine<Uuid<ScheduleEntry>, Schema.String>>;
        readonly id: Schema.refine<import("../../db/src/index.js").ScheduleFaultKey, Schema.String>;
    }>, Schema.Struct<{
        readonly kind: Schema.Literal<"tape-without-audio">;
        readonly tapeId: Schema.refine<Uuid<import("../../db/src/index.js").Tape>, Schema.String>;
        readonly blockIds: Schema.$Array<Schema.refine<Uuid<ScheduleEntry>, Schema.String>>;
        readonly id: Schema.refine<import("../../db/src/index.js").ScheduleFaultKey, Schema.String>;
    }>, Schema.Struct<{
        readonly kind: Schema.Literal<"window-expired">;
        readonly until: Schema.refine<import("../../db/src/index.js").CalendarDate, Schema.String>;
        readonly blockIds: Schema.$Array<Schema.refine<Uuid<ScheduleEntry>, Schema.String>>;
        readonly id: Schema.refine<import("../../db/src/index.js").ScheduleFaultKey, Schema.String>;
    }>, Schema.Struct<{
        readonly kind: Schema.Literal<"recurrence-without-anchor">;
        readonly interval: Schema.Int;
        readonly blockIds: Schema.$Array<Schema.refine<Uuid<ScheduleEntry>, Schema.String>>;
        readonly id: Schema.refine<import("../../db/src/index.js").ScheduleFaultKey, Schema.String>;
    }>, Schema.Struct<{
        readonly kind: Schema.Literal<"relay-without-url">;
        readonly blockIds: Schema.$Array<Schema.refine<Uuid<ScheduleEntry>, Schema.String>>;
        readonly id: Schema.refine<import("../../db/src/index.js").ScheduleFaultKey, Schema.String>;
    }>]>>;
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
}, never, never>, Schema.$Record<Schema.String, Schema.Unknown>, never, never>>, never, never> | HttpApiEndpoint.HttpApiEndpoint<"get", "GET", "/api/v1/schedule/:entryId", Schema.toCodecStringTree<Schema.Struct<{
    entryId: Schema.refine<Uuid<ScheduleEntry>, Schema.String>;
}>>, never, never, never, Schema.toCodecJson<Schema.Struct<{
    readonly createdAt: Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>;
    readonly updatedAt: Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>;
    readonly deletedAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>>>;
    readonly id: Schema.refine<Uuid<ScheduleEntry>, Schema.String>;
    readonly stationId: Schema.refine<Uuid<import("../../db/src/index.js").Station>, Schema.String>;
    readonly kind: Schema.Literals<readonly ["default", "window"]>;
    readonly source: Schema.Literals<readonly ["show", "tape", "playlist", "relay"]>;
    readonly showId: Schema.optionalKey<Schema.NullishOr<Schema.refine<Uuid<Show>, Schema.String>>>;
    readonly tapeId: Schema.optionalKey<Schema.NullishOr<Schema.refine<Uuid<import("../../db/src/index.js").Tape>, Schema.String>>>;
    readonly playlistId: Schema.optionalKey<Schema.NullishOr<Schema.refine<Uuid<Playlist>, Schema.String>>>;
    readonly relayUrl: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Url, Schema.String>>>;
    readonly startMinute: Schema.optionalKey<Schema.NullishOr<Schema.Int>>;
    readonly endMinute: Schema.optionalKey<Schema.NullishOr<Schema.Int>>;
    readonly weekdayMask: Schema.optionalKey<Schema.NullishOr<Schema.Int>>;
    readonly effectiveFrom: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../db/src/index.js").CalendarDate, Schema.String>>>;
    readonly effectiveUntil: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../db/src/index.js").CalendarDate, Schema.String>>>;
    readonly recurrenceInterval: Schema.optionalKey<Schema.NullishOr<Schema.Int>>;
    readonly weekdayOrdinal: Schema.optionalKey<Schema.NullishOr<Schema.Literals<readonly [1, 2, 3, 4, 5, -1]>>>;
    readonly priority: Schema.Int;
}>>, Schema.toCodecJson<Schema.decodeTo<Schema.Codec<import("./errors.js").Forbidden, {
    readonly _tag: "Forbidden";
}, never, never>, Schema.$Record<Schema.String, Schema.Unknown>, never, never> | Schema.decodeTo<Schema.Codec<import("./errors.js").NotFound, {
    readonly _tag: "NotFound";
}, never, never>, Schema.$Record<Schema.String, Schema.Unknown>, never, never> | Schema.decodeTo<Schema.Codec<import("./errors.js").Unauthorized, {
    readonly _tag: "Unauthorized";
}, never, never>, Schema.$Record<Schema.String, Schema.Unknown>, never, never>>, never, never> | HttpApiEndpoint.HttpApiEndpoint<"list", "GET", "/api/v1/schedule", never, Schema.toCodecStringTree<Schema.Struct<{
    limit: Schema.optional<Schema.decodeTo<Schema.Number, Schema.String, never, never>>;
    cursor: Schema.optional<Schema.refine<import("../../types/src/index.js").PageCursor, Schema.String>>;
    q: Schema.optional<Schema.String>;
    sort: Schema.optional<Schema.refine<readonly import("./list-resource.js").SortKey<"createdAt" | "priority" | "startMinute" | "updatedAt">[], Schema.decodeTo<Schema.$Array<Schema.String>, Schema.Union<readonly [Schema.String, Schema.$Array<Schema.String>]>, never, never>>>;
    expand: Schema.optional<Schema.refine<readonly ("playlist" | "show" | "tape")[], Schema.decodeTo<Schema.$Array<Schema.String>, Schema.Union<readonly [Schema.String, Schema.$Array<Schema.String>]>, never, never>>>;
    fields: Schema.optional<Schema.refine<readonly ("createdAt" | "deletedAt" | "effectiveFrom" | "effectiveUntil" | "endMinute" | "id" | "kind" | "playlistId" | "priority" | "recurrenceInterval" | "relayUrl" | "showId" | "source" | "startMinute" | "stationId" | "tapeId" | "updatedAt" | "weekdayMask" | "weekdayOrdinal")[], Schema.decodeTo<Schema.$Array<Schema.String>, Schema.Union<readonly [Schema.String, Schema.$Array<Schema.String>]>, never, never>>>;
    since: Schema.optional<Schema.compose<Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>, Schema.String>>;
    filter: Schema.optional<Schema.fromJsonString<Schema.Struct<{
        readonly kind: Schema.optional<Schema.Union<readonly [Schema.String, Schema.Struct<{
            readonly eq: Schema.optional<Schema.String>;
            readonly ne: Schema.optional<Schema.String>;
            readonly gte: Schema.optional<Schema.String>;
            readonly lte: Schema.optional<Schema.String>;
            readonly in: Schema.optional<Schema.$Array<Schema.String>>;
        }>]>>;
        readonly source: Schema.optional<Schema.Union<readonly [Schema.String, Schema.Struct<{
            readonly eq: Schema.optional<Schema.String>;
            readonly ne: Schema.optional<Schema.String>;
            readonly gte: Schema.optional<Schema.String>;
            readonly lte: Schema.optional<Schema.String>;
            readonly in: Schema.optional<Schema.$Array<Schema.String>>;
        }>]>>;
        readonly showId: Schema.optional<Schema.Union<readonly [Schema.String, Schema.Struct<{
            readonly eq: Schema.optional<Schema.String>;
            readonly ne: Schema.optional<Schema.String>;
            readonly gte: Schema.optional<Schema.String>;
            readonly lte: Schema.optional<Schema.String>;
            readonly in: Schema.optional<Schema.$Array<Schema.String>>;
        }>]>>;
    }>>>;
}>>, never, never, Schema.toCodecJson<Schema.Union<readonly [Schema.Struct<{
    readonly items: Schema.$Array<Schema.Struct<{
        readonly id: Schema.refine<Uuid<ScheduleEntry>, Schema.String>;
    } & import("./list-resource.js").OptionalFields<{
        readonly createdAt: Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>;
        readonly updatedAt: Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>;
        readonly deletedAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>>>;
        readonly stationId: Schema.refine<Uuid<import("../../db/src/index.js").Station>, Schema.String>;
        readonly kind: Schema.Literals<readonly ["default", "window"]>;
        readonly source: Schema.Literals<readonly ["show", "tape", "playlist", "relay"]>;
        readonly showId: Schema.optionalKey<Schema.NullishOr<Schema.refine<Uuid<Show>, Schema.String>>>;
        readonly tapeId: Schema.optionalKey<Schema.NullishOr<Schema.refine<Uuid<import("../../db/src/index.js").Tape>, Schema.String>>>;
        readonly playlistId: Schema.optionalKey<Schema.NullishOr<Schema.refine<Uuid<Playlist>, Schema.String>>>;
        readonly relayUrl: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Url, Schema.String>>>;
        readonly startMinute: Schema.optionalKey<Schema.NullishOr<Schema.Int>>;
        readonly endMinute: Schema.optionalKey<Schema.NullishOr<Schema.Int>>;
        readonly weekdayMask: Schema.optionalKey<Schema.NullishOr<Schema.Int>>;
        readonly effectiveFrom: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../db/src/index.js").CalendarDate, Schema.String>>>;
        readonly effectiveUntil: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../db/src/index.js").CalendarDate, Schema.String>>>;
        readonly recurrenceInterval: Schema.optionalKey<Schema.NullishOr<Schema.Int>>;
        readonly weekdayOrdinal: Schema.optionalKey<Schema.NullishOr<Schema.Literals<readonly [1, 2, 3, 4, 5, -1]>>>;
        readonly priority: Schema.Int;
    }> & import("./list-resource.js").RelationFields<{
        readonly show: import("./list-resource.js").Relation<"showId", Schema.Struct<{
            readonly createdAt: Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>;
            readonly updatedAt: Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>;
            readonly deletedAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>>>;
            readonly id: Schema.refine<Uuid<Show>, Schema.String>;
            readonly stationId: Schema.refine<Uuid<import("../../db/src/index.js").Station>, Schema.String>;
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
                readonly tagId: Schema.refine<Uuid<import("../../db/src/index.js").Tag>, Schema.String>;
            }>]>>>;
            readonly overrunMs: Schema.optionalKey<Schema.NullishOr<Schema.Int>>;
            readonly hostName: Schema.optionalKey<Schema.NullishOr<Schema.String>>;
            readonly hostEmail: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Email, Schema.String>>>;
            readonly scheduledBlocks: Schema.Int;
            readonly tags: Schema.$Array<Schema.NonEmptyString>;
        }>>;
        readonly tape: import("./list-resource.js").Relation<"tapeId", Schema.Union<readonly [Schema.Struct<{
            readonly createdAt: Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>;
            readonly updatedAt: Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>;
            readonly deletedAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>>>;
            readonly id: Schema.refine<Uuid<import("../../db/src/index.js").Tape>, Schema.String>;
            readonly stationId: Schema.refine<Uuid<import("../../db/src/index.js").Station>, Schema.String>;
            readonly slug: Schema.refine<import("../../types/src/index.js").Slug<import("../../db/src/index.js").Tape>, Schema.String>;
            readonly title: Schema.NonEmptyString;
            readonly description: Schema.optionalKey<Schema.NullishOr<Schema.String>>;
            readonly durationMs: Schema.Int;
            readonly recordedAt: Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>;
            readonly publishedAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>>>;
            readonly hasAudio: Schema.decodeTo<Schema.Boolean, Schema.Number, never, never>;
            readonly airingId: Schema.optionalKey<Schema.NullishOr<Schema.refine<Uuid<import("../../db/src/index.js").Airing>, Schema.String>>>;
            readonly playCount: Schema.Int;
            readonly lastPlayedAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>>>;
            readonly purgedAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>>>;
            readonly kind: Schema.Literal<"file">;
            readonly objectKey: Schema.refine<import("../../types/src/index.js").ObjectKey, Schema.NonEmptyString>;
            readonly contentType: Schema.refine<import("../../types/src/index.js").MediaType, Schema.String>;
            readonly bytes: Schema.Int;
            readonly manifestKey: Schema.Null;
            readonly tags: Schema.$Array<Schema.NonEmptyString>;
            readonly showId: Schema.optionalKey<Schema.NullishOr<Schema.refine<Uuid<Show>, Schema.String>>>;
        }>, Schema.Struct<{
            readonly createdAt: Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>;
            readonly updatedAt: Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>;
            readonly deletedAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>>>;
            readonly id: Schema.refine<Uuid<import("../../db/src/index.js").Tape>, Schema.String>;
            readonly stationId: Schema.refine<Uuid<import("../../db/src/index.js").Station>, Schema.String>;
            readonly slug: Schema.refine<import("../../types/src/index.js").Slug<import("../../db/src/index.js").Tape>, Schema.String>;
            readonly title: Schema.NonEmptyString;
            readonly description: Schema.optionalKey<Schema.NullishOr<Schema.String>>;
            readonly durationMs: Schema.Int;
            readonly recordedAt: Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>;
            readonly publishedAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>>>;
            readonly hasAudio: Schema.decodeTo<Schema.Boolean, Schema.Number, never, never>;
            readonly airingId: Schema.optionalKey<Schema.NullishOr<Schema.refine<Uuid<import("../../db/src/index.js").Airing>, Schema.String>>>;
            readonly playCount: Schema.Int;
            readonly lastPlayedAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>>>;
            readonly purgedAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>>>;
            readonly kind: Schema.Literal<"manifest">;
            readonly objectKey: Schema.Null;
            readonly contentType: Schema.Null;
            readonly bytes: Schema.Null;
            readonly manifestKey: Schema.refine<import("../../types/src/index.js").ObjectKey, Schema.NonEmptyString>;
            readonly tags: Schema.$Array<Schema.NonEmptyString>;
            readonly showId: Schema.optionalKey<Schema.NullishOr<Schema.refine<Uuid<Show>, Schema.String>>>;
        }>]>>;
        readonly playlist: import("./list-resource.js").Relation<"playlistId", Schema.Struct<{
            readonly createdAt: Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>;
            readonly updatedAt: Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>;
            readonly deletedAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>>>;
            readonly id: Schema.refine<Uuid<Playlist>, Schema.String>;
            readonly name: Schema.NonEmptyString;
            readonly description: Schema.optionalKey<Schema.NullishOr<Schema.String>>;
            readonly showId: Schema.optionalKey<Schema.NullishOr<Schema.refine<Uuid<Show>, Schema.String>>>;
            readonly ownerName: Schema.optionalKey<Schema.NullishOr<Schema.String>>;
            readonly entryCount: Schema.Int;
            readonly ruleCount: Schema.Int;
            readonly totalDurationMs: Schema.Int;
            readonly tags: Schema.$Array<Schema.NonEmptyString>;
        }>>;
    }>>>;
    readonly nextCursor: Schema.NullOr<Schema.refine<import("../../types/src/index.js").PageCursor, Schema.String>>;
    readonly fields: Schema.$Array<Schema.Literals<readonly ("createdAt" | "deletedAt" | "effectiveFrom" | "effectiveUntil" | "endMinute" | "id" | "kind" | "playlistId" | "priority" | "recurrenceInterval" | "relayUrl" | "showId" | "source" | "startMinute" | "stationId" | "tapeId" | "updatedAt" | "weekdayMask" | "weekdayOrdinal")[]>>;
}>, Schema.Struct<{
    readonly items: Schema.$Array<Schema.Struct<{
        readonly createdAt: Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>;
        readonly updatedAt: Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>;
        readonly deletedAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>>>;
        readonly id: Schema.refine<Uuid<ScheduleEntry>, Schema.String>;
        readonly stationId: Schema.refine<Uuid<import("../../db/src/index.js").Station>, Schema.String>;
        readonly kind: Schema.Literals<readonly ["default", "window"]>;
        readonly source: Schema.Literals<readonly ["show", "tape", "playlist", "relay"]>;
        readonly showId: Schema.optionalKey<Schema.NullishOr<Schema.refine<Uuid<Show>, Schema.String>>>;
        readonly tapeId: Schema.optionalKey<Schema.NullishOr<Schema.refine<Uuid<import("../../db/src/index.js").Tape>, Schema.String>>>;
        readonly playlistId: Schema.optionalKey<Schema.NullishOr<Schema.refine<Uuid<Playlist>, Schema.String>>>;
        readonly relayUrl: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Url, Schema.String>>>;
        readonly startMinute: Schema.optionalKey<Schema.NullishOr<Schema.Int>>;
        readonly endMinute: Schema.optionalKey<Schema.NullishOr<Schema.Int>>;
        readonly weekdayMask: Schema.optionalKey<Schema.NullishOr<Schema.Int>>;
        readonly effectiveFrom: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../db/src/index.js").CalendarDate, Schema.String>>>;
        readonly effectiveUntil: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../db/src/index.js").CalendarDate, Schema.String>>>;
        readonly recurrenceInterval: Schema.optionalKey<Schema.NullishOr<Schema.Int>>;
        readonly weekdayOrdinal: Schema.optionalKey<Schema.NullishOr<Schema.Literals<readonly [1, 2, 3, 4, 5, -1]>>>;
        readonly priority: Schema.Int;
        readonly show: Schema.optionalKey<Schema.NullOr<Schema.Struct<{
            readonly createdAt: Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>;
            readonly updatedAt: Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>;
            readonly deletedAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>>>;
            readonly id: Schema.refine<Uuid<Show>, Schema.String>;
            readonly stationId: Schema.refine<Uuid<import("../../db/src/index.js").Station>, Schema.String>;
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
                readonly tagId: Schema.refine<Uuid<import("../../db/src/index.js").Tag>, Schema.String>;
            }>]>>>;
            readonly overrunMs: Schema.optionalKey<Schema.NullishOr<Schema.Int>>;
            readonly hostName: Schema.optionalKey<Schema.NullishOr<Schema.String>>;
            readonly hostEmail: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Email, Schema.String>>>;
            readonly scheduledBlocks: Schema.Int;
            readonly tags: Schema.$Array<Schema.NonEmptyString>;
        }>>>;
        readonly tape: Schema.optionalKey<Schema.NullOr<Schema.Union<readonly [Schema.Struct<{
            readonly createdAt: Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>;
            readonly updatedAt: Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>;
            readonly deletedAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>>>;
            readonly id: Schema.refine<Uuid<import("../../db/src/index.js").Tape>, Schema.String>;
            readonly stationId: Schema.refine<Uuid<import("../../db/src/index.js").Station>, Schema.String>;
            readonly slug: Schema.refine<import("../../types/src/index.js").Slug<import("../../db/src/index.js").Tape>, Schema.String>;
            readonly title: Schema.NonEmptyString;
            readonly description: Schema.optionalKey<Schema.NullishOr<Schema.String>>;
            readonly durationMs: Schema.Int;
            readonly recordedAt: Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>;
            readonly publishedAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>>>;
            readonly hasAudio: Schema.decodeTo<Schema.Boolean, Schema.Number, never, never>;
            readonly airingId: Schema.optionalKey<Schema.NullishOr<Schema.refine<Uuid<import("../../db/src/index.js").Airing>, Schema.String>>>;
            readonly playCount: Schema.Int;
            readonly lastPlayedAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>>>;
            readonly purgedAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>>>;
            readonly kind: Schema.Literal<"file">;
            readonly objectKey: Schema.refine<import("../../types/src/index.js").ObjectKey, Schema.NonEmptyString>;
            readonly contentType: Schema.refine<import("../../types/src/index.js").MediaType, Schema.String>;
            readonly bytes: Schema.Int;
            readonly manifestKey: Schema.Null;
            readonly tags: Schema.$Array<Schema.NonEmptyString>;
            readonly showId: Schema.optionalKey<Schema.NullishOr<Schema.refine<Uuid<Show>, Schema.String>>>;
        }>, Schema.Struct<{
            readonly createdAt: Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>;
            readonly updatedAt: Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>;
            readonly deletedAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>>>;
            readonly id: Schema.refine<Uuid<import("../../db/src/index.js").Tape>, Schema.String>;
            readonly stationId: Schema.refine<Uuid<import("../../db/src/index.js").Station>, Schema.String>;
            readonly slug: Schema.refine<import("../../types/src/index.js").Slug<import("../../db/src/index.js").Tape>, Schema.String>;
            readonly title: Schema.NonEmptyString;
            readonly description: Schema.optionalKey<Schema.NullishOr<Schema.String>>;
            readonly durationMs: Schema.Int;
            readonly recordedAt: Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>;
            readonly publishedAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>>>;
            readonly hasAudio: Schema.decodeTo<Schema.Boolean, Schema.Number, never, never>;
            readonly airingId: Schema.optionalKey<Schema.NullishOr<Schema.refine<Uuid<import("../../db/src/index.js").Airing>, Schema.String>>>;
            readonly playCount: Schema.Int;
            readonly lastPlayedAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>>>;
            readonly purgedAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>>>;
            readonly kind: Schema.Literal<"manifest">;
            readonly objectKey: Schema.Null;
            readonly contentType: Schema.Null;
            readonly bytes: Schema.Null;
            readonly manifestKey: Schema.refine<import("../../types/src/index.js").ObjectKey, Schema.NonEmptyString>;
            readonly tags: Schema.$Array<Schema.NonEmptyString>;
            readonly showId: Schema.optionalKey<Schema.NullishOr<Schema.refine<Uuid<Show>, Schema.String>>>;
        }>]>>>;
        readonly playlist: Schema.optionalKey<Schema.NullOr<Schema.Struct<{
            readonly createdAt: Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>;
            readonly updatedAt: Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>;
            readonly deletedAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>>>;
            readonly id: Schema.refine<Uuid<Playlist>, Schema.String>;
            readonly name: Schema.NonEmptyString;
            readonly description: Schema.optionalKey<Schema.NullishOr<Schema.String>>;
            readonly showId: Schema.optionalKey<Schema.NullishOr<Schema.refine<Uuid<Show>, Schema.String>>>;
            readonly ownerName: Schema.optionalKey<Schema.NullishOr<Schema.String>>;
            readonly entryCount: Schema.Int;
            readonly ruleCount: Schema.Int;
            readonly totalDurationMs: Schema.Int;
            readonly tags: Schema.$Array<Schema.NonEmptyString>;
        }>>>;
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
}, never, never>, Schema.$Record<Schema.String, Schema.Unknown>, never, never>>, never, never> | HttpApiEndpoint.HttpApiEndpoint<"occurrences", "GET", "/api/v1/schedule/occurrences", never, Schema.toCodecStringTree<Schema.Struct<{
    from: Schema.optional<Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>>;
    to: Schema.optional<Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>>;
}>>, never, never, Schema.toCodecJson<Schema.$Array<Schema.Struct<{
    readonly entryId: Schema.refine<Uuid<ScheduleEntry>, Schema.String>;
    readonly source: Schema.Literals<readonly ["show", "tape", "playlist", "relay"]>;
    readonly showId: Schema.optionalKey<Schema.NullishOr<Schema.refine<Uuid<Show>, Schema.String>>>;
    readonly tapeId: Schema.optionalKey<Schema.NullishOr<Schema.refine<Uuid<import("../../db/src/index.js").Tape>, Schema.String>>>;
    readonly playlistId: Schema.optionalKey<Schema.NullishOr<Schema.refine<Uuid<Playlist>, Schema.String>>>;
    readonly startsAt: Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>;
    readonly endsAt: Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>;
}>>>, Schema.toCodecJson<Schema.decodeTo<Schema.Codec<import("./errors.js").BadRequest, {
    readonly _tag: "BadRequest";
    readonly reason: "boundUnreadable" | "creditHeldByTrack" | "cursorDisagreesWithQuery" | "cursorMalformed" | "historyFileEmpty" | "notFilterable" | "notSortable" | "periodIncomplete" | "periodInverted" | "periodTooLong" | "preferenceMalformed" | "royaltyEmailNotAllowed" | "royaltyTransportNotOffered" | "royaltyTransportNotTestable" | "spanTooLong" | "unknownView" | "viewKindImmutable";
}, never, never>, Schema.$Record<Schema.String, Schema.Unknown>, never, never> | Schema.decodeTo<Schema.Codec<import("./errors.js").Forbidden, {
    readonly _tag: "Forbidden";
}, never, never>, Schema.$Record<Schema.String, Schema.Unknown>, never, never> | Schema.decodeTo<Schema.Codec<import("./errors.js").NotFound, {
    readonly _tag: "NotFound";
}, never, never>, Schema.$Record<Schema.String, Schema.Unknown>, never, never> | Schema.decodeTo<Schema.Codec<import("./errors.js").Unauthorized, {
    readonly _tag: "Unauthorized";
}, never, never>, Schema.$Record<Schema.String, Schema.Unknown>, never, never>>, never, never> | HttpApiEndpoint.HttpApiEndpoint<"remove", "DELETE", "/api/v1/schedule/:entryId", Schema.toCodecStringTree<Schema.Struct<{
    entryId: Schema.refine<Uuid<ScheduleEntry>, Schema.String>;
}>>, never, never, never, Schema.toCodecJson<HttpApiSchema.NoContent>, Schema.toCodecJson<Schema.decodeTo<Schema.Codec<import("./errors.js").Forbidden, {
    readonly _tag: "Forbidden";
}, never, never>, Schema.$Record<Schema.String, Schema.Unknown>, never, never> | Schema.decodeTo<Schema.Codec<import("./errors.js").NotFound, {
    readonly _tag: "NotFound";
}, never, never>, Schema.$Record<Schema.String, Schema.Unknown>, never, never> | Schema.decodeTo<Schema.Codec<import("./errors.js").StationReadOnly, {
    readonly _tag: "StationReadOnly";
    readonly reason: string;
}, never, never>, Schema.$Record<Schema.String, Schema.Unknown>, never, never> | Schema.decodeTo<Schema.Codec<import("./errors.js").Unauthorized, {
    readonly _tag: "Unauthorized";
}, never, never>, Schema.$Record<Schema.String, Schema.Unknown>, never, never>>, never, never> | HttpApiEndpoint.HttpApiEndpoint<"update", "PATCH", "/api/v1/schedule/:entryId", Schema.toCodecStringTree<Schema.Struct<{
    entryId: Schema.refine<Uuid<ScheduleEntry>, Schema.String>;
}>>, never, Schema.toCodecJson<Schema.Struct<{
    readonly kind: Schema.optionalKey<Schema.Literals<readonly ["default", "window"]>>;
    readonly source: Schema.optionalKey<Schema.Literals<readonly ["show", "tape", "playlist", "relay"]>>;
    readonly showId: Schema.optionalKey<Schema.optionalKey<Schema.NullishOr<Schema.refine<Uuid<Show>, Schema.String>>>>;
    readonly tapeId: Schema.optionalKey<Schema.optionalKey<Schema.NullishOr<Schema.refine<Uuid<import("../../db/src/index.js").Tape>, Schema.String>>>>;
    readonly playlistId: Schema.optionalKey<Schema.optionalKey<Schema.NullishOr<Schema.refine<Uuid<Playlist>, Schema.String>>>>;
    readonly relayUrl: Schema.optionalKey<Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Url, Schema.String>>>>;
    readonly startMinute: Schema.optionalKey<Schema.optionalKey<Schema.NullishOr<Schema.Int>>>;
    readonly endMinute: Schema.optionalKey<Schema.optionalKey<Schema.NullishOr<Schema.Int>>>;
    readonly weekdayMask: Schema.optionalKey<Schema.optionalKey<Schema.NullishOr<Schema.Int>>>;
    readonly effectiveFrom: Schema.optionalKey<Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../db/src/index.js").CalendarDate, Schema.String>>>>;
    readonly effectiveUntil: Schema.optionalKey<Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../db/src/index.js").CalendarDate, Schema.String>>>>;
    readonly recurrenceInterval: Schema.optionalKey<Schema.optionalKey<Schema.NullishOr<Schema.Int>>>;
    readonly weekdayOrdinal: Schema.optionalKey<Schema.optionalKey<Schema.NullishOr<Schema.Literals<readonly [1, 2, 3, 4, 5, -1]>>>>;
    readonly priority: Schema.optionalKey<Schema.Int>;
}>>, never, Schema.toCodecJson<Schema.Struct<{
    readonly createdAt: Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>;
    readonly updatedAt: Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>;
    readonly deletedAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>>>;
    readonly id: Schema.refine<Uuid<ScheduleEntry>, Schema.String>;
    readonly stationId: Schema.refine<Uuid<import("../../db/src/index.js").Station>, Schema.String>;
    readonly kind: Schema.Literals<readonly ["default", "window"]>;
    readonly source: Schema.Literals<readonly ["show", "tape", "playlist", "relay"]>;
    readonly showId: Schema.optionalKey<Schema.NullishOr<Schema.refine<Uuid<Show>, Schema.String>>>;
    readonly tapeId: Schema.optionalKey<Schema.NullishOr<Schema.refine<Uuid<import("../../db/src/index.js").Tape>, Schema.String>>>;
    readonly playlistId: Schema.optionalKey<Schema.NullishOr<Schema.refine<Uuid<Playlist>, Schema.String>>>;
    readonly relayUrl: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Url, Schema.String>>>;
    readonly startMinute: Schema.optionalKey<Schema.NullishOr<Schema.Int>>;
    readonly endMinute: Schema.optionalKey<Schema.NullishOr<Schema.Int>>;
    readonly weekdayMask: Schema.optionalKey<Schema.NullishOr<Schema.Int>>;
    readonly effectiveFrom: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../db/src/index.js").CalendarDate, Schema.String>>>;
    readonly effectiveUntil: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../db/src/index.js").CalendarDate, Schema.String>>>;
    readonly recurrenceInterval: Schema.optionalKey<Schema.NullishOr<Schema.Int>>;
    readonly weekdayOrdinal: Schema.optionalKey<Schema.NullishOr<Schema.Literals<readonly [1, 2, 3, 4, 5, -1]>>>;
    readonly priority: Schema.Int;
}>>, Schema.toCodecJson<Schema.decodeTo<Schema.Codec<import("./errors.js").Forbidden, {
    readonly _tag: "Forbidden";
}, never, never>, Schema.$Record<Schema.String, Schema.Unknown>, never, never> | Schema.decodeTo<Schema.Codec<import("./errors.js").NotFound, {
    readonly _tag: "NotFound";
}, never, never>, Schema.$Record<Schema.String, Schema.Unknown>, never, never> | Schema.decodeTo<Schema.Codec<import("./errors.js").StationReadOnly, {
    readonly _tag: "StationReadOnly";
    readonly reason: string;
}, never, never>, Schema.$Record<Schema.String, Schema.Unknown>, never, never> | Schema.decodeTo<Schema.Codec<import("./errors.js").Unauthorized, {
    readonly _tag: "Unauthorized";
}, never, never>, Schema.$Record<Schema.String, Schema.Unknown>, never, never>>, never, never>, false> | HttpApiGroup.HttpApiGroup<"shows", HttpApiEndpoint.HttpApiEndpoint<"airings", "GET", "/api/v1/shows/:showId/airings", Schema.toCodecStringTree<Schema.Struct<{
    showId: Schema.refine<Uuid<Show>, Schema.String>;
}>>, Schema.toCodecStringTree<Schema.Struct<{
    limit: Schema.optional<Schema.decodeTo<Schema.Number, Schema.String, never, never>>;
    cursor: Schema.optional<Schema.refine<import("../../types/src/index.js").PageCursor, Schema.String>>;
    q: Schema.optional<Schema.String>;
    sort: Schema.optional<Schema.refine<readonly import("./list-resource.js").SortKey<"createdAt" | "startedAt">[], Schema.decodeTo<Schema.$Array<Schema.String>, Schema.Union<readonly [Schema.String, Schema.$Array<Schema.String>]>, never, never>>>;
    expand: Schema.optional<Schema.refine<readonly "scheduleEntry"[], Schema.decodeTo<Schema.$Array<Schema.String>, Schema.Union<readonly [Schema.String, Schema.$Array<Schema.String>]>, never, never>>>;
    fields: Schema.optional<Schema.refine<readonly ("createdAt" | "deletedAt" | "endedAt" | "filledBy" | "id" | "scheduleEntryId" | "showId" | "startedAt" | "stationId" | "updatedAt")[], Schema.decodeTo<Schema.$Array<Schema.String>, Schema.Union<readonly [Schema.String, Schema.$Array<Schema.String>]>, never, never>>>;
}>>, never, never, Schema.toCodecJson<Schema.Union<readonly [Schema.Struct<{
    readonly items: Schema.$Array<Schema.Struct<{
        readonly id: Schema.refine<Uuid<import("../../db/src/index.js").Airing>, Schema.String>;
    } & import("./list-resource.js").OptionalFields<{
        readonly createdAt: Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>;
        readonly updatedAt: Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>;
        readonly deletedAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>>>;
        readonly stationId: Schema.refine<Uuid<import("../../db/src/index.js").Station>, Schema.String>;
        readonly showId: Schema.optionalKey<Schema.NullishOr<Schema.refine<Uuid<Show>, Schema.String>>>;
        readonly scheduleEntryId: Schema.optionalKey<Schema.NullishOr<Schema.refine<Uuid<ScheduleEntry>, Schema.String>>>;
        readonly startedAt: Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>;
        readonly endedAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>>>;
        readonly filledBy: Schema.Literals<readonly ["live", "backup"]>;
    }> & import("./list-resource.js").RelationFields<{
        readonly scheduleEntry: import("./list-resource.js").Relation<"scheduleEntryId", Schema.Struct<{
            readonly createdAt: Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>;
            readonly updatedAt: Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>;
            readonly deletedAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>>>;
            readonly id: Schema.refine<Uuid<ScheduleEntry>, Schema.String>;
            readonly stationId: Schema.refine<Uuid<import("../../db/src/index.js").Station>, Schema.String>;
            readonly kind: Schema.Literals<readonly ["default", "window"]>;
            readonly source: Schema.Literals<readonly ["show", "tape", "playlist", "relay"]>;
            readonly showId: Schema.optionalKey<Schema.NullishOr<Schema.refine<Uuid<Show>, Schema.String>>>;
            readonly tapeId: Schema.optionalKey<Schema.NullishOr<Schema.refine<Uuid<import("../../db/src/index.js").Tape>, Schema.String>>>;
            readonly playlistId: Schema.optionalKey<Schema.NullishOr<Schema.refine<Uuid<Playlist>, Schema.String>>>;
            readonly relayUrl: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Url, Schema.String>>>;
            readonly startMinute: Schema.optionalKey<Schema.NullishOr<Schema.Int>>;
            readonly endMinute: Schema.optionalKey<Schema.NullishOr<Schema.Int>>;
            readonly weekdayMask: Schema.optionalKey<Schema.NullishOr<Schema.Int>>;
            readonly effectiveFrom: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../db/src/index.js").CalendarDate, Schema.String>>>;
            readonly effectiveUntil: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../db/src/index.js").CalendarDate, Schema.String>>>;
            readonly recurrenceInterval: Schema.optionalKey<Schema.NullishOr<Schema.Int>>;
            readonly weekdayOrdinal: Schema.optionalKey<Schema.NullishOr<Schema.Literals<readonly [1, 2, 3, 4, 5, -1]>>>;
            readonly priority: Schema.Int;
        }>>;
    }>>>;
    readonly nextCursor: Schema.NullOr<Schema.refine<import("../../types/src/index.js").PageCursor, Schema.String>>;
    readonly fields: Schema.$Array<Schema.Literals<readonly ("createdAt" | "deletedAt" | "endedAt" | "filledBy" | "id" | "scheduleEntryId" | "showId" | "startedAt" | "stationId" | "updatedAt")[]>>;
}>, Schema.Struct<{
    readonly items: Schema.$Array<Schema.Struct<{
        readonly createdAt: Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>;
        readonly updatedAt: Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>;
        readonly deletedAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>>>;
        readonly id: Schema.refine<Uuid<import("../../db/src/index.js").Airing>, Schema.String>;
        readonly stationId: Schema.refine<Uuid<import("../../db/src/index.js").Station>, Schema.String>;
        readonly showId: Schema.optionalKey<Schema.NullishOr<Schema.refine<Uuid<Show>, Schema.String>>>;
        readonly scheduleEntryId: Schema.optionalKey<Schema.NullishOr<Schema.refine<Uuid<ScheduleEntry>, Schema.String>>>;
        readonly startedAt: Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>;
        readonly endedAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>>>;
        readonly filledBy: Schema.Literals<readonly ["live", "backup"]>;
        readonly scheduleEntry: Schema.optionalKey<Schema.NullOr<Schema.Struct<{
            readonly createdAt: Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>;
            readonly updatedAt: Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>;
            readonly deletedAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>>>;
            readonly id: Schema.refine<Uuid<ScheduleEntry>, Schema.String>;
            readonly stationId: Schema.refine<Uuid<import("../../db/src/index.js").Station>, Schema.String>;
            readonly kind: Schema.Literals<readonly ["default", "window"]>;
            readonly source: Schema.Literals<readonly ["show", "tape", "playlist", "relay"]>;
            readonly showId: Schema.optionalKey<Schema.NullishOr<Schema.refine<Uuid<Show>, Schema.String>>>;
            readonly tapeId: Schema.optionalKey<Schema.NullishOr<Schema.refine<Uuid<import("../../db/src/index.js").Tape>, Schema.String>>>;
            readonly playlistId: Schema.optionalKey<Schema.NullishOr<Schema.refine<Uuid<Playlist>, Schema.String>>>;
            readonly relayUrl: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Url, Schema.String>>>;
            readonly startMinute: Schema.optionalKey<Schema.NullishOr<Schema.Int>>;
            readonly endMinute: Schema.optionalKey<Schema.NullishOr<Schema.Int>>;
            readonly weekdayMask: Schema.optionalKey<Schema.NullishOr<Schema.Int>>;
            readonly effectiveFrom: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../db/src/index.js").CalendarDate, Schema.String>>>;
            readonly effectiveUntil: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../db/src/index.js").CalendarDate, Schema.String>>>;
            readonly recurrenceInterval: Schema.optionalKey<Schema.NullishOr<Schema.Int>>;
            readonly weekdayOrdinal: Schema.optionalKey<Schema.NullishOr<Schema.Literals<readonly [1, 2, 3, 4, 5, -1]>>>;
            readonly priority: Schema.Int;
        }>>>;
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
}, never, never>, Schema.$Record<Schema.String, Schema.Unknown>, never, never>>, never, never> | HttpApiEndpoint.HttpApiEndpoint<"create", "POST", "/api/v1/shows", never, never, Schema.toCodecJson<Schema.Struct<{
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
        readonly tagId: Schema.refine<Uuid<import("../../db/src/index.js").Tag>, Schema.String>;
    }>]>>>;
    readonly overrunMs: Schema.optionalKey<Schema.NullishOr<Schema.Int>>;
}>>, never, Schema.toCodecJson<Schema.Struct<{
    readonly createdAt: Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>;
    readonly updatedAt: Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>;
    readonly deletedAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>>>;
    readonly id: Schema.refine<Uuid<Show>, Schema.String>;
    readonly stationId: Schema.refine<Uuid<import("../../db/src/index.js").Station>, Schema.String>;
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
        readonly tagId: Schema.refine<Uuid<import("../../db/src/index.js").Tag>, Schema.String>;
    }>]>>>;
    readonly overrunMs: Schema.optionalKey<Schema.NullishOr<Schema.Int>>;
}>>, Schema.toCodecJson<Schema.decodeTo<Schema.Codec<import("./errors.js").Forbidden, {
    readonly _tag: "Forbidden";
}, never, never>, Schema.$Record<Schema.String, Schema.Unknown>, never, never> | Schema.decodeTo<Schema.Codec<import("./errors.js").NotFound, {
    readonly _tag: "NotFound";
}, never, never>, Schema.$Record<Schema.String, Schema.Unknown>, never, never> | Schema.decodeTo<Schema.Codec<import("./errors.js").StationReadOnly, {
    readonly _tag: "StationReadOnly";
    readonly reason: string;
}, never, never>, Schema.$Record<Schema.String, Schema.Unknown>, never, never> | Schema.decodeTo<Schema.Codec<import("./errors.js").Unauthorized, {
    readonly _tag: "Unauthorized";
}, never, never>, Schema.$Record<Schema.String, Schema.Unknown>, never, never>>, never, never> | HttpApiEndpoint.HttpApiEndpoint<"get", "GET", "/api/v1/shows/:showId", Schema.toCodecStringTree<Schema.Struct<{
    showId: Schema.refine<Uuid<Show>, Schema.String>;
}>>, never, never, never, Schema.toCodecJson<Schema.Struct<{
    readonly createdAt: Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>;
    readonly updatedAt: Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>;
    readonly deletedAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>>>;
    readonly id: Schema.refine<Uuid<Show>, Schema.String>;
    readonly stationId: Schema.refine<Uuid<import("../../db/src/index.js").Station>, Schema.String>;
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
        readonly tagId: Schema.refine<Uuid<import("../../db/src/index.js").Tag>, Schema.String>;
    }>]>>>;
    readonly overrunMs: Schema.optionalKey<Schema.NullishOr<Schema.Int>>;
    readonly hostName: Schema.optionalKey<Schema.NullishOr<Schema.String>>;
    readonly hostEmail: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Email, Schema.String>>>;
    readonly scheduledBlocks: Schema.Int;
    readonly tags: Schema.$Array<Schema.NonEmptyString>;
}>>, Schema.toCodecJson<Schema.decodeTo<Schema.Codec<import("./errors.js").Forbidden, {
    readonly _tag: "Forbidden";
}, never, never>, Schema.$Record<Schema.String, Schema.Unknown>, never, never> | Schema.decodeTo<Schema.Codec<import("./errors.js").NotFound, {
    readonly _tag: "NotFound";
}, never, never>, Schema.$Record<Schema.String, Schema.Unknown>, never, never> | Schema.decodeTo<Schema.Codec<import("./errors.js").Unauthorized, {
    readonly _tag: "Unauthorized";
}, never, never>, Schema.$Record<Schema.String, Schema.Unknown>, never, never>>, never, never> | HttpApiEndpoint.HttpApiEndpoint<"list", "GET", "/api/v1/shows", never, Schema.toCodecStringTree<Schema.Struct<{
    limit: Schema.optional<Schema.decodeTo<Schema.Number, Schema.String, never, never>>;
    cursor: Schema.optional<Schema.refine<import("../../types/src/index.js").PageCursor, Schema.String>>;
    q: Schema.optional<Schema.String>;
    sort: Schema.optional<Schema.refine<readonly import("./list-resource.js").SortKey<"createdAt" | "name" | "updatedAt">[], Schema.decodeTo<Schema.$Array<Schema.String>, Schema.Union<readonly [Schema.String, Schema.$Array<Schema.String>]>, never, never>>>;
    expand: Schema.optional<Schema.refine<readonly ("backupPlaylist" | "host")[], Schema.decodeTo<Schema.$Array<Schema.String>, Schema.Union<readonly [Schema.String, Schema.$Array<Schema.String>]>, never, never>>>;
    fields: Schema.optional<Schema.refine<readonly ("backupPlaylistId" | "createdAt" | "deletedAt" | "description" | "hostAlias" | "hostEmail" | "hostId" | "hostName" | "id" | "intro" | "name" | "overrunMs" | "recording" | "scheduledBlocks" | "stationId" | "tags" | "updatedAt")[], Schema.decodeTo<Schema.$Array<Schema.String>, Schema.Union<readonly [Schema.String, Schema.$Array<Schema.String>]>, never, never>>>;
    since: Schema.optional<Schema.compose<Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>, Schema.String>>;
    view: Schema.optional<Schema.Union<readonly [Schema.refine<Uuid<SavedView>, Schema.String>, Schema.refine<import("../../types/src/index.js").Slug<SavedView>, Schema.String>]>>;
    filter: Schema.optional<Schema.fromJsonString<Schema.Struct<{
        readonly hostId: Schema.optional<Schema.Union<readonly [Schema.String, Schema.Struct<{
            readonly eq: Schema.optional<Schema.String>;
            readonly ne: Schema.optional<Schema.String>;
            readonly gte: Schema.optional<Schema.String>;
            readonly lte: Schema.optional<Schema.String>;
            readonly in: Schema.optional<Schema.$Array<Schema.String>>;
        }>]>>;
    }>>>;
}>>, never, never, Schema.toCodecJson<Schema.Union<readonly [Schema.Struct<{
    readonly items: Schema.$Array<Schema.Struct<{
        readonly id: Schema.refine<Uuid<Show>, Schema.String>;
    } & import("./list-resource.js").OptionalFields<{
        readonly createdAt: Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>;
        readonly updatedAt: Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>;
        readonly deletedAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>>>;
        readonly stationId: Schema.refine<Uuid<import("../../db/src/index.js").Station>, Schema.String>;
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
            readonly tagId: Schema.refine<Uuid<import("../../db/src/index.js").Tag>, Schema.String>;
        }>]>>>;
        readonly overrunMs: Schema.optionalKey<Schema.NullishOr<Schema.Int>>;
        readonly hostName: Schema.optionalKey<Schema.NullishOr<Schema.String>>;
        readonly hostEmail: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Email, Schema.String>>>;
        readonly scheduledBlocks: Schema.Int;
        readonly tags: Schema.$Array<Schema.NonEmptyString>;
    }> & import("./list-resource.js").RelationFields<{
        readonly host: import("./list-resource.js").Relation<"hostId", Schema.Struct<{
            readonly id: Schema.refine<MemberId, Schema.String>;
            readonly name: Schema.String;
            readonly email: Schema.refine<import("../../types/src/index.js").Email, Schema.String>;
            readonly displayName: Schema.optionalKey<Schema.NullishOr<Schema.String>>;
        }>>;
        readonly backupPlaylist: import("./list-resource.js").Relation<"backupPlaylistId", Schema.Struct<{
            readonly createdAt: Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>;
            readonly updatedAt: Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>;
            readonly deletedAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>>>;
            readonly id: Schema.refine<Uuid<Playlist>, Schema.String>;
            readonly name: Schema.NonEmptyString;
            readonly description: Schema.optionalKey<Schema.NullishOr<Schema.String>>;
            readonly showId: Schema.optionalKey<Schema.NullishOr<Schema.refine<Uuid<Show>, Schema.String>>>;
            readonly ownerName: Schema.optionalKey<Schema.NullishOr<Schema.String>>;
            readonly entryCount: Schema.Int;
            readonly ruleCount: Schema.Int;
            readonly totalDurationMs: Schema.Int;
            readonly tags: Schema.$Array<Schema.NonEmptyString>;
        }>>;
    }>>>;
    readonly nextCursor: Schema.NullOr<Schema.refine<import("../../types/src/index.js").PageCursor, Schema.String>>;
    readonly fields: Schema.$Array<Schema.Literals<readonly ("backupPlaylistId" | "createdAt" | "deletedAt" | "description" | "hostAlias" | "hostEmail" | "hostId" | "hostName" | "id" | "intro" | "name" | "overrunMs" | "recording" | "scheduledBlocks" | "stationId" | "tags" | "updatedAt")[]>>;
}>, Schema.Struct<{
    readonly items: Schema.$Array<Schema.Struct<{
        readonly createdAt: Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>;
        readonly updatedAt: Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>;
        readonly deletedAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>>>;
        readonly id: Schema.refine<Uuid<Show>, Schema.String>;
        readonly stationId: Schema.refine<Uuid<import("../../db/src/index.js").Station>, Schema.String>;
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
            readonly tagId: Schema.refine<Uuid<import("../../db/src/index.js").Tag>, Schema.String>;
        }>]>>>;
        readonly overrunMs: Schema.optionalKey<Schema.NullishOr<Schema.Int>>;
        readonly hostName: Schema.optionalKey<Schema.NullishOr<Schema.String>>;
        readonly hostEmail: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Email, Schema.String>>>;
        readonly scheduledBlocks: Schema.Int;
        readonly tags: Schema.$Array<Schema.NonEmptyString>;
        readonly host: Schema.optionalKey<Schema.NullOr<Schema.Struct<{
            readonly id: Schema.refine<MemberId, Schema.String>;
            readonly name: Schema.String;
            readonly email: Schema.refine<import("../../types/src/index.js").Email, Schema.String>;
            readonly displayName: Schema.optionalKey<Schema.NullishOr<Schema.String>>;
        }>>>;
        readonly backupPlaylist: Schema.optionalKey<Schema.NullOr<Schema.Struct<{
            readonly createdAt: Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>;
            readonly updatedAt: Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>;
            readonly deletedAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>>>;
            readonly id: Schema.refine<Uuid<Playlist>, Schema.String>;
            readonly name: Schema.NonEmptyString;
            readonly description: Schema.optionalKey<Schema.NullishOr<Schema.String>>;
            readonly showId: Schema.optionalKey<Schema.NullishOr<Schema.refine<Uuid<Show>, Schema.String>>>;
            readonly ownerName: Schema.optionalKey<Schema.NullishOr<Schema.String>>;
            readonly entryCount: Schema.Int;
            readonly ruleCount: Schema.Int;
            readonly totalDurationMs: Schema.Int;
            readonly tags: Schema.$Array<Schema.NonEmptyString>;
        }>>>;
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
}, never, never>, Schema.$Record<Schema.String, Schema.Unknown>, never, never>>, never, never> | HttpApiEndpoint.HttpApiEndpoint<"remove", "DELETE", "/api/v1/shows/:showId", Schema.toCodecStringTree<Schema.Struct<{
    showId: Schema.refine<Uuid<Show>, Schema.String>;
}>>, never, never, never, Schema.toCodecJson<HttpApiSchema.NoContent>, Schema.toCodecJson<Schema.decodeTo<Schema.Codec<import("./errors.js").Forbidden, {
    readonly _tag: "Forbidden";
}, never, never>, Schema.$Record<Schema.String, Schema.Unknown>, never, never> | Schema.decodeTo<Schema.Codec<import("./errors.js").NotFound, {
    readonly _tag: "NotFound";
}, never, never>, Schema.$Record<Schema.String, Schema.Unknown>, never, never> | Schema.decodeTo<Schema.Codec<import("./errors.js").StationReadOnly, {
    readonly _tag: "StationReadOnly";
    readonly reason: string;
}, never, never>, Schema.$Record<Schema.String, Schema.Unknown>, never, never> | Schema.decodeTo<Schema.Codec<import("./errors.js").Unauthorized, {
    readonly _tag: "Unauthorized";
}, never, never>, Schema.$Record<Schema.String, Schema.Unknown>, never, never>>, never, never> | HttpApiEndpoint.HttpApiEndpoint<"setHost", "PUT", "/api/v1/shows/:showId/host", Schema.toCodecStringTree<Schema.Struct<{
    showId: Schema.refine<Uuid<Show>, Schema.String>;
}>>, never, Schema.toCodecJson<Schema.Struct<{
    readonly hostId: Schema.NullOr<Schema.refine<MemberId, Schema.String>>;
}>>, never, Schema.toCodecJson<Schema.Struct<{
    readonly createdAt: Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>;
    readonly updatedAt: Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>;
    readonly deletedAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>>>;
    readonly id: Schema.refine<Uuid<Show>, Schema.String>;
    readonly stationId: Schema.refine<Uuid<import("../../db/src/index.js").Station>, Schema.String>;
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
        readonly tagId: Schema.refine<Uuid<import("../../db/src/index.js").Tag>, Schema.String>;
    }>]>>>;
    readonly overrunMs: Schema.optionalKey<Schema.NullishOr<Schema.Int>>;
}>>, Schema.toCodecJson<Schema.decodeTo<Schema.Codec<import("./errors.js").Forbidden, {
    readonly _tag: "Forbidden";
}, never, never>, Schema.$Record<Schema.String, Schema.Unknown>, never, never> | Schema.decodeTo<Schema.Codec<import("./errors.js").NotFound, {
    readonly _tag: "NotFound";
}, never, never>, Schema.$Record<Schema.String, Schema.Unknown>, never, never> | Schema.decodeTo<Schema.Codec<import("./errors.js").StationReadOnly, {
    readonly _tag: "StationReadOnly";
    readonly reason: string;
}, never, never>, Schema.$Record<Schema.String, Schema.Unknown>, never, never> | Schema.decodeTo<Schema.Codec<import("./errors.js").Unauthorized, {
    readonly _tag: "Unauthorized";
}, never, never>, Schema.$Record<Schema.String, Schema.Unknown>, never, never>>, never, never> | HttpApiEndpoint.HttpApiEndpoint<"setTags", "PUT", "/api/v1/shows/:showId/tags", Schema.toCodecStringTree<Schema.Struct<{
    showId: Schema.refine<Uuid<Show>, Schema.String>;
}>>, never, Schema.toCodecJson<Schema.Struct<{
    readonly tags: Schema.$Array<Schema.NonEmptyString>;
}>>, never, Schema.toCodecJson<Schema.Struct<{
    readonly createdAt: Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>;
    readonly updatedAt: Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>;
    readonly deletedAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>>>;
    readonly id: Schema.refine<Uuid<Show>, Schema.String>;
    readonly stationId: Schema.refine<Uuid<import("../../db/src/index.js").Station>, Schema.String>;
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
        readonly tagId: Schema.refine<Uuid<import("../../db/src/index.js").Tag>, Schema.String>;
    }>]>>>;
    readonly overrunMs: Schema.optionalKey<Schema.NullishOr<Schema.Int>>;
    readonly hostName: Schema.optionalKey<Schema.NullishOr<Schema.String>>;
    readonly hostEmail: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Email, Schema.String>>>;
    readonly scheduledBlocks: Schema.Int;
    readonly tags: Schema.$Array<Schema.NonEmptyString>;
}>>, Schema.toCodecJson<Schema.decodeTo<Schema.Codec<import("./errors.js").Forbidden, {
    readonly _tag: "Forbidden";
}, never, never>, Schema.$Record<Schema.String, Schema.Unknown>, never, never> | Schema.decodeTo<Schema.Codec<import("./errors.js").NotFound, {
    readonly _tag: "NotFound";
}, never, never>, Schema.$Record<Schema.String, Schema.Unknown>, never, never> | Schema.decodeTo<Schema.Codec<import("./errors.js").StationReadOnly, {
    readonly _tag: "StationReadOnly";
    readonly reason: string;
}, never, never>, Schema.$Record<Schema.String, Schema.Unknown>, never, never> | Schema.decodeTo<Schema.Codec<import("./errors.js").Unauthorized, {
    readonly _tag: "Unauthorized";
}, never, never>, Schema.$Record<Schema.String, Schema.Unknown>, never, never>>, never, never> | HttpApiEndpoint.HttpApiEndpoint<"update", "PATCH", "/api/v1/shows/:showId", Schema.toCodecStringTree<Schema.Struct<{
    showId: Schema.refine<Uuid<Show>, Schema.String>;
}>>, never, Schema.toCodecJson<Schema.Struct<{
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
        readonly tagId: Schema.refine<Uuid<import("../../db/src/index.js").Tag>, Schema.String>;
    }>]>>>>;
    readonly overrunMs: Schema.optionalKey<Schema.optionalKey<Schema.NullishOr<Schema.Int>>>;
}>>, Schema.toCodecStringTree<Schema.Struct<{
    'if-match': Schema.optional<Schema.String>;
}>>, Schema.toCodecJson<HttpApiSchema.encodeToWithHeaders<Schema.Codec<{
    readonly createdAt: import("../../types/src/index.js").Timestamp;
    readonly updatedAt: import("../../types/src/index.js").Timestamp;
    readonly deletedAt?: import("../../types/src/index.js").Timestamp | null | undefined;
    readonly id: Uuid<Show>;
    readonly stationId: Uuid<import("../../db/src/index.js").Station>;
    readonly hostId?: MemberId | null | undefined;
    readonly name: string;
    readonly description?: string | null | undefined;
    readonly hostAlias?: string | null | undefined;
    readonly backupPlaylistId?: Uuid<Playlist> | null | undefined;
    readonly recording?: boolean | null | undefined;
    readonly intro?: {
        readonly kind: "none";
    } | {
        readonly kind: "track";
        readonly trackId: Uuid<Track>;
    } | {
        readonly kind: "tag";
        readonly tagId: Uuid<import("../../db/src/index.js").Tag>;
    } | null | undefined;
    readonly overrunMs?: number | null | undefined;
}, {
    readonly createdAt: string;
    readonly updatedAt: string;
    readonly deletedAt?: string | null | undefined;
    readonly id: string;
    readonly stationId: string;
    readonly hostId?: string | null | undefined;
    readonly name: string;
    readonly description?: string | null | undefined;
    readonly hostAlias?: string | null | undefined;
    readonly backupPlaylistId?: string | null | undefined;
    readonly recording?: boolean | null | undefined;
    readonly intro?: {
        readonly kind: "none";
    } | {
        readonly kind: "track";
        readonly trackId: string;
    } | {
        readonly kind: "tag";
        readonly tagId: string;
    } | null | undefined;
    readonly overrunMs?: number | null | undefined;
}, never, never>, Schema.Codec<{
    readonly createdAt: import("../../types/src/index.js").Timestamp;
    readonly updatedAt: import("../../types/src/index.js").Timestamp;
    readonly deletedAt?: import("../../types/src/index.js").Timestamp | null | undefined;
    readonly id: Uuid<Show>;
    readonly stationId: Uuid<import("../../db/src/index.js").Station>;
    readonly hostId?: MemberId | null | undefined;
    readonly name: string;
    readonly description?: string | null | undefined;
    readonly hostAlias?: string | null | undefined;
    readonly backupPlaylistId?: Uuid<Playlist> | null | undefined;
    readonly recording?: boolean | null | undefined;
    readonly intro?: {
        readonly kind: "none";
    } | {
        readonly kind: "track";
        readonly trackId: Uuid<Track>;
    } | {
        readonly kind: "tag";
        readonly tagId: Uuid<import("../../db/src/index.js").Tag>;
    } | null | undefined;
    readonly overrunMs?: number | null | undefined;
}, {
    readonly createdAt: string;
    readonly updatedAt: string;
    readonly deletedAt?: string | null | undefined;
    readonly id: string;
    readonly stationId: string;
    readonly hostId?: string | null | undefined;
    readonly name: string;
    readonly description?: string | null | undefined;
    readonly hostAlias?: string | null | undefined;
    readonly backupPlaylistId?: string | null | undefined;
    readonly recording?: boolean | null | undefined;
    readonly intro?: {
        readonly kind: "none";
    } | {
        readonly kind: "track";
        readonly trackId: string;
    } | {
        readonly kind: "tag";
        readonly tagId: string;
    } | null | undefined;
    readonly overrunMs?: number | null | undefined;
}, never, never>, {
    etag: Schema.optional<Schema.String>;
}>>, Schema.toCodecJson<Schema.decodeTo<Schema.Codec<import("./errors.js").Forbidden, {
    readonly _tag: "Forbidden";
}, never, never>, Schema.$Record<Schema.String, Schema.Unknown>, never, never> | Schema.decodeTo<Schema.Codec<import("./errors.js").NotFound, {
    readonly _tag: "NotFound";
}, never, never>, Schema.$Record<Schema.String, Schema.Unknown>, never, never> | Schema.decodeTo<Schema.Codec<import("./errors.js").PreconditionFailed, {
    readonly _tag: "PreconditionFailed";
    readonly current: string;
}, never, never>, Schema.$Record<Schema.String, Schema.Unknown>, never, never> | Schema.decodeTo<Schema.Codec<import("./errors.js").StationReadOnly, {
    readonly _tag: "StationReadOnly";
    readonly reason: string;
}, never, never>, Schema.$Record<Schema.String, Schema.Unknown>, never, never> | Schema.decodeTo<Schema.Codec<import("./errors.js").Unauthorized, {
    readonly _tag: "Unauthorized";
}, never, never>, Schema.$Record<Schema.String, Schema.Unknown>, never, never>>, never, never>, false> | HttpApiGroup.HttpApiGroup<"sourceKey", HttpApiEndpoint.HttpApiEndpoint<"mint", "POST", "/api/v1/source-key", never, never, never, never, Schema.toCodecJson<Schema.Struct<{
    readonly password: Schema.refine<import("../../types/src/index.js").Secret<"sourceKey">, Schema.NonEmptyString>;
}>>, Schema.toCodecJson<Schema.decodeTo<Schema.Codec<import("./errors.js").Conflict, {
    readonly _tag: "Conflict";
    readonly reason: "audienceImportChanged" | "audiencePlatformOverlaps" | "builtInRoleImmutable" | "historyImportNotApplied" | "historyImportNotInReview" | "historyImportRunning" | "historyImportUnanswered" | "importFileMalformed" | "importRunOpen" | "lastOwner" | "noAudioToSegment" | "oauthClientRegistrationRefused" | "playNotMatched" | "retentionItemPurged" | "roleInUse" | "roleNameTaken" | "royaltyImportRunning" | "royaltyPeriodAlreadyFiled" | "royaltySurveyRunning" | "royaltyTransitionRefused" | "secretAlreadyIssued" | "sourceKeyExists" | "tokenAlreadyRotated" | "tokenExpired" | "trackNotMatched" | "viewSlugTaken";
}, never, never>, Schema.$Record<Schema.String, Schema.Unknown>, never, never> | Schema.decodeTo<Schema.Codec<import("./errors.js").Forbidden, {
    readonly _tag: "Forbidden";
}, never, never>, Schema.$Record<Schema.String, Schema.Unknown>, never, never> | Schema.decodeTo<Schema.Codec<import("./errors.js").NotFound, {
    readonly _tag: "NotFound";
}, never, never>, Schema.$Record<Schema.String, Schema.Unknown>, never, never> | Schema.decodeTo<Schema.Codec<import("./errors.js").StationReadOnly, {
    readonly _tag: "StationReadOnly";
    readonly reason: string;
}, never, never>, Schema.$Record<Schema.String, Schema.Unknown>, never, never> | Schema.decodeTo<Schema.Codec<import("./errors.js").Unauthorized, {
    readonly _tag: "Unauthorized";
}, never, never>, Schema.$Record<Schema.String, Schema.Unknown>, never, never>>, never, never> | HttpApiEndpoint.HttpApiEndpoint<"mintBrowser", "POST", "/api/v1/source-key/browser", never, never, never, never, Schema.toCodecJson<Schema.Struct<{
    readonly password: Schema.refine<import("../../types/src/index.js").Secret<"sourceKey">, Schema.NonEmptyString>;
}>>, Schema.toCodecJson<Schema.decodeTo<Schema.Codec<import("./errors.js").Forbidden, {
    readonly _tag: "Forbidden";
}, never, never>, Schema.$Record<Schema.String, Schema.Unknown>, never, never> | Schema.decodeTo<Schema.Codec<import("./errors.js").NotFound, {
    readonly _tag: "NotFound";
}, never, never>, Schema.$Record<Schema.String, Schema.Unknown>, never, never> | Schema.decodeTo<Schema.Codec<import("./errors.js").StationReadOnly, {
    readonly _tag: "StationReadOnly";
    readonly reason: string;
}, never, never>, Schema.$Record<Schema.String, Schema.Unknown>, never, never> | Schema.decodeTo<Schema.Codec<import("./errors.js").Unauthorized, {
    readonly _tag: "Unauthorized";
}, never, never>, Schema.$Record<Schema.String, Schema.Unknown>, never, never>>, never, never> | HttpApiEndpoint.HttpApiEndpoint<"regenerate", "POST", "/api/v1/source-key/:memberId/regenerate", Schema.toCodecStringTree<Schema.Struct<{
    memberId: Schema.refine<MemberId, Schema.String>;
}>>, never, never, never, Schema.toCodecJson<Schema.Struct<{
    readonly password: Schema.refine<import("../../types/src/index.js").Secret<"sourceKey">, Schema.NonEmptyString>;
}>>, Schema.toCodecJson<Schema.decodeTo<Schema.Codec<import("./errors.js").Forbidden, {
    readonly _tag: "Forbidden";
}, never, never>, Schema.$Record<Schema.String, Schema.Unknown>, never, never> | Schema.decodeTo<Schema.Codec<import("./errors.js").NotFound, {
    readonly _tag: "NotFound";
}, never, never>, Schema.$Record<Schema.String, Schema.Unknown>, never, never> | Schema.decodeTo<Schema.Codec<import("./errors.js").StationReadOnly, {
    readonly _tag: "StationReadOnly";
    readonly reason: string;
}, never, never>, Schema.$Record<Schema.String, Schema.Unknown>, never, never> | Schema.decodeTo<Schema.Codec<import("./errors.js").Unauthorized, {
    readonly _tag: "Unauthorized";
}, never, never>, Schema.$Record<Schema.String, Schema.Unknown>, never, never>>, never, never> | HttpApiEndpoint.HttpApiEndpoint<"revoke", "DELETE", "/api/v1/source-keys/:memberId", Schema.toCodecStringTree<Schema.Struct<{
    memberId: Schema.refine<MemberId, Schema.String>;
}>>, never, never, never, Schema.toCodecJson<HttpApiSchema.NoContent>, Schema.toCodecJson<Schema.decodeTo<Schema.Codec<import("./errors.js").Forbidden, {
    readonly _tag: "Forbidden";
}, never, never>, Schema.$Record<Schema.String, Schema.Unknown>, never, never> | Schema.decodeTo<Schema.Codec<import("./errors.js").NotFound, {
    readonly _tag: "NotFound";
}, never, never>, Schema.$Record<Schema.String, Schema.Unknown>, never, never> | Schema.decodeTo<Schema.Codec<import("./errors.js").StationReadOnly, {
    readonly _tag: "StationReadOnly";
    readonly reason: string;
}, never, never>, Schema.$Record<Schema.String, Schema.Unknown>, never, never> | Schema.decodeTo<Schema.Codec<import("./errors.js").Unauthorized, {
    readonly _tag: "Unauthorized";
}, never, never>, Schema.$Record<Schema.String, Schema.Unknown>, never, never>>, never, never> | HttpApiEndpoint.HttpApiEndpoint<"status", "GET", "/api/v1/source-key", never, never, never, never, Schema.toCodecJson<Schema.Struct<{
    readonly present: Schema.Boolean;
    readonly createdAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>>>;
    readonly updatedAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>>>;
}>>, Schema.toCodecJson<Schema.decodeTo<Schema.Codec<import("./errors.js").NotFound, {
    readonly _tag: "NotFound";
}, never, never>, Schema.$Record<Schema.String, Schema.Unknown>, never, never> | Schema.decodeTo<Schema.Codec<import("./errors.js").Unauthorized, {
    readonly _tag: "Unauthorized";
}, never, never>, Schema.$Record<Schema.String, Schema.Unknown>, never, never>>, never, never>, false> | HttpApiGroup.HttpApiGroup<"station", HttpApiEndpoint.HttpApiEndpoint<"dashboard", "GET", "/api/v1/station/dashboard", never, never, never, never, Schema.toCodecJson<Schema.Struct<{
    readonly station: Schema.Struct<{
        readonly createdAt: Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>;
        readonly updatedAt: Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>;
        readonly deletedAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>>>;
        readonly id: Schema.refine<Uuid<import("../../db/src/index.js").Station>, Schema.String>;
        readonly slug: Schema.refine<import("../../types/src/index.js").Slug<import("../../db/src/index.js").Station>, Schema.String>;
        readonly name: Schema.NonEmptyString;
        readonly description: Schema.optionalKey<Schema.NullishOr<Schema.String>>;
        readonly source: Schema.Literals<readonly ["live", "clock"]>;
        readonly epoch: Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>;
        readonly timezone: Schema.refine<import("../../db/src/index.js").TimeZone, Schema.String>;
        readonly livePolicy: Schema.Literals<readonly ["anytime", "scheduled"]>;
        readonly overrunMs: Schema.Int;
        readonly recordingPolicy: Schema.Literals<readonly ["off", "live", "everything"]>;
        readonly recordingTagRules: Schema.$Array<Schema.Union<readonly [Schema.Struct<{
            readonly kind: Schema.Literal<"fixed">;
            readonly name: Schema.NonEmptyString;
        }>, Schema.Struct<{
            readonly kind: Schema.Literal<"show">;
        }>, Schema.Struct<{
            readonly kind: Schema.Literal<"host">;
        }>]>>;
        readonly intro: Schema.Union<readonly [Schema.Struct<{
            readonly kind: Schema.Literal<"none">;
        }>, Schema.Struct<{
            readonly kind: Schema.Literal<"track">;
            readonly trackId: Schema.refine<Uuid<Track>, Schema.String>;
        }>, Schema.Struct<{
            readonly kind: Schema.Literal<"tag">;
            readonly tagId: Schema.refine<Uuid<import("../../db/src/index.js").Tag>, Schema.String>;
        }>]>;
        readonly introHoldsLive: Schema.Boolean;
        readonly guestSignInEnabled: Schema.Boolean;
        readonly listenerCountPublic: Schema.Boolean;
        readonly listedInDirectory: Schema.Boolean;
        readonly streamAllowedCountries: Schema.$Array<Schema.refine<import("../../db/src/index.js").CountryCode, Schema.String>>;
        readonly streamDeniedCountries: Schema.$Array<Schema.refine<import("../../db/src/index.js").CountryCode, Schema.String>>;
        readonly streamDeniedIps: Schema.$Array<Schema.refine<import("../../db/src/index.js").IpOrCidr, Schema.String>>;
        readonly themeAccent: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").HexColor, Schema.String>>>;
        readonly themeAssets: Schema.optionalKey<Schema.NullishOr<Schema.Struct<{
            readonly logo: Schema.optionalKey<Schema.Struct<{
                readonly key: Schema.refine<import("../../db/src/index.js").BrandObjectKey, Schema.String>;
                readonly contentType: Schema.Literals<readonly ["image/png", "image/jpeg", "image/webp", "image/x-icon", "image/svg+xml"]>;
                readonly bytes: Schema.Int;
                readonly hash: Schema.refine<import("../../db/src/index.js").BrandHash, Schema.String>;
            }>>;
            readonly favicon: Schema.optionalKey<Schema.Struct<{
                readonly key: Schema.refine<import("../../db/src/index.js").BrandObjectKey, Schema.String>;
                readonly contentType: Schema.Literals<readonly ["image/png", "image/jpeg", "image/webp", "image/x-icon", "image/svg+xml"]>;
                readonly bytes: Schema.Int;
                readonly hash: Schema.refine<import("../../db/src/index.js").BrandHash, Schema.String>;
            }>>;
            readonly share: Schema.optionalKey<Schema.Struct<{
                readonly key: Schema.refine<import("../../db/src/index.js").BrandObjectKey, Schema.String>;
                readonly contentType: Schema.Literals<readonly ["image/png", "image/jpeg", "image/webp", "image/x-icon", "image/svg+xml"]>;
                readonly bytes: Schema.Int;
                readonly hash: Schema.refine<import("../../db/src/index.js").BrandHash, Schema.String>;
            }>>;
        }>>>;
    }>;
    readonly air: Schema.Struct<{
        readonly onAir: Schema.Boolean;
        readonly showId: Schema.optionalKey<Schema.NullishOr<Schema.refine<Uuid<Show>, Schema.String>>>;
        readonly source: Schema.Literals<readonly ["live", "clock"]>;
        readonly lastSegmentAt: Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>>;
        readonly connectedPlayers: Schema.NullOr<Schema.Int>;
        readonly held: Schema.Boolean;
        readonly heldSince: Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>>;
        readonly listeners: Schema.NullOr<Schema.Struct<{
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
            readonly at: Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>;
        }>>;
    }>;
    readonly nowPlaying: Schema.Struct<{
        readonly title: Schema.NullishOr<Schema.String>;
        readonly artist: Schema.NullishOr<Schema.String>;
        readonly elapsedMs: Schema.NullishOr<Schema.Int>;
        readonly remainingMs: Schema.NullishOr<Schema.Int>;
        readonly next: Schema.NullishOr<Schema.Struct<{
            readonly title: Schema.String;
            readonly artist: Schema.NullishOr<Schema.String>;
        }>>;
        readonly serverNow: Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>;
    }>;
    readonly storage: Schema.Struct<{
        readonly trackBytes: Schema.Int;
        readonly tapeBytes: Schema.Int;
        readonly totalBytes: Schema.Int;
    }>;
}>>, Schema.toCodecJson<Schema.decodeTo<Schema.Codec<import("./errors.js").Forbidden, {
    readonly _tag: "Forbidden";
}, never, never>, Schema.$Record<Schema.String, Schema.Unknown>, never, never> | Schema.decodeTo<Schema.Codec<import("./errors.js").NotFound, {
    readonly _tag: "NotFound";
}, never, never>, Schema.$Record<Schema.String, Schema.Unknown>, never, never> | Schema.decodeTo<Schema.Codec<import("./errors.js").Unauthorized, {
    readonly _tag: "Unauthorized";
}, never, never>, Schema.$Record<Schema.String, Schema.Unknown>, never, never>>, never, never> | HttpApiEndpoint.HttpApiEndpoint<"get", "GET", "/api/v1/station", never, never, never, never, Schema.toCodecJson<HttpApiSchema.encodeToWithHeaders<Schema.Codec<{
    readonly createdAt: import("../../types/src/index.js").Timestamp;
    readonly updatedAt: import("../../types/src/index.js").Timestamp;
    readonly deletedAt?: import("../../types/src/index.js").Timestamp | null | undefined;
    readonly id: Uuid<import("../../db/src/index.js").Station>;
    readonly slug: import("../../types/src/index.js").Slug<import("../../db/src/index.js").Station>;
    readonly name: string;
    readonly description?: string | null | undefined;
    readonly source: "clock" | "live";
    readonly epoch: import("../../types/src/index.js").Timestamp;
    readonly timezone: import("../../db/src/index.js").TimeZone;
    readonly livePolicy: "anytime" | "scheduled";
    readonly overrunMs: number;
    readonly recordingPolicy: "everything" | "live" | "off";
    readonly recordingTagRules: readonly ({
        readonly kind: "fixed";
        readonly name: string;
    } | {
        readonly kind: "show";
    } | {
        readonly kind: "host";
    })[];
    readonly intro: {
        readonly kind: "none";
    } | {
        readonly kind: "track";
        readonly trackId: Uuid<Track>;
    } | {
        readonly kind: "tag";
        readonly tagId: Uuid<import("../../db/src/index.js").Tag>;
    };
    readonly introHoldsLive: boolean;
    readonly guestSignInEnabled: boolean;
    readonly listenerCountPublic: boolean;
    readonly listedInDirectory: boolean;
    readonly streamAllowedCountries: readonly import("../../db/src/index.js").CountryCode[];
    readonly streamDeniedCountries: readonly import("../../db/src/index.js").CountryCode[];
    readonly streamDeniedIps: readonly import("../../db/src/index.js").IpOrCidr[];
    readonly themeAccent?: import("../../types/src/index.js").HexColor | null | undefined;
    readonly themeAssets?: {
        readonly logo?: {
            readonly key: import("../../db/src/index.js").BrandObjectKey;
            readonly contentType: "image/jpeg" | "image/png" | "image/svg+xml" | "image/webp" | "image/x-icon";
            readonly bytes: number;
            readonly hash: import("../../db/src/index.js").BrandHash;
        };
        readonly favicon?: {
            readonly key: import("../../db/src/index.js").BrandObjectKey;
            readonly contentType: "image/jpeg" | "image/png" | "image/svg+xml" | "image/webp" | "image/x-icon";
            readonly bytes: number;
            readonly hash: import("../../db/src/index.js").BrandHash;
        };
        readonly share?: {
            readonly key: import("../../db/src/index.js").BrandObjectKey;
            readonly contentType: "image/jpeg" | "image/png" | "image/svg+xml" | "image/webp" | "image/x-icon";
            readonly bytes: number;
            readonly hash: import("../../db/src/index.js").BrandHash;
        };
    } | null | undefined;
    readonly guestSignInAvailable: boolean;
    readonly icecast: {
        readonly host: import("../../types/src/index.js").Hostname;
        readonly port: number;
    } | null;
}, {
    readonly createdAt: string;
    readonly updatedAt: string;
    readonly deletedAt?: string | null | undefined;
    readonly id: string;
    readonly slug: string;
    readonly name: string;
    readonly description?: string | null | undefined;
    readonly source: "clock" | "live";
    readonly epoch: string;
    readonly timezone: string;
    readonly livePolicy: "anytime" | "scheduled";
    readonly overrunMs: number;
    readonly recordingPolicy: "everything" | "live" | "off";
    readonly recordingTagRules: readonly ({
        readonly kind: "fixed";
        readonly name: string;
    } | {
        readonly kind: "show";
    } | {
        readonly kind: "host";
    })[];
    readonly intro: {
        readonly kind: "none";
    } | {
        readonly kind: "track";
        readonly trackId: string;
    } | {
        readonly kind: "tag";
        readonly tagId: string;
    };
    readonly introHoldsLive: boolean;
    readonly guestSignInEnabled: boolean;
    readonly listenerCountPublic: boolean;
    readonly listedInDirectory: boolean;
    readonly streamAllowedCountries: readonly string[];
    readonly streamDeniedCountries: readonly string[];
    readonly streamDeniedIps: readonly string[];
    readonly themeAccent?: string | null | undefined;
    readonly themeAssets?: {
        readonly logo?: {
            readonly key: string;
            readonly contentType: "image/jpeg" | "image/png" | "image/svg+xml" | "image/webp" | "image/x-icon";
            readonly bytes: number;
            readonly hash: string;
        };
        readonly favicon?: {
            readonly key: string;
            readonly contentType: "image/jpeg" | "image/png" | "image/svg+xml" | "image/webp" | "image/x-icon";
            readonly bytes: number;
            readonly hash: string;
        };
        readonly share?: {
            readonly key: string;
            readonly contentType: "image/jpeg" | "image/png" | "image/svg+xml" | "image/webp" | "image/x-icon";
            readonly bytes: number;
            readonly hash: string;
        };
    } | null | undefined;
    readonly guestSignInAvailable: boolean;
    readonly icecast: {
        readonly host: string;
        readonly port: number;
    } | null;
}, never, never>, Schema.Codec<{
    readonly createdAt: import("../../types/src/index.js").Timestamp;
    readonly updatedAt: import("../../types/src/index.js").Timestamp;
    readonly deletedAt?: import("../../types/src/index.js").Timestamp | null | undefined;
    readonly id: Uuid<import("../../db/src/index.js").Station>;
    readonly slug: import("../../types/src/index.js").Slug<import("../../db/src/index.js").Station>;
    readonly name: string;
    readonly description?: string | null | undefined;
    readonly source: "clock" | "live";
    readonly epoch: import("../../types/src/index.js").Timestamp;
    readonly timezone: import("../../db/src/index.js").TimeZone;
    readonly livePolicy: "anytime" | "scheduled";
    readonly overrunMs: number;
    readonly recordingPolicy: "everything" | "live" | "off";
    readonly recordingTagRules: readonly ({
        readonly kind: "fixed";
        readonly name: string;
    } | {
        readonly kind: "show";
    } | {
        readonly kind: "host";
    })[];
    readonly intro: {
        readonly kind: "none";
    } | {
        readonly kind: "track";
        readonly trackId: Uuid<Track>;
    } | {
        readonly kind: "tag";
        readonly tagId: Uuid<import("../../db/src/index.js").Tag>;
    };
    readonly introHoldsLive: boolean;
    readonly guestSignInEnabled: boolean;
    readonly listenerCountPublic: boolean;
    readonly listedInDirectory: boolean;
    readonly streamAllowedCountries: readonly import("../../db/src/index.js").CountryCode[];
    readonly streamDeniedCountries: readonly import("../../db/src/index.js").CountryCode[];
    readonly streamDeniedIps: readonly import("../../db/src/index.js").IpOrCidr[];
    readonly themeAccent?: import("../../types/src/index.js").HexColor | null | undefined;
    readonly themeAssets?: {
        readonly logo?: {
            readonly key: import("../../db/src/index.js").BrandObjectKey;
            readonly contentType: "image/jpeg" | "image/png" | "image/svg+xml" | "image/webp" | "image/x-icon";
            readonly bytes: number;
            readonly hash: import("../../db/src/index.js").BrandHash;
        };
        readonly favicon?: {
            readonly key: import("../../db/src/index.js").BrandObjectKey;
            readonly contentType: "image/jpeg" | "image/png" | "image/svg+xml" | "image/webp" | "image/x-icon";
            readonly bytes: number;
            readonly hash: import("../../db/src/index.js").BrandHash;
        };
        readonly share?: {
            readonly key: import("../../db/src/index.js").BrandObjectKey;
            readonly contentType: "image/jpeg" | "image/png" | "image/svg+xml" | "image/webp" | "image/x-icon";
            readonly bytes: number;
            readonly hash: import("../../db/src/index.js").BrandHash;
        };
    } | null | undefined;
    readonly guestSignInAvailable: boolean;
    readonly icecast: {
        readonly host: import("../../types/src/index.js").Hostname;
        readonly port: number;
    } | null;
}, {
    readonly createdAt: string;
    readonly updatedAt: string;
    readonly deletedAt?: string | null | undefined;
    readonly id: string;
    readonly slug: string;
    readonly name: string;
    readonly description?: string | null | undefined;
    readonly source: "clock" | "live";
    readonly epoch: string;
    readonly timezone: string;
    readonly livePolicy: "anytime" | "scheduled";
    readonly overrunMs: number;
    readonly recordingPolicy: "everything" | "live" | "off";
    readonly recordingTagRules: readonly ({
        readonly kind: "fixed";
        readonly name: string;
    } | {
        readonly kind: "show";
    } | {
        readonly kind: "host";
    })[];
    readonly intro: {
        readonly kind: "none";
    } | {
        readonly kind: "track";
        readonly trackId: string;
    } | {
        readonly kind: "tag";
        readonly tagId: string;
    };
    readonly introHoldsLive: boolean;
    readonly guestSignInEnabled: boolean;
    readonly listenerCountPublic: boolean;
    readonly listedInDirectory: boolean;
    readonly streamAllowedCountries: readonly string[];
    readonly streamDeniedCountries: readonly string[];
    readonly streamDeniedIps: readonly string[];
    readonly themeAccent?: string | null | undefined;
    readonly themeAssets?: {
        readonly logo?: {
            readonly key: string;
            readonly contentType: "image/jpeg" | "image/png" | "image/svg+xml" | "image/webp" | "image/x-icon";
            readonly bytes: number;
            readonly hash: string;
        };
        readonly favicon?: {
            readonly key: string;
            readonly contentType: "image/jpeg" | "image/png" | "image/svg+xml" | "image/webp" | "image/x-icon";
            readonly bytes: number;
            readonly hash: string;
        };
        readonly share?: {
            readonly key: string;
            readonly contentType: "image/jpeg" | "image/png" | "image/svg+xml" | "image/webp" | "image/x-icon";
            readonly bytes: number;
            readonly hash: string;
        };
    } | null | undefined;
    readonly guestSignInAvailable: boolean;
    readonly icecast: {
        readonly host: string;
        readonly port: number;
    } | null;
}, never, never>, {
    etag: Schema.optional<Schema.String>;
}>>, Schema.toCodecJson<Schema.decodeTo<Schema.Codec<import("./errors.js").Forbidden, {
    readonly _tag: "Forbidden";
}, never, never>, Schema.$Record<Schema.String, Schema.Unknown>, never, never> | Schema.decodeTo<Schema.Codec<import("./errors.js").NotFound, {
    readonly _tag: "NotFound";
}, never, never>, Schema.$Record<Schema.String, Schema.Unknown>, never, never> | Schema.decodeTo<Schema.Codec<import("./errors.js").Unauthorized, {
    readonly _tag: "Unauthorized";
}, never, never>, Schema.$Record<Schema.String, Schema.Unknown>, never, never>>, never, never> | HttpApiEndpoint.HttpApiEndpoint<"update", "PATCH", "/api/v1/station", never, never, Schema.toCodecJson<Schema.Struct<{
    readonly name: Schema.optionalKey<Schema.NonEmptyString>;
    readonly description: Schema.optionalKey<Schema.optionalKey<Schema.NullishOr<Schema.String>>>;
    readonly source: Schema.optionalKey<Schema.Literals<readonly ["live", "clock"]>>;
    readonly epoch: Schema.optionalKey<Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>>;
    readonly themeAccent: Schema.optionalKey<Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").HexColor, Schema.String>>>>;
    readonly timezone: Schema.optionalKey<Schema.optionalKey<Schema.refine<import("../../db/src/index.js").TimeZone, Schema.String>>>;
    readonly livePolicy: Schema.optionalKey<Schema.optionalKey<Schema.Literals<readonly ["anytime", "scheduled"]>>>;
    readonly overrunMs: Schema.optionalKey<Schema.optionalKey<Schema.Int>>;
    readonly recordingPolicy: Schema.optionalKey<Schema.optionalKey<Schema.Literals<readonly ["off", "live", "everything"]>>>;
    readonly recordingTagRules: Schema.optionalKey<Schema.optionalKey<Schema.$Array<Schema.Union<readonly [Schema.Struct<{
        readonly kind: Schema.Literal<"fixed">;
        readonly name: Schema.NonEmptyString;
    }>, Schema.Struct<{
        readonly kind: Schema.Literal<"show">;
    }>, Schema.Struct<{
        readonly kind: Schema.Literal<"host">;
    }>]>>>>;
    readonly intro: Schema.optionalKey<Schema.optionalKey<Schema.Union<readonly [Schema.Struct<{
        readonly kind: Schema.Literal<"none">;
    }>, Schema.Struct<{
        readonly kind: Schema.Literal<"track">;
        readonly trackId: Schema.refine<Uuid<Track>, Schema.String>;
    }>, Schema.Struct<{
        readonly kind: Schema.Literal<"tag">;
        readonly tagId: Schema.refine<Uuid<import("../../db/src/index.js").Tag>, Schema.String>;
    }>]>>>;
    readonly introHoldsLive: Schema.optionalKey<Schema.optionalKey<Schema.Boolean>>;
    readonly guestSignInEnabled: Schema.optionalKey<Schema.optionalKey<Schema.Boolean>>;
    readonly listenerCountPublic: Schema.optionalKey<Schema.optionalKey<Schema.Boolean>>;
    readonly listedInDirectory: Schema.optionalKey<Schema.optionalKey<Schema.Boolean>>;
    readonly streamAllowedCountries: Schema.optionalKey<Schema.optionalKey<Schema.$Array<Schema.refine<import("../../db/src/index.js").CountryCode, Schema.String>>>>;
    readonly streamDeniedCountries: Schema.optionalKey<Schema.optionalKey<Schema.$Array<Schema.refine<import("../../db/src/index.js").CountryCode, Schema.String>>>>;
    readonly streamDeniedIps: Schema.optionalKey<Schema.optionalKey<Schema.$Array<Schema.refine<import("../../db/src/index.js").IpOrCidr, Schema.String>>>>;
    readonly id: Schema.refine<Uuid<import("../../db/src/index.js").Station>, Schema.String>;
}>>, Schema.toCodecStringTree<Schema.Struct<{
    'if-match': Schema.optional<Schema.String>;
}>>, Schema.toCodecJson<HttpApiSchema.encodeToWithHeaders<Schema.Codec<{
    readonly createdAt: import("../../types/src/index.js").Timestamp;
    readonly updatedAt: import("../../types/src/index.js").Timestamp;
    readonly deletedAt?: import("../../types/src/index.js").Timestamp | null | undefined;
    readonly id: Uuid<import("../../db/src/index.js").Station>;
    readonly slug: import("../../types/src/index.js").Slug<import("../../db/src/index.js").Station>;
    readonly name: string;
    readonly description?: string | null | undefined;
    readonly source: "clock" | "live";
    readonly epoch: import("../../types/src/index.js").Timestamp;
    readonly timezone: import("../../db/src/index.js").TimeZone;
    readonly livePolicy: "anytime" | "scheduled";
    readonly overrunMs: number;
    readonly recordingPolicy: "everything" | "live" | "off";
    readonly recordingTagRules: readonly ({
        readonly kind: "fixed";
        readonly name: string;
    } | {
        readonly kind: "show";
    } | {
        readonly kind: "host";
    })[];
    readonly intro: {
        readonly kind: "none";
    } | {
        readonly kind: "track";
        readonly trackId: Uuid<Track>;
    } | {
        readonly kind: "tag";
        readonly tagId: Uuid<import("../../db/src/index.js").Tag>;
    };
    readonly introHoldsLive: boolean;
    readonly guestSignInEnabled: boolean;
    readonly listenerCountPublic: boolean;
    readonly listedInDirectory: boolean;
    readonly streamAllowedCountries: readonly import("../../db/src/index.js").CountryCode[];
    readonly streamDeniedCountries: readonly import("../../db/src/index.js").CountryCode[];
    readonly streamDeniedIps: readonly import("../../db/src/index.js").IpOrCidr[];
    readonly themeAccent?: import("../../types/src/index.js").HexColor | null | undefined;
    readonly themeAssets?: {
        readonly logo?: {
            readonly key: import("../../db/src/index.js").BrandObjectKey;
            readonly contentType: "image/jpeg" | "image/png" | "image/svg+xml" | "image/webp" | "image/x-icon";
            readonly bytes: number;
            readonly hash: import("../../db/src/index.js").BrandHash;
        };
        readonly favicon?: {
            readonly key: import("../../db/src/index.js").BrandObjectKey;
            readonly contentType: "image/jpeg" | "image/png" | "image/svg+xml" | "image/webp" | "image/x-icon";
            readonly bytes: number;
            readonly hash: import("../../db/src/index.js").BrandHash;
        };
        readonly share?: {
            readonly key: import("../../db/src/index.js").BrandObjectKey;
            readonly contentType: "image/jpeg" | "image/png" | "image/svg+xml" | "image/webp" | "image/x-icon";
            readonly bytes: number;
            readonly hash: import("../../db/src/index.js").BrandHash;
        };
    } | null | undefined;
    readonly guestSignInAvailable: boolean;
    readonly icecast: {
        readonly host: import("../../types/src/index.js").Hostname;
        readonly port: number;
    } | null;
}, {
    readonly createdAt: string;
    readonly updatedAt: string;
    readonly deletedAt?: string | null | undefined;
    readonly id: string;
    readonly slug: string;
    readonly name: string;
    readonly description?: string | null | undefined;
    readonly source: "clock" | "live";
    readonly epoch: string;
    readonly timezone: string;
    readonly livePolicy: "anytime" | "scheduled";
    readonly overrunMs: number;
    readonly recordingPolicy: "everything" | "live" | "off";
    readonly recordingTagRules: readonly ({
        readonly kind: "fixed";
        readonly name: string;
    } | {
        readonly kind: "show";
    } | {
        readonly kind: "host";
    })[];
    readonly intro: {
        readonly kind: "none";
    } | {
        readonly kind: "track";
        readonly trackId: string;
    } | {
        readonly kind: "tag";
        readonly tagId: string;
    };
    readonly introHoldsLive: boolean;
    readonly guestSignInEnabled: boolean;
    readonly listenerCountPublic: boolean;
    readonly listedInDirectory: boolean;
    readonly streamAllowedCountries: readonly string[];
    readonly streamDeniedCountries: readonly string[];
    readonly streamDeniedIps: readonly string[];
    readonly themeAccent?: string | null | undefined;
    readonly themeAssets?: {
        readonly logo?: {
            readonly key: string;
            readonly contentType: "image/jpeg" | "image/png" | "image/svg+xml" | "image/webp" | "image/x-icon";
            readonly bytes: number;
            readonly hash: string;
        };
        readonly favicon?: {
            readonly key: string;
            readonly contentType: "image/jpeg" | "image/png" | "image/svg+xml" | "image/webp" | "image/x-icon";
            readonly bytes: number;
            readonly hash: string;
        };
        readonly share?: {
            readonly key: string;
            readonly contentType: "image/jpeg" | "image/png" | "image/svg+xml" | "image/webp" | "image/x-icon";
            readonly bytes: number;
            readonly hash: string;
        };
    } | null | undefined;
    readonly guestSignInAvailable: boolean;
    readonly icecast: {
        readonly host: string;
        readonly port: number;
    } | null;
}, never, never>, Schema.Codec<{
    readonly createdAt: import("../../types/src/index.js").Timestamp;
    readonly updatedAt: import("../../types/src/index.js").Timestamp;
    readonly deletedAt?: import("../../types/src/index.js").Timestamp | null | undefined;
    readonly id: Uuid<import("../../db/src/index.js").Station>;
    readonly slug: import("../../types/src/index.js").Slug<import("../../db/src/index.js").Station>;
    readonly name: string;
    readonly description?: string | null | undefined;
    readonly source: "clock" | "live";
    readonly epoch: import("../../types/src/index.js").Timestamp;
    readonly timezone: import("../../db/src/index.js").TimeZone;
    readonly livePolicy: "anytime" | "scheduled";
    readonly overrunMs: number;
    readonly recordingPolicy: "everything" | "live" | "off";
    readonly recordingTagRules: readonly ({
        readonly kind: "fixed";
        readonly name: string;
    } | {
        readonly kind: "show";
    } | {
        readonly kind: "host";
    })[];
    readonly intro: {
        readonly kind: "none";
    } | {
        readonly kind: "track";
        readonly trackId: Uuid<Track>;
    } | {
        readonly kind: "tag";
        readonly tagId: Uuid<import("../../db/src/index.js").Tag>;
    };
    readonly introHoldsLive: boolean;
    readonly guestSignInEnabled: boolean;
    readonly listenerCountPublic: boolean;
    readonly listedInDirectory: boolean;
    readonly streamAllowedCountries: readonly import("../../db/src/index.js").CountryCode[];
    readonly streamDeniedCountries: readonly import("../../db/src/index.js").CountryCode[];
    readonly streamDeniedIps: readonly import("../../db/src/index.js").IpOrCidr[];
    readonly themeAccent?: import("../../types/src/index.js").HexColor | null | undefined;
    readonly themeAssets?: {
        readonly logo?: {
            readonly key: import("../../db/src/index.js").BrandObjectKey;
            readonly contentType: "image/jpeg" | "image/png" | "image/svg+xml" | "image/webp" | "image/x-icon";
            readonly bytes: number;
            readonly hash: import("../../db/src/index.js").BrandHash;
        };
        readonly favicon?: {
            readonly key: import("../../db/src/index.js").BrandObjectKey;
            readonly contentType: "image/jpeg" | "image/png" | "image/svg+xml" | "image/webp" | "image/x-icon";
            readonly bytes: number;
            readonly hash: import("../../db/src/index.js").BrandHash;
        };
        readonly share?: {
            readonly key: import("../../db/src/index.js").BrandObjectKey;
            readonly contentType: "image/jpeg" | "image/png" | "image/svg+xml" | "image/webp" | "image/x-icon";
            readonly bytes: number;
            readonly hash: import("../../db/src/index.js").BrandHash;
        };
    } | null | undefined;
    readonly guestSignInAvailable: boolean;
    readonly icecast: {
        readonly host: import("../../types/src/index.js").Hostname;
        readonly port: number;
    } | null;
}, {
    readonly createdAt: string;
    readonly updatedAt: string;
    readonly deletedAt?: string | null | undefined;
    readonly id: string;
    readonly slug: string;
    readonly name: string;
    readonly description?: string | null | undefined;
    readonly source: "clock" | "live";
    readonly epoch: string;
    readonly timezone: string;
    readonly livePolicy: "anytime" | "scheduled";
    readonly overrunMs: number;
    readonly recordingPolicy: "everything" | "live" | "off";
    readonly recordingTagRules: readonly ({
        readonly kind: "fixed";
        readonly name: string;
    } | {
        readonly kind: "show";
    } | {
        readonly kind: "host";
    })[];
    readonly intro: {
        readonly kind: "none";
    } | {
        readonly kind: "track";
        readonly trackId: string;
    } | {
        readonly kind: "tag";
        readonly tagId: string;
    };
    readonly introHoldsLive: boolean;
    readonly guestSignInEnabled: boolean;
    readonly listenerCountPublic: boolean;
    readonly listedInDirectory: boolean;
    readonly streamAllowedCountries: readonly string[];
    readonly streamDeniedCountries: readonly string[];
    readonly streamDeniedIps: readonly string[];
    readonly themeAccent?: string | null | undefined;
    readonly themeAssets?: {
        readonly logo?: {
            readonly key: string;
            readonly contentType: "image/jpeg" | "image/png" | "image/svg+xml" | "image/webp" | "image/x-icon";
            readonly bytes: number;
            readonly hash: string;
        };
        readonly favicon?: {
            readonly key: string;
            readonly contentType: "image/jpeg" | "image/png" | "image/svg+xml" | "image/webp" | "image/x-icon";
            readonly bytes: number;
            readonly hash: string;
        };
        readonly share?: {
            readonly key: string;
            readonly contentType: "image/jpeg" | "image/png" | "image/svg+xml" | "image/webp" | "image/x-icon";
            readonly bytes: number;
            readonly hash: string;
        };
    } | null | undefined;
    readonly guestSignInAvailable: boolean;
    readonly icecast: {
        readonly host: string;
        readonly port: number;
    } | null;
}, never, never>, {
    etag: Schema.optional<Schema.String>;
}>>, Schema.toCodecJson<Schema.decodeTo<Schema.Codec<import("./errors.js").AccentContrast, {
    readonly _tag: "AccentContrast";
    readonly ratio: number;
    readonly required: number;
    readonly suggested: string;
}, never, never>, Schema.$Record<Schema.String, Schema.Unknown>, never, never> | Schema.decodeTo<Schema.Codec<import("./errors.js").Forbidden, {
    readonly _tag: "Forbidden";
}, never, never>, Schema.$Record<Schema.String, Schema.Unknown>, never, never> | Schema.decodeTo<Schema.Codec<import("./errors.js").NotFound, {
    readonly _tag: "NotFound";
}, never, never>, Schema.$Record<Schema.String, Schema.Unknown>, never, never> | Schema.decodeTo<Schema.Codec<import("./errors.js").PreconditionFailed, {
    readonly _tag: "PreconditionFailed";
    readonly current: string;
}, never, never>, Schema.$Record<Schema.String, Schema.Unknown>, never, never> | Schema.decodeTo<Schema.Codec<import("./errors.js").StationReadOnly, {
    readonly _tag: "StationReadOnly";
    readonly reason: string;
}, never, never>, Schema.$Record<Schema.String, Schema.Unknown>, never, never> | Schema.decodeTo<Schema.Codec<import("./errors.js").Unauthorized, {
    readonly _tag: "Unauthorized";
}, never, never>, Schema.$Record<Schema.String, Schema.Unknown>, never, never>>, never, never>, false> | HttpApiGroup.HttpApiGroup<"team", HttpApiEndpoint.HttpApiEndpoint<"cancelInvitation", "POST", "/api/v1/team/invitations/:invitationId/cancel", Schema.toCodecStringTree<Schema.Struct<{
    invitationId: Schema.refine<ExternalId<"authInvitation">, Schema.NonEmptyString>;
}>>, never, never, never, Schema.toCodecJson<HttpApiSchema.NoContent>, Schema.toCodecJson<Schema.decodeTo<Schema.Codec<import("./errors.js").Forbidden, {
    readonly _tag: "Forbidden";
}, never, never>, Schema.$Record<Schema.String, Schema.Unknown>, never, never> | Schema.decodeTo<Schema.Codec<import("./errors.js").NotFound, {
    readonly _tag: "NotFound";
}, never, never>, Schema.$Record<Schema.String, Schema.Unknown>, never, never> | Schema.decodeTo<Schema.Codec<import("./errors.js").StationReadOnly, {
    readonly _tag: "StationReadOnly";
    readonly reason: string;
}, never, never>, Schema.$Record<Schema.String, Schema.Unknown>, never, never> | Schema.decodeTo<Schema.Codec<import("./errors.js").Unauthorized, {
    readonly _tag: "Unauthorized";
}, never, never>, Schema.$Record<Schema.String, Schema.Unknown>, never, never>>, never, never> | HttpApiEndpoint.HttpApiEndpoint<"getInvitation", "GET", "/api/v1/team/invitations/:invitationId", Schema.toCodecStringTree<Schema.Struct<{
    invitationId: Schema.refine<ExternalId<"authInvitation">, Schema.NonEmptyString>;
}>>, never, never, never, Schema.toCodecJson<Schema.Struct<{
    readonly email: Schema.refine<import("../../types/src/index.js").Email, Schema.String>;
    readonly role: Schema.Union<readonly [Schema.Literals<readonly ["owner", "manager", "dj", "observer", "guest"]>, Schema.refine<import("../../db/src/index.js").CustomRoleName, Schema.String>]>;
    readonly stationName: Schema.String;
    readonly expiresAt: Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>;
    readonly status: Schema.Literals<readonly ["pending", "accepted", "rejected", "canceled"]>;
}>>, Schema.toCodecJson<Schema.decodeTo<Schema.Codec<import("./errors.js").NotFound, {
    readonly _tag: "NotFound";
}, never, never>, Schema.$Record<Schema.String, Schema.Unknown>, never, never>>, never, never> | HttpApiEndpoint.HttpApiEndpoint<"invitations", "GET", "/api/v1/team/invitations", never, Schema.toCodecStringTree<Schema.Struct<{
    limit: Schema.optional<Schema.decodeTo<Schema.Number, Schema.String, never, never>>;
    cursor: Schema.optional<Schema.refine<import("../../types/src/index.js").PageCursor, Schema.String>>;
    q: Schema.optional<Schema.String>;
    sort: Schema.optional<Schema.refine<readonly import("./list-resource.js").SortKey<"email" | "expiresAt" | "role" | "status">[], Schema.decodeTo<Schema.$Array<Schema.String>, Schema.Union<readonly [Schema.String, Schema.$Array<Schema.String>]>, never, never>>>;
    expand: Schema.optional<Schema.refine<readonly never[], Schema.decodeTo<Schema.$Array<Schema.String>, Schema.Union<readonly [Schema.String, Schema.$Array<Schema.String>]>, never, never>>>;
    fields: Schema.optional<Schema.refine<readonly ("email" | "expiresAt" | "id" | "role" | "status")[], Schema.decodeTo<Schema.$Array<Schema.String>, Schema.Union<readonly [Schema.String, Schema.$Array<Schema.String>]>, never, never>>>;
}>>, never, never, Schema.toCodecJson<Schema.Union<readonly [Schema.Struct<{
    readonly items: Schema.$Array<Schema.Struct<{
        readonly id: Schema.refine<ExternalId<"authInvitation">, Schema.NonEmptyString>;
    } & import("./list-resource.js").OptionalFields<{
        readonly email: Schema.refine<import("../../types/src/index.js").Email, Schema.String>;
        readonly role: Schema.Union<readonly [Schema.Literals<readonly ["owner", "manager", "dj", "observer", "guest"]>, Schema.refine<import("../../db/src/index.js").CustomRoleName, Schema.String>]>;
        readonly status: Schema.Literals<readonly ["pending", "accepted", "rejected", "canceled"]>;
        readonly expiresAt: Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>;
    }> & import("./list-resource.js").RelationFields<{}>>>;
    readonly nextCursor: Schema.NullOr<Schema.refine<import("../../types/src/index.js").PageCursor, Schema.String>>;
    readonly fields: Schema.$Array<Schema.Literals<readonly ("email" | "expiresAt" | "id" | "role" | "status")[]>>;
}>, Schema.Struct<{
    readonly items: Schema.$Array<Schema.Struct<{
        readonly id: Schema.refine<ExternalId<"authInvitation">, Schema.NonEmptyString>;
        readonly email: Schema.refine<import("../../types/src/index.js").Email, Schema.String>;
        readonly role: Schema.Union<readonly [Schema.Literals<readonly ["owner", "manager", "dj", "observer", "guest"]>, Schema.refine<import("../../db/src/index.js").CustomRoleName, Schema.String>]>;
        readonly status: Schema.Literals<readonly ["pending", "accepted", "rejected", "canceled"]>;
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
}, never, never>, Schema.$Record<Schema.String, Schema.Unknown>, never, never>>, never, never> | HttpApiEndpoint.HttpApiEndpoint<"members", "GET", "/api/v1/team/members", never, Schema.toCodecStringTree<Schema.Struct<{
    limit: Schema.optional<Schema.decodeTo<Schema.Number, Schema.String, never, never>>;
    cursor: Schema.optional<Schema.refine<import("../../types/src/index.js").PageCursor, Schema.String>>;
    q: Schema.optional<Schema.String>;
    sort: Schema.optional<Schema.refine<readonly import("./list-resource.js").SortKey<"createdAt" | "displayName" | "email" | "lastSessionAt" | "name" | "role">[], Schema.decodeTo<Schema.$Array<Schema.String>, Schema.Union<readonly [Schema.String, Schema.$Array<Schema.String>]>, never, never>>>;
    expand: Schema.optional<Schema.refine<readonly never[], Schema.decodeTo<Schema.$Array<Schema.String>, Schema.Union<readonly [Schema.String, Schema.$Array<Schema.String>]>, never, never>>>;
    fields: Schema.optional<Schema.refine<readonly ("createdAt" | "displayName" | "email" | "hostedShowIds" | "id" | "invitationId" | "invitedAt" | "invitedBy" | "lastSessionAt" | "name" | "role" | "sourceKey" | "userId")[], Schema.decodeTo<Schema.$Array<Schema.String>, Schema.Union<readonly [Schema.String, Schema.$Array<Schema.String>]>, never, never>>>;
}>>, never, never, Schema.toCodecJson<Schema.Union<readonly [Schema.Struct<{
    readonly items: Schema.$Array<Schema.Struct<{
        readonly id: Schema.refine<MemberId, Schema.String>;
    } & import("./list-resource.js").OptionalFields<{
        readonly userId: Schema.refine<ExternalId<"authUser">, Schema.NonEmptyString>;
        readonly name: Schema.String;
        readonly email: Schema.refine<import("../../types/src/index.js").Email, Schema.String>;
        readonly role: Schema.Union<readonly [Schema.Literals<readonly ["owner", "manager", "dj", "observer", "guest"]>, Schema.refine<import("../../db/src/index.js").CustomRoleName, Schema.String>]>;
        readonly createdAt: Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>;
        readonly displayName: Schema.optionalKey<Schema.NullishOr<Schema.String>>;
        readonly lastSessionAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>>>;
        readonly hostedShowIds: Schema.$Array<Schema.refine<Uuid<Show>, Schema.String>>;
        readonly sourceKey: Schema.Struct<{
            readonly present: Schema.Boolean;
            readonly createdAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>>>;
            readonly updatedAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>>>;
        }>;
        readonly invitationId: Schema.optionalKey<Schema.NullishOr<Schema.refine<ExternalId<"authInvitation">, Schema.NonEmptyString>>>;
        readonly invitedAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>>>;
        readonly invitedBy: Schema.optionalKey<Schema.NullishOr<Schema.Struct<{
            readonly name: Schema.String;
            readonly email: Schema.String;
        }>>>;
    }> & import("./list-resource.js").RelationFields<{}>>>;
    readonly nextCursor: Schema.NullOr<Schema.refine<import("../../types/src/index.js").PageCursor, Schema.String>>;
    readonly fields: Schema.$Array<Schema.Literals<readonly ("createdAt" | "displayName" | "email" | "hostedShowIds" | "id" | "invitationId" | "invitedAt" | "invitedBy" | "lastSessionAt" | "name" | "role" | "sourceKey" | "userId")[]>>;
}>, Schema.Struct<{
    readonly items: Schema.$Array<Schema.Struct<{
        readonly id: Schema.refine<MemberId, Schema.String>;
        readonly userId: Schema.refine<ExternalId<"authUser">, Schema.NonEmptyString>;
        readonly name: Schema.String;
        readonly email: Schema.refine<import("../../types/src/index.js").Email, Schema.String>;
        readonly role: Schema.Union<readonly [Schema.Literals<readonly ["owner", "manager", "dj", "observer", "guest"]>, Schema.refine<import("../../db/src/index.js").CustomRoleName, Schema.String>]>;
        readonly createdAt: Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>;
        readonly displayName: Schema.optionalKey<Schema.NullishOr<Schema.String>>;
        readonly lastSessionAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>>>;
        readonly hostedShowIds: Schema.$Array<Schema.refine<Uuid<Show>, Schema.String>>;
        readonly sourceKey: Schema.Struct<{
            readonly present: Schema.Boolean;
            readonly createdAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>>>;
            readonly updatedAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>>>;
        }>;
        readonly invitationId: Schema.optionalKey<Schema.NullishOr<Schema.refine<ExternalId<"authInvitation">, Schema.NonEmptyString>>>;
        readonly invitedAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>>>;
        readonly invitedBy: Schema.optionalKey<Schema.NullishOr<Schema.Struct<{
            readonly name: Schema.String;
            readonly email: Schema.String;
        }>>>;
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
}, never, never>, Schema.$Record<Schema.String, Schema.Unknown>, never, never>>, never, never> | HttpApiEndpoint.HttpApiEndpoint<"resendInvitation", "POST", "/api/v1/team/invitations/:invitationId/resend", Schema.toCodecStringTree<Schema.Struct<{
    invitationId: Schema.refine<ExternalId<"authInvitation">, Schema.NonEmptyString>;
}>>, never, never, never, Schema.toCodecJson<Schema.Struct<{
    readonly url: Schema.refine<import("../../types/src/index.js").Url, Schema.String>;
}>>, Schema.toCodecJson<Schema.decodeTo<Schema.Codec<import("./errors.js").Forbidden, {
    readonly _tag: "Forbidden";
}, never, never>, Schema.$Record<Schema.String, Schema.Unknown>, never, never> | Schema.decodeTo<Schema.Codec<import("./errors.js").NotFound, {
    readonly _tag: "NotFound";
}, never, never>, Schema.$Record<Schema.String, Schema.Unknown>, never, never> | Schema.decodeTo<Schema.Codec<import("./errors.js").StationReadOnly, {
    readonly _tag: "StationReadOnly";
    readonly reason: string;
}, never, never>, Schema.$Record<Schema.String, Schema.Unknown>, never, never> | Schema.decodeTo<Schema.Codec<import("./errors.js").Unauthorized, {
    readonly _tag: "Unauthorized";
}, never, never>, Schema.$Record<Schema.String, Schema.Unknown>, never, never>>, never, never> | HttpApiEndpoint.HttpApiEndpoint<"updateMember", "PATCH", "/api/v1/team/:memberId", Schema.toCodecStringTree<Schema.Struct<{
    memberId: Schema.refine<MemberId, Schema.String>;
}>>, never, Schema.toCodecJson<Schema.Struct<{
    readonly displayName: Schema.optionalKey<Schema.NullOr<Schema.String>>;
    readonly role: Schema.optionalKey<Schema.Union<readonly [Schema.Literals<readonly ["owner", "manager", "dj", "observer", "guest"]>, Schema.refine<import("../../db/src/index.js").CustomRoleName, Schema.String>]>>;
}>>, never, Schema.toCodecJson<Schema.Struct<{
    readonly id: Schema.refine<MemberId, Schema.String>;
    readonly userId: Schema.refine<ExternalId<"authUser">, Schema.NonEmptyString>;
    readonly name: Schema.String;
    readonly email: Schema.refine<import("../../types/src/index.js").Email, Schema.String>;
    readonly role: Schema.Union<readonly [Schema.Literals<readonly ["owner", "manager", "dj", "observer", "guest"]>, Schema.refine<import("../../db/src/index.js").CustomRoleName, Schema.String>]>;
    readonly createdAt: Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>;
    readonly displayName: Schema.optionalKey<Schema.NullishOr<Schema.String>>;
    readonly lastSessionAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>>>;
    readonly hostedShowIds: Schema.$Array<Schema.refine<Uuid<Show>, Schema.String>>;
    readonly sourceKey: Schema.Struct<{
        readonly present: Schema.Boolean;
        readonly createdAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>>>;
        readonly updatedAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>>>;
    }>;
    readonly invitationId: Schema.optionalKey<Schema.NullishOr<Schema.refine<ExternalId<"authInvitation">, Schema.NonEmptyString>>>;
    readonly invitedAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>>>;
    readonly invitedBy: Schema.optionalKey<Schema.NullishOr<Schema.Struct<{
        readonly name: Schema.String;
        readonly email: Schema.String;
    }>>>;
}>>, Schema.toCodecJson<Schema.decodeTo<Schema.Codec<import("./errors.js").Conflict, {
    readonly _tag: "Conflict";
    readonly reason: "audienceImportChanged" | "audiencePlatformOverlaps" | "builtInRoleImmutable" | "historyImportNotApplied" | "historyImportNotInReview" | "historyImportRunning" | "historyImportUnanswered" | "importFileMalformed" | "importRunOpen" | "lastOwner" | "noAudioToSegment" | "oauthClientRegistrationRefused" | "playNotMatched" | "retentionItemPurged" | "roleInUse" | "roleNameTaken" | "royaltyImportRunning" | "royaltyPeriodAlreadyFiled" | "royaltySurveyRunning" | "royaltyTransitionRefused" | "secretAlreadyIssued" | "sourceKeyExists" | "tokenAlreadyRotated" | "tokenExpired" | "trackNotMatched" | "viewSlugTaken";
}, never, never>, Schema.$Record<Schema.String, Schema.Unknown>, never, never> | Schema.decodeTo<Schema.Codec<import("./errors.js").Forbidden, {
    readonly _tag: "Forbidden";
}, never, never>, Schema.$Record<Schema.String, Schema.Unknown>, never, never> | Schema.decodeTo<Schema.Codec<import("./errors.js").NotFound, {
    readonly _tag: "NotFound";
}, never, never>, Schema.$Record<Schema.String, Schema.Unknown>, never, never> | Schema.decodeTo<Schema.Codec<import("./errors.js").StationReadOnly, {
    readonly _tag: "StationReadOnly";
    readonly reason: string;
}, never, never>, Schema.$Record<Schema.String, Schema.Unknown>, never, never> | Schema.decodeTo<Schema.Codec<import("./errors.js").Unauthorized, {
    readonly _tag: "Unauthorized";
}, never, never>, Schema.$Record<Schema.String, Schema.Unknown>, never, never>>, never, never>, false> | HttpApiGroup.HttpApiGroup<"tokens", HttpApiEndpoint.HttpApiEndpoint<"list", "GET", "/api/v1/tokens", never, Schema.toCodecStringTree<Schema.Struct<{
    limit: Schema.optional<Schema.decodeTo<Schema.Number, Schema.String, never, never>>;
    cursor: Schema.optional<Schema.refine<import("../../types/src/index.js").PageCursor, Schema.String>>;
    q: Schema.optional<Schema.String>;
    sort: Schema.optional<Schema.refine<readonly import("./list-resource.js").SortKey<"createdAt" | "expiresAt" | "kind" | "lastUsedAt" | "name">[], Schema.decodeTo<Schema.$Array<Schema.String>, Schema.Union<readonly [Schema.String, Schema.$Array<Schema.String>]>, never, never>>>;
    expand: Schema.optional<Schema.refine<readonly never[], Schema.decodeTo<Schema.$Array<Schema.String>, Schema.Union<readonly [Schema.String, Schema.$Array<Schema.String>]>, never, never>>>;
    fields: Schema.optional<Schema.refine<readonly ("createdAt" | "createdBy" | "expiresAt" | "id" | "kind" | "lastUsedAt" | "name" | "publishable" | "scopes")[], Schema.decodeTo<Schema.$Array<Schema.String>, Schema.Union<readonly [Schema.String, Schema.$Array<Schema.String>]>, never, never>>>;
}>>, never, never, Schema.toCodecJson<Schema.Union<readonly [Schema.Struct<{
    readonly items: Schema.$Array<Schema.Struct<{
        readonly id: Schema.refine<ExternalId<"authApiKey">, Schema.NonEmptyString>;
    } & import("./list-resource.js").OptionalFields<{
        readonly name: Schema.String;
        readonly kind: Schema.Literals<readonly ["account", "app"]>;
        readonly scopes: Schema.NullOr<Schema.$Record<Schema.String, Schema.$Array<Schema.String>>>;
        readonly publishable: Schema.Boolean;
        readonly expiresAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>>>;
        readonly lastUsedAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>>>;
        readonly createdBy: Schema.refine<ExternalId<"authUser">, Schema.NonEmptyString>;
        readonly createdAt: Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>;
    }> & import("./list-resource.js").RelationFields<{}>>>;
    readonly nextCursor: Schema.NullOr<Schema.refine<import("../../types/src/index.js").PageCursor, Schema.String>>;
    readonly fields: Schema.$Array<Schema.Literals<readonly ("createdAt" | "createdBy" | "expiresAt" | "id" | "kind" | "lastUsedAt" | "name" | "publishable" | "scopes")[]>>;
}>, Schema.Struct<{
    readonly items: Schema.$Array<Schema.Struct<{
        readonly id: Schema.refine<ExternalId<"authApiKey">, Schema.NonEmptyString>;
        readonly name: Schema.String;
        readonly kind: Schema.Literals<readonly ["account", "app"]>;
        readonly scopes: Schema.NullOr<Schema.$Record<Schema.String, Schema.$Array<Schema.String>>>;
        readonly publishable: Schema.Boolean;
        readonly expiresAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>>>;
        readonly lastUsedAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>>>;
        readonly createdBy: Schema.refine<ExternalId<"authUser">, Schema.NonEmptyString>;
        readonly createdAt: Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>;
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
}, never, never>, Schema.$Record<Schema.String, Schema.Unknown>, never, never>>, never, never> | HttpApiEndpoint.HttpApiEndpoint<"mint", "POST", "/api/v1/tokens", never, never, Schema.toCodecJson<Schema.Struct<{
    readonly kind: Schema.Literals<readonly ["account", "app"]>;
    readonly name: Schema.NonEmptyString;
    readonly scopes: Schema.optionalKey<Schema.$Record<Schema.String, Schema.$Array<Schema.String>>>;
    readonly publishable: Schema.optionalKey<Schema.Boolean>;
    readonly expiresInDays: Schema.NullOr<Schema.Literals<readonly [30, 90, 365]>>;
}>>, never, Schema.toCodecJson<Schema.Struct<{
    readonly token: Schema.Struct<{
        readonly id: Schema.refine<ExternalId<"authApiKey">, Schema.NonEmptyString>;
        readonly name: Schema.String;
        readonly kind: Schema.Literals<readonly ["account", "app"]>;
        readonly scopes: Schema.NullOr<Schema.$Record<Schema.String, Schema.$Array<Schema.String>>>;
        readonly publishable: Schema.Boolean;
        readonly expiresAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>>>;
        readonly lastUsedAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>>>;
        readonly createdBy: Schema.refine<ExternalId<"authUser">, Schema.NonEmptyString>;
        readonly createdAt: Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>;
    }>;
    readonly plaintext: Schema.refine<import("../../types/src/index.js").Secret<"apiToken">, Schema.NonEmptyString>;
}>>, Schema.toCodecJson<Schema.decodeTo<Schema.Codec<import("./errors.js").Conflict, {
    readonly _tag: "Conflict";
    readonly reason: "audienceImportChanged" | "audiencePlatformOverlaps" | "builtInRoleImmutable" | "historyImportNotApplied" | "historyImportNotInReview" | "historyImportRunning" | "historyImportUnanswered" | "importFileMalformed" | "importRunOpen" | "lastOwner" | "noAudioToSegment" | "oauthClientRegistrationRefused" | "playNotMatched" | "retentionItemPurged" | "roleInUse" | "roleNameTaken" | "royaltyImportRunning" | "royaltyPeriodAlreadyFiled" | "royaltySurveyRunning" | "royaltyTransitionRefused" | "secretAlreadyIssued" | "sourceKeyExists" | "tokenAlreadyRotated" | "tokenExpired" | "trackNotMatched" | "viewSlugTaken";
}, never, never>, Schema.$Record<Schema.String, Schema.Unknown>, never, never> | Schema.decodeTo<Schema.Codec<import("./errors.js").Forbidden, {
    readonly _tag: "Forbidden";
}, never, never>, Schema.$Record<Schema.String, Schema.Unknown>, never, never> | Schema.decodeTo<Schema.Codec<import("./errors.js").NotFound, {
    readonly _tag: "NotFound";
}, never, never>, Schema.$Record<Schema.String, Schema.Unknown>, never, never> | Schema.decodeTo<Schema.Codec<import("./errors.js").PlanLimitReached, {
    readonly _tag: "PlanLimitReached";
    readonly key: "archiveBytes" | "archiveRetentionDays" | "auditHorizonDays" | "developerApi" | "libraryBytes" | "listenerHours" | "seats" | "stations" | "whiteLabelEmbed";
    readonly bound: number;
    readonly used: number;
    readonly unit: "bytes" | "count" | "days" | "hours" | "switch";
    readonly reason: string;
}, never, never>, Schema.$Record<Schema.String, Schema.Unknown>, never, never> | Schema.decodeTo<Schema.Codec<import("./errors.js").StationReadOnly, {
    readonly _tag: "StationReadOnly";
    readonly reason: string;
}, never, never>, Schema.$Record<Schema.String, Schema.Unknown>, never, never> | Schema.decodeTo<Schema.Codec<import("./errors.js").Unauthorized, {
    readonly _tag: "Unauthorized";
}, never, never>, Schema.$Record<Schema.String, Schema.Unknown>, never, never>>, never, never> | HttpApiEndpoint.HttpApiEndpoint<"revoke", "DELETE", "/api/v1/tokens/:tokenId", Schema.toCodecStringTree<Schema.Struct<{
    tokenId: Schema.refine<ExternalId<"authApiKey">, Schema.NonEmptyString>;
}>>, never, never, never, Schema.toCodecJson<HttpApiSchema.NoContent>, Schema.toCodecJson<Schema.decodeTo<Schema.Codec<import("./errors.js").Forbidden, {
    readonly _tag: "Forbidden";
}, never, never>, Schema.$Record<Schema.String, Schema.Unknown>, never, never> | Schema.decodeTo<Schema.Codec<import("./errors.js").NotFound, {
    readonly _tag: "NotFound";
}, never, never>, Schema.$Record<Schema.String, Schema.Unknown>, never, never> | Schema.decodeTo<Schema.Codec<import("./errors.js").StationReadOnly, {
    readonly _tag: "StationReadOnly";
    readonly reason: string;
}, never, never>, Schema.$Record<Schema.String, Schema.Unknown>, never, never> | Schema.decodeTo<Schema.Codec<import("./errors.js").Unauthorized, {
    readonly _tag: "Unauthorized";
}, never, never>, Schema.$Record<Schema.String, Schema.Unknown>, never, never>>, never, never> | HttpApiEndpoint.HttpApiEndpoint<"rotate", "POST", "/api/v1/tokens/:tokenId/rotate", Schema.toCodecStringTree<Schema.Struct<{
    tokenId: Schema.refine<ExternalId<"authApiKey">, Schema.NonEmptyString>;
}>>, never, never, never, Schema.toCodecJson<Schema.Struct<{
    readonly token: Schema.Struct<{
        readonly id: Schema.refine<ExternalId<"authApiKey">, Schema.NonEmptyString>;
        readonly name: Schema.String;
        readonly kind: Schema.Literals<readonly ["account", "app"]>;
        readonly scopes: Schema.NullOr<Schema.$Record<Schema.String, Schema.$Array<Schema.String>>>;
        readonly publishable: Schema.Boolean;
        readonly expiresAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>>>;
        readonly lastUsedAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>>>;
        readonly createdBy: Schema.refine<ExternalId<"authUser">, Schema.NonEmptyString>;
        readonly createdAt: Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>;
    }>;
    readonly plaintext: Schema.refine<import("../../types/src/index.js").Secret<"apiToken">, Schema.NonEmptyString>;
}>>, Schema.toCodecJson<Schema.decodeTo<Schema.Codec<import("./errors.js").Conflict, {
    readonly _tag: "Conflict";
    readonly reason: "audienceImportChanged" | "audiencePlatformOverlaps" | "builtInRoleImmutable" | "historyImportNotApplied" | "historyImportNotInReview" | "historyImportRunning" | "historyImportUnanswered" | "importFileMalformed" | "importRunOpen" | "lastOwner" | "noAudioToSegment" | "oauthClientRegistrationRefused" | "playNotMatched" | "retentionItemPurged" | "roleInUse" | "roleNameTaken" | "royaltyImportRunning" | "royaltyPeriodAlreadyFiled" | "royaltySurveyRunning" | "royaltyTransitionRefused" | "secretAlreadyIssued" | "sourceKeyExists" | "tokenAlreadyRotated" | "tokenExpired" | "trackNotMatched" | "viewSlugTaken";
}, never, never>, Schema.$Record<Schema.String, Schema.Unknown>, never, never> | Schema.decodeTo<Schema.Codec<import("./errors.js").Forbidden, {
    readonly _tag: "Forbidden";
}, never, never>, Schema.$Record<Schema.String, Schema.Unknown>, never, never> | Schema.decodeTo<Schema.Codec<import("./errors.js").NotFound, {
    readonly _tag: "NotFound";
}, never, never>, Schema.$Record<Schema.String, Schema.Unknown>, never, never> | Schema.decodeTo<Schema.Codec<import("./errors.js").StationReadOnly, {
    readonly _tag: "StationReadOnly";
    readonly reason: string;
}, never, never>, Schema.$Record<Schema.String, Schema.Unknown>, never, never> | Schema.decodeTo<Schema.Codec<import("./errors.js").Unauthorized, {
    readonly _tag: "Unauthorized";
}, never, never>, Schema.$Record<Schema.String, Schema.Unknown>, never, never>>, never, never>, false> | HttpApiGroup.HttpApiGroup<"viewer", HttpApiEndpoint.HttpApiEndpoint<"me", "GET", "/api/v1/me", never, never, never, never, Schema.toCodecJson<Schema.Union<readonly [Schema.Struct<{
    readonly name: Schema.String;
    readonly email: Schema.refine<import("../../types/src/index.js").Email, Schema.String>;
    readonly image: Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Url, Schema.String>>;
    readonly role: Schema.Union<readonly [Schema.Literals<readonly ["owner", "manager", "dj", "observer", "guest"]>, Schema.refine<import("../../db/src/index.js").CustomRoleName, Schema.String>]>;
    readonly memberId: Schema.NullishOr<Schema.refine<MemberId, Schema.String>>;
    readonly isAnonymous: Schema.Boolean;
    readonly grant: Schema.$Record<Schema.String, Schema.$Array<Schema.String>>;
    readonly organizationId: Schema.NullOr<Schema.refine<ExternalId<"authOrganization">, Schema.NonEmptyString>>;
    readonly platform: Schema.Literal<false>;
    readonly id: Schema.refine<ExternalId<"authUser">, Schema.NonEmptyString>;
}>, Schema.Struct<{
    readonly name: Schema.String;
    readonly email: Schema.refine<import("../../types/src/index.js").Email, Schema.String>;
    readonly image: Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Url, Schema.String>>;
    readonly role: Schema.Union<readonly [Schema.Literals<readonly ["owner", "manager", "dj", "observer", "guest"]>, Schema.refine<import("../../db/src/index.js").CustomRoleName, Schema.String>]>;
    readonly memberId: Schema.NullishOr<Schema.refine<MemberId, Schema.String>>;
    readonly isAnonymous: Schema.Boolean;
    readonly grant: Schema.$Record<Schema.String, Schema.$Array<Schema.String>>;
    readonly organizationId: Schema.NullOr<Schema.refine<ExternalId<"authOrganization">, Schema.NonEmptyString>>;
    readonly platform: Schema.Literal<true>;
    readonly id: Schema.refine<ExternalId<"staff">, Schema.NonEmptyString>;
}>]>>, Schema.toCodecJson<Schema.decodeTo<Schema.Codec<import("./errors.js").Unauthorized, {
    readonly _tag: "Unauthorized";
}, never, never>, Schema.$Record<Schema.String, Schema.Unknown>, never, never>>, never, never>, false> | HttpApiGroup.HttpApiGroup<"views", HttpApiEndpoint.HttpApiEndpoint<"create", "POST", "/api/v1/views", never, never, Schema.toCodecJson<Schema.Struct<{
    readonly name: Schema.NonEmptyString;
    readonly definition: Schema.Union<readonly [Schema.Struct<{
        readonly kind: Schema.Literal<"track">;
        readonly filter: Schema.Struct<{
            readonly query: Schema.String;
            readonly tags: Schema.$Array<Schema.NonEmptyString>;
            readonly match: Schema.Literals<readonly ["any", "all"]>;
            readonly awaitingOnly: Schema.Boolean;
            readonly missingIsrcOnly: Schema.optionalKey<Schema.Boolean>;
        }>;
    }>, Schema.Struct<{
        readonly kind: Schema.Literal<"playlist">;
        readonly filter: Schema.Struct<{
            readonly query: Schema.String;
            readonly tags: Schema.$Array<Schema.NonEmptyString>;
            readonly match: Schema.Literals<readonly ["any", "all"]>;
            readonly dynamicOnly: Schema.Boolean;
        }>;
    }>, Schema.Struct<{
        readonly kind: Schema.Literal<"tape">;
        readonly filter: Schema.Struct<{
            readonly query: Schema.String;
            readonly tags: Schema.$Array<Schema.NonEmptyString>;
            readonly match: Schema.Literals<readonly ["any", "all"]>;
            readonly showId: Schema.NullOr<Schema.refine<Uuid<Show>, Schema.String>>;
            readonly unpublishedOnly: Schema.Boolean;
        }>;
    }>, Schema.Struct<{
        readonly kind: Schema.Literal<"show">;
        readonly filter: Schema.Struct<{
            readonly query: Schema.String;
            readonly tags: Schema.$Array<Schema.NonEmptyString>;
            readonly match: Schema.Literals<readonly ["any", "all"]>;
            readonly noBackupOnly: Schema.Boolean;
        }>;
    }>]>;
    readonly visibility: Schema.Literals<readonly ["station", "personal"]>;
    readonly slug: Schema.optionalKey<Schema.refine<import("../../types/src/index.js").Slug<SavedView>, Schema.String>>;
}>>, never, Schema.toCodecJson<Schema.Struct<{
    readonly createdAt: Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>;
    readonly updatedAt: Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>;
    readonly deletedAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>>>;
    readonly id: Schema.refine<Uuid<SavedView>, Schema.String>;
    readonly stationId: Schema.refine<Uuid<import("../../db/src/index.js").Station>, Schema.String>;
    readonly name: Schema.NonEmptyString;
    readonly slug: Schema.refine<import("../../types/src/index.js").Slug<SavedView>, Schema.String>;
    readonly kind: Schema.Literals<readonly ["track", "playlist", "tape", "show"]>;
    readonly definition: Schema.Union<readonly [Schema.Struct<{
        readonly kind: Schema.Literal<"track">;
        readonly filter: Schema.Struct<{
            readonly query: Schema.String;
            readonly tags: Schema.$Array<Schema.NonEmptyString>;
            readonly match: Schema.Literals<readonly ["any", "all"]>;
            readonly awaitingOnly: Schema.Boolean;
            readonly missingIsrcOnly: Schema.optionalKey<Schema.Boolean>;
        }>;
    }>, Schema.Struct<{
        readonly kind: Schema.Literal<"playlist">;
        readonly filter: Schema.Struct<{
            readonly query: Schema.String;
            readonly tags: Schema.$Array<Schema.NonEmptyString>;
            readonly match: Schema.Literals<readonly ["any", "all"]>;
            readonly dynamicOnly: Schema.Boolean;
        }>;
    }>, Schema.Struct<{
        readonly kind: Schema.Literal<"tape">;
        readonly filter: Schema.Struct<{
            readonly query: Schema.String;
            readonly tags: Schema.$Array<Schema.NonEmptyString>;
            readonly match: Schema.Literals<readonly ["any", "all"]>;
            readonly showId: Schema.NullOr<Schema.refine<Uuid<Show>, Schema.String>>;
            readonly unpublishedOnly: Schema.Boolean;
        }>;
    }>, Schema.Struct<{
        readonly kind: Schema.Literal<"show">;
        readonly filter: Schema.Struct<{
            readonly query: Schema.String;
            readonly tags: Schema.$Array<Schema.NonEmptyString>;
            readonly match: Schema.Literals<readonly ["any", "all"]>;
            readonly noBackupOnly: Schema.Boolean;
        }>;
    }>]>;
    readonly visibility: Schema.Literals<readonly ["station", "personal"]>;
    readonly position: Schema.Finite;
    readonly createdBy: Schema.optionalKey<Schema.NullishOr<Schema.refine<MemberId, Schema.String>>>;
}>>, Schema.toCodecJson<Schema.decodeTo<Schema.Codec<import("./errors.js").Conflict, {
    readonly _tag: "Conflict";
    readonly reason: "audienceImportChanged" | "audiencePlatformOverlaps" | "builtInRoleImmutable" | "historyImportNotApplied" | "historyImportNotInReview" | "historyImportRunning" | "historyImportUnanswered" | "importFileMalformed" | "importRunOpen" | "lastOwner" | "noAudioToSegment" | "oauthClientRegistrationRefused" | "playNotMatched" | "retentionItemPurged" | "roleInUse" | "roleNameTaken" | "royaltyImportRunning" | "royaltyPeriodAlreadyFiled" | "royaltySurveyRunning" | "royaltyTransitionRefused" | "secretAlreadyIssued" | "sourceKeyExists" | "tokenAlreadyRotated" | "tokenExpired" | "trackNotMatched" | "viewSlugTaken";
}, never, never>, Schema.$Record<Schema.String, Schema.Unknown>, never, never> | Schema.decodeTo<Schema.Codec<import("./errors.js").Forbidden, {
    readonly _tag: "Forbidden";
}, never, never>, Schema.$Record<Schema.String, Schema.Unknown>, never, never> | Schema.decodeTo<Schema.Codec<import("./errors.js").NotFound, {
    readonly _tag: "NotFound";
}, never, never>, Schema.$Record<Schema.String, Schema.Unknown>, never, never> | Schema.decodeTo<Schema.Codec<import("./errors.js").StationReadOnly, {
    readonly _tag: "StationReadOnly";
    readonly reason: string;
}, never, never>, Schema.$Record<Schema.String, Schema.Unknown>, never, never> | Schema.decodeTo<Schema.Codec<import("./errors.js").Unauthorized, {
    readonly _tag: "Unauthorized";
}, never, never>, Schema.$Record<Schema.String, Schema.Unknown>, never, never>>, never, never> | HttpApiEndpoint.HttpApiEndpoint<"list", "GET", "/api/v1/views", never, Schema.toCodecStringTree<Schema.Struct<{
    limit: Schema.optional<Schema.decodeTo<Schema.Number, Schema.String, never, never>>;
    cursor: Schema.optional<Schema.refine<import("../../types/src/index.js").PageCursor, Schema.String>>;
    q: Schema.optional<Schema.String>;
    sort: Schema.optional<Schema.refine<readonly import("./list-resource.js").SortKey<"createdAt" | "name" | "position" | "updatedAt">[], Schema.decodeTo<Schema.$Array<Schema.String>, Schema.Union<readonly [Schema.String, Schema.$Array<Schema.String>]>, never, never>>>;
    expand: Schema.optional<Schema.refine<readonly never[], Schema.decodeTo<Schema.$Array<Schema.String>, Schema.Union<readonly [Schema.String, Schema.$Array<Schema.String>]>, never, never>>>;
    fields: Schema.optional<Schema.refine<readonly ("createdAt" | "createdBy" | "definition" | "deletedAt" | "id" | "kind" | "name" | "position" | "slug" | "stationId" | "updatedAt" | "visibility")[], Schema.decodeTo<Schema.$Array<Schema.String>, Schema.Union<readonly [Schema.String, Schema.$Array<Schema.String>]>, never, never>>>;
    since: Schema.optional<Schema.compose<Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>, Schema.String>>;
    kind: Schema.optional<Schema.Literals<readonly ["track", "playlist", "tape", "show"]>>;
}>>, never, never, Schema.toCodecJson<Schema.Union<readonly [Schema.Struct<{
    readonly items: Schema.$Array<Schema.Struct<{
        readonly id: Schema.refine<Uuid<SavedView>, Schema.String>;
    } & import("./list-resource.js").OptionalFields<{
        readonly createdAt: Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>;
        readonly updatedAt: Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>;
        readonly deletedAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>>>;
        readonly stationId: Schema.refine<Uuid<import("../../db/src/index.js").Station>, Schema.String>;
        readonly name: Schema.NonEmptyString;
        readonly slug: Schema.refine<import("../../types/src/index.js").Slug<SavedView>, Schema.String>;
        readonly kind: Schema.Literals<readonly ["track", "playlist", "tape", "show"]>;
        readonly definition: Schema.Union<readonly [Schema.Struct<{
            readonly kind: Schema.Literal<"track">;
            readonly filter: Schema.Struct<{
                readonly query: Schema.String;
                readonly tags: Schema.$Array<Schema.NonEmptyString>;
                readonly match: Schema.Literals<readonly ["any", "all"]>;
                readonly awaitingOnly: Schema.Boolean;
                readonly missingIsrcOnly: Schema.optionalKey<Schema.Boolean>;
            }>;
        }>, Schema.Struct<{
            readonly kind: Schema.Literal<"playlist">;
            readonly filter: Schema.Struct<{
                readonly query: Schema.String;
                readonly tags: Schema.$Array<Schema.NonEmptyString>;
                readonly match: Schema.Literals<readonly ["any", "all"]>;
                readonly dynamicOnly: Schema.Boolean;
            }>;
        }>, Schema.Struct<{
            readonly kind: Schema.Literal<"tape">;
            readonly filter: Schema.Struct<{
                readonly query: Schema.String;
                readonly tags: Schema.$Array<Schema.NonEmptyString>;
                readonly match: Schema.Literals<readonly ["any", "all"]>;
                readonly showId: Schema.NullOr<Schema.refine<Uuid<Show>, Schema.String>>;
                readonly unpublishedOnly: Schema.Boolean;
            }>;
        }>, Schema.Struct<{
            readonly kind: Schema.Literal<"show">;
            readonly filter: Schema.Struct<{
                readonly query: Schema.String;
                readonly tags: Schema.$Array<Schema.NonEmptyString>;
                readonly match: Schema.Literals<readonly ["any", "all"]>;
                readonly noBackupOnly: Schema.Boolean;
            }>;
        }>]>;
        readonly visibility: Schema.Literals<readonly ["station", "personal"]>;
        readonly position: Schema.Finite;
        readonly createdBy: Schema.optionalKey<Schema.NullishOr<Schema.refine<MemberId, Schema.String>>>;
    }> & import("./list-resource.js").RelationFields<{}>>>;
    readonly nextCursor: Schema.NullOr<Schema.refine<import("../../types/src/index.js").PageCursor, Schema.String>>;
    readonly fields: Schema.$Array<Schema.Literals<readonly ("createdAt" | "createdBy" | "definition" | "deletedAt" | "id" | "kind" | "name" | "position" | "slug" | "stationId" | "updatedAt" | "visibility")[]>>;
}>, Schema.Struct<{
    readonly items: Schema.$Array<Schema.Struct<{
        readonly createdAt: Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>;
        readonly updatedAt: Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>;
        readonly deletedAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>>>;
        readonly id: Schema.refine<Uuid<SavedView>, Schema.String>;
        readonly stationId: Schema.refine<Uuid<import("../../db/src/index.js").Station>, Schema.String>;
        readonly name: Schema.NonEmptyString;
        readonly slug: Schema.refine<import("../../types/src/index.js").Slug<SavedView>, Schema.String>;
        readonly kind: Schema.Literals<readonly ["track", "playlist", "tape", "show"]>;
        readonly definition: Schema.Union<readonly [Schema.Struct<{
            readonly kind: Schema.Literal<"track">;
            readonly filter: Schema.Struct<{
                readonly query: Schema.String;
                readonly tags: Schema.$Array<Schema.NonEmptyString>;
                readonly match: Schema.Literals<readonly ["any", "all"]>;
                readonly awaitingOnly: Schema.Boolean;
                readonly missingIsrcOnly: Schema.optionalKey<Schema.Boolean>;
            }>;
        }>, Schema.Struct<{
            readonly kind: Schema.Literal<"playlist">;
            readonly filter: Schema.Struct<{
                readonly query: Schema.String;
                readonly tags: Schema.$Array<Schema.NonEmptyString>;
                readonly match: Schema.Literals<readonly ["any", "all"]>;
                readonly dynamicOnly: Schema.Boolean;
            }>;
        }>, Schema.Struct<{
            readonly kind: Schema.Literal<"tape">;
            readonly filter: Schema.Struct<{
                readonly query: Schema.String;
                readonly tags: Schema.$Array<Schema.NonEmptyString>;
                readonly match: Schema.Literals<readonly ["any", "all"]>;
                readonly showId: Schema.NullOr<Schema.refine<Uuid<Show>, Schema.String>>;
                readonly unpublishedOnly: Schema.Boolean;
            }>;
        }>, Schema.Struct<{
            readonly kind: Schema.Literal<"show">;
            readonly filter: Schema.Struct<{
                readonly query: Schema.String;
                readonly tags: Schema.$Array<Schema.NonEmptyString>;
                readonly match: Schema.Literals<readonly ["any", "all"]>;
                readonly noBackupOnly: Schema.Boolean;
            }>;
        }>]>;
        readonly visibility: Schema.Literals<readonly ["station", "personal"]>;
        readonly position: Schema.Finite;
        readonly createdBy: Schema.optionalKey<Schema.NullishOr<Schema.refine<MemberId, Schema.String>>>;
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
}, never, never>, Schema.$Record<Schema.String, Schema.Unknown>, never, never>>, never, never> | HttpApiEndpoint.HttpApiEndpoint<"remove", "DELETE", "/api/v1/views/:viewId", Schema.toCodecStringTree<Schema.Struct<{
    viewId: Schema.refine<Uuid<SavedView>, Schema.String>;
}>>, never, never, never, Schema.toCodecJson<HttpApiSchema.NoContent>, Schema.toCodecJson<Schema.decodeTo<Schema.Codec<import("./errors.js").Forbidden, {
    readonly _tag: "Forbidden";
}, never, never>, Schema.$Record<Schema.String, Schema.Unknown>, never, never> | Schema.decodeTo<Schema.Codec<import("./errors.js").NotFound, {
    readonly _tag: "NotFound";
}, never, never>, Schema.$Record<Schema.String, Schema.Unknown>, never, never> | Schema.decodeTo<Schema.Codec<import("./errors.js").StationReadOnly, {
    readonly _tag: "StationReadOnly";
    readonly reason: string;
}, never, never>, Schema.$Record<Schema.String, Schema.Unknown>, never, never> | Schema.decodeTo<Schema.Codec<import("./errors.js").Unauthorized, {
    readonly _tag: "Unauthorized";
}, never, never>, Schema.$Record<Schema.String, Schema.Unknown>, never, never>>, never, never> | HttpApiEndpoint.HttpApiEndpoint<"update", "PATCH", "/api/v1/views/:viewId", Schema.toCodecStringTree<Schema.Struct<{
    viewId: Schema.refine<Uuid<SavedView>, Schema.String>;
}>>, never, Schema.toCodecJson<Schema.Struct<{
    readonly name: Schema.optionalKey<Schema.NonEmptyString>;
    readonly slug: Schema.optionalKey<Schema.refine<import("../../types/src/index.js").Slug<SavedView>, Schema.String>>;
    readonly definition: Schema.optionalKey<Schema.Union<readonly [Schema.Struct<{
        readonly kind: Schema.Literal<"track">;
        readonly filter: Schema.Struct<{
            readonly query: Schema.String;
            readonly tags: Schema.$Array<Schema.NonEmptyString>;
            readonly match: Schema.Literals<readonly ["any", "all"]>;
            readonly awaitingOnly: Schema.Boolean;
            readonly missingIsrcOnly: Schema.optionalKey<Schema.Boolean>;
        }>;
    }>, Schema.Struct<{
        readonly kind: Schema.Literal<"playlist">;
        readonly filter: Schema.Struct<{
            readonly query: Schema.String;
            readonly tags: Schema.$Array<Schema.NonEmptyString>;
            readonly match: Schema.Literals<readonly ["any", "all"]>;
            readonly dynamicOnly: Schema.Boolean;
        }>;
    }>, Schema.Struct<{
        readonly kind: Schema.Literal<"tape">;
        readonly filter: Schema.Struct<{
            readonly query: Schema.String;
            readonly tags: Schema.$Array<Schema.NonEmptyString>;
            readonly match: Schema.Literals<readonly ["any", "all"]>;
            readonly showId: Schema.NullOr<Schema.refine<Uuid<Show>, Schema.String>>;
            readonly unpublishedOnly: Schema.Boolean;
        }>;
    }>, Schema.Struct<{
        readonly kind: Schema.Literal<"show">;
        readonly filter: Schema.Struct<{
            readonly query: Schema.String;
            readonly tags: Schema.$Array<Schema.NonEmptyString>;
            readonly match: Schema.Literals<readonly ["any", "all"]>;
            readonly noBackupOnly: Schema.Boolean;
        }>;
    }>]>>;
    readonly position: Schema.optionalKey<Schema.Finite>;
}>>, never, Schema.toCodecJson<Schema.Struct<{
    readonly createdAt: Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>;
    readonly updatedAt: Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>;
    readonly deletedAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>>>;
    readonly id: Schema.refine<Uuid<SavedView>, Schema.String>;
    readonly stationId: Schema.refine<Uuid<import("../../db/src/index.js").Station>, Schema.String>;
    readonly name: Schema.NonEmptyString;
    readonly slug: Schema.refine<import("../../types/src/index.js").Slug<SavedView>, Schema.String>;
    readonly kind: Schema.Literals<readonly ["track", "playlist", "tape", "show"]>;
    readonly definition: Schema.Union<readonly [Schema.Struct<{
        readonly kind: Schema.Literal<"track">;
        readonly filter: Schema.Struct<{
            readonly query: Schema.String;
            readonly tags: Schema.$Array<Schema.NonEmptyString>;
            readonly match: Schema.Literals<readonly ["any", "all"]>;
            readonly awaitingOnly: Schema.Boolean;
            readonly missingIsrcOnly: Schema.optionalKey<Schema.Boolean>;
        }>;
    }>, Schema.Struct<{
        readonly kind: Schema.Literal<"playlist">;
        readonly filter: Schema.Struct<{
            readonly query: Schema.String;
            readonly tags: Schema.$Array<Schema.NonEmptyString>;
            readonly match: Schema.Literals<readonly ["any", "all"]>;
            readonly dynamicOnly: Schema.Boolean;
        }>;
    }>, Schema.Struct<{
        readonly kind: Schema.Literal<"tape">;
        readonly filter: Schema.Struct<{
            readonly query: Schema.String;
            readonly tags: Schema.$Array<Schema.NonEmptyString>;
            readonly match: Schema.Literals<readonly ["any", "all"]>;
            readonly showId: Schema.NullOr<Schema.refine<Uuid<Show>, Schema.String>>;
            readonly unpublishedOnly: Schema.Boolean;
        }>;
    }>, Schema.Struct<{
        readonly kind: Schema.Literal<"show">;
        readonly filter: Schema.Struct<{
            readonly query: Schema.String;
            readonly tags: Schema.$Array<Schema.NonEmptyString>;
            readonly match: Schema.Literals<readonly ["any", "all"]>;
            readonly noBackupOnly: Schema.Boolean;
        }>;
    }>]>;
    readonly visibility: Schema.Literals<readonly ["station", "personal"]>;
    readonly position: Schema.Finite;
    readonly createdBy: Schema.optionalKey<Schema.NullishOr<Schema.refine<MemberId, Schema.String>>>;
}>>, Schema.toCodecJson<Schema.decodeTo<Schema.Codec<import("./errors.js").BadRequest, {
    readonly _tag: "BadRequest";
    readonly reason: "boundUnreadable" | "creditHeldByTrack" | "cursorDisagreesWithQuery" | "cursorMalformed" | "historyFileEmpty" | "notFilterable" | "notSortable" | "periodIncomplete" | "periodInverted" | "periodTooLong" | "preferenceMalformed" | "royaltyEmailNotAllowed" | "royaltyTransportNotOffered" | "royaltyTransportNotTestable" | "spanTooLong" | "unknownView" | "viewKindImmutable";
}, never, never>, Schema.$Record<Schema.String, Schema.Unknown>, never, never> | Schema.decodeTo<Schema.Codec<import("./errors.js").Conflict, {
    readonly _tag: "Conflict";
    readonly reason: "audienceImportChanged" | "audiencePlatformOverlaps" | "builtInRoleImmutable" | "historyImportNotApplied" | "historyImportNotInReview" | "historyImportRunning" | "historyImportUnanswered" | "importFileMalformed" | "importRunOpen" | "lastOwner" | "noAudioToSegment" | "oauthClientRegistrationRefused" | "playNotMatched" | "retentionItemPurged" | "roleInUse" | "roleNameTaken" | "royaltyImportRunning" | "royaltyPeriodAlreadyFiled" | "royaltySurveyRunning" | "royaltyTransitionRefused" | "secretAlreadyIssued" | "sourceKeyExists" | "tokenAlreadyRotated" | "tokenExpired" | "trackNotMatched" | "viewSlugTaken";
}, never, never>, Schema.$Record<Schema.String, Schema.Unknown>, never, never> | Schema.decodeTo<Schema.Codec<import("./errors.js").Forbidden, {
    readonly _tag: "Forbidden";
}, never, never>, Schema.$Record<Schema.String, Schema.Unknown>, never, never> | Schema.decodeTo<Schema.Codec<import("./errors.js").NotFound, {
    readonly _tag: "NotFound";
}, never, never>, Schema.$Record<Schema.String, Schema.Unknown>, never, never> | Schema.decodeTo<Schema.Codec<import("./errors.js").StationReadOnly, {
    readonly _tag: "StationReadOnly";
    readonly reason: string;
}, never, never>, Schema.$Record<Schema.String, Schema.Unknown>, never, never> | Schema.decodeTo<Schema.Codec<import("./errors.js").Unauthorized, {
    readonly _tag: "Unauthorized";
}, never, never>, Schema.$Record<Schema.String, Schema.Unknown>, never, never>>, never, never>, false> | HttpApiGroup.HttpApiGroup<"webhooks", HttpApiEndpoint.HttpApiEndpoint<"create", "POST", "/api/v1/webhooks", never, never, Schema.toCodecJson<Schema.Struct<{
    readonly url: Schema.refine<import("../../types/src/index.js").Url, Schema.String>;
    readonly events: Schema.$Array<Schema.Literals<readonly ["play.started", "play.ended", "air.live", "air.backup", "air.off", "airing.started", "airing.ended", "recording.created", "recording.published", "track.ready", "track.failed", "schedule.changed", "show.changed", "playlist.changed", "team.changed"]>>;
    readonly enabled: Schema.optionalKey<Schema.Boolean>;
    readonly description: Schema.optionalKey<Schema.NullOr<Schema.String>>;
}>>, never, Schema.toCodecJson<Schema.Struct<{
    readonly webhook: Schema.Struct<{
        readonly createdAt: Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>;
        readonly updatedAt: Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>;
        readonly deletedAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>>>;
        readonly id: Schema.refine<Uuid<import("../../db/src/index.js").Webhook>, Schema.String>;
        readonly url: Schema.refine<import("../../types/src/index.js").Url, Schema.String>;
        readonly events: Schema.$Array<Schema.Literals<readonly ["play.started", "play.ended", "air.live", "air.backup", "air.off", "airing.started", "airing.ended", "recording.created", "recording.published", "track.ready", "track.failed", "schedule.changed", "show.changed", "playlist.changed", "team.changed"]>>;
        readonly enabled: Schema.Boolean;
        readonly description: Schema.optionalKey<Schema.NullishOr<Schema.String>>;
        readonly consecutiveFailures: Schema.Number;
        readonly disabledAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>>>;
    }>;
    readonly secret: Schema.refine<import("../../types/src/index.js").Secret<"webhookSecret">, Schema.NonEmptyString>;
}>>, Schema.toCodecJson<Schema.decodeTo<Schema.Codec<import("./errors.js").Conflict, {
    readonly _tag: "Conflict";
    readonly reason: "audienceImportChanged" | "audiencePlatformOverlaps" | "builtInRoleImmutable" | "historyImportNotApplied" | "historyImportNotInReview" | "historyImportRunning" | "historyImportUnanswered" | "importFileMalformed" | "importRunOpen" | "lastOwner" | "noAudioToSegment" | "oauthClientRegistrationRefused" | "playNotMatched" | "retentionItemPurged" | "roleInUse" | "roleNameTaken" | "royaltyImportRunning" | "royaltyPeriodAlreadyFiled" | "royaltySurveyRunning" | "royaltyTransitionRefused" | "secretAlreadyIssued" | "sourceKeyExists" | "tokenAlreadyRotated" | "tokenExpired" | "trackNotMatched" | "viewSlugTaken";
}, never, never>, Schema.$Record<Schema.String, Schema.Unknown>, never, never> | Schema.decodeTo<Schema.Codec<import("./errors.js").Forbidden, {
    readonly _tag: "Forbidden";
}, never, never>, Schema.$Record<Schema.String, Schema.Unknown>, never, never> | Schema.decodeTo<Schema.Codec<import("./errors.js").NotFound, {
    readonly _tag: "NotFound";
}, never, never>, Schema.$Record<Schema.String, Schema.Unknown>, never, never> | Schema.decodeTo<Schema.Codec<import("./errors.js").PlanLimitReached, {
    readonly _tag: "PlanLimitReached";
    readonly key: "archiveBytes" | "archiveRetentionDays" | "auditHorizonDays" | "developerApi" | "libraryBytes" | "listenerHours" | "seats" | "stations" | "whiteLabelEmbed";
    readonly bound: number;
    readonly used: number;
    readonly unit: "bytes" | "count" | "days" | "hours" | "switch";
    readonly reason: string;
}, never, never>, Schema.$Record<Schema.String, Schema.Unknown>, never, never> | Schema.decodeTo<Schema.Codec<import("./errors.js").StationReadOnly, {
    readonly _tag: "StationReadOnly";
    readonly reason: string;
}, never, never>, Schema.$Record<Schema.String, Schema.Unknown>, never, never> | Schema.decodeTo<Schema.Codec<import("./errors.js").Unauthorized, {
    readonly _tag: "Unauthorized";
}, never, never>, Schema.$Record<Schema.String, Schema.Unknown>, never, never>>, never, never> | HttpApiEndpoint.HttpApiEndpoint<"deliveries", "GET", "/api/v1/webhooks/:webhookId/deliveries", Schema.toCodecStringTree<Schema.Struct<{
    webhookId: Schema.refine<Uuid<import("../../db/src/index.js").Webhook>, Schema.String>;
}>>, Schema.toCodecStringTree<Schema.Struct<{
    limit: Schema.optional<Schema.decodeTo<Schema.Number, Schema.String, never, never>>;
    cursor: Schema.optional<Schema.refine<import("../../types/src/index.js").PageCursor, Schema.String>>;
    q: Schema.optional<Schema.String>;
    sort: Schema.optional<Schema.refine<readonly import("./list-resource.js").SortKey<"attempt" | "createdAt">[], Schema.decodeTo<Schema.$Array<Schema.String>, Schema.Union<readonly [Schema.String, Schema.$Array<Schema.String>]>, never, never>>>;
    expand: Schema.optional<Schema.refine<readonly never[], Schema.decodeTo<Schema.$Array<Schema.String>, Schema.Union<readonly [Schema.String, Schema.$Array<Schema.String>]>, never, never>>>;
    fields: Schema.optional<Schema.refine<readonly ("attempt" | "createdAt" | "deliveredAt" | "error" | "eventBody" | "eventId" | "eventName" | "id" | "nextAttemptAt" | "responseStatus" | "status" | "webhookId")[], Schema.decodeTo<Schema.$Array<Schema.String>, Schema.Union<readonly [Schema.String, Schema.$Array<Schema.String>]>, never, never>>>;
}>>, never, never, Schema.toCodecJson<Schema.Union<readonly [Schema.Struct<{
    readonly items: Schema.$Array<Schema.Struct<{
        readonly id: Schema.refine<Uuid<import("../../db/src/index.js").WebhookDelivery>, Schema.String>;
    } & import("./list-resource.js").OptionalFields<{
        readonly webhookId: Schema.refine<Uuid<import("../../db/src/index.js").Webhook>, Schema.String>;
        readonly eventId: Schema.Union<readonly [Schema.refine<import("../../aux/src/index.js").AuxEventId, Schema.String>, Schema.refine<import("../../db/src/index.js").WebhookTestEventId, Schema.String>]>;
        readonly eventName: Schema.Union<readonly [Schema.Literals<readonly ["play.started", "play.ended", "air.live", "air.backup", "air.off", "airing.started", "airing.ended", "recording.created", "recording.published", "track.ready", "track.failed", "schedule.changed", "show.changed", "playlist.changed", "team.changed"]>, Schema.Literal<"test">, Schema.refine<import("../../db/src/index.js").UnrecognisedEventName, Schema.String>]>;
        readonly eventBody: Schema.String;
        readonly attempt: Schema.Number;
        readonly status: Schema.Literals<readonly ["pending", "delivered", "failed"]>;
        readonly responseStatus: Schema.optionalKey<Schema.NullishOr<Schema.Number>>;
        readonly error: Schema.optionalKey<Schema.NullishOr<Schema.String>>;
        readonly nextAttemptAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>>>;
        readonly deliveredAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>>>;
        readonly createdAt: Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>;
    }> & import("./list-resource.js").RelationFields<{}>>>;
    readonly nextCursor: Schema.NullOr<Schema.refine<import("../../types/src/index.js").PageCursor, Schema.String>>;
    readonly fields: Schema.$Array<Schema.Literals<readonly ("attempt" | "createdAt" | "deliveredAt" | "error" | "eventBody" | "eventId" | "eventName" | "id" | "nextAttemptAt" | "responseStatus" | "status" | "webhookId")[]>>;
}>, Schema.Struct<{
    readonly items: Schema.$Array<Schema.Struct<{
        readonly id: Schema.refine<Uuid<import("../../db/src/index.js").WebhookDelivery>, Schema.String>;
        readonly webhookId: Schema.refine<Uuid<import("../../db/src/index.js").Webhook>, Schema.String>;
        readonly eventId: Schema.Union<readonly [Schema.refine<import("../../aux/src/index.js").AuxEventId, Schema.String>, Schema.refine<import("../../db/src/index.js").WebhookTestEventId, Schema.String>]>;
        readonly eventName: Schema.Union<readonly [Schema.Literals<readonly ["play.started", "play.ended", "air.live", "air.backup", "air.off", "airing.started", "airing.ended", "recording.created", "recording.published", "track.ready", "track.failed", "schedule.changed", "show.changed", "playlist.changed", "team.changed"]>, Schema.Literal<"test">, Schema.refine<import("../../db/src/index.js").UnrecognisedEventName, Schema.String>]>;
        readonly eventBody: Schema.String;
        readonly attempt: Schema.Number;
        readonly status: Schema.Literals<readonly ["pending", "delivered", "failed"]>;
        readonly responseStatus: Schema.optionalKey<Schema.NullishOr<Schema.Number>>;
        readonly error: Schema.optionalKey<Schema.NullishOr<Schema.String>>;
        readonly nextAttemptAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>>>;
        readonly deliveredAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>>>;
        readonly createdAt: Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>;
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
}, never, never>, Schema.$Record<Schema.String, Schema.Unknown>, never, never>>, never, never> | HttpApiEndpoint.HttpApiEndpoint<"get", "GET", "/api/v1/webhooks/:webhookId", Schema.toCodecStringTree<Schema.Struct<{
    webhookId: Schema.refine<Uuid<import("../../db/src/index.js").Webhook>, Schema.String>;
}>>, never, never, never, Schema.toCodecJson<Schema.Struct<{
    readonly createdAt: Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>;
    readonly updatedAt: Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>;
    readonly deletedAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>>>;
    readonly id: Schema.refine<Uuid<import("../../db/src/index.js").Webhook>, Schema.String>;
    readonly url: Schema.refine<import("../../types/src/index.js").Url, Schema.String>;
    readonly events: Schema.$Array<Schema.Literals<readonly ["play.started", "play.ended", "air.live", "air.backup", "air.off", "airing.started", "airing.ended", "recording.created", "recording.published", "track.ready", "track.failed", "schedule.changed", "show.changed", "playlist.changed", "team.changed"]>>;
    readonly enabled: Schema.Boolean;
    readonly description: Schema.optionalKey<Schema.NullishOr<Schema.String>>;
    readonly consecutiveFailures: Schema.Number;
    readonly disabledAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>>>;
}>>, Schema.toCodecJson<Schema.decodeTo<Schema.Codec<import("./errors.js").Forbidden, {
    readonly _tag: "Forbidden";
}, never, never>, Schema.$Record<Schema.String, Schema.Unknown>, never, never> | Schema.decodeTo<Schema.Codec<import("./errors.js").NotFound, {
    readonly _tag: "NotFound";
}, never, never>, Schema.$Record<Schema.String, Schema.Unknown>, never, never> | Schema.decodeTo<Schema.Codec<import("./errors.js").Unauthorized, {
    readonly _tag: "Unauthorized";
}, never, never>, Schema.$Record<Schema.String, Schema.Unknown>, never, never>>, never, never> | HttpApiEndpoint.HttpApiEndpoint<"list", "GET", "/api/v1/webhooks", never, Schema.toCodecStringTree<Schema.Struct<{
    limit: Schema.optional<Schema.decodeTo<Schema.Number, Schema.String, never, never>>;
    cursor: Schema.optional<Schema.refine<import("../../types/src/index.js").PageCursor, Schema.String>>;
    q: Schema.optional<Schema.String>;
    sort: Schema.optional<Schema.refine<readonly import("./list-resource.js").SortKey<"createdAt" | "updatedAt" | "url">[], Schema.decodeTo<Schema.$Array<Schema.String>, Schema.Union<readonly [Schema.String, Schema.$Array<Schema.String>]>, never, never>>>;
    expand: Schema.optional<Schema.refine<readonly never[], Schema.decodeTo<Schema.$Array<Schema.String>, Schema.Union<readonly [Schema.String, Schema.$Array<Schema.String>]>, never, never>>>;
    fields: Schema.optional<Schema.refine<readonly ("consecutiveFailures" | "createdAt" | "deletedAt" | "description" | "disabledAt" | "enabled" | "events" | "id" | "updatedAt" | "url")[], Schema.decodeTo<Schema.$Array<Schema.String>, Schema.Union<readonly [Schema.String, Schema.$Array<Schema.String>]>, never, never>>>;
}>>, never, never, Schema.toCodecJson<Schema.Union<readonly [Schema.Struct<{
    readonly items: Schema.$Array<Schema.Struct<{
        readonly id: Schema.refine<Uuid<import("../../db/src/index.js").Webhook>, Schema.String>;
    } & import("./list-resource.js").OptionalFields<{
        readonly createdAt: Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>;
        readonly updatedAt: Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>;
        readonly deletedAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>>>;
        readonly url: Schema.refine<import("../../types/src/index.js").Url, Schema.String>;
        readonly events: Schema.$Array<Schema.Literals<readonly ["play.started", "play.ended", "air.live", "air.backup", "air.off", "airing.started", "airing.ended", "recording.created", "recording.published", "track.ready", "track.failed", "schedule.changed", "show.changed", "playlist.changed", "team.changed"]>>;
        readonly enabled: Schema.Boolean;
        readonly description: Schema.optionalKey<Schema.NullishOr<Schema.String>>;
        readonly consecutiveFailures: Schema.Number;
        readonly disabledAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>>>;
    }> & import("./list-resource.js").RelationFields<{}>>>;
    readonly nextCursor: Schema.NullOr<Schema.refine<import("../../types/src/index.js").PageCursor, Schema.String>>;
    readonly fields: Schema.$Array<Schema.Literals<readonly ("consecutiveFailures" | "createdAt" | "deletedAt" | "description" | "disabledAt" | "enabled" | "events" | "id" | "updatedAt" | "url")[]>>;
}>, Schema.Struct<{
    readonly items: Schema.$Array<Schema.Struct<{
        readonly createdAt: Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>;
        readonly updatedAt: Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>;
        readonly deletedAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>>>;
        readonly id: Schema.refine<Uuid<import("../../db/src/index.js").Webhook>, Schema.String>;
        readonly url: Schema.refine<import("../../types/src/index.js").Url, Schema.String>;
        readonly events: Schema.$Array<Schema.Literals<readonly ["play.started", "play.ended", "air.live", "air.backup", "air.off", "airing.started", "airing.ended", "recording.created", "recording.published", "track.ready", "track.failed", "schedule.changed", "show.changed", "playlist.changed", "team.changed"]>>;
        readonly enabled: Schema.Boolean;
        readonly description: Schema.optionalKey<Schema.NullishOr<Schema.String>>;
        readonly consecutiveFailures: Schema.Number;
        readonly disabledAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>>>;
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
}, never, never>, Schema.$Record<Schema.String, Schema.Unknown>, never, never>>, never, never> | HttpApiEndpoint.HttpApiEndpoint<"remove", "DELETE", "/api/v1/webhooks/:webhookId", Schema.toCodecStringTree<Schema.Struct<{
    webhookId: Schema.refine<Uuid<import("../../db/src/index.js").Webhook>, Schema.String>;
}>>, never, never, never, Schema.toCodecJson<HttpApiSchema.NoContent>, Schema.toCodecJson<Schema.decodeTo<Schema.Codec<import("./errors.js").Forbidden, {
    readonly _tag: "Forbidden";
}, never, never>, Schema.$Record<Schema.String, Schema.Unknown>, never, never> | Schema.decodeTo<Schema.Codec<import("./errors.js").NotFound, {
    readonly _tag: "NotFound";
}, never, never>, Schema.$Record<Schema.String, Schema.Unknown>, never, never> | Schema.decodeTo<Schema.Codec<import("./errors.js").StationReadOnly, {
    readonly _tag: "StationReadOnly";
    readonly reason: string;
}, never, never>, Schema.$Record<Schema.String, Schema.Unknown>, never, never> | Schema.decodeTo<Schema.Codec<import("./errors.js").Unauthorized, {
    readonly _tag: "Unauthorized";
}, never, never>, Schema.$Record<Schema.String, Schema.Unknown>, never, never>>, never, never> | HttpApiEndpoint.HttpApiEndpoint<"replayDelivery", "POST", "/api/v1/webhooks/:webhookId/deliveries/:deliveryId/replay", Schema.toCodecStringTree<Schema.Struct<{
    webhookId: Schema.refine<Uuid<import("../../db/src/index.js").Webhook>, Schema.String>;
    deliveryId: Schema.refine<Uuid<import("../../db/src/index.js").WebhookDelivery>, Schema.String>;
}>>, never, never, never, Schema.toCodecJson<Schema.Struct<{
    readonly id: Schema.refine<Uuid<import("../../db/src/index.js").WebhookDelivery>, Schema.String>;
    readonly webhookId: Schema.refine<Uuid<import("../../db/src/index.js").Webhook>, Schema.String>;
    readonly eventId: Schema.Union<readonly [Schema.refine<import("../../aux/src/index.js").AuxEventId, Schema.String>, Schema.refine<import("../../db/src/index.js").WebhookTestEventId, Schema.String>]>;
    readonly eventName: Schema.Union<readonly [Schema.Literals<readonly ["play.started", "play.ended", "air.live", "air.backup", "air.off", "airing.started", "airing.ended", "recording.created", "recording.published", "track.ready", "track.failed", "schedule.changed", "show.changed", "playlist.changed", "team.changed"]>, Schema.Literal<"test">, Schema.refine<import("../../db/src/index.js").UnrecognisedEventName, Schema.String>]>;
    readonly eventBody: Schema.String;
    readonly attempt: Schema.Number;
    readonly status: Schema.Literals<readonly ["pending", "delivered", "failed"]>;
    readonly responseStatus: Schema.optionalKey<Schema.NullishOr<Schema.Number>>;
    readonly error: Schema.optionalKey<Schema.NullishOr<Schema.String>>;
    readonly nextAttemptAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>>>;
    readonly deliveredAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>>>;
    readonly createdAt: Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>;
}>>, Schema.toCodecJson<Schema.decodeTo<Schema.Codec<import("./errors.js").Forbidden, {
    readonly _tag: "Forbidden";
}, never, never>, Schema.$Record<Schema.String, Schema.Unknown>, never, never> | Schema.decodeTo<Schema.Codec<import("./errors.js").NotFound, {
    readonly _tag: "NotFound";
}, never, never>, Schema.$Record<Schema.String, Schema.Unknown>, never, never> | Schema.decodeTo<Schema.Codec<import("./errors.js").StationReadOnly, {
    readonly _tag: "StationReadOnly";
    readonly reason: string;
}, never, never>, Schema.$Record<Schema.String, Schema.Unknown>, never, never> | Schema.decodeTo<Schema.Codec<import("./errors.js").Unauthorized, {
    readonly _tag: "Unauthorized";
}, never, never>, Schema.$Record<Schema.String, Schema.Unknown>, never, never>>, never, never> | HttpApiEndpoint.HttpApiEndpoint<"rotateSecret", "POST", "/api/v1/webhooks/:webhookId/rotate-secret", Schema.toCodecStringTree<Schema.Struct<{
    webhookId: Schema.refine<Uuid<import("../../db/src/index.js").Webhook>, Schema.String>;
}>>, never, never, never, Schema.toCodecJson<Schema.Struct<{
    readonly webhook: Schema.Struct<{
        readonly createdAt: Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>;
        readonly updatedAt: Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>;
        readonly deletedAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>>>;
        readonly id: Schema.refine<Uuid<import("../../db/src/index.js").Webhook>, Schema.String>;
        readonly url: Schema.refine<import("../../types/src/index.js").Url, Schema.String>;
        readonly events: Schema.$Array<Schema.Literals<readonly ["play.started", "play.ended", "air.live", "air.backup", "air.off", "airing.started", "airing.ended", "recording.created", "recording.published", "track.ready", "track.failed", "schedule.changed", "show.changed", "playlist.changed", "team.changed"]>>;
        readonly enabled: Schema.Boolean;
        readonly description: Schema.optionalKey<Schema.NullishOr<Schema.String>>;
        readonly consecutiveFailures: Schema.Number;
        readonly disabledAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>>>;
    }>;
    readonly secret: Schema.refine<import("../../types/src/index.js").Secret<"webhookSecret">, Schema.NonEmptyString>;
}>>, Schema.toCodecJson<Schema.decodeTo<Schema.Codec<import("./errors.js").Forbidden, {
    readonly _tag: "Forbidden";
}, never, never>, Schema.$Record<Schema.String, Schema.Unknown>, never, never> | Schema.decodeTo<Schema.Codec<import("./errors.js").NotFound, {
    readonly _tag: "NotFound";
}, never, never>, Schema.$Record<Schema.String, Schema.Unknown>, never, never> | Schema.decodeTo<Schema.Codec<import("./errors.js").StationReadOnly, {
    readonly _tag: "StationReadOnly";
    readonly reason: string;
}, never, never>, Schema.$Record<Schema.String, Schema.Unknown>, never, never> | Schema.decodeTo<Schema.Codec<import("./errors.js").Unauthorized, {
    readonly _tag: "Unauthorized";
}, never, never>, Schema.$Record<Schema.String, Schema.Unknown>, never, never>>, never, never> | HttpApiEndpoint.HttpApiEndpoint<"test", "POST", "/api/v1/webhooks/:webhookId/test", Schema.toCodecStringTree<Schema.Struct<{
    webhookId: Schema.refine<Uuid<import("../../db/src/index.js").Webhook>, Schema.String>;
}>>, never, never, never, Schema.toCodecJson<Schema.Struct<{
    readonly id: Schema.refine<Uuid<import("../../db/src/index.js").WebhookDelivery>, Schema.String>;
    readonly webhookId: Schema.refine<Uuid<import("../../db/src/index.js").Webhook>, Schema.String>;
    readonly eventId: Schema.Union<readonly [Schema.refine<import("../../aux/src/index.js").AuxEventId, Schema.String>, Schema.refine<import("../../db/src/index.js").WebhookTestEventId, Schema.String>]>;
    readonly eventName: Schema.Union<readonly [Schema.Literals<readonly ["play.started", "play.ended", "air.live", "air.backup", "air.off", "airing.started", "airing.ended", "recording.created", "recording.published", "track.ready", "track.failed", "schedule.changed", "show.changed", "playlist.changed", "team.changed"]>, Schema.Literal<"test">, Schema.refine<import("../../db/src/index.js").UnrecognisedEventName, Schema.String>]>;
    readonly eventBody: Schema.String;
    readonly attempt: Schema.Number;
    readonly status: Schema.Literals<readonly ["pending", "delivered", "failed"]>;
    readonly responseStatus: Schema.optionalKey<Schema.NullishOr<Schema.Number>>;
    readonly error: Schema.optionalKey<Schema.NullishOr<Schema.String>>;
    readonly nextAttemptAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>>>;
    readonly deliveredAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>>>;
    readonly createdAt: Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>;
}>>, Schema.toCodecJson<Schema.decodeTo<Schema.Codec<import("./errors.js").Forbidden, {
    readonly _tag: "Forbidden";
}, never, never>, Schema.$Record<Schema.String, Schema.Unknown>, never, never> | Schema.decodeTo<Schema.Codec<import("./errors.js").NotFound, {
    readonly _tag: "NotFound";
}, never, never>, Schema.$Record<Schema.String, Schema.Unknown>, never, never> | Schema.decodeTo<Schema.Codec<import("./errors.js").StationReadOnly, {
    readonly _tag: "StationReadOnly";
    readonly reason: string;
}, never, never>, Schema.$Record<Schema.String, Schema.Unknown>, never, never> | Schema.decodeTo<Schema.Codec<import("./errors.js").Unauthorized, {
    readonly _tag: "Unauthorized";
}, never, never>, Schema.$Record<Schema.String, Schema.Unknown>, never, never>>, never, never> | HttpApiEndpoint.HttpApiEndpoint<"update", "PATCH", "/api/v1/webhooks/:webhookId", Schema.toCodecStringTree<Schema.Struct<{
    webhookId: Schema.refine<Uuid<import("../../db/src/index.js").Webhook>, Schema.String>;
}>>, never, Schema.toCodecJson<Schema.Struct<{
    readonly url: Schema.optionalKey<Schema.refine<import("../../types/src/index.js").Url, Schema.String>>;
    readonly events: Schema.optionalKey<Schema.$Array<Schema.Literals<readonly ["play.started", "play.ended", "air.live", "air.backup", "air.off", "airing.started", "airing.ended", "recording.created", "recording.published", "track.ready", "track.failed", "schedule.changed", "show.changed", "playlist.changed", "team.changed"]>>>;
    readonly enabled: Schema.optionalKey<Schema.Boolean>;
    readonly description: Schema.optionalKey<Schema.NullOr<Schema.String>>;
}>>, never, Schema.toCodecJson<Schema.Struct<{
    readonly createdAt: Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>;
    readonly updatedAt: Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>;
    readonly deletedAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>>>;
    readonly id: Schema.refine<Uuid<import("../../db/src/index.js").Webhook>, Schema.String>;
    readonly url: Schema.refine<import("../../types/src/index.js").Url, Schema.String>;
    readonly events: Schema.$Array<Schema.Literals<readonly ["play.started", "play.ended", "air.live", "air.backup", "air.off", "airing.started", "airing.ended", "recording.created", "recording.published", "track.ready", "track.failed", "schedule.changed", "show.changed", "playlist.changed", "team.changed"]>>;
    readonly enabled: Schema.Boolean;
    readonly description: Schema.optionalKey<Schema.NullishOr<Schema.String>>;
    readonly consecutiveFailures: Schema.Number;
    readonly disabledAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>>>;
}>>, Schema.toCodecJson<Schema.decodeTo<Schema.Codec<import("./errors.js").Conflict, {
    readonly _tag: "Conflict";
    readonly reason: "audienceImportChanged" | "audiencePlatformOverlaps" | "builtInRoleImmutable" | "historyImportNotApplied" | "historyImportNotInReview" | "historyImportRunning" | "historyImportUnanswered" | "importFileMalformed" | "importRunOpen" | "lastOwner" | "noAudioToSegment" | "oauthClientRegistrationRefused" | "playNotMatched" | "retentionItemPurged" | "roleInUse" | "roleNameTaken" | "royaltyImportRunning" | "royaltyPeriodAlreadyFiled" | "royaltySurveyRunning" | "royaltyTransitionRefused" | "secretAlreadyIssued" | "sourceKeyExists" | "tokenAlreadyRotated" | "tokenExpired" | "trackNotMatched" | "viewSlugTaken";
}, never, never>, Schema.$Record<Schema.String, Schema.Unknown>, never, never> | Schema.decodeTo<Schema.Codec<import("./errors.js").Forbidden, {
    readonly _tag: "Forbidden";
}, never, never>, Schema.$Record<Schema.String, Schema.Unknown>, never, never> | Schema.decodeTo<Schema.Codec<import("./errors.js").NotFound, {
    readonly _tag: "NotFound";
}, never, never>, Schema.$Record<Schema.String, Schema.Unknown>, never, never> | Schema.decodeTo<Schema.Codec<import("./errors.js").StationReadOnly, {
    readonly _tag: "StationReadOnly";
    readonly reason: string;
}, never, never>, Schema.$Record<Schema.String, Schema.Unknown>, never, never> | Schema.decodeTo<Schema.Codec<import("./errors.js").Unauthorized, {
    readonly _tag: "Unauthorized";
}, never, never>, Schema.$Record<Schema.String, Schema.Unknown>, never, never>>, never, never>, false>>;
