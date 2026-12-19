import { CalendarDate, CustomRoleName, LiveGrantKey, type Show, storageUsageSchema } from '../../db/src/index.js';
import { type StationPlan, stationPlanSchema } from '../../entitlements/src/index.js';
import { Email, ExternalId, Hostname, MemberId, MigrationName, Secret, Timestamp, Url, Uuid } from '../../types/src/index.js';
import { Schema } from 'effect';
import { AUX_LISTENERS_KEY, listenerSummarySchema } from '../../patchbay/src/listeners.js';
import { HealthService } from '../../patchbay/src/station-readings.js';
export declare const InvitationStatus: readonly ['pending', 'accepted', 'rejected', 'canceled'];
export type InvitationStatus = (typeof InvitationStatus)[number];
export declare const viewerSchema: Schema.Union<readonly [Schema.Struct<{
    readonly name: Schema.String;
    readonly email: Schema.refine<Email, Schema.String>;
    readonly image: Schema.NullishOr<Schema.refine<Url, Schema.String>>;
    readonly role: Schema.Union<readonly [Schema.Literals<readonly ["owner", "manager", "dj", "observer", "guest"]>, Schema.refine<CustomRoleName, Schema.String>]>;
    readonly memberId: Schema.NullishOr<Schema.refine<MemberId, Schema.String>>;
    readonly isAnonymous: Schema.Boolean;
    readonly grant: Schema.$Record<Schema.String, Schema.$Array<Schema.String>>;
    readonly organizationId: Schema.NullOr<Schema.refine<ExternalId<"authOrganization">, Schema.NonEmptyString>>;
    readonly platform: Schema.Literal<false>;
    readonly id: Schema.refine<ExternalId<"authUser">, Schema.NonEmptyString>;
}>, Schema.Struct<{
    readonly name: Schema.String;
    readonly email: Schema.refine<Email, Schema.String>;
    readonly image: Schema.NullishOr<Schema.refine<Url, Schema.String>>;
    readonly role: Schema.Union<readonly [Schema.Literals<readonly ["owner", "manager", "dj", "observer", "guest"]>, Schema.refine<CustomRoleName, Schema.String>]>;
    readonly memberId: Schema.NullishOr<Schema.refine<MemberId, Schema.String>>;
    readonly isAnonymous: Schema.Boolean;
    readonly grant: Schema.$Record<Schema.String, Schema.$Array<Schema.String>>;
    readonly organizationId: Schema.NullOr<Schema.refine<ExternalId<"authOrganization">, Schema.NonEmptyString>>;
    readonly platform: Schema.Literal<true>;
    readonly id: Schema.refine<ExternalId<"staff">, Schema.NonEmptyString>;
}>]>;
export declare const sourceKeyStateSchema: Schema.Struct<{
    readonly present: Schema.Boolean;
    readonly createdAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<Timestamp, Schema.String>>>;
    readonly updatedAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<Timestamp, Schema.String>>>;
}>;
export declare const memberSchema: Schema.Struct<{
    readonly id: Schema.refine<MemberId, Schema.String>;
    readonly userId: Schema.refine<ExternalId<"authUser">, Schema.NonEmptyString>;
    readonly name: Schema.String;
    readonly email: Schema.refine<Email, Schema.String>;
    readonly role: Schema.Union<readonly [Schema.Literals<readonly ["owner", "manager", "dj", "observer", "guest"]>, Schema.refine<CustomRoleName, Schema.String>]>;
    readonly createdAt: Schema.refine<Timestamp, Schema.String>;
    readonly displayName: Schema.optionalKey<Schema.NullishOr<Schema.String>>;
    readonly lastSessionAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<Timestamp, Schema.String>>>;
    readonly hostedShowIds: Schema.$Array<Schema.refine<Uuid<Show>, Schema.String>>;
    readonly sourceKey: Schema.Struct<{
        readonly present: Schema.Boolean;
        readonly createdAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<Timestamp, Schema.String>>>;
        readonly updatedAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<Timestamp, Schema.String>>>;
    }>;
    readonly invitationId: Schema.optionalKey<Schema.NullishOr<Schema.refine<ExternalId<"authInvitation">, Schema.NonEmptyString>>>;
    readonly invitedAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<Timestamp, Schema.String>>>;
    readonly invitedBy: Schema.optionalKey<Schema.NullishOr<Schema.Struct<{
        readonly name: Schema.String;
        readonly email: Schema.String;
    }>>>;
}>;
export interface TeamMember extends Schema.Struct.Type<typeof memberSchema.fields> {
}
export declare const memberCardSchema: Schema.Struct<{
    readonly id: Schema.refine<MemberId, Schema.String>;
    readonly name: Schema.String;
    readonly email: Schema.refine<Email, Schema.String>;
    readonly displayName: Schema.optionalKey<Schema.NullishOr<Schema.String>>;
}>;
export declare const invitationSchema: Schema.Struct<{
    readonly id: Schema.refine<ExternalId<"authInvitation">, Schema.NonEmptyString>;
    readonly email: Schema.refine<Email, Schema.String>;
    readonly role: Schema.Union<readonly [Schema.Literals<readonly ["owner", "manager", "dj", "observer", "guest"]>, Schema.refine<CustomRoleName, Schema.String>]>;
    readonly status: Schema.Literals<readonly ["pending", "accepted", "rejected", "canceled"]>;
    readonly expiresAt: Schema.refine<Timestamp, Schema.String>;
}>;
export type TeamInvitation = typeof invitationSchema.Type;
export declare const invitationLookupSchema: Schema.Struct<{
    readonly email: Schema.refine<Email, Schema.String>;
    readonly role: Schema.Union<readonly [Schema.Literals<readonly ["owner", "manager", "dj", "observer", "guest"]>, Schema.refine<CustomRoleName, Schema.String>]>;
    readonly stationName: Schema.String;
    readonly expiresAt: Schema.refine<Timestamp, Schema.String>;
    readonly status: Schema.Literals<readonly ["pending", "accepted", "rejected", "canceled"]>;
}>;
export declare const invitationLinkSchema: Schema.Struct<{
    readonly url: Schema.refine<Url, Schema.String>;
}>;
export declare const teamMemberUpdateInputSchema: Schema.Struct<{
    readonly displayName: Schema.optionalKey<Schema.NullOr<Schema.String>>;
    readonly role: Schema.optionalKey<Schema.Union<readonly [Schema.Literals<readonly ["owner", "manager", "dj", "observer", "guest"]>, Schema.refine<CustomRoleName, Schema.String>]>>;
}>;
export declare const roleSchema: Schema.Struct<{
    readonly id: Schema.refine<ExternalId<"authRole">, Schema.NonEmptyString>;
    readonly name: Schema.Union<readonly [Schema.Literals<readonly ["owner", "manager", "dj", "observer", "guest"]>, Schema.refine<CustomRoleName, Schema.String>]>;
    readonly builtIn: Schema.Boolean;
    readonly permissions: Schema.$Record<Schema.String, Schema.$Array<Schema.String>>;
}>;
export interface Role extends Schema.Struct.Type<typeof roleSchema.fields> {
}
export declare const roleCreateInputSchema: Schema.Struct<{
    readonly name: Schema.refine<CustomRoleName, Schema.String>;
    readonly duplicateFrom: Schema.optionalKey<Schema.refine<ExternalId<"authRole">, Schema.NonEmptyString>>;
    readonly permissions: Schema.optionalKey<Schema.$Record<Schema.String, Schema.$Array<Schema.String>>>;
}>;
export declare const roleUpdateInputSchema: Schema.Struct<{
    readonly name: Schema.optionalKey<Schema.refine<CustomRoleName, Schema.String>>;
    readonly permissions: Schema.optionalKey<Schema.$Record<Schema.String, Schema.$Array<Schema.String>>>;
}>;
export declare const liveGrantSchema: Schema.Struct<{
    readonly id: Schema.refine<LiveGrantKey, Schema.String>;
    readonly role: Schema.Union<readonly [Schema.Literals<readonly ["owner", "manager", "dj", "observer", "guest"]>, Schema.refine<CustomRoleName, Schema.String>]>;
    readonly capability: Schema.Literals<readonly ["go-live-anytime", "go-live-when-clear", "override-backup", "override-scheduled", "kick", "takeover"]>;
    readonly granted: Schema.Boolean;
}>;
export interface LiveGrantCell extends Schema.Struct.Type<typeof liveGrantSchema.fields> {
}
export declare const liveGrantUpdateInputSchema: Schema.Struct<{
    readonly role: Schema.Union<readonly [Schema.Literals<readonly ["owner", "manager", "dj", "observer", "guest"]>, Schema.refine<CustomRoleName, Schema.String>]>;
    readonly capability: Schema.Literals<readonly ["go-live-anytime", "go-live-when-clear", "override-backup", "override-scheduled", "kick", "takeover"]>;
    readonly granted: Schema.Boolean;
}>;
export declare const nowPlayingCardSchema: Schema.Struct<{
    readonly title: Schema.NullishOr<Schema.String>;
    readonly artist: Schema.NullishOr<Schema.String>;
    readonly elapsedMs: Schema.NullishOr<Schema.Int>;
    readonly remainingMs: Schema.NullishOr<Schema.Int>;
    readonly next: Schema.NullishOr<Schema.Struct<{
        readonly title: Schema.String;
        readonly artist: Schema.NullishOr<Schema.String>;
    }>>;
    readonly serverNow: Schema.refine<Timestamp, Schema.String>;
}>;
export { storageUsageSchema };
export type { StorageUsage } from '../../db/src/index.js';
export declare const AUX_STORAGE_KEY = "storage";
export { AUX_LISTENERS_KEY, listenerSummarySchema };
export type { ListenerRegion, ListenerSummary } from '../../patchbay/src/listeners.js';
export declare const airStatusSchema: Schema.Struct<{
    readonly onAir: Schema.Boolean;
    readonly showId: Schema.optionalKey<Schema.NullishOr<Schema.refine<Uuid<Show>, Schema.String>>>;
    readonly source: Schema.Literals<readonly ["live", "clock"]>;
    readonly lastSegmentAt: Schema.NullishOr<Schema.refine<Timestamp, Schema.String>>;
    readonly connectedPlayers: Schema.NullOr<Schema.Int>;
    readonly held: Schema.Boolean;
    readonly heldSince: Schema.NullishOr<Schema.refine<Timestamp, Schema.String>>;
    readonly listeners: Schema.NullOr<Schema.Struct<{
        readonly sideband: Schema.Int;
        readonly stream: Schema.Int;
        readonly hls: Schema.Int;
        readonly total: Schema.Int;
        readonly regions: Schema.$Array<Schema.Struct<{
            readonly country: Schema.String;
            readonly region: Schema.NullOr<Schema.String>;
            readonly count: Schema.Int;
        }>>;
        readonly unplaced: Schema.Int;
        readonly at: Schema.refine<Timestamp, Schema.String>;
    }>>;
}>;
export declare const healthErrorSchema: Schema.Struct<{
    readonly at: Schema.refine<Timestamp, Schema.String>;
    readonly service: Schema.Literals<readonly ["impulse", "reverb", "console", "gateway"]>;
    readonly route: Schema.String;
    readonly status: Schema.Int;
    readonly tag: Schema.String;
}>;
export type HealthError = typeof healthErrorSchema.Type;
export declare const serviceHealthSchema: Schema.Struct<{
    readonly ok: Schema.NullOr<Schema.Boolean>;
    readonly status: Schema.NullishOr<Schema.Int>;
    readonly latencyMs: Schema.NullishOr<Schema.Int>;
    readonly at: Schema.refine<Timestamp, Schema.String>;
    readonly errors24h: Schema.Int;
    readonly lastErrors: Schema.$Array<Schema.Struct<{
        readonly at: Schema.refine<Timestamp, Schema.String>;
        readonly service: Schema.Literals<readonly ["impulse", "reverb", "console", "gateway"]>;
        readonly route: Schema.String;
        readonly status: Schema.Int;
        readonly tag: Schema.String;
    }>>;
}>;
export type ServiceHealth = typeof serviceHealthSchema.Type;
export { HealthService };
export declare const stationHealthSchema: Schema.Struct<{
    readonly services: Schema.Struct<{
        readonly reverb: Schema.Struct<{
            readonly ok: Schema.NullOr<Schema.Boolean>;
            readonly status: Schema.NullishOr<Schema.Int>;
            readonly latencyMs: Schema.NullishOr<Schema.Int>;
            readonly at: Schema.refine<Timestamp, Schema.String>;
            readonly errors24h: Schema.Int;
            readonly lastErrors: Schema.$Array<Schema.Struct<{
                readonly at: Schema.refine<Timestamp, Schema.String>;
                readonly service: Schema.Literals<readonly ["impulse", "reverb", "console", "gateway"]>;
                readonly route: Schema.String;
                readonly status: Schema.Int;
                readonly tag: Schema.String;
            }>>;
        }>;
        readonly impulse: Schema.Struct<{
            readonly ok: Schema.NullOr<Schema.Boolean>;
            readonly status: Schema.NullishOr<Schema.Int>;
            readonly latencyMs: Schema.NullishOr<Schema.Int>;
            readonly at: Schema.refine<Timestamp, Schema.String>;
            readonly errors24h: Schema.Int;
            readonly lastErrors: Schema.$Array<Schema.Struct<{
                readonly at: Schema.refine<Timestamp, Schema.String>;
                readonly service: Schema.Literals<readonly ["impulse", "reverb", "console", "gateway"]>;
                readonly route: Schema.String;
                readonly status: Schema.Int;
                readonly tag: Schema.String;
            }>>;
        }>;
        readonly console: Schema.Struct<{
            readonly ok: Schema.NullOr<Schema.Boolean>;
            readonly status: Schema.NullishOr<Schema.Int>;
            readonly latencyMs: Schema.NullishOr<Schema.Int>;
            readonly at: Schema.refine<Timestamp, Schema.String>;
            readonly errors24h: Schema.Int;
            readonly lastErrors: Schema.$Array<Schema.Struct<{
                readonly at: Schema.refine<Timestamp, Schema.String>;
                readonly service: Schema.Literals<readonly ["impulse", "reverb", "console", "gateway"]>;
                readonly route: Schema.String;
                readonly status: Schema.Int;
                readonly tag: Schema.String;
            }>>;
        }>;
        readonly gateway: Schema.Struct<{
            readonly ok: Schema.NullOr<Schema.Boolean>;
            readonly status: Schema.NullishOr<Schema.Int>;
            readonly latencyMs: Schema.NullishOr<Schema.Int>;
            readonly at: Schema.refine<Timestamp, Schema.String>;
            readonly errors24h: Schema.Int;
            readonly lastErrors: Schema.$Array<Schema.Struct<{
                readonly at: Schema.refine<Timestamp, Schema.String>;
                readonly service: Schema.Literals<readonly ["impulse", "reverb", "console", "gateway"]>;
                readonly route: Schema.String;
                readonly status: Schema.Int;
                readonly tag: Schema.String;
            }>>;
        }>;
    }>;
    readonly onAir: Schema.Boolean;
    readonly showId: Schema.optionalKey<Schema.NullishOr<Schema.refine<Uuid<Show>, Schema.String>>>;
    readonly lastSegmentAt: Schema.NullishOr<Schema.refine<Timestamp, Schema.String>>;
    readonly storage: Schema.Int;
}>;
export type StationHealth = typeof stationHealthSchema.Type;
export declare const AUX_HEALTH_KEY = "health";
export declare const stationUsageSchema: Schema.Struct<{
    readonly from: Schema.refine<CalendarDate, Schema.String>;
    readonly to: Schema.refine<CalendarDate, Schema.String>;
    readonly egressBytes: Schema.Int;
    readonly requests: Schema.Int;
}>;
export type StationUsage = typeof stationUsageSchema.Type;
export declare const AUX_USAGE_KEY = "usage";
export declare const stationListeningSchema: Schema.Struct<{
    readonly periodStart: Schema.refine<Timestamp, Schema.String>;
    readonly through: Schema.refine<Timestamp, Schema.String>;
    readonly listenerHours: Schema.Number;
}>;
export type StationListening = typeof stationListeningSchema.Type;
export declare const AUX_LISTENING_KEY = "listening";
export declare const stationBilledStorageSchema: Schema.Struct<{
    readonly periodStart: Schema.refine<Timestamp, Schema.String>;
    readonly through: Schema.refine<Timestamp, Schema.String>;
    readonly libraryGbMonths: Schema.Number;
    readonly archiveGbMonths: Schema.Number;
}>;
export type StationBilledStorage = typeof stationBilledStorageSchema.Type;
export declare const AUX_BILLED_STORAGE_KEY = "billedStorage";
export declare const stationAudienceSchema: Schema.Struct<{
    readonly estimatedListeners: Schema.Int;
    readonly sampledAt: Schema.refine<Timestamp, Schema.String>;
    readonly windowMinutes: Schema.Int;
}>;
export type StationAudience = typeof stationAudienceSchema.Type;
export declare const AUX_AUDIENCE_KEY = "audience";
export { stationPlanSchema, type StationPlan };
export declare const AUX_PLAN_KEY = "plan";
export declare const consoleHealthEndpointSchema: Schema.Struct<{
    readonly ok: Schema.Boolean;
    readonly schemaVersion: Schema.NullOr<Schema.refine<MigrationName, Schema.NonEmptyString>>;
}>;
export type ConsoleHealthEndpoint = typeof consoleHealthEndpointSchema.Type;
export declare const publicServiceStatusSchema: Schema.Struct<{
    readonly ok: Schema.Boolean;
    readonly at: Schema.NullishOr<Schema.refine<Timestamp, Schema.String>>;
}>;
export declare const publicGuestSignInSchema: Schema.Struct<{
    readonly enabled: Schema.Boolean;
    readonly turnstileSiteKey: Schema.NullOr<Schema.refine<ExternalId<"turnstileSiteKey">, Schema.NonEmptyString>>;
}>;
export type PublicGuestSignIn = typeof publicGuestSignInSchema.Type;
export declare const icecastAddressSchema: Schema.Struct<{
    readonly host: Schema.refine<Hostname, Schema.String>;
    readonly port: Schema.Int;
}>;
export type IcecastAddress = typeof icecastAddressSchema.Type;
export declare const stationWithAvailabilitySchema: Schema.Struct<{
    readonly createdAt: Schema.refine<Timestamp, Schema.String>;
    readonly updatedAt: Schema.refine<Timestamp, Schema.String>;
    readonly deletedAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<Timestamp, Schema.String>>>;
    readonly id: Schema.refine<Uuid<import("../../db/src/index.js").Station>, Schema.String>;
    readonly slug: Schema.refine<import("../../types/src/index.js").Slug<import("../../db/src/index.js").Station>, Schema.String>;
    readonly name: Schema.NonEmptyString;
    readonly description: Schema.optionalKey<Schema.NullishOr<Schema.String>>;
    readonly source: Schema.Literals<readonly ["live", "clock"]>;
    readonly epoch: Schema.refine<Timestamp, Schema.String>;
    readonly timezone: Schema.refine<import("../../db/src/index.js").TimeZone, Schema.String>;
    readonly livePolicy: Schema.Literals<readonly ["anytime", "scheduled"]>;
    readonly overrunMs: Schema.Int;
    readonly recordingPolicy: Schema.Literals<readonly ["off", "live", "everything"]>;
    readonly recordingTagRules: Schema.$Array<Schema.Union<readonly [Schema.Struct<{
        readonly kind: Schema.Literal<"fixed">;
        readonly name: Schema.NonEmptyString;
    }>, Schema.Struct<{
        readonly kind: Schema.Literal<"show">;
    }>, Schema.Struct<{
        readonly kind: Schema.Literal<"host">;
    }>]>>;
    readonly intro: Schema.Union<readonly [Schema.Struct<{
        readonly kind: Schema.Literal<"none">;
    }>, Schema.Struct<{
        readonly kind: Schema.Literal<"track">;
        readonly trackId: Schema.refine<Uuid<import("../../db/src/index.js").Track>, Schema.String>;
    }>, Schema.Struct<{
        readonly kind: Schema.Literal<"tag">;
        readonly tagId: Schema.refine<Uuid<import("../../db/src/index.js").Tag>, Schema.String>;
    }>]>;
    readonly introHoldsLive: Schema.Boolean;
    readonly guestSignInEnabled: Schema.Boolean;
    readonly listenerCountPublic: Schema.Boolean;
    readonly listedInDirectory: Schema.Boolean;
    readonly streamAllowedCountries: Schema.$Array<Schema.refine<import("../../db/src/index.js").CountryCode, Schema.String>>;
    readonly streamDeniedCountries: Schema.$Array<Schema.refine<import("../../db/src/index.js").CountryCode, Schema.String>>;
    readonly streamDeniedIps: Schema.$Array<Schema.refine<import("../../db/src/index.js").IpOrCidr, Schema.String>>;
    readonly themeAccent: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").HexColor, Schema.String>>>;
    readonly themeAssets: Schema.optionalKey<Schema.NullishOr<Schema.Struct<{
        readonly logo: Schema.optionalKey<Schema.Struct<{
            readonly key: Schema.refine<import("../../db/src/index.js").BrandObjectKey, Schema.String>;
            readonly contentType: Schema.Literals<readonly ["image/png", "image/jpeg", "image/webp", "image/x-icon", "image/svg+xml"]>;
            readonly bytes: Schema.Int;
            readonly hash: Schema.refine<import("../../db/src/index.js").BrandHash, Schema.String>;
        }>>;
        readonly favicon: Schema.optionalKey<Schema.Struct<{
            readonly key: Schema.refine<import("../../db/src/index.js").BrandObjectKey, Schema.String>;
            readonly contentType: Schema.Literals<readonly ["image/png", "image/jpeg", "image/webp", "image/x-icon", "image/svg+xml"]>;
            readonly bytes: Schema.Int;
            readonly hash: Schema.refine<import("../../db/src/index.js").BrandHash, Schema.String>;
        }>>;
        readonly share: Schema.optionalKey<Schema.Struct<{
            readonly key: Schema.refine<import("../../db/src/index.js").BrandObjectKey, Schema.String>;
            readonly contentType: Schema.Literals<readonly ["image/png", "image/jpeg", "image/webp", "image/x-icon", "image/svg+xml"]>;
            readonly bytes: Schema.Int;
            readonly hash: Schema.refine<import("../../db/src/index.js").BrandHash, Schema.String>;
        }>>;
    }>>>;
    readonly guestSignInAvailable: Schema.Boolean;
    readonly icecast: Schema.NullOr<Schema.Struct<{
        readonly host: Schema.refine<Hostname, Schema.String>;
        readonly port: Schema.Int;
    }>>;
}>;
export type StationWithAvailability = typeof stationWithAvailabilitySchema.Type;
export declare const stationStatusSchema: Schema.Struct<{
    readonly station: Schema.String;
    readonly onAir: Schema.Boolean;
    readonly showId: Schema.optionalKey<Schema.NullishOr<Schema.refine<Uuid<Show>, Schema.String>>>;
    readonly guestSignIn: Schema.Struct<{
        readonly enabled: Schema.Boolean;
        readonly turnstileSiteKey: Schema.NullOr<Schema.refine<ExternalId<"turnstileSiteKey">, Schema.NonEmptyString>>;
    }>;
    readonly services: Schema.Struct<{
        readonly reverb: Schema.Struct<{
            readonly ok: Schema.Boolean;
            readonly at: Schema.NullishOr<Schema.refine<Timestamp, Schema.String>>;
        }>;
        readonly impulse: Schema.Struct<{
            readonly ok: Schema.Boolean;
            readonly at: Schema.NullishOr<Schema.refine<Timestamp, Schema.String>>;
        }>;
        readonly console: Schema.Struct<{
            readonly ok: Schema.Boolean;
            readonly at: Schema.NullishOr<Schema.refine<Timestamp, Schema.String>>;
        }>;
        readonly gateway: Schema.Struct<{
            readonly ok: Schema.Boolean;
            readonly at: Schema.NullishOr<Schema.refine<Timestamp, Schema.String>>;
        }>;
    }>;
    readonly days: Schema.$Array<Schema.Struct<{
        readonly day: Schema.refine<CalendarDate, Schema.String>;
        readonly ok: Schema.NullishOr<Schema.Boolean>;
    }>>;
}>;
export type StationStatus = typeof stationStatusSchema.Type;
export declare const accountReportSchema: Schema.Struct<{
    readonly tracks: Schema.Int;
    readonly tracksAwaitingAudio: Schema.Int;
    readonly playlists: Schema.Int;
    readonly tags: Schema.Int;
    readonly recordings: Schema.Int;
    readonly publishedRecordings: Schema.Int;
    readonly hasFallback: Schema.Boolean;
    readonly storageBytes: Schema.Int;
}>;
export declare const dashboardSchema: Schema.Struct<{
    readonly station: Schema.Struct<{
        readonly createdAt: Schema.refine<Timestamp, Schema.String>;
        readonly updatedAt: Schema.refine<Timestamp, Schema.String>;
        readonly deletedAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<Timestamp, Schema.String>>>;
        readonly id: Schema.refine<Uuid<import("../../db/src/index.js").Station>, Schema.String>;
        readonly slug: Schema.refine<import("../../types/src/index.js").Slug<import("../../db/src/index.js").Station>, Schema.String>;
        readonly name: Schema.NonEmptyString;
        readonly description: Schema.optionalKey<Schema.NullishOr<Schema.String>>;
        readonly source: Schema.Literals<readonly ["live", "clock"]>;
        readonly epoch: Schema.refine<Timestamp, Schema.String>;
        readonly timezone: Schema.refine<import("../../db/src/index.js").TimeZone, Schema.String>;
        readonly livePolicy: Schema.Literals<readonly ["anytime", "scheduled"]>;
        readonly overrunMs: Schema.Int;
        readonly recordingPolicy: Schema.Literals<readonly ["off", "live", "everything"]>;
        readonly recordingTagRules: Schema.$Array<Schema.Union<readonly [Schema.Struct<{
            readonly kind: Schema.Literal<"fixed">;
            readonly name: Schema.NonEmptyString;
        }>, Schema.Struct<{
            readonly kind: Schema.Literal<"show">;
        }>, Schema.Struct<{
            readonly kind: Schema.Literal<"host">;
        }>]>>;
        readonly intro: Schema.Union<readonly [Schema.Struct<{
            readonly kind: Schema.Literal<"none">;
        }>, Schema.Struct<{
            readonly kind: Schema.Literal<"track">;
            readonly trackId: Schema.refine<Uuid<import("../../db/src/index.js").Track>, Schema.String>;
        }>, Schema.Struct<{
            readonly kind: Schema.Literal<"tag">;
            readonly tagId: Schema.refine<Uuid<import("../../db/src/index.js").Tag>, Schema.String>;
        }>]>;
        readonly introHoldsLive: Schema.Boolean;
        readonly guestSignInEnabled: Schema.Boolean;
        readonly listenerCountPublic: Schema.Boolean;
        readonly listedInDirectory: Schema.Boolean;
        readonly streamAllowedCountries: Schema.$Array<Schema.refine<import("../../db/src/index.js").CountryCode, Schema.String>>;
        readonly streamDeniedCountries: Schema.$Array<Schema.refine<import("../../db/src/index.js").CountryCode, Schema.String>>;
        readonly streamDeniedIps: Schema.$Array<Schema.refine<import("../../db/src/index.js").IpOrCidr, Schema.String>>;
        readonly themeAccent: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").HexColor, Schema.String>>>;
        readonly themeAssets: Schema.optionalKey<Schema.NullishOr<Schema.Struct<{
            readonly logo: Schema.optionalKey<Schema.Struct<{
                readonly key: Schema.refine<import("../../db/src/index.js").BrandObjectKey, Schema.String>;
                readonly contentType: Schema.Literals<readonly ["image/png", "image/jpeg", "image/webp", "image/x-icon", "image/svg+xml"]>;
                readonly bytes: Schema.Int;
                readonly hash: Schema.refine<import("../../db/src/index.js").BrandHash, Schema.String>;
            }>>;
            readonly favicon: Schema.optionalKey<Schema.Struct<{
                readonly key: Schema.refine<import("../../db/src/index.js").BrandObjectKey, Schema.String>;
                readonly contentType: Schema.Literals<readonly ["image/png", "image/jpeg", "image/webp", "image/x-icon", "image/svg+xml"]>;
                readonly bytes: Schema.Int;
                readonly hash: Schema.refine<import("../../db/src/index.js").BrandHash, Schema.String>;
            }>>;
            readonly share: Schema.optionalKey<Schema.Struct<{
                readonly key: Schema.refine<import("../../db/src/index.js").BrandObjectKey, Schema.String>;
                readonly contentType: Schema.Literals<readonly ["image/png", "image/jpeg", "image/webp", "image/x-icon", "image/svg+xml"]>;
                readonly bytes: Schema.Int;
                readonly hash: Schema.refine<import("../../db/src/index.js").BrandHash, Schema.String>;
            }>>;
        }>>>;
    }>;
    readonly air: Schema.Struct<{
        readonly onAir: Schema.Boolean;
        readonly showId: Schema.optionalKey<Schema.NullishOr<Schema.refine<Uuid<Show>, Schema.String>>>;
        readonly source: Schema.Literals<readonly ["live", "clock"]>;
        readonly lastSegmentAt: Schema.NullishOr<Schema.refine<Timestamp, Schema.String>>;
        readonly connectedPlayers: Schema.NullOr<Schema.Int>;
        readonly held: Schema.Boolean;
        readonly heldSince: Schema.NullishOr<Schema.refine<Timestamp, Schema.String>>;
        readonly listeners: Schema.NullOr<Schema.Struct<{
            readonly sideband: Schema.Int;
            readonly stream: Schema.Int;
            readonly hls: Schema.Int;
            readonly total: Schema.Int;
            readonly regions: Schema.$Array<Schema.Struct<{
                readonly country: Schema.String;
                readonly region: Schema.NullOr<Schema.String>;
                readonly count: Schema.Int;
            }>>;
            readonly unplaced: Schema.Int;
            readonly at: Schema.refine<Timestamp, Schema.String>;
        }>>;
    }>;
    readonly nowPlaying: Schema.Struct<{
        readonly title: Schema.NullishOr<Schema.String>;
        readonly artist: Schema.NullishOr<Schema.String>;
        readonly elapsedMs: Schema.NullishOr<Schema.Int>;
        readonly remainingMs: Schema.NullishOr<Schema.Int>;
        readonly next: Schema.NullishOr<Schema.Struct<{
            readonly title: Schema.String;
            readonly artist: Schema.NullishOr<Schema.String>;
        }>>;
        readonly serverNow: Schema.refine<Timestamp, Schema.String>;
    }>;
    readonly storage: Schema.Struct<{
        readonly trackBytes: Schema.Int;
        readonly tapeBytes: Schema.Int;
        readonly totalBytes: Schema.Int;
    }>;
}>;
export declare const describedPlaylistEntryPlaySchema: Schema.Struct<{
    readonly id: Schema.refine<Uuid<import("../../db/src/index.js").PlaylistEntryPlay>, Schema.String>;
    readonly createdAt: Schema.refine<Timestamp, Schema.String>;
    readonly playlistId: Schema.refine<Uuid<import("../../db/src/index.js").Playlist>, Schema.String>;
    readonly playlistEntryId: Schema.refine<Uuid<import("../../db/src/index.js").PlaylistEntry>, Schema.String>;
    readonly resolvedDay: Schema.refine<CalendarDate, Schema.String>;
    readonly trackId: Schema.optionalKey<Schema.NullishOr<Schema.refine<Uuid<import("../../db/src/index.js").Track>, Schema.String>>>;
    readonly tapeId: Schema.optionalKey<Schema.NullishOr<Schema.refine<Uuid<import("../../db/src/index.js").Tape>, Schema.String>>>;
    readonly playedAt: Schema.refine<Timestamp, Schema.String>;
    readonly title: Schema.optionalKey<Schema.NullishOr<Schema.String>>;
}>;
export interface DescribedPlaylistEntryPlay extends Schema.Struct.Type<typeof describedPlaylistEntryPlaySchema.fields> {
}
export declare const sourceKeyStatusSchema: Schema.Struct<{
    readonly present: Schema.Boolean;
    readonly createdAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<Timestamp, Schema.String>>>;
    readonly updatedAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<Timestamp, Schema.String>>>;
}>;
export declare const sourceKeySecretSchema: Schema.Struct<{
    readonly password: Schema.refine<Secret<"sourceKey">, Schema.NonEmptyString>;
}>;
export declare const tapePreviewUrlSchema: Schema.Struct<{
    readonly url: Schema.refine<Url, Schema.String>;
    readonly expiresAt: Schema.refine<Timestamp, Schema.String>;
}>;
export declare const ImportStatus: readonly ['pending', 'running', 'completed', 'failed'];
export type ImportStatus = (typeof ImportStatus)[number];
export declare const importEntityCountsSchema: Schema.Struct<{
    readonly created: Schema.Int;
    readonly updated: Schema.Int;
    readonly skipped: Schema.Int;
}>;
export type ImportEntityCounts = typeof importEntityCountsSchema.Type;
export declare const importCountsSchema: Schema.Struct<{
    readonly tracks: Schema.Struct<{
        readonly created: Schema.Int;
        readonly updated: Schema.Int;
        readonly skipped: Schema.Int;
    }>;
    readonly playlists: Schema.Struct<{
        readonly created: Schema.Int;
        readonly updated: Schema.Int;
        readonly skipped: Schema.Int;
    }>;
    readonly shows: Schema.Struct<{
        readonly created: Schema.Int;
        readonly updated: Schema.Int;
        readonly skipped: Schema.Int;
    }>;
    readonly schedule: Schema.Struct<{
        readonly created: Schema.Int;
        readonly updated: Schema.Int;
        readonly skipped: Schema.Int;
    }>;
}>;
export type ImportCounts = typeof importCountsSchema.Type;
export declare const importRunSchema: Schema.Struct<{
    readonly id: Schema.refine<Uuid<ImportRun>, Schema.String>;
    readonly adapter: Schema.Literals<readonly ["native", "radiocult", "radio.co"]>;
    readonly status: Schema.Literals<readonly ["pending", "running", "completed", "failed"]>;
    readonly counts: Schema.optionalKey<Schema.NullishOr<Schema.Struct<{
        readonly tracks: Schema.Struct<{
            readonly created: Schema.Int;
            readonly updated: Schema.Int;
            readonly skipped: Schema.Int;
        }>;
        readonly playlists: Schema.Struct<{
            readonly created: Schema.Int;
            readonly updated: Schema.Int;
            readonly skipped: Schema.Int;
        }>;
        readonly shows: Schema.Struct<{
            readonly created: Schema.Int;
            readonly updated: Schema.Int;
            readonly skipped: Schema.Int;
        }>;
        readonly schedule: Schema.Struct<{
            readonly created: Schema.Int;
            readonly updated: Schema.Int;
            readonly skipped: Schema.Int;
        }>;
    }>>>;
    readonly log: Schema.$Array<Schema.String>;
    readonly createdAt: Schema.refine<Timestamp, Schema.String>;
    readonly updatedAt: Schema.refine<Timestamp, Schema.String>;
    readonly completedAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<Timestamp, Schema.String>>>;
}>;
export interface ImportRun extends Schema.Struct.Type<typeof importRunSchema.fields> {
}
export declare const importRequestSchema: Schema.Struct<{
    readonly adapter: Schema.Literals<readonly ["native", "radiocult", "radio.co"]>;
    readonly body: Schema.String;
}>;
export declare const importProgressSchema: Schema.Struct<{
    readonly importId: Schema.refine<Uuid<ImportRun>, Schema.String>;
    readonly status: Schema.Literals<readonly ["pending", "running", "completed", "failed"]>;
    readonly counts: Schema.Struct<{
        readonly tracks: Schema.Struct<{
            readonly created: Schema.Int;
            readonly updated: Schema.Int;
            readonly skipped: Schema.Int;
        }>;
        readonly playlists: Schema.Struct<{
            readonly created: Schema.Int;
            readonly updated: Schema.Int;
            readonly skipped: Schema.Int;
        }>;
        readonly shows: Schema.Struct<{
            readonly created: Schema.Int;
            readonly updated: Schema.Int;
            readonly skipped: Schema.Int;
        }>;
        readonly schedule: Schema.Struct<{
            readonly created: Schema.Int;
            readonly updated: Schema.Int;
            readonly skipped: Schema.Int;
        }>;
    }>;
    readonly currentEntity: Schema.optionalKey<Schema.NullishOr<Schema.Literals<readonly ["tracks", "playlists", "shows", "schedule"]>>>;
    readonly message: Schema.optionalKey<Schema.NullishOr<Schema.String>>;
}>;
export type ImportProgress = typeof importProgressSchema.Type;
export declare const AUX_IMPORT_KEY = "import";
