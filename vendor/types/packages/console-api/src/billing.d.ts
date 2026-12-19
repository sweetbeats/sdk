import { Schema } from 'effect';
import { HttpApiEndpoint, HttpApiGroup } from 'effect/unstable/httpapi';
export declare const billingPortalSessionSchema: Schema.Struct<{
    readonly url: Schema.NonEmptyString;
}>;
export interface BillingPortalSession extends Schema.Struct.Type<typeof billingPortalSessionSchema.fields> {
}
export declare const BILLING_PORTAL_PATH = "/api/v1/billing/portal";
export declare const billingGroup: HttpApiGroup.HttpApiGroup<"billing", HttpApiEndpoint.HttpApiEndpoint<"portal", "POST", "/billing/portal", never, never, never, never, Schema.toCodecJson<Schema.Struct<{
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
}, never, never>, Schema.$Record<Schema.String, Schema.Unknown>, never, never>>, never, never>, false>;
