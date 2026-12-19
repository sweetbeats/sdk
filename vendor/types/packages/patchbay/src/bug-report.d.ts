import { Email, MemberId } from '../../types/src/index.js';
import { Schema } from 'effect';
export declare const STATION_BUG_REPORT_PATH = "/api/stations/:slug/bug-reports";
export declare const BUG_REPORT_BODY_MAX = 10000;
export type BugReportBody = string & {
    _bugReportBodyBrand: 'BugReportBody';
};
export declare const BugReportBody: Schema.refine<BugReportBody, Schema.String>;
export declare const BUG_REPORT_BOUNDS: {
    readonly pagePath: 2000;
    readonly consoleVersion: 64;
    readonly reporterName: 200;
    readonly userAgent: 1000;
};
export declare const BugReportImageType: readonly ['image/png', 'image/jpeg', 'image/webp'];
export type BugReportImageType = (typeof BugReportImageType)[number];
export declare const BUG_REPORT_SCREENSHOT_MAX_BYTES: number;
export type Base64Image = string & {
    _base64ImageBrand: 'Base64Image';
};
export declare const Base64Image: Schema.refine<Base64Image, Schema.String>;
export declare const bugReportScreenshotSchema: Schema.Struct<{
    readonly contentType: Schema.Literals<readonly ["image/png", "image/jpeg", "image/webp"]>;
    readonly data: Schema.refine<Base64Image, Schema.String>;
}>;
export interface BugReportScreenshot extends Schema.Struct.Type<typeof bugReportScreenshotSchema.fields> {
}
export declare const bugReportBrowserFields: {
    body: Schema.refine<BugReportBody, Schema.String>;
    pagePath: Schema.refine<string, Schema.String>;
    consoleVersion: Schema.refine<string, Schema.String>;
    screenshot: Schema.NullOr<Schema.Struct<{
        readonly contentType: Schema.Literals<readonly ["image/png", "image/jpeg", "image/webp"]>;
        readonly data: Schema.refine<Base64Image, Schema.String>;
    }>>;
};
export declare const stationBugReportSchema: Schema.Struct<{
    readonly body: Schema.refine<BugReportBody, Schema.String>;
    readonly pagePath: Schema.refine<string, Schema.String>;
    readonly consoleVersion: Schema.refine<string, Schema.String>;
    readonly screenshot: Schema.NullOr<Schema.Struct<{
        readonly contentType: Schema.Literals<readonly ["image/png", "image/jpeg", "image/webp"]>;
        readonly data: Schema.refine<Base64Image, Schema.String>;
    }>>;
    readonly reporterEmail: Schema.refine<Email, Schema.String>;
    readonly reporterName: Schema.refine<string, Schema.String>;
    readonly reporterMemberId: Schema.NullOr<Schema.refine<MemberId, Schema.String>>;
    readonly userAgent: Schema.refine<string, Schema.String>;
}>;
export interface StationBugReport extends Schema.Struct.Type<typeof stationBugReportSchema.fields> {
}
export declare const decodeStationBugReport: (input: unknown, options?: import("effect/SchemaAST").ParseOptions) => import("effect/Result").Result<{
    readonly body: BugReportBody;
    readonly pagePath: string;
    readonly consoleVersion: string;
    readonly screenshot: {
        readonly contentType: "image/jpeg" | "image/png" | "image/webp";
        readonly data: Base64Image;
    } | null;
    readonly reporterEmail: Email;
    readonly reporterName: string;
    readonly reporterMemberId: MemberId | null;
    readonly userAgent: string;
}, Schema.SchemaError>;
export declare const encodeStationBugReport: (input: {
    readonly body: BugReportBody;
    readonly pagePath: string;
    readonly consoleVersion: string;
    readonly screenshot: {
        readonly contentType: "image/jpeg" | "image/png" | "image/webp";
        readonly data: Base64Image;
    } | null;
    readonly reporterEmail: Email;
    readonly reporterName: string;
    readonly reporterMemberId: MemberId | null;
    readonly userAgent: string;
}, options?: import("effect/SchemaAST").ParseOptions) => {
    readonly body: string;
    readonly pagePath: string;
    readonly consoleVersion: string;
    readonly screenshot: {
        readonly contentType: "image/jpeg" | "image/png" | "image/webp";
        readonly data: string;
    } | null;
    readonly reporterEmail: string;
    readonly reporterName: string;
    readonly reporterMemberId: string | null;
    readonly userAgent: string;
};
