import { ExternalId, Timestamp } from '../../types/src/index.js';
import { Schema } from 'effect';
import { HttpApiEndpoint, HttpApiGroup, HttpApiSchema } from 'effect/unstable/httpapi';
export declare const TokenKind: readonly ['account', 'app'];
export type TokenKind = (typeof TokenKind)[number];
export declare const TokenExpiryDays: readonly [30, 90, 365];
export declare const tokenExpiryDaysSchema: Schema.NullOr<Schema.Literals<readonly [30, 90, 365]>>;
export declare const tokenSchema: Schema.Struct<{
    readonly id: Schema.refine<ExternalId<"authApiKey">, Schema.NonEmptyString>;
    readonly name: Schema.String;
    readonly kind: Schema.Literals<readonly ["account", "app"]>;
    readonly scopes: Schema.NullOr<Schema.$Record<Schema.String, Schema.$Array<Schema.String>>>;
    readonly publishable: Schema.Boolean;
    readonly expiresAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<Timestamp, Schema.String>>>;
    readonly lastUsedAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<Timestamp, Schema.String>>>;
    readonly createdBy: Schema.refine<ExternalId<"authUser">, Schema.NonEmptyString>;
    readonly createdAt: Schema.refine<Timestamp, Schema.String>;
}>;
export interface Token extends Schema.Struct.Type<typeof tokenSchema.fields> {
}
export declare const tokensResource: {
    name: string;
    item: Schema.Struct<{
        readonly id: Schema.refine<ExternalId<"authApiKey">, Schema.NonEmptyString>;
        readonly name: Schema.String;
        readonly kind: Schema.Literals<readonly ["account", "app"]>;
        readonly scopes: Schema.NullOr<Schema.$Record<Schema.String, Schema.$Array<Schema.String>>>;
        readonly publishable: Schema.Boolean;
        readonly expiresAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<Timestamp, Schema.String>>>;
        readonly lastUsedAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<Timestamp, Schema.String>>>;
        readonly createdBy: Schema.refine<ExternalId<"authUser">, Schema.NonEmptyString>;
        readonly createdAt: Schema.refine<Timestamp, Schema.String>;
    }>;
    key: "id";
    sortable: readonly ["name", "kind", "createdAt", "expiresAt", "lastUsedAt"];
    relations: {};
    fields: readonly ("createdAt" | "createdBy" | "expiresAt" | "id" | "kind" | "lastUsedAt" | "name" | "publishable" | "scopes")[];
    full: Schema.Struct<{
        readonly id: Schema.refine<ExternalId<"authApiKey">, Schema.NonEmptyString>;
        readonly name: Schema.String;
        readonly kind: Schema.Literals<readonly ["account", "app"]>;
        readonly scopes: Schema.NullOr<Schema.$Record<Schema.String, Schema.$Array<Schema.String>>>;
        readonly publishable: Schema.Boolean;
        readonly expiresAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<Timestamp, Schema.String>>>;
        readonly lastUsedAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<Timestamp, Schema.String>>>;
        readonly createdBy: Schema.refine<ExternalId<"authUser">, Schema.NonEmptyString>;
        readonly createdAt: Schema.refine<Timestamp, Schema.String>;
    }>;
    projected: Schema.Struct<{
        readonly id: Schema.refine<ExternalId<"authApiKey">, Schema.NonEmptyString>;
    } & import("./list-resource.js").OptionalFields<{
        readonly name: Schema.String;
        readonly kind: Schema.Literals<readonly ["account", "app"]>;
        readonly scopes: Schema.NullOr<Schema.$Record<Schema.String, Schema.$Array<Schema.String>>>;
        readonly publishable: Schema.Boolean;
        readonly expiresAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<Timestamp, Schema.String>>>;
        readonly lastUsedAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<Timestamp, Schema.String>>>;
        readonly createdBy: Schema.refine<ExternalId<"authUser">, Schema.NonEmptyString>;
        readonly createdAt: Schema.refine<Timestamp, Schema.String>;
    }> & import("./list-resource.js").RelationFields<{}>>;
    listQuery: {
        sort: Schema.optional<Schema.refine<readonly import("./list-resource.js").SortKey<"createdAt" | "expiresAt" | "kind" | "lastUsedAt" | "name">[], Schema.decodeTo<Schema.$Array<Schema.String>, Schema.Union<readonly [Schema.String, Schema.$Array<Schema.String>]>, never, never>>>;
        expand: Schema.optional<Schema.refine<readonly never[], Schema.decodeTo<Schema.$Array<Schema.String>, Schema.Union<readonly [Schema.String, Schema.$Array<Schema.String>]>, never, never>>>;
        fields: Schema.optional<Schema.refine<readonly ("createdAt" | "createdBy" | "expiresAt" | "id" | "kind" | "lastUsedAt" | "name" | "publishable" | "scopes")[], Schema.decodeTo<Schema.$Array<Schema.String>, Schema.Union<readonly [Schema.String, Schema.$Array<Schema.String>]>, never, never>>>;
    };
    extras: {
        sortable: readonly ["name", "kind", "createdAt", "expiresAt", "lastUsedAt"];
        expandable: never[];
        selectable: readonly ("createdAt" | "createdBy" | "expiresAt" | "id" | "kind" | "lastUsedAt" | "name" | "publishable" | "scopes")[];
    };
    query: {
        limit: Schema.optional<Schema.decodeTo<Schema.Number, Schema.String, never, never>>;
        cursor: Schema.optional<Schema.refine<import("../../types/src/index.js").PageCursor, Schema.String>>;
        q: Schema.optional<Schema.String>;
        sort: Schema.optional<Schema.refine<readonly import("./list-resource.js").SortKey<"createdAt" | "expiresAt" | "kind" | "lastUsedAt" | "name">[], Schema.decodeTo<Schema.$Array<Schema.String>, Schema.Union<readonly [Schema.String, Schema.$Array<Schema.String>]>, never, never>>>;
        expand: Schema.optional<Schema.refine<readonly never[], Schema.decodeTo<Schema.$Array<Schema.String>, Schema.Union<readonly [Schema.String, Schema.$Array<Schema.String>]>, never, never>>>;
        fields: Schema.optional<Schema.refine<readonly ("createdAt" | "createdBy" | "expiresAt" | "id" | "kind" | "lastUsedAt" | "name" | "publishable" | "scopes")[], Schema.decodeTo<Schema.$Array<Schema.String>, Schema.Union<readonly [Schema.String, Schema.$Array<Schema.String>]>, never, never>>>;
    };
    success: Schema.Union<readonly [Schema.Struct<{
        readonly items: Schema.$Array<Schema.Struct<{
            readonly id: Schema.refine<ExternalId<"authApiKey">, Schema.NonEmptyString>;
        } & import("./list-resource.js").OptionalFields<{
            readonly name: Schema.String;
            readonly kind: Schema.Literals<readonly ["account", "app"]>;
            readonly scopes: Schema.NullOr<Schema.$Record<Schema.String, Schema.$Array<Schema.String>>>;
            readonly publishable: Schema.Boolean;
            readonly expiresAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<Timestamp, Schema.String>>>;
            readonly lastUsedAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<Timestamp, Schema.String>>>;
            readonly createdBy: Schema.refine<ExternalId<"authUser">, Schema.NonEmptyString>;
            readonly createdAt: Schema.refine<Timestamp, Schema.String>;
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
            readonly expiresAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<Timestamp, Schema.String>>>;
            readonly lastUsedAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<Timestamp, Schema.String>>>;
            readonly createdBy: Schema.refine<ExternalId<"authUser">, Schema.NonEmptyString>;
            readonly createdAt: Schema.refine<Timestamp, Schema.String>;
        }>>;
        readonly nextCursor: Schema.NullOr<Schema.refine<import("../../types/src/index.js").PageCursor, Schema.String>>;
    }>]>;
};
export declare const TOKEN_NAME_MAX_LENGTH = 32;
export declare const tokenMintInputSchema: Schema.Struct<{
    readonly kind: Schema.Literals<readonly ["account", "app"]>;
    readonly name: Schema.NonEmptyString;
    readonly scopes: Schema.optionalKey<Schema.$Record<Schema.String, Schema.$Array<Schema.String>>>;
    readonly publishable: Schema.optionalKey<Schema.Boolean>;
    readonly expiresInDays: Schema.NullOr<Schema.Literals<readonly [30, 90, 365]>>;
}>;
export declare const tokenSecretSchema: Schema.Struct<{
    readonly token: Schema.Struct<{
        readonly id: Schema.refine<ExternalId<"authApiKey">, Schema.NonEmptyString>;
        readonly name: Schema.String;
        readonly kind: Schema.Literals<readonly ["account", "app"]>;
        readonly scopes: Schema.NullOr<Schema.$Record<Schema.String, Schema.$Array<Schema.String>>>;
        readonly publishable: Schema.Boolean;
        readonly expiresAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<Timestamp, Schema.String>>>;
        readonly lastUsedAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<Timestamp, Schema.String>>>;
        readonly createdBy: Schema.refine<ExternalId<"authUser">, Schema.NonEmptyString>;
        readonly createdAt: Schema.refine<Timestamp, Schema.String>;
    }>;
    readonly plaintext: Schema.refine<import("../../types/src/index.js").Secret<"apiToken">, Schema.NonEmptyString>;
}>;
export declare const tokensGroup: HttpApiGroup.HttpApiGroup<"tokens", HttpApiEndpoint.HttpApiEndpoint<"list", "GET", "/tokens", never, Schema.toCodecStringTree<Schema.Struct<{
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
        readonly expiresAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<Timestamp, Schema.String>>>;
        readonly lastUsedAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<Timestamp, Schema.String>>>;
        readonly createdBy: Schema.refine<ExternalId<"authUser">, Schema.NonEmptyString>;
        readonly createdAt: Schema.refine<Timestamp, Schema.String>;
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
        readonly expiresAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<Timestamp, Schema.String>>>;
        readonly lastUsedAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<Timestamp, Schema.String>>>;
        readonly createdBy: Schema.refine<ExternalId<"authUser">, Schema.NonEmptyString>;
        readonly createdAt: Schema.refine<Timestamp, Schema.String>;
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
}, never, never>, Schema.$Record<Schema.String, Schema.Unknown>, never, never>>, never, never> | HttpApiEndpoint.HttpApiEndpoint<"mint", "POST", "/tokens", never, never, Schema.toCodecJson<Schema.Struct<{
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
        readonly expiresAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<Timestamp, Schema.String>>>;
        readonly lastUsedAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<Timestamp, Schema.String>>>;
        readonly createdBy: Schema.refine<ExternalId<"authUser">, Schema.NonEmptyString>;
        readonly createdAt: Schema.refine<Timestamp, Schema.String>;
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
}, never, never>, Schema.$Record<Schema.String, Schema.Unknown>, never, never>>, never, never> | HttpApiEndpoint.HttpApiEndpoint<"revoke", "DELETE", "/tokens/:tokenId", Schema.toCodecStringTree<Schema.Struct<{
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
}, never, never>, Schema.$Record<Schema.String, Schema.Unknown>, never, never>>, never, never> | HttpApiEndpoint.HttpApiEndpoint<"rotate", "POST", "/tokens/:tokenId/rotate", Schema.toCodecStringTree<Schema.Struct<{
    tokenId: Schema.refine<ExternalId<"authApiKey">, Schema.NonEmptyString>;
}>>, never, never, never, Schema.toCodecJson<Schema.Struct<{
    readonly token: Schema.Struct<{
        readonly id: Schema.refine<ExternalId<"authApiKey">, Schema.NonEmptyString>;
        readonly name: Schema.String;
        readonly kind: Schema.Literals<readonly ["account", "app"]>;
        readonly scopes: Schema.NullOr<Schema.$Record<Schema.String, Schema.$Array<Schema.String>>>;
        readonly publishable: Schema.Boolean;
        readonly expiresAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<Timestamp, Schema.String>>>;
        readonly lastUsedAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<Timestamp, Schema.String>>>;
        readonly createdBy: Schema.refine<ExternalId<"authUser">, Schema.NonEmptyString>;
        readonly createdAt: Schema.refine<Timestamp, Schema.String>;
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
}, never, never>, Schema.$Record<Schema.String, Schema.Unknown>, never, never>>, never, never>, false>;
