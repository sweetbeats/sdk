import { Schema } from 'effect';
import { HttpApiEndpoint, HttpApiGroup } from 'effect/unstable/httpapi';
export declare const PREFERENCES_PATH = "/api/v1/preferences";
export declare const preferencesGroup: HttpApiGroup.HttpApiGroup<"preferences", HttpApiEndpoint.HttpApiEndpoint<"list", "GET", "/preferences", never, never, never, never, Schema.toCodecJson<Schema.$Array<Schema.Union<readonly [Schema.Struct<{
    readonly memberId: Schema.refine<import("../../types/src/index.js").MemberId, Schema.String>;
    readonly createdAt: Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>;
    readonly updatedAt: Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>;
    readonly key: Schema.Literal<"gettingStartedDismissed">;
    readonly value: Schema.Boolean;
}>]>>>, Schema.toCodecJson<Schema.decodeTo<Schema.Codec<import("./errors.js").Forbidden, {
    readonly _tag: "Forbidden";
}, never, never>, Schema.$Record<Schema.String, Schema.Unknown>, never, never> | Schema.decodeTo<Schema.Codec<import("./errors.js").NotFound, {
    readonly _tag: "NotFound";
}, never, never>, Schema.$Record<Schema.String, Schema.Unknown>, never, never> | Schema.decodeTo<Schema.Codec<import("./errors.js").Unauthorized, {
    readonly _tag: "Unauthorized";
}, never, never>, Schema.$Record<Schema.String, Schema.Unknown>, never, never>>, never, never> | HttpApiEndpoint.HttpApiEndpoint<"put", "PUT", "/preferences", never, never, Schema.toCodecJson<Schema.Union<readonly [Schema.Struct<{
    readonly key: Schema.Literal<"gettingStartedDismissed">;
    readonly value: Schema.Boolean;
}>]>>, never, Schema.toCodecJson<Schema.Union<readonly [Schema.Struct<{
    readonly memberId: Schema.refine<import("../../types/src/index.js").MemberId, Schema.String>;
    readonly createdAt: Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>;
    readonly updatedAt: Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>;
    readonly key: Schema.Literal<"gettingStartedDismissed">;
    readonly value: Schema.Boolean;
}>]>>, Schema.toCodecJson<Schema.decodeTo<Schema.Codec<import("./errors.js").BadRequest, {
    readonly _tag: "BadRequest";
    readonly reason: "boundUnreadable" | "cursorDisagreesWithQuery" | "cursorMalformed" | "historyFileEmpty" | "notFilterable" | "notSortable" | "periodIncomplete" | "periodInverted" | "periodTooLong" | "preferenceMalformed" | "royaltyEmailNotAllowed" | "royaltyTransportNotOffered" | "royaltyTransportNotTestable" | "spanTooLong" | "unknownView" | "viewKindImmutable";
}, never, never>, Schema.$Record<Schema.String, Schema.Unknown>, never, never> | Schema.decodeTo<Schema.Codec<import("./errors.js").Forbidden, {
    readonly _tag: "Forbidden";
}, never, never>, Schema.$Record<Schema.String, Schema.Unknown>, never, never> | Schema.decodeTo<Schema.Codec<import("./errors.js").NotFound, {
    readonly _tag: "NotFound";
}, never, never>, Schema.$Record<Schema.String, Schema.Unknown>, never, never> | Schema.decodeTo<Schema.Codec<import("./errors.js").Unauthorized, {
    readonly _tag: "Unauthorized";
}, never, never>, Schema.$Record<Schema.String, Schema.Unknown>, never, never>>, never, never>, false>;
