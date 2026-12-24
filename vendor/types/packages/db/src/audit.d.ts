import { ExternalId, MemberId, Timestamp, Uuid } from '../../types/src/index.js';
import { Schema } from 'effect';
import type { Airing } from './airing.js';
import { LiveGrantKey } from './live-grant.js';
import type { Play } from './play.js';
import type { Playlist } from './playlist.js';
import type { RetentionRule, RetentionRunBase } from './retention.js';
import type { ScheduleEntry } from './schedule.js';
import type { Show } from './show.js';
import type { ReportDeliverySettings } from './report-delivery.js';
import type { AudienceImport } from './audience-import.js';
import type { HistoryImport } from './history-import.js';
import type { PortalSurvey, RoyaltyIssue, RoyaltySubmission, RoyaltyTargetConfig } from './royalty-filing.js';
import type { Station } from './station.js';
import type { Tape } from './tape.js';
import type { Tag, Track } from './track.js';
import type { SavedView } from './view.js';
import type { Webhook } from './webhook.js';
export declare const AuditActorKind: readonly ['member', 'platform', 'relay', 'station-token', 'api-token', 'oauth-app', 'system'];
export type AuditActorKind = (typeof AuditActorKind)[number];
export type AuditActor = {
    readonly kind: 'member';
    readonly id: MemberId;
} | {
    readonly kind: 'platform';
    readonly id: ExternalId<'staff'> | null;
} | {
    readonly kind: 'relay';
    readonly id: null;
} | {
    readonly kind: 'station-token';
    readonly id: null;
} | {
    readonly kind: 'api-token';
    readonly id: ExternalId<'authApiKey'> | null;
} | {
    readonly kind: 'oauth-app';
    readonly id: ExternalId<'oauthClient'> | null;
} | {
    readonly kind: 'system';
    readonly id: null;
};
export declare const auditActorOf: (event: {
    readonly actorKind: string;
    readonly actorId: string | null;
}) => AuditActor;
export declare const AuditKind: readonly ['auth.signed-in', 'auth.signed-out', 'auth.session-expired', 'auth.passkey-added', 'auth.password-changed', 'auth.locked-out', 'air.went-live', 'air.left-air', 'air.held', 'air.kicked', 'air.cut-off', 'air.refused', 'air.taken-over', 'team.invited', 'team.joined', 'team.role-changed', 'team.removed', 'token.minted', 'token.revoked', 'app.approved', 'app.revoked', 'import.ran', 'platform.acted', 'webhook.rotated', 'royalty.target-updated', 'royalty.credentials-cleared', 'royalty.credential-removed', 'royalty.key-generated', 'royalty.submitted', 'royalty.submission-acted', 'royalty.issue-acted', 'royalty.enriched', 'history.uploaded', 'history.reviewed', 'history.applied', 'history.undone', 'royalty.surveyed', 'audience.uploaded', 'audience.reviewed', 'audience.applied', 'audience.undone', 'audience.discarded'];
export type AuditKind = (typeof AuditKind)[number];
export declare const AuditSubjectType: readonly ["station", "track", "tag", "playlist", "scheduleEntry", "tape", "show", "team", "play", "role", "liveGrant", "audit", "view", "retentionRule", "retentionRun", "reportDelivery", "royaltyTarget", "royaltySubmission", "royaltyIssue", "historyImport", "royaltySurvey", "audienceImport", "webhook", "sourceKey", "auth", "air"];
export type AuditSubjectType = (typeof AuditSubjectType)[number];
export declare const AuditVerb: readonly ['created', 'updated', 'deleted', 'tagged', 'resegmented', 'revoked', 'rotated', 'regenerated', 'trashed', 'restored', 'purged', 'archived', 'skipped-in-rotation'];
export type AuditVerb = (typeof AuditVerb)[number];
export declare const AuditLifecycleKind: Schema.TemplateLiteral<readonly [Schema.Literals<readonly ["station", "track", "tag", "playlist", "scheduleEntry", "tape", "show", "team", "play", "role", "liveGrant", "audit", "view", "retentionRule", "retentionRun", "reportDelivery", "royaltyTarget", "royaltySubmission", "royaltyIssue", "historyImport", "royaltySurvey", "audienceImport", "webhook", "sourceKey", "auth", "air"]>, ".", Schema.Literals<readonly ["created", "updated", "deleted", "tagged", "resegmented", "revoked", "rotated", "regenerated", "trashed", "restored", "purged", "archived", "skipped-in-rotation"]>]>;
export type AuditLifecycleKind = typeof AuditLifecycleKind.Type;
export declare const AuditEventKind: Schema.Union<readonly [Schema.Literals<readonly ["auth.signed-in", "auth.signed-out", "auth.session-expired", "auth.passkey-added", "auth.password-changed", "auth.locked-out", "air.went-live", "air.left-air", "air.held", "air.kicked", "air.cut-off", "air.refused", "air.taken-over", "team.invited", "team.joined", "team.role-changed", "team.removed", "token.minted", "token.revoked", "app.approved", "app.revoked", "import.ran", "platform.acted", "webhook.rotated", "royalty.target-updated", "royalty.credentials-cleared", "royalty.credential-removed", "royalty.key-generated", "royalty.submitted", "royalty.submission-acted", "royalty.issue-acted", "royalty.enriched", "history.uploaded", "history.reviewed", "history.applied", "history.undone", "royalty.surveyed", "audience.uploaded", "audience.reviewed", "audience.applied", "audience.undone", "audience.discarded"]>, Schema.TemplateLiteral<readonly [Schema.Literals<readonly ["station", "track", "tag", "playlist", "scheduleEntry", "tape", "show", "team", "play", "role", "liveGrant", "audit", "view", "retentionRule", "retentionRun", "reportDelivery", "royaltyTarget", "royaltySubmission", "royaltyIssue", "historyImport", "royaltySurvey", "audienceImport", "webhook", "sourceKey", "auth", "air"]>, ".", Schema.Literals<readonly ["created", "updated", "deleted", "tagged", "resegmented", "revoked", "rotated", "regenerated", "trashed", "restored", "purged", "archived", "skipped-in-rotation"]>]>]>;
export type AuditEventKind = typeof AuditEventKind.Type;
export type UnrecognisedAuditKind = string & {
    _unrecognisedAuditKindBrand: 'UnrecognisedAuditKind';
};
declare const auditSubjectId: {
    readonly station: Schema.refine<Uuid<Station>, Schema.String>;
    readonly track: Schema.refine<Uuid<Track>, Schema.String>;
    readonly tag: Schema.refine<Uuid<Tag>, Schema.String>;
    readonly playlist: Schema.refine<Uuid<Playlist>, Schema.String>;
    readonly scheduleEntry: Schema.refine<Uuid<ScheduleEntry>, Schema.String>;
    readonly tape: Schema.refine<Uuid<Tape>, Schema.String>;
    readonly show: Schema.refine<Uuid<Show>, Schema.String>;
    readonly team: Schema.refine<MemberId, Schema.String>;
    readonly play: Schema.refine<Uuid<Play>, Schema.String>;
    readonly role: Schema.refine<ExternalId<"authRole">, Schema.NonEmptyString>;
    readonly liveGrant: Schema.refine<LiveGrantKey, Schema.String>;
    readonly audit: Schema.refine<Uuid<AuditEvent>, Schema.String>;
    readonly view: Schema.refine<Uuid<SavedView>, Schema.String>;
    readonly retentionRule: Schema.refine<Uuid<RetentionRule>, Schema.String>;
    readonly retentionRun: Schema.refine<Uuid<RetentionRunBase>, Schema.String>;
    readonly reportDelivery: Schema.refine<Uuid<ReportDeliverySettings>, Schema.String>;
    readonly royaltyTarget: Schema.refine<Uuid<RoyaltyTargetConfig>, Schema.String>;
    readonly royaltySubmission: Schema.refine<Uuid<RoyaltySubmission>, Schema.String>;
    readonly royaltyIssue: Schema.refine<Uuid<RoyaltyIssue>, Schema.String>;
    readonly historyImport: Schema.refine<Uuid<HistoryImport>, Schema.String>;
    readonly royaltySurvey: Schema.refine<Uuid<PortalSurvey>, Schema.String>;
    readonly audienceImport: Schema.refine<Uuid<AudienceImport>, Schema.String>;
    readonly webhook: Schema.refine<Uuid<Webhook>, Schema.String>;
    readonly sourceKey: Schema.refine<MemberId, Schema.String>;
    readonly auth: Schema.refine<MemberId, Schema.String>;
    readonly air: Schema.refine<Uuid<Airing>, Schema.String>;
};
type AuditSubjectIds = {
    readonly [T in AuditSubjectType]: (typeof auditSubjectId)[T]['Type'];
};
export type AuditSubject = {
    readonly [T in AuditSubjectType]: {
        readonly type: T;
        readonly id: AuditSubjectIds[T];
    };
}[AuditSubjectType];
export declare const auditSubjectOf: (event: {
    readonly subjectType: string | null;
    readonly subjectId: string | null;
}) => AuditSubject | null;
export declare const auditEventSchema: Schema.Struct<{
    readonly id: Schema.refine<Uuid<AuditEvent>, Schema.String>;
    readonly at: Schema.refine<Timestamp, Schema.String>;
    readonly stationId: Schema.refine<Uuid<Station>, Schema.String>;
    readonly actorKind: Schema.Literals<readonly ["member", "platform", "relay", "station-token", "api-token", "oauth-app", "system"]>;
    readonly actorId: Schema.NullOr<Schema.String>;
    readonly actorLabel: Schema.NullOr<Schema.String>;
    readonly kind: Schema.Union<readonly [Schema.Union<readonly [Schema.Literals<readonly ["auth.signed-in", "auth.signed-out", "auth.session-expired", "auth.passkey-added", "auth.password-changed", "auth.locked-out", "air.went-live", "air.left-air", "air.held", "air.kicked", "air.cut-off", "air.refused", "air.taken-over", "team.invited", "team.joined", "team.role-changed", "team.removed", "token.minted", "token.revoked", "app.approved", "app.revoked", "import.ran", "platform.acted", "webhook.rotated", "royalty.target-updated", "royalty.credentials-cleared", "royalty.credential-removed", "royalty.key-generated", "royalty.submitted", "royalty.submission-acted", "royalty.issue-acted", "royalty.enriched", "history.uploaded", "history.reviewed", "history.applied", "history.undone", "royalty.surveyed", "audience.uploaded", "audience.reviewed", "audience.applied", "audience.undone", "audience.discarded"]>, Schema.TemplateLiteral<readonly [Schema.Literals<readonly ["station", "track", "tag", "playlist", "scheduleEntry", "tape", "show", "team", "play", "role", "liveGrant", "audit", "view", "retentionRule", "retentionRun", "reportDelivery", "royaltyTarget", "royaltySubmission", "royaltyIssue", "historyImport", "royaltySurvey", "audienceImport", "webhook", "sourceKey", "auth", "air"]>, ".", Schema.Literals<readonly ["created", "updated", "deleted", "tagged", "resegmented", "revoked", "rotated", "regenerated", "trashed", "restored", "purged", "archived", "skipped-in-rotation"]>]>]>, Schema.refine<UnrecognisedAuditKind, Schema.String>]>;
    readonly subjectType: Schema.NullOr<Schema.String>;
    readonly subjectId: Schema.NullOr<Schema.String>;
    readonly detail: Schema.Unknown;
    readonly requestId: Schema.NullOr<Schema.refine<ExternalId<"cloudflareRay">, Schema.NonEmptyString>>;
}>;
export interface AuditEvent extends Schema.Struct.Type<typeof auditEventSchema.fields> {
}
export declare const auditActorLabel: (candidates: {
    readonly displayName?: string | null | undefined;
    readonly name: string | null;
    readonly email: string;
}) => string;
export {};
