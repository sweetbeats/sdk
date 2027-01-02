import { CalendarDate, royaltyConnectionCheckSchema, royaltyHostKeyRequestSchema, royaltyHostKeyResultSchema, royaltyIssueSchema, royaltySubmissionSchema, royaltyTargetConfigInputSchema, royaltyTargetConfigSchema, type Play, type RoyaltyIssue, type RoyaltySubmission } from '../../db/src/index.js';
import { Email, Timestamp, Uuid } from '../../types/src/index.js';
import { Schema } from 'effect';
export declare const reportPeriodQuery: {
    from: Schema.optional<Schema.refine<CalendarDate, Schema.String>>;
    to: Schema.optional<Schema.refine<CalendarDate, Schema.String>>;
    span: Schema.optional<Schema.Literals<readonly ["quarter", "month", "half-may"]>>;
};
export declare const ROYALTY_CSV_PATH = "/api/royalty.csv";
export declare const ROYALTY_SUBMISSION_ARTIFACT_PATH = "/api/reports/royalty/submissions/:submissionId/artifact";
export declare const ROYALTY_SUBMISSION_PROOF_PATH = "/api/reports/royalty/submissions/:submissionId/proof";
export declare const ROYALTY_ISSUE_MAIL_PATH = "/api/reports/royalty/issues/:issueId/mail";
export declare const royaltyCsvQuery: Schema.Struct<{
    readonly format: Schema.Literals<readonly ["general", "soundexchange", "bmi", "ascap", "sesac"]>;
    readonly category: Schema.optional<Schema.Literals<readonly ["A", "B", "C", "H", "I", "J", "K"]>>;
    readonly from: Schema.optional<Schema.refine<CalendarDate, Schema.String>>;
    readonly to: Schema.optional<Schema.refine<CalendarDate, Schema.String>>;
}>;
export declare const reportDeliveriesResource: {
    name: string;
    item: Schema.Struct<{
        readonly createdAt: Schema.refine<Timestamp, Schema.String>;
        readonly updatedAt: Schema.refine<Timestamp, Schema.String>;
        readonly deletedAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<Timestamp, Schema.String>>>;
        readonly id: Schema.refine<Uuid<import("../../db/src/index.js").ReportDelivery>, Schema.String>;
        readonly stationId: Schema.refine<Uuid<import("../../db/src/index.js").Station>, Schema.String>;
        readonly periodFrom: Schema.refine<CalendarDate, Schema.String>;
        readonly periodTo: Schema.refine<CalendarDate, Schema.String>;
        readonly format: Schema.Literals<readonly ["general", "soundexchange", "bmi", "ascap", "sesac", "prs"]>;
        readonly recipients: Schema.$Array<Schema.refine<Email, Schema.String>>;
        readonly outcome: Schema.Literals<readonly ["pending", "sent", "failed"]>;
        readonly attempts: Schema.Int;
        readonly error: Schema.optionalKey<Schema.NullishOr<Schema.String>>;
        readonly claimedAt: Schema.refine<Timestamp, Schema.String>;
        readonly sentAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<Timestamp, Schema.String>>>;
    }>;
    key: "id";
    sortable: readonly ["createdAt", "updatedAt"];
    relations: {};
    fields: readonly ("attempts" | "claimedAt" | "createdAt" | "deletedAt" | "error" | "format" | "id" | "outcome" | "periodFrom" | "periodTo" | "recipients" | "sentAt" | "stationId" | "updatedAt")[];
    full: Schema.Struct<{
        readonly createdAt: Schema.refine<Timestamp, Schema.String>;
        readonly updatedAt: Schema.refine<Timestamp, Schema.String>;
        readonly deletedAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<Timestamp, Schema.String>>>;
        readonly id: Schema.refine<Uuid<import("../../db/src/index.js").ReportDelivery>, Schema.String>;
        readonly stationId: Schema.refine<Uuid<import("../../db/src/index.js").Station>, Schema.String>;
        readonly periodFrom: Schema.refine<CalendarDate, Schema.String>;
        readonly periodTo: Schema.refine<CalendarDate, Schema.String>;
        readonly format: Schema.Literals<readonly ["general", "soundexchange", "bmi", "ascap", "sesac", "prs"]>;
        readonly recipients: Schema.$Array<Schema.refine<Email, Schema.String>>;
        readonly outcome: Schema.Literals<readonly ["pending", "sent", "failed"]>;
        readonly attempts: Schema.Int;
        readonly error: Schema.optionalKey<Schema.NullishOr<Schema.String>>;
        readonly claimedAt: Schema.refine<Timestamp, Schema.String>;
        readonly sentAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<Timestamp, Schema.String>>>;
    }>;
    projected: Schema.Struct<{
        readonly id: Schema.refine<Uuid<import("../../db/src/index.js").ReportDelivery>, Schema.String>;
    } & import("./list-resource.js").OptionalFields<{
        readonly createdAt: Schema.refine<Timestamp, Schema.String>;
        readonly updatedAt: Schema.refine<Timestamp, Schema.String>;
        readonly deletedAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<Timestamp, Schema.String>>>;
        readonly stationId: Schema.refine<Uuid<import("../../db/src/index.js").Station>, Schema.String>;
        readonly periodFrom: Schema.refine<CalendarDate, Schema.String>;
        readonly periodTo: Schema.refine<CalendarDate, Schema.String>;
        readonly format: Schema.Literals<readonly ["general", "soundexchange", "bmi", "ascap", "sesac", "prs"]>;
        readonly recipients: Schema.$Array<Schema.refine<Email, Schema.String>>;
        readonly outcome: Schema.Literals<readonly ["pending", "sent", "failed"]>;
        readonly attempts: Schema.Int;
        readonly error: Schema.optionalKey<Schema.NullishOr<Schema.String>>;
        readonly claimedAt: Schema.refine<Timestamp, Schema.String>;
        readonly sentAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<Timestamp, Schema.String>>>;
    }> & import("./list-resource.js").RelationFields<{}>>;
    listQuery: {
        sort: Schema.optional<Schema.refine<readonly import("./list-resource.js").SortKey<"createdAt" | "updatedAt">[], Schema.decodeTo<Schema.$Array<Schema.String>, Schema.Union<readonly [Schema.String, Schema.$Array<Schema.String>]>, never, never>>>;
        expand: Schema.optional<Schema.refine<readonly never[], Schema.decodeTo<Schema.$Array<Schema.String>, Schema.Union<readonly [Schema.String, Schema.$Array<Schema.String>]>, never, never>>>;
        fields: Schema.optional<Schema.refine<readonly ("attempts" | "claimedAt" | "createdAt" | "deletedAt" | "error" | "format" | "id" | "outcome" | "periodFrom" | "periodTo" | "recipients" | "sentAt" | "stationId" | "updatedAt")[], Schema.decodeTo<Schema.$Array<Schema.String>, Schema.Union<readonly [Schema.String, Schema.$Array<Schema.String>]>, never, never>>>;
    };
    extras: {
        sortable: readonly ["createdAt", "updatedAt"];
        expandable: never[];
        selectable: readonly ("attempts" | "claimedAt" | "createdAt" | "deletedAt" | "error" | "format" | "id" | "outcome" | "periodFrom" | "periodTo" | "recipients" | "sentAt" | "stationId" | "updatedAt")[];
    };
    query: {
        limit: Schema.optional<Schema.decodeTo<Schema.Number, Schema.String, never, never>>;
        cursor: Schema.optional<Schema.refine<import("../../types/src/index.js").PageCursor, Schema.String>>;
        q: Schema.optional<Schema.String>;
        sort: Schema.optional<Schema.refine<readonly import("./list-resource.js").SortKey<"createdAt" | "updatedAt">[], Schema.decodeTo<Schema.$Array<Schema.String>, Schema.Union<readonly [Schema.String, Schema.$Array<Schema.String>]>, never, never>>>;
        expand: Schema.optional<Schema.refine<readonly never[], Schema.decodeTo<Schema.$Array<Schema.String>, Schema.Union<readonly [Schema.String, Schema.$Array<Schema.String>]>, never, never>>>;
        fields: Schema.optional<Schema.refine<readonly ("attempts" | "claimedAt" | "createdAt" | "deletedAt" | "error" | "format" | "id" | "outcome" | "periodFrom" | "periodTo" | "recipients" | "sentAt" | "stationId" | "updatedAt")[], Schema.decodeTo<Schema.$Array<Schema.String>, Schema.Union<readonly [Schema.String, Schema.$Array<Schema.String>]>, never, never>>>;
    };
    success: Schema.Union<readonly [Schema.Struct<{
        readonly items: Schema.$Array<Schema.Struct<{
            readonly id: Schema.refine<Uuid<import("../../db/src/index.js").ReportDelivery>, Schema.String>;
        } & import("./list-resource.js").OptionalFields<{
            readonly createdAt: Schema.refine<Timestamp, Schema.String>;
            readonly updatedAt: Schema.refine<Timestamp, Schema.String>;
            readonly deletedAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<Timestamp, Schema.String>>>;
            readonly stationId: Schema.refine<Uuid<import("../../db/src/index.js").Station>, Schema.String>;
            readonly periodFrom: Schema.refine<CalendarDate, Schema.String>;
            readonly periodTo: Schema.refine<CalendarDate, Schema.String>;
            readonly format: Schema.Literals<readonly ["general", "soundexchange", "bmi", "ascap", "sesac", "prs"]>;
            readonly recipients: Schema.$Array<Schema.refine<Email, Schema.String>>;
            readonly outcome: Schema.Literals<readonly ["pending", "sent", "failed"]>;
            readonly attempts: Schema.Int;
            readonly error: Schema.optionalKey<Schema.NullishOr<Schema.String>>;
            readonly claimedAt: Schema.refine<Timestamp, Schema.String>;
            readonly sentAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<Timestamp, Schema.String>>>;
        }> & import("./list-resource.js").RelationFields<{}>>>;
        readonly nextCursor: Schema.NullOr<Schema.refine<import("../../types/src/index.js").PageCursor, Schema.String>>;
        readonly fields: Schema.$Array<Schema.Literals<readonly ("attempts" | "claimedAt" | "createdAt" | "deletedAt" | "error" | "format" | "id" | "outcome" | "periodFrom" | "periodTo" | "recipients" | "sentAt" | "stationId" | "updatedAt")[]>>;
    }>, Schema.Struct<{
        readonly items: Schema.$Array<Schema.Struct<{
            readonly createdAt: Schema.refine<Timestamp, Schema.String>;
            readonly updatedAt: Schema.refine<Timestamp, Schema.String>;
            readonly deletedAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<Timestamp, Schema.String>>>;
            readonly id: Schema.refine<Uuid<import("../../db/src/index.js").ReportDelivery>, Schema.String>;
            readonly stationId: Schema.refine<Uuid<import("../../db/src/index.js").Station>, Schema.String>;
            readonly periodFrom: Schema.refine<CalendarDate, Schema.String>;
            readonly periodTo: Schema.refine<CalendarDate, Schema.String>;
            readonly format: Schema.Literals<readonly ["general", "soundexchange", "bmi", "ascap", "sesac", "prs"]>;
            readonly recipients: Schema.$Array<Schema.refine<Email, Schema.String>>;
            readonly outcome: Schema.Literals<readonly ["pending", "sent", "failed"]>;
            readonly attempts: Schema.Int;
            readonly error: Schema.optionalKey<Schema.NullishOr<Schema.String>>;
            readonly claimedAt: Schema.refine<Timestamp, Schema.String>;
            readonly sentAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<Timestamp, Schema.String>>>;
        }>>;
        readonly nextCursor: Schema.NullOr<Schema.refine<import("../../types/src/index.js").PageCursor, Schema.String>>;
    }>]>;
};
export declare const portalSurveysResource: {
    name: string;
    item: Schema.Struct<{
        readonly createdAt: Schema.refine<Timestamp, Schema.String>;
        readonly updatedAt: Schema.refine<Timestamp, Schema.String>;
        readonly deletedAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<Timestamp, Schema.String>>>;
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
                readonly startsOn: Schema.optionalKey<Schema.NullishOr<Schema.refine<CalendarDate, Schema.String>>>;
                readonly endsOn: Schema.optionalKey<Schema.NullishOr<Schema.refine<CalendarDate, Schema.String>>>;
                readonly evidence: Schema.NonEmptyString;
            }>>;
            readonly balance: Schema.optionalKey<Schema.NullishOr<Schema.String>>;
            readonly sections: Schema.optionalKey<Schema.NullishOr<Schema.$Array<Schema.Struct<{
                readonly section: Schema.Literals<readonly ["due", "past", "balance", "licenses"]>;
                readonly access: Schema.Literals<readonly ["shown", "unavailable"]>;
                readonly evidence: Schema.NonEmptyString;
                readonly readAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<Timestamp, Schema.String>>>;
            }>>>>;
            readonly notices: Schema.$Array<Schema.NonEmptyString>;
            readonly periods: Schema.$Array<Schema.Struct<{
                readonly from: Schema.refine<CalendarDate, Schema.String>;
                readonly to: Schema.refine<CalendarDate, Schema.String>;
                readonly status: Schema.Literals<readonly ["filed", "outstanding", "in_progress", "unknown"]>;
                readonly kind: Schema.String;
                readonly dueOn: Schema.optionalKey<Schema.NullishOr<Schema.refine<CalendarDate, Schema.String>>>;
                readonly reference: Schema.optionalKey<Schema.NullishOr<Schema.String>>;
                readonly stage: Schema.optionalKey<Schema.NullishOr<Schema.Literals<readonly ["started", "received", "processing", "approved", "not_required"]>>>;
                readonly filedOn: Schema.optionalKey<Schema.NullishOr<Schema.refine<CalendarDate, Schema.String>>>;
                readonly amount: Schema.optionalKey<Schema.NullishOr<Schema.String>>;
                readonly evidence: Schema.NonEmptyString;
                readonly source: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Url, Schema.String>>>;
            }>>;
            readonly incomplete: Schema.optionalKey<Schema.NullishOr<Schema.Boolean>>;
        }>>>;
        readonly agentTrace: Schema.$Array<Schema.String>;
        readonly workflowInstanceId: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").ExternalId<"workflowInstance">, Schema.NonEmptyString>>>;
        readonly finishedAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<Timestamp, Schema.String>>>;
    }>;
    key: "id";
    sortable: readonly ["createdAt", "updatedAt"];
    relations: {};
    fields: readonly ("agentTrace" | "createdAt" | "deletedAt" | "failure" | "finishedAt" | "id" | "result" | "stationId" | "status" | "target" | "updatedAt" | "workflowInstanceId")[];
    full: Schema.Struct<{
        readonly createdAt: Schema.refine<Timestamp, Schema.String>;
        readonly updatedAt: Schema.refine<Timestamp, Schema.String>;
        readonly deletedAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<Timestamp, Schema.String>>>;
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
                readonly startsOn: Schema.optionalKey<Schema.NullishOr<Schema.refine<CalendarDate, Schema.String>>>;
                readonly endsOn: Schema.optionalKey<Schema.NullishOr<Schema.refine<CalendarDate, Schema.String>>>;
                readonly evidence: Schema.NonEmptyString;
            }>>;
            readonly balance: Schema.optionalKey<Schema.NullishOr<Schema.String>>;
            readonly sections: Schema.optionalKey<Schema.NullishOr<Schema.$Array<Schema.Struct<{
                readonly section: Schema.Literals<readonly ["due", "past", "balance", "licenses"]>;
                readonly access: Schema.Literals<readonly ["shown", "unavailable"]>;
                readonly evidence: Schema.NonEmptyString;
                readonly readAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<Timestamp, Schema.String>>>;
            }>>>>;
            readonly notices: Schema.$Array<Schema.NonEmptyString>;
            readonly periods: Schema.$Array<Schema.Struct<{
                readonly from: Schema.refine<CalendarDate, Schema.String>;
                readonly to: Schema.refine<CalendarDate, Schema.String>;
                readonly status: Schema.Literals<readonly ["filed", "outstanding", "in_progress", "unknown"]>;
                readonly kind: Schema.String;
                readonly dueOn: Schema.optionalKey<Schema.NullishOr<Schema.refine<CalendarDate, Schema.String>>>;
                readonly reference: Schema.optionalKey<Schema.NullishOr<Schema.String>>;
                readonly stage: Schema.optionalKey<Schema.NullishOr<Schema.Literals<readonly ["started", "received", "processing", "approved", "not_required"]>>>;
                readonly filedOn: Schema.optionalKey<Schema.NullishOr<Schema.refine<CalendarDate, Schema.String>>>;
                readonly amount: Schema.optionalKey<Schema.NullishOr<Schema.String>>;
                readonly evidence: Schema.NonEmptyString;
                readonly source: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Url, Schema.String>>>;
            }>>;
            readonly incomplete: Schema.optionalKey<Schema.NullishOr<Schema.Boolean>>;
        }>>>;
        readonly agentTrace: Schema.$Array<Schema.String>;
        readonly workflowInstanceId: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").ExternalId<"workflowInstance">, Schema.NonEmptyString>>>;
        readonly finishedAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<Timestamp, Schema.String>>>;
    }>;
    projected: Schema.Struct<{
        readonly id: Schema.refine<Uuid<import("../../db/src/index.js").PortalSurvey>, Schema.String>;
    } & import("./list-resource.js").OptionalFields<{
        readonly createdAt: Schema.refine<Timestamp, Schema.String>;
        readonly updatedAt: Schema.refine<Timestamp, Schema.String>;
        readonly deletedAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<Timestamp, Schema.String>>>;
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
                readonly startsOn: Schema.optionalKey<Schema.NullishOr<Schema.refine<CalendarDate, Schema.String>>>;
                readonly endsOn: Schema.optionalKey<Schema.NullishOr<Schema.refine<CalendarDate, Schema.String>>>;
                readonly evidence: Schema.NonEmptyString;
            }>>;
            readonly balance: Schema.optionalKey<Schema.NullishOr<Schema.String>>;
            readonly sections: Schema.optionalKey<Schema.NullishOr<Schema.$Array<Schema.Struct<{
                readonly section: Schema.Literals<readonly ["due", "past", "balance", "licenses"]>;
                readonly access: Schema.Literals<readonly ["shown", "unavailable"]>;
                readonly evidence: Schema.NonEmptyString;
                readonly readAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<Timestamp, Schema.String>>>;
            }>>>>;
            readonly notices: Schema.$Array<Schema.NonEmptyString>;
            readonly periods: Schema.$Array<Schema.Struct<{
                readonly from: Schema.refine<CalendarDate, Schema.String>;
                readonly to: Schema.refine<CalendarDate, Schema.String>;
                readonly status: Schema.Literals<readonly ["filed", "outstanding", "in_progress", "unknown"]>;
                readonly kind: Schema.String;
                readonly dueOn: Schema.optionalKey<Schema.NullishOr<Schema.refine<CalendarDate, Schema.String>>>;
                readonly reference: Schema.optionalKey<Schema.NullishOr<Schema.String>>;
                readonly stage: Schema.optionalKey<Schema.NullishOr<Schema.Literals<readonly ["started", "received", "processing", "approved", "not_required"]>>>;
                readonly filedOn: Schema.optionalKey<Schema.NullishOr<Schema.refine<CalendarDate, Schema.String>>>;
                readonly amount: Schema.optionalKey<Schema.NullishOr<Schema.String>>;
                readonly evidence: Schema.NonEmptyString;
                readonly source: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Url, Schema.String>>>;
            }>>;
            readonly incomplete: Schema.optionalKey<Schema.NullishOr<Schema.Boolean>>;
        }>>>;
        readonly agentTrace: Schema.$Array<Schema.String>;
        readonly workflowInstanceId: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").ExternalId<"workflowInstance">, Schema.NonEmptyString>>>;
        readonly finishedAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<Timestamp, Schema.String>>>;
    }> & import("./list-resource.js").RelationFields<{}>>;
    listQuery: {
        sort: Schema.optional<Schema.refine<readonly import("./list-resource.js").SortKey<"createdAt" | "updatedAt">[], Schema.decodeTo<Schema.$Array<Schema.String>, Schema.Union<readonly [Schema.String, Schema.$Array<Schema.String>]>, never, never>>>;
        expand: Schema.optional<Schema.refine<readonly never[], Schema.decodeTo<Schema.$Array<Schema.String>, Schema.Union<readonly [Schema.String, Schema.$Array<Schema.String>]>, never, never>>>;
        fields: Schema.optional<Schema.refine<readonly ("agentTrace" | "createdAt" | "deletedAt" | "failure" | "finishedAt" | "id" | "result" | "stationId" | "status" | "target" | "updatedAt" | "workflowInstanceId")[], Schema.decodeTo<Schema.$Array<Schema.String>, Schema.Union<readonly [Schema.String, Schema.$Array<Schema.String>]>, never, never>>>;
    };
    extras: {
        sortable: readonly ["createdAt", "updatedAt"];
        expandable: never[];
        selectable: readonly ("agentTrace" | "createdAt" | "deletedAt" | "failure" | "finishedAt" | "id" | "result" | "stationId" | "status" | "target" | "updatedAt" | "workflowInstanceId")[];
    };
    query: {
        limit: Schema.optional<Schema.decodeTo<Schema.Number, Schema.String, never, never>>;
        cursor: Schema.optional<Schema.refine<import("../../types/src/index.js").PageCursor, Schema.String>>;
        q: Schema.optional<Schema.String>;
        sort: Schema.optional<Schema.refine<readonly import("./list-resource.js").SortKey<"createdAt" | "updatedAt">[], Schema.decodeTo<Schema.$Array<Schema.String>, Schema.Union<readonly [Schema.String, Schema.$Array<Schema.String>]>, never, never>>>;
        expand: Schema.optional<Schema.refine<readonly never[], Schema.decodeTo<Schema.$Array<Schema.String>, Schema.Union<readonly [Schema.String, Schema.$Array<Schema.String>]>, never, never>>>;
        fields: Schema.optional<Schema.refine<readonly ("agentTrace" | "createdAt" | "deletedAt" | "failure" | "finishedAt" | "id" | "result" | "stationId" | "status" | "target" | "updatedAt" | "workflowInstanceId")[], Schema.decodeTo<Schema.$Array<Schema.String>, Schema.Union<readonly [Schema.String, Schema.$Array<Schema.String>]>, never, never>>>;
    };
    success: Schema.Union<readonly [Schema.Struct<{
        readonly items: Schema.$Array<Schema.Struct<{
            readonly id: Schema.refine<Uuid<import("../../db/src/index.js").PortalSurvey>, Schema.String>;
        } & import("./list-resource.js").OptionalFields<{
            readonly createdAt: Schema.refine<Timestamp, Schema.String>;
            readonly updatedAt: Schema.refine<Timestamp, Schema.String>;
            readonly deletedAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<Timestamp, Schema.String>>>;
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
                    readonly startsOn: Schema.optionalKey<Schema.NullishOr<Schema.refine<CalendarDate, Schema.String>>>;
                    readonly endsOn: Schema.optionalKey<Schema.NullishOr<Schema.refine<CalendarDate, Schema.String>>>;
                    readonly evidence: Schema.NonEmptyString;
                }>>;
                readonly balance: Schema.optionalKey<Schema.NullishOr<Schema.String>>;
                readonly sections: Schema.optionalKey<Schema.NullishOr<Schema.$Array<Schema.Struct<{
                    readonly section: Schema.Literals<readonly ["due", "past", "balance", "licenses"]>;
                    readonly access: Schema.Literals<readonly ["shown", "unavailable"]>;
                    readonly evidence: Schema.NonEmptyString;
                    readonly readAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<Timestamp, Schema.String>>>;
                }>>>>;
                readonly notices: Schema.$Array<Schema.NonEmptyString>;
                readonly periods: Schema.$Array<Schema.Struct<{
                    readonly from: Schema.refine<CalendarDate, Schema.String>;
                    readonly to: Schema.refine<CalendarDate, Schema.String>;
                    readonly status: Schema.Literals<readonly ["filed", "outstanding", "in_progress", "unknown"]>;
                    readonly kind: Schema.String;
                    readonly dueOn: Schema.optionalKey<Schema.NullishOr<Schema.refine<CalendarDate, Schema.String>>>;
                    readonly reference: Schema.optionalKey<Schema.NullishOr<Schema.String>>;
                    readonly stage: Schema.optionalKey<Schema.NullishOr<Schema.Literals<readonly ["started", "received", "processing", "approved", "not_required"]>>>;
                    readonly filedOn: Schema.optionalKey<Schema.NullishOr<Schema.refine<CalendarDate, Schema.String>>>;
                    readonly amount: Schema.optionalKey<Schema.NullishOr<Schema.String>>;
                    readonly evidence: Schema.NonEmptyString;
                    readonly source: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Url, Schema.String>>>;
                }>>;
                readonly incomplete: Schema.optionalKey<Schema.NullishOr<Schema.Boolean>>;
            }>>>;
            readonly agentTrace: Schema.$Array<Schema.String>;
            readonly workflowInstanceId: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").ExternalId<"workflowInstance">, Schema.NonEmptyString>>>;
            readonly finishedAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<Timestamp, Schema.String>>>;
        }> & import("./list-resource.js").RelationFields<{}>>>;
        readonly nextCursor: Schema.NullOr<Schema.refine<import("../../types/src/index.js").PageCursor, Schema.String>>;
        readonly fields: Schema.$Array<Schema.Literals<readonly ("agentTrace" | "createdAt" | "deletedAt" | "failure" | "finishedAt" | "id" | "result" | "stationId" | "status" | "target" | "updatedAt" | "workflowInstanceId")[]>>;
    }>, Schema.Struct<{
        readonly items: Schema.$Array<Schema.Struct<{
            readonly createdAt: Schema.refine<Timestamp, Schema.String>;
            readonly updatedAt: Schema.refine<Timestamp, Schema.String>;
            readonly deletedAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<Timestamp, Schema.String>>>;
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
                    readonly startsOn: Schema.optionalKey<Schema.NullishOr<Schema.refine<CalendarDate, Schema.String>>>;
                    readonly endsOn: Schema.optionalKey<Schema.NullishOr<Schema.refine<CalendarDate, Schema.String>>>;
                    readonly evidence: Schema.NonEmptyString;
                }>>;
                readonly balance: Schema.optionalKey<Schema.NullishOr<Schema.String>>;
                readonly sections: Schema.optionalKey<Schema.NullishOr<Schema.$Array<Schema.Struct<{
                    readonly section: Schema.Literals<readonly ["due", "past", "balance", "licenses"]>;
                    readonly access: Schema.Literals<readonly ["shown", "unavailable"]>;
                    readonly evidence: Schema.NonEmptyString;
                    readonly readAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<Timestamp, Schema.String>>>;
                }>>>>;
                readonly notices: Schema.$Array<Schema.NonEmptyString>;
                readonly periods: Schema.$Array<Schema.Struct<{
                    readonly from: Schema.refine<CalendarDate, Schema.String>;
                    readonly to: Schema.refine<CalendarDate, Schema.String>;
                    readonly status: Schema.Literals<readonly ["filed", "outstanding", "in_progress", "unknown"]>;
                    readonly kind: Schema.String;
                    readonly dueOn: Schema.optionalKey<Schema.NullishOr<Schema.refine<CalendarDate, Schema.String>>>;
                    readonly reference: Schema.optionalKey<Schema.NullishOr<Schema.String>>;
                    readonly stage: Schema.optionalKey<Schema.NullishOr<Schema.Literals<readonly ["started", "received", "processing", "approved", "not_required"]>>>;
                    readonly filedOn: Schema.optionalKey<Schema.NullishOr<Schema.refine<CalendarDate, Schema.String>>>;
                    readonly amount: Schema.optionalKey<Schema.NullishOr<Schema.String>>;
                    readonly evidence: Schema.NonEmptyString;
                    readonly source: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Url, Schema.String>>>;
                }>>;
                readonly incomplete: Schema.optionalKey<Schema.NullishOr<Schema.Boolean>>;
            }>>>;
            readonly agentTrace: Schema.$Array<Schema.String>;
            readonly workflowInstanceId: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").ExternalId<"workflowInstance">, Schema.NonEmptyString>>>;
            readonly finishedAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<Timestamp, Schema.String>>>;
        }>>;
        readonly nextCursor: Schema.NullOr<Schema.refine<import("../../types/src/index.js").PageCursor, Schema.String>>;
    }>]>;
};
export declare const royaltySubmissionsResource: {
    name: string;
    item: Schema.Struct<{
        readonly createdAt: Schema.refine<Timestamp, Schema.String>;
        readonly updatedAt: Schema.refine<Timestamp, Schema.String>;
        readonly deletedAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<Timestamp, Schema.String>>>;
        readonly id: Schema.refine<Uuid<RoyaltySubmission>, Schema.String>;
        readonly stationId: Schema.refine<Uuid<import("../../db/src/index.js").Station>, Schema.String>;
        readonly target: Schema.Literals<readonly ["soundexchange", "bmi", "ascap", "sesac"]>;
        readonly transport: Schema.Literals<readonly ["email", "sftp", "browser"]>;
        readonly periodFrom: Schema.refine<CalendarDate, Schema.String>;
        readonly periodTo: Schema.refine<CalendarDate, Schema.String>;
        readonly status: Schema.Literals<readonly ["pending", "preflight_failed", "awaiting_approval", "awaiting_mfa", "submitting", "submitted", "filed_elsewhere", "accepted", "rejected", "remediating", "needs_human"]>;
        readonly attempt: Schema.Int;
        readonly workflowInstanceId: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").ExternalId<"workflowInstance">, Schema.NonEmptyString>>>;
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
        readonly submittedAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<Timestamp, Schema.String>>>;
        readonly resolvedAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<Timestamp, Schema.String>>>;
    }>;
    key: "id";
    sortable: readonly ["createdAt", "updatedAt"];
    relations: {};
    fields: readonly ("agentTrace" | "artifactKey" | "attempt" | "createdAt" | "deletedAt" | "externalReference" | "id" | "lastError" | "liveViewUrl" | "periodFrom" | "periodTo" | "preflightIssues" | "proofKey" | "resolvedAt" | "stationId" | "status" | "submittedAt" | "target" | "transport" | "updatedAt" | "workflowInstanceId")[];
    full: Schema.Struct<{
        readonly createdAt: Schema.refine<Timestamp, Schema.String>;
        readonly updatedAt: Schema.refine<Timestamp, Schema.String>;
        readonly deletedAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<Timestamp, Schema.String>>>;
        readonly id: Schema.refine<Uuid<RoyaltySubmission>, Schema.String>;
        readonly stationId: Schema.refine<Uuid<import("../../db/src/index.js").Station>, Schema.String>;
        readonly target: Schema.Literals<readonly ["soundexchange", "bmi", "ascap", "sesac"]>;
        readonly transport: Schema.Literals<readonly ["email", "sftp", "browser"]>;
        readonly periodFrom: Schema.refine<CalendarDate, Schema.String>;
        readonly periodTo: Schema.refine<CalendarDate, Schema.String>;
        readonly status: Schema.Literals<readonly ["pending", "preflight_failed", "awaiting_approval", "awaiting_mfa", "submitting", "submitted", "filed_elsewhere", "accepted", "rejected", "remediating", "needs_human"]>;
        readonly attempt: Schema.Int;
        readonly workflowInstanceId: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").ExternalId<"workflowInstance">, Schema.NonEmptyString>>>;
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
        readonly submittedAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<Timestamp, Schema.String>>>;
        readonly resolvedAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<Timestamp, Schema.String>>>;
    }>;
    projected: Schema.Struct<{
        readonly id: Schema.refine<Uuid<RoyaltySubmission>, Schema.String>;
    } & import("./list-resource.js").OptionalFields<{
        readonly createdAt: Schema.refine<Timestamp, Schema.String>;
        readonly updatedAt: Schema.refine<Timestamp, Schema.String>;
        readonly deletedAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<Timestamp, Schema.String>>>;
        readonly stationId: Schema.refine<Uuid<import("../../db/src/index.js").Station>, Schema.String>;
        readonly target: Schema.Literals<readonly ["soundexchange", "bmi", "ascap", "sesac"]>;
        readonly transport: Schema.Literals<readonly ["email", "sftp", "browser"]>;
        readonly periodFrom: Schema.refine<CalendarDate, Schema.String>;
        readonly periodTo: Schema.refine<CalendarDate, Schema.String>;
        readonly status: Schema.Literals<readonly ["pending", "preflight_failed", "awaiting_approval", "awaiting_mfa", "submitting", "submitted", "filed_elsewhere", "accepted", "rejected", "remediating", "needs_human"]>;
        readonly attempt: Schema.Int;
        readonly workflowInstanceId: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").ExternalId<"workflowInstance">, Schema.NonEmptyString>>>;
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
        readonly submittedAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<Timestamp, Schema.String>>>;
        readonly resolvedAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<Timestamp, Schema.String>>>;
    }> & import("./list-resource.js").RelationFields<{}>>;
    listQuery: {
        sort: Schema.optional<Schema.refine<readonly import("./list-resource.js").SortKey<"createdAt" | "updatedAt">[], Schema.decodeTo<Schema.$Array<Schema.String>, Schema.Union<readonly [Schema.String, Schema.$Array<Schema.String>]>, never, never>>>;
        expand: Schema.optional<Schema.refine<readonly never[], Schema.decodeTo<Schema.$Array<Schema.String>, Schema.Union<readonly [Schema.String, Schema.$Array<Schema.String>]>, never, never>>>;
        fields: Schema.optional<Schema.refine<readonly ("agentTrace" | "artifactKey" | "attempt" | "createdAt" | "deletedAt" | "externalReference" | "id" | "lastError" | "liveViewUrl" | "periodFrom" | "periodTo" | "preflightIssues" | "proofKey" | "resolvedAt" | "stationId" | "status" | "submittedAt" | "target" | "transport" | "updatedAt" | "workflowInstanceId")[], Schema.decodeTo<Schema.$Array<Schema.String>, Schema.Union<readonly [Schema.String, Schema.$Array<Schema.String>]>, never, never>>>;
    };
    extras: {
        sortable: readonly ["createdAt", "updatedAt"];
        expandable: never[];
        selectable: readonly ("agentTrace" | "artifactKey" | "attempt" | "createdAt" | "deletedAt" | "externalReference" | "id" | "lastError" | "liveViewUrl" | "periodFrom" | "periodTo" | "preflightIssues" | "proofKey" | "resolvedAt" | "stationId" | "status" | "submittedAt" | "target" | "transport" | "updatedAt" | "workflowInstanceId")[];
    };
    query: {
        limit: Schema.optional<Schema.decodeTo<Schema.Number, Schema.String, never, never>>;
        cursor: Schema.optional<Schema.refine<import("../../types/src/index.js").PageCursor, Schema.String>>;
        q: Schema.optional<Schema.String>;
        sort: Schema.optional<Schema.refine<readonly import("./list-resource.js").SortKey<"createdAt" | "updatedAt">[], Schema.decodeTo<Schema.$Array<Schema.String>, Schema.Union<readonly [Schema.String, Schema.$Array<Schema.String>]>, never, never>>>;
        expand: Schema.optional<Schema.refine<readonly never[], Schema.decodeTo<Schema.$Array<Schema.String>, Schema.Union<readonly [Schema.String, Schema.$Array<Schema.String>]>, never, never>>>;
        fields: Schema.optional<Schema.refine<readonly ("agentTrace" | "artifactKey" | "attempt" | "createdAt" | "deletedAt" | "externalReference" | "id" | "lastError" | "liveViewUrl" | "periodFrom" | "periodTo" | "preflightIssues" | "proofKey" | "resolvedAt" | "stationId" | "status" | "submittedAt" | "target" | "transport" | "updatedAt" | "workflowInstanceId")[], Schema.decodeTo<Schema.$Array<Schema.String>, Schema.Union<readonly [Schema.String, Schema.$Array<Schema.String>]>, never, never>>>;
    };
    success: Schema.Union<readonly [Schema.Struct<{
        readonly items: Schema.$Array<Schema.Struct<{
            readonly id: Schema.refine<Uuid<RoyaltySubmission>, Schema.String>;
        } & import("./list-resource.js").OptionalFields<{
            readonly createdAt: Schema.refine<Timestamp, Schema.String>;
            readonly updatedAt: Schema.refine<Timestamp, Schema.String>;
            readonly deletedAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<Timestamp, Schema.String>>>;
            readonly stationId: Schema.refine<Uuid<import("../../db/src/index.js").Station>, Schema.String>;
            readonly target: Schema.Literals<readonly ["soundexchange", "bmi", "ascap", "sesac"]>;
            readonly transport: Schema.Literals<readonly ["email", "sftp", "browser"]>;
            readonly periodFrom: Schema.refine<CalendarDate, Schema.String>;
            readonly periodTo: Schema.refine<CalendarDate, Schema.String>;
            readonly status: Schema.Literals<readonly ["pending", "preflight_failed", "awaiting_approval", "awaiting_mfa", "submitting", "submitted", "filed_elsewhere", "accepted", "rejected", "remediating", "needs_human"]>;
            readonly attempt: Schema.Int;
            readonly workflowInstanceId: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").ExternalId<"workflowInstance">, Schema.NonEmptyString>>>;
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
            readonly submittedAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<Timestamp, Schema.String>>>;
            readonly resolvedAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<Timestamp, Schema.String>>>;
        }> & import("./list-resource.js").RelationFields<{}>>>;
        readonly nextCursor: Schema.NullOr<Schema.refine<import("../../types/src/index.js").PageCursor, Schema.String>>;
        readonly fields: Schema.$Array<Schema.Literals<readonly ("agentTrace" | "artifactKey" | "attempt" | "createdAt" | "deletedAt" | "externalReference" | "id" | "lastError" | "liveViewUrl" | "periodFrom" | "periodTo" | "preflightIssues" | "proofKey" | "resolvedAt" | "stationId" | "status" | "submittedAt" | "target" | "transport" | "updatedAt" | "workflowInstanceId")[]>>;
    }>, Schema.Struct<{
        readonly items: Schema.$Array<Schema.Struct<{
            readonly createdAt: Schema.refine<Timestamp, Schema.String>;
            readonly updatedAt: Schema.refine<Timestamp, Schema.String>;
            readonly deletedAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<Timestamp, Schema.String>>>;
            readonly id: Schema.refine<Uuid<RoyaltySubmission>, Schema.String>;
            readonly stationId: Schema.refine<Uuid<import("../../db/src/index.js").Station>, Schema.String>;
            readonly target: Schema.Literals<readonly ["soundexchange", "bmi", "ascap", "sesac"]>;
            readonly transport: Schema.Literals<readonly ["email", "sftp", "browser"]>;
            readonly periodFrom: Schema.refine<CalendarDate, Schema.String>;
            readonly periodTo: Schema.refine<CalendarDate, Schema.String>;
            readonly status: Schema.Literals<readonly ["pending", "preflight_failed", "awaiting_approval", "awaiting_mfa", "submitting", "submitted", "filed_elsewhere", "accepted", "rejected", "remediating", "needs_human"]>;
            readonly attempt: Schema.Int;
            readonly workflowInstanceId: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").ExternalId<"workflowInstance">, Schema.NonEmptyString>>>;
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
            readonly submittedAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<Timestamp, Schema.String>>>;
            readonly resolvedAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<Timestamp, Schema.String>>>;
        }>>;
        readonly nextCursor: Schema.NullOr<Schema.refine<import("../../types/src/index.js").PageCursor, Schema.String>>;
    }>]>;
};
export declare const royaltyIssuesResource: {
    name: string;
    item: Schema.Struct<{
        readonly createdAt: Schema.refine<Timestamp, Schema.String>;
        readonly updatedAt: Schema.refine<Timestamp, Schema.String>;
        readonly deletedAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<Timestamp, Schema.String>>>;
        readonly id: Schema.refine<Uuid<RoyaltyIssue>, Schema.String>;
        readonly stationId: Schema.refine<Uuid<import("../../db/src/index.js").Station>, Schema.String>;
        readonly submissionId: Schema.optionalKey<Schema.NullishOr<Schema.refine<Uuid<RoyaltySubmission>, Schema.String>>>;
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
        readonly draftReplyTo: Schema.optionalKey<Schema.NullishOr<Schema.refine<Email, Schema.String>>>;
        readonly draftReplySubject: Schema.optionalKey<Schema.NullishOr<Schema.String>>;
        readonly draftReplyBody: Schema.optionalKey<Schema.NullishOr<Schema.String>>;
        readonly replySentAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<Timestamp, Schema.String>>>;
    }>;
    key: "id";
    sortable: readonly ["createdAt", "updatedAt"];
    relations: {};
    fields: readonly ("affectedRows" | "agentAnalysis" | "category" | "createdAt" | "deletedAt" | "draftReplyBody" | "draftReplySubject" | "draftReplyTo" | "id" | "proposedAction" | "rawMailKey" | "replySentAt" | "resolutionNote" | "source" | "stationId" | "status" | "submissionId" | "summary" | "target" | "tier" | "updatedAt")[];
    full: Schema.Struct<{
        readonly createdAt: Schema.refine<Timestamp, Schema.String>;
        readonly updatedAt: Schema.refine<Timestamp, Schema.String>;
        readonly deletedAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<Timestamp, Schema.String>>>;
        readonly id: Schema.refine<Uuid<RoyaltyIssue>, Schema.String>;
        readonly stationId: Schema.refine<Uuid<import("../../db/src/index.js").Station>, Schema.String>;
        readonly submissionId: Schema.optionalKey<Schema.NullishOr<Schema.refine<Uuid<RoyaltySubmission>, Schema.String>>>;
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
        readonly draftReplyTo: Schema.optionalKey<Schema.NullishOr<Schema.refine<Email, Schema.String>>>;
        readonly draftReplySubject: Schema.optionalKey<Schema.NullishOr<Schema.String>>;
        readonly draftReplyBody: Schema.optionalKey<Schema.NullishOr<Schema.String>>;
        readonly replySentAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<Timestamp, Schema.String>>>;
    }>;
    projected: Schema.Struct<{
        readonly id: Schema.refine<Uuid<RoyaltyIssue>, Schema.String>;
    } & import("./list-resource.js").OptionalFields<{
        readonly createdAt: Schema.refine<Timestamp, Schema.String>;
        readonly updatedAt: Schema.refine<Timestamp, Schema.String>;
        readonly deletedAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<Timestamp, Schema.String>>>;
        readonly stationId: Schema.refine<Uuid<import("../../db/src/index.js").Station>, Schema.String>;
        readonly submissionId: Schema.optionalKey<Schema.NullishOr<Schema.refine<Uuid<RoyaltySubmission>, Schema.String>>>;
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
        readonly draftReplyTo: Schema.optionalKey<Schema.NullishOr<Schema.refine<Email, Schema.String>>>;
        readonly draftReplySubject: Schema.optionalKey<Schema.NullishOr<Schema.String>>;
        readonly draftReplyBody: Schema.optionalKey<Schema.NullishOr<Schema.String>>;
        readonly replySentAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<Timestamp, Schema.String>>>;
    }> & import("./list-resource.js").RelationFields<{}>>;
    listQuery: {
        sort: Schema.optional<Schema.refine<readonly import("./list-resource.js").SortKey<"createdAt" | "updatedAt">[], Schema.decodeTo<Schema.$Array<Schema.String>, Schema.Union<readonly [Schema.String, Schema.$Array<Schema.String>]>, never, never>>>;
        expand: Schema.optional<Schema.refine<readonly never[], Schema.decodeTo<Schema.$Array<Schema.String>, Schema.Union<readonly [Schema.String, Schema.$Array<Schema.String>]>, never, never>>>;
        fields: Schema.optional<Schema.refine<readonly ("affectedRows" | "agentAnalysis" | "category" | "createdAt" | "deletedAt" | "draftReplyBody" | "draftReplySubject" | "draftReplyTo" | "id" | "proposedAction" | "rawMailKey" | "replySentAt" | "resolutionNote" | "source" | "stationId" | "status" | "submissionId" | "summary" | "target" | "tier" | "updatedAt")[], Schema.decodeTo<Schema.$Array<Schema.String>, Schema.Union<readonly [Schema.String, Schema.$Array<Schema.String>]>, never, never>>>;
    };
    extras: {
        sortable: readonly ["createdAt", "updatedAt"];
        expandable: never[];
        selectable: readonly ("affectedRows" | "agentAnalysis" | "category" | "createdAt" | "deletedAt" | "draftReplyBody" | "draftReplySubject" | "draftReplyTo" | "id" | "proposedAction" | "rawMailKey" | "replySentAt" | "resolutionNote" | "source" | "stationId" | "status" | "submissionId" | "summary" | "target" | "tier" | "updatedAt")[];
    };
    query: {
        limit: Schema.optional<Schema.decodeTo<Schema.Number, Schema.String, never, never>>;
        cursor: Schema.optional<Schema.refine<import("../../types/src/index.js").PageCursor, Schema.String>>;
        q: Schema.optional<Schema.String>;
        sort: Schema.optional<Schema.refine<readonly import("./list-resource.js").SortKey<"createdAt" | "updatedAt">[], Schema.decodeTo<Schema.$Array<Schema.String>, Schema.Union<readonly [Schema.String, Schema.$Array<Schema.String>]>, never, never>>>;
        expand: Schema.optional<Schema.refine<readonly never[], Schema.decodeTo<Schema.$Array<Schema.String>, Schema.Union<readonly [Schema.String, Schema.$Array<Schema.String>]>, never, never>>>;
        fields: Schema.optional<Schema.refine<readonly ("affectedRows" | "agentAnalysis" | "category" | "createdAt" | "deletedAt" | "draftReplyBody" | "draftReplySubject" | "draftReplyTo" | "id" | "proposedAction" | "rawMailKey" | "replySentAt" | "resolutionNote" | "source" | "stationId" | "status" | "submissionId" | "summary" | "target" | "tier" | "updatedAt")[], Schema.decodeTo<Schema.$Array<Schema.String>, Schema.Union<readonly [Schema.String, Schema.$Array<Schema.String>]>, never, never>>>;
    };
    success: Schema.Union<readonly [Schema.Struct<{
        readonly items: Schema.$Array<Schema.Struct<{
            readonly id: Schema.refine<Uuid<RoyaltyIssue>, Schema.String>;
        } & import("./list-resource.js").OptionalFields<{
            readonly createdAt: Schema.refine<Timestamp, Schema.String>;
            readonly updatedAt: Schema.refine<Timestamp, Schema.String>;
            readonly deletedAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<Timestamp, Schema.String>>>;
            readonly stationId: Schema.refine<Uuid<import("../../db/src/index.js").Station>, Schema.String>;
            readonly submissionId: Schema.optionalKey<Schema.NullishOr<Schema.refine<Uuid<RoyaltySubmission>, Schema.String>>>;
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
            readonly draftReplyTo: Schema.optionalKey<Schema.NullishOr<Schema.refine<Email, Schema.String>>>;
            readonly draftReplySubject: Schema.optionalKey<Schema.NullishOr<Schema.String>>;
            readonly draftReplyBody: Schema.optionalKey<Schema.NullishOr<Schema.String>>;
            readonly replySentAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<Timestamp, Schema.String>>>;
        }> & import("./list-resource.js").RelationFields<{}>>>;
        readonly nextCursor: Schema.NullOr<Schema.refine<import("../../types/src/index.js").PageCursor, Schema.String>>;
        readonly fields: Schema.$Array<Schema.Literals<readonly ("affectedRows" | "agentAnalysis" | "category" | "createdAt" | "deletedAt" | "draftReplyBody" | "draftReplySubject" | "draftReplyTo" | "id" | "proposedAction" | "rawMailKey" | "replySentAt" | "resolutionNote" | "source" | "stationId" | "status" | "submissionId" | "summary" | "target" | "tier" | "updatedAt")[]>>;
    }>, Schema.Struct<{
        readonly items: Schema.$Array<Schema.Struct<{
            readonly createdAt: Schema.refine<Timestamp, Schema.String>;
            readonly updatedAt: Schema.refine<Timestamp, Schema.String>;
            readonly deletedAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<Timestamp, Schema.String>>>;
            readonly id: Schema.refine<Uuid<RoyaltyIssue>, Schema.String>;
            readonly stationId: Schema.refine<Uuid<import("../../db/src/index.js").Station>, Schema.String>;
            readonly submissionId: Schema.optionalKey<Schema.NullishOr<Schema.refine<Uuid<RoyaltySubmission>, Schema.String>>>;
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
            readonly draftReplyTo: Schema.optionalKey<Schema.NullishOr<Schema.refine<Email, Schema.String>>>;
            readonly draftReplySubject: Schema.optionalKey<Schema.NullishOr<Schema.String>>;
            readonly draftReplyBody: Schema.optionalKey<Schema.NullishOr<Schema.String>>;
            readonly replySentAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<Timestamp, Schema.String>>>;
        }>>;
        readonly nextCursor: Schema.NullOr<Schema.refine<import("../../types/src/index.js").PageCursor, Schema.String>>;
    }>]>;
};
export declare const reportDeliveriesSinceQuery: {
    since: Schema.optionalKey<Schema.compose<Schema.refine<Timestamp, Schema.String>, Schema.String>>;
};
export declare const royaltySinceQuery: {
    since: Schema.optionalKey<Schema.compose<Schema.refine<Timestamp, Schema.String>, Schema.String>>;
};
export declare const royaltyTargetParams: {
    target: Schema.Literals<readonly ["soundexchange", "bmi", "ascap", "sesac"]>;
};
export declare const royaltyCredentialParams: {
    target: Schema.Literals<readonly ["soundexchange", "bmi", "ascap", "sesac"]>;
    field: Schema.Literals<readonly ["username", "password", "totpSeed", "sftpPrivateKey"]>;
};
export declare const royaltySubmissionParams: {
    submissionId: Schema.refine<Uuid<RoyaltySubmission>, Schema.String>;
};
export declare const FILED_MISSING: readonly ['title', 'artist', 'album', 'label', 'isrc', 'writer'];
export type FiledMissing = (typeof FILED_MISSING)[number];
export declare const royaltyFilingSummarySchema: Schema.Struct<{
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
}>;
export interface RoyaltyFilingSummary extends Schema.Struct.Type<typeof royaltyFilingSummarySchema.fields> {
}
export declare const royaltyFilingPreviewSchema: Schema.Struct<{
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
    readonly submissionId: Schema.refine<Uuid<RoyaltySubmission>, Schema.String>;
    readonly transport: Schema.Literals<readonly ["email", "sftp", "browser"]>;
    readonly mail: Schema.NullOr<Schema.Struct<{
        readonly to: Schema.refine<Email, Schema.String>;
        readonly replyTo: Schema.refine<Email, Schema.String>;
        readonly subject: Schema.String;
        readonly text: Schema.String;
    }>>;
    readonly problem: Schema.NullOr<Schema.String>;
}>;
export interface RoyaltyFilingPreview extends Schema.Struct.Type<typeof royaltyFilingPreviewSchema.fields> {
}
export declare const royaltyFilingCheckSchema: Schema.Struct<{
    readonly stale: Schema.Boolean;
}>;
export declare const royaltyFilingRowsResource: {
    name: string;
    item: Schema.Struct<{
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
    }>;
    key: "id" | "line";
    sortable: readonly ["line", "title", "artist", "album", "label", "isrc", "writer", "plays", "listeners"];
    relations: {};
    fields: readonly ("album" | "artist" | "cells" | "isrc" | "label" | "line" | "listeners" | "playId" | "plays" | "title" | "writer")[];
    full: Schema.Struct<{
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
    }>;
    projected: Schema.Struct<{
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
    }> & import("./list-resource.js").RelationFields<{}>>;
    listQuery: {
        sort: Schema.optional<Schema.refine<readonly import("./list-resource.js").SortKey<"album" | "artist" | "isrc" | "label" | "line" | "listeners" | "plays" | "title" | "writer">[], Schema.decodeTo<Schema.$Array<Schema.String>, Schema.Union<readonly [Schema.String, Schema.$Array<Schema.String>]>, never, never>>>;
        expand: Schema.optional<Schema.refine<readonly never[], Schema.decodeTo<Schema.$Array<Schema.String>, Schema.Union<readonly [Schema.String, Schema.$Array<Schema.String>]>, never, never>>>;
        fields: Schema.optional<Schema.refine<readonly ("album" | "artist" | "cells" | "isrc" | "label" | "line" | "listeners" | "playId" | "plays" | "title" | "writer")[], Schema.decodeTo<Schema.$Array<Schema.String>, Schema.Union<readonly [Schema.String, Schema.$Array<Schema.String>]>, never, never>>>;
    };
    extras: {
        sortable: readonly ["line", "title", "artist", "album", "label", "isrc", "writer", "plays", "listeners"];
        expandable: never[];
        selectable: readonly ("album" | "artist" | "cells" | "isrc" | "label" | "line" | "listeners" | "playId" | "plays" | "title" | "writer")[];
    };
    query: {
        limit: Schema.optional<Schema.decodeTo<Schema.Number, Schema.String, never, never>>;
        cursor: Schema.optional<Schema.refine<import("../../types/src/index.js").PageCursor, Schema.String>>;
        q: Schema.optional<Schema.String>;
        sort: Schema.optional<Schema.refine<readonly import("./list-resource.js").SortKey<"album" | "artist" | "isrc" | "label" | "line" | "listeners" | "plays" | "title" | "writer">[], Schema.decodeTo<Schema.$Array<Schema.String>, Schema.Union<readonly [Schema.String, Schema.$Array<Schema.String>]>, never, never>>>;
        expand: Schema.optional<Schema.refine<readonly never[], Schema.decodeTo<Schema.$Array<Schema.String>, Schema.Union<readonly [Schema.String, Schema.$Array<Schema.String>]>, never, never>>>;
        fields: Schema.optional<Schema.refine<readonly ("album" | "artist" | "cells" | "isrc" | "label" | "line" | "listeners" | "playId" | "plays" | "title" | "writer")[], Schema.decodeTo<Schema.$Array<Schema.String>, Schema.Union<readonly [Schema.String, Schema.$Array<Schema.String>]>, never, never>>>;
    };
    success: Schema.Union<readonly [Schema.Struct<{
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
    }>]>;
};
export declare const royaltyFilingRowsFilterFields: {
    q: Schema.optionalKey<Schema.String>;
    missing: Schema.optionalKey<Schema.Literals<readonly ["title", "artist", "album", "label", "isrc", "writer"]>>;
};
export declare const royaltyIssueParams: {
    issueId: Schema.refine<Uuid<RoyaltyIssue>, Schema.String>;
};
export declare const royaltySubmitPeriodInputSchema: Schema.Struct<{
    readonly target: Schema.Literals<readonly ["soundexchange", "bmi", "ascap", "sesac"]>;
    readonly from: Schema.optionalKey<Schema.refine<CalendarDate, Schema.String>>;
    readonly to: Schema.optionalKey<Schema.refine<CalendarDate, Schema.String>>;
    readonly force: Schema.optionalKey<Schema.Boolean>;
    readonly hold: Schema.optionalKey<Schema.Boolean>;
}>;
export declare const royaltySubmissionActionInputSchema: Schema.Struct<{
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
}>;
export declare const royaltyIssueActionInputSchema: Schema.Struct<{
    readonly kind: Schema.Literals<readonly ["remediate", "diagnose", "send_reply", "resolve", "escalate"]>;
    readonly note: Schema.optionalKey<Schema.String>;
    readonly replyTo: Schema.optionalKey<Schema.refine<Email, Schema.String>>;
    readonly replySubject: Schema.optionalKey<Schema.NonEmptyString>;
    readonly replyBody: Schema.optionalKey<Schema.NonEmptyString>;
}>;
export declare const royaltyPreflightQuery: {
    from: Schema.optional<Schema.refine<CalendarDate, Schema.String>>;
    to: Schema.optional<Schema.refine<CalendarDate, Schema.String>>;
    span: Schema.optional<Schema.Literals<readonly ["quarter", "month", "half-may"]>>;
    target: Schema.optional<Schema.Literals<readonly ["soundexchange", "bmi", "ascap", "sesac"]>>;
};
export declare const royaltyPreflightTargetSchema: Schema.Struct<{
    readonly target: Schema.Literals<readonly ["soundexchange", "bmi", "ascap", "sesac"]>;
    readonly from: Schema.refine<CalendarDate, Schema.String>;
    readonly to: Schema.refine<CalendarDate, Schema.String>;
    readonly ready: Schema.Boolean;
    readonly blockingCount: Schema.Int;
    readonly warningCount: Schema.Int;
    readonly listenerPerformances: Schema.Int;
    readonly listenerHours: Schema.Finite;
    readonly replyAddress: Schema.refine<Email, Schema.String>;
    readonly issues: Schema.$Array<Schema.Struct<{
        readonly severity: Schema.Literals<readonly ["error", "warning"]>;
        readonly code: Schema.Literals<readonly ["missing_isrc_and_fallback", "missing_artist", "missing_artist_and_writer", "missing_writer", "missing_service_url", "lossy_ascii", "unknown_audience"]>;
        readonly count: Schema.Int;
    }>>;
}>;
export interface RoyaltyPreflightTarget extends Schema.Struct.Type<typeof royaltyPreflightTargetSchema.fields> {
}
export declare const timeSpanSchema: Schema.Struct<{
    readonly from: Schema.refine<Timestamp, Schema.String>;
    readonly to: Schema.refine<Timestamp, Schema.String>;
}>;
export declare const dataGapsResource: {
    name: string;
    item: Schema.Struct<{
        readonly from: Schema.refine<CalendarDate, Schema.String>;
        readonly to: Schema.refine<CalendarDate, Schema.String>;
        readonly missing: Schema.Literals<readonly ["plays", "audience"]>;
    }>;
    key: "from" | "id";
    sortable: readonly ["from"];
    relations: {};
    fields: readonly ("from" | "missing" | "to")[];
    full: Schema.Struct<{
        readonly from: Schema.refine<CalendarDate, Schema.String>;
        readonly to: Schema.refine<CalendarDate, Schema.String>;
        readonly missing: Schema.Literals<readonly ["plays", "audience"]>;
    }>;
    projected: Schema.Struct<{
        readonly from: Schema.refine<CalendarDate, Schema.String>;
    } & import("./list-resource.js").OptionalFields<{
        readonly to: Schema.refine<CalendarDate, Schema.String>;
        readonly missing: Schema.Literals<readonly ["plays", "audience"]>;
    }> & import("./list-resource.js").RelationFields<{}>>;
    listQuery: {
        sort: Schema.optional<Schema.refine<readonly import("./list-resource.js").SortKey<"from">[], Schema.decodeTo<Schema.$Array<Schema.String>, Schema.Union<readonly [Schema.String, Schema.$Array<Schema.String>]>, never, never>>>;
        expand: Schema.optional<Schema.refine<readonly never[], Schema.decodeTo<Schema.$Array<Schema.String>, Schema.Union<readonly [Schema.String, Schema.$Array<Schema.String>]>, never, never>>>;
        fields: Schema.optional<Schema.refine<readonly ("from" | "missing" | "to")[], Schema.decodeTo<Schema.$Array<Schema.String>, Schema.Union<readonly [Schema.String, Schema.$Array<Schema.String>]>, never, never>>>;
    };
    extras: {
        sortable: readonly ["from"];
        expandable: never[];
        selectable: readonly ("from" | "missing" | "to")[];
    };
    query: {
        limit: Schema.optional<Schema.decodeTo<Schema.Number, Schema.String, never, never>>;
        cursor: Schema.optional<Schema.refine<import("../../types/src/index.js").PageCursor, Schema.String>>;
        q: Schema.optional<Schema.String>;
        sort: Schema.optional<Schema.refine<readonly import("./list-resource.js").SortKey<"from">[], Schema.decodeTo<Schema.$Array<Schema.String>, Schema.Union<readonly [Schema.String, Schema.$Array<Schema.String>]>, never, never>>>;
        expand: Schema.optional<Schema.refine<readonly never[], Schema.decodeTo<Schema.$Array<Schema.String>, Schema.Union<readonly [Schema.String, Schema.$Array<Schema.String>]>, never, never>>>;
        fields: Schema.optional<Schema.refine<readonly ("from" | "missing" | "to")[], Schema.decodeTo<Schema.$Array<Schema.String>, Schema.Union<readonly [Schema.String, Schema.$Array<Schema.String>]>, never, never>>>;
    };
    success: Schema.Union<readonly [Schema.Struct<{
        readonly items: Schema.$Array<Schema.Struct<{
            readonly from: Schema.refine<CalendarDate, Schema.String>;
        } & import("./list-resource.js").OptionalFields<{
            readonly to: Schema.refine<CalendarDate, Schema.String>;
            readonly missing: Schema.Literals<readonly ["plays", "audience"]>;
        }> & import("./list-resource.js").RelationFields<{}>>>;
        readonly nextCursor: Schema.NullOr<Schema.refine<import("../../types/src/index.js").PageCursor, Schema.String>>;
        readonly fields: Schema.$Array<Schema.Literals<readonly ("from" | "missing" | "to")[]>>;
    }>, Schema.Struct<{
        readonly items: Schema.$Array<Schema.Struct<{
            readonly from: Schema.refine<CalendarDate, Schema.String>;
            readonly to: Schema.refine<CalendarDate, Schema.String>;
            readonly missing: Schema.Literals<readonly ["plays", "audience"]>;
        }>>;
        readonly nextCursor: Schema.NullOr<Schema.refine<import("../../types/src/index.js").PageCursor, Schema.String>>;
    }>]>;
};
export declare const dataGapsQuery: {
    limit: Schema.optional<Schema.decodeTo<Schema.Number, Schema.String, never, never>>;
    cursor: Schema.optional<Schema.refine<import("../../types/src/index.js").PageCursor, Schema.String>>;
    q: Schema.optional<Schema.String>;
    sort: Schema.optional<Schema.refine<readonly import("./list-resource.js").SortKey<"from">[], Schema.decodeTo<Schema.$Array<Schema.String>, Schema.Union<readonly [Schema.String, Schema.$Array<Schema.String>]>, never, never>>>;
    expand: Schema.optional<Schema.refine<readonly never[], Schema.decodeTo<Schema.$Array<Schema.String>, Schema.Union<readonly [Schema.String, Schema.$Array<Schema.String>]>, never, never>>>;
    fields: Schema.optional<Schema.refine<readonly ("from" | "missing" | "to")[], Schema.decodeTo<Schema.$Array<Schema.String>, Schema.Union<readonly [Schema.String, Schema.$Array<Schema.String>]>, never, never>>>;
    from: Schema.refine<CalendarDate, Schema.String>;
    to: Schema.refine<CalendarDate, Schema.String>;
};
export declare const royaltyEnrichPeriodInputSchema: Schema.Struct<{
    readonly from: Schema.optionalKey<Schema.refine<CalendarDate, Schema.String>>;
    readonly to: Schema.optionalKey<Schema.refine<CalendarDate, Schema.String>>;
    readonly span: Schema.optionalKey<Schema.Literals<readonly ["quarter", "month", "half-may"]>>;
}>;
export declare const royaltyEnrichPeriodResultSchema: Schema.Struct<{
    readonly from: Schema.refine<CalendarDate, Schema.String>;
    readonly to: Schema.refine<CalendarDate, Schema.String>;
    readonly requeuedPlays: Schema.Int;
}>;
export { royaltyConnectionCheckSchema, royaltyHostKeyRequestSchema, royaltyHostKeyResultSchema, royaltyIssueSchema, royaltySubmissionSchema, royaltyTargetConfigInputSchema, royaltyTargetConfigSchema, };
