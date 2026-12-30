import { type ImportRun, PageCursor } from '@sweet.beats/console-api';
import {
  type AudienceImport,
  CalendarDate,
  type HistoryImport,
  type Play,
  type PlayExport,
  type Playlist,
  type PlaylistVersion,
  type RetentionRule,
  type RoyaltyIssue,
  type RoyaltySubmission,
  type SavedView,
  type ScheduleEntry,
  type Show,
  StationSlug,
  type Tag,
  type Tape,
  TapeSlug,
  type Track,
  ViewRef,
  type Webhook,
  type WebhookDelivery,
} from '@sweet.beats/db';
import { ApiToken, ExternalId, MemberId, Timestamp, Uuid } from '@sweet.beats/types';
import { Schema } from 'effect';

export const stationSlug = Schema.decodeUnknownSync(StationSlug);
export const apiToken = Schema.decodeUnknownSync(ApiToken);
export const calendarDate = Schema.decodeUnknownSync(CalendarDate);

export const appId = Schema.decodeUnknownSync(ExternalId('oauthClient'));
export const audienceImportId = Schema.decodeUnknownSync(Uuid<AudienceImport>());
export const consentId = Schema.decodeUnknownSync(ExternalId('oauthConsent'));
export const deliveryId = Schema.decodeUnknownSync(Uuid<WebhookDelivery>());
export const entryId = Schema.decodeUnknownSync(Uuid<ScheduleEntry>());
export const historyImportId = Schema.decodeUnknownSync(Uuid<HistoryImport>());
export const importId = Schema.decodeUnknownSync(Uuid<ImportRun>());
export const invitationId = Schema.decodeUnknownSync(ExternalId('authInvitation'));
export const issueId = Schema.decodeUnknownSync(Uuid<RoyaltyIssue>());
export const memberId = Schema.decodeUnknownSync(MemberId);
export const pageCursor = Schema.decodeUnknownSync(PageCursor);
export const playExportId = Schema.decodeUnknownSync(Uuid<PlayExport>());
export const playId = Schema.decodeUnknownSync(Uuid<Play>());
export const playlistId = Schema.decodeUnknownSync(Uuid<Playlist>());
export const roleId = Schema.decodeUnknownSync(ExternalId('authRole'));
export const ruleId = Schema.decodeUnknownSync(Uuid<RetentionRule>());
export const showId = Schema.decodeUnknownSync(Uuid<Show>());
export const submissionId = Schema.decodeUnknownSync(Uuid<RoyaltySubmission>());
export const tagId = Schema.decodeUnknownSync(Uuid<Tag>());
export const tapeId = Schema.decodeUnknownSync(Uuid<Tape>());
export const tapeSlug = Schema.decodeUnknownSync(TapeSlug);
export const timestamp = Schema.decodeUnknownSync(Timestamp);
export const tokenId = Schema.decodeUnknownSync(ExternalId('authApiKey'));
export const trackId = Schema.decodeUnknownSync(Uuid<Track>());
export const versionId = Schema.decodeUnknownSync(Uuid<PlaylistVersion>());
export const viewId = Schema.decodeUnknownSync(Uuid<SavedView>());
export const viewRef = Schema.decodeUnknownSync(ViewRef);
export const webhookId = Schema.decodeUnknownSync(Uuid<Webhook>());
