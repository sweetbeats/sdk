import { Schema } from 'effect';
import { HttpApiEndpoint, HttpApiGroup, HttpApiSchema } from 'effect/unstable/httpapi';
export { Base64Image, BUG_REPORT_BODY_MAX, BUG_REPORT_BOUNDS, BUG_REPORT_SCREENSHOT_MAX_BYTES, BugReportBody, BugReportImageType, } from '../../patchbay/src/bug-report.js';
export declare const bugReportRequestSchema: Schema.Struct<{
    body: Schema.refine<import("../../patchbay/src/bug-report.js").BugReportBody, Schema.String>;
    pagePath: Schema.refine<string, Schema.String>;
    consoleVersion: Schema.refine<string, Schema.String>;
    screenshot: Schema.NullOr<Schema.Struct<{
        readonly contentType: Schema.Literals<readonly ["image/png", "image/jpeg", "image/webp"]>;
        readonly data: Schema.refine<import("../../patchbay/src/bug-report.js").Base64Image, Schema.String>;
    }>>;
}>;
export interface BugReportRequest extends Schema.Struct.Type<typeof bugReportRequestSchema.fields> {
}
export declare const BUG_REPORT_PATH = "/api/v1/bug-reports";
export declare const bugReportsGroup: HttpApiGroup.HttpApiGroup<"bugReports", HttpApiEndpoint.HttpApiEndpoint<"create", "POST", "/bug-reports", never, never, Schema.toCodecJson<Schema.Struct<{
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
}, never, never>, Schema.$Record<Schema.String, Schema.Unknown>, never, never>>, never, never>, false>;
