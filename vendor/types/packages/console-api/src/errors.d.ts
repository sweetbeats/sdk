import { HexColor } from '../../types/src/index.js';
import { Schema } from 'effect';
declare const Unauthorized_base: Schema.Class<Unauthorized, Schema.TaggedStruct<"Unauthorized", {}>, import("effect/Cause").YieldableError>;
export declare class Unauthorized extends Unauthorized_base {
}
export declare const UnauthorizedSchema: Schema.decodeTo<Schema.Codec<Unauthorized, {
    readonly _tag: "Unauthorized";
}, never, never>, Schema.$Record<Schema.String, Schema.Unknown>, never, never>;
declare const NotFound_base: Schema.Class<NotFound, Schema.TaggedStruct<"NotFound", {}>, import("effect/Cause").YieldableError>;
export declare class NotFound extends NotFound_base {
}
export declare const NotFoundSchema: Schema.decodeTo<Schema.Codec<NotFound, {
    readonly _tag: "NotFound";
}, never, never>, Schema.$Record<Schema.String, Schema.Unknown>, never, never>;
declare const Forbidden_base: Schema.Class<Forbidden, Schema.TaggedStruct<"Forbidden", {}>, import("effect/Cause").YieldableError>;
export declare class Forbidden extends Forbidden_base {
}
export declare const ForbiddenSchema: Schema.decodeTo<Schema.Codec<Forbidden, {
    readonly _tag: "Forbidden";
}, never, never>, Schema.$Record<Schema.String, Schema.Unknown>, never, never>;
export declare const ConflictReason: readonly ['sourceKeyExists', 'noAudioToSegment', 'roleNameTaken', 'roleInUse', 'builtInRoleImmutable', 'lastOwner', 'importFileMalformed', 'importRunOpen', 'oauthClientRegistrationRefused', 'viewSlugTaken', 'retentionItemPurged', 'tokenExpired', 'tokenAlreadyRotated', 'secretAlreadyIssued', 'playNotMatched', 'trackNotMatched', 'royaltyPeriodAlreadyFiled', 'royaltyImportRunning', 'royaltyTransitionRefused', 'historyImportNotInReview', 'historyImportNotApplied', 'historyImportUnanswered', 'royaltySurveyRunning', 'audiencePlatformOverlaps', 'audienceImportChanged', 'historyImportRunning'];
export type ConflictReason = (typeof ConflictReason)[number];
declare const Conflict_base: Schema.Class<Conflict, Schema.TaggedStruct<"Conflict", {
    readonly reason: Schema.Literals<readonly ["sourceKeyExists", "noAudioToSegment", "roleNameTaken", "roleInUse", "builtInRoleImmutable", "lastOwner", "importFileMalformed", "importRunOpen", "oauthClientRegistrationRefused", "viewSlugTaken", "retentionItemPurged", "tokenExpired", "tokenAlreadyRotated", "secretAlreadyIssued", "playNotMatched", "trackNotMatched", "royaltyPeriodAlreadyFiled", "royaltyImportRunning", "royaltyTransitionRefused", "historyImportNotInReview", "historyImportNotApplied", "historyImportUnanswered", "royaltySurveyRunning", "audiencePlatformOverlaps", "audienceImportChanged", "historyImportRunning"]>;
}>, import("effect/Cause").YieldableError>;
export declare class Conflict extends Conflict_base {
}
export declare const ConflictSchema: Schema.decodeTo<Schema.Codec<Conflict, {
    readonly _tag: "Conflict";
    readonly reason: "audienceImportChanged" | "audiencePlatformOverlaps" | "builtInRoleImmutable" | "historyImportNotApplied" | "historyImportNotInReview" | "historyImportRunning" | "historyImportUnanswered" | "importFileMalformed" | "importRunOpen" | "lastOwner" | "noAudioToSegment" | "oauthClientRegistrationRefused" | "playNotMatched" | "retentionItemPurged" | "roleInUse" | "roleNameTaken" | "royaltyImportRunning" | "royaltyPeriodAlreadyFiled" | "royaltySurveyRunning" | "royaltyTransitionRefused" | "secretAlreadyIssued" | "sourceKeyExists" | "tokenAlreadyRotated" | "tokenExpired" | "trackNotMatched" | "viewSlugTaken";
}, never, never>, Schema.$Record<Schema.String, Schema.Unknown>, never, never>;
export declare const BadRequestReason: readonly ['cursorMalformed', 'cursorDisagreesWithQuery', 'notFilterable', 'notSortable', 'viewKindImmutable', 'unknownView', 'periodIncomplete', 'periodInverted', 'periodTooLong', 'creditHeldByTrack', 'boundUnreadable', 'spanTooLong', 'preferenceMalformed', 'royaltyEmailNotAllowed', 'historyFileEmpty', 'royaltyTransportNotTestable', 'royaltyTransportNotOffered'];
export type BadRequestReason = (typeof BadRequestReason)[number];
declare const BadRequest_base: Schema.Class<BadRequest, Schema.TaggedStruct<"BadRequest", {
    readonly reason: Schema.Literals<readonly ["cursorMalformed", "cursorDisagreesWithQuery", "notFilterable", "notSortable", "viewKindImmutable", "unknownView", "periodIncomplete", "periodInverted", "periodTooLong", "creditHeldByTrack", "boundUnreadable", "spanTooLong", "preferenceMalformed", "royaltyEmailNotAllowed", "historyFileEmpty", "royaltyTransportNotTestable", "royaltyTransportNotOffered"]>;
}>, import("effect/Cause").YieldableError>;
export declare class BadRequest extends BadRequest_base {
}
export declare const BadRequestSchema: Schema.decodeTo<Schema.Codec<BadRequest, {
    readonly _tag: "BadRequest";
    readonly reason: "boundUnreadable" | "creditHeldByTrack" | "cursorDisagreesWithQuery" | "cursorMalformed" | "historyFileEmpty" | "notFilterable" | "notSortable" | "periodIncomplete" | "periodInverted" | "periodTooLong" | "preferenceMalformed" | "royaltyEmailNotAllowed" | "royaltyTransportNotOffered" | "royaltyTransportNotTestable" | "spanTooLong" | "unknownView" | "viewKindImmutable";
}, never, never>, Schema.$Record<Schema.String, Schema.Unknown>, never, never>;
declare const PreconditionFailed_base: Schema.Class<PreconditionFailed, Schema.TaggedStruct<"PreconditionFailed", {
    readonly current: Schema.String;
}>, import("effect/Cause").YieldableError>;
export declare class PreconditionFailed extends PreconditionFailed_base {
}
export declare const PreconditionFailedSchema: Schema.decodeTo<Schema.Codec<PreconditionFailed, {
    readonly _tag: "PreconditionFailed";
    readonly current: string;
}, never, never>, Schema.$Record<Schema.String, Schema.Unknown>, never, never>;
declare const UnprocessableEntity_base: Schema.Class<UnprocessableEntity, Schema.TaggedStruct<"UnprocessableEntity", {}>, import("effect/Cause").YieldableError>;
export declare class UnprocessableEntity extends UnprocessableEntity_base {
}
export declare const UnprocessableEntitySchema: Schema.decodeTo<Schema.Codec<UnprocessableEntity, {
    readonly _tag: "UnprocessableEntity";
}, never, never>, Schema.$Record<Schema.String, Schema.Unknown>, never, never>;
declare const PlanLimitReached_base: Schema.Class<PlanLimitReached, Schema.TaggedStruct<"PlanLimitReached", {
    readonly key: Schema.Literals<("archiveBytes" | "archiveRetentionDays" | "auditHorizonDays" | "developerApi" | "libraryBytes" | "listenerHours" | "seats" | "stations" | "whiteLabelEmbed")[]>;
    readonly bound: Schema.Int;
    readonly used: Schema.Int;
    readonly unit: Schema.Literals<readonly ["bytes", "count", "days", "hours", "switch"]>;
    readonly reason: Schema.String;
}>, import("effect/Cause").YieldableError>;
export declare class PlanLimitReached extends PlanLimitReached_base {
}
export declare const PlanLimitReachedSchema: Schema.decodeTo<Schema.Codec<PlanLimitReached, {
    readonly _tag: "PlanLimitReached";
    readonly key: "archiveBytes" | "archiveRetentionDays" | "auditHorizonDays" | "developerApi" | "libraryBytes" | "listenerHours" | "seats" | "stations" | "whiteLabelEmbed";
    readonly bound: number;
    readonly used: number;
    readonly unit: "bytes" | "count" | "days" | "hours" | "switch";
    readonly reason: string;
}, never, never>, Schema.$Record<Schema.String, Schema.Unknown>, never, never>;
declare const AccentContrast_base: Schema.Class<AccentContrast, Schema.TaggedStruct<"AccentContrast", {
    readonly ratio: Schema.Number;
    readonly required: Schema.Number;
    readonly suggested: Schema.refine<HexColor, Schema.String>;
}>, import("effect/Cause").YieldableError>;
export declare class AccentContrast extends AccentContrast_base {
}
export declare const AccentContrastSchema: Schema.decodeTo<Schema.Codec<AccentContrast, {
    readonly _tag: "AccentContrast";
    readonly ratio: number;
    readonly required: number;
    readonly suggested: string;
}, never, never>, Schema.$Record<Schema.String, Schema.Unknown>, never, never>;
declare const StationReadOnly_base: Schema.Class<StationReadOnly, Schema.TaggedStruct<"StationReadOnly", {
    readonly reason: Schema.String;
}>, import("effect/Cause").YieldableError>;
export declare class StationReadOnly extends StationReadOnly_base {
}
export declare const StationReadOnlySchema: Schema.decodeTo<Schema.Codec<StationReadOnly, {
    readonly _tag: "StationReadOnly";
    readonly reason: string;
}, never, never>, Schema.$Record<Schema.String, Schema.Unknown>, never, never>;
declare const PlatformUnreachable_base: Schema.Class<PlatformUnreachable, Schema.TaggedStruct<"PlatformUnreachable", {
    readonly error: Schema.String;
}>, import("effect/Cause").YieldableError>;
export declare class PlatformUnreachable extends PlatformUnreachable_base {
}
export declare const PlatformUnreachableSchema: Schema.decodeTo<Schema.Codec<PlatformUnreachable, {
    readonly _tag: "PlatformUnreachable";
    readonly error: string;
}, never, never>, Schema.$Record<Schema.String, Schema.Unknown>, never, never>;
declare const TooManyRequests_base: Schema.Class<TooManyRequests, Schema.TaggedStruct<"TooManyRequests", {}>, import("effect/Cause").YieldableError>;
export declare class TooManyRequests extends TooManyRequests_base {
}
export declare const TooManyRequestsSchema: Schema.decodeTo<Schema.Codec<TooManyRequests, {
    readonly _tag: "TooManyRequests";
}, never, never>, Schema.$Record<Schema.String, Schema.Unknown>, never, never>;
export {};
