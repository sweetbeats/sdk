import { type Webhook, type WebhookDelivery } from '../../db/src/index.js';
import { Secret, Url, Uuid } from '../../types/src/index.js';
import { Schema } from 'effect';
import { HttpApiEndpoint, HttpApiGroup, HttpApiSchema } from 'effect/unstable/httpapi';
export declare const webhookUrlSchema: Schema.refine<Url, Schema.String>;
export declare const webhookSecretSchema: Schema.Struct<{
    readonly webhook: Schema.Struct<{
        readonly createdAt: Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>;
        readonly updatedAt: Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>;
        readonly deletedAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>>>;
        readonly id: Schema.refine<Uuid<Webhook>, Schema.String>;
        readonly url: Schema.refine<Url, Schema.String>;
        readonly events: Schema.$Array<Schema.Literals<readonly ["play.started", "play.ended", "air.live", "air.backup", "air.off", "airing.started", "airing.ended", "recording.created", "recording.published", "track.ready", "track.failed", "schedule.changed", "show.changed", "playlist.changed", "team.changed"]>>;
        readonly enabled: Schema.Boolean;
        readonly description: Schema.optionalKey<Schema.NullishOr<Schema.String>>;
        readonly consecutiveFailures: Schema.Number;
        readonly disabledAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>>>;
    }>;
    readonly secret: Schema.refine<Secret<"webhookSecret">, Schema.NonEmptyString>;
}>;
export declare const webhookCreateInputSchema: Schema.Struct<{
    readonly url: Schema.refine<Url, Schema.String>;
    readonly events: Schema.$Array<Schema.Literals<readonly ["play.started", "play.ended", "air.live", "air.backup", "air.off", "airing.started", "airing.ended", "recording.created", "recording.published", "track.ready", "track.failed", "schedule.changed", "show.changed", "playlist.changed", "team.changed"]>>;
    readonly enabled: Schema.optionalKey<Schema.Boolean>;
    readonly description: Schema.optionalKey<Schema.NullOr<Schema.String>>;
}>;
export declare const webhookUpdateInputSchema: Schema.Struct<{
    readonly url: Schema.optionalKey<Schema.refine<Url, Schema.String>>;
    readonly events: Schema.optionalKey<Schema.$Array<Schema.Literals<readonly ["play.started", "play.ended", "air.live", "air.backup", "air.off", "airing.started", "airing.ended", "recording.created", "recording.published", "track.ready", "track.failed", "schedule.changed", "show.changed", "playlist.changed", "team.changed"]>>>;
    readonly enabled: Schema.optionalKey<Schema.Boolean>;
    readonly description: Schema.optionalKey<Schema.NullOr<Schema.String>>;
}>;
export declare const webhooksGroup: HttpApiGroup.HttpApiGroup<"webhooks", HttpApiEndpoint.HttpApiEndpoint<"create", "POST", "/webhooks", never, never, Schema.toCodecJson<Schema.Struct<{
    readonly url: Schema.refine<Url, Schema.String>;
    readonly events: Schema.$Array<Schema.Literals<readonly ["play.started", "play.ended", "air.live", "air.backup", "air.off", "airing.started", "airing.ended", "recording.created", "recording.published", "track.ready", "track.failed", "schedule.changed", "show.changed", "playlist.changed", "team.changed"]>>;
    readonly enabled: Schema.optionalKey<Schema.Boolean>;
    readonly description: Schema.optionalKey<Schema.NullOr<Schema.String>>;
}>>, never, Schema.toCodecJson<Schema.Struct<{
    readonly webhook: Schema.Struct<{
        readonly createdAt: Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>;
        readonly updatedAt: Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>;
        readonly deletedAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>>>;
        readonly id: Schema.refine<Uuid<Webhook>, Schema.String>;
        readonly url: Schema.refine<Url, Schema.String>;
        readonly events: Schema.$Array<Schema.Literals<readonly ["play.started", "play.ended", "air.live", "air.backup", "air.off", "airing.started", "airing.ended", "recording.created", "recording.published", "track.ready", "track.failed", "schedule.changed", "show.changed", "playlist.changed", "team.changed"]>>;
        readonly enabled: Schema.Boolean;
        readonly description: Schema.optionalKey<Schema.NullishOr<Schema.String>>;
        readonly consecutiveFailures: Schema.Number;
        readonly disabledAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>>>;
    }>;
    readonly secret: Schema.refine<Secret<"webhookSecret">, Schema.NonEmptyString>;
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
}, never, never>, Schema.$Record<Schema.String, Schema.Unknown>, never, never>>, never, never> | HttpApiEndpoint.HttpApiEndpoint<"deliveries", "GET", "/webhooks/:webhookId/deliveries", Schema.toCodecStringTree<Schema.Struct<{
    webhookId: Schema.refine<Uuid<Webhook>, Schema.String>;
}>>, Schema.toCodecStringTree<Schema.Struct<{
    limit: Schema.optional<Schema.decodeTo<Schema.Number, Schema.String, never, never>>;
    cursor: Schema.optional<Schema.refine<import("../../types/src/index.js").PageCursor, Schema.String>>;
    q: Schema.optional<Schema.String>;
    sort: Schema.optional<Schema.refine<readonly import("./list-resource.js").SortKey<"attempt" | "createdAt">[], Schema.decodeTo<Schema.$Array<Schema.String>, Schema.Union<readonly [Schema.String, Schema.$Array<Schema.String>]>, never, never>>>;
    expand: Schema.optional<Schema.refine<readonly never[], Schema.decodeTo<Schema.$Array<Schema.String>, Schema.Union<readonly [Schema.String, Schema.$Array<Schema.String>]>, never, never>>>;
    fields: Schema.optional<Schema.refine<readonly ("attempt" | "createdAt" | "deliveredAt" | "error" | "eventBody" | "eventId" | "eventName" | "id" | "nextAttemptAt" | "responseStatus" | "status" | "webhookId")[], Schema.decodeTo<Schema.$Array<Schema.String>, Schema.Union<readonly [Schema.String, Schema.$Array<Schema.String>]>, never, never>>>;
}>>, never, never, Schema.toCodecJson<Schema.Union<readonly [Schema.Struct<{
    readonly items: Schema.$Array<Schema.Struct<{
        readonly id: Schema.refine<Uuid<WebhookDelivery>, Schema.String>;
    } & import("./list-resource.js").OptionalFields<{
        readonly webhookId: Schema.refine<Uuid<Webhook>, Schema.String>;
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
        readonly id: Schema.refine<Uuid<WebhookDelivery>, Schema.String>;
        readonly webhookId: Schema.refine<Uuid<Webhook>, Schema.String>;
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
}, never, never>, Schema.$Record<Schema.String, Schema.Unknown>, never, never>>, never, never> | HttpApiEndpoint.HttpApiEndpoint<"get", "GET", "/webhooks/:webhookId", Schema.toCodecStringTree<Schema.Struct<{
    webhookId: Schema.refine<Uuid<Webhook>, Schema.String>;
}>>, never, never, never, Schema.toCodecJson<Schema.Struct<{
    readonly createdAt: Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>;
    readonly updatedAt: Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>;
    readonly deletedAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>>>;
    readonly id: Schema.refine<Uuid<Webhook>, Schema.String>;
    readonly url: Schema.refine<Url, Schema.String>;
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
}, never, never>, Schema.$Record<Schema.String, Schema.Unknown>, never, never>>, never, never> | HttpApiEndpoint.HttpApiEndpoint<"list", "GET", "/webhooks", never, Schema.toCodecStringTree<Schema.Struct<{
    limit: Schema.optional<Schema.decodeTo<Schema.Number, Schema.String, never, never>>;
    cursor: Schema.optional<Schema.refine<import("../../types/src/index.js").PageCursor, Schema.String>>;
    q: Schema.optional<Schema.String>;
    sort: Schema.optional<Schema.refine<readonly import("./list-resource.js").SortKey<"createdAt" | "updatedAt" | "url">[], Schema.decodeTo<Schema.$Array<Schema.String>, Schema.Union<readonly [Schema.String, Schema.$Array<Schema.String>]>, never, never>>>;
    expand: Schema.optional<Schema.refine<readonly never[], Schema.decodeTo<Schema.$Array<Schema.String>, Schema.Union<readonly [Schema.String, Schema.$Array<Schema.String>]>, never, never>>>;
    fields: Schema.optional<Schema.refine<readonly ("consecutiveFailures" | "createdAt" | "deletedAt" | "description" | "disabledAt" | "enabled" | "events" | "id" | "updatedAt" | "url")[], Schema.decodeTo<Schema.$Array<Schema.String>, Schema.Union<readonly [Schema.String, Schema.$Array<Schema.String>]>, never, never>>>;
}>>, never, never, Schema.toCodecJson<Schema.Union<readonly [Schema.Struct<{
    readonly items: Schema.$Array<Schema.Struct<{
        readonly id: Schema.refine<Uuid<Webhook>, Schema.String>;
    } & import("./list-resource.js").OptionalFields<{
        readonly createdAt: Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>;
        readonly updatedAt: Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>;
        readonly deletedAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>>>;
        readonly url: Schema.refine<Url, Schema.String>;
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
        readonly id: Schema.refine<Uuid<Webhook>, Schema.String>;
        readonly url: Schema.refine<Url, Schema.String>;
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
}, never, never>, Schema.$Record<Schema.String, Schema.Unknown>, never, never>>, never, never> | HttpApiEndpoint.HttpApiEndpoint<"remove", "DELETE", "/webhooks/:webhookId", Schema.toCodecStringTree<Schema.Struct<{
    webhookId: Schema.refine<Uuid<Webhook>, Schema.String>;
}>>, never, never, never, Schema.toCodecJson<HttpApiSchema.NoContent>, Schema.toCodecJson<Schema.decodeTo<Schema.Codec<import("./errors.js").Forbidden, {
    readonly _tag: "Forbidden";
}, never, never>, Schema.$Record<Schema.String, Schema.Unknown>, never, never> | Schema.decodeTo<Schema.Codec<import("./errors.js").NotFound, {
    readonly _tag: "NotFound";
}, never, never>, Schema.$Record<Schema.String, Schema.Unknown>, never, never> | Schema.decodeTo<Schema.Codec<import("./errors.js").StationReadOnly, {
    readonly _tag: "StationReadOnly";
    readonly reason: string;
}, never, never>, Schema.$Record<Schema.String, Schema.Unknown>, never, never> | Schema.decodeTo<Schema.Codec<import("./errors.js").Unauthorized, {
    readonly _tag: "Unauthorized";
}, never, never>, Schema.$Record<Schema.String, Schema.Unknown>, never, never>>, never, never> | HttpApiEndpoint.HttpApiEndpoint<"replayDelivery", "POST", "/webhooks/:webhookId/deliveries/:deliveryId/replay", Schema.toCodecStringTree<Schema.Struct<{
    webhookId: Schema.refine<Uuid<Webhook>, Schema.String>;
    deliveryId: Schema.refine<Uuid<WebhookDelivery>, Schema.String>;
}>>, never, never, never, Schema.toCodecJson<Schema.Struct<{
    readonly id: Schema.refine<Uuid<WebhookDelivery>, Schema.String>;
    readonly webhookId: Schema.refine<Uuid<Webhook>, Schema.String>;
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
}, never, never>, Schema.$Record<Schema.String, Schema.Unknown>, never, never>>, never, never> | HttpApiEndpoint.HttpApiEndpoint<"rotateSecret", "POST", "/webhooks/:webhookId/rotate-secret", Schema.toCodecStringTree<Schema.Struct<{
    webhookId: Schema.refine<Uuid<Webhook>, Schema.String>;
}>>, never, never, never, Schema.toCodecJson<Schema.Struct<{
    readonly webhook: Schema.Struct<{
        readonly createdAt: Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>;
        readonly updatedAt: Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>;
        readonly deletedAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>>>;
        readonly id: Schema.refine<Uuid<Webhook>, Schema.String>;
        readonly url: Schema.refine<Url, Schema.String>;
        readonly events: Schema.$Array<Schema.Literals<readonly ["play.started", "play.ended", "air.live", "air.backup", "air.off", "airing.started", "airing.ended", "recording.created", "recording.published", "track.ready", "track.failed", "schedule.changed", "show.changed", "playlist.changed", "team.changed"]>>;
        readonly enabled: Schema.Boolean;
        readonly description: Schema.optionalKey<Schema.NullishOr<Schema.String>>;
        readonly consecutiveFailures: Schema.Number;
        readonly disabledAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>>>;
    }>;
    readonly secret: Schema.refine<Secret<"webhookSecret">, Schema.NonEmptyString>;
}>>, Schema.toCodecJson<Schema.decodeTo<Schema.Codec<import("./errors.js").Forbidden, {
    readonly _tag: "Forbidden";
}, never, never>, Schema.$Record<Schema.String, Schema.Unknown>, never, never> | Schema.decodeTo<Schema.Codec<import("./errors.js").NotFound, {
    readonly _tag: "NotFound";
}, never, never>, Schema.$Record<Schema.String, Schema.Unknown>, never, never> | Schema.decodeTo<Schema.Codec<import("./errors.js").StationReadOnly, {
    readonly _tag: "StationReadOnly";
    readonly reason: string;
}, never, never>, Schema.$Record<Schema.String, Schema.Unknown>, never, never> | Schema.decodeTo<Schema.Codec<import("./errors.js").Unauthorized, {
    readonly _tag: "Unauthorized";
}, never, never>, Schema.$Record<Schema.String, Schema.Unknown>, never, never>>, never, never> | HttpApiEndpoint.HttpApiEndpoint<"test", "POST", "/webhooks/:webhookId/test", Schema.toCodecStringTree<Schema.Struct<{
    webhookId: Schema.refine<Uuid<Webhook>, Schema.String>;
}>>, never, never, never, Schema.toCodecJson<Schema.Struct<{
    readonly id: Schema.refine<Uuid<WebhookDelivery>, Schema.String>;
    readonly webhookId: Schema.refine<Uuid<Webhook>, Schema.String>;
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
}, never, never>, Schema.$Record<Schema.String, Schema.Unknown>, never, never>>, never, never> | HttpApiEndpoint.HttpApiEndpoint<"update", "PATCH", "/webhooks/:webhookId", Schema.toCodecStringTree<Schema.Struct<{
    webhookId: Schema.refine<Uuid<Webhook>, Schema.String>;
}>>, never, Schema.toCodecJson<Schema.Struct<{
    readonly url: Schema.optionalKey<Schema.refine<Url, Schema.String>>;
    readonly events: Schema.optionalKey<Schema.$Array<Schema.Literals<readonly ["play.started", "play.ended", "air.live", "air.backup", "air.off", "airing.started", "airing.ended", "recording.created", "recording.published", "track.ready", "track.failed", "schedule.changed", "show.changed", "playlist.changed", "team.changed"]>>>;
    readonly enabled: Schema.optionalKey<Schema.Boolean>;
    readonly description: Schema.optionalKey<Schema.NullOr<Schema.String>>;
}>>, never, Schema.toCodecJson<Schema.Struct<{
    readonly createdAt: Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>;
    readonly updatedAt: Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>;
    readonly deletedAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>>>;
    readonly id: Schema.refine<Uuid<Webhook>, Schema.String>;
    readonly url: Schema.refine<Url, Schema.String>;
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
}, never, never>, Schema.$Record<Schema.String, Schema.Unknown>, never, never>>, never, never>, false>;
