import { HexColor, Slug, Timestamp, Uuid, type Slug as SlugType, type Uuid as UuidType } from '../../types/src/index.js';
import { Effect, Schema } from 'effect';
import { TimeZone } from './time-zone.js';
import { type AsCreationAttributes, type AsUpdateAttributes } from './model.js';
import type { Tag, Track } from './track.js';
export declare const StationSource: readonly ['live', 'clock'];
export type StationSource = (typeof StationSource)[number];
export declare const LivePolicy: readonly ['anytime', 'scheduled'];
export type LivePolicy = (typeof LivePolicy)[number];
export declare const RecordingPolicy: readonly ['off', 'live', 'everything'];
export type RecordingPolicy = (typeof RecordingPolicy)[number];
export declare const recordingTagRuleSchema: Schema.Union<readonly [Schema.Struct<{
    readonly kind: Schema.Literal<"fixed">;
    readonly name: Schema.NonEmptyString;
}>, Schema.Struct<{
    readonly kind: Schema.Literal<"show">;
}>, Schema.Struct<{
    readonly kind: Schema.Literal<"host">;
}>]>;
export type RecordingTagRule = typeof recordingTagRuleSchema.Type;
export declare const DEFAULT_RECORDING_TAG_RULES: readonly RecordingTagRule[];
export declare const IntroKind: readonly ['none', 'track', 'tag'];
export type IntroKind = (typeof IntroKind)[number];
export declare const introSchema: Schema.Union<readonly [Schema.Struct<{
    readonly kind: Schema.Literal<"none">;
}>, Schema.Struct<{
    readonly kind: Schema.Literal<"track">;
    readonly trackId: Schema.refine<Uuid<Track>, Schema.String>;
}>, Schema.Struct<{
    readonly kind: Schema.Literal<"tag">;
    readonly tagId: Schema.refine<Uuid<Tag>, Schema.String>;
}>]>;
export type Intro = typeof introSchema.Type;
export type CountryCode = string & {
    _countryCodeBrand: 'CountryCode';
};
export declare const countryCodeSchema: Schema.refine<CountryCode, Schema.String>;
export type IpOrCidr = string & {
    _ipOrCidrBrand: 'IpOrCidr';
};
export declare const ipOrCidrSchema: Schema.refine<IpOrCidr, Schema.String>;
export declare const STATION_SLUG_PATTERN: RegExp;
export type StationSlug = SlugType<Station>;
export declare const StationSlug: Schema.refine<Slug<Station>, Schema.String>;
export declare const stationSchema: Schema.Struct<{
    readonly createdAt: Schema.refine<Timestamp, Schema.String>;
    readonly updatedAt: Schema.refine<Timestamp, Schema.String>;
    readonly deletedAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<Timestamp, Schema.String>>>;
    readonly id: Schema.refine<Uuid<Station>, Schema.String>;
    readonly slug: Schema.refine<Slug<Station>, Schema.String>;
    readonly name: Schema.NonEmptyString;
    readonly description: Schema.optionalKey<Schema.NullishOr<Schema.String>>;
    readonly source: Schema.Literals<readonly ["live", "clock"]>;
    readonly epoch: Schema.refine<Timestamp, Schema.String>;
    readonly timezone: Schema.refine<TimeZone, Schema.String>;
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
        readonly trackId: Schema.refine<Uuid<Track>, Schema.String>;
    }>, Schema.Struct<{
        readonly kind: Schema.Literal<"tag">;
        readonly tagId: Schema.refine<Uuid<Tag>, Schema.String>;
    }>]>;
    readonly introHoldsLive: Schema.Boolean;
    readonly guestSignInEnabled: Schema.Boolean;
    readonly listenerCountPublic: Schema.Boolean;
    readonly listedInDirectory: Schema.Boolean;
    readonly streamAllowedCountries: Schema.$Array<Schema.refine<CountryCode, Schema.String>>;
    readonly streamDeniedCountries: Schema.$Array<Schema.refine<CountryCode, Schema.String>>;
    readonly streamDeniedIps: Schema.$Array<Schema.refine<IpOrCidr, Schema.String>>;
    readonly themeAccent: Schema.optionalKey<Schema.NullishOr<Schema.refine<HexColor, Schema.String>>>;
    readonly themeAssets: Schema.optionalKey<Schema.NullishOr<Schema.Struct<{
        readonly logo: Schema.optionalKey<Schema.Struct<{
            readonly key: Schema.refine<import("./station-brand.js").BrandObjectKey, Schema.String>;
            readonly contentType: Schema.Literals<readonly ["image/png", "image/jpeg", "image/webp", "image/x-icon", "image/svg+xml"]>;
            readonly bytes: Schema.Int;
            readonly hash: Schema.refine<import("./station-brand.js").BrandHash, Schema.String>;
        }>>;
        readonly favicon: Schema.optionalKey<Schema.Struct<{
            readonly key: Schema.refine<import("./station-brand.js").BrandObjectKey, Schema.String>;
            readonly contentType: Schema.Literals<readonly ["image/png", "image/jpeg", "image/webp", "image/x-icon", "image/svg+xml"]>;
            readonly bytes: Schema.Int;
            readonly hash: Schema.refine<import("./station-brand.js").BrandHash, Schema.String>;
        }>>;
        readonly share: Schema.optionalKey<Schema.Struct<{
            readonly key: Schema.refine<import("./station-brand.js").BrandObjectKey, Schema.String>;
            readonly contentType: Schema.Literals<readonly ["image/png", "image/jpeg", "image/webp", "image/x-icon", "image/svg+xml"]>;
            readonly bytes: Schema.Int;
            readonly hash: Schema.refine<import("./station-brand.js").BrandHash, Schema.String>;
        }>>;
    }>>>;
}>;
export interface Station extends Schema.Struct.Type<typeof stationSchema.fields> {
}
declare const STATION_CREATE_OPTIONAL: readonly ['timezone', 'livePolicy', 'overrunMs', 'recordingPolicy', 'recordingTagRules', 'intro', 'introHoldsLive', 'guestSignInEnabled', 'listenerCountPublic', 'listedInDirectory', 'streamAllowedCountries', 'streamDeniedCountries', 'streamDeniedIps'];
export type StationCreateInput = Omit<AsCreationAttributes<Station>, (typeof STATION_CREATE_OPTIONAL)[number] | 'themeAssets'> & Partial<Pick<Station, (typeof STATION_CREATE_OPTIONAL)[number]>>;
export type StationCreatePayload = StationCreateInput & Pick<Station, 'id'>;
export type StationUpdateInput = AsUpdateAttributes<Omit<Station, 'slug' | 'themeAssets'>>;
export declare const stationCreateInputSchema: Schema.Struct<{
    readonly slug: Schema.refine<Slug<Station>, Schema.String>;
    readonly name: Schema.NonEmptyString;
    readonly description: Schema.optionalKey<Schema.NullishOr<Schema.String>>;
    readonly source: Schema.Literals<readonly ["live", "clock"]>;
    readonly epoch: Schema.refine<Timestamp, Schema.String>;
    readonly themeAccent: Schema.optionalKey<Schema.NullishOr<Schema.refine<HexColor, Schema.String>>>;
    readonly timezone: Schema.optionalKey<Schema.refine<TimeZone, Schema.String>>;
    readonly livePolicy: Schema.optionalKey<Schema.Literals<readonly ["anytime", "scheduled"]>>;
    readonly overrunMs: Schema.optionalKey<Schema.Int>;
    readonly recordingPolicy: Schema.optionalKey<Schema.Literals<readonly ["off", "live", "everything"]>>;
    readonly recordingTagRules: Schema.optionalKey<Schema.$Array<Schema.Union<readonly [Schema.Struct<{
        readonly kind: Schema.Literal<"fixed">;
        readonly name: Schema.NonEmptyString;
    }>, Schema.Struct<{
        readonly kind: Schema.Literal<"show">;
    }>, Schema.Struct<{
        readonly kind: Schema.Literal<"host">;
    }>]>>>;
    readonly intro: Schema.optionalKey<Schema.Union<readonly [Schema.Struct<{
        readonly kind: Schema.Literal<"none">;
    }>, Schema.Struct<{
        readonly kind: Schema.Literal<"track">;
        readonly trackId: Schema.refine<Uuid<Track>, Schema.String>;
    }>, Schema.Struct<{
        readonly kind: Schema.Literal<"tag">;
        readonly tagId: Schema.refine<Uuid<Tag>, Schema.String>;
    }>]>>;
    readonly introHoldsLive: Schema.optionalKey<Schema.Boolean>;
    readonly guestSignInEnabled: Schema.optionalKey<Schema.Boolean>;
    readonly listenerCountPublic: Schema.optionalKey<Schema.Boolean>;
    readonly listedInDirectory: Schema.optionalKey<Schema.Boolean>;
    readonly streamAllowedCountries: Schema.optionalKey<Schema.$Array<Schema.refine<CountryCode, Schema.String>>>;
    readonly streamDeniedCountries: Schema.optionalKey<Schema.$Array<Schema.refine<CountryCode, Schema.String>>>;
    readonly streamDeniedIps: Schema.optionalKey<Schema.$Array<Schema.refine<IpOrCidr, Schema.String>>>;
}>;
export declare const stationCreatePayloadSchema: Schema.Struct<{
    readonly slug: Schema.refine<Slug<Station>, Schema.String>;
    readonly name: Schema.NonEmptyString;
    readonly description: Schema.optionalKey<Schema.NullishOr<Schema.String>>;
    readonly source: Schema.Literals<readonly ["live", "clock"]>;
    readonly epoch: Schema.refine<Timestamp, Schema.String>;
    readonly themeAccent: Schema.optionalKey<Schema.NullishOr<Schema.refine<HexColor, Schema.String>>>;
    readonly timezone: Schema.optionalKey<Schema.refine<TimeZone, Schema.String>>;
    readonly livePolicy: Schema.optionalKey<Schema.Literals<readonly ["anytime", "scheduled"]>>;
    readonly overrunMs: Schema.optionalKey<Schema.Int>;
    readonly recordingPolicy: Schema.optionalKey<Schema.Literals<readonly ["off", "live", "everything"]>>;
    readonly recordingTagRules: Schema.optionalKey<Schema.$Array<Schema.Union<readonly [Schema.Struct<{
        readonly kind: Schema.Literal<"fixed">;
        readonly name: Schema.NonEmptyString;
    }>, Schema.Struct<{
        readonly kind: Schema.Literal<"show">;
    }>, Schema.Struct<{
        readonly kind: Schema.Literal<"host">;
    }>]>>>;
    readonly intro: Schema.optionalKey<Schema.Union<readonly [Schema.Struct<{
        readonly kind: Schema.Literal<"none">;
    }>, Schema.Struct<{
        readonly kind: Schema.Literal<"track">;
        readonly trackId: Schema.refine<Uuid<Track>, Schema.String>;
    }>, Schema.Struct<{
        readonly kind: Schema.Literal<"tag">;
        readonly tagId: Schema.refine<Uuid<Tag>, Schema.String>;
    }>]>>;
    readonly introHoldsLive: Schema.optionalKey<Schema.Boolean>;
    readonly guestSignInEnabled: Schema.optionalKey<Schema.Boolean>;
    readonly listenerCountPublic: Schema.optionalKey<Schema.Boolean>;
    readonly listedInDirectory: Schema.optionalKey<Schema.Boolean>;
    readonly streamAllowedCountries: Schema.optionalKey<Schema.$Array<Schema.refine<CountryCode, Schema.String>>>;
    readonly streamDeniedCountries: Schema.optionalKey<Schema.$Array<Schema.refine<CountryCode, Schema.String>>>;
    readonly streamDeniedIps: Schema.optionalKey<Schema.$Array<Schema.refine<IpOrCidr, Schema.String>>>;
    readonly id: Schema.refine<Uuid<Station>, Schema.String>;
}>;
export declare const stationUpdateInputSchema: Schema.Struct<{
    readonly name: Schema.optionalKey<Schema.NonEmptyString>;
    readonly description: Schema.optionalKey<Schema.optionalKey<Schema.NullishOr<Schema.String>>>;
    readonly source: Schema.optionalKey<Schema.Literals<readonly ["live", "clock"]>>;
    readonly epoch: Schema.optionalKey<Schema.refine<Timestamp, Schema.String>>;
    readonly themeAccent: Schema.optionalKey<Schema.optionalKey<Schema.NullishOr<Schema.refine<HexColor, Schema.String>>>>;
    readonly timezone: Schema.optionalKey<Schema.optionalKey<Schema.refine<TimeZone, Schema.String>>>;
    readonly livePolicy: Schema.optionalKey<Schema.optionalKey<Schema.Literals<readonly ["anytime", "scheduled"]>>>;
    readonly overrunMs: Schema.optionalKey<Schema.optionalKey<Schema.Int>>;
    readonly recordingPolicy: Schema.optionalKey<Schema.optionalKey<Schema.Literals<readonly ["off", "live", "everything"]>>>;
    readonly recordingTagRules: Schema.optionalKey<Schema.optionalKey<Schema.$Array<Schema.Union<readonly [Schema.Struct<{
        readonly kind: Schema.Literal<"fixed">;
        readonly name: Schema.NonEmptyString;
    }>, Schema.Struct<{
        readonly kind: Schema.Literal<"show">;
    }>, Schema.Struct<{
        readonly kind: Schema.Literal<"host">;
    }>]>>>>;
    readonly intro: Schema.optionalKey<Schema.optionalKey<Schema.Union<readonly [Schema.Struct<{
        readonly kind: Schema.Literal<"none">;
    }>, Schema.Struct<{
        readonly kind: Schema.Literal<"track">;
        readonly trackId: Schema.refine<Uuid<Track>, Schema.String>;
    }>, Schema.Struct<{
        readonly kind: Schema.Literal<"tag">;
        readonly tagId: Schema.refine<Uuid<Tag>, Schema.String>;
    }>]>>>;
    readonly introHoldsLive: Schema.optionalKey<Schema.optionalKey<Schema.Boolean>>;
    readonly guestSignInEnabled: Schema.optionalKey<Schema.optionalKey<Schema.Boolean>>;
    readonly listenerCountPublic: Schema.optionalKey<Schema.optionalKey<Schema.Boolean>>;
    readonly listedInDirectory: Schema.optionalKey<Schema.optionalKey<Schema.Boolean>>;
    readonly streamAllowedCountries: Schema.optionalKey<Schema.optionalKey<Schema.$Array<Schema.refine<CountryCode, Schema.String>>>>;
    readonly streamDeniedCountries: Schema.optionalKey<Schema.optionalKey<Schema.$Array<Schema.refine<CountryCode, Schema.String>>>>;
    readonly streamDeniedIps: Schema.optionalKey<Schema.optionalKey<Schema.$Array<Schema.refine<IpOrCidr, Schema.String>>>>;
    readonly id: Schema.refine<Uuid<Station>, Schema.String>;
}>;
export declare const introFromColumns: (columns: {
    readonly introKind: IntroKind;
    readonly introTrackId: UuidType<Track> | null | undefined;
    readonly introTagId: UuidType<Tag> | null | undefined;
}) => Intro;
export declare const introToColumns: (intro: Intro) => {
    readonly introKind: IntroKind;
    readonly introTrackId: UuidType<Track> | null;
    readonly introTagId: UuidType<Tag> | null;
};
export declare const decodeStation: (row: unknown) => Effect.Effect<{
    createdAt: Timestamp;
    updatedAt: Timestamp;
    deletedAt?: Timestamp | null | undefined;
    id: Uuid<Station>;
    slug: Slug<Station>;
    name: string;
    description?: string | null | undefined;
    source: "clock" | "live";
    epoch: Timestamp;
    timezone: TimeZone;
    livePolicy: "anytime" | "scheduled";
    overrunMs: number;
    recordingPolicy: "everything" | "live" | "off";
    themeAccent?: HexColor | null | undefined;
    themeAssets?: {
        readonly logo?: {
            readonly key: import("./station-brand.js").BrandObjectKey;
            readonly contentType: "image/jpeg" | "image/png" | "image/svg+xml" | "image/webp" | "image/x-icon";
            readonly bytes: number;
            readonly hash: import("./station-brand.js").BrandHash;
        };
        readonly favicon?: {
            readonly key: import("./station-brand.js").BrandObjectKey;
            readonly contentType: "image/jpeg" | "image/png" | "image/svg+xml" | "image/webp" | "image/x-icon";
            readonly bytes: number;
            readonly hash: import("./station-brand.js").BrandHash;
        };
        readonly share?: {
            readonly key: import("./station-brand.js").BrandObjectKey;
            readonly contentType: "image/jpeg" | "image/png" | "image/svg+xml" | "image/webp" | "image/x-icon";
            readonly bytes: number;
            readonly hash: import("./station-brand.js").BrandHash;
        };
    } | null | undefined;
    recordingTagRules: readonly ({
        readonly kind: "fixed";
        readonly name: string;
    } | {
        readonly kind: "show";
    } | {
        readonly kind: "host";
    })[];
    introHoldsLive: boolean;
    guestSignInEnabled: boolean;
    listenerCountPublic: boolean;
    listedInDirectory: boolean;
    streamAllowedCountries: readonly CountryCode[];
    streamDeniedCountries: readonly CountryCode[];
    streamDeniedIps: readonly IpOrCidr[];
    intro: {
        readonly kind: "none";
    } | {
        readonly kind: "track";
        readonly trackId: Uuid<Track>;
    } | {
        readonly kind: "tag";
        readonly tagId: Uuid<Tag>;
    };
}, Schema.SchemaError, never>;
export {};
