import { Email, ExternalId, Hostname, ObjectKey, Secret, SshHostKeyFingerprint, SshPublicKey, Timestamp, Url, Uuid } from '../../types/src/index.js';
import { Schema } from 'effect';
import { CalendarDate } from './calendar-date.js';
import type { Station } from './station.js';
export declare const RoyaltyTarget: readonly ['soundexchange', 'bmi', 'ascap', 'sesac'];
export type RoyaltyTarget = (typeof RoyaltyTarget)[number];
export declare const RoyaltyTransport: readonly ['email', 'sftp', 'browser'];
export type RoyaltyTransport = (typeof RoyaltyTransport)[number];
export declare const RoyaltySubmissionStatus: readonly ['pending', 'preflight_failed', 'awaiting_approval', 'awaiting_mfa', 'submitting', 'submitted', 'filed_elsewhere', 'accepted', 'rejected', 'remediating', 'needs_human'];
export type RoyaltySubmissionStatus = (typeof RoyaltySubmissionStatus)[number];
export declare const RoyaltyIssueSource: readonly ['preflight', 'email', 'portal'];
export type RoyaltyIssueSource = (typeof RoyaltyIssueSource)[number];
export declare const RoyaltyIssueCategory: readonly ['format_error', 'missing_isrc', 'missing_metadata', 'ath_mismatch', 'duplicate_period', 'audit_request', 'billing_dispute', 'auth_failed', 'other'];
export type RoyaltyIssueCategory = (typeof RoyaltyIssueCategory)[number];
export declare const RoyaltyIssueStatus: readonly ['open', 'auto_remediating', 'awaiting_approval', 'resolved', 'escalated'];
export type RoyaltyIssueStatus = (typeof RoyaltyIssueStatus)[number];
export declare const RoyaltyIssueTier: readonly [1, 2, 3, 4];
export type RoyaltyIssueTier = (typeof RoyaltyIssueTier)[number];
export declare const RoyaltyExportIssueCode: readonly ['missing_isrc_and_fallback', 'missing_artist', 'missing_artist_and_writer', 'missing_writer', 'missing_service_url', 'lossy_ascii', 'unknown_audience'];
export type RoyaltyExportIssueCode = (typeof RoyaltyExportIssueCode)[number];
export declare const royaltyPreflightIssueSchema: Schema.Struct<{
    readonly severity: Schema.Literals<readonly ["error", "warning"]>;
    readonly code: Schema.Literals<readonly ["missing_isrc_and_fallback", "missing_artist", "missing_artist_and_writer", "missing_writer", "missing_service_url", "lossy_ascii", "unknown_audience"]>;
    readonly count: Schema.Int;
}>;
export interface RoyaltyPreflightIssue extends Schema.Struct.Type<typeof royaltyPreflightIssueSchema.fields> {
}
export declare const royaltyCredentialsPayloadSchema: Schema.Struct<{
    readonly username: Schema.optionalKey<Schema.NullishOr<Schema.String>>;
    readonly password: Schema.optionalKey<Schema.NullishOr<Schema.refine<Secret<"royaltyCredential">, Schema.NonEmptyString>>>;
    readonly totpSeed: Schema.optionalKey<Schema.NullishOr<Schema.refine<Secret<"royaltyCredential">, Schema.NonEmptyString>>>;
    readonly sftpPrivateKey: Schema.optionalKey<Schema.NullishOr<Schema.refine<Secret<"royaltyCredential">, Schema.NonEmptyString>>>;
    readonly accountNumber: Schema.optionalKey<Schema.NullishOr<Schema.String>>;
}>;
export interface RoyaltyCredentialsPayload extends Schema.Struct.Type<typeof royaltyCredentialsPayloadSchema.fields> {
}
export declare const RoyaltyCredentialField: readonly ['username', 'password', 'totpSeed', 'sftpPrivateKey'];
export type RoyaltyCredentialField = (typeof RoyaltyCredentialField)[number];
export declare const royaltyCredentialFieldsSchema: Schema.$Array<Schema.Literals<readonly ["username", "password", "totpSeed", "sftpPrivateKey"]>>;
export declare const royaltyTargetConfigSchema: Schema.Struct<{
    readonly createdAt: Schema.refine<Timestamp, Schema.String>;
    readonly updatedAt: Schema.refine<Timestamp, Schema.String>;
    readonly deletedAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<Timestamp, Schema.String>>>;
    readonly id: Schema.refine<Uuid<RoyaltyTargetConfig>, Schema.String>;
    readonly stationId: Schema.refine<Uuid<Station>, Schema.String>;
    readonly target: Schema.Literals<readonly ["soundexchange", "bmi", "ascap", "sesac"]>;
    readonly enabled: Schema.Boolean;
    readonly transport: Schema.Literals<readonly ["email", "sftp", "browser"]>;
    readonly transmissionCategory: Schema.Literals<readonly ["A", "B", "C", "H", "I", "J", "K"]>;
    readonly accountNumber: Schema.optionalKey<Schema.NullishOr<Schema.String>>;
    readonly destinationEmail: Schema.optionalKey<Schema.NullishOr<Schema.refine<Email, Schema.String>>>;
    readonly sftpHost: Schema.optionalKey<Schema.NullishOr<Schema.String>>;
    readonly sftpPort: Schema.Int;
    readonly sftpPath: Schema.optionalKey<Schema.NullishOr<Schema.String>>;
    readonly sftpHostKeyFingerprint: Schema.optionalKey<Schema.NullishOr<Schema.decodeTo<Schema.refine<SshHostKeyFingerprint, Schema.String>, Schema.String, never, never>>>;
    readonly sftpPublicKey: Schema.optionalKey<Schema.NullishOr<Schema.refine<SshPublicKey, Schema.String>>>;
    readonly requireApproval: Schema.Boolean;
    readonly hasCredentials: Schema.Boolean;
    readonly credentialFields: Schema.optionalKey<Schema.NullishOr<Schema.$Array<Schema.Literals<readonly ["username", "password", "totpSeed", "sftpPrivateKey"]>>>>;
    readonly credentialsUpdatedAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<Timestamp, Schema.String>>>;
    readonly hasSessionState: Schema.Boolean;
    readonly addedAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<Timestamp, Schema.String>>>;
}>;
export interface RoyaltyTargetConfig extends Schema.Struct.Type<typeof royaltyTargetConfigSchema.fields> {
}
export declare const royaltyTargetConfigInputSchema: Schema.Struct<{
    readonly enabled: Schema.Boolean;
    readonly transport: Schema.Literals<readonly ["email", "sftp", "browser"]>;
    readonly transmissionCategory: Schema.Literals<readonly ["A", "B", "C", "H", "I", "J", "K"]>;
    readonly accountNumber: Schema.optionalKey<Schema.NullishOr<Schema.String>>;
    readonly destinationEmail: Schema.optionalKey<Schema.NullishOr<Schema.refine<Email, Schema.String>>>;
    readonly sftpHost: Schema.optionalKey<Schema.NullishOr<Schema.String>>;
    readonly sftpPort: Schema.optionalKey<Schema.Int>;
    readonly sftpPath: Schema.optionalKey<Schema.NullishOr<Schema.String>>;
    readonly sftpHostKeyFingerprint: Schema.optionalKey<Schema.NullishOr<Schema.decodeTo<Schema.refine<SshHostKeyFingerprint, Schema.String>, Schema.String, never, never>>>;
    readonly requireApproval: Schema.Boolean;
    readonly added: Schema.optionalKey<Schema.Boolean>;
    readonly credentials: Schema.optionalKey<Schema.Struct<{
        readonly username: Schema.optionalKey<Schema.NullishOr<Schema.String>>;
        readonly password: Schema.optionalKey<Schema.NullishOr<Schema.refine<Secret<"royaltyCredential">, Schema.NonEmptyString>>>;
        readonly totpSeed: Schema.optionalKey<Schema.NullishOr<Schema.refine<Secret<"royaltyCredential">, Schema.NonEmptyString>>>;
        readonly sftpPrivateKey: Schema.optionalKey<Schema.NullishOr<Schema.refine<Secret<"royaltyCredential">, Schema.NonEmptyString>>>;
        readonly accountNumber: Schema.optionalKey<Schema.NullishOr<Schema.String>>;
    }>>;
}>;
export interface RoyaltyTargetConfigInput extends Schema.Struct.Type<typeof royaltyTargetConfigInputSchema.fields> {
}
export declare const royaltyHostKeyRequestSchema: Schema.Struct<{
    readonly host: Schema.refine<Hostname, Schema.String>;
    readonly port: Schema.Int;
}>;
export interface RoyaltyHostKeyRequest extends Schema.Struct.Type<typeof royaltyHostKeyRequestSchema.fields> {
}
export declare const royaltyHostKeySchema: Schema.Struct<{
    readonly host: Schema.refine<Hostname, Schema.String>;
    readonly port: Schema.Int;
    readonly fingerprint: Schema.decodeTo<Schema.refine<SshHostKeyFingerprint, Schema.String>, Schema.String, never, never>;
}>;
export interface RoyaltyHostKey extends Schema.Struct.Type<typeof royaltyHostKeySchema.fields> {
}
export declare const RoyaltyConnectionFailure: readonly ['not_configured', 'service_unavailable', 'host_not_allowed', 'unreachable', 'host_key_mismatch', 'auth_failed', 'path_missing', 'permission_denied', 'mfa_required', 'captcha', 'portal_off_origin', 'portal_refused', 'page_not_loaded', 'login_not_confirmed', 'model_unavailable', 'unknown'];
export type RoyaltyConnectionFailure = (typeof RoyaltyConnectionFailure)[number];
export declare const royaltyHostKeyResultSchema: Schema.Union<readonly [Schema.Struct<{
    readonly ok: Schema.Literal<true>;
    readonly hostKey: Schema.Struct<{
        readonly host: Schema.refine<Hostname, Schema.String>;
        readonly port: Schema.Int;
        readonly fingerprint: Schema.decodeTo<Schema.refine<SshHostKeyFingerprint, Schema.String>, Schema.String, never, never>;
    }>;
}>, Schema.Struct<{
    readonly ok: Schema.Literal<false>;
    readonly failure: Schema.Literals<readonly ["not_configured", "service_unavailable", "host_not_allowed", "unreachable", "host_key_mismatch", "auth_failed", "path_missing", "permission_denied", "mfa_required", "captcha", "portal_off_origin", "portal_refused", "page_not_loaded", "login_not_confirmed", "model_unavailable", "unknown"]>;
}>]>;
export type RoyaltyHostKeyResult = typeof royaltyHostKeyResultSchema.Type;
export declare const RoyaltyTestableTransport: readonly ['sftp', 'browser'];
export type RoyaltyTestableTransport = (typeof RoyaltyTestableTransport)[number];
export declare const royaltyConnectionCheckSchema: Schema.Union<readonly [Schema.Struct<{
    readonly ok: Schema.Literal<true>;
    readonly transport: Schema.Literals<readonly ["sftp", "browser"]>;
    readonly checkedAt: Schema.refine<Timestamp, Schema.String>;
}>, Schema.Struct<{
    readonly ok: Schema.Literal<false>;
    readonly transport: Schema.Literals<readonly ["sftp", "browser"]>;
    readonly failure: Schema.Literals<readonly ["not_configured", "service_unavailable", "host_not_allowed", "unreachable", "host_key_mismatch", "auth_failed", "path_missing", "permission_denied", "mfa_required", "captcha", "portal_off_origin", "portal_refused", "page_not_loaded", "login_not_confirmed", "model_unavailable", "unknown"]>;
    readonly host: Schema.optionalKey<Schema.refine<Hostname, Schema.String>>;
    readonly checkedAt: Schema.refine<Timestamp, Schema.String>;
}>]>;
export type RoyaltyConnectionCheck = typeof royaltyConnectionCheckSchema.Type;
export declare const royaltyFinancialInputsSchema: Schema.Struct<{
    readonly advertisingRevenue: Schema.optionalKey<Schema.String>;
    readonly commissionsAndReferralFees: Schema.optionalKey<Schema.String>;
    readonly donationsAndContributions: Schema.optionalKey<Schema.String>;
    readonly tradeAndBarter: Schema.optionalKey<Schema.String>;
    readonly badDebtsRecovered: Schema.optionalKey<Schema.String>;
    readonly lessAgencyCommissions: Schema.optionalKey<Schema.String>;
    readonly lessBadDebts: Schema.optionalKey<Schema.String>;
    readonly note: Schema.optionalKey<Schema.String>;
}>;
export interface RoyaltyFinancialInputs extends Schema.Struct.Type<typeof royaltyFinancialInputsSchema.fields> {
}
export declare const royaltySubmissionSchema: Schema.Struct<{
    readonly createdAt: Schema.refine<Timestamp, Schema.String>;
    readonly updatedAt: Schema.refine<Timestamp, Schema.String>;
    readonly deletedAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<Timestamp, Schema.String>>>;
    readonly id: Schema.refine<Uuid<RoyaltySubmission>, Schema.String>;
    readonly stationId: Schema.refine<Uuid<Station>, Schema.String>;
    readonly target: Schema.Literals<readonly ["soundexchange", "bmi", "ascap", "sesac"]>;
    readonly transport: Schema.Literals<readonly ["email", "sftp", "browser"]>;
    readonly periodFrom: Schema.refine<CalendarDate, Schema.String>;
    readonly periodTo: Schema.refine<CalendarDate, Schema.String>;
    readonly status: Schema.Literals<readonly ["pending", "preflight_failed", "awaiting_approval", "awaiting_mfa", "submitting", "submitted", "filed_elsewhere", "accepted", "rejected", "remediating", "needs_human"]>;
    readonly attempt: Schema.Int;
    readonly workflowInstanceId: Schema.optionalKey<Schema.NullishOr<Schema.refine<ExternalId<"workflowInstance">, Schema.NonEmptyString>>>;
    readonly artifactKey: Schema.optionalKey<Schema.NullishOr<Schema.refine<ObjectKey, Schema.NonEmptyString>>>;
    readonly proofKey: Schema.optionalKey<Schema.NullishOr<Schema.refine<ObjectKey, Schema.NonEmptyString>>>;
    readonly liveViewUrl: Schema.optionalKey<Schema.NullishOr<Schema.refine<Url, Schema.String>>>;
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
export interface RoyaltySubmission extends Schema.Struct.Type<typeof royaltySubmissionSchema.fields> {
}
export declare const royaltyIssueSchema: Schema.Struct<{
    readonly createdAt: Schema.refine<Timestamp, Schema.String>;
    readonly updatedAt: Schema.refine<Timestamp, Schema.String>;
    readonly deletedAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<Timestamp, Schema.String>>>;
    readonly id: Schema.refine<Uuid<RoyaltyIssue>, Schema.String>;
    readonly stationId: Schema.refine<Uuid<Station>, Schema.String>;
    readonly submissionId: Schema.optionalKey<Schema.NullishOr<Schema.refine<Uuid<RoyaltySubmission>, Schema.String>>>;
    readonly target: Schema.Literals<readonly ["soundexchange", "bmi", "ascap", "sesac"]>;
    readonly source: Schema.Literals<readonly ["preflight", "email", "portal"]>;
    readonly tier: Schema.Literals<readonly [1, 2, 3, 4]>;
    readonly category: Schema.Literals<readonly ["format_error", "missing_isrc", "missing_metadata", "ath_mismatch", "duplicate_period", "audit_request", "billing_dispute", "auth_failed", "other"]>;
    readonly summary: Schema.NonEmptyString;
    readonly rawMailKey: Schema.optionalKey<Schema.NullishOr<Schema.refine<ObjectKey, Schema.NonEmptyString>>>;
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
export interface RoyaltyIssue extends Schema.Struct.Type<typeof royaltyIssueSchema.fields> {
}
export declare const decodeRoyaltyTargetRow: (input: unknown, options?: import("effect/SchemaAST").ParseOptions) => import("effect/Effect").Effect<{
    readonly createdAt: Timestamp;
    readonly updatedAt: Timestamp;
    readonly deletedAt?: Timestamp | null | undefined;
    readonly id: Uuid<RoyaltyTargetConfig>;
    readonly stationId: Uuid<Station>;
    readonly target: "ascap" | "bmi" | "sesac" | "soundexchange";
    readonly transport: "browser" | "email" | "sftp";
    readonly transmissionCategory: "A" | "B" | "C" | "H" | "I" | "J" | "K";
    readonly accountNumber?: string | null | undefined;
    readonly destinationEmail?: Email | null | undefined;
    readonly sftpHost?: string | null | undefined;
    readonly sftpPort: number;
    readonly sftpPath?: string | null | undefined;
    readonly sftpHostKeyFingerprint?: SshHostKeyFingerprint | null | undefined;
    readonly sftpPublicKey?: SshPublicKey | null | undefined;
    readonly credentialsUpdatedAt?: Timestamp | null | undefined;
    readonly addedAt?: Timestamp | null | undefined;
    readonly enabled: boolean;
    readonly requireApproval: boolean;
    readonly hasCredentials: boolean;
    readonly hasSessionState: boolean;
    readonly credentialFields?: readonly ("password" | "sftpPrivateKey" | "totpSeed" | "username")[] | null | undefined;
}, Schema.SchemaError, never>;
export declare const encodeRoyaltyCredentialFields: (input: readonly ("password" | "sftpPrivateKey" | "totpSeed" | "username")[], options?: import("effect/SchemaAST").ParseOptions) => string;
export declare const decodeRoyaltySubmissionRow: (input: unknown, options?: import("effect/SchemaAST").ParseOptions) => import("effect/Effect").Effect<{
    readonly createdAt: Timestamp;
    readonly updatedAt: Timestamp;
    readonly deletedAt?: Timestamp | null | undefined;
    readonly id: Uuid<RoyaltySubmission>;
    readonly stationId: Uuid<Station>;
    readonly target: "ascap" | "bmi" | "sesac" | "soundexchange";
    readonly transport: "browser" | "email" | "sftp";
    readonly periodFrom: CalendarDate;
    readonly periodTo: CalendarDate;
    readonly status: "accepted" | "awaiting_approval" | "awaiting_mfa" | "filed_elsewhere" | "needs_human" | "pending" | "preflight_failed" | "rejected" | "remediating" | "submitted" | "submitting";
    readonly attempt: number;
    readonly workflowInstanceId?: ExternalId<"workflowInstance"> | null | undefined;
    readonly artifactKey?: ObjectKey | null | undefined;
    readonly proofKey?: ObjectKey | null | undefined;
    readonly liveViewUrl?: Url | null | undefined;
    readonly externalReference?: string | null | undefined;
    readonly lastError?: string | null | undefined;
    readonly submittedAt?: Timestamp | null | undefined;
    readonly resolvedAt?: Timestamp | null | undefined;
    readonly preflightIssues: readonly {
        readonly severity: "error" | "warning";
        readonly code: "lossy_ascii" | "missing_artist" | "missing_artist_and_writer" | "missing_isrc_and_fallback" | "missing_service_url" | "missing_writer" | "unknown_audience";
        readonly count: number;
    }[];
    readonly agentTrace: readonly string[];
}, Schema.SchemaError, never>;
export declare const decodeRoyaltyIssueRow: (input: unknown, options?: import("effect/SchemaAST").ParseOptions) => import("effect/Effect").Effect<{
    readonly createdAt: Timestamp;
    readonly updatedAt: Timestamp;
    readonly deletedAt?: Timestamp | null | undefined;
    readonly id: Uuid<RoyaltyIssue>;
    readonly stationId: Uuid<Station>;
    readonly submissionId?: Uuid<RoyaltySubmission> | null | undefined;
    readonly target: "ascap" | "bmi" | "sesac" | "soundexchange";
    readonly source: "email" | "portal" | "preflight";
    readonly tier: 1 | 2 | 3 | 4;
    readonly category: "ath_mismatch" | "audit_request" | "auth_failed" | "billing_dispute" | "duplicate_period" | "format_error" | "missing_isrc" | "missing_metadata" | "other";
    readonly summary: string;
    readonly rawMailKey?: ObjectKey | null | undefined;
    readonly status: "auto_remediating" | "awaiting_approval" | "escalated" | "open" | "resolved";
    readonly proposedAction?: string | null | undefined;
    readonly resolutionNote?: string | null | undefined;
    readonly agentAnalysis?: string | null | undefined;
    readonly draftReplyTo?: Email | null | undefined;
    readonly draftReplySubject?: string | null | undefined;
    readonly draftReplyBody?: string | null | undefined;
    readonly replySentAt?: Timestamp | null | undefined;
    readonly affectedRows: readonly string[];
}, Schema.SchemaError, never>;
export declare const PortalPeriodStatus: readonly ['filed', 'outstanding', 'in_progress', 'unknown'];
export type PortalPeriodStatus = (typeof PortalPeriodStatus)[number];
export declare const PortalPeriodStage: readonly ['started', 'received', 'processing', 'approved', 'not_required'];
export type PortalPeriodStage = (typeof PortalPeriodStage)[number];
export declare const portalPeriodClaimSchema: Schema.Struct<{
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
}>;
export declare const portalPeriodSchema: Schema.Struct<{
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
    readonly source: Schema.optionalKey<Schema.NullishOr<Schema.refine<Url, Schema.String>>>;
}>;
export interface PortalPeriod extends Schema.Struct.Type<typeof portalPeriodSchema.fields> {
}
export declare const portalLicenseSchema: Schema.Struct<{
    readonly name: Schema.NonEmptyString;
    readonly status: Schema.optionalKey<Schema.NullishOr<Schema.String>>;
    readonly startsOn: Schema.optionalKey<Schema.NullishOr<Schema.refine<CalendarDate, Schema.String>>>;
    readonly endsOn: Schema.optionalKey<Schema.NullishOr<Schema.refine<CalendarDate, Schema.String>>>;
    readonly evidence: Schema.NonEmptyString;
}>;
export interface PortalLicense extends Schema.Struct.Type<typeof portalLicenseSchema.fields> {
}
export declare const PortalSection: readonly ['due', 'past', 'balance', 'licenses'];
export type PortalSection = (typeof PortalSection)[number];
export declare const PortalAccess: readonly ['shown', 'unavailable'];
export type PortalAccess = (typeof PortalAccess)[number];
export declare const portalSectionSchema: Schema.Struct<{
    readonly section: Schema.Literals<readonly ["due", "past", "balance", "licenses"]>;
    readonly access: Schema.Literals<readonly ["shown", "unavailable"]>;
    readonly evidence: Schema.NonEmptyString;
    readonly readAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<Timestamp, Schema.String>>>;
}>;
export interface PortalSectionRead extends Schema.Struct.Type<typeof portalSectionSchema.fields> {
}
export declare const portalSurveyClaimsSchema: Schema.Struct<{
    readonly accountNumber: Schema.optionalKey<Schema.NullishOr<Schema.String>>;
    readonly licenseeName: Schema.optionalKey<Schema.NullishOr<Schema.String>>;
    readonly licenses: Schema.$Array<Schema.Struct<{
        readonly name: Schema.NonEmptyString;
        readonly status: Schema.optionalKey<Schema.NullishOr<Schema.String>>;
        readonly startsOn: Schema.optionalKey<Schema.NullishOr<Schema.refine<CalendarDate, Schema.String>>>;
        readonly endsOn: Schema.optionalKey<Schema.NullishOr<Schema.refine<CalendarDate, Schema.String>>>;
        readonly evidence: Schema.NonEmptyString;
    }>>;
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
    }>>;
    readonly balance: Schema.optionalKey<Schema.NullishOr<Schema.String>>;
    readonly sections: Schema.optionalKey<Schema.NullishOr<Schema.$Array<Schema.Struct<{
        readonly section: Schema.Literals<readonly ["due", "past", "balance", "licenses"]>;
        readonly access: Schema.Literals<readonly ["shown", "unavailable"]>;
        readonly evidence: Schema.NonEmptyString;
        readonly readAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<Timestamp, Schema.String>>>;
    }>>>>;
    readonly notices: Schema.$Array<Schema.NonEmptyString>;
}>;
export interface PortalSurveyClaims extends Schema.Struct.Type<typeof portalSurveyClaimsSchema.fields> {
}
export declare const portalSurveyResultSchema: Schema.Struct<{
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
        readonly source: Schema.optionalKey<Schema.NullishOr<Schema.refine<Url, Schema.String>>>;
    }>>;
    readonly incomplete: Schema.optionalKey<Schema.NullishOr<Schema.Boolean>>;
}>;
export interface PortalSurveyResult extends Schema.Struct.Type<typeof portalSurveyResultSchema.fields> {
}
export declare const PortalSurveyStatus: readonly ['running', 'complete', 'failed'];
export type PortalSurveyStatus = (typeof PortalSurveyStatus)[number];
export declare const PortalSurveyFailure: readonly ["not_configured", "service_unavailable", "host_not_allowed", "unreachable", "host_key_mismatch", "auth_failed", "path_missing", "permission_denied", "mfa_required", "captcha", "portal_off_origin", "portal_refused", "page_not_loaded", "login_not_confirmed", "model_unavailable", "unknown", "survey_incomplete"];
export type PortalSurveyFailure = (typeof PortalSurveyFailure)[number];
export declare const portalSurveySchema: Schema.Struct<{
    readonly createdAt: Schema.refine<Timestamp, Schema.String>;
    readonly updatedAt: Schema.refine<Timestamp, Schema.String>;
    readonly deletedAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<Timestamp, Schema.String>>>;
    readonly id: Schema.refine<Uuid<PortalSurvey>, Schema.String>;
    readonly stationId: Schema.refine<Uuid<Station>, Schema.String>;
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
            readonly source: Schema.optionalKey<Schema.NullishOr<Schema.refine<Url, Schema.String>>>;
        }>>;
        readonly incomplete: Schema.optionalKey<Schema.NullishOr<Schema.Boolean>>;
    }>>>;
    readonly agentTrace: Schema.$Array<Schema.String>;
    readonly workflowInstanceId: Schema.optionalKey<Schema.NullishOr<Schema.refine<ExternalId<"workflowInstance">, Schema.NonEmptyString>>>;
    readonly finishedAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<Timestamp, Schema.String>>>;
}>;
export interface PortalSurvey extends Schema.Struct.Type<typeof portalSurveySchema.fields> {
}
export declare const decodePortalSurveyRow: (input: unknown, options?: import("effect/SchemaAST").ParseOptions) => import("effect/Effect").Effect<{
    readonly createdAt: Timestamp;
    readonly updatedAt: Timestamp;
    readonly deletedAt?: Timestamp | null | undefined;
    readonly id: Uuid<PortalSurvey>;
    readonly stationId: Uuid<Station>;
    readonly target: "ascap" | "bmi" | "sesac" | "soundexchange";
    readonly status: "complete" | "failed" | "running";
    readonly failure?: "auth_failed" | "captcha" | "host_key_mismatch" | "host_not_allowed" | "login_not_confirmed" | "mfa_required" | "model_unavailable" | "not_configured" | "page_not_loaded" | "path_missing" | "permission_denied" | "portal_off_origin" | "portal_refused" | "service_unavailable" | "survey_incomplete" | "unknown" | "unreachable" | null | undefined;
    readonly workflowInstanceId?: ExternalId<"workflowInstance"> | null | undefined;
    readonly finishedAt?: Timestamp | null | undefined;
    readonly result?: {
        readonly accountNumber?: string | null | undefined;
        readonly licenseeName?: string | null | undefined;
        readonly licenses: readonly {
            readonly name: string;
            readonly status?: string | null | undefined;
            readonly startsOn?: CalendarDate | null | undefined;
            readonly endsOn?: CalendarDate | null | undefined;
            readonly evidence: string;
        }[];
        readonly balance?: string | null | undefined;
        readonly sections?: readonly {
            readonly section: "balance" | "due" | "licenses" | "past";
            readonly access: "shown" | "unavailable";
            readonly evidence: string;
            readonly readAt?: Timestamp | null | undefined;
        }[] | null | undefined;
        readonly notices: readonly string[];
        readonly periods: readonly {
            readonly from: CalendarDate;
            readonly to: CalendarDate;
            readonly status: "filed" | "in_progress" | "outstanding" | "unknown";
            readonly kind: string;
            readonly dueOn?: CalendarDate | null | undefined;
            readonly reference?: string | null | undefined;
            readonly stage?: "approved" | "not_required" | "processing" | "received" | "started" | null | undefined;
            readonly filedOn?: CalendarDate | null | undefined;
            readonly amount?: string | null | undefined;
            readonly evidence: string;
            readonly source?: Url | null | undefined;
        }[];
        readonly incomplete?: boolean | null | undefined;
    } | null | undefined;
    readonly agentTrace: readonly string[];
}, Schema.SchemaError, never>;
