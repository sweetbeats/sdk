import { Schema } from 'effect';
export declare const rolesResource: {
    name: string;
    item: Schema.Struct<{
        readonly id: Schema.refine<import("../../types/src/index.js").ExternalId<"authRole">, Schema.NonEmptyString>;
        readonly name: Schema.Union<readonly [Schema.Literals<readonly ["owner", "manager", "dj", "observer", "guest"]>, Schema.refine<import("../../db/src/index.js").CustomRoleName, Schema.String>]>;
        readonly builtIn: Schema.Boolean;
        readonly permissions: Schema.$Record<Schema.String, Schema.$Array<Schema.String>>;
    }>;
    key: "id";
    sortable: readonly ["name"];
    relations: {};
    fields: readonly ("builtIn" | "id" | "name" | "permissions")[];
    full: Schema.Struct<{
        readonly id: Schema.refine<import("../../types/src/index.js").ExternalId<"authRole">, Schema.NonEmptyString>;
        readonly name: Schema.Union<readonly [Schema.Literals<readonly ["owner", "manager", "dj", "observer", "guest"]>, Schema.refine<import("../../db/src/index.js").CustomRoleName, Schema.String>]>;
        readonly builtIn: Schema.Boolean;
        readonly permissions: Schema.$Record<Schema.String, Schema.$Array<Schema.String>>;
    }>;
    projected: Schema.Struct<{
        readonly id: Schema.refine<import("../../types/src/index.js").ExternalId<"authRole">, Schema.NonEmptyString>;
    } & import("./list-resource.js").OptionalFields<{
        readonly name: Schema.Union<readonly [Schema.Literals<readonly ["owner", "manager", "dj", "observer", "guest"]>, Schema.refine<import("../../db/src/index.js").CustomRoleName, Schema.String>]>;
        readonly builtIn: Schema.Boolean;
        readonly permissions: Schema.$Record<Schema.String, Schema.$Array<Schema.String>>;
    }> & import("./list-resource.js").RelationFields<{}>>;
    listQuery: {
        sort: Schema.optional<Schema.refine<readonly import("./list-resource.js").SortKey<"name">[], Schema.decodeTo<Schema.$Array<Schema.String>, Schema.Union<readonly [Schema.String, Schema.$Array<Schema.String>]>, never, never>>>;
        expand: Schema.optional<Schema.refine<readonly never[], Schema.decodeTo<Schema.$Array<Schema.String>, Schema.Union<readonly [Schema.String, Schema.$Array<Schema.String>]>, never, never>>>;
        fields: Schema.optional<Schema.refine<readonly ("builtIn" | "id" | "name" | "permissions")[], Schema.decodeTo<Schema.$Array<Schema.String>, Schema.Union<readonly [Schema.String, Schema.$Array<Schema.String>]>, never, never>>>;
    };
    extras: {
        sortable: readonly ["name"];
        expandable: never[];
        selectable: readonly ("builtIn" | "id" | "name" | "permissions")[];
    };
    query: {
        limit: Schema.optional<Schema.decodeTo<Schema.Number, Schema.String, never, never>>;
        cursor: Schema.optional<Schema.refine<import("../../types/src/index.js").PageCursor, Schema.String>>;
        q: Schema.optional<Schema.String>;
        sort: Schema.optional<Schema.refine<readonly import("./list-resource.js").SortKey<"name">[], Schema.decodeTo<Schema.$Array<Schema.String>, Schema.Union<readonly [Schema.String, Schema.$Array<Schema.String>]>, never, never>>>;
        expand: Schema.optional<Schema.refine<readonly never[], Schema.decodeTo<Schema.$Array<Schema.String>, Schema.Union<readonly [Schema.String, Schema.$Array<Schema.String>]>, never, never>>>;
        fields: Schema.optional<Schema.refine<readonly ("builtIn" | "id" | "name" | "permissions")[], Schema.decodeTo<Schema.$Array<Schema.String>, Schema.Union<readonly [Schema.String, Schema.$Array<Schema.String>]>, never, never>>>;
    };
    success: Schema.Union<readonly [Schema.Struct<{
        readonly items: Schema.$Array<Schema.Struct<{
            readonly id: Schema.refine<import("../../types/src/index.js").ExternalId<"authRole">, Schema.NonEmptyString>;
        } & import("./list-resource.js").OptionalFields<{
            readonly name: Schema.Union<readonly [Schema.Literals<readonly ["owner", "manager", "dj", "observer", "guest"]>, Schema.refine<import("../../db/src/index.js").CustomRoleName, Schema.String>]>;
            readonly builtIn: Schema.Boolean;
            readonly permissions: Schema.$Record<Schema.String, Schema.$Array<Schema.String>>;
        }> & import("./list-resource.js").RelationFields<{}>>>;
        readonly nextCursor: Schema.NullOr<Schema.refine<import("../../types/src/index.js").PageCursor, Schema.String>>;
        readonly fields: Schema.$Array<Schema.Literals<readonly ("builtIn" | "id" | "name" | "permissions")[]>>;
    }>, Schema.Struct<{
        readonly items: Schema.$Array<Schema.Struct<{
            readonly id: Schema.refine<import("../../types/src/index.js").ExternalId<"authRole">, Schema.NonEmptyString>;
            readonly name: Schema.Union<readonly [Schema.Literals<readonly ["owner", "manager", "dj", "observer", "guest"]>, Schema.refine<import("../../db/src/index.js").CustomRoleName, Schema.String>]>;
            readonly builtIn: Schema.Boolean;
            readonly permissions: Schema.$Record<Schema.String, Schema.$Array<Schema.String>>;
        }>>;
        readonly nextCursor: Schema.NullOr<Schema.refine<import("../../types/src/index.js").PageCursor, Schema.String>>;
    }>]>;
};
export declare const processingResource: {
    name: string;
    item: Schema.Struct<{
        readonly createdAt: Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>;
        readonly updatedAt: Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>;
        readonly deletedAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>>>;
        readonly id: Schema.refine<import("../../types/src/index.js").Uuid<import("../../db/src/index.js").Track>, Schema.String>;
        readonly title: Schema.NonEmptyString;
        readonly artist: Schema.optionalKey<Schema.NullishOr<Schema.String>>;
        readonly album: Schema.optionalKey<Schema.NullishOr<Schema.String>>;
        readonly isrc: Schema.optionalKey<Schema.NullishOr<Schema.decodeTo<Schema.refine<import("../../types/src/index.js").Isrc, Schema.String>, Schema.String, never, never>>>;
        readonly label: Schema.optionalKey<Schema.NullishOr<Schema.String>>;
        readonly composer: Schema.optionalKey<Schema.NullishOr<Schema.String>>;
        readonly iswc: Schema.optionalKey<Schema.NullishOr<Schema.decodeTo<Schema.refine<import("../../types/src/index.js").Iswc, Schema.String>, Schema.String, never, never>>>;
        readonly durationMs: Schema.Int;
        readonly objectKey: Schema.refine<import("../../types/src/index.js").ObjectKey, Schema.NonEmptyString>;
        readonly contentType: Schema.refine<import("../../types/src/index.js").MediaType, Schema.String>;
        readonly bytes: Schema.Int;
        readonly uploadedAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>>>;
        readonly manifestKey: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").ObjectKey, Schema.NonEmptyString>>>;
        readonly segmentedAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>>>;
        readonly segmentError: Schema.optionalKey<Schema.NullishOr<Schema.String>>;
        readonly playCount: Schema.Int;
        readonly lastPlayedAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>>>;
        readonly uploadedBy: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").MemberId, Schema.String>>>;
        readonly purgedAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>>>;
        readonly matchedTitle: Schema.optionalKey<Schema.NullishOr<Schema.NonEmptyString>>;
        readonly matchedArtist: Schema.optionalKey<Schema.NullishOr<Schema.String>>;
        readonly matchedAlbum: Schema.optionalKey<Schema.NullishOr<Schema.String>>;
        readonly artworkUrl: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Url, Schema.String>>>;
        readonly artworkSource: Schema.optionalKey<Schema.NullishOr<Schema.Literals<readonly ["spotify", "appleMusic", "tidal"]>>>;
        readonly spotifyId: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").ExternalId<"spotifyTrack">, Schema.NonEmptyString>>>;
        readonly appleMusicId: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").ExternalId<"appleMusicSong">, Schema.NonEmptyString>>>;
        readonly tidalId: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").ExternalId<"tidalTrack">, Schema.NonEmptyString>>>;
        readonly correlation: Schema.optionalKey<Schema.NullishOr<Schema.Literals<readonly ["pending", "matched", "no-match", "rejected"]>>>;
        readonly correlatedAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>>>;
        readonly correlationAskedAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>>>;
        readonly isrcSource: Schema.optionalKey<Schema.NullishOr<Schema.Literals<readonly ["match"]>>>;
        readonly labelSource: Schema.optionalKey<Schema.NullishOr<Schema.Literals<readonly ["match"]>>>;
        readonly composerSource: Schema.optionalKey<Schema.NullishOr<Schema.Literals<readonly ["match"]>>>;
        readonly iswcSource: Schema.optionalKey<Schema.NullishOr<Schema.Literals<readonly ["match"]>>>;
        readonly tags: Schema.$Array<Schema.NonEmptyString>;
    }>;
    key: "id";
    sortable: readonly ["title", "createdAt", "updatedAt"];
    relations: {};
    fields: readonly ("album" | "appleMusicId" | "artist" | "artworkSource" | "artworkUrl" | "bytes" | "composer" | "composerSource" | "contentType" | "correlatedAt" | "correlation" | "correlationAskedAt" | "createdAt" | "deletedAt" | "durationMs" | "id" | "isrc" | "isrcSource" | "iswc" | "iswcSource" | "label" | "labelSource" | "lastPlayedAt" | "manifestKey" | "matchedAlbum" | "matchedArtist" | "matchedTitle" | "objectKey" | "playCount" | "purgedAt" | "segmentError" | "segmentedAt" | "spotifyId" | "tags" | "tidalId" | "title" | "updatedAt" | "uploadedAt" | "uploadedBy")[];
    full: Schema.Struct<{
        readonly createdAt: Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>;
        readonly updatedAt: Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>;
        readonly deletedAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>>>;
        readonly id: Schema.refine<import("../../types/src/index.js").Uuid<import("../../db/src/index.js").Track>, Schema.String>;
        readonly title: Schema.NonEmptyString;
        readonly artist: Schema.optionalKey<Schema.NullishOr<Schema.String>>;
        readonly album: Schema.optionalKey<Schema.NullishOr<Schema.String>>;
        readonly isrc: Schema.optionalKey<Schema.NullishOr<Schema.decodeTo<Schema.refine<import("../../types/src/index.js").Isrc, Schema.String>, Schema.String, never, never>>>;
        readonly label: Schema.optionalKey<Schema.NullishOr<Schema.String>>;
        readonly composer: Schema.optionalKey<Schema.NullishOr<Schema.String>>;
        readonly iswc: Schema.optionalKey<Schema.NullishOr<Schema.decodeTo<Schema.refine<import("../../types/src/index.js").Iswc, Schema.String>, Schema.String, never, never>>>;
        readonly durationMs: Schema.Int;
        readonly objectKey: Schema.refine<import("../../types/src/index.js").ObjectKey, Schema.NonEmptyString>;
        readonly contentType: Schema.refine<import("../../types/src/index.js").MediaType, Schema.String>;
        readonly bytes: Schema.Int;
        readonly uploadedAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>>>;
        readonly manifestKey: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").ObjectKey, Schema.NonEmptyString>>>;
        readonly segmentedAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>>>;
        readonly segmentError: Schema.optionalKey<Schema.NullishOr<Schema.String>>;
        readonly playCount: Schema.Int;
        readonly lastPlayedAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>>>;
        readonly uploadedBy: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").MemberId, Schema.String>>>;
        readonly purgedAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>>>;
        readonly matchedTitle: Schema.optionalKey<Schema.NullishOr<Schema.NonEmptyString>>;
        readonly matchedArtist: Schema.optionalKey<Schema.NullishOr<Schema.String>>;
        readonly matchedAlbum: Schema.optionalKey<Schema.NullishOr<Schema.String>>;
        readonly artworkUrl: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Url, Schema.String>>>;
        readonly artworkSource: Schema.optionalKey<Schema.NullishOr<Schema.Literals<readonly ["spotify", "appleMusic", "tidal"]>>>;
        readonly spotifyId: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").ExternalId<"spotifyTrack">, Schema.NonEmptyString>>>;
        readonly appleMusicId: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").ExternalId<"appleMusicSong">, Schema.NonEmptyString>>>;
        readonly tidalId: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").ExternalId<"tidalTrack">, Schema.NonEmptyString>>>;
        readonly correlation: Schema.optionalKey<Schema.NullishOr<Schema.Literals<readonly ["pending", "matched", "no-match", "rejected"]>>>;
        readonly correlatedAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>>>;
        readonly correlationAskedAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>>>;
        readonly isrcSource: Schema.optionalKey<Schema.NullishOr<Schema.Literals<readonly ["match"]>>>;
        readonly labelSource: Schema.optionalKey<Schema.NullishOr<Schema.Literals<readonly ["match"]>>>;
        readonly composerSource: Schema.optionalKey<Schema.NullishOr<Schema.Literals<readonly ["match"]>>>;
        readonly iswcSource: Schema.optionalKey<Schema.NullishOr<Schema.Literals<readonly ["match"]>>>;
        readonly tags: Schema.$Array<Schema.NonEmptyString>;
    }>;
    projected: Schema.Struct<{
        readonly id: Schema.refine<import("../../types/src/index.js").Uuid<import("../../db/src/index.js").Track>, Schema.String>;
    } & import("./list-resource.js").OptionalFields<{
        readonly createdAt: Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>;
        readonly updatedAt: Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>;
        readonly deletedAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>>>;
        readonly title: Schema.NonEmptyString;
        readonly artist: Schema.optionalKey<Schema.NullishOr<Schema.String>>;
        readonly album: Schema.optionalKey<Schema.NullishOr<Schema.String>>;
        readonly isrc: Schema.optionalKey<Schema.NullishOr<Schema.decodeTo<Schema.refine<import("../../types/src/index.js").Isrc, Schema.String>, Schema.String, never, never>>>;
        readonly label: Schema.optionalKey<Schema.NullishOr<Schema.String>>;
        readonly composer: Schema.optionalKey<Schema.NullishOr<Schema.String>>;
        readonly iswc: Schema.optionalKey<Schema.NullishOr<Schema.decodeTo<Schema.refine<import("../../types/src/index.js").Iswc, Schema.String>, Schema.String, never, never>>>;
        readonly durationMs: Schema.Int;
        readonly objectKey: Schema.refine<import("../../types/src/index.js").ObjectKey, Schema.NonEmptyString>;
        readonly contentType: Schema.refine<import("../../types/src/index.js").MediaType, Schema.String>;
        readonly bytes: Schema.Int;
        readonly uploadedAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>>>;
        readonly manifestKey: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").ObjectKey, Schema.NonEmptyString>>>;
        readonly segmentedAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>>>;
        readonly segmentError: Schema.optionalKey<Schema.NullishOr<Schema.String>>;
        readonly playCount: Schema.Int;
        readonly lastPlayedAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>>>;
        readonly uploadedBy: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").MemberId, Schema.String>>>;
        readonly purgedAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>>>;
        readonly matchedTitle: Schema.optionalKey<Schema.NullishOr<Schema.NonEmptyString>>;
        readonly matchedArtist: Schema.optionalKey<Schema.NullishOr<Schema.String>>;
        readonly matchedAlbum: Schema.optionalKey<Schema.NullishOr<Schema.String>>;
        readonly artworkUrl: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Url, Schema.String>>>;
        readonly artworkSource: Schema.optionalKey<Schema.NullishOr<Schema.Literals<readonly ["spotify", "appleMusic", "tidal"]>>>;
        readonly spotifyId: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").ExternalId<"spotifyTrack">, Schema.NonEmptyString>>>;
        readonly appleMusicId: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").ExternalId<"appleMusicSong">, Schema.NonEmptyString>>>;
        readonly tidalId: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").ExternalId<"tidalTrack">, Schema.NonEmptyString>>>;
        readonly correlation: Schema.optionalKey<Schema.NullishOr<Schema.Literals<readonly ["pending", "matched", "no-match", "rejected"]>>>;
        readonly correlatedAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>>>;
        readonly correlationAskedAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>>>;
        readonly isrcSource: Schema.optionalKey<Schema.NullishOr<Schema.Literals<readonly ["match"]>>>;
        readonly labelSource: Schema.optionalKey<Schema.NullishOr<Schema.Literals<readonly ["match"]>>>;
        readonly composerSource: Schema.optionalKey<Schema.NullishOr<Schema.Literals<readonly ["match"]>>>;
        readonly iswcSource: Schema.optionalKey<Schema.NullishOr<Schema.Literals<readonly ["match"]>>>;
        readonly tags: Schema.$Array<Schema.NonEmptyString>;
    }> & import("./list-resource.js").RelationFields<{}>>;
    listQuery: {
        sort: Schema.optional<Schema.refine<readonly import("./list-resource.js").SortKey<"createdAt" | "title" | "updatedAt">[], Schema.decodeTo<Schema.$Array<Schema.String>, Schema.Union<readonly [Schema.String, Schema.$Array<Schema.String>]>, never, never>>>;
        expand: Schema.optional<Schema.refine<readonly never[], Schema.decodeTo<Schema.$Array<Schema.String>, Schema.Union<readonly [Schema.String, Schema.$Array<Schema.String>]>, never, never>>>;
        fields: Schema.optional<Schema.refine<readonly ("album" | "appleMusicId" | "artist" | "artworkSource" | "artworkUrl" | "bytes" | "composer" | "composerSource" | "contentType" | "correlatedAt" | "correlation" | "correlationAskedAt" | "createdAt" | "deletedAt" | "durationMs" | "id" | "isrc" | "isrcSource" | "iswc" | "iswcSource" | "label" | "labelSource" | "lastPlayedAt" | "manifestKey" | "matchedAlbum" | "matchedArtist" | "matchedTitle" | "objectKey" | "playCount" | "purgedAt" | "segmentError" | "segmentedAt" | "spotifyId" | "tags" | "tidalId" | "title" | "updatedAt" | "uploadedAt" | "uploadedBy")[], Schema.decodeTo<Schema.$Array<Schema.String>, Schema.Union<readonly [Schema.String, Schema.$Array<Schema.String>]>, never, never>>>;
    };
    extras: {
        sortable: readonly ["title", "createdAt", "updatedAt"];
        expandable: never[];
        selectable: readonly ("album" | "appleMusicId" | "artist" | "artworkSource" | "artworkUrl" | "bytes" | "composer" | "composerSource" | "contentType" | "correlatedAt" | "correlation" | "correlationAskedAt" | "createdAt" | "deletedAt" | "durationMs" | "id" | "isrc" | "isrcSource" | "iswc" | "iswcSource" | "label" | "labelSource" | "lastPlayedAt" | "manifestKey" | "matchedAlbum" | "matchedArtist" | "matchedTitle" | "objectKey" | "playCount" | "purgedAt" | "segmentError" | "segmentedAt" | "spotifyId" | "tags" | "tidalId" | "title" | "updatedAt" | "uploadedAt" | "uploadedBy")[];
    };
    query: {
        limit: Schema.optional<Schema.decodeTo<Schema.Number, Schema.String, never, never>>;
        cursor: Schema.optional<Schema.refine<import("../../types/src/index.js").PageCursor, Schema.String>>;
        q: Schema.optional<Schema.String>;
        sort: Schema.optional<Schema.refine<readonly import("./list-resource.js").SortKey<"createdAt" | "title" | "updatedAt">[], Schema.decodeTo<Schema.$Array<Schema.String>, Schema.Union<readonly [Schema.String, Schema.$Array<Schema.String>]>, never, never>>>;
        expand: Schema.optional<Schema.refine<readonly never[], Schema.decodeTo<Schema.$Array<Schema.String>, Schema.Union<readonly [Schema.String, Schema.$Array<Schema.String>]>, never, never>>>;
        fields: Schema.optional<Schema.refine<readonly ("album" | "appleMusicId" | "artist" | "artworkSource" | "artworkUrl" | "bytes" | "composer" | "composerSource" | "contentType" | "correlatedAt" | "correlation" | "correlationAskedAt" | "createdAt" | "deletedAt" | "durationMs" | "id" | "isrc" | "isrcSource" | "iswc" | "iswcSource" | "label" | "labelSource" | "lastPlayedAt" | "manifestKey" | "matchedAlbum" | "matchedArtist" | "matchedTitle" | "objectKey" | "playCount" | "purgedAt" | "segmentError" | "segmentedAt" | "spotifyId" | "tags" | "tidalId" | "title" | "updatedAt" | "uploadedAt" | "uploadedBy")[], Schema.decodeTo<Schema.$Array<Schema.String>, Schema.Union<readonly [Schema.String, Schema.$Array<Schema.String>]>, never, never>>>;
    };
    success: Schema.Union<readonly [Schema.Struct<{
        readonly items: Schema.$Array<Schema.Struct<{
            readonly id: Schema.refine<import("../../types/src/index.js").Uuid<import("../../db/src/index.js").Track>, Schema.String>;
        } & import("./list-resource.js").OptionalFields<{
            readonly createdAt: Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>;
            readonly updatedAt: Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>;
            readonly deletedAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>>>;
            readonly title: Schema.NonEmptyString;
            readonly artist: Schema.optionalKey<Schema.NullishOr<Schema.String>>;
            readonly album: Schema.optionalKey<Schema.NullishOr<Schema.String>>;
            readonly isrc: Schema.optionalKey<Schema.NullishOr<Schema.decodeTo<Schema.refine<import("../../types/src/index.js").Isrc, Schema.String>, Schema.String, never, never>>>;
            readonly label: Schema.optionalKey<Schema.NullishOr<Schema.String>>;
            readonly composer: Schema.optionalKey<Schema.NullishOr<Schema.String>>;
            readonly iswc: Schema.optionalKey<Schema.NullishOr<Schema.decodeTo<Schema.refine<import("../../types/src/index.js").Iswc, Schema.String>, Schema.String, never, never>>>;
            readonly durationMs: Schema.Int;
            readonly objectKey: Schema.refine<import("../../types/src/index.js").ObjectKey, Schema.NonEmptyString>;
            readonly contentType: Schema.refine<import("../../types/src/index.js").MediaType, Schema.String>;
            readonly bytes: Schema.Int;
            readonly uploadedAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>>>;
            readonly manifestKey: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").ObjectKey, Schema.NonEmptyString>>>;
            readonly segmentedAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>>>;
            readonly segmentError: Schema.optionalKey<Schema.NullishOr<Schema.String>>;
            readonly playCount: Schema.Int;
            readonly lastPlayedAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>>>;
            readonly uploadedBy: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").MemberId, Schema.String>>>;
            readonly purgedAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>>>;
            readonly matchedTitle: Schema.optionalKey<Schema.NullishOr<Schema.NonEmptyString>>;
            readonly matchedArtist: Schema.optionalKey<Schema.NullishOr<Schema.String>>;
            readonly matchedAlbum: Schema.optionalKey<Schema.NullishOr<Schema.String>>;
            readonly artworkUrl: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Url, Schema.String>>>;
            readonly artworkSource: Schema.optionalKey<Schema.NullishOr<Schema.Literals<readonly ["spotify", "appleMusic", "tidal"]>>>;
            readonly spotifyId: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").ExternalId<"spotifyTrack">, Schema.NonEmptyString>>>;
            readonly appleMusicId: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").ExternalId<"appleMusicSong">, Schema.NonEmptyString>>>;
            readonly tidalId: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").ExternalId<"tidalTrack">, Schema.NonEmptyString>>>;
            readonly correlation: Schema.optionalKey<Schema.NullishOr<Schema.Literals<readonly ["pending", "matched", "no-match", "rejected"]>>>;
            readonly correlatedAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>>>;
            readonly correlationAskedAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>>>;
            readonly isrcSource: Schema.optionalKey<Schema.NullishOr<Schema.Literals<readonly ["match"]>>>;
            readonly labelSource: Schema.optionalKey<Schema.NullishOr<Schema.Literals<readonly ["match"]>>>;
            readonly composerSource: Schema.optionalKey<Schema.NullishOr<Schema.Literals<readonly ["match"]>>>;
            readonly iswcSource: Schema.optionalKey<Schema.NullishOr<Schema.Literals<readonly ["match"]>>>;
            readonly tags: Schema.$Array<Schema.NonEmptyString>;
        }> & import("./list-resource.js").RelationFields<{}>>>;
        readonly nextCursor: Schema.NullOr<Schema.refine<import("../../types/src/index.js").PageCursor, Schema.String>>;
        readonly fields: Schema.$Array<Schema.Literals<readonly ("album" | "appleMusicId" | "artist" | "artworkSource" | "artworkUrl" | "bytes" | "composer" | "composerSource" | "contentType" | "correlatedAt" | "correlation" | "correlationAskedAt" | "createdAt" | "deletedAt" | "durationMs" | "id" | "isrc" | "isrcSource" | "iswc" | "iswcSource" | "label" | "labelSource" | "lastPlayedAt" | "manifestKey" | "matchedAlbum" | "matchedArtist" | "matchedTitle" | "objectKey" | "playCount" | "purgedAt" | "segmentError" | "segmentedAt" | "spotifyId" | "tags" | "tidalId" | "title" | "updatedAt" | "uploadedAt" | "uploadedBy")[]>>;
    }>, Schema.Struct<{
        readonly items: Schema.$Array<Schema.Struct<{
            readonly createdAt: Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>;
            readonly updatedAt: Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>;
            readonly deletedAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>>>;
            readonly id: Schema.refine<import("../../types/src/index.js").Uuid<import("../../db/src/index.js").Track>, Schema.String>;
            readonly title: Schema.NonEmptyString;
            readonly artist: Schema.optionalKey<Schema.NullishOr<Schema.String>>;
            readonly album: Schema.optionalKey<Schema.NullishOr<Schema.String>>;
            readonly isrc: Schema.optionalKey<Schema.NullishOr<Schema.decodeTo<Schema.refine<import("../../types/src/index.js").Isrc, Schema.String>, Schema.String, never, never>>>;
            readonly label: Schema.optionalKey<Schema.NullishOr<Schema.String>>;
            readonly composer: Schema.optionalKey<Schema.NullishOr<Schema.String>>;
            readonly iswc: Schema.optionalKey<Schema.NullishOr<Schema.decodeTo<Schema.refine<import("../../types/src/index.js").Iswc, Schema.String>, Schema.String, never, never>>>;
            readonly durationMs: Schema.Int;
            readonly objectKey: Schema.refine<import("../../types/src/index.js").ObjectKey, Schema.NonEmptyString>;
            readonly contentType: Schema.refine<import("../../types/src/index.js").MediaType, Schema.String>;
            readonly bytes: Schema.Int;
            readonly uploadedAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>>>;
            readonly manifestKey: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").ObjectKey, Schema.NonEmptyString>>>;
            readonly segmentedAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>>>;
            readonly segmentError: Schema.optionalKey<Schema.NullishOr<Schema.String>>;
            readonly playCount: Schema.Int;
            readonly lastPlayedAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>>>;
            readonly uploadedBy: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").MemberId, Schema.String>>>;
            readonly purgedAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>>>;
            readonly matchedTitle: Schema.optionalKey<Schema.NullishOr<Schema.NonEmptyString>>;
            readonly matchedArtist: Schema.optionalKey<Schema.NullishOr<Schema.String>>;
            readonly matchedAlbum: Schema.optionalKey<Schema.NullishOr<Schema.String>>;
            readonly artworkUrl: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Url, Schema.String>>>;
            readonly artworkSource: Schema.optionalKey<Schema.NullishOr<Schema.Literals<readonly ["spotify", "appleMusic", "tidal"]>>>;
            readonly spotifyId: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").ExternalId<"spotifyTrack">, Schema.NonEmptyString>>>;
            readonly appleMusicId: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").ExternalId<"appleMusicSong">, Schema.NonEmptyString>>>;
            readonly tidalId: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").ExternalId<"tidalTrack">, Schema.NonEmptyString>>>;
            readonly correlation: Schema.optionalKey<Schema.NullishOr<Schema.Literals<readonly ["pending", "matched", "no-match", "rejected"]>>>;
            readonly correlatedAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>>>;
            readonly correlationAskedAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>>>;
            readonly isrcSource: Schema.optionalKey<Schema.NullishOr<Schema.Literals<readonly ["match"]>>>;
            readonly labelSource: Schema.optionalKey<Schema.NullishOr<Schema.Literals<readonly ["match"]>>>;
            readonly composerSource: Schema.optionalKey<Schema.NullishOr<Schema.Literals<readonly ["match"]>>>;
            readonly iswcSource: Schema.optionalKey<Schema.NullishOr<Schema.Literals<readonly ["match"]>>>;
            readonly tags: Schema.$Array<Schema.NonEmptyString>;
        }>>;
        readonly nextCursor: Schema.NullOr<Schema.refine<import("../../types/src/index.js").PageCursor, Schema.String>>;
    }>]>;
};
export declare const tracksResource: {
    name: string;
    item: Schema.Struct<{
        readonly createdAt: Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>;
        readonly updatedAt: Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>;
        readonly deletedAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>>>;
        readonly id: Schema.refine<import("../../types/src/index.js").Uuid<import("../../db/src/index.js").Track>, Schema.String>;
        readonly title: Schema.NonEmptyString;
        readonly artist: Schema.optionalKey<Schema.NullishOr<Schema.String>>;
        readonly album: Schema.optionalKey<Schema.NullishOr<Schema.String>>;
        readonly isrc: Schema.optionalKey<Schema.NullishOr<Schema.decodeTo<Schema.refine<import("../../types/src/index.js").Isrc, Schema.String>, Schema.String, never, never>>>;
        readonly label: Schema.optionalKey<Schema.NullishOr<Schema.String>>;
        readonly composer: Schema.optionalKey<Schema.NullishOr<Schema.String>>;
        readonly iswc: Schema.optionalKey<Schema.NullishOr<Schema.decodeTo<Schema.refine<import("../../types/src/index.js").Iswc, Schema.String>, Schema.String, never, never>>>;
        readonly durationMs: Schema.Int;
        readonly objectKey: Schema.refine<import("../../types/src/index.js").ObjectKey, Schema.NonEmptyString>;
        readonly contentType: Schema.refine<import("../../types/src/index.js").MediaType, Schema.String>;
        readonly bytes: Schema.Int;
        readonly uploadedAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>>>;
        readonly manifestKey: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").ObjectKey, Schema.NonEmptyString>>>;
        readonly segmentedAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>>>;
        readonly segmentError: Schema.optionalKey<Schema.NullishOr<Schema.String>>;
        readonly playCount: Schema.Int;
        readonly lastPlayedAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>>>;
        readonly uploadedBy: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").MemberId, Schema.String>>>;
        readonly purgedAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>>>;
        readonly matchedTitle: Schema.optionalKey<Schema.NullishOr<Schema.NonEmptyString>>;
        readonly matchedArtist: Schema.optionalKey<Schema.NullishOr<Schema.String>>;
        readonly matchedAlbum: Schema.optionalKey<Schema.NullishOr<Schema.String>>;
        readonly artworkUrl: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Url, Schema.String>>>;
        readonly artworkSource: Schema.optionalKey<Schema.NullishOr<Schema.Literals<readonly ["spotify", "appleMusic", "tidal"]>>>;
        readonly spotifyId: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").ExternalId<"spotifyTrack">, Schema.NonEmptyString>>>;
        readonly appleMusicId: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").ExternalId<"appleMusicSong">, Schema.NonEmptyString>>>;
        readonly tidalId: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").ExternalId<"tidalTrack">, Schema.NonEmptyString>>>;
        readonly correlation: Schema.optionalKey<Schema.NullishOr<Schema.Literals<readonly ["pending", "matched", "no-match", "rejected"]>>>;
        readonly correlatedAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>>>;
        readonly correlationAskedAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>>>;
        readonly isrcSource: Schema.optionalKey<Schema.NullishOr<Schema.Literals<readonly ["match"]>>>;
        readonly labelSource: Schema.optionalKey<Schema.NullishOr<Schema.Literals<readonly ["match"]>>>;
        readonly composerSource: Schema.optionalKey<Schema.NullishOr<Schema.Literals<readonly ["match"]>>>;
        readonly iswcSource: Schema.optionalKey<Schema.NullishOr<Schema.Literals<readonly ["match"]>>>;
        readonly tags: Schema.$Array<Schema.NonEmptyString>;
    }>;
    key: "id";
    sortable: readonly ["title", "createdAt", "updatedAt", "durationMs", "playCount"];
    relations: {
        readonly uploader: import("./list-resource.js").Relation<"uploadedBy", Schema.Struct<{
            readonly id: Schema.refine<import("../../types/src/index.js").MemberId, Schema.String>;
            readonly name: Schema.String;
            readonly email: Schema.refine<import("../../types/src/index.js").Email, Schema.String>;
            readonly displayName: Schema.optionalKey<Schema.NullishOr<Schema.String>>;
        }>>;
    };
    fields: readonly ("album" | "appleMusicId" | "artist" | "artworkSource" | "artworkUrl" | "bytes" | "composer" | "composerSource" | "contentType" | "correlatedAt" | "correlation" | "correlationAskedAt" | "createdAt" | "deletedAt" | "durationMs" | "id" | "isrc" | "isrcSource" | "iswc" | "iswcSource" | "label" | "labelSource" | "lastPlayedAt" | "manifestKey" | "matchedAlbum" | "matchedArtist" | "matchedTitle" | "objectKey" | "playCount" | "purgedAt" | "segmentError" | "segmentedAt" | "spotifyId" | "tags" | "tidalId" | "title" | "updatedAt" | "uploadedAt" | "uploadedBy")[];
    full: Schema.Struct<{
        readonly createdAt: Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>;
        readonly updatedAt: Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>;
        readonly deletedAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>>>;
        readonly id: Schema.refine<import("../../types/src/index.js").Uuid<import("../../db/src/index.js").Track>, Schema.String>;
        readonly title: Schema.NonEmptyString;
        readonly artist: Schema.optionalKey<Schema.NullishOr<Schema.String>>;
        readonly album: Schema.optionalKey<Schema.NullishOr<Schema.String>>;
        readonly isrc: Schema.optionalKey<Schema.NullishOr<Schema.decodeTo<Schema.refine<import("../../types/src/index.js").Isrc, Schema.String>, Schema.String, never, never>>>;
        readonly label: Schema.optionalKey<Schema.NullishOr<Schema.String>>;
        readonly composer: Schema.optionalKey<Schema.NullishOr<Schema.String>>;
        readonly iswc: Schema.optionalKey<Schema.NullishOr<Schema.decodeTo<Schema.refine<import("../../types/src/index.js").Iswc, Schema.String>, Schema.String, never, never>>>;
        readonly durationMs: Schema.Int;
        readonly objectKey: Schema.refine<import("../../types/src/index.js").ObjectKey, Schema.NonEmptyString>;
        readonly contentType: Schema.refine<import("../../types/src/index.js").MediaType, Schema.String>;
        readonly bytes: Schema.Int;
        readonly uploadedAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>>>;
        readonly manifestKey: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").ObjectKey, Schema.NonEmptyString>>>;
        readonly segmentedAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>>>;
        readonly segmentError: Schema.optionalKey<Schema.NullishOr<Schema.String>>;
        readonly playCount: Schema.Int;
        readonly lastPlayedAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>>>;
        readonly uploadedBy: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").MemberId, Schema.String>>>;
        readonly purgedAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>>>;
        readonly matchedTitle: Schema.optionalKey<Schema.NullishOr<Schema.NonEmptyString>>;
        readonly matchedArtist: Schema.optionalKey<Schema.NullishOr<Schema.String>>;
        readonly matchedAlbum: Schema.optionalKey<Schema.NullishOr<Schema.String>>;
        readonly artworkUrl: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Url, Schema.String>>>;
        readonly artworkSource: Schema.optionalKey<Schema.NullishOr<Schema.Literals<readonly ["spotify", "appleMusic", "tidal"]>>>;
        readonly spotifyId: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").ExternalId<"spotifyTrack">, Schema.NonEmptyString>>>;
        readonly appleMusicId: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").ExternalId<"appleMusicSong">, Schema.NonEmptyString>>>;
        readonly tidalId: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").ExternalId<"tidalTrack">, Schema.NonEmptyString>>>;
        readonly correlation: Schema.optionalKey<Schema.NullishOr<Schema.Literals<readonly ["pending", "matched", "no-match", "rejected"]>>>;
        readonly correlatedAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>>>;
        readonly correlationAskedAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>>>;
        readonly isrcSource: Schema.optionalKey<Schema.NullishOr<Schema.Literals<readonly ["match"]>>>;
        readonly labelSource: Schema.optionalKey<Schema.NullishOr<Schema.Literals<readonly ["match"]>>>;
        readonly composerSource: Schema.optionalKey<Schema.NullishOr<Schema.Literals<readonly ["match"]>>>;
        readonly iswcSource: Schema.optionalKey<Schema.NullishOr<Schema.Literals<readonly ["match"]>>>;
        readonly tags: Schema.$Array<Schema.NonEmptyString>;
        readonly uploader: Schema.optionalKey<Schema.NullOr<Schema.Struct<{
            readonly id: Schema.refine<import("../../types/src/index.js").MemberId, Schema.String>;
            readonly name: Schema.String;
            readonly email: Schema.refine<import("../../types/src/index.js").Email, Schema.String>;
            readonly displayName: Schema.optionalKey<Schema.NullishOr<Schema.String>>;
        }>>>;
    }>;
    projected: Schema.Struct<{
        readonly id: Schema.refine<import("../../types/src/index.js").Uuid<import("../../db/src/index.js").Track>, Schema.String>;
    } & import("./list-resource.js").OptionalFields<{
        readonly createdAt: Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>;
        readonly updatedAt: Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>;
        readonly deletedAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>>>;
        readonly title: Schema.NonEmptyString;
        readonly artist: Schema.optionalKey<Schema.NullishOr<Schema.String>>;
        readonly album: Schema.optionalKey<Schema.NullishOr<Schema.String>>;
        readonly isrc: Schema.optionalKey<Schema.NullishOr<Schema.decodeTo<Schema.refine<import("../../types/src/index.js").Isrc, Schema.String>, Schema.String, never, never>>>;
        readonly label: Schema.optionalKey<Schema.NullishOr<Schema.String>>;
        readonly composer: Schema.optionalKey<Schema.NullishOr<Schema.String>>;
        readonly iswc: Schema.optionalKey<Schema.NullishOr<Schema.decodeTo<Schema.refine<import("../../types/src/index.js").Iswc, Schema.String>, Schema.String, never, never>>>;
        readonly durationMs: Schema.Int;
        readonly objectKey: Schema.refine<import("../../types/src/index.js").ObjectKey, Schema.NonEmptyString>;
        readonly contentType: Schema.refine<import("../../types/src/index.js").MediaType, Schema.String>;
        readonly bytes: Schema.Int;
        readonly uploadedAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>>>;
        readonly manifestKey: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").ObjectKey, Schema.NonEmptyString>>>;
        readonly segmentedAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>>>;
        readonly segmentError: Schema.optionalKey<Schema.NullishOr<Schema.String>>;
        readonly playCount: Schema.Int;
        readonly lastPlayedAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>>>;
        readonly uploadedBy: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").MemberId, Schema.String>>>;
        readonly purgedAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>>>;
        readonly matchedTitle: Schema.optionalKey<Schema.NullishOr<Schema.NonEmptyString>>;
        readonly matchedArtist: Schema.optionalKey<Schema.NullishOr<Schema.String>>;
        readonly matchedAlbum: Schema.optionalKey<Schema.NullishOr<Schema.String>>;
        readonly artworkUrl: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Url, Schema.String>>>;
        readonly artworkSource: Schema.optionalKey<Schema.NullishOr<Schema.Literals<readonly ["spotify", "appleMusic", "tidal"]>>>;
        readonly spotifyId: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").ExternalId<"spotifyTrack">, Schema.NonEmptyString>>>;
        readonly appleMusicId: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").ExternalId<"appleMusicSong">, Schema.NonEmptyString>>>;
        readonly tidalId: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").ExternalId<"tidalTrack">, Schema.NonEmptyString>>>;
        readonly correlation: Schema.optionalKey<Schema.NullishOr<Schema.Literals<readonly ["pending", "matched", "no-match", "rejected"]>>>;
        readonly correlatedAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>>>;
        readonly correlationAskedAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>>>;
        readonly isrcSource: Schema.optionalKey<Schema.NullishOr<Schema.Literals<readonly ["match"]>>>;
        readonly labelSource: Schema.optionalKey<Schema.NullishOr<Schema.Literals<readonly ["match"]>>>;
        readonly composerSource: Schema.optionalKey<Schema.NullishOr<Schema.Literals<readonly ["match"]>>>;
        readonly iswcSource: Schema.optionalKey<Schema.NullishOr<Schema.Literals<readonly ["match"]>>>;
        readonly tags: Schema.$Array<Schema.NonEmptyString>;
    }> & import("./list-resource.js").RelationFields<{
        readonly uploader: import("./list-resource.js").Relation<"uploadedBy", Schema.Struct<{
            readonly id: Schema.refine<import("../../types/src/index.js").MemberId, Schema.String>;
            readonly name: Schema.String;
            readonly email: Schema.refine<import("../../types/src/index.js").Email, Schema.String>;
            readonly displayName: Schema.optionalKey<Schema.NullishOr<Schema.String>>;
        }>>;
    }>>;
    listQuery: {
        sort: Schema.optional<Schema.refine<readonly import("./list-resource.js").SortKey<"createdAt" | "durationMs" | "playCount" | "title" | "updatedAt">[], Schema.decodeTo<Schema.$Array<Schema.String>, Schema.Union<readonly [Schema.String, Schema.$Array<Schema.String>]>, never, never>>>;
        expand: Schema.optional<Schema.refine<readonly "uploader"[], Schema.decodeTo<Schema.$Array<Schema.String>, Schema.Union<readonly [Schema.String, Schema.$Array<Schema.String>]>, never, never>>>;
        fields: Schema.optional<Schema.refine<readonly ("album" | "appleMusicId" | "artist" | "artworkSource" | "artworkUrl" | "bytes" | "composer" | "composerSource" | "contentType" | "correlatedAt" | "correlation" | "correlationAskedAt" | "createdAt" | "deletedAt" | "durationMs" | "id" | "isrc" | "isrcSource" | "iswc" | "iswcSource" | "label" | "labelSource" | "lastPlayedAt" | "manifestKey" | "matchedAlbum" | "matchedArtist" | "matchedTitle" | "objectKey" | "playCount" | "purgedAt" | "segmentError" | "segmentedAt" | "spotifyId" | "tags" | "tidalId" | "title" | "updatedAt" | "uploadedAt" | "uploadedBy")[], Schema.decodeTo<Schema.$Array<Schema.String>, Schema.Union<readonly [Schema.String, Schema.$Array<Schema.String>]>, never, never>>>;
    };
    extras: {
        sortable: readonly ["title", "createdAt", "updatedAt", "durationMs", "playCount"];
        expandable: "uploader"[];
        selectable: readonly ("album" | "appleMusicId" | "artist" | "artworkSource" | "artworkUrl" | "bytes" | "composer" | "composerSource" | "contentType" | "correlatedAt" | "correlation" | "correlationAskedAt" | "createdAt" | "deletedAt" | "durationMs" | "id" | "isrc" | "isrcSource" | "iswc" | "iswcSource" | "label" | "labelSource" | "lastPlayedAt" | "manifestKey" | "matchedAlbum" | "matchedArtist" | "matchedTitle" | "objectKey" | "playCount" | "purgedAt" | "segmentError" | "segmentedAt" | "spotifyId" | "tags" | "tidalId" | "title" | "updatedAt" | "uploadedAt" | "uploadedBy")[];
    };
    query: {
        limit: Schema.optional<Schema.decodeTo<Schema.Number, Schema.String, never, never>>;
        cursor: Schema.optional<Schema.refine<import("../../types/src/index.js").PageCursor, Schema.String>>;
        q: Schema.optional<Schema.String>;
        sort: Schema.optional<Schema.refine<readonly import("./list-resource.js").SortKey<"createdAt" | "durationMs" | "playCount" | "title" | "updatedAt">[], Schema.decodeTo<Schema.$Array<Schema.String>, Schema.Union<readonly [Schema.String, Schema.$Array<Schema.String>]>, never, never>>>;
        expand: Schema.optional<Schema.refine<readonly "uploader"[], Schema.decodeTo<Schema.$Array<Schema.String>, Schema.Union<readonly [Schema.String, Schema.$Array<Schema.String>]>, never, never>>>;
        fields: Schema.optional<Schema.refine<readonly ("album" | "appleMusicId" | "artist" | "artworkSource" | "artworkUrl" | "bytes" | "composer" | "composerSource" | "contentType" | "correlatedAt" | "correlation" | "correlationAskedAt" | "createdAt" | "deletedAt" | "durationMs" | "id" | "isrc" | "isrcSource" | "iswc" | "iswcSource" | "label" | "labelSource" | "lastPlayedAt" | "manifestKey" | "matchedAlbum" | "matchedArtist" | "matchedTitle" | "objectKey" | "playCount" | "purgedAt" | "segmentError" | "segmentedAt" | "spotifyId" | "tags" | "tidalId" | "title" | "updatedAt" | "uploadedAt" | "uploadedBy")[], Schema.decodeTo<Schema.$Array<Schema.String>, Schema.Union<readonly [Schema.String, Schema.$Array<Schema.String>]>, never, never>>>;
    };
    success: Schema.Union<readonly [Schema.Struct<{
        readonly items: Schema.$Array<Schema.Struct<{
            readonly id: Schema.refine<import("../../types/src/index.js").Uuid<import("../../db/src/index.js").Track>, Schema.String>;
        } & import("./list-resource.js").OptionalFields<{
            readonly createdAt: Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>;
            readonly updatedAt: Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>;
            readonly deletedAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>>>;
            readonly title: Schema.NonEmptyString;
            readonly artist: Schema.optionalKey<Schema.NullishOr<Schema.String>>;
            readonly album: Schema.optionalKey<Schema.NullishOr<Schema.String>>;
            readonly isrc: Schema.optionalKey<Schema.NullishOr<Schema.decodeTo<Schema.refine<import("../../types/src/index.js").Isrc, Schema.String>, Schema.String, never, never>>>;
            readonly label: Schema.optionalKey<Schema.NullishOr<Schema.String>>;
            readonly composer: Schema.optionalKey<Schema.NullishOr<Schema.String>>;
            readonly iswc: Schema.optionalKey<Schema.NullishOr<Schema.decodeTo<Schema.refine<import("../../types/src/index.js").Iswc, Schema.String>, Schema.String, never, never>>>;
            readonly durationMs: Schema.Int;
            readonly objectKey: Schema.refine<import("../../types/src/index.js").ObjectKey, Schema.NonEmptyString>;
            readonly contentType: Schema.refine<import("../../types/src/index.js").MediaType, Schema.String>;
            readonly bytes: Schema.Int;
            readonly uploadedAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>>>;
            readonly manifestKey: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").ObjectKey, Schema.NonEmptyString>>>;
            readonly segmentedAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>>>;
            readonly segmentError: Schema.optionalKey<Schema.NullishOr<Schema.String>>;
            readonly playCount: Schema.Int;
            readonly lastPlayedAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>>>;
            readonly uploadedBy: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").MemberId, Schema.String>>>;
            readonly purgedAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>>>;
            readonly matchedTitle: Schema.optionalKey<Schema.NullishOr<Schema.NonEmptyString>>;
            readonly matchedArtist: Schema.optionalKey<Schema.NullishOr<Schema.String>>;
            readonly matchedAlbum: Schema.optionalKey<Schema.NullishOr<Schema.String>>;
            readonly artworkUrl: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Url, Schema.String>>>;
            readonly artworkSource: Schema.optionalKey<Schema.NullishOr<Schema.Literals<readonly ["spotify", "appleMusic", "tidal"]>>>;
            readonly spotifyId: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").ExternalId<"spotifyTrack">, Schema.NonEmptyString>>>;
            readonly appleMusicId: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").ExternalId<"appleMusicSong">, Schema.NonEmptyString>>>;
            readonly tidalId: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").ExternalId<"tidalTrack">, Schema.NonEmptyString>>>;
            readonly correlation: Schema.optionalKey<Schema.NullishOr<Schema.Literals<readonly ["pending", "matched", "no-match", "rejected"]>>>;
            readonly correlatedAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>>>;
            readonly correlationAskedAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>>>;
            readonly isrcSource: Schema.optionalKey<Schema.NullishOr<Schema.Literals<readonly ["match"]>>>;
            readonly labelSource: Schema.optionalKey<Schema.NullishOr<Schema.Literals<readonly ["match"]>>>;
            readonly composerSource: Schema.optionalKey<Schema.NullishOr<Schema.Literals<readonly ["match"]>>>;
            readonly iswcSource: Schema.optionalKey<Schema.NullishOr<Schema.Literals<readonly ["match"]>>>;
            readonly tags: Schema.$Array<Schema.NonEmptyString>;
        }> & import("./list-resource.js").RelationFields<{
            readonly uploader: import("./list-resource.js").Relation<"uploadedBy", Schema.Struct<{
                readonly id: Schema.refine<import("../../types/src/index.js").MemberId, Schema.String>;
                readonly name: Schema.String;
                readonly email: Schema.refine<import("../../types/src/index.js").Email, Schema.String>;
                readonly displayName: Schema.optionalKey<Schema.NullishOr<Schema.String>>;
            }>>;
        }>>>;
        readonly nextCursor: Schema.NullOr<Schema.refine<import("../../types/src/index.js").PageCursor, Schema.String>>;
        readonly fields: Schema.$Array<Schema.Literals<readonly ("album" | "appleMusicId" | "artist" | "artworkSource" | "artworkUrl" | "bytes" | "composer" | "composerSource" | "contentType" | "correlatedAt" | "correlation" | "correlationAskedAt" | "createdAt" | "deletedAt" | "durationMs" | "id" | "isrc" | "isrcSource" | "iswc" | "iswcSource" | "label" | "labelSource" | "lastPlayedAt" | "manifestKey" | "matchedAlbum" | "matchedArtist" | "matchedTitle" | "objectKey" | "playCount" | "purgedAt" | "segmentError" | "segmentedAt" | "spotifyId" | "tags" | "tidalId" | "title" | "updatedAt" | "uploadedAt" | "uploadedBy")[]>>;
    }>, Schema.Struct<{
        readonly items: Schema.$Array<Schema.Struct<{
            readonly createdAt: Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>;
            readonly updatedAt: Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>;
            readonly deletedAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>>>;
            readonly id: Schema.refine<import("../../types/src/index.js").Uuid<import("../../db/src/index.js").Track>, Schema.String>;
            readonly title: Schema.NonEmptyString;
            readonly artist: Schema.optionalKey<Schema.NullishOr<Schema.String>>;
            readonly album: Schema.optionalKey<Schema.NullishOr<Schema.String>>;
            readonly isrc: Schema.optionalKey<Schema.NullishOr<Schema.decodeTo<Schema.refine<import("../../types/src/index.js").Isrc, Schema.String>, Schema.String, never, never>>>;
            readonly label: Schema.optionalKey<Schema.NullishOr<Schema.String>>;
            readonly composer: Schema.optionalKey<Schema.NullishOr<Schema.String>>;
            readonly iswc: Schema.optionalKey<Schema.NullishOr<Schema.decodeTo<Schema.refine<import("../../types/src/index.js").Iswc, Schema.String>, Schema.String, never, never>>>;
            readonly durationMs: Schema.Int;
            readonly objectKey: Schema.refine<import("../../types/src/index.js").ObjectKey, Schema.NonEmptyString>;
            readonly contentType: Schema.refine<import("../../types/src/index.js").MediaType, Schema.String>;
            readonly bytes: Schema.Int;
            readonly uploadedAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>>>;
            readonly manifestKey: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").ObjectKey, Schema.NonEmptyString>>>;
            readonly segmentedAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>>>;
            readonly segmentError: Schema.optionalKey<Schema.NullishOr<Schema.String>>;
            readonly playCount: Schema.Int;
            readonly lastPlayedAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>>>;
            readonly uploadedBy: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").MemberId, Schema.String>>>;
            readonly purgedAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>>>;
            readonly matchedTitle: Schema.optionalKey<Schema.NullishOr<Schema.NonEmptyString>>;
            readonly matchedArtist: Schema.optionalKey<Schema.NullishOr<Schema.String>>;
            readonly matchedAlbum: Schema.optionalKey<Schema.NullishOr<Schema.String>>;
            readonly artworkUrl: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Url, Schema.String>>>;
            readonly artworkSource: Schema.optionalKey<Schema.NullishOr<Schema.Literals<readonly ["spotify", "appleMusic", "tidal"]>>>;
            readonly spotifyId: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").ExternalId<"spotifyTrack">, Schema.NonEmptyString>>>;
            readonly appleMusicId: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").ExternalId<"appleMusicSong">, Schema.NonEmptyString>>>;
            readonly tidalId: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").ExternalId<"tidalTrack">, Schema.NonEmptyString>>>;
            readonly correlation: Schema.optionalKey<Schema.NullishOr<Schema.Literals<readonly ["pending", "matched", "no-match", "rejected"]>>>;
            readonly correlatedAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>>>;
            readonly correlationAskedAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>>>;
            readonly isrcSource: Schema.optionalKey<Schema.NullishOr<Schema.Literals<readonly ["match"]>>>;
            readonly labelSource: Schema.optionalKey<Schema.NullishOr<Schema.Literals<readonly ["match"]>>>;
            readonly composerSource: Schema.optionalKey<Schema.NullishOr<Schema.Literals<readonly ["match"]>>>;
            readonly iswcSource: Schema.optionalKey<Schema.NullishOr<Schema.Literals<readonly ["match"]>>>;
            readonly tags: Schema.$Array<Schema.NonEmptyString>;
            readonly uploader: Schema.optionalKey<Schema.NullOr<Schema.Struct<{
                readonly id: Schema.refine<import("../../types/src/index.js").MemberId, Schema.String>;
                readonly name: Schema.String;
                readonly email: Schema.refine<import("../../types/src/index.js").Email, Schema.String>;
                readonly displayName: Schema.optionalKey<Schema.NullishOr<Schema.String>>;
            }>>>;
        }>>;
        readonly nextCursor: Schema.NullOr<Schema.refine<import("../../types/src/index.js").PageCursor, Schema.String>>;
    }>]>;
};
export declare const tagsResource: {
    name: string;
    item: Schema.Struct<{
        readonly createdAt: Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>;
        readonly updatedAt: Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>;
        readonly deletedAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>>>;
        readonly id: Schema.refine<import("../../types/src/index.js").Uuid<import("../../db/src/index.js").Tag>, Schema.String>;
        readonly name: Schema.NonEmptyString;
    }>;
    key: "id";
    sortable: readonly ["name", "createdAt", "updatedAt"];
    relations: {};
    fields: readonly ("createdAt" | "deletedAt" | "id" | "name" | "updatedAt")[];
    full: Schema.Struct<{
        readonly createdAt: Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>;
        readonly updatedAt: Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>;
        readonly deletedAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>>>;
        readonly id: Schema.refine<import("../../types/src/index.js").Uuid<import("../../db/src/index.js").Tag>, Schema.String>;
        readonly name: Schema.NonEmptyString;
    }>;
    projected: Schema.Struct<{
        readonly id: Schema.refine<import("../../types/src/index.js").Uuid<import("../../db/src/index.js").Tag>, Schema.String>;
    } & import("./list-resource.js").OptionalFields<{
        readonly createdAt: Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>;
        readonly updatedAt: Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>;
        readonly deletedAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>>>;
        readonly name: Schema.NonEmptyString;
    }> & import("./list-resource.js").RelationFields<{}>>;
    listQuery: {
        sort: Schema.optional<Schema.refine<readonly import("./list-resource.js").SortKey<"createdAt" | "name" | "updatedAt">[], Schema.decodeTo<Schema.$Array<Schema.String>, Schema.Union<readonly [Schema.String, Schema.$Array<Schema.String>]>, never, never>>>;
        expand: Schema.optional<Schema.refine<readonly never[], Schema.decodeTo<Schema.$Array<Schema.String>, Schema.Union<readonly [Schema.String, Schema.$Array<Schema.String>]>, never, never>>>;
        fields: Schema.optional<Schema.refine<readonly ("createdAt" | "deletedAt" | "id" | "name" | "updatedAt")[], Schema.decodeTo<Schema.$Array<Schema.String>, Schema.Union<readonly [Schema.String, Schema.$Array<Schema.String>]>, never, never>>>;
    };
    extras: {
        sortable: readonly ["name", "createdAt", "updatedAt"];
        expandable: never[];
        selectable: readonly ("createdAt" | "deletedAt" | "id" | "name" | "updatedAt")[];
    };
    query: {
        limit: Schema.optional<Schema.decodeTo<Schema.Number, Schema.String, never, never>>;
        cursor: Schema.optional<Schema.refine<import("../../types/src/index.js").PageCursor, Schema.String>>;
        q: Schema.optional<Schema.String>;
        sort: Schema.optional<Schema.refine<readonly import("./list-resource.js").SortKey<"createdAt" | "name" | "updatedAt">[], Schema.decodeTo<Schema.$Array<Schema.String>, Schema.Union<readonly [Schema.String, Schema.$Array<Schema.String>]>, never, never>>>;
        expand: Schema.optional<Schema.refine<readonly never[], Schema.decodeTo<Schema.$Array<Schema.String>, Schema.Union<readonly [Schema.String, Schema.$Array<Schema.String>]>, never, never>>>;
        fields: Schema.optional<Schema.refine<readonly ("createdAt" | "deletedAt" | "id" | "name" | "updatedAt")[], Schema.decodeTo<Schema.$Array<Schema.String>, Schema.Union<readonly [Schema.String, Schema.$Array<Schema.String>]>, never, never>>>;
    };
    success: Schema.Union<readonly [Schema.Struct<{
        readonly items: Schema.$Array<Schema.Struct<{
            readonly id: Schema.refine<import("../../types/src/index.js").Uuid<import("../../db/src/index.js").Tag>, Schema.String>;
        } & import("./list-resource.js").OptionalFields<{
            readonly createdAt: Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>;
            readonly updatedAt: Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>;
            readonly deletedAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>>>;
            readonly name: Schema.NonEmptyString;
        }> & import("./list-resource.js").RelationFields<{}>>>;
        readonly nextCursor: Schema.NullOr<Schema.refine<import("../../types/src/index.js").PageCursor, Schema.String>>;
        readonly fields: Schema.$Array<Schema.Literals<readonly ("createdAt" | "deletedAt" | "id" | "name" | "updatedAt")[]>>;
    }>, Schema.Struct<{
        readonly items: Schema.$Array<Schema.Struct<{
            readonly createdAt: Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>;
            readonly updatedAt: Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>;
            readonly deletedAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>>>;
            readonly id: Schema.refine<import("../../types/src/index.js").Uuid<import("../../db/src/index.js").Tag>, Schema.String>;
            readonly name: Schema.NonEmptyString;
        }>>;
        readonly nextCursor: Schema.NullOr<Schema.refine<import("../../types/src/index.js").PageCursor, Schema.String>>;
    }>]>;
};
export declare const playlistsResource: {
    name: string;
    item: Schema.Struct<{
        readonly createdAt: Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>;
        readonly updatedAt: Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>;
        readonly deletedAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>>>;
        readonly id: Schema.refine<import("../../types/src/index.js").Uuid<import("../../db/src/index.js").Playlist>, Schema.String>;
        readonly name: Schema.NonEmptyString;
        readonly description: Schema.optionalKey<Schema.NullishOr<Schema.String>>;
        readonly showId: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Uuid<import("../../db/src/index.js").Show>, Schema.String>>>;
        readonly ownerName: Schema.optionalKey<Schema.NullishOr<Schema.String>>;
        readonly entryCount: Schema.Int;
        readonly ruleCount: Schema.Int;
        readonly totalDurationMs: Schema.Int;
        readonly tags: Schema.$Array<Schema.NonEmptyString>;
    }>;
    key: "id";
    sortable: readonly ["name", "createdAt", "updatedAt"];
    relations: {
        readonly show: import("./list-resource.js").Relation<"showId", Schema.Struct<{
            readonly createdAt: Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>;
            readonly updatedAt: Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>;
            readonly deletedAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>>>;
            readonly id: Schema.refine<import("../../types/src/index.js").Uuid<import("../../db/src/index.js").Show>, Schema.String>;
            readonly stationId: Schema.refine<import("../../types/src/index.js").Uuid<import("../../db/src/index.js").Station>, Schema.String>;
            readonly hostId: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").MemberId, Schema.String>>>;
            readonly name: Schema.NonEmptyString;
            readonly description: Schema.optionalKey<Schema.NullishOr<Schema.String>>;
            readonly hostAlias: Schema.optionalKey<Schema.NullishOr<Schema.String>>;
            readonly backupPlaylistId: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Uuid<import("../../db/src/index.js").Playlist>, Schema.String>>>;
            readonly recording: Schema.optionalKey<Schema.NullishOr<Schema.Boolean>>;
            readonly intro: Schema.optionalKey<Schema.NullishOr<Schema.Union<readonly [Schema.Struct<{
                readonly kind: Schema.Literal<"none">;
            }>, Schema.Struct<{
                readonly kind: Schema.Literal<"track">;
                readonly trackId: Schema.refine<import("../../types/src/index.js").Uuid<import("../../db/src/index.js").Track>, Schema.String>;
            }>, Schema.Struct<{
                readonly kind: Schema.Literal<"tag">;
                readonly tagId: Schema.refine<import("../../types/src/index.js").Uuid<import("../../db/src/index.js").Tag>, Schema.String>;
            }>]>>>;
            readonly overrunMs: Schema.optionalKey<Schema.NullishOr<Schema.Int>>;
            readonly hostName: Schema.optionalKey<Schema.NullishOr<Schema.String>>;
            readonly hostEmail: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Email, Schema.String>>>;
            readonly scheduledBlocks: Schema.Int;
            readonly tags: Schema.$Array<Schema.NonEmptyString>;
        }>>;
    };
    fields: readonly ("createdAt" | "deletedAt" | "description" | "entryCount" | "id" | "name" | "ownerName" | "ruleCount" | "showId" | "tags" | "totalDurationMs" | "updatedAt")[];
    full: Schema.Struct<{
        readonly createdAt: Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>;
        readonly updatedAt: Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>;
        readonly deletedAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>>>;
        readonly id: Schema.refine<import("../../types/src/index.js").Uuid<import("../../db/src/index.js").Playlist>, Schema.String>;
        readonly name: Schema.NonEmptyString;
        readonly description: Schema.optionalKey<Schema.NullishOr<Schema.String>>;
        readonly showId: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Uuid<import("../../db/src/index.js").Show>, Schema.String>>>;
        readonly ownerName: Schema.optionalKey<Schema.NullishOr<Schema.String>>;
        readonly entryCount: Schema.Int;
        readonly ruleCount: Schema.Int;
        readonly totalDurationMs: Schema.Int;
        readonly tags: Schema.$Array<Schema.NonEmptyString>;
        readonly show: Schema.optionalKey<Schema.NullOr<Schema.Struct<{
            readonly createdAt: Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>;
            readonly updatedAt: Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>;
            readonly deletedAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>>>;
            readonly id: Schema.refine<import("../../types/src/index.js").Uuid<import("../../db/src/index.js").Show>, Schema.String>;
            readonly stationId: Schema.refine<import("../../types/src/index.js").Uuid<import("../../db/src/index.js").Station>, Schema.String>;
            readonly hostId: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").MemberId, Schema.String>>>;
            readonly name: Schema.NonEmptyString;
            readonly description: Schema.optionalKey<Schema.NullishOr<Schema.String>>;
            readonly hostAlias: Schema.optionalKey<Schema.NullishOr<Schema.String>>;
            readonly backupPlaylistId: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Uuid<import("../../db/src/index.js").Playlist>, Schema.String>>>;
            readonly recording: Schema.optionalKey<Schema.NullishOr<Schema.Boolean>>;
            readonly intro: Schema.optionalKey<Schema.NullishOr<Schema.Union<readonly [Schema.Struct<{
                readonly kind: Schema.Literal<"none">;
            }>, Schema.Struct<{
                readonly kind: Schema.Literal<"track">;
                readonly trackId: Schema.refine<import("../../types/src/index.js").Uuid<import("../../db/src/index.js").Track>, Schema.String>;
            }>, Schema.Struct<{
                readonly kind: Schema.Literal<"tag">;
                readonly tagId: Schema.refine<import("../../types/src/index.js").Uuid<import("../../db/src/index.js").Tag>, Schema.String>;
            }>]>>>;
            readonly overrunMs: Schema.optionalKey<Schema.NullishOr<Schema.Int>>;
            readonly hostName: Schema.optionalKey<Schema.NullishOr<Schema.String>>;
            readonly hostEmail: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Email, Schema.String>>>;
            readonly scheduledBlocks: Schema.Int;
            readonly tags: Schema.$Array<Schema.NonEmptyString>;
        }>>>;
    }>;
    projected: Schema.Struct<{
        readonly id: Schema.refine<import("../../types/src/index.js").Uuid<import("../../db/src/index.js").Playlist>, Schema.String>;
    } & import("./list-resource.js").OptionalFields<{
        readonly createdAt: Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>;
        readonly updatedAt: Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>;
        readonly deletedAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>>>;
        readonly name: Schema.NonEmptyString;
        readonly description: Schema.optionalKey<Schema.NullishOr<Schema.String>>;
        readonly showId: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Uuid<import("../../db/src/index.js").Show>, Schema.String>>>;
        readonly ownerName: Schema.optionalKey<Schema.NullishOr<Schema.String>>;
        readonly entryCount: Schema.Int;
        readonly ruleCount: Schema.Int;
        readonly totalDurationMs: Schema.Int;
        readonly tags: Schema.$Array<Schema.NonEmptyString>;
    }> & import("./list-resource.js").RelationFields<{
        readonly show: import("./list-resource.js").Relation<"showId", Schema.Struct<{
            readonly createdAt: Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>;
            readonly updatedAt: Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>;
            readonly deletedAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>>>;
            readonly id: Schema.refine<import("../../types/src/index.js").Uuid<import("../../db/src/index.js").Show>, Schema.String>;
            readonly stationId: Schema.refine<import("../../types/src/index.js").Uuid<import("../../db/src/index.js").Station>, Schema.String>;
            readonly hostId: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").MemberId, Schema.String>>>;
            readonly name: Schema.NonEmptyString;
            readonly description: Schema.optionalKey<Schema.NullishOr<Schema.String>>;
            readonly hostAlias: Schema.optionalKey<Schema.NullishOr<Schema.String>>;
            readonly backupPlaylistId: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Uuid<import("../../db/src/index.js").Playlist>, Schema.String>>>;
            readonly recording: Schema.optionalKey<Schema.NullishOr<Schema.Boolean>>;
            readonly intro: Schema.optionalKey<Schema.NullishOr<Schema.Union<readonly [Schema.Struct<{
                readonly kind: Schema.Literal<"none">;
            }>, Schema.Struct<{
                readonly kind: Schema.Literal<"track">;
                readonly trackId: Schema.refine<import("../../types/src/index.js").Uuid<import("../../db/src/index.js").Track>, Schema.String>;
            }>, Schema.Struct<{
                readonly kind: Schema.Literal<"tag">;
                readonly tagId: Schema.refine<import("../../types/src/index.js").Uuid<import("../../db/src/index.js").Tag>, Schema.String>;
            }>]>>>;
            readonly overrunMs: Schema.optionalKey<Schema.NullishOr<Schema.Int>>;
            readonly hostName: Schema.optionalKey<Schema.NullishOr<Schema.String>>;
            readonly hostEmail: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Email, Schema.String>>>;
            readonly scheduledBlocks: Schema.Int;
            readonly tags: Schema.$Array<Schema.NonEmptyString>;
        }>>;
    }>>;
    listQuery: {
        sort: Schema.optional<Schema.refine<readonly import("./list-resource.js").SortKey<"createdAt" | "name" | "updatedAt">[], Schema.decodeTo<Schema.$Array<Schema.String>, Schema.Union<readonly [Schema.String, Schema.$Array<Schema.String>]>, never, never>>>;
        expand: Schema.optional<Schema.refine<readonly "show"[], Schema.decodeTo<Schema.$Array<Schema.String>, Schema.Union<readonly [Schema.String, Schema.$Array<Schema.String>]>, never, never>>>;
        fields: Schema.optional<Schema.refine<readonly ("createdAt" | "deletedAt" | "description" | "entryCount" | "id" | "name" | "ownerName" | "ruleCount" | "showId" | "tags" | "totalDurationMs" | "updatedAt")[], Schema.decodeTo<Schema.$Array<Schema.String>, Schema.Union<readonly [Schema.String, Schema.$Array<Schema.String>]>, never, never>>>;
    };
    extras: {
        sortable: readonly ["name", "createdAt", "updatedAt"];
        expandable: "show"[];
        selectable: readonly ("createdAt" | "deletedAt" | "description" | "entryCount" | "id" | "name" | "ownerName" | "ruleCount" | "showId" | "tags" | "totalDurationMs" | "updatedAt")[];
    };
    query: {
        limit: Schema.optional<Schema.decodeTo<Schema.Number, Schema.String, never, never>>;
        cursor: Schema.optional<Schema.refine<import("../../types/src/index.js").PageCursor, Schema.String>>;
        q: Schema.optional<Schema.String>;
        sort: Schema.optional<Schema.refine<readonly import("./list-resource.js").SortKey<"createdAt" | "name" | "updatedAt">[], Schema.decodeTo<Schema.$Array<Schema.String>, Schema.Union<readonly [Schema.String, Schema.$Array<Schema.String>]>, never, never>>>;
        expand: Schema.optional<Schema.refine<readonly "show"[], Schema.decodeTo<Schema.$Array<Schema.String>, Schema.Union<readonly [Schema.String, Schema.$Array<Schema.String>]>, never, never>>>;
        fields: Schema.optional<Schema.refine<readonly ("createdAt" | "deletedAt" | "description" | "entryCount" | "id" | "name" | "ownerName" | "ruleCount" | "showId" | "tags" | "totalDurationMs" | "updatedAt")[], Schema.decodeTo<Schema.$Array<Schema.String>, Schema.Union<readonly [Schema.String, Schema.$Array<Schema.String>]>, never, never>>>;
    };
    success: Schema.Union<readonly [Schema.Struct<{
        readonly items: Schema.$Array<Schema.Struct<{
            readonly id: Schema.refine<import("../../types/src/index.js").Uuid<import("../../db/src/index.js").Playlist>, Schema.String>;
        } & import("./list-resource.js").OptionalFields<{
            readonly createdAt: Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>;
            readonly updatedAt: Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>;
            readonly deletedAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>>>;
            readonly name: Schema.NonEmptyString;
            readonly description: Schema.optionalKey<Schema.NullishOr<Schema.String>>;
            readonly showId: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Uuid<import("../../db/src/index.js").Show>, Schema.String>>>;
            readonly ownerName: Schema.optionalKey<Schema.NullishOr<Schema.String>>;
            readonly entryCount: Schema.Int;
            readonly ruleCount: Schema.Int;
            readonly totalDurationMs: Schema.Int;
            readonly tags: Schema.$Array<Schema.NonEmptyString>;
        }> & import("./list-resource.js").RelationFields<{
            readonly show: import("./list-resource.js").Relation<"showId", Schema.Struct<{
                readonly createdAt: Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>;
                readonly updatedAt: Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>;
                readonly deletedAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>>>;
                readonly id: Schema.refine<import("../../types/src/index.js").Uuid<import("../../db/src/index.js").Show>, Schema.String>;
                readonly stationId: Schema.refine<import("../../types/src/index.js").Uuid<import("../../db/src/index.js").Station>, Schema.String>;
                readonly hostId: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").MemberId, Schema.String>>>;
                readonly name: Schema.NonEmptyString;
                readonly description: Schema.optionalKey<Schema.NullishOr<Schema.String>>;
                readonly hostAlias: Schema.optionalKey<Schema.NullishOr<Schema.String>>;
                readonly backupPlaylistId: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Uuid<import("../../db/src/index.js").Playlist>, Schema.String>>>;
                readonly recording: Schema.optionalKey<Schema.NullishOr<Schema.Boolean>>;
                readonly intro: Schema.optionalKey<Schema.NullishOr<Schema.Union<readonly [Schema.Struct<{
                    readonly kind: Schema.Literal<"none">;
                }>, Schema.Struct<{
                    readonly kind: Schema.Literal<"track">;
                    readonly trackId: Schema.refine<import("../../types/src/index.js").Uuid<import("../../db/src/index.js").Track>, Schema.String>;
                }>, Schema.Struct<{
                    readonly kind: Schema.Literal<"tag">;
                    readonly tagId: Schema.refine<import("../../types/src/index.js").Uuid<import("../../db/src/index.js").Tag>, Schema.String>;
                }>]>>>;
                readonly overrunMs: Schema.optionalKey<Schema.NullishOr<Schema.Int>>;
                readonly hostName: Schema.optionalKey<Schema.NullishOr<Schema.String>>;
                readonly hostEmail: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Email, Schema.String>>>;
                readonly scheduledBlocks: Schema.Int;
                readonly tags: Schema.$Array<Schema.NonEmptyString>;
            }>>;
        }>>>;
        readonly nextCursor: Schema.NullOr<Schema.refine<import("../../types/src/index.js").PageCursor, Schema.String>>;
        readonly fields: Schema.$Array<Schema.Literals<readonly ("createdAt" | "deletedAt" | "description" | "entryCount" | "id" | "name" | "ownerName" | "ruleCount" | "showId" | "tags" | "totalDurationMs" | "updatedAt")[]>>;
    }>, Schema.Struct<{
        readonly items: Schema.$Array<Schema.Struct<{
            readonly createdAt: Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>;
            readonly updatedAt: Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>;
            readonly deletedAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>>>;
            readonly id: Schema.refine<import("../../types/src/index.js").Uuid<import("../../db/src/index.js").Playlist>, Schema.String>;
            readonly name: Schema.NonEmptyString;
            readonly description: Schema.optionalKey<Schema.NullishOr<Schema.String>>;
            readonly showId: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Uuid<import("../../db/src/index.js").Show>, Schema.String>>>;
            readonly ownerName: Schema.optionalKey<Schema.NullishOr<Schema.String>>;
            readonly entryCount: Schema.Int;
            readonly ruleCount: Schema.Int;
            readonly totalDurationMs: Schema.Int;
            readonly tags: Schema.$Array<Schema.NonEmptyString>;
            readonly show: Schema.optionalKey<Schema.NullOr<Schema.Struct<{
                readonly createdAt: Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>;
                readonly updatedAt: Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>;
                readonly deletedAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>>>;
                readonly id: Schema.refine<import("../../types/src/index.js").Uuid<import("../../db/src/index.js").Show>, Schema.String>;
                readonly stationId: Schema.refine<import("../../types/src/index.js").Uuid<import("../../db/src/index.js").Station>, Schema.String>;
                readonly hostId: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").MemberId, Schema.String>>>;
                readonly name: Schema.NonEmptyString;
                readonly description: Schema.optionalKey<Schema.NullishOr<Schema.String>>;
                readonly hostAlias: Schema.optionalKey<Schema.NullishOr<Schema.String>>;
                readonly backupPlaylistId: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Uuid<import("../../db/src/index.js").Playlist>, Schema.String>>>;
                readonly recording: Schema.optionalKey<Schema.NullishOr<Schema.Boolean>>;
                readonly intro: Schema.optionalKey<Schema.NullishOr<Schema.Union<readonly [Schema.Struct<{
                    readonly kind: Schema.Literal<"none">;
                }>, Schema.Struct<{
                    readonly kind: Schema.Literal<"track">;
                    readonly trackId: Schema.refine<import("../../types/src/index.js").Uuid<import("../../db/src/index.js").Track>, Schema.String>;
                }>, Schema.Struct<{
                    readonly kind: Schema.Literal<"tag">;
                    readonly tagId: Schema.refine<import("../../types/src/index.js").Uuid<import("../../db/src/index.js").Tag>, Schema.String>;
                }>]>>>;
                readonly overrunMs: Schema.optionalKey<Schema.NullishOr<Schema.Int>>;
                readonly hostName: Schema.optionalKey<Schema.NullishOr<Schema.String>>;
                readonly hostEmail: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Email, Schema.String>>>;
                readonly scheduledBlocks: Schema.Int;
                readonly tags: Schema.$Array<Schema.NonEmptyString>;
            }>>>;
        }>>;
        readonly nextCursor: Schema.NullOr<Schema.refine<import("../../types/src/index.js").PageCursor, Schema.String>>;
    }>]>;
};
export declare const entriesResource: {
    name: string;
    item: Schema.Struct<{
        readonly createdAt: Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>;
        readonly updatedAt: Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>;
        readonly deletedAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>>>;
        readonly id: Schema.refine<import("../../types/src/index.js").Uuid<import("../../db/src/index.js").PlaylistEntry>, Schema.String>;
        readonly playlistId: Schema.refine<import("../../types/src/index.js").Uuid<import("../../db/src/index.js").Playlist>, Schema.String>;
        readonly position: Schema.Int;
        readonly kind: Schema.Literals<readonly ["track", "tape", "rule"]>;
        readonly trackId: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Uuid<import("../../db/src/index.js").Track>, Schema.String>>>;
        readonly tapeId: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Uuid<import("../../db/src/index.js").Tape>, Schema.String>>>;
        readonly selects: Schema.optionalKey<Schema.NullishOr<Schema.Literals<readonly ["track", "tape"]>>>;
        readonly tagId: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Uuid<import("../../db/src/index.js").Tag>, Schema.String>>>;
        readonly count: Schema.optionalKey<Schema.NullishOr<Schema.Int>>;
        readonly selection: Schema.optionalKey<Schema.NullishOr<Schema.Literals<readonly ["random", "newest", "oldest"]>>>;
        readonly title: Schema.optionalKey<Schema.NullishOr<Schema.String>>;
        readonly artist: Schema.optionalKey<Schema.NullishOr<Schema.String>>;
        readonly tagName: Schema.optionalKey<Schema.NullishOr<Schema.String>>;
        readonly durationMs: Schema.optionalKey<Schema.NullishOr<Schema.Int>>;
    }>;
    key: "id";
    sortable: readonly ["position", "createdAt"];
    relations: {
        readonly track: import("./list-resource.js").Relation<"trackId", Schema.Struct<{
            readonly createdAt: Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>;
            readonly updatedAt: Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>;
            readonly deletedAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>>>;
            readonly id: Schema.refine<import("../../types/src/index.js").Uuid<import("../../db/src/index.js").Track>, Schema.String>;
            readonly title: Schema.NonEmptyString;
            readonly artist: Schema.optionalKey<Schema.NullishOr<Schema.String>>;
            readonly album: Schema.optionalKey<Schema.NullishOr<Schema.String>>;
            readonly isrc: Schema.optionalKey<Schema.NullishOr<Schema.decodeTo<Schema.refine<import("../../types/src/index.js").Isrc, Schema.String>, Schema.String, never, never>>>;
            readonly label: Schema.optionalKey<Schema.NullishOr<Schema.String>>;
            readonly composer: Schema.optionalKey<Schema.NullishOr<Schema.String>>;
            readonly iswc: Schema.optionalKey<Schema.NullishOr<Schema.decodeTo<Schema.refine<import("../../types/src/index.js").Iswc, Schema.String>, Schema.String, never, never>>>;
            readonly durationMs: Schema.Int;
            readonly objectKey: Schema.refine<import("../../types/src/index.js").ObjectKey, Schema.NonEmptyString>;
            readonly contentType: Schema.refine<import("../../types/src/index.js").MediaType, Schema.String>;
            readonly bytes: Schema.Int;
            readonly uploadedAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>>>;
            readonly manifestKey: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").ObjectKey, Schema.NonEmptyString>>>;
            readonly segmentedAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>>>;
            readonly segmentError: Schema.optionalKey<Schema.NullishOr<Schema.String>>;
            readonly playCount: Schema.Int;
            readonly lastPlayedAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>>>;
            readonly uploadedBy: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").MemberId, Schema.String>>>;
            readonly purgedAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>>>;
            readonly matchedTitle: Schema.optionalKey<Schema.NullishOr<Schema.NonEmptyString>>;
            readonly matchedArtist: Schema.optionalKey<Schema.NullishOr<Schema.String>>;
            readonly matchedAlbum: Schema.optionalKey<Schema.NullishOr<Schema.String>>;
            readonly artworkUrl: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Url, Schema.String>>>;
            readonly artworkSource: Schema.optionalKey<Schema.NullishOr<Schema.Literals<readonly ["spotify", "appleMusic", "tidal"]>>>;
            readonly spotifyId: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").ExternalId<"spotifyTrack">, Schema.NonEmptyString>>>;
            readonly appleMusicId: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").ExternalId<"appleMusicSong">, Schema.NonEmptyString>>>;
            readonly tidalId: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").ExternalId<"tidalTrack">, Schema.NonEmptyString>>>;
            readonly correlation: Schema.optionalKey<Schema.NullishOr<Schema.Literals<readonly ["pending", "matched", "no-match", "rejected"]>>>;
            readonly correlatedAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>>>;
            readonly correlationAskedAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>>>;
            readonly isrcSource: Schema.optionalKey<Schema.NullishOr<Schema.Literals<readonly ["match"]>>>;
            readonly labelSource: Schema.optionalKey<Schema.NullishOr<Schema.Literals<readonly ["match"]>>>;
            readonly composerSource: Schema.optionalKey<Schema.NullishOr<Schema.Literals<readonly ["match"]>>>;
            readonly iswcSource: Schema.optionalKey<Schema.NullishOr<Schema.Literals<readonly ["match"]>>>;
            readonly tags: Schema.$Array<Schema.NonEmptyString>;
        }>>;
        readonly tape: import("./list-resource.js").Relation<"tapeId", Schema.Union<readonly [Schema.Struct<{
            readonly createdAt: Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>;
            readonly updatedAt: Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>;
            readonly deletedAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>>>;
            readonly id: Schema.refine<import("../../types/src/index.js").Uuid<import("../../db/src/index.js").Tape>, Schema.String>;
            readonly stationId: Schema.refine<import("../../types/src/index.js").Uuid<import("../../db/src/index.js").Station>, Schema.String>;
            readonly slug: Schema.refine<import("../../types/src/index.js").Slug<import("../../db/src/index.js").Tape>, Schema.String>;
            readonly title: Schema.NonEmptyString;
            readonly description: Schema.optionalKey<Schema.NullishOr<Schema.String>>;
            readonly durationMs: Schema.Int;
            readonly recordedAt: Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>;
            readonly publishedAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>>>;
            readonly hasAudio: Schema.decodeTo<Schema.Boolean, Schema.Number, never, never>;
            readonly airingId: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Uuid<import("../../db/src/index.js").Airing>, Schema.String>>>;
            readonly playCount: Schema.Int;
            readonly lastPlayedAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>>>;
            readonly purgedAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>>>;
            readonly kind: Schema.Literal<"file">;
            readonly objectKey: Schema.refine<import("../../types/src/index.js").ObjectKey, Schema.NonEmptyString>;
            readonly contentType: Schema.refine<import("../../types/src/index.js").MediaType, Schema.String>;
            readonly bytes: Schema.Int;
            readonly manifestKey: Schema.Null;
            readonly tags: Schema.$Array<Schema.NonEmptyString>;
            readonly showId: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Uuid<import("../../db/src/index.js").Show>, Schema.String>>>;
        }>, Schema.Struct<{
            readonly createdAt: Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>;
            readonly updatedAt: Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>;
            readonly deletedAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>>>;
            readonly id: Schema.refine<import("../../types/src/index.js").Uuid<import("../../db/src/index.js").Tape>, Schema.String>;
            readonly stationId: Schema.refine<import("../../types/src/index.js").Uuid<import("../../db/src/index.js").Station>, Schema.String>;
            readonly slug: Schema.refine<import("../../types/src/index.js").Slug<import("../../db/src/index.js").Tape>, Schema.String>;
            readonly title: Schema.NonEmptyString;
            readonly description: Schema.optionalKey<Schema.NullishOr<Schema.String>>;
            readonly durationMs: Schema.Int;
            readonly recordedAt: Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>;
            readonly publishedAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>>>;
            readonly hasAudio: Schema.decodeTo<Schema.Boolean, Schema.Number, never, never>;
            readonly airingId: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Uuid<import("../../db/src/index.js").Airing>, Schema.String>>>;
            readonly playCount: Schema.Int;
            readonly lastPlayedAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>>>;
            readonly purgedAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>>>;
            readonly kind: Schema.Literal<"manifest">;
            readonly objectKey: Schema.Null;
            readonly contentType: Schema.Null;
            readonly bytes: Schema.Null;
            readonly manifestKey: Schema.refine<import("../../types/src/index.js").ObjectKey, Schema.NonEmptyString>;
            readonly tags: Schema.$Array<Schema.NonEmptyString>;
            readonly showId: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Uuid<import("../../db/src/index.js").Show>, Schema.String>>>;
        }>]>>;
        readonly tag: import("./list-resource.js").Relation<"tagId", Schema.Struct<{
            readonly createdAt: Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>;
            readonly updatedAt: Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>;
            readonly deletedAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>>>;
            readonly id: Schema.refine<import("../../types/src/index.js").Uuid<import("../../db/src/index.js").Tag>, Schema.String>;
            readonly name: Schema.NonEmptyString;
        }>>;
    };
    fields: readonly ("artist" | "count" | "createdAt" | "deletedAt" | "durationMs" | "id" | "kind" | "playlistId" | "position" | "selection" | "selects" | "tagId" | "tagName" | "tapeId" | "title" | "trackId" | "updatedAt")[];
    full: Schema.Struct<{
        readonly createdAt: Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>;
        readonly updatedAt: Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>;
        readonly deletedAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>>>;
        readonly id: Schema.refine<import("../../types/src/index.js").Uuid<import("../../db/src/index.js").PlaylistEntry>, Schema.String>;
        readonly playlistId: Schema.refine<import("../../types/src/index.js").Uuid<import("../../db/src/index.js").Playlist>, Schema.String>;
        readonly position: Schema.Int;
        readonly kind: Schema.Literals<readonly ["track", "tape", "rule"]>;
        readonly trackId: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Uuid<import("../../db/src/index.js").Track>, Schema.String>>>;
        readonly tapeId: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Uuid<import("../../db/src/index.js").Tape>, Schema.String>>>;
        readonly selects: Schema.optionalKey<Schema.NullishOr<Schema.Literals<readonly ["track", "tape"]>>>;
        readonly tagId: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Uuid<import("../../db/src/index.js").Tag>, Schema.String>>>;
        readonly count: Schema.optionalKey<Schema.NullishOr<Schema.Int>>;
        readonly selection: Schema.optionalKey<Schema.NullishOr<Schema.Literals<readonly ["random", "newest", "oldest"]>>>;
        readonly title: Schema.optionalKey<Schema.NullishOr<Schema.String>>;
        readonly artist: Schema.optionalKey<Schema.NullishOr<Schema.String>>;
        readonly tagName: Schema.optionalKey<Schema.NullishOr<Schema.String>>;
        readonly durationMs: Schema.optionalKey<Schema.NullishOr<Schema.Int>>;
        readonly track: Schema.optionalKey<Schema.NullOr<Schema.Struct<{
            readonly createdAt: Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>;
            readonly updatedAt: Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>;
            readonly deletedAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>>>;
            readonly id: Schema.refine<import("../../types/src/index.js").Uuid<import("../../db/src/index.js").Track>, Schema.String>;
            readonly title: Schema.NonEmptyString;
            readonly artist: Schema.optionalKey<Schema.NullishOr<Schema.String>>;
            readonly album: Schema.optionalKey<Schema.NullishOr<Schema.String>>;
            readonly isrc: Schema.optionalKey<Schema.NullishOr<Schema.decodeTo<Schema.refine<import("../../types/src/index.js").Isrc, Schema.String>, Schema.String, never, never>>>;
            readonly label: Schema.optionalKey<Schema.NullishOr<Schema.String>>;
            readonly composer: Schema.optionalKey<Schema.NullishOr<Schema.String>>;
            readonly iswc: Schema.optionalKey<Schema.NullishOr<Schema.decodeTo<Schema.refine<import("../../types/src/index.js").Iswc, Schema.String>, Schema.String, never, never>>>;
            readonly durationMs: Schema.Int;
            readonly objectKey: Schema.refine<import("../../types/src/index.js").ObjectKey, Schema.NonEmptyString>;
            readonly contentType: Schema.refine<import("../../types/src/index.js").MediaType, Schema.String>;
            readonly bytes: Schema.Int;
            readonly uploadedAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>>>;
            readonly manifestKey: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").ObjectKey, Schema.NonEmptyString>>>;
            readonly segmentedAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>>>;
            readonly segmentError: Schema.optionalKey<Schema.NullishOr<Schema.String>>;
            readonly playCount: Schema.Int;
            readonly lastPlayedAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>>>;
            readonly uploadedBy: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").MemberId, Schema.String>>>;
            readonly purgedAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>>>;
            readonly matchedTitle: Schema.optionalKey<Schema.NullishOr<Schema.NonEmptyString>>;
            readonly matchedArtist: Schema.optionalKey<Schema.NullishOr<Schema.String>>;
            readonly matchedAlbum: Schema.optionalKey<Schema.NullishOr<Schema.String>>;
            readonly artworkUrl: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Url, Schema.String>>>;
            readonly artworkSource: Schema.optionalKey<Schema.NullishOr<Schema.Literals<readonly ["spotify", "appleMusic", "tidal"]>>>;
            readonly spotifyId: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").ExternalId<"spotifyTrack">, Schema.NonEmptyString>>>;
            readonly appleMusicId: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").ExternalId<"appleMusicSong">, Schema.NonEmptyString>>>;
            readonly tidalId: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").ExternalId<"tidalTrack">, Schema.NonEmptyString>>>;
            readonly correlation: Schema.optionalKey<Schema.NullishOr<Schema.Literals<readonly ["pending", "matched", "no-match", "rejected"]>>>;
            readonly correlatedAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>>>;
            readonly correlationAskedAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>>>;
            readonly isrcSource: Schema.optionalKey<Schema.NullishOr<Schema.Literals<readonly ["match"]>>>;
            readonly labelSource: Schema.optionalKey<Schema.NullishOr<Schema.Literals<readonly ["match"]>>>;
            readonly composerSource: Schema.optionalKey<Schema.NullishOr<Schema.Literals<readonly ["match"]>>>;
            readonly iswcSource: Schema.optionalKey<Schema.NullishOr<Schema.Literals<readonly ["match"]>>>;
            readonly tags: Schema.$Array<Schema.NonEmptyString>;
        }>>>;
        readonly tape: Schema.optionalKey<Schema.NullOr<Schema.Union<readonly [Schema.Struct<{
            readonly createdAt: Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>;
            readonly updatedAt: Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>;
            readonly deletedAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>>>;
            readonly id: Schema.refine<import("../../types/src/index.js").Uuid<import("../../db/src/index.js").Tape>, Schema.String>;
            readonly stationId: Schema.refine<import("../../types/src/index.js").Uuid<import("../../db/src/index.js").Station>, Schema.String>;
            readonly slug: Schema.refine<import("../../types/src/index.js").Slug<import("../../db/src/index.js").Tape>, Schema.String>;
            readonly title: Schema.NonEmptyString;
            readonly description: Schema.optionalKey<Schema.NullishOr<Schema.String>>;
            readonly durationMs: Schema.Int;
            readonly recordedAt: Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>;
            readonly publishedAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>>>;
            readonly hasAudio: Schema.decodeTo<Schema.Boolean, Schema.Number, never, never>;
            readonly airingId: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Uuid<import("../../db/src/index.js").Airing>, Schema.String>>>;
            readonly playCount: Schema.Int;
            readonly lastPlayedAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>>>;
            readonly purgedAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>>>;
            readonly kind: Schema.Literal<"file">;
            readonly objectKey: Schema.refine<import("../../types/src/index.js").ObjectKey, Schema.NonEmptyString>;
            readonly contentType: Schema.refine<import("../../types/src/index.js").MediaType, Schema.String>;
            readonly bytes: Schema.Int;
            readonly manifestKey: Schema.Null;
            readonly tags: Schema.$Array<Schema.NonEmptyString>;
            readonly showId: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Uuid<import("../../db/src/index.js").Show>, Schema.String>>>;
        }>, Schema.Struct<{
            readonly createdAt: Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>;
            readonly updatedAt: Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>;
            readonly deletedAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>>>;
            readonly id: Schema.refine<import("../../types/src/index.js").Uuid<import("../../db/src/index.js").Tape>, Schema.String>;
            readonly stationId: Schema.refine<import("../../types/src/index.js").Uuid<import("../../db/src/index.js").Station>, Schema.String>;
            readonly slug: Schema.refine<import("../../types/src/index.js").Slug<import("../../db/src/index.js").Tape>, Schema.String>;
            readonly title: Schema.NonEmptyString;
            readonly description: Schema.optionalKey<Schema.NullishOr<Schema.String>>;
            readonly durationMs: Schema.Int;
            readonly recordedAt: Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>;
            readonly publishedAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>>>;
            readonly hasAudio: Schema.decodeTo<Schema.Boolean, Schema.Number, never, never>;
            readonly airingId: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Uuid<import("../../db/src/index.js").Airing>, Schema.String>>>;
            readonly playCount: Schema.Int;
            readonly lastPlayedAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>>>;
            readonly purgedAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>>>;
            readonly kind: Schema.Literal<"manifest">;
            readonly objectKey: Schema.Null;
            readonly contentType: Schema.Null;
            readonly bytes: Schema.Null;
            readonly manifestKey: Schema.refine<import("../../types/src/index.js").ObjectKey, Schema.NonEmptyString>;
            readonly tags: Schema.$Array<Schema.NonEmptyString>;
            readonly showId: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Uuid<import("../../db/src/index.js").Show>, Schema.String>>>;
        }>]>>>;
        readonly tag: Schema.optionalKey<Schema.NullOr<Schema.Struct<{
            readonly createdAt: Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>;
            readonly updatedAt: Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>;
            readonly deletedAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>>>;
            readonly id: Schema.refine<import("../../types/src/index.js").Uuid<import("../../db/src/index.js").Tag>, Schema.String>;
            readonly name: Schema.NonEmptyString;
        }>>>;
    }>;
    projected: Schema.Struct<{
        readonly id: Schema.refine<import("../../types/src/index.js").Uuid<import("../../db/src/index.js").PlaylistEntry>, Schema.String>;
    } & import("./list-resource.js").OptionalFields<{
        readonly createdAt: Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>;
        readonly updatedAt: Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>;
        readonly deletedAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>>>;
        readonly playlistId: Schema.refine<import("../../types/src/index.js").Uuid<import("../../db/src/index.js").Playlist>, Schema.String>;
        readonly position: Schema.Int;
        readonly kind: Schema.Literals<readonly ["track", "tape", "rule"]>;
        readonly trackId: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Uuid<import("../../db/src/index.js").Track>, Schema.String>>>;
        readonly tapeId: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Uuid<import("../../db/src/index.js").Tape>, Schema.String>>>;
        readonly selects: Schema.optionalKey<Schema.NullishOr<Schema.Literals<readonly ["track", "tape"]>>>;
        readonly tagId: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Uuid<import("../../db/src/index.js").Tag>, Schema.String>>>;
        readonly count: Schema.optionalKey<Schema.NullishOr<Schema.Int>>;
        readonly selection: Schema.optionalKey<Schema.NullishOr<Schema.Literals<readonly ["random", "newest", "oldest"]>>>;
        readonly title: Schema.optionalKey<Schema.NullishOr<Schema.String>>;
        readonly artist: Schema.optionalKey<Schema.NullishOr<Schema.String>>;
        readonly tagName: Schema.optionalKey<Schema.NullishOr<Schema.String>>;
        readonly durationMs: Schema.optionalKey<Schema.NullishOr<Schema.Int>>;
    }> & import("./list-resource.js").RelationFields<{
        readonly track: import("./list-resource.js").Relation<"trackId", Schema.Struct<{
            readonly createdAt: Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>;
            readonly updatedAt: Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>;
            readonly deletedAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>>>;
            readonly id: Schema.refine<import("../../types/src/index.js").Uuid<import("../../db/src/index.js").Track>, Schema.String>;
            readonly title: Schema.NonEmptyString;
            readonly artist: Schema.optionalKey<Schema.NullishOr<Schema.String>>;
            readonly album: Schema.optionalKey<Schema.NullishOr<Schema.String>>;
            readonly isrc: Schema.optionalKey<Schema.NullishOr<Schema.decodeTo<Schema.refine<import("../../types/src/index.js").Isrc, Schema.String>, Schema.String, never, never>>>;
            readonly label: Schema.optionalKey<Schema.NullishOr<Schema.String>>;
            readonly composer: Schema.optionalKey<Schema.NullishOr<Schema.String>>;
            readonly iswc: Schema.optionalKey<Schema.NullishOr<Schema.decodeTo<Schema.refine<import("../../types/src/index.js").Iswc, Schema.String>, Schema.String, never, never>>>;
            readonly durationMs: Schema.Int;
            readonly objectKey: Schema.refine<import("../../types/src/index.js").ObjectKey, Schema.NonEmptyString>;
            readonly contentType: Schema.refine<import("../../types/src/index.js").MediaType, Schema.String>;
            readonly bytes: Schema.Int;
            readonly uploadedAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>>>;
            readonly manifestKey: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").ObjectKey, Schema.NonEmptyString>>>;
            readonly segmentedAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>>>;
            readonly segmentError: Schema.optionalKey<Schema.NullishOr<Schema.String>>;
            readonly playCount: Schema.Int;
            readonly lastPlayedAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>>>;
            readonly uploadedBy: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").MemberId, Schema.String>>>;
            readonly purgedAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>>>;
            readonly matchedTitle: Schema.optionalKey<Schema.NullishOr<Schema.NonEmptyString>>;
            readonly matchedArtist: Schema.optionalKey<Schema.NullishOr<Schema.String>>;
            readonly matchedAlbum: Schema.optionalKey<Schema.NullishOr<Schema.String>>;
            readonly artworkUrl: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Url, Schema.String>>>;
            readonly artworkSource: Schema.optionalKey<Schema.NullishOr<Schema.Literals<readonly ["spotify", "appleMusic", "tidal"]>>>;
            readonly spotifyId: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").ExternalId<"spotifyTrack">, Schema.NonEmptyString>>>;
            readonly appleMusicId: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").ExternalId<"appleMusicSong">, Schema.NonEmptyString>>>;
            readonly tidalId: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").ExternalId<"tidalTrack">, Schema.NonEmptyString>>>;
            readonly correlation: Schema.optionalKey<Schema.NullishOr<Schema.Literals<readonly ["pending", "matched", "no-match", "rejected"]>>>;
            readonly correlatedAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>>>;
            readonly correlationAskedAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>>>;
            readonly isrcSource: Schema.optionalKey<Schema.NullishOr<Schema.Literals<readonly ["match"]>>>;
            readonly labelSource: Schema.optionalKey<Schema.NullishOr<Schema.Literals<readonly ["match"]>>>;
            readonly composerSource: Schema.optionalKey<Schema.NullishOr<Schema.Literals<readonly ["match"]>>>;
            readonly iswcSource: Schema.optionalKey<Schema.NullishOr<Schema.Literals<readonly ["match"]>>>;
            readonly tags: Schema.$Array<Schema.NonEmptyString>;
        }>>;
        readonly tape: import("./list-resource.js").Relation<"tapeId", Schema.Union<readonly [Schema.Struct<{
            readonly createdAt: Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>;
            readonly updatedAt: Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>;
            readonly deletedAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>>>;
            readonly id: Schema.refine<import("../../types/src/index.js").Uuid<import("../../db/src/index.js").Tape>, Schema.String>;
            readonly stationId: Schema.refine<import("../../types/src/index.js").Uuid<import("../../db/src/index.js").Station>, Schema.String>;
            readonly slug: Schema.refine<import("../../types/src/index.js").Slug<import("../../db/src/index.js").Tape>, Schema.String>;
            readonly title: Schema.NonEmptyString;
            readonly description: Schema.optionalKey<Schema.NullishOr<Schema.String>>;
            readonly durationMs: Schema.Int;
            readonly recordedAt: Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>;
            readonly publishedAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>>>;
            readonly hasAudio: Schema.decodeTo<Schema.Boolean, Schema.Number, never, never>;
            readonly airingId: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Uuid<import("../../db/src/index.js").Airing>, Schema.String>>>;
            readonly playCount: Schema.Int;
            readonly lastPlayedAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>>>;
            readonly purgedAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>>>;
            readonly kind: Schema.Literal<"file">;
            readonly objectKey: Schema.refine<import("../../types/src/index.js").ObjectKey, Schema.NonEmptyString>;
            readonly contentType: Schema.refine<import("../../types/src/index.js").MediaType, Schema.String>;
            readonly bytes: Schema.Int;
            readonly manifestKey: Schema.Null;
            readonly tags: Schema.$Array<Schema.NonEmptyString>;
            readonly showId: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Uuid<import("../../db/src/index.js").Show>, Schema.String>>>;
        }>, Schema.Struct<{
            readonly createdAt: Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>;
            readonly updatedAt: Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>;
            readonly deletedAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>>>;
            readonly id: Schema.refine<import("../../types/src/index.js").Uuid<import("../../db/src/index.js").Tape>, Schema.String>;
            readonly stationId: Schema.refine<import("../../types/src/index.js").Uuid<import("../../db/src/index.js").Station>, Schema.String>;
            readonly slug: Schema.refine<import("../../types/src/index.js").Slug<import("../../db/src/index.js").Tape>, Schema.String>;
            readonly title: Schema.NonEmptyString;
            readonly description: Schema.optionalKey<Schema.NullishOr<Schema.String>>;
            readonly durationMs: Schema.Int;
            readonly recordedAt: Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>;
            readonly publishedAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>>>;
            readonly hasAudio: Schema.decodeTo<Schema.Boolean, Schema.Number, never, never>;
            readonly airingId: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Uuid<import("../../db/src/index.js").Airing>, Schema.String>>>;
            readonly playCount: Schema.Int;
            readonly lastPlayedAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>>>;
            readonly purgedAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>>>;
            readonly kind: Schema.Literal<"manifest">;
            readonly objectKey: Schema.Null;
            readonly contentType: Schema.Null;
            readonly bytes: Schema.Null;
            readonly manifestKey: Schema.refine<import("../../types/src/index.js").ObjectKey, Schema.NonEmptyString>;
            readonly tags: Schema.$Array<Schema.NonEmptyString>;
            readonly showId: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Uuid<import("../../db/src/index.js").Show>, Schema.String>>>;
        }>]>>;
        readonly tag: import("./list-resource.js").Relation<"tagId", Schema.Struct<{
            readonly createdAt: Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>;
            readonly updatedAt: Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>;
            readonly deletedAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>>>;
            readonly id: Schema.refine<import("../../types/src/index.js").Uuid<import("../../db/src/index.js").Tag>, Schema.String>;
            readonly name: Schema.NonEmptyString;
        }>>;
    }>>;
    listQuery: {
        sort: Schema.optional<Schema.refine<readonly import("./list-resource.js").SortKey<"createdAt" | "position">[], Schema.decodeTo<Schema.$Array<Schema.String>, Schema.Union<readonly [Schema.String, Schema.$Array<Schema.String>]>, never, never>>>;
        expand: Schema.optional<Schema.refine<readonly ("tag" | "tape" | "track")[], Schema.decodeTo<Schema.$Array<Schema.String>, Schema.Union<readonly [Schema.String, Schema.$Array<Schema.String>]>, never, never>>>;
        fields: Schema.optional<Schema.refine<readonly ("artist" | "count" | "createdAt" | "deletedAt" | "durationMs" | "id" | "kind" | "playlistId" | "position" | "selection" | "selects" | "tagId" | "tagName" | "tapeId" | "title" | "trackId" | "updatedAt")[], Schema.decodeTo<Schema.$Array<Schema.String>, Schema.Union<readonly [Schema.String, Schema.$Array<Schema.String>]>, never, never>>>;
    };
    extras: {
        sortable: readonly ["position", "createdAt"];
        expandable: ("tag" | "tape" | "track")[];
        selectable: readonly ("artist" | "count" | "createdAt" | "deletedAt" | "durationMs" | "id" | "kind" | "playlistId" | "position" | "selection" | "selects" | "tagId" | "tagName" | "tapeId" | "title" | "trackId" | "updatedAt")[];
    };
    query: {
        limit: Schema.optional<Schema.decodeTo<Schema.Number, Schema.String, never, never>>;
        cursor: Schema.optional<Schema.refine<import("../../types/src/index.js").PageCursor, Schema.String>>;
        q: Schema.optional<Schema.String>;
        sort: Schema.optional<Schema.refine<readonly import("./list-resource.js").SortKey<"createdAt" | "position">[], Schema.decodeTo<Schema.$Array<Schema.String>, Schema.Union<readonly [Schema.String, Schema.$Array<Schema.String>]>, never, never>>>;
        expand: Schema.optional<Schema.refine<readonly ("tag" | "tape" | "track")[], Schema.decodeTo<Schema.$Array<Schema.String>, Schema.Union<readonly [Schema.String, Schema.$Array<Schema.String>]>, never, never>>>;
        fields: Schema.optional<Schema.refine<readonly ("artist" | "count" | "createdAt" | "deletedAt" | "durationMs" | "id" | "kind" | "playlistId" | "position" | "selection" | "selects" | "tagId" | "tagName" | "tapeId" | "title" | "trackId" | "updatedAt")[], Schema.decodeTo<Schema.$Array<Schema.String>, Schema.Union<readonly [Schema.String, Schema.$Array<Schema.String>]>, never, never>>>;
    };
    success: Schema.Union<readonly [Schema.Struct<{
        readonly items: Schema.$Array<Schema.Struct<{
            readonly id: Schema.refine<import("../../types/src/index.js").Uuid<import("../../db/src/index.js").PlaylistEntry>, Schema.String>;
        } & import("./list-resource.js").OptionalFields<{
            readonly createdAt: Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>;
            readonly updatedAt: Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>;
            readonly deletedAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>>>;
            readonly playlistId: Schema.refine<import("../../types/src/index.js").Uuid<import("../../db/src/index.js").Playlist>, Schema.String>;
            readonly position: Schema.Int;
            readonly kind: Schema.Literals<readonly ["track", "tape", "rule"]>;
            readonly trackId: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Uuid<import("../../db/src/index.js").Track>, Schema.String>>>;
            readonly tapeId: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Uuid<import("../../db/src/index.js").Tape>, Schema.String>>>;
            readonly selects: Schema.optionalKey<Schema.NullishOr<Schema.Literals<readonly ["track", "tape"]>>>;
            readonly tagId: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Uuid<import("../../db/src/index.js").Tag>, Schema.String>>>;
            readonly count: Schema.optionalKey<Schema.NullishOr<Schema.Int>>;
            readonly selection: Schema.optionalKey<Schema.NullishOr<Schema.Literals<readonly ["random", "newest", "oldest"]>>>;
            readonly title: Schema.optionalKey<Schema.NullishOr<Schema.String>>;
            readonly artist: Schema.optionalKey<Schema.NullishOr<Schema.String>>;
            readonly tagName: Schema.optionalKey<Schema.NullishOr<Schema.String>>;
            readonly durationMs: Schema.optionalKey<Schema.NullishOr<Schema.Int>>;
        }> & import("./list-resource.js").RelationFields<{
            readonly track: import("./list-resource.js").Relation<"trackId", Schema.Struct<{
                readonly createdAt: Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>;
                readonly updatedAt: Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>;
                readonly deletedAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>>>;
                readonly id: Schema.refine<import("../../types/src/index.js").Uuid<import("../../db/src/index.js").Track>, Schema.String>;
                readonly title: Schema.NonEmptyString;
                readonly artist: Schema.optionalKey<Schema.NullishOr<Schema.String>>;
                readonly album: Schema.optionalKey<Schema.NullishOr<Schema.String>>;
                readonly isrc: Schema.optionalKey<Schema.NullishOr<Schema.decodeTo<Schema.refine<import("../../types/src/index.js").Isrc, Schema.String>, Schema.String, never, never>>>;
                readonly label: Schema.optionalKey<Schema.NullishOr<Schema.String>>;
                readonly composer: Schema.optionalKey<Schema.NullishOr<Schema.String>>;
                readonly iswc: Schema.optionalKey<Schema.NullishOr<Schema.decodeTo<Schema.refine<import("../../types/src/index.js").Iswc, Schema.String>, Schema.String, never, never>>>;
                readonly durationMs: Schema.Int;
                readonly objectKey: Schema.refine<import("../../types/src/index.js").ObjectKey, Schema.NonEmptyString>;
                readonly contentType: Schema.refine<import("../../types/src/index.js").MediaType, Schema.String>;
                readonly bytes: Schema.Int;
                readonly uploadedAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>>>;
                readonly manifestKey: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").ObjectKey, Schema.NonEmptyString>>>;
                readonly segmentedAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>>>;
                readonly segmentError: Schema.optionalKey<Schema.NullishOr<Schema.String>>;
                readonly playCount: Schema.Int;
                readonly lastPlayedAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>>>;
                readonly uploadedBy: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").MemberId, Schema.String>>>;
                readonly purgedAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>>>;
                readonly matchedTitle: Schema.optionalKey<Schema.NullishOr<Schema.NonEmptyString>>;
                readonly matchedArtist: Schema.optionalKey<Schema.NullishOr<Schema.String>>;
                readonly matchedAlbum: Schema.optionalKey<Schema.NullishOr<Schema.String>>;
                readonly artworkUrl: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Url, Schema.String>>>;
                readonly artworkSource: Schema.optionalKey<Schema.NullishOr<Schema.Literals<readonly ["spotify", "appleMusic", "tidal"]>>>;
                readonly spotifyId: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").ExternalId<"spotifyTrack">, Schema.NonEmptyString>>>;
                readonly appleMusicId: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").ExternalId<"appleMusicSong">, Schema.NonEmptyString>>>;
                readonly tidalId: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").ExternalId<"tidalTrack">, Schema.NonEmptyString>>>;
                readonly correlation: Schema.optionalKey<Schema.NullishOr<Schema.Literals<readonly ["pending", "matched", "no-match", "rejected"]>>>;
                readonly correlatedAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>>>;
                readonly correlationAskedAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>>>;
                readonly isrcSource: Schema.optionalKey<Schema.NullishOr<Schema.Literals<readonly ["match"]>>>;
                readonly labelSource: Schema.optionalKey<Schema.NullishOr<Schema.Literals<readonly ["match"]>>>;
                readonly composerSource: Schema.optionalKey<Schema.NullishOr<Schema.Literals<readonly ["match"]>>>;
                readonly iswcSource: Schema.optionalKey<Schema.NullishOr<Schema.Literals<readonly ["match"]>>>;
                readonly tags: Schema.$Array<Schema.NonEmptyString>;
            }>>;
            readonly tape: import("./list-resource.js").Relation<"tapeId", Schema.Union<readonly [Schema.Struct<{
                readonly createdAt: Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>;
                readonly updatedAt: Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>;
                readonly deletedAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>>>;
                readonly id: Schema.refine<import("../../types/src/index.js").Uuid<import("../../db/src/index.js").Tape>, Schema.String>;
                readonly stationId: Schema.refine<import("../../types/src/index.js").Uuid<import("../../db/src/index.js").Station>, Schema.String>;
                readonly slug: Schema.refine<import("../../types/src/index.js").Slug<import("../../db/src/index.js").Tape>, Schema.String>;
                readonly title: Schema.NonEmptyString;
                readonly description: Schema.optionalKey<Schema.NullishOr<Schema.String>>;
                readonly durationMs: Schema.Int;
                readonly recordedAt: Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>;
                readonly publishedAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>>>;
                readonly hasAudio: Schema.decodeTo<Schema.Boolean, Schema.Number, never, never>;
                readonly airingId: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Uuid<import("../../db/src/index.js").Airing>, Schema.String>>>;
                readonly playCount: Schema.Int;
                readonly lastPlayedAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>>>;
                readonly purgedAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>>>;
                readonly kind: Schema.Literal<"file">;
                readonly objectKey: Schema.refine<import("../../types/src/index.js").ObjectKey, Schema.NonEmptyString>;
                readonly contentType: Schema.refine<import("../../types/src/index.js").MediaType, Schema.String>;
                readonly bytes: Schema.Int;
                readonly manifestKey: Schema.Null;
                readonly tags: Schema.$Array<Schema.NonEmptyString>;
                readonly showId: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Uuid<import("../../db/src/index.js").Show>, Schema.String>>>;
            }>, Schema.Struct<{
                readonly createdAt: Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>;
                readonly updatedAt: Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>;
                readonly deletedAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>>>;
                readonly id: Schema.refine<import("../../types/src/index.js").Uuid<import("../../db/src/index.js").Tape>, Schema.String>;
                readonly stationId: Schema.refine<import("../../types/src/index.js").Uuid<import("../../db/src/index.js").Station>, Schema.String>;
                readonly slug: Schema.refine<import("../../types/src/index.js").Slug<import("../../db/src/index.js").Tape>, Schema.String>;
                readonly title: Schema.NonEmptyString;
                readonly description: Schema.optionalKey<Schema.NullishOr<Schema.String>>;
                readonly durationMs: Schema.Int;
                readonly recordedAt: Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>;
                readonly publishedAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>>>;
                readonly hasAudio: Schema.decodeTo<Schema.Boolean, Schema.Number, never, never>;
                readonly airingId: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Uuid<import("../../db/src/index.js").Airing>, Schema.String>>>;
                readonly playCount: Schema.Int;
                readonly lastPlayedAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>>>;
                readonly purgedAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>>>;
                readonly kind: Schema.Literal<"manifest">;
                readonly objectKey: Schema.Null;
                readonly contentType: Schema.Null;
                readonly bytes: Schema.Null;
                readonly manifestKey: Schema.refine<import("../../types/src/index.js").ObjectKey, Schema.NonEmptyString>;
                readonly tags: Schema.$Array<Schema.NonEmptyString>;
                readonly showId: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Uuid<import("../../db/src/index.js").Show>, Schema.String>>>;
            }>]>>;
            readonly tag: import("./list-resource.js").Relation<"tagId", Schema.Struct<{
                readonly createdAt: Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>;
                readonly updatedAt: Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>;
                readonly deletedAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>>>;
                readonly id: Schema.refine<import("../../types/src/index.js").Uuid<import("../../db/src/index.js").Tag>, Schema.String>;
                readonly name: Schema.NonEmptyString;
            }>>;
        }>>>;
        readonly nextCursor: Schema.NullOr<Schema.refine<import("../../types/src/index.js").PageCursor, Schema.String>>;
        readonly fields: Schema.$Array<Schema.Literals<readonly ("artist" | "count" | "createdAt" | "deletedAt" | "durationMs" | "id" | "kind" | "playlistId" | "position" | "selection" | "selects" | "tagId" | "tagName" | "tapeId" | "title" | "trackId" | "updatedAt")[]>>;
    }>, Schema.Struct<{
        readonly items: Schema.$Array<Schema.Struct<{
            readonly createdAt: Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>;
            readonly updatedAt: Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>;
            readonly deletedAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>>>;
            readonly id: Schema.refine<import("../../types/src/index.js").Uuid<import("../../db/src/index.js").PlaylistEntry>, Schema.String>;
            readonly playlistId: Schema.refine<import("../../types/src/index.js").Uuid<import("../../db/src/index.js").Playlist>, Schema.String>;
            readonly position: Schema.Int;
            readonly kind: Schema.Literals<readonly ["track", "tape", "rule"]>;
            readonly trackId: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Uuid<import("../../db/src/index.js").Track>, Schema.String>>>;
            readonly tapeId: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Uuid<import("../../db/src/index.js").Tape>, Schema.String>>>;
            readonly selects: Schema.optionalKey<Schema.NullishOr<Schema.Literals<readonly ["track", "tape"]>>>;
            readonly tagId: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Uuid<import("../../db/src/index.js").Tag>, Schema.String>>>;
            readonly count: Schema.optionalKey<Schema.NullishOr<Schema.Int>>;
            readonly selection: Schema.optionalKey<Schema.NullishOr<Schema.Literals<readonly ["random", "newest", "oldest"]>>>;
            readonly title: Schema.optionalKey<Schema.NullishOr<Schema.String>>;
            readonly artist: Schema.optionalKey<Schema.NullishOr<Schema.String>>;
            readonly tagName: Schema.optionalKey<Schema.NullishOr<Schema.String>>;
            readonly durationMs: Schema.optionalKey<Schema.NullishOr<Schema.Int>>;
            readonly track: Schema.optionalKey<Schema.NullOr<Schema.Struct<{
                readonly createdAt: Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>;
                readonly updatedAt: Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>;
                readonly deletedAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>>>;
                readonly id: Schema.refine<import("../../types/src/index.js").Uuid<import("../../db/src/index.js").Track>, Schema.String>;
                readonly title: Schema.NonEmptyString;
                readonly artist: Schema.optionalKey<Schema.NullishOr<Schema.String>>;
                readonly album: Schema.optionalKey<Schema.NullishOr<Schema.String>>;
                readonly isrc: Schema.optionalKey<Schema.NullishOr<Schema.decodeTo<Schema.refine<import("../../types/src/index.js").Isrc, Schema.String>, Schema.String, never, never>>>;
                readonly label: Schema.optionalKey<Schema.NullishOr<Schema.String>>;
                readonly composer: Schema.optionalKey<Schema.NullishOr<Schema.String>>;
                readonly iswc: Schema.optionalKey<Schema.NullishOr<Schema.decodeTo<Schema.refine<import("../../types/src/index.js").Iswc, Schema.String>, Schema.String, never, never>>>;
                readonly durationMs: Schema.Int;
                readonly objectKey: Schema.refine<import("../../types/src/index.js").ObjectKey, Schema.NonEmptyString>;
                readonly contentType: Schema.refine<import("../../types/src/index.js").MediaType, Schema.String>;
                readonly bytes: Schema.Int;
                readonly uploadedAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>>>;
                readonly manifestKey: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").ObjectKey, Schema.NonEmptyString>>>;
                readonly segmentedAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>>>;
                readonly segmentError: Schema.optionalKey<Schema.NullishOr<Schema.String>>;
                readonly playCount: Schema.Int;
                readonly lastPlayedAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>>>;
                readonly uploadedBy: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").MemberId, Schema.String>>>;
                readonly purgedAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>>>;
                readonly matchedTitle: Schema.optionalKey<Schema.NullishOr<Schema.NonEmptyString>>;
                readonly matchedArtist: Schema.optionalKey<Schema.NullishOr<Schema.String>>;
                readonly matchedAlbum: Schema.optionalKey<Schema.NullishOr<Schema.String>>;
                readonly artworkUrl: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Url, Schema.String>>>;
                readonly artworkSource: Schema.optionalKey<Schema.NullishOr<Schema.Literals<readonly ["spotify", "appleMusic", "tidal"]>>>;
                readonly spotifyId: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").ExternalId<"spotifyTrack">, Schema.NonEmptyString>>>;
                readonly appleMusicId: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").ExternalId<"appleMusicSong">, Schema.NonEmptyString>>>;
                readonly tidalId: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").ExternalId<"tidalTrack">, Schema.NonEmptyString>>>;
                readonly correlation: Schema.optionalKey<Schema.NullishOr<Schema.Literals<readonly ["pending", "matched", "no-match", "rejected"]>>>;
                readonly correlatedAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>>>;
                readonly correlationAskedAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>>>;
                readonly isrcSource: Schema.optionalKey<Schema.NullishOr<Schema.Literals<readonly ["match"]>>>;
                readonly labelSource: Schema.optionalKey<Schema.NullishOr<Schema.Literals<readonly ["match"]>>>;
                readonly composerSource: Schema.optionalKey<Schema.NullishOr<Schema.Literals<readonly ["match"]>>>;
                readonly iswcSource: Schema.optionalKey<Schema.NullishOr<Schema.Literals<readonly ["match"]>>>;
                readonly tags: Schema.$Array<Schema.NonEmptyString>;
            }>>>;
            readonly tape: Schema.optionalKey<Schema.NullOr<Schema.Union<readonly [Schema.Struct<{
                readonly createdAt: Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>;
                readonly updatedAt: Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>;
                readonly deletedAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>>>;
                readonly id: Schema.refine<import("../../types/src/index.js").Uuid<import("../../db/src/index.js").Tape>, Schema.String>;
                readonly stationId: Schema.refine<import("../../types/src/index.js").Uuid<import("../../db/src/index.js").Station>, Schema.String>;
                readonly slug: Schema.refine<import("../../types/src/index.js").Slug<import("../../db/src/index.js").Tape>, Schema.String>;
                readonly title: Schema.NonEmptyString;
                readonly description: Schema.optionalKey<Schema.NullishOr<Schema.String>>;
                readonly durationMs: Schema.Int;
                readonly recordedAt: Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>;
                readonly publishedAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>>>;
                readonly hasAudio: Schema.decodeTo<Schema.Boolean, Schema.Number, never, never>;
                readonly airingId: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Uuid<import("../../db/src/index.js").Airing>, Schema.String>>>;
                readonly playCount: Schema.Int;
                readonly lastPlayedAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>>>;
                readonly purgedAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>>>;
                readonly kind: Schema.Literal<"file">;
                readonly objectKey: Schema.refine<import("../../types/src/index.js").ObjectKey, Schema.NonEmptyString>;
                readonly contentType: Schema.refine<import("../../types/src/index.js").MediaType, Schema.String>;
                readonly bytes: Schema.Int;
                readonly manifestKey: Schema.Null;
                readonly tags: Schema.$Array<Schema.NonEmptyString>;
                readonly showId: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Uuid<import("../../db/src/index.js").Show>, Schema.String>>>;
            }>, Schema.Struct<{
                readonly createdAt: Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>;
                readonly updatedAt: Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>;
                readonly deletedAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>>>;
                readonly id: Schema.refine<import("../../types/src/index.js").Uuid<import("../../db/src/index.js").Tape>, Schema.String>;
                readonly stationId: Schema.refine<import("../../types/src/index.js").Uuid<import("../../db/src/index.js").Station>, Schema.String>;
                readonly slug: Schema.refine<import("../../types/src/index.js").Slug<import("../../db/src/index.js").Tape>, Schema.String>;
                readonly title: Schema.NonEmptyString;
                readonly description: Schema.optionalKey<Schema.NullishOr<Schema.String>>;
                readonly durationMs: Schema.Int;
                readonly recordedAt: Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>;
                readonly publishedAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>>>;
                readonly hasAudio: Schema.decodeTo<Schema.Boolean, Schema.Number, never, never>;
                readonly airingId: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Uuid<import("../../db/src/index.js").Airing>, Schema.String>>>;
                readonly playCount: Schema.Int;
                readonly lastPlayedAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>>>;
                readonly purgedAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>>>;
                readonly kind: Schema.Literal<"manifest">;
                readonly objectKey: Schema.Null;
                readonly contentType: Schema.Null;
                readonly bytes: Schema.Null;
                readonly manifestKey: Schema.refine<import("../../types/src/index.js").ObjectKey, Schema.NonEmptyString>;
                readonly tags: Schema.$Array<Schema.NonEmptyString>;
                readonly showId: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Uuid<import("../../db/src/index.js").Show>, Schema.String>>>;
            }>]>>>;
            readonly tag: Schema.optionalKey<Schema.NullOr<Schema.Struct<{
                readonly createdAt: Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>;
                readonly updatedAt: Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>;
                readonly deletedAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>>>;
                readonly id: Schema.refine<import("../../types/src/index.js").Uuid<import("../../db/src/index.js").Tag>, Schema.String>;
                readonly name: Schema.NonEmptyString;
            }>>>;
        }>>;
        readonly nextCursor: Schema.NullOr<Schema.refine<import("../../types/src/index.js").PageCursor, Schema.String>>;
    }>]>;
};
export declare const historyResource: {
    name: string;
    item: Schema.Struct<{
        readonly id: Schema.refine<import("../../types/src/index.js").Uuid<import("../../db/src/index.js").PlaylistEntryPlay>, Schema.String>;
        readonly createdAt: Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>;
        readonly playlistId: Schema.refine<import("../../types/src/index.js").Uuid<import("../../db/src/index.js").Playlist>, Schema.String>;
        readonly playlistEntryId: Schema.refine<import("../../types/src/index.js").Uuid<import("../../db/src/index.js").PlaylistEntry>, Schema.String>;
        readonly resolvedDay: Schema.refine<import("../../db/src/index.js").CalendarDate, Schema.String>;
        readonly trackId: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Uuid<import("../../db/src/index.js").Track>, Schema.String>>>;
        readonly tapeId: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Uuid<import("../../db/src/index.js").Tape>, Schema.String>>>;
        readonly playedAt: Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>;
        readonly title: Schema.optionalKey<Schema.NullishOr<Schema.String>>;
    }>;
    key: "id";
    sortable: readonly ["playedAt", "resolvedDay", "createdAt"];
    relations: {
        readonly track: import("./list-resource.js").Relation<"trackId", Schema.Struct<{
            readonly createdAt: Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>;
            readonly updatedAt: Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>;
            readonly deletedAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>>>;
            readonly id: Schema.refine<import("../../types/src/index.js").Uuid<import("../../db/src/index.js").Track>, Schema.String>;
            readonly title: Schema.NonEmptyString;
            readonly artist: Schema.optionalKey<Schema.NullishOr<Schema.String>>;
            readonly album: Schema.optionalKey<Schema.NullishOr<Schema.String>>;
            readonly isrc: Schema.optionalKey<Schema.NullishOr<Schema.decodeTo<Schema.refine<import("../../types/src/index.js").Isrc, Schema.String>, Schema.String, never, never>>>;
            readonly label: Schema.optionalKey<Schema.NullishOr<Schema.String>>;
            readonly composer: Schema.optionalKey<Schema.NullishOr<Schema.String>>;
            readonly iswc: Schema.optionalKey<Schema.NullishOr<Schema.decodeTo<Schema.refine<import("../../types/src/index.js").Iswc, Schema.String>, Schema.String, never, never>>>;
            readonly durationMs: Schema.Int;
            readonly objectKey: Schema.refine<import("../../types/src/index.js").ObjectKey, Schema.NonEmptyString>;
            readonly contentType: Schema.refine<import("../../types/src/index.js").MediaType, Schema.String>;
            readonly bytes: Schema.Int;
            readonly uploadedAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>>>;
            readonly manifestKey: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").ObjectKey, Schema.NonEmptyString>>>;
            readonly segmentedAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>>>;
            readonly segmentError: Schema.optionalKey<Schema.NullishOr<Schema.String>>;
            readonly playCount: Schema.Int;
            readonly lastPlayedAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>>>;
            readonly uploadedBy: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").MemberId, Schema.String>>>;
            readonly purgedAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>>>;
            readonly matchedTitle: Schema.optionalKey<Schema.NullishOr<Schema.NonEmptyString>>;
            readonly matchedArtist: Schema.optionalKey<Schema.NullishOr<Schema.String>>;
            readonly matchedAlbum: Schema.optionalKey<Schema.NullishOr<Schema.String>>;
            readonly artworkUrl: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Url, Schema.String>>>;
            readonly artworkSource: Schema.optionalKey<Schema.NullishOr<Schema.Literals<readonly ["spotify", "appleMusic", "tidal"]>>>;
            readonly spotifyId: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").ExternalId<"spotifyTrack">, Schema.NonEmptyString>>>;
            readonly appleMusicId: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").ExternalId<"appleMusicSong">, Schema.NonEmptyString>>>;
            readonly tidalId: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").ExternalId<"tidalTrack">, Schema.NonEmptyString>>>;
            readonly correlation: Schema.optionalKey<Schema.NullishOr<Schema.Literals<readonly ["pending", "matched", "no-match", "rejected"]>>>;
            readonly correlatedAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>>>;
            readonly correlationAskedAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>>>;
            readonly isrcSource: Schema.optionalKey<Schema.NullishOr<Schema.Literals<readonly ["match"]>>>;
            readonly labelSource: Schema.optionalKey<Schema.NullishOr<Schema.Literals<readonly ["match"]>>>;
            readonly composerSource: Schema.optionalKey<Schema.NullishOr<Schema.Literals<readonly ["match"]>>>;
            readonly iswcSource: Schema.optionalKey<Schema.NullishOr<Schema.Literals<readonly ["match"]>>>;
            readonly tags: Schema.$Array<Schema.NonEmptyString>;
        }>>;
        readonly tape: import("./list-resource.js").Relation<"tapeId", Schema.Union<readonly [Schema.Struct<{
            readonly createdAt: Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>;
            readonly updatedAt: Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>;
            readonly deletedAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>>>;
            readonly id: Schema.refine<import("../../types/src/index.js").Uuid<import("../../db/src/index.js").Tape>, Schema.String>;
            readonly stationId: Schema.refine<import("../../types/src/index.js").Uuid<import("../../db/src/index.js").Station>, Schema.String>;
            readonly slug: Schema.refine<import("../../types/src/index.js").Slug<import("../../db/src/index.js").Tape>, Schema.String>;
            readonly title: Schema.NonEmptyString;
            readonly description: Schema.optionalKey<Schema.NullishOr<Schema.String>>;
            readonly durationMs: Schema.Int;
            readonly recordedAt: Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>;
            readonly publishedAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>>>;
            readonly hasAudio: Schema.decodeTo<Schema.Boolean, Schema.Number, never, never>;
            readonly airingId: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Uuid<import("../../db/src/index.js").Airing>, Schema.String>>>;
            readonly playCount: Schema.Int;
            readonly lastPlayedAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>>>;
            readonly purgedAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>>>;
            readonly kind: Schema.Literal<"file">;
            readonly objectKey: Schema.refine<import("../../types/src/index.js").ObjectKey, Schema.NonEmptyString>;
            readonly contentType: Schema.refine<import("../../types/src/index.js").MediaType, Schema.String>;
            readonly bytes: Schema.Int;
            readonly manifestKey: Schema.Null;
            readonly tags: Schema.$Array<Schema.NonEmptyString>;
            readonly showId: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Uuid<import("../../db/src/index.js").Show>, Schema.String>>>;
        }>, Schema.Struct<{
            readonly createdAt: Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>;
            readonly updatedAt: Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>;
            readonly deletedAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>>>;
            readonly id: Schema.refine<import("../../types/src/index.js").Uuid<import("../../db/src/index.js").Tape>, Schema.String>;
            readonly stationId: Schema.refine<import("../../types/src/index.js").Uuid<import("../../db/src/index.js").Station>, Schema.String>;
            readonly slug: Schema.refine<import("../../types/src/index.js").Slug<import("../../db/src/index.js").Tape>, Schema.String>;
            readonly title: Schema.NonEmptyString;
            readonly description: Schema.optionalKey<Schema.NullishOr<Schema.String>>;
            readonly durationMs: Schema.Int;
            readonly recordedAt: Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>;
            readonly publishedAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>>>;
            readonly hasAudio: Schema.decodeTo<Schema.Boolean, Schema.Number, never, never>;
            readonly airingId: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Uuid<import("../../db/src/index.js").Airing>, Schema.String>>>;
            readonly playCount: Schema.Int;
            readonly lastPlayedAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>>>;
            readonly purgedAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>>>;
            readonly kind: Schema.Literal<"manifest">;
            readonly objectKey: Schema.Null;
            readonly contentType: Schema.Null;
            readonly bytes: Schema.Null;
            readonly manifestKey: Schema.refine<import("../../types/src/index.js").ObjectKey, Schema.NonEmptyString>;
            readonly tags: Schema.$Array<Schema.NonEmptyString>;
            readonly showId: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Uuid<import("../../db/src/index.js").Show>, Schema.String>>>;
        }>]>>;
    };
    fields: readonly ("createdAt" | "id" | "playedAt" | "playlistEntryId" | "playlistId" | "resolvedDay" | "tapeId" | "title" | "trackId")[];
    full: Schema.Struct<{
        readonly id: Schema.refine<import("../../types/src/index.js").Uuid<import("../../db/src/index.js").PlaylistEntryPlay>, Schema.String>;
        readonly createdAt: Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>;
        readonly playlistId: Schema.refine<import("../../types/src/index.js").Uuid<import("../../db/src/index.js").Playlist>, Schema.String>;
        readonly playlistEntryId: Schema.refine<import("../../types/src/index.js").Uuid<import("../../db/src/index.js").PlaylistEntry>, Schema.String>;
        readonly resolvedDay: Schema.refine<import("../../db/src/index.js").CalendarDate, Schema.String>;
        readonly trackId: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Uuid<import("../../db/src/index.js").Track>, Schema.String>>>;
        readonly tapeId: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Uuid<import("../../db/src/index.js").Tape>, Schema.String>>>;
        readonly playedAt: Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>;
        readonly title: Schema.optionalKey<Schema.NullishOr<Schema.String>>;
        readonly track: Schema.optionalKey<Schema.NullOr<Schema.Struct<{
            readonly createdAt: Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>;
            readonly updatedAt: Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>;
            readonly deletedAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>>>;
            readonly id: Schema.refine<import("../../types/src/index.js").Uuid<import("../../db/src/index.js").Track>, Schema.String>;
            readonly title: Schema.NonEmptyString;
            readonly artist: Schema.optionalKey<Schema.NullishOr<Schema.String>>;
            readonly album: Schema.optionalKey<Schema.NullishOr<Schema.String>>;
            readonly isrc: Schema.optionalKey<Schema.NullishOr<Schema.decodeTo<Schema.refine<import("../../types/src/index.js").Isrc, Schema.String>, Schema.String, never, never>>>;
            readonly label: Schema.optionalKey<Schema.NullishOr<Schema.String>>;
            readonly composer: Schema.optionalKey<Schema.NullishOr<Schema.String>>;
            readonly iswc: Schema.optionalKey<Schema.NullishOr<Schema.decodeTo<Schema.refine<import("../../types/src/index.js").Iswc, Schema.String>, Schema.String, never, never>>>;
            readonly durationMs: Schema.Int;
            readonly objectKey: Schema.refine<import("../../types/src/index.js").ObjectKey, Schema.NonEmptyString>;
            readonly contentType: Schema.refine<import("../../types/src/index.js").MediaType, Schema.String>;
            readonly bytes: Schema.Int;
            readonly uploadedAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>>>;
            readonly manifestKey: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").ObjectKey, Schema.NonEmptyString>>>;
            readonly segmentedAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>>>;
            readonly segmentError: Schema.optionalKey<Schema.NullishOr<Schema.String>>;
            readonly playCount: Schema.Int;
            readonly lastPlayedAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>>>;
            readonly uploadedBy: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").MemberId, Schema.String>>>;
            readonly purgedAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>>>;
            readonly matchedTitle: Schema.optionalKey<Schema.NullishOr<Schema.NonEmptyString>>;
            readonly matchedArtist: Schema.optionalKey<Schema.NullishOr<Schema.String>>;
            readonly matchedAlbum: Schema.optionalKey<Schema.NullishOr<Schema.String>>;
            readonly artworkUrl: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Url, Schema.String>>>;
            readonly artworkSource: Schema.optionalKey<Schema.NullishOr<Schema.Literals<readonly ["spotify", "appleMusic", "tidal"]>>>;
            readonly spotifyId: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").ExternalId<"spotifyTrack">, Schema.NonEmptyString>>>;
            readonly appleMusicId: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").ExternalId<"appleMusicSong">, Schema.NonEmptyString>>>;
            readonly tidalId: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").ExternalId<"tidalTrack">, Schema.NonEmptyString>>>;
            readonly correlation: Schema.optionalKey<Schema.NullishOr<Schema.Literals<readonly ["pending", "matched", "no-match", "rejected"]>>>;
            readonly correlatedAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>>>;
            readonly correlationAskedAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>>>;
            readonly isrcSource: Schema.optionalKey<Schema.NullishOr<Schema.Literals<readonly ["match"]>>>;
            readonly labelSource: Schema.optionalKey<Schema.NullishOr<Schema.Literals<readonly ["match"]>>>;
            readonly composerSource: Schema.optionalKey<Schema.NullishOr<Schema.Literals<readonly ["match"]>>>;
            readonly iswcSource: Schema.optionalKey<Schema.NullishOr<Schema.Literals<readonly ["match"]>>>;
            readonly tags: Schema.$Array<Schema.NonEmptyString>;
        }>>>;
        readonly tape: Schema.optionalKey<Schema.NullOr<Schema.Union<readonly [Schema.Struct<{
            readonly createdAt: Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>;
            readonly updatedAt: Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>;
            readonly deletedAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>>>;
            readonly id: Schema.refine<import("../../types/src/index.js").Uuid<import("../../db/src/index.js").Tape>, Schema.String>;
            readonly stationId: Schema.refine<import("../../types/src/index.js").Uuid<import("../../db/src/index.js").Station>, Schema.String>;
            readonly slug: Schema.refine<import("../../types/src/index.js").Slug<import("../../db/src/index.js").Tape>, Schema.String>;
            readonly title: Schema.NonEmptyString;
            readonly description: Schema.optionalKey<Schema.NullishOr<Schema.String>>;
            readonly durationMs: Schema.Int;
            readonly recordedAt: Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>;
            readonly publishedAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>>>;
            readonly hasAudio: Schema.decodeTo<Schema.Boolean, Schema.Number, never, never>;
            readonly airingId: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Uuid<import("../../db/src/index.js").Airing>, Schema.String>>>;
            readonly playCount: Schema.Int;
            readonly lastPlayedAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>>>;
            readonly purgedAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>>>;
            readonly kind: Schema.Literal<"file">;
            readonly objectKey: Schema.refine<import("../../types/src/index.js").ObjectKey, Schema.NonEmptyString>;
            readonly contentType: Schema.refine<import("../../types/src/index.js").MediaType, Schema.String>;
            readonly bytes: Schema.Int;
            readonly manifestKey: Schema.Null;
            readonly tags: Schema.$Array<Schema.NonEmptyString>;
            readonly showId: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Uuid<import("../../db/src/index.js").Show>, Schema.String>>>;
        }>, Schema.Struct<{
            readonly createdAt: Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>;
            readonly updatedAt: Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>;
            readonly deletedAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>>>;
            readonly id: Schema.refine<import("../../types/src/index.js").Uuid<import("../../db/src/index.js").Tape>, Schema.String>;
            readonly stationId: Schema.refine<import("../../types/src/index.js").Uuid<import("../../db/src/index.js").Station>, Schema.String>;
            readonly slug: Schema.refine<import("../../types/src/index.js").Slug<import("../../db/src/index.js").Tape>, Schema.String>;
            readonly title: Schema.NonEmptyString;
            readonly description: Schema.optionalKey<Schema.NullishOr<Schema.String>>;
            readonly durationMs: Schema.Int;
            readonly recordedAt: Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>;
            readonly publishedAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>>>;
            readonly hasAudio: Schema.decodeTo<Schema.Boolean, Schema.Number, never, never>;
            readonly airingId: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Uuid<import("../../db/src/index.js").Airing>, Schema.String>>>;
            readonly playCount: Schema.Int;
            readonly lastPlayedAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>>>;
            readonly purgedAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>>>;
            readonly kind: Schema.Literal<"manifest">;
            readonly objectKey: Schema.Null;
            readonly contentType: Schema.Null;
            readonly bytes: Schema.Null;
            readonly manifestKey: Schema.refine<import("../../types/src/index.js").ObjectKey, Schema.NonEmptyString>;
            readonly tags: Schema.$Array<Schema.NonEmptyString>;
            readonly showId: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Uuid<import("../../db/src/index.js").Show>, Schema.String>>>;
        }>]>>>;
    }>;
    projected: Schema.Struct<{
        readonly id: Schema.refine<import("../../types/src/index.js").Uuid<import("../../db/src/index.js").PlaylistEntryPlay>, Schema.String>;
    } & import("./list-resource.js").OptionalFields<{
        readonly createdAt: Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>;
        readonly playlistId: Schema.refine<import("../../types/src/index.js").Uuid<import("../../db/src/index.js").Playlist>, Schema.String>;
        readonly playlistEntryId: Schema.refine<import("../../types/src/index.js").Uuid<import("../../db/src/index.js").PlaylistEntry>, Schema.String>;
        readonly resolvedDay: Schema.refine<import("../../db/src/index.js").CalendarDate, Schema.String>;
        readonly trackId: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Uuid<import("../../db/src/index.js").Track>, Schema.String>>>;
        readonly tapeId: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Uuid<import("../../db/src/index.js").Tape>, Schema.String>>>;
        readonly playedAt: Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>;
        readonly title: Schema.optionalKey<Schema.NullishOr<Schema.String>>;
    }> & import("./list-resource.js").RelationFields<{
        readonly track: import("./list-resource.js").Relation<"trackId", Schema.Struct<{
            readonly createdAt: Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>;
            readonly updatedAt: Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>;
            readonly deletedAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>>>;
            readonly id: Schema.refine<import("../../types/src/index.js").Uuid<import("../../db/src/index.js").Track>, Schema.String>;
            readonly title: Schema.NonEmptyString;
            readonly artist: Schema.optionalKey<Schema.NullishOr<Schema.String>>;
            readonly album: Schema.optionalKey<Schema.NullishOr<Schema.String>>;
            readonly isrc: Schema.optionalKey<Schema.NullishOr<Schema.decodeTo<Schema.refine<import("../../types/src/index.js").Isrc, Schema.String>, Schema.String, never, never>>>;
            readonly label: Schema.optionalKey<Schema.NullishOr<Schema.String>>;
            readonly composer: Schema.optionalKey<Schema.NullishOr<Schema.String>>;
            readonly iswc: Schema.optionalKey<Schema.NullishOr<Schema.decodeTo<Schema.refine<import("../../types/src/index.js").Iswc, Schema.String>, Schema.String, never, never>>>;
            readonly durationMs: Schema.Int;
            readonly objectKey: Schema.refine<import("../../types/src/index.js").ObjectKey, Schema.NonEmptyString>;
            readonly contentType: Schema.refine<import("../../types/src/index.js").MediaType, Schema.String>;
            readonly bytes: Schema.Int;
            readonly uploadedAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>>>;
            readonly manifestKey: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").ObjectKey, Schema.NonEmptyString>>>;
            readonly segmentedAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>>>;
            readonly segmentError: Schema.optionalKey<Schema.NullishOr<Schema.String>>;
            readonly playCount: Schema.Int;
            readonly lastPlayedAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>>>;
            readonly uploadedBy: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").MemberId, Schema.String>>>;
            readonly purgedAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>>>;
            readonly matchedTitle: Schema.optionalKey<Schema.NullishOr<Schema.NonEmptyString>>;
            readonly matchedArtist: Schema.optionalKey<Schema.NullishOr<Schema.String>>;
            readonly matchedAlbum: Schema.optionalKey<Schema.NullishOr<Schema.String>>;
            readonly artworkUrl: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Url, Schema.String>>>;
            readonly artworkSource: Schema.optionalKey<Schema.NullishOr<Schema.Literals<readonly ["spotify", "appleMusic", "tidal"]>>>;
            readonly spotifyId: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").ExternalId<"spotifyTrack">, Schema.NonEmptyString>>>;
            readonly appleMusicId: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").ExternalId<"appleMusicSong">, Schema.NonEmptyString>>>;
            readonly tidalId: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").ExternalId<"tidalTrack">, Schema.NonEmptyString>>>;
            readonly correlation: Schema.optionalKey<Schema.NullishOr<Schema.Literals<readonly ["pending", "matched", "no-match", "rejected"]>>>;
            readonly correlatedAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>>>;
            readonly correlationAskedAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>>>;
            readonly isrcSource: Schema.optionalKey<Schema.NullishOr<Schema.Literals<readonly ["match"]>>>;
            readonly labelSource: Schema.optionalKey<Schema.NullishOr<Schema.Literals<readonly ["match"]>>>;
            readonly composerSource: Schema.optionalKey<Schema.NullishOr<Schema.Literals<readonly ["match"]>>>;
            readonly iswcSource: Schema.optionalKey<Schema.NullishOr<Schema.Literals<readonly ["match"]>>>;
            readonly tags: Schema.$Array<Schema.NonEmptyString>;
        }>>;
        readonly tape: import("./list-resource.js").Relation<"tapeId", Schema.Union<readonly [Schema.Struct<{
            readonly createdAt: Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>;
            readonly updatedAt: Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>;
            readonly deletedAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>>>;
            readonly id: Schema.refine<import("../../types/src/index.js").Uuid<import("../../db/src/index.js").Tape>, Schema.String>;
            readonly stationId: Schema.refine<import("../../types/src/index.js").Uuid<import("../../db/src/index.js").Station>, Schema.String>;
            readonly slug: Schema.refine<import("../../types/src/index.js").Slug<import("../../db/src/index.js").Tape>, Schema.String>;
            readonly title: Schema.NonEmptyString;
            readonly description: Schema.optionalKey<Schema.NullishOr<Schema.String>>;
            readonly durationMs: Schema.Int;
            readonly recordedAt: Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>;
            readonly publishedAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>>>;
            readonly hasAudio: Schema.decodeTo<Schema.Boolean, Schema.Number, never, never>;
            readonly airingId: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Uuid<import("../../db/src/index.js").Airing>, Schema.String>>>;
            readonly playCount: Schema.Int;
            readonly lastPlayedAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>>>;
            readonly purgedAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>>>;
            readonly kind: Schema.Literal<"file">;
            readonly objectKey: Schema.refine<import("../../types/src/index.js").ObjectKey, Schema.NonEmptyString>;
            readonly contentType: Schema.refine<import("../../types/src/index.js").MediaType, Schema.String>;
            readonly bytes: Schema.Int;
            readonly manifestKey: Schema.Null;
            readonly tags: Schema.$Array<Schema.NonEmptyString>;
            readonly showId: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Uuid<import("../../db/src/index.js").Show>, Schema.String>>>;
        }>, Schema.Struct<{
            readonly createdAt: Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>;
            readonly updatedAt: Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>;
            readonly deletedAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>>>;
            readonly id: Schema.refine<import("../../types/src/index.js").Uuid<import("../../db/src/index.js").Tape>, Schema.String>;
            readonly stationId: Schema.refine<import("../../types/src/index.js").Uuid<import("../../db/src/index.js").Station>, Schema.String>;
            readonly slug: Schema.refine<import("../../types/src/index.js").Slug<import("../../db/src/index.js").Tape>, Schema.String>;
            readonly title: Schema.NonEmptyString;
            readonly description: Schema.optionalKey<Schema.NullishOr<Schema.String>>;
            readonly durationMs: Schema.Int;
            readonly recordedAt: Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>;
            readonly publishedAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>>>;
            readonly hasAudio: Schema.decodeTo<Schema.Boolean, Schema.Number, never, never>;
            readonly airingId: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Uuid<import("../../db/src/index.js").Airing>, Schema.String>>>;
            readonly playCount: Schema.Int;
            readonly lastPlayedAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>>>;
            readonly purgedAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>>>;
            readonly kind: Schema.Literal<"manifest">;
            readonly objectKey: Schema.Null;
            readonly contentType: Schema.Null;
            readonly bytes: Schema.Null;
            readonly manifestKey: Schema.refine<import("../../types/src/index.js").ObjectKey, Schema.NonEmptyString>;
            readonly tags: Schema.$Array<Schema.NonEmptyString>;
            readonly showId: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Uuid<import("../../db/src/index.js").Show>, Schema.String>>>;
        }>]>>;
    }>>;
    listQuery: {
        sort: Schema.optional<Schema.refine<readonly import("./list-resource.js").SortKey<"createdAt" | "playedAt" | "resolvedDay">[], Schema.decodeTo<Schema.$Array<Schema.String>, Schema.Union<readonly [Schema.String, Schema.$Array<Schema.String>]>, never, never>>>;
        expand: Schema.optional<Schema.refine<readonly ("tape" | "track")[], Schema.decodeTo<Schema.$Array<Schema.String>, Schema.Union<readonly [Schema.String, Schema.$Array<Schema.String>]>, never, never>>>;
        fields: Schema.optional<Schema.refine<readonly ("createdAt" | "id" | "playedAt" | "playlistEntryId" | "playlistId" | "resolvedDay" | "tapeId" | "title" | "trackId")[], Schema.decodeTo<Schema.$Array<Schema.String>, Schema.Union<readonly [Schema.String, Schema.$Array<Schema.String>]>, never, never>>>;
    };
    extras: {
        sortable: readonly ["playedAt", "resolvedDay", "createdAt"];
        expandable: ("tape" | "track")[];
        selectable: readonly ("createdAt" | "id" | "playedAt" | "playlistEntryId" | "playlistId" | "resolvedDay" | "tapeId" | "title" | "trackId")[];
    };
    query: {
        limit: Schema.optional<Schema.decodeTo<Schema.Number, Schema.String, never, never>>;
        cursor: Schema.optional<Schema.refine<import("../../types/src/index.js").PageCursor, Schema.String>>;
        q: Schema.optional<Schema.String>;
        sort: Schema.optional<Schema.refine<readonly import("./list-resource.js").SortKey<"createdAt" | "playedAt" | "resolvedDay">[], Schema.decodeTo<Schema.$Array<Schema.String>, Schema.Union<readonly [Schema.String, Schema.$Array<Schema.String>]>, never, never>>>;
        expand: Schema.optional<Schema.refine<readonly ("tape" | "track")[], Schema.decodeTo<Schema.$Array<Schema.String>, Schema.Union<readonly [Schema.String, Schema.$Array<Schema.String>]>, never, never>>>;
        fields: Schema.optional<Schema.refine<readonly ("createdAt" | "id" | "playedAt" | "playlistEntryId" | "playlistId" | "resolvedDay" | "tapeId" | "title" | "trackId")[], Schema.decodeTo<Schema.$Array<Schema.String>, Schema.Union<readonly [Schema.String, Schema.$Array<Schema.String>]>, never, never>>>;
    };
    success: Schema.Union<readonly [Schema.Struct<{
        readonly items: Schema.$Array<Schema.Struct<{
            readonly id: Schema.refine<import("../../types/src/index.js").Uuid<import("../../db/src/index.js").PlaylistEntryPlay>, Schema.String>;
        } & import("./list-resource.js").OptionalFields<{
            readonly createdAt: Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>;
            readonly playlistId: Schema.refine<import("../../types/src/index.js").Uuid<import("../../db/src/index.js").Playlist>, Schema.String>;
            readonly playlistEntryId: Schema.refine<import("../../types/src/index.js").Uuid<import("../../db/src/index.js").PlaylistEntry>, Schema.String>;
            readonly resolvedDay: Schema.refine<import("../../db/src/index.js").CalendarDate, Schema.String>;
            readonly trackId: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Uuid<import("../../db/src/index.js").Track>, Schema.String>>>;
            readonly tapeId: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Uuid<import("../../db/src/index.js").Tape>, Schema.String>>>;
            readonly playedAt: Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>;
            readonly title: Schema.optionalKey<Schema.NullishOr<Schema.String>>;
        }> & import("./list-resource.js").RelationFields<{
            readonly track: import("./list-resource.js").Relation<"trackId", Schema.Struct<{
                readonly createdAt: Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>;
                readonly updatedAt: Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>;
                readonly deletedAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>>>;
                readonly id: Schema.refine<import("../../types/src/index.js").Uuid<import("../../db/src/index.js").Track>, Schema.String>;
                readonly title: Schema.NonEmptyString;
                readonly artist: Schema.optionalKey<Schema.NullishOr<Schema.String>>;
                readonly album: Schema.optionalKey<Schema.NullishOr<Schema.String>>;
                readonly isrc: Schema.optionalKey<Schema.NullishOr<Schema.decodeTo<Schema.refine<import("../../types/src/index.js").Isrc, Schema.String>, Schema.String, never, never>>>;
                readonly label: Schema.optionalKey<Schema.NullishOr<Schema.String>>;
                readonly composer: Schema.optionalKey<Schema.NullishOr<Schema.String>>;
                readonly iswc: Schema.optionalKey<Schema.NullishOr<Schema.decodeTo<Schema.refine<import("../../types/src/index.js").Iswc, Schema.String>, Schema.String, never, never>>>;
                readonly durationMs: Schema.Int;
                readonly objectKey: Schema.refine<import("../../types/src/index.js").ObjectKey, Schema.NonEmptyString>;
                readonly contentType: Schema.refine<import("../../types/src/index.js").MediaType, Schema.String>;
                readonly bytes: Schema.Int;
                readonly uploadedAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>>>;
                readonly manifestKey: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").ObjectKey, Schema.NonEmptyString>>>;
                readonly segmentedAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>>>;
                readonly segmentError: Schema.optionalKey<Schema.NullishOr<Schema.String>>;
                readonly playCount: Schema.Int;
                readonly lastPlayedAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>>>;
                readonly uploadedBy: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").MemberId, Schema.String>>>;
                readonly purgedAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>>>;
                readonly matchedTitle: Schema.optionalKey<Schema.NullishOr<Schema.NonEmptyString>>;
                readonly matchedArtist: Schema.optionalKey<Schema.NullishOr<Schema.String>>;
                readonly matchedAlbum: Schema.optionalKey<Schema.NullishOr<Schema.String>>;
                readonly artworkUrl: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Url, Schema.String>>>;
                readonly artworkSource: Schema.optionalKey<Schema.NullishOr<Schema.Literals<readonly ["spotify", "appleMusic", "tidal"]>>>;
                readonly spotifyId: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").ExternalId<"spotifyTrack">, Schema.NonEmptyString>>>;
                readonly appleMusicId: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").ExternalId<"appleMusicSong">, Schema.NonEmptyString>>>;
                readonly tidalId: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").ExternalId<"tidalTrack">, Schema.NonEmptyString>>>;
                readonly correlation: Schema.optionalKey<Schema.NullishOr<Schema.Literals<readonly ["pending", "matched", "no-match", "rejected"]>>>;
                readonly correlatedAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>>>;
                readonly correlationAskedAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>>>;
                readonly isrcSource: Schema.optionalKey<Schema.NullishOr<Schema.Literals<readonly ["match"]>>>;
                readonly labelSource: Schema.optionalKey<Schema.NullishOr<Schema.Literals<readonly ["match"]>>>;
                readonly composerSource: Schema.optionalKey<Schema.NullishOr<Schema.Literals<readonly ["match"]>>>;
                readonly iswcSource: Schema.optionalKey<Schema.NullishOr<Schema.Literals<readonly ["match"]>>>;
                readonly tags: Schema.$Array<Schema.NonEmptyString>;
            }>>;
            readonly tape: import("./list-resource.js").Relation<"tapeId", Schema.Union<readonly [Schema.Struct<{
                readonly createdAt: Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>;
                readonly updatedAt: Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>;
                readonly deletedAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>>>;
                readonly id: Schema.refine<import("../../types/src/index.js").Uuid<import("../../db/src/index.js").Tape>, Schema.String>;
                readonly stationId: Schema.refine<import("../../types/src/index.js").Uuid<import("../../db/src/index.js").Station>, Schema.String>;
                readonly slug: Schema.refine<import("../../types/src/index.js").Slug<import("../../db/src/index.js").Tape>, Schema.String>;
                readonly title: Schema.NonEmptyString;
                readonly description: Schema.optionalKey<Schema.NullishOr<Schema.String>>;
                readonly durationMs: Schema.Int;
                readonly recordedAt: Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>;
                readonly publishedAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>>>;
                readonly hasAudio: Schema.decodeTo<Schema.Boolean, Schema.Number, never, never>;
                readonly airingId: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Uuid<import("../../db/src/index.js").Airing>, Schema.String>>>;
                readonly playCount: Schema.Int;
                readonly lastPlayedAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>>>;
                readonly purgedAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>>>;
                readonly kind: Schema.Literal<"file">;
                readonly objectKey: Schema.refine<import("../../types/src/index.js").ObjectKey, Schema.NonEmptyString>;
                readonly contentType: Schema.refine<import("../../types/src/index.js").MediaType, Schema.String>;
                readonly bytes: Schema.Int;
                readonly manifestKey: Schema.Null;
                readonly tags: Schema.$Array<Schema.NonEmptyString>;
                readonly showId: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Uuid<import("../../db/src/index.js").Show>, Schema.String>>>;
            }>, Schema.Struct<{
                readonly createdAt: Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>;
                readonly updatedAt: Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>;
                readonly deletedAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>>>;
                readonly id: Schema.refine<import("../../types/src/index.js").Uuid<import("../../db/src/index.js").Tape>, Schema.String>;
                readonly stationId: Schema.refine<import("../../types/src/index.js").Uuid<import("../../db/src/index.js").Station>, Schema.String>;
                readonly slug: Schema.refine<import("../../types/src/index.js").Slug<import("../../db/src/index.js").Tape>, Schema.String>;
                readonly title: Schema.NonEmptyString;
                readonly description: Schema.optionalKey<Schema.NullishOr<Schema.String>>;
                readonly durationMs: Schema.Int;
                readonly recordedAt: Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>;
                readonly publishedAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>>>;
                readonly hasAudio: Schema.decodeTo<Schema.Boolean, Schema.Number, never, never>;
                readonly airingId: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Uuid<import("../../db/src/index.js").Airing>, Schema.String>>>;
                readonly playCount: Schema.Int;
                readonly lastPlayedAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>>>;
                readonly purgedAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>>>;
                readonly kind: Schema.Literal<"manifest">;
                readonly objectKey: Schema.Null;
                readonly contentType: Schema.Null;
                readonly bytes: Schema.Null;
                readonly manifestKey: Schema.refine<import("../../types/src/index.js").ObjectKey, Schema.NonEmptyString>;
                readonly tags: Schema.$Array<Schema.NonEmptyString>;
                readonly showId: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Uuid<import("../../db/src/index.js").Show>, Schema.String>>>;
            }>]>>;
        }>>>;
        readonly nextCursor: Schema.NullOr<Schema.refine<import("../../types/src/index.js").PageCursor, Schema.String>>;
        readonly fields: Schema.$Array<Schema.Literals<readonly ("createdAt" | "id" | "playedAt" | "playlistEntryId" | "playlistId" | "resolvedDay" | "tapeId" | "title" | "trackId")[]>>;
    }>, Schema.Struct<{
        readonly items: Schema.$Array<Schema.Struct<{
            readonly id: Schema.refine<import("../../types/src/index.js").Uuid<import("../../db/src/index.js").PlaylistEntryPlay>, Schema.String>;
            readonly createdAt: Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>;
            readonly playlistId: Schema.refine<import("../../types/src/index.js").Uuid<import("../../db/src/index.js").Playlist>, Schema.String>;
            readonly playlistEntryId: Schema.refine<import("../../types/src/index.js").Uuid<import("../../db/src/index.js").PlaylistEntry>, Schema.String>;
            readonly resolvedDay: Schema.refine<import("../../db/src/index.js").CalendarDate, Schema.String>;
            readonly trackId: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Uuid<import("../../db/src/index.js").Track>, Schema.String>>>;
            readonly tapeId: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Uuid<import("../../db/src/index.js").Tape>, Schema.String>>>;
            readonly playedAt: Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>;
            readonly title: Schema.optionalKey<Schema.NullishOr<Schema.String>>;
            readonly track: Schema.optionalKey<Schema.NullOr<Schema.Struct<{
                readonly createdAt: Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>;
                readonly updatedAt: Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>;
                readonly deletedAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>>>;
                readonly id: Schema.refine<import("../../types/src/index.js").Uuid<import("../../db/src/index.js").Track>, Schema.String>;
                readonly title: Schema.NonEmptyString;
                readonly artist: Schema.optionalKey<Schema.NullishOr<Schema.String>>;
                readonly album: Schema.optionalKey<Schema.NullishOr<Schema.String>>;
                readonly isrc: Schema.optionalKey<Schema.NullishOr<Schema.decodeTo<Schema.refine<import("../../types/src/index.js").Isrc, Schema.String>, Schema.String, never, never>>>;
                readonly label: Schema.optionalKey<Schema.NullishOr<Schema.String>>;
                readonly composer: Schema.optionalKey<Schema.NullishOr<Schema.String>>;
                readonly iswc: Schema.optionalKey<Schema.NullishOr<Schema.decodeTo<Schema.refine<import("../../types/src/index.js").Iswc, Schema.String>, Schema.String, never, never>>>;
                readonly durationMs: Schema.Int;
                readonly objectKey: Schema.refine<import("../../types/src/index.js").ObjectKey, Schema.NonEmptyString>;
                readonly contentType: Schema.refine<import("../../types/src/index.js").MediaType, Schema.String>;
                readonly bytes: Schema.Int;
                readonly uploadedAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>>>;
                readonly manifestKey: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").ObjectKey, Schema.NonEmptyString>>>;
                readonly segmentedAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>>>;
                readonly segmentError: Schema.optionalKey<Schema.NullishOr<Schema.String>>;
                readonly playCount: Schema.Int;
                readonly lastPlayedAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>>>;
                readonly uploadedBy: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").MemberId, Schema.String>>>;
                readonly purgedAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>>>;
                readonly matchedTitle: Schema.optionalKey<Schema.NullishOr<Schema.NonEmptyString>>;
                readonly matchedArtist: Schema.optionalKey<Schema.NullishOr<Schema.String>>;
                readonly matchedAlbum: Schema.optionalKey<Schema.NullishOr<Schema.String>>;
                readonly artworkUrl: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Url, Schema.String>>>;
                readonly artworkSource: Schema.optionalKey<Schema.NullishOr<Schema.Literals<readonly ["spotify", "appleMusic", "tidal"]>>>;
                readonly spotifyId: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").ExternalId<"spotifyTrack">, Schema.NonEmptyString>>>;
                readonly appleMusicId: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").ExternalId<"appleMusicSong">, Schema.NonEmptyString>>>;
                readonly tidalId: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").ExternalId<"tidalTrack">, Schema.NonEmptyString>>>;
                readonly correlation: Schema.optionalKey<Schema.NullishOr<Schema.Literals<readonly ["pending", "matched", "no-match", "rejected"]>>>;
                readonly correlatedAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>>>;
                readonly correlationAskedAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>>>;
                readonly isrcSource: Schema.optionalKey<Schema.NullishOr<Schema.Literals<readonly ["match"]>>>;
                readonly labelSource: Schema.optionalKey<Schema.NullishOr<Schema.Literals<readonly ["match"]>>>;
                readonly composerSource: Schema.optionalKey<Schema.NullishOr<Schema.Literals<readonly ["match"]>>>;
                readonly iswcSource: Schema.optionalKey<Schema.NullishOr<Schema.Literals<readonly ["match"]>>>;
                readonly tags: Schema.$Array<Schema.NonEmptyString>;
            }>>>;
            readonly tape: Schema.optionalKey<Schema.NullOr<Schema.Union<readonly [Schema.Struct<{
                readonly createdAt: Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>;
                readonly updatedAt: Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>;
                readonly deletedAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>>>;
                readonly id: Schema.refine<import("../../types/src/index.js").Uuid<import("../../db/src/index.js").Tape>, Schema.String>;
                readonly stationId: Schema.refine<import("../../types/src/index.js").Uuid<import("../../db/src/index.js").Station>, Schema.String>;
                readonly slug: Schema.refine<import("../../types/src/index.js").Slug<import("../../db/src/index.js").Tape>, Schema.String>;
                readonly title: Schema.NonEmptyString;
                readonly description: Schema.optionalKey<Schema.NullishOr<Schema.String>>;
                readonly durationMs: Schema.Int;
                readonly recordedAt: Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>;
                readonly publishedAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>>>;
                readonly hasAudio: Schema.decodeTo<Schema.Boolean, Schema.Number, never, never>;
                readonly airingId: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Uuid<import("../../db/src/index.js").Airing>, Schema.String>>>;
                readonly playCount: Schema.Int;
                readonly lastPlayedAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>>>;
                readonly purgedAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>>>;
                readonly kind: Schema.Literal<"file">;
                readonly objectKey: Schema.refine<import("../../types/src/index.js").ObjectKey, Schema.NonEmptyString>;
                readonly contentType: Schema.refine<import("../../types/src/index.js").MediaType, Schema.String>;
                readonly bytes: Schema.Int;
                readonly manifestKey: Schema.Null;
                readonly tags: Schema.$Array<Schema.NonEmptyString>;
                readonly showId: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Uuid<import("../../db/src/index.js").Show>, Schema.String>>>;
            }>, Schema.Struct<{
                readonly createdAt: Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>;
                readonly updatedAt: Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>;
                readonly deletedAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>>>;
                readonly id: Schema.refine<import("../../types/src/index.js").Uuid<import("../../db/src/index.js").Tape>, Schema.String>;
                readonly stationId: Schema.refine<import("../../types/src/index.js").Uuid<import("../../db/src/index.js").Station>, Schema.String>;
                readonly slug: Schema.refine<import("../../types/src/index.js").Slug<import("../../db/src/index.js").Tape>, Schema.String>;
                readonly title: Schema.NonEmptyString;
                readonly description: Schema.optionalKey<Schema.NullishOr<Schema.String>>;
                readonly durationMs: Schema.Int;
                readonly recordedAt: Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>;
                readonly publishedAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>>>;
                readonly hasAudio: Schema.decodeTo<Schema.Boolean, Schema.Number, never, never>;
                readonly airingId: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Uuid<import("../../db/src/index.js").Airing>, Schema.String>>>;
                readonly playCount: Schema.Int;
                readonly lastPlayedAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>>>;
                readonly purgedAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>>>;
                readonly kind: Schema.Literal<"manifest">;
                readonly objectKey: Schema.Null;
                readonly contentType: Schema.Null;
                readonly bytes: Schema.Null;
                readonly manifestKey: Schema.refine<import("../../types/src/index.js").ObjectKey, Schema.NonEmptyString>;
                readonly tags: Schema.$Array<Schema.NonEmptyString>;
                readonly showId: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Uuid<import("../../db/src/index.js").Show>, Schema.String>>>;
            }>]>>>;
        }>>;
        readonly nextCursor: Schema.NullOr<Schema.refine<import("../../types/src/index.js").PageCursor, Schema.String>>;
    }>]>;
};
export declare const versionsResource: {
    name: string;
    item: Schema.Struct<{
        readonly id: Schema.refine<import("../../types/src/index.js").Uuid<import("../../db/src/index.js").PlaylistVersion>, Schema.String>;
        readonly createdAt: Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>;
        readonly playlistId: Schema.refine<import("../../types/src/index.js").Uuid<import("../../db/src/index.js").Playlist>, Schema.String>;
        readonly entries: Schema.fromJsonString<Schema.$Array<Schema.Struct<{
            readonly position: Schema.Int;
            readonly kind: Schema.Literals<readonly ["track", "tape", "rule"]>;
            readonly trackId: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Uuid<import("../../db/src/index.js").Track>, Schema.String>>>;
            readonly tapeId: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Uuid<import("../../db/src/index.js").Tape>, Schema.String>>>;
            readonly selects: Schema.optionalKey<Schema.NullishOr<Schema.Literals<readonly ["track", "tape"]>>>;
            readonly tagId: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Uuid<import("../../db/src/index.js").Tag>, Schema.String>>>;
            readonly count: Schema.optionalKey<Schema.NullishOr<Schema.Int>>;
            readonly selection: Schema.optionalKey<Schema.NullishOr<Schema.Literals<readonly ["random", "newest", "oldest"]>>>;
        }>>>;
    }>;
    key: "id";
    sortable: readonly ["createdAt"];
    relations: {};
    fields: readonly ("createdAt" | "entries" | "id" | "playlistId")[];
    full: Schema.Struct<{
        readonly id: Schema.refine<import("../../types/src/index.js").Uuid<import("../../db/src/index.js").PlaylistVersion>, Schema.String>;
        readonly createdAt: Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>;
        readonly playlistId: Schema.refine<import("../../types/src/index.js").Uuid<import("../../db/src/index.js").Playlist>, Schema.String>;
        readonly entries: Schema.fromJsonString<Schema.$Array<Schema.Struct<{
            readonly position: Schema.Int;
            readonly kind: Schema.Literals<readonly ["track", "tape", "rule"]>;
            readonly trackId: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Uuid<import("../../db/src/index.js").Track>, Schema.String>>>;
            readonly tapeId: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Uuid<import("../../db/src/index.js").Tape>, Schema.String>>>;
            readonly selects: Schema.optionalKey<Schema.NullishOr<Schema.Literals<readonly ["track", "tape"]>>>;
            readonly tagId: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Uuid<import("../../db/src/index.js").Tag>, Schema.String>>>;
            readonly count: Schema.optionalKey<Schema.NullishOr<Schema.Int>>;
            readonly selection: Schema.optionalKey<Schema.NullishOr<Schema.Literals<readonly ["random", "newest", "oldest"]>>>;
        }>>>;
    }>;
    projected: Schema.Struct<{
        readonly id: Schema.refine<import("../../types/src/index.js").Uuid<import("../../db/src/index.js").PlaylistVersion>, Schema.String>;
    } & import("./list-resource.js").OptionalFields<{
        readonly createdAt: Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>;
        readonly playlistId: Schema.refine<import("../../types/src/index.js").Uuid<import("../../db/src/index.js").Playlist>, Schema.String>;
        readonly entries: Schema.fromJsonString<Schema.$Array<Schema.Struct<{
            readonly position: Schema.Int;
            readonly kind: Schema.Literals<readonly ["track", "tape", "rule"]>;
            readonly trackId: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Uuid<import("../../db/src/index.js").Track>, Schema.String>>>;
            readonly tapeId: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Uuid<import("../../db/src/index.js").Tape>, Schema.String>>>;
            readonly selects: Schema.optionalKey<Schema.NullishOr<Schema.Literals<readonly ["track", "tape"]>>>;
            readonly tagId: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Uuid<import("../../db/src/index.js").Tag>, Schema.String>>>;
            readonly count: Schema.optionalKey<Schema.NullishOr<Schema.Int>>;
            readonly selection: Schema.optionalKey<Schema.NullishOr<Schema.Literals<readonly ["random", "newest", "oldest"]>>>;
        }>>>;
    }> & import("./list-resource.js").RelationFields<{}>>;
    listQuery: {
        sort: Schema.optional<Schema.refine<readonly import("./list-resource.js").SortKey<"createdAt">[], Schema.decodeTo<Schema.$Array<Schema.String>, Schema.Union<readonly [Schema.String, Schema.$Array<Schema.String>]>, never, never>>>;
        expand: Schema.optional<Schema.refine<readonly never[], Schema.decodeTo<Schema.$Array<Schema.String>, Schema.Union<readonly [Schema.String, Schema.$Array<Schema.String>]>, never, never>>>;
        fields: Schema.optional<Schema.refine<readonly ("createdAt" | "entries" | "id" | "playlistId")[], Schema.decodeTo<Schema.$Array<Schema.String>, Schema.Union<readonly [Schema.String, Schema.$Array<Schema.String>]>, never, never>>>;
    };
    extras: {
        sortable: readonly ["createdAt"];
        expandable: never[];
        selectable: readonly ("createdAt" | "entries" | "id" | "playlistId")[];
    };
    query: {
        limit: Schema.optional<Schema.decodeTo<Schema.Number, Schema.String, never, never>>;
        cursor: Schema.optional<Schema.refine<import("../../types/src/index.js").PageCursor, Schema.String>>;
        q: Schema.optional<Schema.String>;
        sort: Schema.optional<Schema.refine<readonly import("./list-resource.js").SortKey<"createdAt">[], Schema.decodeTo<Schema.$Array<Schema.String>, Schema.Union<readonly [Schema.String, Schema.$Array<Schema.String>]>, never, never>>>;
        expand: Schema.optional<Schema.refine<readonly never[], Schema.decodeTo<Schema.$Array<Schema.String>, Schema.Union<readonly [Schema.String, Schema.$Array<Schema.String>]>, never, never>>>;
        fields: Schema.optional<Schema.refine<readonly ("createdAt" | "entries" | "id" | "playlistId")[], Schema.decodeTo<Schema.$Array<Schema.String>, Schema.Union<readonly [Schema.String, Schema.$Array<Schema.String>]>, never, never>>>;
    };
    success: Schema.Union<readonly [Schema.Struct<{
        readonly items: Schema.$Array<Schema.Struct<{
            readonly id: Schema.refine<import("../../types/src/index.js").Uuid<import("../../db/src/index.js").PlaylistVersion>, Schema.String>;
        } & import("./list-resource.js").OptionalFields<{
            readonly createdAt: Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>;
            readonly playlistId: Schema.refine<import("../../types/src/index.js").Uuid<import("../../db/src/index.js").Playlist>, Schema.String>;
            readonly entries: Schema.fromJsonString<Schema.$Array<Schema.Struct<{
                readonly position: Schema.Int;
                readonly kind: Schema.Literals<readonly ["track", "tape", "rule"]>;
                readonly trackId: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Uuid<import("../../db/src/index.js").Track>, Schema.String>>>;
                readonly tapeId: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Uuid<import("../../db/src/index.js").Tape>, Schema.String>>>;
                readonly selects: Schema.optionalKey<Schema.NullishOr<Schema.Literals<readonly ["track", "tape"]>>>;
                readonly tagId: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Uuid<import("../../db/src/index.js").Tag>, Schema.String>>>;
                readonly count: Schema.optionalKey<Schema.NullishOr<Schema.Int>>;
                readonly selection: Schema.optionalKey<Schema.NullishOr<Schema.Literals<readonly ["random", "newest", "oldest"]>>>;
            }>>>;
        }> & import("./list-resource.js").RelationFields<{}>>>;
        readonly nextCursor: Schema.NullOr<Schema.refine<import("../../types/src/index.js").PageCursor, Schema.String>>;
        readonly fields: Schema.$Array<Schema.Literals<readonly ("createdAt" | "entries" | "id" | "playlistId")[]>>;
    }>, Schema.Struct<{
        readonly items: Schema.$Array<Schema.Struct<{
            readonly id: Schema.refine<import("../../types/src/index.js").Uuid<import("../../db/src/index.js").PlaylistVersion>, Schema.String>;
            readonly createdAt: Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>;
            readonly playlistId: Schema.refine<import("../../types/src/index.js").Uuid<import("../../db/src/index.js").Playlist>, Schema.String>;
            readonly entries: Schema.fromJsonString<Schema.$Array<Schema.Struct<{
                readonly position: Schema.Int;
                readonly kind: Schema.Literals<readonly ["track", "tape", "rule"]>;
                readonly trackId: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Uuid<import("../../db/src/index.js").Track>, Schema.String>>>;
                readonly tapeId: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Uuid<import("../../db/src/index.js").Tape>, Schema.String>>>;
                readonly selects: Schema.optionalKey<Schema.NullishOr<Schema.Literals<readonly ["track", "tape"]>>>;
                readonly tagId: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Uuid<import("../../db/src/index.js").Tag>, Schema.String>>>;
                readonly count: Schema.optionalKey<Schema.NullishOr<Schema.Int>>;
                readonly selection: Schema.optionalKey<Schema.NullishOr<Schema.Literals<readonly ["random", "newest", "oldest"]>>>;
            }>>>;
        }>>;
        readonly nextCursor: Schema.NullOr<Schema.refine<import("../../types/src/index.js").PageCursor, Schema.String>>;
    }>]>;
};
export declare const showsResource: {
    name: string;
    item: Schema.Struct<{
        readonly createdAt: Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>;
        readonly updatedAt: Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>;
        readonly deletedAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>>>;
        readonly id: Schema.refine<import("../../types/src/index.js").Uuid<import("../../db/src/index.js").Show>, Schema.String>;
        readonly stationId: Schema.refine<import("../../types/src/index.js").Uuid<import("../../db/src/index.js").Station>, Schema.String>;
        readonly hostId: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").MemberId, Schema.String>>>;
        readonly name: Schema.NonEmptyString;
        readonly description: Schema.optionalKey<Schema.NullishOr<Schema.String>>;
        readonly hostAlias: Schema.optionalKey<Schema.NullishOr<Schema.String>>;
        readonly backupPlaylistId: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Uuid<import("../../db/src/index.js").Playlist>, Schema.String>>>;
        readonly recording: Schema.optionalKey<Schema.NullishOr<Schema.Boolean>>;
        readonly intro: Schema.optionalKey<Schema.NullishOr<Schema.Union<readonly [Schema.Struct<{
            readonly kind: Schema.Literal<"none">;
        }>, Schema.Struct<{
            readonly kind: Schema.Literal<"track">;
            readonly trackId: Schema.refine<import("../../types/src/index.js").Uuid<import("../../db/src/index.js").Track>, Schema.String>;
        }>, Schema.Struct<{
            readonly kind: Schema.Literal<"tag">;
            readonly tagId: Schema.refine<import("../../types/src/index.js").Uuid<import("../../db/src/index.js").Tag>, Schema.String>;
        }>]>>>;
        readonly overrunMs: Schema.optionalKey<Schema.NullishOr<Schema.Int>>;
        readonly hostName: Schema.optionalKey<Schema.NullishOr<Schema.String>>;
        readonly hostEmail: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Email, Schema.String>>>;
        readonly scheduledBlocks: Schema.Int;
        readonly tags: Schema.$Array<Schema.NonEmptyString>;
    }>;
    key: "id";
    sortable: readonly ["name", "createdAt", "updatedAt"];
    relations: {
        readonly host: import("./list-resource.js").Relation<"hostId", Schema.Struct<{
            readonly id: Schema.refine<import("../../types/src/index.js").MemberId, Schema.String>;
            readonly name: Schema.String;
            readonly email: Schema.refine<import("../../types/src/index.js").Email, Schema.String>;
            readonly displayName: Schema.optionalKey<Schema.NullishOr<Schema.String>>;
        }>>;
        readonly backupPlaylist: import("./list-resource.js").Relation<"backupPlaylistId", Schema.Struct<{
            readonly createdAt: Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>;
            readonly updatedAt: Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>;
            readonly deletedAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>>>;
            readonly id: Schema.refine<import("../../types/src/index.js").Uuid<import("../../db/src/index.js").Playlist>, Schema.String>;
            readonly name: Schema.NonEmptyString;
            readonly description: Schema.optionalKey<Schema.NullishOr<Schema.String>>;
            readonly showId: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Uuid<import("../../db/src/index.js").Show>, Schema.String>>>;
            readonly ownerName: Schema.optionalKey<Schema.NullishOr<Schema.String>>;
            readonly entryCount: Schema.Int;
            readonly ruleCount: Schema.Int;
            readonly totalDurationMs: Schema.Int;
            readonly tags: Schema.$Array<Schema.NonEmptyString>;
        }>>;
    };
    fields: readonly ("backupPlaylistId" | "createdAt" | "deletedAt" | "description" | "hostAlias" | "hostEmail" | "hostId" | "hostName" | "id" | "intro" | "name" | "overrunMs" | "recording" | "scheduledBlocks" | "stationId" | "tags" | "updatedAt")[];
    full: Schema.Struct<{
        readonly createdAt: Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>;
        readonly updatedAt: Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>;
        readonly deletedAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>>>;
        readonly id: Schema.refine<import("../../types/src/index.js").Uuid<import("../../db/src/index.js").Show>, Schema.String>;
        readonly stationId: Schema.refine<import("../../types/src/index.js").Uuid<import("../../db/src/index.js").Station>, Schema.String>;
        readonly hostId: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").MemberId, Schema.String>>>;
        readonly name: Schema.NonEmptyString;
        readonly description: Schema.optionalKey<Schema.NullishOr<Schema.String>>;
        readonly hostAlias: Schema.optionalKey<Schema.NullishOr<Schema.String>>;
        readonly backupPlaylistId: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Uuid<import("../../db/src/index.js").Playlist>, Schema.String>>>;
        readonly recording: Schema.optionalKey<Schema.NullishOr<Schema.Boolean>>;
        readonly intro: Schema.optionalKey<Schema.NullishOr<Schema.Union<readonly [Schema.Struct<{
            readonly kind: Schema.Literal<"none">;
        }>, Schema.Struct<{
            readonly kind: Schema.Literal<"track">;
            readonly trackId: Schema.refine<import("../../types/src/index.js").Uuid<import("../../db/src/index.js").Track>, Schema.String>;
        }>, Schema.Struct<{
            readonly kind: Schema.Literal<"tag">;
            readonly tagId: Schema.refine<import("../../types/src/index.js").Uuid<import("../../db/src/index.js").Tag>, Schema.String>;
        }>]>>>;
        readonly overrunMs: Schema.optionalKey<Schema.NullishOr<Schema.Int>>;
        readonly hostName: Schema.optionalKey<Schema.NullishOr<Schema.String>>;
        readonly hostEmail: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Email, Schema.String>>>;
        readonly scheduledBlocks: Schema.Int;
        readonly tags: Schema.$Array<Schema.NonEmptyString>;
        readonly host: Schema.optionalKey<Schema.NullOr<Schema.Struct<{
            readonly id: Schema.refine<import("../../types/src/index.js").MemberId, Schema.String>;
            readonly name: Schema.String;
            readonly email: Schema.refine<import("../../types/src/index.js").Email, Schema.String>;
            readonly displayName: Schema.optionalKey<Schema.NullishOr<Schema.String>>;
        }>>>;
        readonly backupPlaylist: Schema.optionalKey<Schema.NullOr<Schema.Struct<{
            readonly createdAt: Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>;
            readonly updatedAt: Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>;
            readonly deletedAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>>>;
            readonly id: Schema.refine<import("../../types/src/index.js").Uuid<import("../../db/src/index.js").Playlist>, Schema.String>;
            readonly name: Schema.NonEmptyString;
            readonly description: Schema.optionalKey<Schema.NullishOr<Schema.String>>;
            readonly showId: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Uuid<import("../../db/src/index.js").Show>, Schema.String>>>;
            readonly ownerName: Schema.optionalKey<Schema.NullishOr<Schema.String>>;
            readonly entryCount: Schema.Int;
            readonly ruleCount: Schema.Int;
            readonly totalDurationMs: Schema.Int;
            readonly tags: Schema.$Array<Schema.NonEmptyString>;
        }>>>;
    }>;
    projected: Schema.Struct<{
        readonly id: Schema.refine<import("../../types/src/index.js").Uuid<import("../../db/src/index.js").Show>, Schema.String>;
    } & import("./list-resource.js").OptionalFields<{
        readonly createdAt: Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>;
        readonly updatedAt: Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>;
        readonly deletedAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>>>;
        readonly stationId: Schema.refine<import("../../types/src/index.js").Uuid<import("../../db/src/index.js").Station>, Schema.String>;
        readonly hostId: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").MemberId, Schema.String>>>;
        readonly name: Schema.NonEmptyString;
        readonly description: Schema.optionalKey<Schema.NullishOr<Schema.String>>;
        readonly hostAlias: Schema.optionalKey<Schema.NullishOr<Schema.String>>;
        readonly backupPlaylistId: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Uuid<import("../../db/src/index.js").Playlist>, Schema.String>>>;
        readonly recording: Schema.optionalKey<Schema.NullishOr<Schema.Boolean>>;
        readonly intro: Schema.optionalKey<Schema.NullishOr<Schema.Union<readonly [Schema.Struct<{
            readonly kind: Schema.Literal<"none">;
        }>, Schema.Struct<{
            readonly kind: Schema.Literal<"track">;
            readonly trackId: Schema.refine<import("../../types/src/index.js").Uuid<import("../../db/src/index.js").Track>, Schema.String>;
        }>, Schema.Struct<{
            readonly kind: Schema.Literal<"tag">;
            readonly tagId: Schema.refine<import("../../types/src/index.js").Uuid<import("../../db/src/index.js").Tag>, Schema.String>;
        }>]>>>;
        readonly overrunMs: Schema.optionalKey<Schema.NullishOr<Schema.Int>>;
        readonly hostName: Schema.optionalKey<Schema.NullishOr<Schema.String>>;
        readonly hostEmail: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Email, Schema.String>>>;
        readonly scheduledBlocks: Schema.Int;
        readonly tags: Schema.$Array<Schema.NonEmptyString>;
    }> & import("./list-resource.js").RelationFields<{
        readonly host: import("./list-resource.js").Relation<"hostId", Schema.Struct<{
            readonly id: Schema.refine<import("../../types/src/index.js").MemberId, Schema.String>;
            readonly name: Schema.String;
            readonly email: Schema.refine<import("../../types/src/index.js").Email, Schema.String>;
            readonly displayName: Schema.optionalKey<Schema.NullishOr<Schema.String>>;
        }>>;
        readonly backupPlaylist: import("./list-resource.js").Relation<"backupPlaylistId", Schema.Struct<{
            readonly createdAt: Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>;
            readonly updatedAt: Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>;
            readonly deletedAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>>>;
            readonly id: Schema.refine<import("../../types/src/index.js").Uuid<import("../../db/src/index.js").Playlist>, Schema.String>;
            readonly name: Schema.NonEmptyString;
            readonly description: Schema.optionalKey<Schema.NullishOr<Schema.String>>;
            readonly showId: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Uuid<import("../../db/src/index.js").Show>, Schema.String>>>;
            readonly ownerName: Schema.optionalKey<Schema.NullishOr<Schema.String>>;
            readonly entryCount: Schema.Int;
            readonly ruleCount: Schema.Int;
            readonly totalDurationMs: Schema.Int;
            readonly tags: Schema.$Array<Schema.NonEmptyString>;
        }>>;
    }>>;
    listQuery: {
        sort: Schema.optional<Schema.refine<readonly import("./list-resource.js").SortKey<"createdAt" | "name" | "updatedAt">[], Schema.decodeTo<Schema.$Array<Schema.String>, Schema.Union<readonly [Schema.String, Schema.$Array<Schema.String>]>, never, never>>>;
        expand: Schema.optional<Schema.refine<readonly ("backupPlaylist" | "host")[], Schema.decodeTo<Schema.$Array<Schema.String>, Schema.Union<readonly [Schema.String, Schema.$Array<Schema.String>]>, never, never>>>;
        fields: Schema.optional<Schema.refine<readonly ("backupPlaylistId" | "createdAt" | "deletedAt" | "description" | "hostAlias" | "hostEmail" | "hostId" | "hostName" | "id" | "intro" | "name" | "overrunMs" | "recording" | "scheduledBlocks" | "stationId" | "tags" | "updatedAt")[], Schema.decodeTo<Schema.$Array<Schema.String>, Schema.Union<readonly [Schema.String, Schema.$Array<Schema.String>]>, never, never>>>;
    };
    extras: {
        sortable: readonly ["name", "createdAt", "updatedAt"];
        expandable: ("backupPlaylist" | "host")[];
        selectable: readonly ("backupPlaylistId" | "createdAt" | "deletedAt" | "description" | "hostAlias" | "hostEmail" | "hostId" | "hostName" | "id" | "intro" | "name" | "overrunMs" | "recording" | "scheduledBlocks" | "stationId" | "tags" | "updatedAt")[];
    };
    query: {
        limit: Schema.optional<Schema.decodeTo<Schema.Number, Schema.String, never, never>>;
        cursor: Schema.optional<Schema.refine<import("../../types/src/index.js").PageCursor, Schema.String>>;
        q: Schema.optional<Schema.String>;
        sort: Schema.optional<Schema.refine<readonly import("./list-resource.js").SortKey<"createdAt" | "name" | "updatedAt">[], Schema.decodeTo<Schema.$Array<Schema.String>, Schema.Union<readonly [Schema.String, Schema.$Array<Schema.String>]>, never, never>>>;
        expand: Schema.optional<Schema.refine<readonly ("backupPlaylist" | "host")[], Schema.decodeTo<Schema.$Array<Schema.String>, Schema.Union<readonly [Schema.String, Schema.$Array<Schema.String>]>, never, never>>>;
        fields: Schema.optional<Schema.refine<readonly ("backupPlaylistId" | "createdAt" | "deletedAt" | "description" | "hostAlias" | "hostEmail" | "hostId" | "hostName" | "id" | "intro" | "name" | "overrunMs" | "recording" | "scheduledBlocks" | "stationId" | "tags" | "updatedAt")[], Schema.decodeTo<Schema.$Array<Schema.String>, Schema.Union<readonly [Schema.String, Schema.$Array<Schema.String>]>, never, never>>>;
    };
    success: Schema.Union<readonly [Schema.Struct<{
        readonly items: Schema.$Array<Schema.Struct<{
            readonly id: Schema.refine<import("../../types/src/index.js").Uuid<import("../../db/src/index.js").Show>, Schema.String>;
        } & import("./list-resource.js").OptionalFields<{
            readonly createdAt: Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>;
            readonly updatedAt: Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>;
            readonly deletedAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>>>;
            readonly stationId: Schema.refine<import("../../types/src/index.js").Uuid<import("../../db/src/index.js").Station>, Schema.String>;
            readonly hostId: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").MemberId, Schema.String>>>;
            readonly name: Schema.NonEmptyString;
            readonly description: Schema.optionalKey<Schema.NullishOr<Schema.String>>;
            readonly hostAlias: Schema.optionalKey<Schema.NullishOr<Schema.String>>;
            readonly backupPlaylistId: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Uuid<import("../../db/src/index.js").Playlist>, Schema.String>>>;
            readonly recording: Schema.optionalKey<Schema.NullishOr<Schema.Boolean>>;
            readonly intro: Schema.optionalKey<Schema.NullishOr<Schema.Union<readonly [Schema.Struct<{
                readonly kind: Schema.Literal<"none">;
            }>, Schema.Struct<{
                readonly kind: Schema.Literal<"track">;
                readonly trackId: Schema.refine<import("../../types/src/index.js").Uuid<import("../../db/src/index.js").Track>, Schema.String>;
            }>, Schema.Struct<{
                readonly kind: Schema.Literal<"tag">;
                readonly tagId: Schema.refine<import("../../types/src/index.js").Uuid<import("../../db/src/index.js").Tag>, Schema.String>;
            }>]>>>;
            readonly overrunMs: Schema.optionalKey<Schema.NullishOr<Schema.Int>>;
            readonly hostName: Schema.optionalKey<Schema.NullishOr<Schema.String>>;
            readonly hostEmail: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Email, Schema.String>>>;
            readonly scheduledBlocks: Schema.Int;
            readonly tags: Schema.$Array<Schema.NonEmptyString>;
        }> & import("./list-resource.js").RelationFields<{
            readonly host: import("./list-resource.js").Relation<"hostId", Schema.Struct<{
                readonly id: Schema.refine<import("../../types/src/index.js").MemberId, Schema.String>;
                readonly name: Schema.String;
                readonly email: Schema.refine<import("../../types/src/index.js").Email, Schema.String>;
                readonly displayName: Schema.optionalKey<Schema.NullishOr<Schema.String>>;
            }>>;
            readonly backupPlaylist: import("./list-resource.js").Relation<"backupPlaylistId", Schema.Struct<{
                readonly createdAt: Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>;
                readonly updatedAt: Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>;
                readonly deletedAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>>>;
                readonly id: Schema.refine<import("../../types/src/index.js").Uuid<import("../../db/src/index.js").Playlist>, Schema.String>;
                readonly name: Schema.NonEmptyString;
                readonly description: Schema.optionalKey<Schema.NullishOr<Schema.String>>;
                readonly showId: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Uuid<import("../../db/src/index.js").Show>, Schema.String>>>;
                readonly ownerName: Schema.optionalKey<Schema.NullishOr<Schema.String>>;
                readonly entryCount: Schema.Int;
                readonly ruleCount: Schema.Int;
                readonly totalDurationMs: Schema.Int;
                readonly tags: Schema.$Array<Schema.NonEmptyString>;
            }>>;
        }>>>;
        readonly nextCursor: Schema.NullOr<Schema.refine<import("../../types/src/index.js").PageCursor, Schema.String>>;
        readonly fields: Schema.$Array<Schema.Literals<readonly ("backupPlaylistId" | "createdAt" | "deletedAt" | "description" | "hostAlias" | "hostEmail" | "hostId" | "hostName" | "id" | "intro" | "name" | "overrunMs" | "recording" | "scheduledBlocks" | "stationId" | "tags" | "updatedAt")[]>>;
    }>, Schema.Struct<{
        readonly items: Schema.$Array<Schema.Struct<{
            readonly createdAt: Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>;
            readonly updatedAt: Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>;
            readonly deletedAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>>>;
            readonly id: Schema.refine<import("../../types/src/index.js").Uuid<import("../../db/src/index.js").Show>, Schema.String>;
            readonly stationId: Schema.refine<import("../../types/src/index.js").Uuid<import("../../db/src/index.js").Station>, Schema.String>;
            readonly hostId: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").MemberId, Schema.String>>>;
            readonly name: Schema.NonEmptyString;
            readonly description: Schema.optionalKey<Schema.NullishOr<Schema.String>>;
            readonly hostAlias: Schema.optionalKey<Schema.NullishOr<Schema.String>>;
            readonly backupPlaylistId: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Uuid<import("../../db/src/index.js").Playlist>, Schema.String>>>;
            readonly recording: Schema.optionalKey<Schema.NullishOr<Schema.Boolean>>;
            readonly intro: Schema.optionalKey<Schema.NullishOr<Schema.Union<readonly [Schema.Struct<{
                readonly kind: Schema.Literal<"none">;
            }>, Schema.Struct<{
                readonly kind: Schema.Literal<"track">;
                readonly trackId: Schema.refine<import("../../types/src/index.js").Uuid<import("../../db/src/index.js").Track>, Schema.String>;
            }>, Schema.Struct<{
                readonly kind: Schema.Literal<"tag">;
                readonly tagId: Schema.refine<import("../../types/src/index.js").Uuid<import("../../db/src/index.js").Tag>, Schema.String>;
            }>]>>>;
            readonly overrunMs: Schema.optionalKey<Schema.NullishOr<Schema.Int>>;
            readonly hostName: Schema.optionalKey<Schema.NullishOr<Schema.String>>;
            readonly hostEmail: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Email, Schema.String>>>;
            readonly scheduledBlocks: Schema.Int;
            readonly tags: Schema.$Array<Schema.NonEmptyString>;
            readonly host: Schema.optionalKey<Schema.NullOr<Schema.Struct<{
                readonly id: Schema.refine<import("../../types/src/index.js").MemberId, Schema.String>;
                readonly name: Schema.String;
                readonly email: Schema.refine<import("../../types/src/index.js").Email, Schema.String>;
                readonly displayName: Schema.optionalKey<Schema.NullishOr<Schema.String>>;
            }>>>;
            readonly backupPlaylist: Schema.optionalKey<Schema.NullOr<Schema.Struct<{
                readonly createdAt: Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>;
                readonly updatedAt: Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>;
                readonly deletedAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>>>;
                readonly id: Schema.refine<import("../../types/src/index.js").Uuid<import("../../db/src/index.js").Playlist>, Schema.String>;
                readonly name: Schema.NonEmptyString;
                readonly description: Schema.optionalKey<Schema.NullishOr<Schema.String>>;
                readonly showId: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Uuid<import("../../db/src/index.js").Show>, Schema.String>>>;
                readonly ownerName: Schema.optionalKey<Schema.NullishOr<Schema.String>>;
                readonly entryCount: Schema.Int;
                readonly ruleCount: Schema.Int;
                readonly totalDurationMs: Schema.Int;
                readonly tags: Schema.$Array<Schema.NonEmptyString>;
            }>>>;
        }>>;
        readonly nextCursor: Schema.NullOr<Schema.refine<import("../../types/src/index.js").PageCursor, Schema.String>>;
    }>]>;
};
export declare const airingsResource: {
    name: string;
    item: Schema.Struct<{
        readonly createdAt: Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>;
        readonly updatedAt: Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>;
        readonly deletedAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>>>;
        readonly id: Schema.refine<import("../../types/src/index.js").Uuid<import("../../db/src/index.js").Airing>, Schema.String>;
        readonly stationId: Schema.refine<import("../../types/src/index.js").Uuid<import("../../db/src/index.js").Station>, Schema.String>;
        readonly showId: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Uuid<import("../../db/src/index.js").Show>, Schema.String>>>;
        readonly scheduleEntryId: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Uuid<import("../../db/src/index.js").ScheduleEntry>, Schema.String>>>;
        readonly startedAt: Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>;
        readonly endedAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>>>;
        readonly filledBy: Schema.Literals<readonly ["live", "backup"]>;
    }>;
    key: "id";
    sortable: readonly ["startedAt", "createdAt"];
    relations: {
        readonly scheduleEntry: import("./list-resource.js").Relation<"scheduleEntryId", Schema.Struct<{
            readonly createdAt: Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>;
            readonly updatedAt: Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>;
            readonly deletedAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>>>;
            readonly id: Schema.refine<import("../../types/src/index.js").Uuid<import("../../db/src/index.js").ScheduleEntry>, Schema.String>;
            readonly stationId: Schema.refine<import("../../types/src/index.js").Uuid<import("../../db/src/index.js").Station>, Schema.String>;
            readonly kind: Schema.Literals<readonly ["default", "window"]>;
            readonly source: Schema.Literals<readonly ["show", "tape", "playlist", "relay"]>;
            readonly showId: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Uuid<import("../../db/src/index.js").Show>, Schema.String>>>;
            readonly tapeId: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Uuid<import("../../db/src/index.js").Tape>, Schema.String>>>;
            readonly playlistId: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Uuid<import("../../db/src/index.js").Playlist>, Schema.String>>>;
            readonly relayUrl: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Url, Schema.String>>>;
            readonly startMinute: Schema.optionalKey<Schema.NullishOr<Schema.Int>>;
            readonly endMinute: Schema.optionalKey<Schema.NullishOr<Schema.Int>>;
            readonly weekdayMask: Schema.optionalKey<Schema.NullishOr<Schema.Int>>;
            readonly effectiveFrom: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../db/src/index.js").CalendarDate, Schema.String>>>;
            readonly effectiveUntil: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../db/src/index.js").CalendarDate, Schema.String>>>;
            readonly recurrenceInterval: Schema.optionalKey<Schema.NullishOr<Schema.Int>>;
            readonly weekdayOrdinal: Schema.optionalKey<Schema.NullishOr<Schema.Literals<readonly [1, 2, 3, 4, 5, -1]>>>;
            readonly priority: Schema.Int;
        }>>;
    };
    fields: readonly ("createdAt" | "deletedAt" | "endedAt" | "filledBy" | "id" | "scheduleEntryId" | "showId" | "startedAt" | "stationId" | "updatedAt")[];
    full: Schema.Struct<{
        readonly createdAt: Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>;
        readonly updatedAt: Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>;
        readonly deletedAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>>>;
        readonly id: Schema.refine<import("../../types/src/index.js").Uuid<import("../../db/src/index.js").Airing>, Schema.String>;
        readonly stationId: Schema.refine<import("../../types/src/index.js").Uuid<import("../../db/src/index.js").Station>, Schema.String>;
        readonly showId: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Uuid<import("../../db/src/index.js").Show>, Schema.String>>>;
        readonly scheduleEntryId: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Uuid<import("../../db/src/index.js").ScheduleEntry>, Schema.String>>>;
        readonly startedAt: Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>;
        readonly endedAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>>>;
        readonly filledBy: Schema.Literals<readonly ["live", "backup"]>;
        readonly scheduleEntry: Schema.optionalKey<Schema.NullOr<Schema.Struct<{
            readonly createdAt: Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>;
            readonly updatedAt: Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>;
            readonly deletedAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>>>;
            readonly id: Schema.refine<import("../../types/src/index.js").Uuid<import("../../db/src/index.js").ScheduleEntry>, Schema.String>;
            readonly stationId: Schema.refine<import("../../types/src/index.js").Uuid<import("../../db/src/index.js").Station>, Schema.String>;
            readonly kind: Schema.Literals<readonly ["default", "window"]>;
            readonly source: Schema.Literals<readonly ["show", "tape", "playlist", "relay"]>;
            readonly showId: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Uuid<import("../../db/src/index.js").Show>, Schema.String>>>;
            readonly tapeId: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Uuid<import("../../db/src/index.js").Tape>, Schema.String>>>;
            readonly playlistId: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Uuid<import("../../db/src/index.js").Playlist>, Schema.String>>>;
            readonly relayUrl: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Url, Schema.String>>>;
            readonly startMinute: Schema.optionalKey<Schema.NullishOr<Schema.Int>>;
            readonly endMinute: Schema.optionalKey<Schema.NullishOr<Schema.Int>>;
            readonly weekdayMask: Schema.optionalKey<Schema.NullishOr<Schema.Int>>;
            readonly effectiveFrom: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../db/src/index.js").CalendarDate, Schema.String>>>;
            readonly effectiveUntil: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../db/src/index.js").CalendarDate, Schema.String>>>;
            readonly recurrenceInterval: Schema.optionalKey<Schema.NullishOr<Schema.Int>>;
            readonly weekdayOrdinal: Schema.optionalKey<Schema.NullishOr<Schema.Literals<readonly [1, 2, 3, 4, 5, -1]>>>;
            readonly priority: Schema.Int;
        }>>>;
    }>;
    projected: Schema.Struct<{
        readonly id: Schema.refine<import("../../types/src/index.js").Uuid<import("../../db/src/index.js").Airing>, Schema.String>;
    } & import("./list-resource.js").OptionalFields<{
        readonly createdAt: Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>;
        readonly updatedAt: Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>;
        readonly deletedAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>>>;
        readonly stationId: Schema.refine<import("../../types/src/index.js").Uuid<import("../../db/src/index.js").Station>, Schema.String>;
        readonly showId: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Uuid<import("../../db/src/index.js").Show>, Schema.String>>>;
        readonly scheduleEntryId: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Uuid<import("../../db/src/index.js").ScheduleEntry>, Schema.String>>>;
        readonly startedAt: Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>;
        readonly endedAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>>>;
        readonly filledBy: Schema.Literals<readonly ["live", "backup"]>;
    }> & import("./list-resource.js").RelationFields<{
        readonly scheduleEntry: import("./list-resource.js").Relation<"scheduleEntryId", Schema.Struct<{
            readonly createdAt: Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>;
            readonly updatedAt: Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>;
            readonly deletedAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>>>;
            readonly id: Schema.refine<import("../../types/src/index.js").Uuid<import("../../db/src/index.js").ScheduleEntry>, Schema.String>;
            readonly stationId: Schema.refine<import("../../types/src/index.js").Uuid<import("../../db/src/index.js").Station>, Schema.String>;
            readonly kind: Schema.Literals<readonly ["default", "window"]>;
            readonly source: Schema.Literals<readonly ["show", "tape", "playlist", "relay"]>;
            readonly showId: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Uuid<import("../../db/src/index.js").Show>, Schema.String>>>;
            readonly tapeId: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Uuid<import("../../db/src/index.js").Tape>, Schema.String>>>;
            readonly playlistId: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Uuid<import("../../db/src/index.js").Playlist>, Schema.String>>>;
            readonly relayUrl: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Url, Schema.String>>>;
            readonly startMinute: Schema.optionalKey<Schema.NullishOr<Schema.Int>>;
            readonly endMinute: Schema.optionalKey<Schema.NullishOr<Schema.Int>>;
            readonly weekdayMask: Schema.optionalKey<Schema.NullishOr<Schema.Int>>;
            readonly effectiveFrom: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../db/src/index.js").CalendarDate, Schema.String>>>;
            readonly effectiveUntil: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../db/src/index.js").CalendarDate, Schema.String>>>;
            readonly recurrenceInterval: Schema.optionalKey<Schema.NullishOr<Schema.Int>>;
            readonly weekdayOrdinal: Schema.optionalKey<Schema.NullishOr<Schema.Literals<readonly [1, 2, 3, 4, 5, -1]>>>;
            readonly priority: Schema.Int;
        }>>;
    }>>;
    listQuery: {
        sort: Schema.optional<Schema.refine<readonly import("./list-resource.js").SortKey<"createdAt" | "startedAt">[], Schema.decodeTo<Schema.$Array<Schema.String>, Schema.Union<readonly [Schema.String, Schema.$Array<Schema.String>]>, never, never>>>;
        expand: Schema.optional<Schema.refine<readonly "scheduleEntry"[], Schema.decodeTo<Schema.$Array<Schema.String>, Schema.Union<readonly [Schema.String, Schema.$Array<Schema.String>]>, never, never>>>;
        fields: Schema.optional<Schema.refine<readonly ("createdAt" | "deletedAt" | "endedAt" | "filledBy" | "id" | "scheduleEntryId" | "showId" | "startedAt" | "stationId" | "updatedAt")[], Schema.decodeTo<Schema.$Array<Schema.String>, Schema.Union<readonly [Schema.String, Schema.$Array<Schema.String>]>, never, never>>>;
    };
    extras: {
        sortable: readonly ["startedAt", "createdAt"];
        expandable: "scheduleEntry"[];
        selectable: readonly ("createdAt" | "deletedAt" | "endedAt" | "filledBy" | "id" | "scheduleEntryId" | "showId" | "startedAt" | "stationId" | "updatedAt")[];
    };
    query: {
        limit: Schema.optional<Schema.decodeTo<Schema.Number, Schema.String, never, never>>;
        cursor: Schema.optional<Schema.refine<import("../../types/src/index.js").PageCursor, Schema.String>>;
        q: Schema.optional<Schema.String>;
        sort: Schema.optional<Schema.refine<readonly import("./list-resource.js").SortKey<"createdAt" | "startedAt">[], Schema.decodeTo<Schema.$Array<Schema.String>, Schema.Union<readonly [Schema.String, Schema.$Array<Schema.String>]>, never, never>>>;
        expand: Schema.optional<Schema.refine<readonly "scheduleEntry"[], Schema.decodeTo<Schema.$Array<Schema.String>, Schema.Union<readonly [Schema.String, Schema.$Array<Schema.String>]>, never, never>>>;
        fields: Schema.optional<Schema.refine<readonly ("createdAt" | "deletedAt" | "endedAt" | "filledBy" | "id" | "scheduleEntryId" | "showId" | "startedAt" | "stationId" | "updatedAt")[], Schema.decodeTo<Schema.$Array<Schema.String>, Schema.Union<readonly [Schema.String, Schema.$Array<Schema.String>]>, never, never>>>;
    };
    success: Schema.Union<readonly [Schema.Struct<{
        readonly items: Schema.$Array<Schema.Struct<{
            readonly id: Schema.refine<import("../../types/src/index.js").Uuid<import("../../db/src/index.js").Airing>, Schema.String>;
        } & import("./list-resource.js").OptionalFields<{
            readonly createdAt: Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>;
            readonly updatedAt: Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>;
            readonly deletedAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>>>;
            readonly stationId: Schema.refine<import("../../types/src/index.js").Uuid<import("../../db/src/index.js").Station>, Schema.String>;
            readonly showId: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Uuid<import("../../db/src/index.js").Show>, Schema.String>>>;
            readonly scheduleEntryId: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Uuid<import("../../db/src/index.js").ScheduleEntry>, Schema.String>>>;
            readonly startedAt: Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>;
            readonly endedAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>>>;
            readonly filledBy: Schema.Literals<readonly ["live", "backup"]>;
        }> & import("./list-resource.js").RelationFields<{
            readonly scheduleEntry: import("./list-resource.js").Relation<"scheduleEntryId", Schema.Struct<{
                readonly createdAt: Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>;
                readonly updatedAt: Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>;
                readonly deletedAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>>>;
                readonly id: Schema.refine<import("../../types/src/index.js").Uuid<import("../../db/src/index.js").ScheduleEntry>, Schema.String>;
                readonly stationId: Schema.refine<import("../../types/src/index.js").Uuid<import("../../db/src/index.js").Station>, Schema.String>;
                readonly kind: Schema.Literals<readonly ["default", "window"]>;
                readonly source: Schema.Literals<readonly ["show", "tape", "playlist", "relay"]>;
                readonly showId: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Uuid<import("../../db/src/index.js").Show>, Schema.String>>>;
                readonly tapeId: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Uuid<import("../../db/src/index.js").Tape>, Schema.String>>>;
                readonly playlistId: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Uuid<import("../../db/src/index.js").Playlist>, Schema.String>>>;
                readonly relayUrl: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Url, Schema.String>>>;
                readonly startMinute: Schema.optionalKey<Schema.NullishOr<Schema.Int>>;
                readonly endMinute: Schema.optionalKey<Schema.NullishOr<Schema.Int>>;
                readonly weekdayMask: Schema.optionalKey<Schema.NullishOr<Schema.Int>>;
                readonly effectiveFrom: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../db/src/index.js").CalendarDate, Schema.String>>>;
                readonly effectiveUntil: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../db/src/index.js").CalendarDate, Schema.String>>>;
                readonly recurrenceInterval: Schema.optionalKey<Schema.NullishOr<Schema.Int>>;
                readonly weekdayOrdinal: Schema.optionalKey<Schema.NullishOr<Schema.Literals<readonly [1, 2, 3, 4, 5, -1]>>>;
                readonly priority: Schema.Int;
            }>>;
        }>>>;
        readonly nextCursor: Schema.NullOr<Schema.refine<import("../../types/src/index.js").PageCursor, Schema.String>>;
        readonly fields: Schema.$Array<Schema.Literals<readonly ("createdAt" | "deletedAt" | "endedAt" | "filledBy" | "id" | "scheduleEntryId" | "showId" | "startedAt" | "stationId" | "updatedAt")[]>>;
    }>, Schema.Struct<{
        readonly items: Schema.$Array<Schema.Struct<{
            readonly createdAt: Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>;
            readonly updatedAt: Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>;
            readonly deletedAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>>>;
            readonly id: Schema.refine<import("../../types/src/index.js").Uuid<import("../../db/src/index.js").Airing>, Schema.String>;
            readonly stationId: Schema.refine<import("../../types/src/index.js").Uuid<import("../../db/src/index.js").Station>, Schema.String>;
            readonly showId: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Uuid<import("../../db/src/index.js").Show>, Schema.String>>>;
            readonly scheduleEntryId: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Uuid<import("../../db/src/index.js").ScheduleEntry>, Schema.String>>>;
            readonly startedAt: Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>;
            readonly endedAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>>>;
            readonly filledBy: Schema.Literals<readonly ["live", "backup"]>;
            readonly scheduleEntry: Schema.optionalKey<Schema.NullOr<Schema.Struct<{
                readonly createdAt: Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>;
                readonly updatedAt: Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>;
                readonly deletedAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>>>;
                readonly id: Schema.refine<import("../../types/src/index.js").Uuid<import("../../db/src/index.js").ScheduleEntry>, Schema.String>;
                readonly stationId: Schema.refine<import("../../types/src/index.js").Uuid<import("../../db/src/index.js").Station>, Schema.String>;
                readonly kind: Schema.Literals<readonly ["default", "window"]>;
                readonly source: Schema.Literals<readonly ["show", "tape", "playlist", "relay"]>;
                readonly showId: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Uuid<import("../../db/src/index.js").Show>, Schema.String>>>;
                readonly tapeId: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Uuid<import("../../db/src/index.js").Tape>, Schema.String>>>;
                readonly playlistId: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Uuid<import("../../db/src/index.js").Playlist>, Schema.String>>>;
                readonly relayUrl: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Url, Schema.String>>>;
                readonly startMinute: Schema.optionalKey<Schema.NullishOr<Schema.Int>>;
                readonly endMinute: Schema.optionalKey<Schema.NullishOr<Schema.Int>>;
                readonly weekdayMask: Schema.optionalKey<Schema.NullishOr<Schema.Int>>;
                readonly effectiveFrom: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../db/src/index.js").CalendarDate, Schema.String>>>;
                readonly effectiveUntil: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../db/src/index.js").CalendarDate, Schema.String>>>;
                readonly recurrenceInterval: Schema.optionalKey<Schema.NullishOr<Schema.Int>>;
                readonly weekdayOrdinal: Schema.optionalKey<Schema.NullishOr<Schema.Literals<readonly [1, 2, 3, 4, 5, -1]>>>;
                readonly priority: Schema.Int;
            }>>>;
        }>>;
        readonly nextCursor: Schema.NullOr<Schema.refine<import("../../types/src/index.js").PageCursor, Schema.String>>;
    }>]>;
};
export declare const scheduleResource: {
    name: string;
    item: Schema.Struct<{
        readonly createdAt: Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>;
        readonly updatedAt: Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>;
        readonly deletedAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>>>;
        readonly id: Schema.refine<import("../../types/src/index.js").Uuid<import("../../db/src/index.js").ScheduleEntry>, Schema.String>;
        readonly stationId: Schema.refine<import("../../types/src/index.js").Uuid<import("../../db/src/index.js").Station>, Schema.String>;
        readonly kind: Schema.Literals<readonly ["default", "window"]>;
        readonly source: Schema.Literals<readonly ["show", "tape", "playlist", "relay"]>;
        readonly showId: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Uuid<import("../../db/src/index.js").Show>, Schema.String>>>;
        readonly tapeId: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Uuid<import("../../db/src/index.js").Tape>, Schema.String>>>;
        readonly playlistId: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Uuid<import("../../db/src/index.js").Playlist>, Schema.String>>>;
        readonly relayUrl: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Url, Schema.String>>>;
        readonly startMinute: Schema.optionalKey<Schema.NullishOr<Schema.Int>>;
        readonly endMinute: Schema.optionalKey<Schema.NullishOr<Schema.Int>>;
        readonly weekdayMask: Schema.optionalKey<Schema.NullishOr<Schema.Int>>;
        readonly effectiveFrom: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../db/src/index.js").CalendarDate, Schema.String>>>;
        readonly effectiveUntil: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../db/src/index.js").CalendarDate, Schema.String>>>;
        readonly recurrenceInterval: Schema.optionalKey<Schema.NullishOr<Schema.Int>>;
        readonly weekdayOrdinal: Schema.optionalKey<Schema.NullishOr<Schema.Literals<readonly [1, 2, 3, 4, 5, -1]>>>;
        readonly priority: Schema.Int;
    }>;
    key: "id";
    sortable: readonly ["priority", "startMinute", "createdAt", "updatedAt"];
    relations: {
        readonly show: import("./list-resource.js").Relation<"showId", Schema.Struct<{
            readonly createdAt: Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>;
            readonly updatedAt: Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>;
            readonly deletedAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>>>;
            readonly id: Schema.refine<import("../../types/src/index.js").Uuid<import("../../db/src/index.js").Show>, Schema.String>;
            readonly stationId: Schema.refine<import("../../types/src/index.js").Uuid<import("../../db/src/index.js").Station>, Schema.String>;
            readonly hostId: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").MemberId, Schema.String>>>;
            readonly name: Schema.NonEmptyString;
            readonly description: Schema.optionalKey<Schema.NullishOr<Schema.String>>;
            readonly hostAlias: Schema.optionalKey<Schema.NullishOr<Schema.String>>;
            readonly backupPlaylistId: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Uuid<import("../../db/src/index.js").Playlist>, Schema.String>>>;
            readonly recording: Schema.optionalKey<Schema.NullishOr<Schema.Boolean>>;
            readonly intro: Schema.optionalKey<Schema.NullishOr<Schema.Union<readonly [Schema.Struct<{
                readonly kind: Schema.Literal<"none">;
            }>, Schema.Struct<{
                readonly kind: Schema.Literal<"track">;
                readonly trackId: Schema.refine<import("../../types/src/index.js").Uuid<import("../../db/src/index.js").Track>, Schema.String>;
            }>, Schema.Struct<{
                readonly kind: Schema.Literal<"tag">;
                readonly tagId: Schema.refine<import("../../types/src/index.js").Uuid<import("../../db/src/index.js").Tag>, Schema.String>;
            }>]>>>;
            readonly overrunMs: Schema.optionalKey<Schema.NullishOr<Schema.Int>>;
            readonly hostName: Schema.optionalKey<Schema.NullishOr<Schema.String>>;
            readonly hostEmail: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Email, Schema.String>>>;
            readonly scheduledBlocks: Schema.Int;
            readonly tags: Schema.$Array<Schema.NonEmptyString>;
        }>>;
        readonly tape: import("./list-resource.js").Relation<"tapeId", Schema.Union<readonly [Schema.Struct<{
            readonly createdAt: Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>;
            readonly updatedAt: Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>;
            readonly deletedAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>>>;
            readonly id: Schema.refine<import("../../types/src/index.js").Uuid<import("../../db/src/index.js").Tape>, Schema.String>;
            readonly stationId: Schema.refine<import("../../types/src/index.js").Uuid<import("../../db/src/index.js").Station>, Schema.String>;
            readonly slug: Schema.refine<import("../../types/src/index.js").Slug<import("../../db/src/index.js").Tape>, Schema.String>;
            readonly title: Schema.NonEmptyString;
            readonly description: Schema.optionalKey<Schema.NullishOr<Schema.String>>;
            readonly durationMs: Schema.Int;
            readonly recordedAt: Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>;
            readonly publishedAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>>>;
            readonly hasAudio: Schema.decodeTo<Schema.Boolean, Schema.Number, never, never>;
            readonly airingId: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Uuid<import("../../db/src/index.js").Airing>, Schema.String>>>;
            readonly playCount: Schema.Int;
            readonly lastPlayedAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>>>;
            readonly purgedAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>>>;
            readonly kind: Schema.Literal<"file">;
            readonly objectKey: Schema.refine<import("../../types/src/index.js").ObjectKey, Schema.NonEmptyString>;
            readonly contentType: Schema.refine<import("../../types/src/index.js").MediaType, Schema.String>;
            readonly bytes: Schema.Int;
            readonly manifestKey: Schema.Null;
            readonly tags: Schema.$Array<Schema.NonEmptyString>;
            readonly showId: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Uuid<import("../../db/src/index.js").Show>, Schema.String>>>;
        }>, Schema.Struct<{
            readonly createdAt: Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>;
            readonly updatedAt: Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>;
            readonly deletedAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>>>;
            readonly id: Schema.refine<import("../../types/src/index.js").Uuid<import("../../db/src/index.js").Tape>, Schema.String>;
            readonly stationId: Schema.refine<import("../../types/src/index.js").Uuid<import("../../db/src/index.js").Station>, Schema.String>;
            readonly slug: Schema.refine<import("../../types/src/index.js").Slug<import("../../db/src/index.js").Tape>, Schema.String>;
            readonly title: Schema.NonEmptyString;
            readonly description: Schema.optionalKey<Schema.NullishOr<Schema.String>>;
            readonly durationMs: Schema.Int;
            readonly recordedAt: Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>;
            readonly publishedAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>>>;
            readonly hasAudio: Schema.decodeTo<Schema.Boolean, Schema.Number, never, never>;
            readonly airingId: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Uuid<import("../../db/src/index.js").Airing>, Schema.String>>>;
            readonly playCount: Schema.Int;
            readonly lastPlayedAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>>>;
            readonly purgedAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>>>;
            readonly kind: Schema.Literal<"manifest">;
            readonly objectKey: Schema.Null;
            readonly contentType: Schema.Null;
            readonly bytes: Schema.Null;
            readonly manifestKey: Schema.refine<import("../../types/src/index.js").ObjectKey, Schema.NonEmptyString>;
            readonly tags: Schema.$Array<Schema.NonEmptyString>;
            readonly showId: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Uuid<import("../../db/src/index.js").Show>, Schema.String>>>;
        }>]>>;
        readonly playlist: import("./list-resource.js").Relation<"playlistId", Schema.Struct<{
            readonly createdAt: Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>;
            readonly updatedAt: Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>;
            readonly deletedAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>>>;
            readonly id: Schema.refine<import("../../types/src/index.js").Uuid<import("../../db/src/index.js").Playlist>, Schema.String>;
            readonly name: Schema.NonEmptyString;
            readonly description: Schema.optionalKey<Schema.NullishOr<Schema.String>>;
            readonly showId: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Uuid<import("../../db/src/index.js").Show>, Schema.String>>>;
            readonly ownerName: Schema.optionalKey<Schema.NullishOr<Schema.String>>;
            readonly entryCount: Schema.Int;
            readonly ruleCount: Schema.Int;
            readonly totalDurationMs: Schema.Int;
            readonly tags: Schema.$Array<Schema.NonEmptyString>;
        }>>;
    };
    fields: readonly ("createdAt" | "deletedAt" | "effectiveFrom" | "effectiveUntil" | "endMinute" | "id" | "kind" | "playlistId" | "priority" | "recurrenceInterval" | "relayUrl" | "showId" | "source" | "startMinute" | "stationId" | "tapeId" | "updatedAt" | "weekdayMask" | "weekdayOrdinal")[];
    full: Schema.Struct<{
        readonly createdAt: Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>;
        readonly updatedAt: Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>;
        readonly deletedAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>>>;
        readonly id: Schema.refine<import("../../types/src/index.js").Uuid<import("../../db/src/index.js").ScheduleEntry>, Schema.String>;
        readonly stationId: Schema.refine<import("../../types/src/index.js").Uuid<import("../../db/src/index.js").Station>, Schema.String>;
        readonly kind: Schema.Literals<readonly ["default", "window"]>;
        readonly source: Schema.Literals<readonly ["show", "tape", "playlist", "relay"]>;
        readonly showId: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Uuid<import("../../db/src/index.js").Show>, Schema.String>>>;
        readonly tapeId: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Uuid<import("../../db/src/index.js").Tape>, Schema.String>>>;
        readonly playlistId: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Uuid<import("../../db/src/index.js").Playlist>, Schema.String>>>;
        readonly relayUrl: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Url, Schema.String>>>;
        readonly startMinute: Schema.optionalKey<Schema.NullishOr<Schema.Int>>;
        readonly endMinute: Schema.optionalKey<Schema.NullishOr<Schema.Int>>;
        readonly weekdayMask: Schema.optionalKey<Schema.NullishOr<Schema.Int>>;
        readonly effectiveFrom: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../db/src/index.js").CalendarDate, Schema.String>>>;
        readonly effectiveUntil: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../db/src/index.js").CalendarDate, Schema.String>>>;
        readonly recurrenceInterval: Schema.optionalKey<Schema.NullishOr<Schema.Int>>;
        readonly weekdayOrdinal: Schema.optionalKey<Schema.NullishOr<Schema.Literals<readonly [1, 2, 3, 4, 5, -1]>>>;
        readonly priority: Schema.Int;
        readonly show: Schema.optionalKey<Schema.NullOr<Schema.Struct<{
            readonly createdAt: Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>;
            readonly updatedAt: Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>;
            readonly deletedAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>>>;
            readonly id: Schema.refine<import("../../types/src/index.js").Uuid<import("../../db/src/index.js").Show>, Schema.String>;
            readonly stationId: Schema.refine<import("../../types/src/index.js").Uuid<import("../../db/src/index.js").Station>, Schema.String>;
            readonly hostId: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").MemberId, Schema.String>>>;
            readonly name: Schema.NonEmptyString;
            readonly description: Schema.optionalKey<Schema.NullishOr<Schema.String>>;
            readonly hostAlias: Schema.optionalKey<Schema.NullishOr<Schema.String>>;
            readonly backupPlaylistId: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Uuid<import("../../db/src/index.js").Playlist>, Schema.String>>>;
            readonly recording: Schema.optionalKey<Schema.NullishOr<Schema.Boolean>>;
            readonly intro: Schema.optionalKey<Schema.NullishOr<Schema.Union<readonly [Schema.Struct<{
                readonly kind: Schema.Literal<"none">;
            }>, Schema.Struct<{
                readonly kind: Schema.Literal<"track">;
                readonly trackId: Schema.refine<import("../../types/src/index.js").Uuid<import("../../db/src/index.js").Track>, Schema.String>;
            }>, Schema.Struct<{
                readonly kind: Schema.Literal<"tag">;
                readonly tagId: Schema.refine<import("../../types/src/index.js").Uuid<import("../../db/src/index.js").Tag>, Schema.String>;
            }>]>>>;
            readonly overrunMs: Schema.optionalKey<Schema.NullishOr<Schema.Int>>;
            readonly hostName: Schema.optionalKey<Schema.NullishOr<Schema.String>>;
            readonly hostEmail: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Email, Schema.String>>>;
            readonly scheduledBlocks: Schema.Int;
            readonly tags: Schema.$Array<Schema.NonEmptyString>;
        }>>>;
        readonly tape: Schema.optionalKey<Schema.NullOr<Schema.Union<readonly [Schema.Struct<{
            readonly createdAt: Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>;
            readonly updatedAt: Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>;
            readonly deletedAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>>>;
            readonly id: Schema.refine<import("../../types/src/index.js").Uuid<import("../../db/src/index.js").Tape>, Schema.String>;
            readonly stationId: Schema.refine<import("../../types/src/index.js").Uuid<import("../../db/src/index.js").Station>, Schema.String>;
            readonly slug: Schema.refine<import("../../types/src/index.js").Slug<import("../../db/src/index.js").Tape>, Schema.String>;
            readonly title: Schema.NonEmptyString;
            readonly description: Schema.optionalKey<Schema.NullishOr<Schema.String>>;
            readonly durationMs: Schema.Int;
            readonly recordedAt: Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>;
            readonly publishedAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>>>;
            readonly hasAudio: Schema.decodeTo<Schema.Boolean, Schema.Number, never, never>;
            readonly airingId: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Uuid<import("../../db/src/index.js").Airing>, Schema.String>>>;
            readonly playCount: Schema.Int;
            readonly lastPlayedAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>>>;
            readonly purgedAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>>>;
            readonly kind: Schema.Literal<"file">;
            readonly objectKey: Schema.refine<import("../../types/src/index.js").ObjectKey, Schema.NonEmptyString>;
            readonly contentType: Schema.refine<import("../../types/src/index.js").MediaType, Schema.String>;
            readonly bytes: Schema.Int;
            readonly manifestKey: Schema.Null;
            readonly tags: Schema.$Array<Schema.NonEmptyString>;
            readonly showId: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Uuid<import("../../db/src/index.js").Show>, Schema.String>>>;
        }>, Schema.Struct<{
            readonly createdAt: Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>;
            readonly updatedAt: Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>;
            readonly deletedAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>>>;
            readonly id: Schema.refine<import("../../types/src/index.js").Uuid<import("../../db/src/index.js").Tape>, Schema.String>;
            readonly stationId: Schema.refine<import("../../types/src/index.js").Uuid<import("../../db/src/index.js").Station>, Schema.String>;
            readonly slug: Schema.refine<import("../../types/src/index.js").Slug<import("../../db/src/index.js").Tape>, Schema.String>;
            readonly title: Schema.NonEmptyString;
            readonly description: Schema.optionalKey<Schema.NullishOr<Schema.String>>;
            readonly durationMs: Schema.Int;
            readonly recordedAt: Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>;
            readonly publishedAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>>>;
            readonly hasAudio: Schema.decodeTo<Schema.Boolean, Schema.Number, never, never>;
            readonly airingId: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Uuid<import("../../db/src/index.js").Airing>, Schema.String>>>;
            readonly playCount: Schema.Int;
            readonly lastPlayedAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>>>;
            readonly purgedAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>>>;
            readonly kind: Schema.Literal<"manifest">;
            readonly objectKey: Schema.Null;
            readonly contentType: Schema.Null;
            readonly bytes: Schema.Null;
            readonly manifestKey: Schema.refine<import("../../types/src/index.js").ObjectKey, Schema.NonEmptyString>;
            readonly tags: Schema.$Array<Schema.NonEmptyString>;
            readonly showId: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Uuid<import("../../db/src/index.js").Show>, Schema.String>>>;
        }>]>>>;
        readonly playlist: Schema.optionalKey<Schema.NullOr<Schema.Struct<{
            readonly createdAt: Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>;
            readonly updatedAt: Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>;
            readonly deletedAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>>>;
            readonly id: Schema.refine<import("../../types/src/index.js").Uuid<import("../../db/src/index.js").Playlist>, Schema.String>;
            readonly name: Schema.NonEmptyString;
            readonly description: Schema.optionalKey<Schema.NullishOr<Schema.String>>;
            readonly showId: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Uuid<import("../../db/src/index.js").Show>, Schema.String>>>;
            readonly ownerName: Schema.optionalKey<Schema.NullishOr<Schema.String>>;
            readonly entryCount: Schema.Int;
            readonly ruleCount: Schema.Int;
            readonly totalDurationMs: Schema.Int;
            readonly tags: Schema.$Array<Schema.NonEmptyString>;
        }>>>;
    }>;
    projected: Schema.Struct<{
        readonly id: Schema.refine<import("../../types/src/index.js").Uuid<import("../../db/src/index.js").ScheduleEntry>, Schema.String>;
    } & import("./list-resource.js").OptionalFields<{
        readonly createdAt: Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>;
        readonly updatedAt: Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>;
        readonly deletedAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>>>;
        readonly stationId: Schema.refine<import("../../types/src/index.js").Uuid<import("../../db/src/index.js").Station>, Schema.String>;
        readonly kind: Schema.Literals<readonly ["default", "window"]>;
        readonly source: Schema.Literals<readonly ["show", "tape", "playlist", "relay"]>;
        readonly showId: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Uuid<import("../../db/src/index.js").Show>, Schema.String>>>;
        readonly tapeId: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Uuid<import("../../db/src/index.js").Tape>, Schema.String>>>;
        readonly playlistId: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Uuid<import("../../db/src/index.js").Playlist>, Schema.String>>>;
        readonly relayUrl: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Url, Schema.String>>>;
        readonly startMinute: Schema.optionalKey<Schema.NullishOr<Schema.Int>>;
        readonly endMinute: Schema.optionalKey<Schema.NullishOr<Schema.Int>>;
        readonly weekdayMask: Schema.optionalKey<Schema.NullishOr<Schema.Int>>;
        readonly effectiveFrom: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../db/src/index.js").CalendarDate, Schema.String>>>;
        readonly effectiveUntil: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../db/src/index.js").CalendarDate, Schema.String>>>;
        readonly recurrenceInterval: Schema.optionalKey<Schema.NullishOr<Schema.Int>>;
        readonly weekdayOrdinal: Schema.optionalKey<Schema.NullishOr<Schema.Literals<readonly [1, 2, 3, 4, 5, -1]>>>;
        readonly priority: Schema.Int;
    }> & import("./list-resource.js").RelationFields<{
        readonly show: import("./list-resource.js").Relation<"showId", Schema.Struct<{
            readonly createdAt: Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>;
            readonly updatedAt: Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>;
            readonly deletedAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>>>;
            readonly id: Schema.refine<import("../../types/src/index.js").Uuid<import("../../db/src/index.js").Show>, Schema.String>;
            readonly stationId: Schema.refine<import("../../types/src/index.js").Uuid<import("../../db/src/index.js").Station>, Schema.String>;
            readonly hostId: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").MemberId, Schema.String>>>;
            readonly name: Schema.NonEmptyString;
            readonly description: Schema.optionalKey<Schema.NullishOr<Schema.String>>;
            readonly hostAlias: Schema.optionalKey<Schema.NullishOr<Schema.String>>;
            readonly backupPlaylistId: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Uuid<import("../../db/src/index.js").Playlist>, Schema.String>>>;
            readonly recording: Schema.optionalKey<Schema.NullishOr<Schema.Boolean>>;
            readonly intro: Schema.optionalKey<Schema.NullishOr<Schema.Union<readonly [Schema.Struct<{
                readonly kind: Schema.Literal<"none">;
            }>, Schema.Struct<{
                readonly kind: Schema.Literal<"track">;
                readonly trackId: Schema.refine<import("../../types/src/index.js").Uuid<import("../../db/src/index.js").Track>, Schema.String>;
            }>, Schema.Struct<{
                readonly kind: Schema.Literal<"tag">;
                readonly tagId: Schema.refine<import("../../types/src/index.js").Uuid<import("../../db/src/index.js").Tag>, Schema.String>;
            }>]>>>;
            readonly overrunMs: Schema.optionalKey<Schema.NullishOr<Schema.Int>>;
            readonly hostName: Schema.optionalKey<Schema.NullishOr<Schema.String>>;
            readonly hostEmail: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Email, Schema.String>>>;
            readonly scheduledBlocks: Schema.Int;
            readonly tags: Schema.$Array<Schema.NonEmptyString>;
        }>>;
        readonly tape: import("./list-resource.js").Relation<"tapeId", Schema.Union<readonly [Schema.Struct<{
            readonly createdAt: Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>;
            readonly updatedAt: Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>;
            readonly deletedAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>>>;
            readonly id: Schema.refine<import("../../types/src/index.js").Uuid<import("../../db/src/index.js").Tape>, Schema.String>;
            readonly stationId: Schema.refine<import("../../types/src/index.js").Uuid<import("../../db/src/index.js").Station>, Schema.String>;
            readonly slug: Schema.refine<import("../../types/src/index.js").Slug<import("../../db/src/index.js").Tape>, Schema.String>;
            readonly title: Schema.NonEmptyString;
            readonly description: Schema.optionalKey<Schema.NullishOr<Schema.String>>;
            readonly durationMs: Schema.Int;
            readonly recordedAt: Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>;
            readonly publishedAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>>>;
            readonly hasAudio: Schema.decodeTo<Schema.Boolean, Schema.Number, never, never>;
            readonly airingId: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Uuid<import("../../db/src/index.js").Airing>, Schema.String>>>;
            readonly playCount: Schema.Int;
            readonly lastPlayedAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>>>;
            readonly purgedAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>>>;
            readonly kind: Schema.Literal<"file">;
            readonly objectKey: Schema.refine<import("../../types/src/index.js").ObjectKey, Schema.NonEmptyString>;
            readonly contentType: Schema.refine<import("../../types/src/index.js").MediaType, Schema.String>;
            readonly bytes: Schema.Int;
            readonly manifestKey: Schema.Null;
            readonly tags: Schema.$Array<Schema.NonEmptyString>;
            readonly showId: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Uuid<import("../../db/src/index.js").Show>, Schema.String>>>;
        }>, Schema.Struct<{
            readonly createdAt: Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>;
            readonly updatedAt: Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>;
            readonly deletedAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>>>;
            readonly id: Schema.refine<import("../../types/src/index.js").Uuid<import("../../db/src/index.js").Tape>, Schema.String>;
            readonly stationId: Schema.refine<import("../../types/src/index.js").Uuid<import("../../db/src/index.js").Station>, Schema.String>;
            readonly slug: Schema.refine<import("../../types/src/index.js").Slug<import("../../db/src/index.js").Tape>, Schema.String>;
            readonly title: Schema.NonEmptyString;
            readonly description: Schema.optionalKey<Schema.NullishOr<Schema.String>>;
            readonly durationMs: Schema.Int;
            readonly recordedAt: Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>;
            readonly publishedAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>>>;
            readonly hasAudio: Schema.decodeTo<Schema.Boolean, Schema.Number, never, never>;
            readonly airingId: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Uuid<import("../../db/src/index.js").Airing>, Schema.String>>>;
            readonly playCount: Schema.Int;
            readonly lastPlayedAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>>>;
            readonly purgedAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>>>;
            readonly kind: Schema.Literal<"manifest">;
            readonly objectKey: Schema.Null;
            readonly contentType: Schema.Null;
            readonly bytes: Schema.Null;
            readonly manifestKey: Schema.refine<import("../../types/src/index.js").ObjectKey, Schema.NonEmptyString>;
            readonly tags: Schema.$Array<Schema.NonEmptyString>;
            readonly showId: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Uuid<import("../../db/src/index.js").Show>, Schema.String>>>;
        }>]>>;
        readonly playlist: import("./list-resource.js").Relation<"playlistId", Schema.Struct<{
            readonly createdAt: Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>;
            readonly updatedAt: Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>;
            readonly deletedAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>>>;
            readonly id: Schema.refine<import("../../types/src/index.js").Uuid<import("../../db/src/index.js").Playlist>, Schema.String>;
            readonly name: Schema.NonEmptyString;
            readonly description: Schema.optionalKey<Schema.NullishOr<Schema.String>>;
            readonly showId: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Uuid<import("../../db/src/index.js").Show>, Schema.String>>>;
            readonly ownerName: Schema.optionalKey<Schema.NullishOr<Schema.String>>;
            readonly entryCount: Schema.Int;
            readonly ruleCount: Schema.Int;
            readonly totalDurationMs: Schema.Int;
            readonly tags: Schema.$Array<Schema.NonEmptyString>;
        }>>;
    }>>;
    listQuery: {
        sort: Schema.optional<Schema.refine<readonly import("./list-resource.js").SortKey<"createdAt" | "priority" | "startMinute" | "updatedAt">[], Schema.decodeTo<Schema.$Array<Schema.String>, Schema.Union<readonly [Schema.String, Schema.$Array<Schema.String>]>, never, never>>>;
        expand: Schema.optional<Schema.refine<readonly ("playlist" | "show" | "tape")[], Schema.decodeTo<Schema.$Array<Schema.String>, Schema.Union<readonly [Schema.String, Schema.$Array<Schema.String>]>, never, never>>>;
        fields: Schema.optional<Schema.refine<readonly ("createdAt" | "deletedAt" | "effectiveFrom" | "effectiveUntil" | "endMinute" | "id" | "kind" | "playlistId" | "priority" | "recurrenceInterval" | "relayUrl" | "showId" | "source" | "startMinute" | "stationId" | "tapeId" | "updatedAt" | "weekdayMask" | "weekdayOrdinal")[], Schema.decodeTo<Schema.$Array<Schema.String>, Schema.Union<readonly [Schema.String, Schema.$Array<Schema.String>]>, never, never>>>;
    };
    extras: {
        sortable: readonly ["priority", "startMinute", "createdAt", "updatedAt"];
        expandable: ("playlist" | "show" | "tape")[];
        selectable: readonly ("createdAt" | "deletedAt" | "effectiveFrom" | "effectiveUntil" | "endMinute" | "id" | "kind" | "playlistId" | "priority" | "recurrenceInterval" | "relayUrl" | "showId" | "source" | "startMinute" | "stationId" | "tapeId" | "updatedAt" | "weekdayMask" | "weekdayOrdinal")[];
    };
    query: {
        limit: Schema.optional<Schema.decodeTo<Schema.Number, Schema.String, never, never>>;
        cursor: Schema.optional<Schema.refine<import("../../types/src/index.js").PageCursor, Schema.String>>;
        q: Schema.optional<Schema.String>;
        sort: Schema.optional<Schema.refine<readonly import("./list-resource.js").SortKey<"createdAt" | "priority" | "startMinute" | "updatedAt">[], Schema.decodeTo<Schema.$Array<Schema.String>, Schema.Union<readonly [Schema.String, Schema.$Array<Schema.String>]>, never, never>>>;
        expand: Schema.optional<Schema.refine<readonly ("playlist" | "show" | "tape")[], Schema.decodeTo<Schema.$Array<Schema.String>, Schema.Union<readonly [Schema.String, Schema.$Array<Schema.String>]>, never, never>>>;
        fields: Schema.optional<Schema.refine<readonly ("createdAt" | "deletedAt" | "effectiveFrom" | "effectiveUntil" | "endMinute" | "id" | "kind" | "playlistId" | "priority" | "recurrenceInterval" | "relayUrl" | "showId" | "source" | "startMinute" | "stationId" | "tapeId" | "updatedAt" | "weekdayMask" | "weekdayOrdinal")[], Schema.decodeTo<Schema.$Array<Schema.String>, Schema.Union<readonly [Schema.String, Schema.$Array<Schema.String>]>, never, never>>>;
    };
    success: Schema.Union<readonly [Schema.Struct<{
        readonly items: Schema.$Array<Schema.Struct<{
            readonly id: Schema.refine<import("../../types/src/index.js").Uuid<import("../../db/src/index.js").ScheduleEntry>, Schema.String>;
        } & import("./list-resource.js").OptionalFields<{
            readonly createdAt: Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>;
            readonly updatedAt: Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>;
            readonly deletedAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>>>;
            readonly stationId: Schema.refine<import("../../types/src/index.js").Uuid<import("../../db/src/index.js").Station>, Schema.String>;
            readonly kind: Schema.Literals<readonly ["default", "window"]>;
            readonly source: Schema.Literals<readonly ["show", "tape", "playlist", "relay"]>;
            readonly showId: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Uuid<import("../../db/src/index.js").Show>, Schema.String>>>;
            readonly tapeId: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Uuid<import("../../db/src/index.js").Tape>, Schema.String>>>;
            readonly playlistId: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Uuid<import("../../db/src/index.js").Playlist>, Schema.String>>>;
            readonly relayUrl: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Url, Schema.String>>>;
            readonly startMinute: Schema.optionalKey<Schema.NullishOr<Schema.Int>>;
            readonly endMinute: Schema.optionalKey<Schema.NullishOr<Schema.Int>>;
            readonly weekdayMask: Schema.optionalKey<Schema.NullishOr<Schema.Int>>;
            readonly effectiveFrom: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../db/src/index.js").CalendarDate, Schema.String>>>;
            readonly effectiveUntil: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../db/src/index.js").CalendarDate, Schema.String>>>;
            readonly recurrenceInterval: Schema.optionalKey<Schema.NullishOr<Schema.Int>>;
            readonly weekdayOrdinal: Schema.optionalKey<Schema.NullishOr<Schema.Literals<readonly [1, 2, 3, 4, 5, -1]>>>;
            readonly priority: Schema.Int;
        }> & import("./list-resource.js").RelationFields<{
            readonly show: import("./list-resource.js").Relation<"showId", Schema.Struct<{
                readonly createdAt: Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>;
                readonly updatedAt: Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>;
                readonly deletedAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>>>;
                readonly id: Schema.refine<import("../../types/src/index.js").Uuid<import("../../db/src/index.js").Show>, Schema.String>;
                readonly stationId: Schema.refine<import("../../types/src/index.js").Uuid<import("../../db/src/index.js").Station>, Schema.String>;
                readonly hostId: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").MemberId, Schema.String>>>;
                readonly name: Schema.NonEmptyString;
                readonly description: Schema.optionalKey<Schema.NullishOr<Schema.String>>;
                readonly hostAlias: Schema.optionalKey<Schema.NullishOr<Schema.String>>;
                readonly backupPlaylistId: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Uuid<import("../../db/src/index.js").Playlist>, Schema.String>>>;
                readonly recording: Schema.optionalKey<Schema.NullishOr<Schema.Boolean>>;
                readonly intro: Schema.optionalKey<Schema.NullishOr<Schema.Union<readonly [Schema.Struct<{
                    readonly kind: Schema.Literal<"none">;
                }>, Schema.Struct<{
                    readonly kind: Schema.Literal<"track">;
                    readonly trackId: Schema.refine<import("../../types/src/index.js").Uuid<import("../../db/src/index.js").Track>, Schema.String>;
                }>, Schema.Struct<{
                    readonly kind: Schema.Literal<"tag">;
                    readonly tagId: Schema.refine<import("../../types/src/index.js").Uuid<import("../../db/src/index.js").Tag>, Schema.String>;
                }>]>>>;
                readonly overrunMs: Schema.optionalKey<Schema.NullishOr<Schema.Int>>;
                readonly hostName: Schema.optionalKey<Schema.NullishOr<Schema.String>>;
                readonly hostEmail: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Email, Schema.String>>>;
                readonly scheduledBlocks: Schema.Int;
                readonly tags: Schema.$Array<Schema.NonEmptyString>;
            }>>;
            readonly tape: import("./list-resource.js").Relation<"tapeId", Schema.Union<readonly [Schema.Struct<{
                readonly createdAt: Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>;
                readonly updatedAt: Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>;
                readonly deletedAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>>>;
                readonly id: Schema.refine<import("../../types/src/index.js").Uuid<import("../../db/src/index.js").Tape>, Schema.String>;
                readonly stationId: Schema.refine<import("../../types/src/index.js").Uuid<import("../../db/src/index.js").Station>, Schema.String>;
                readonly slug: Schema.refine<import("../../types/src/index.js").Slug<import("../../db/src/index.js").Tape>, Schema.String>;
                readonly title: Schema.NonEmptyString;
                readonly description: Schema.optionalKey<Schema.NullishOr<Schema.String>>;
                readonly durationMs: Schema.Int;
                readonly recordedAt: Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>;
                readonly publishedAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>>>;
                readonly hasAudio: Schema.decodeTo<Schema.Boolean, Schema.Number, never, never>;
                readonly airingId: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Uuid<import("../../db/src/index.js").Airing>, Schema.String>>>;
                readonly playCount: Schema.Int;
                readonly lastPlayedAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>>>;
                readonly purgedAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>>>;
                readonly kind: Schema.Literal<"file">;
                readonly objectKey: Schema.refine<import("../../types/src/index.js").ObjectKey, Schema.NonEmptyString>;
                readonly contentType: Schema.refine<import("../../types/src/index.js").MediaType, Schema.String>;
                readonly bytes: Schema.Int;
                readonly manifestKey: Schema.Null;
                readonly tags: Schema.$Array<Schema.NonEmptyString>;
                readonly showId: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Uuid<import("../../db/src/index.js").Show>, Schema.String>>>;
            }>, Schema.Struct<{
                readonly createdAt: Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>;
                readonly updatedAt: Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>;
                readonly deletedAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>>>;
                readonly id: Schema.refine<import("../../types/src/index.js").Uuid<import("../../db/src/index.js").Tape>, Schema.String>;
                readonly stationId: Schema.refine<import("../../types/src/index.js").Uuid<import("../../db/src/index.js").Station>, Schema.String>;
                readonly slug: Schema.refine<import("../../types/src/index.js").Slug<import("../../db/src/index.js").Tape>, Schema.String>;
                readonly title: Schema.NonEmptyString;
                readonly description: Schema.optionalKey<Schema.NullishOr<Schema.String>>;
                readonly durationMs: Schema.Int;
                readonly recordedAt: Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>;
                readonly publishedAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>>>;
                readonly hasAudio: Schema.decodeTo<Schema.Boolean, Schema.Number, never, never>;
                readonly airingId: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Uuid<import("../../db/src/index.js").Airing>, Schema.String>>>;
                readonly playCount: Schema.Int;
                readonly lastPlayedAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>>>;
                readonly purgedAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>>>;
                readonly kind: Schema.Literal<"manifest">;
                readonly objectKey: Schema.Null;
                readonly contentType: Schema.Null;
                readonly bytes: Schema.Null;
                readonly manifestKey: Schema.refine<import("../../types/src/index.js").ObjectKey, Schema.NonEmptyString>;
                readonly tags: Schema.$Array<Schema.NonEmptyString>;
                readonly showId: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Uuid<import("../../db/src/index.js").Show>, Schema.String>>>;
            }>]>>;
            readonly playlist: import("./list-resource.js").Relation<"playlistId", Schema.Struct<{
                readonly createdAt: Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>;
                readonly updatedAt: Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>;
                readonly deletedAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>>>;
                readonly id: Schema.refine<import("../../types/src/index.js").Uuid<import("../../db/src/index.js").Playlist>, Schema.String>;
                readonly name: Schema.NonEmptyString;
                readonly description: Schema.optionalKey<Schema.NullishOr<Schema.String>>;
                readonly showId: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Uuid<import("../../db/src/index.js").Show>, Schema.String>>>;
                readonly ownerName: Schema.optionalKey<Schema.NullishOr<Schema.String>>;
                readonly entryCount: Schema.Int;
                readonly ruleCount: Schema.Int;
                readonly totalDurationMs: Schema.Int;
                readonly tags: Schema.$Array<Schema.NonEmptyString>;
            }>>;
        }>>>;
        readonly nextCursor: Schema.NullOr<Schema.refine<import("../../types/src/index.js").PageCursor, Schema.String>>;
        readonly fields: Schema.$Array<Schema.Literals<readonly ("createdAt" | "deletedAt" | "effectiveFrom" | "effectiveUntil" | "endMinute" | "id" | "kind" | "playlistId" | "priority" | "recurrenceInterval" | "relayUrl" | "showId" | "source" | "startMinute" | "stationId" | "tapeId" | "updatedAt" | "weekdayMask" | "weekdayOrdinal")[]>>;
    }>, Schema.Struct<{
        readonly items: Schema.$Array<Schema.Struct<{
            readonly createdAt: Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>;
            readonly updatedAt: Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>;
            readonly deletedAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>>>;
            readonly id: Schema.refine<import("../../types/src/index.js").Uuid<import("../../db/src/index.js").ScheduleEntry>, Schema.String>;
            readonly stationId: Schema.refine<import("../../types/src/index.js").Uuid<import("../../db/src/index.js").Station>, Schema.String>;
            readonly kind: Schema.Literals<readonly ["default", "window"]>;
            readonly source: Schema.Literals<readonly ["show", "tape", "playlist", "relay"]>;
            readonly showId: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Uuid<import("../../db/src/index.js").Show>, Schema.String>>>;
            readonly tapeId: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Uuid<import("../../db/src/index.js").Tape>, Schema.String>>>;
            readonly playlistId: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Uuid<import("../../db/src/index.js").Playlist>, Schema.String>>>;
            readonly relayUrl: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Url, Schema.String>>>;
            readonly startMinute: Schema.optionalKey<Schema.NullishOr<Schema.Int>>;
            readonly endMinute: Schema.optionalKey<Schema.NullishOr<Schema.Int>>;
            readonly weekdayMask: Schema.optionalKey<Schema.NullishOr<Schema.Int>>;
            readonly effectiveFrom: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../db/src/index.js").CalendarDate, Schema.String>>>;
            readonly effectiveUntil: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../db/src/index.js").CalendarDate, Schema.String>>>;
            readonly recurrenceInterval: Schema.optionalKey<Schema.NullishOr<Schema.Int>>;
            readonly weekdayOrdinal: Schema.optionalKey<Schema.NullishOr<Schema.Literals<readonly [1, 2, 3, 4, 5, -1]>>>;
            readonly priority: Schema.Int;
            readonly show: Schema.optionalKey<Schema.NullOr<Schema.Struct<{
                readonly createdAt: Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>;
                readonly updatedAt: Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>;
                readonly deletedAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>>>;
                readonly id: Schema.refine<import("../../types/src/index.js").Uuid<import("../../db/src/index.js").Show>, Schema.String>;
                readonly stationId: Schema.refine<import("../../types/src/index.js").Uuid<import("../../db/src/index.js").Station>, Schema.String>;
                readonly hostId: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").MemberId, Schema.String>>>;
                readonly name: Schema.NonEmptyString;
                readonly description: Schema.optionalKey<Schema.NullishOr<Schema.String>>;
                readonly hostAlias: Schema.optionalKey<Schema.NullishOr<Schema.String>>;
                readonly backupPlaylistId: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Uuid<import("../../db/src/index.js").Playlist>, Schema.String>>>;
                readonly recording: Schema.optionalKey<Schema.NullishOr<Schema.Boolean>>;
                readonly intro: Schema.optionalKey<Schema.NullishOr<Schema.Union<readonly [Schema.Struct<{
                    readonly kind: Schema.Literal<"none">;
                }>, Schema.Struct<{
                    readonly kind: Schema.Literal<"track">;
                    readonly trackId: Schema.refine<import("../../types/src/index.js").Uuid<import("../../db/src/index.js").Track>, Schema.String>;
                }>, Schema.Struct<{
                    readonly kind: Schema.Literal<"tag">;
                    readonly tagId: Schema.refine<import("../../types/src/index.js").Uuid<import("../../db/src/index.js").Tag>, Schema.String>;
                }>]>>>;
                readonly overrunMs: Schema.optionalKey<Schema.NullishOr<Schema.Int>>;
                readonly hostName: Schema.optionalKey<Schema.NullishOr<Schema.String>>;
                readonly hostEmail: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Email, Schema.String>>>;
                readonly scheduledBlocks: Schema.Int;
                readonly tags: Schema.$Array<Schema.NonEmptyString>;
            }>>>;
            readonly tape: Schema.optionalKey<Schema.NullOr<Schema.Union<readonly [Schema.Struct<{
                readonly createdAt: Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>;
                readonly updatedAt: Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>;
                readonly deletedAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>>>;
                readonly id: Schema.refine<import("../../types/src/index.js").Uuid<import("../../db/src/index.js").Tape>, Schema.String>;
                readonly stationId: Schema.refine<import("../../types/src/index.js").Uuid<import("../../db/src/index.js").Station>, Schema.String>;
                readonly slug: Schema.refine<import("../../types/src/index.js").Slug<import("../../db/src/index.js").Tape>, Schema.String>;
                readonly title: Schema.NonEmptyString;
                readonly description: Schema.optionalKey<Schema.NullishOr<Schema.String>>;
                readonly durationMs: Schema.Int;
                readonly recordedAt: Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>;
                readonly publishedAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>>>;
                readonly hasAudio: Schema.decodeTo<Schema.Boolean, Schema.Number, never, never>;
                readonly airingId: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Uuid<import("../../db/src/index.js").Airing>, Schema.String>>>;
                readonly playCount: Schema.Int;
                readonly lastPlayedAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>>>;
                readonly purgedAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>>>;
                readonly kind: Schema.Literal<"file">;
                readonly objectKey: Schema.refine<import("../../types/src/index.js").ObjectKey, Schema.NonEmptyString>;
                readonly contentType: Schema.refine<import("../../types/src/index.js").MediaType, Schema.String>;
                readonly bytes: Schema.Int;
                readonly manifestKey: Schema.Null;
                readonly tags: Schema.$Array<Schema.NonEmptyString>;
                readonly showId: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Uuid<import("../../db/src/index.js").Show>, Schema.String>>>;
            }>, Schema.Struct<{
                readonly createdAt: Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>;
                readonly updatedAt: Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>;
                readonly deletedAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>>>;
                readonly id: Schema.refine<import("../../types/src/index.js").Uuid<import("../../db/src/index.js").Tape>, Schema.String>;
                readonly stationId: Schema.refine<import("../../types/src/index.js").Uuid<import("../../db/src/index.js").Station>, Schema.String>;
                readonly slug: Schema.refine<import("../../types/src/index.js").Slug<import("../../db/src/index.js").Tape>, Schema.String>;
                readonly title: Schema.NonEmptyString;
                readonly description: Schema.optionalKey<Schema.NullishOr<Schema.String>>;
                readonly durationMs: Schema.Int;
                readonly recordedAt: Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>;
                readonly publishedAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>>>;
                readonly hasAudio: Schema.decodeTo<Schema.Boolean, Schema.Number, never, never>;
                readonly airingId: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Uuid<import("../../db/src/index.js").Airing>, Schema.String>>>;
                readonly playCount: Schema.Int;
                readonly lastPlayedAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>>>;
                readonly purgedAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>>>;
                readonly kind: Schema.Literal<"manifest">;
                readonly objectKey: Schema.Null;
                readonly contentType: Schema.Null;
                readonly bytes: Schema.Null;
                readonly manifestKey: Schema.refine<import("../../types/src/index.js").ObjectKey, Schema.NonEmptyString>;
                readonly tags: Schema.$Array<Schema.NonEmptyString>;
                readonly showId: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Uuid<import("../../db/src/index.js").Show>, Schema.String>>>;
            }>]>>>;
            readonly playlist: Schema.optionalKey<Schema.NullOr<Schema.Struct<{
                readonly createdAt: Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>;
                readonly updatedAt: Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>;
                readonly deletedAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>>>;
                readonly id: Schema.refine<import("../../types/src/index.js").Uuid<import("../../db/src/index.js").Playlist>, Schema.String>;
                readonly name: Schema.NonEmptyString;
                readonly description: Schema.optionalKey<Schema.NullishOr<Schema.String>>;
                readonly showId: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Uuid<import("../../db/src/index.js").Show>, Schema.String>>>;
                readonly ownerName: Schema.optionalKey<Schema.NullishOr<Schema.String>>;
                readonly entryCount: Schema.Int;
                readonly ruleCount: Schema.Int;
                readonly totalDurationMs: Schema.Int;
                readonly tags: Schema.$Array<Schema.NonEmptyString>;
            }>>>;
        }>>;
        readonly nextCursor: Schema.NullOr<Schema.refine<import("../../types/src/index.js").PageCursor, Schema.String>>;
    }>]>;
};
export declare const scheduleFaultsResource: {
    name: string;
    item: Schema.Union<readonly [Schema.Struct<{
        readonly kind: Schema.Literal<"live-without-backup">;
        readonly showId: Schema.refine<import("../../types/src/index.js").Uuid<import("../../db/src/index.js").Show>, Schema.String>;
        readonly blockIds: Schema.$Array<Schema.refine<import("../../types/src/index.js").Uuid<import("../../db/src/index.js").ScheduleEntry>, Schema.String>>;
        readonly id: Schema.refine<import("../../db/src/index.js").ScheduleFaultKey, Schema.String>;
    }>, Schema.Struct<{
        readonly kind: Schema.Literal<"show-without-host">;
        readonly showId: Schema.refine<import("../../types/src/index.js").Uuid<import("../../db/src/index.js").Show>, Schema.String>;
        readonly blockIds: Schema.$Array<Schema.refine<import("../../types/src/index.js").Uuid<import("../../db/src/index.js").ScheduleEntry>, Schema.String>>;
        readonly id: Schema.refine<import("../../db/src/index.js").ScheduleFaultKey, Schema.String>;
    }>, Schema.Struct<{
        readonly kind: Schema.Literal<"empty-rule">;
        readonly playlistId: Schema.refine<import("../../types/src/index.js").Uuid<import("../../db/src/index.js").Playlist>, Schema.String>;
        readonly entryId: Schema.refine<import("../../types/src/index.js").Uuid<import("../../db/src/index.js").PlaylistEntry>, Schema.String>;
        readonly selects: Schema.Literals<readonly ["track", "tape"]>;
        readonly blockIds: Schema.$Array<Schema.refine<import("../../types/src/index.js").Uuid<import("../../db/src/index.js").ScheduleEntry>, Schema.String>>;
        readonly id: Schema.refine<import("../../db/src/index.js").ScheduleFaultKey, Schema.String>;
    }>, Schema.Struct<{
        readonly kind: Schema.Literal<"playlist-too-short">;
        readonly playlistId: Schema.refine<import("../../types/src/index.js").Uuid<import("../../db/src/index.js").Playlist>, Schema.String>;
        readonly shortfallMs: Schema.Finite;
        readonly blockIds: Schema.$Array<Schema.refine<import("../../types/src/index.js").Uuid<import("../../db/src/index.js").ScheduleEntry>, Schema.String>>;
        readonly id: Schema.refine<import("../../db/src/index.js").ScheduleFaultKey, Schema.String>;
    }>, Schema.Struct<{
        readonly kind: Schema.Literal<"tape-without-audio">;
        readonly tapeId: Schema.refine<import("../../types/src/index.js").Uuid<import("../../db/src/index.js").Tape>, Schema.String>;
        readonly blockIds: Schema.$Array<Schema.refine<import("../../types/src/index.js").Uuid<import("../../db/src/index.js").ScheduleEntry>, Schema.String>>;
        readonly id: Schema.refine<import("../../db/src/index.js").ScheduleFaultKey, Schema.String>;
    }>, Schema.Struct<{
        readonly kind: Schema.Literal<"window-expired">;
        readonly until: Schema.refine<import("../../db/src/index.js").CalendarDate, Schema.String>;
        readonly blockIds: Schema.$Array<Schema.refine<import("../../types/src/index.js").Uuid<import("../../db/src/index.js").ScheduleEntry>, Schema.String>>;
        readonly id: Schema.refine<import("../../db/src/index.js").ScheduleFaultKey, Schema.String>;
    }>, Schema.Struct<{
        readonly kind: Schema.Literal<"recurrence-without-anchor">;
        readonly interval: Schema.Int;
        readonly blockIds: Schema.$Array<Schema.refine<import("../../types/src/index.js").Uuid<import("../../db/src/index.js").ScheduleEntry>, Schema.String>>;
        readonly id: Schema.refine<import("../../db/src/index.js").ScheduleFaultKey, Schema.String>;
    }>, Schema.Struct<{
        readonly kind: Schema.Literal<"relay-without-url">;
        readonly blockIds: Schema.$Array<Schema.refine<import("../../types/src/index.js").Uuid<import("../../db/src/index.js").ScheduleEntry>, Schema.String>>;
        readonly id: Schema.refine<import("../../db/src/index.js").ScheduleFaultKey, Schema.String>;
    }>]>;
    key: "id";
    sortable: readonly [];
    relations: {};
    fields: readonly ("blockIds" | "id" | "kind")[];
    full: Schema.Union<readonly [Schema.Struct<{
        readonly kind: Schema.Literal<"live-without-backup">;
        readonly showId: Schema.refine<import("../../types/src/index.js").Uuid<import("../../db/src/index.js").Show>, Schema.String>;
        readonly blockIds: Schema.$Array<Schema.refine<import("../../types/src/index.js").Uuid<import("../../db/src/index.js").ScheduleEntry>, Schema.String>>;
        readonly id: Schema.refine<import("../../db/src/index.js").ScheduleFaultKey, Schema.String>;
    }>, Schema.Struct<{
        readonly kind: Schema.Literal<"show-without-host">;
        readonly showId: Schema.refine<import("../../types/src/index.js").Uuid<import("../../db/src/index.js").Show>, Schema.String>;
        readonly blockIds: Schema.$Array<Schema.refine<import("../../types/src/index.js").Uuid<import("../../db/src/index.js").ScheduleEntry>, Schema.String>>;
        readonly id: Schema.refine<import("../../db/src/index.js").ScheduleFaultKey, Schema.String>;
    }>, Schema.Struct<{
        readonly kind: Schema.Literal<"empty-rule">;
        readonly playlistId: Schema.refine<import("../../types/src/index.js").Uuid<import("../../db/src/index.js").Playlist>, Schema.String>;
        readonly entryId: Schema.refine<import("../../types/src/index.js").Uuid<import("../../db/src/index.js").PlaylistEntry>, Schema.String>;
        readonly selects: Schema.Literals<readonly ["track", "tape"]>;
        readonly blockIds: Schema.$Array<Schema.refine<import("../../types/src/index.js").Uuid<import("../../db/src/index.js").ScheduleEntry>, Schema.String>>;
        readonly id: Schema.refine<import("../../db/src/index.js").ScheduleFaultKey, Schema.String>;
    }>, Schema.Struct<{
        readonly kind: Schema.Literal<"playlist-too-short">;
        readonly playlistId: Schema.refine<import("../../types/src/index.js").Uuid<import("../../db/src/index.js").Playlist>, Schema.String>;
        readonly shortfallMs: Schema.Finite;
        readonly blockIds: Schema.$Array<Schema.refine<import("../../types/src/index.js").Uuid<import("../../db/src/index.js").ScheduleEntry>, Schema.String>>;
        readonly id: Schema.refine<import("../../db/src/index.js").ScheduleFaultKey, Schema.String>;
    }>, Schema.Struct<{
        readonly kind: Schema.Literal<"tape-without-audio">;
        readonly tapeId: Schema.refine<import("../../types/src/index.js").Uuid<import("../../db/src/index.js").Tape>, Schema.String>;
        readonly blockIds: Schema.$Array<Schema.refine<import("../../types/src/index.js").Uuid<import("../../db/src/index.js").ScheduleEntry>, Schema.String>>;
        readonly id: Schema.refine<import("../../db/src/index.js").ScheduleFaultKey, Schema.String>;
    }>, Schema.Struct<{
        readonly kind: Schema.Literal<"window-expired">;
        readonly until: Schema.refine<import("../../db/src/index.js").CalendarDate, Schema.String>;
        readonly blockIds: Schema.$Array<Schema.refine<import("../../types/src/index.js").Uuid<import("../../db/src/index.js").ScheduleEntry>, Schema.String>>;
        readonly id: Schema.refine<import("../../db/src/index.js").ScheduleFaultKey, Schema.String>;
    }>, Schema.Struct<{
        readonly kind: Schema.Literal<"recurrence-without-anchor">;
        readonly interval: Schema.Int;
        readonly blockIds: Schema.$Array<Schema.refine<import("../../types/src/index.js").Uuid<import("../../db/src/index.js").ScheduleEntry>, Schema.String>>;
        readonly id: Schema.refine<import("../../db/src/index.js").ScheduleFaultKey, Schema.String>;
    }>, Schema.Struct<{
        readonly kind: Schema.Literal<"relay-without-url">;
        readonly blockIds: Schema.$Array<Schema.refine<import("../../types/src/index.js").Uuid<import("../../db/src/index.js").ScheduleEntry>, Schema.String>>;
        readonly id: Schema.refine<import("../../db/src/index.js").ScheduleFaultKey, Schema.String>;
    }>]>;
    projected: Schema.Struct<{
        readonly id: Schema.refine<import("../../db/src/index.js").ScheduleFaultKey, Schema.String>;
        readonly kind: Schema.optionalKey<Schema.Literals<("empty-rule" | "live-without-backup" | "playlist-too-short" | "recurrence-without-anchor" | "relay-without-url" | "show-without-host" | "tape-without-audio" | "window-expired")[]>>;
        readonly blockIds: Schema.optionalKey<Schema.$Array<Schema.refine<import("../../types/src/index.js").Uuid<import("../../db/src/index.js").ScheduleEntry>, Schema.String>>>;
    }>;
    listQuery: {
        sort: Schema.optional<Schema.refine<readonly never[], Schema.decodeTo<Schema.$Array<Schema.String>, Schema.Union<readonly [Schema.String, Schema.$Array<Schema.String>]>, never, never>>>;
        expand: Schema.optional<Schema.refine<readonly never[], Schema.decodeTo<Schema.$Array<Schema.String>, Schema.Union<readonly [Schema.String, Schema.$Array<Schema.String>]>, never, never>>>;
        fields: Schema.optional<Schema.refine<readonly ("blockIds" | "id" | "kind")[], Schema.decodeTo<Schema.$Array<Schema.String>, Schema.Union<readonly [Schema.String, Schema.$Array<Schema.String>]>, never, never>>>;
    };
    extras: {
        sortable: readonly [];
        expandable: never[];
        selectable: readonly ("blockIds" | "id" | "kind")[];
    };
    query: {
        limit: Schema.optional<Schema.decodeTo<Schema.Number, Schema.String, never, never>>;
        cursor: Schema.optional<Schema.refine<import("../../types/src/index.js").PageCursor, Schema.String>>;
        q: Schema.optional<Schema.String>;
        sort: Schema.optional<Schema.refine<readonly never[], Schema.decodeTo<Schema.$Array<Schema.String>, Schema.Union<readonly [Schema.String, Schema.$Array<Schema.String>]>, never, never>>>;
        expand: Schema.optional<Schema.refine<readonly never[], Schema.decodeTo<Schema.$Array<Schema.String>, Schema.Union<readonly [Schema.String, Schema.$Array<Schema.String>]>, never, never>>>;
        fields: Schema.optional<Schema.refine<readonly ("blockIds" | "id" | "kind")[], Schema.decodeTo<Schema.$Array<Schema.String>, Schema.Union<readonly [Schema.String, Schema.$Array<Schema.String>]>, never, never>>>;
    };
    success: Schema.Union<readonly [Schema.Struct<{
        readonly items: Schema.$Array<Schema.Struct<{
            readonly id: Schema.refine<import("../../db/src/index.js").ScheduleFaultKey, Schema.String>;
            readonly kind: Schema.optionalKey<Schema.Literals<("empty-rule" | "live-without-backup" | "playlist-too-short" | "recurrence-without-anchor" | "relay-without-url" | "show-without-host" | "tape-without-audio" | "window-expired")[]>>;
            readonly blockIds: Schema.optionalKey<Schema.$Array<Schema.refine<import("../../types/src/index.js").Uuid<import("../../db/src/index.js").ScheduleEntry>, Schema.String>>>;
        }>>;
        readonly nextCursor: Schema.NullOr<Schema.refine<import("../../types/src/index.js").PageCursor, Schema.String>>;
        readonly fields: Schema.$Array<Schema.Literals<readonly ("blockIds" | "id" | "kind")[]>>;
    }>, Schema.Struct<{
        readonly items: Schema.$Array<Schema.Union<readonly [Schema.Struct<{
            readonly kind: Schema.Literal<"live-without-backup">;
            readonly showId: Schema.refine<import("../../types/src/index.js").Uuid<import("../../db/src/index.js").Show>, Schema.String>;
            readonly blockIds: Schema.$Array<Schema.refine<import("../../types/src/index.js").Uuid<import("../../db/src/index.js").ScheduleEntry>, Schema.String>>;
            readonly id: Schema.refine<import("../../db/src/index.js").ScheduleFaultKey, Schema.String>;
        }>, Schema.Struct<{
            readonly kind: Schema.Literal<"show-without-host">;
            readonly showId: Schema.refine<import("../../types/src/index.js").Uuid<import("../../db/src/index.js").Show>, Schema.String>;
            readonly blockIds: Schema.$Array<Schema.refine<import("../../types/src/index.js").Uuid<import("../../db/src/index.js").ScheduleEntry>, Schema.String>>;
            readonly id: Schema.refine<import("../../db/src/index.js").ScheduleFaultKey, Schema.String>;
        }>, Schema.Struct<{
            readonly kind: Schema.Literal<"empty-rule">;
            readonly playlistId: Schema.refine<import("../../types/src/index.js").Uuid<import("../../db/src/index.js").Playlist>, Schema.String>;
            readonly entryId: Schema.refine<import("../../types/src/index.js").Uuid<import("../../db/src/index.js").PlaylistEntry>, Schema.String>;
            readonly selects: Schema.Literals<readonly ["track", "tape"]>;
            readonly blockIds: Schema.$Array<Schema.refine<import("../../types/src/index.js").Uuid<import("../../db/src/index.js").ScheduleEntry>, Schema.String>>;
            readonly id: Schema.refine<import("../../db/src/index.js").ScheduleFaultKey, Schema.String>;
        }>, Schema.Struct<{
            readonly kind: Schema.Literal<"playlist-too-short">;
            readonly playlistId: Schema.refine<import("../../types/src/index.js").Uuid<import("../../db/src/index.js").Playlist>, Schema.String>;
            readonly shortfallMs: Schema.Finite;
            readonly blockIds: Schema.$Array<Schema.refine<import("../../types/src/index.js").Uuid<import("../../db/src/index.js").ScheduleEntry>, Schema.String>>;
            readonly id: Schema.refine<import("../../db/src/index.js").ScheduleFaultKey, Schema.String>;
        }>, Schema.Struct<{
            readonly kind: Schema.Literal<"tape-without-audio">;
            readonly tapeId: Schema.refine<import("../../types/src/index.js").Uuid<import("../../db/src/index.js").Tape>, Schema.String>;
            readonly blockIds: Schema.$Array<Schema.refine<import("../../types/src/index.js").Uuid<import("../../db/src/index.js").ScheduleEntry>, Schema.String>>;
            readonly id: Schema.refine<import("../../db/src/index.js").ScheduleFaultKey, Schema.String>;
        }>, Schema.Struct<{
            readonly kind: Schema.Literal<"window-expired">;
            readonly until: Schema.refine<import("../../db/src/index.js").CalendarDate, Schema.String>;
            readonly blockIds: Schema.$Array<Schema.refine<import("../../types/src/index.js").Uuid<import("../../db/src/index.js").ScheduleEntry>, Schema.String>>;
            readonly id: Schema.refine<import("../../db/src/index.js").ScheduleFaultKey, Schema.String>;
        }>, Schema.Struct<{
            readonly kind: Schema.Literal<"recurrence-without-anchor">;
            readonly interval: Schema.Int;
            readonly blockIds: Schema.$Array<Schema.refine<import("../../types/src/index.js").Uuid<import("../../db/src/index.js").ScheduleEntry>, Schema.String>>;
            readonly id: Schema.refine<import("../../db/src/index.js").ScheduleFaultKey, Schema.String>;
        }>, Schema.Struct<{
            readonly kind: Schema.Literal<"relay-without-url">;
            readonly blockIds: Schema.$Array<Schema.refine<import("../../types/src/index.js").Uuid<import("../../db/src/index.js").ScheduleEntry>, Schema.String>>;
            readonly id: Schema.refine<import("../../db/src/index.js").ScheduleFaultKey, Schema.String>;
        }>]>>;
        readonly nextCursor: Schema.NullOr<Schema.refine<import("../../types/src/index.js").PageCursor, Schema.String>>;
    }>]>;
};
export declare const recordingsResource: {
    name: string;
    item: Schema.Union<readonly [Schema.Struct<{
        readonly createdAt: Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>;
        readonly updatedAt: Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>;
        readonly deletedAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>>>;
        readonly id: Schema.refine<import("../../types/src/index.js").Uuid<import("../../db/src/index.js").Tape>, Schema.String>;
        readonly stationId: Schema.refine<import("../../types/src/index.js").Uuid<import("../../db/src/index.js").Station>, Schema.String>;
        readonly slug: Schema.refine<import("../../types/src/index.js").Slug<import("../../db/src/index.js").Tape>, Schema.String>;
        readonly title: Schema.NonEmptyString;
        readonly description: Schema.optionalKey<Schema.NullishOr<Schema.String>>;
        readonly durationMs: Schema.Int;
        readonly recordedAt: Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>;
        readonly publishedAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>>>;
        readonly hasAudio: Schema.decodeTo<Schema.Boolean, Schema.Number, never, never>;
        readonly airingId: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Uuid<import("../../db/src/index.js").Airing>, Schema.String>>>;
        readonly playCount: Schema.Int;
        readonly lastPlayedAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>>>;
        readonly purgedAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>>>;
        readonly kind: Schema.Literal<"file">;
        readonly objectKey: Schema.refine<import("../../types/src/index.js").ObjectKey, Schema.NonEmptyString>;
        readonly contentType: Schema.refine<import("../../types/src/index.js").MediaType, Schema.String>;
        readonly bytes: Schema.Int;
        readonly manifestKey: Schema.Null;
        readonly tags: Schema.$Array<Schema.NonEmptyString>;
        readonly showId: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Uuid<import("../../db/src/index.js").Show>, Schema.String>>>;
    }>, Schema.Struct<{
        readonly createdAt: Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>;
        readonly updatedAt: Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>;
        readonly deletedAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>>>;
        readonly id: Schema.refine<import("../../types/src/index.js").Uuid<import("../../db/src/index.js").Tape>, Schema.String>;
        readonly stationId: Schema.refine<import("../../types/src/index.js").Uuid<import("../../db/src/index.js").Station>, Schema.String>;
        readonly slug: Schema.refine<import("../../types/src/index.js").Slug<import("../../db/src/index.js").Tape>, Schema.String>;
        readonly title: Schema.NonEmptyString;
        readonly description: Schema.optionalKey<Schema.NullishOr<Schema.String>>;
        readonly durationMs: Schema.Int;
        readonly recordedAt: Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>;
        readonly publishedAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>>>;
        readonly hasAudio: Schema.decodeTo<Schema.Boolean, Schema.Number, never, never>;
        readonly airingId: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Uuid<import("../../db/src/index.js").Airing>, Schema.String>>>;
        readonly playCount: Schema.Int;
        readonly lastPlayedAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>>>;
        readonly purgedAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>>>;
        readonly kind: Schema.Literal<"manifest">;
        readonly objectKey: Schema.Null;
        readonly contentType: Schema.Null;
        readonly bytes: Schema.Null;
        readonly manifestKey: Schema.refine<import("../../types/src/index.js").ObjectKey, Schema.NonEmptyString>;
        readonly tags: Schema.$Array<Schema.NonEmptyString>;
        readonly showId: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Uuid<import("../../db/src/index.js").Show>, Schema.String>>>;
    }>]>;
    key: "id";
    sortable: readonly ["recordedAt", "title", "createdAt", "updatedAt", "durationMs", "playCount"];
    relations: {
        show: import("./list-resource.js").Relation<"showId", Schema.Struct<{
            readonly createdAt: Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>;
            readonly updatedAt: Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>;
            readonly deletedAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>>>;
            readonly id: Schema.refine<import("../../types/src/index.js").Uuid<import("../../db/src/index.js").Show>, Schema.String>;
            readonly stationId: Schema.refine<import("../../types/src/index.js").Uuid<import("../../db/src/index.js").Station>, Schema.String>;
            readonly hostId: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").MemberId, Schema.String>>>;
            readonly name: Schema.NonEmptyString;
            readonly description: Schema.optionalKey<Schema.NullishOr<Schema.String>>;
            readonly hostAlias: Schema.optionalKey<Schema.NullishOr<Schema.String>>;
            readonly backupPlaylistId: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Uuid<import("../../db/src/index.js").Playlist>, Schema.String>>>;
            readonly recording: Schema.optionalKey<Schema.NullishOr<Schema.Boolean>>;
            readonly intro: Schema.optionalKey<Schema.NullishOr<Schema.Union<readonly [Schema.Struct<{
                readonly kind: Schema.Literal<"none">;
            }>, Schema.Struct<{
                readonly kind: Schema.Literal<"track">;
                readonly trackId: Schema.refine<import("../../types/src/index.js").Uuid<import("../../db/src/index.js").Track>, Schema.String>;
            }>, Schema.Struct<{
                readonly kind: Schema.Literal<"tag">;
                readonly tagId: Schema.refine<import("../../types/src/index.js").Uuid<import("../../db/src/index.js").Tag>, Schema.String>;
            }>]>>>;
            readonly overrunMs: Schema.optionalKey<Schema.NullishOr<Schema.Int>>;
            readonly hostName: Schema.optionalKey<Schema.NullishOr<Schema.String>>;
            readonly hostEmail: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Email, Schema.String>>>;
            readonly scheduledBlocks: Schema.Int;
            readonly tags: Schema.$Array<Schema.NonEmptyString>;
        }>>;
    };
    fields: readonly ("airingId" | "bytes" | "contentType" | "createdAt" | "deletedAt" | "description" | "durationMs" | "hasAudio" | "id" | "kind" | "lastPlayedAt" | "manifestKey" | "objectKey" | "playCount" | "publishedAt" | "purgedAt" | "recordedAt" | "showId" | "slug" | "stationId" | "tags" | "title" | "updatedAt")[];
    full: Schema.Union<readonly [Schema.Struct<{
        readonly createdAt: Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>;
        readonly updatedAt: Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>;
        readonly deletedAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>>>;
        readonly id: Schema.refine<import("../../types/src/index.js").Uuid<import("../../db/src/index.js").Tape>, Schema.String>;
        readonly stationId: Schema.refine<import("../../types/src/index.js").Uuid<import("../../db/src/index.js").Station>, Schema.String>;
        readonly slug: Schema.refine<import("../../types/src/index.js").Slug<import("../../db/src/index.js").Tape>, Schema.String>;
        readonly title: Schema.NonEmptyString;
        readonly description: Schema.optionalKey<Schema.NullishOr<Schema.String>>;
        readonly durationMs: Schema.Int;
        readonly recordedAt: Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>;
        readonly publishedAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>>>;
        readonly hasAudio: Schema.decodeTo<Schema.Boolean, Schema.Number, never, never>;
        readonly airingId: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Uuid<import("../../db/src/index.js").Airing>, Schema.String>>>;
        readonly playCount: Schema.Int;
        readonly lastPlayedAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>>>;
        readonly purgedAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>>>;
        readonly kind: Schema.Literal<"file">;
        readonly objectKey: Schema.refine<import("../../types/src/index.js").ObjectKey, Schema.NonEmptyString>;
        readonly contentType: Schema.refine<import("../../types/src/index.js").MediaType, Schema.String>;
        readonly bytes: Schema.Int;
        readonly manifestKey: Schema.Null;
        readonly tags: Schema.$Array<Schema.NonEmptyString>;
        readonly showId: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Uuid<import("../../db/src/index.js").Show>, Schema.String>>>;
        readonly show: Schema.optionalKey<Schema.NullOr<Schema.Struct<{
            readonly createdAt: Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>;
            readonly updatedAt: Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>;
            readonly deletedAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>>>;
            readonly id: Schema.refine<import("../../types/src/index.js").Uuid<import("../../db/src/index.js").Show>, Schema.String>;
            readonly stationId: Schema.refine<import("../../types/src/index.js").Uuid<import("../../db/src/index.js").Station>, Schema.String>;
            readonly hostId: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").MemberId, Schema.String>>>;
            readonly name: Schema.NonEmptyString;
            readonly description: Schema.optionalKey<Schema.NullishOr<Schema.String>>;
            readonly hostAlias: Schema.optionalKey<Schema.NullishOr<Schema.String>>;
            readonly backupPlaylistId: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Uuid<import("../../db/src/index.js").Playlist>, Schema.String>>>;
            readonly recording: Schema.optionalKey<Schema.NullishOr<Schema.Boolean>>;
            readonly intro: Schema.optionalKey<Schema.NullishOr<Schema.Union<readonly [Schema.Struct<{
                readonly kind: Schema.Literal<"none">;
            }>, Schema.Struct<{
                readonly kind: Schema.Literal<"track">;
                readonly trackId: Schema.refine<import("../../types/src/index.js").Uuid<import("../../db/src/index.js").Track>, Schema.String>;
            }>, Schema.Struct<{
                readonly kind: Schema.Literal<"tag">;
                readonly tagId: Schema.refine<import("../../types/src/index.js").Uuid<import("../../db/src/index.js").Tag>, Schema.String>;
            }>]>>>;
            readonly overrunMs: Schema.optionalKey<Schema.NullishOr<Schema.Int>>;
            readonly hostName: Schema.optionalKey<Schema.NullishOr<Schema.String>>;
            readonly hostEmail: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Email, Schema.String>>>;
            readonly scheduledBlocks: Schema.Int;
            readonly tags: Schema.$Array<Schema.NonEmptyString>;
        }>>>;
    }>, Schema.Struct<{
        readonly createdAt: Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>;
        readonly updatedAt: Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>;
        readonly deletedAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>>>;
        readonly id: Schema.refine<import("../../types/src/index.js").Uuid<import("../../db/src/index.js").Tape>, Schema.String>;
        readonly stationId: Schema.refine<import("../../types/src/index.js").Uuid<import("../../db/src/index.js").Station>, Schema.String>;
        readonly slug: Schema.refine<import("../../types/src/index.js").Slug<import("../../db/src/index.js").Tape>, Schema.String>;
        readonly title: Schema.NonEmptyString;
        readonly description: Schema.optionalKey<Schema.NullishOr<Schema.String>>;
        readonly durationMs: Schema.Int;
        readonly recordedAt: Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>;
        readonly publishedAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>>>;
        readonly hasAudio: Schema.decodeTo<Schema.Boolean, Schema.Number, never, never>;
        readonly airingId: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Uuid<import("../../db/src/index.js").Airing>, Schema.String>>>;
        readonly playCount: Schema.Int;
        readonly lastPlayedAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>>>;
        readonly purgedAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>>>;
        readonly kind: Schema.Literal<"manifest">;
        readonly objectKey: Schema.Null;
        readonly contentType: Schema.Null;
        readonly bytes: Schema.Null;
        readonly manifestKey: Schema.refine<import("../../types/src/index.js").ObjectKey, Schema.NonEmptyString>;
        readonly tags: Schema.$Array<Schema.NonEmptyString>;
        readonly showId: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Uuid<import("../../db/src/index.js").Show>, Schema.String>>>;
        readonly show: Schema.optionalKey<Schema.NullOr<Schema.Struct<{
            readonly createdAt: Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>;
            readonly updatedAt: Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>;
            readonly deletedAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>>>;
            readonly id: Schema.refine<import("../../types/src/index.js").Uuid<import("../../db/src/index.js").Show>, Schema.String>;
            readonly stationId: Schema.refine<import("../../types/src/index.js").Uuid<import("../../db/src/index.js").Station>, Schema.String>;
            readonly hostId: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").MemberId, Schema.String>>>;
            readonly name: Schema.NonEmptyString;
            readonly description: Schema.optionalKey<Schema.NullishOr<Schema.String>>;
            readonly hostAlias: Schema.optionalKey<Schema.NullishOr<Schema.String>>;
            readonly backupPlaylistId: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Uuid<import("../../db/src/index.js").Playlist>, Schema.String>>>;
            readonly recording: Schema.optionalKey<Schema.NullishOr<Schema.Boolean>>;
            readonly intro: Schema.optionalKey<Schema.NullishOr<Schema.Union<readonly [Schema.Struct<{
                readonly kind: Schema.Literal<"none">;
            }>, Schema.Struct<{
                readonly kind: Schema.Literal<"track">;
                readonly trackId: Schema.refine<import("../../types/src/index.js").Uuid<import("../../db/src/index.js").Track>, Schema.String>;
            }>, Schema.Struct<{
                readonly kind: Schema.Literal<"tag">;
                readonly tagId: Schema.refine<import("../../types/src/index.js").Uuid<import("../../db/src/index.js").Tag>, Schema.String>;
            }>]>>>;
            readonly overrunMs: Schema.optionalKey<Schema.NullishOr<Schema.Int>>;
            readonly hostName: Schema.optionalKey<Schema.NullishOr<Schema.String>>;
            readonly hostEmail: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Email, Schema.String>>>;
            readonly scheduledBlocks: Schema.Int;
            readonly tags: Schema.$Array<Schema.NonEmptyString>;
        }>>>;
    }>]>;
    projected: Schema.Union<readonly [Schema.Struct<{
        readonly id: Schema.refine<import("../../types/src/index.js").Uuid<import("../../db/src/index.js").Tape>, Schema.String>;
    } & import("./list-resource.js").OptionalFields<{
        readonly createdAt: Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>;
        readonly updatedAt: Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>;
        readonly deletedAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>>>;
        readonly stationId: Schema.refine<import("../../types/src/index.js").Uuid<import("../../db/src/index.js").Station>, Schema.String>;
        readonly slug: Schema.refine<import("../../types/src/index.js").Slug<import("../../db/src/index.js").Tape>, Schema.String>;
        readonly title: Schema.NonEmptyString;
        readonly description: Schema.optionalKey<Schema.NullishOr<Schema.String>>;
        readonly durationMs: Schema.Int;
        readonly recordedAt: Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>;
        readonly publishedAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>>>;
        readonly hasAudio: Schema.decodeTo<Schema.Boolean, Schema.Number, never, never>;
        readonly airingId: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Uuid<import("../../db/src/index.js").Airing>, Schema.String>>>;
        readonly playCount: Schema.Int;
        readonly lastPlayedAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>>>;
        readonly purgedAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>>>;
        readonly kind: Schema.Literal<"file">;
        readonly objectKey: Schema.refine<import("../../types/src/index.js").ObjectKey, Schema.NonEmptyString>;
        readonly contentType: Schema.refine<import("../../types/src/index.js").MediaType, Schema.String>;
        readonly bytes: Schema.Int;
        readonly manifestKey: Schema.Null;
        readonly tags: Schema.$Array<Schema.NonEmptyString>;
        readonly showId: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Uuid<import("../../db/src/index.js").Show>, Schema.String>>>;
    }> & import("./list-resource.js").RelationFields<{
        show: import("./list-resource.js").Relation<"showId", Schema.Struct<{
            readonly createdAt: Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>;
            readonly updatedAt: Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>;
            readonly deletedAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>>>;
            readonly id: Schema.refine<import("../../types/src/index.js").Uuid<import("../../db/src/index.js").Show>, Schema.String>;
            readonly stationId: Schema.refine<import("../../types/src/index.js").Uuid<import("../../db/src/index.js").Station>, Schema.String>;
            readonly hostId: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").MemberId, Schema.String>>>;
            readonly name: Schema.NonEmptyString;
            readonly description: Schema.optionalKey<Schema.NullishOr<Schema.String>>;
            readonly hostAlias: Schema.optionalKey<Schema.NullishOr<Schema.String>>;
            readonly backupPlaylistId: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Uuid<import("../../db/src/index.js").Playlist>, Schema.String>>>;
            readonly recording: Schema.optionalKey<Schema.NullishOr<Schema.Boolean>>;
            readonly intro: Schema.optionalKey<Schema.NullishOr<Schema.Union<readonly [Schema.Struct<{
                readonly kind: Schema.Literal<"none">;
            }>, Schema.Struct<{
                readonly kind: Schema.Literal<"track">;
                readonly trackId: Schema.refine<import("../../types/src/index.js").Uuid<import("../../db/src/index.js").Track>, Schema.String>;
            }>, Schema.Struct<{
                readonly kind: Schema.Literal<"tag">;
                readonly tagId: Schema.refine<import("../../types/src/index.js").Uuid<import("../../db/src/index.js").Tag>, Schema.String>;
            }>]>>>;
            readonly overrunMs: Schema.optionalKey<Schema.NullishOr<Schema.Int>>;
            readonly hostName: Schema.optionalKey<Schema.NullishOr<Schema.String>>;
            readonly hostEmail: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Email, Schema.String>>>;
            readonly scheduledBlocks: Schema.Int;
            readonly tags: Schema.$Array<Schema.NonEmptyString>;
        }>>;
    }>>, Schema.Struct<{
        readonly id: Schema.refine<import("../../types/src/index.js").Uuid<import("../../db/src/index.js").Tape>, Schema.String>;
    } & import("./list-resource.js").OptionalFields<{
        readonly createdAt: Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>;
        readonly updatedAt: Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>;
        readonly deletedAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>>>;
        readonly stationId: Schema.refine<import("../../types/src/index.js").Uuid<import("../../db/src/index.js").Station>, Schema.String>;
        readonly slug: Schema.refine<import("../../types/src/index.js").Slug<import("../../db/src/index.js").Tape>, Schema.String>;
        readonly title: Schema.NonEmptyString;
        readonly description: Schema.optionalKey<Schema.NullishOr<Schema.String>>;
        readonly durationMs: Schema.Int;
        readonly recordedAt: Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>;
        readonly publishedAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>>>;
        readonly hasAudio: Schema.decodeTo<Schema.Boolean, Schema.Number, never, never>;
        readonly airingId: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Uuid<import("../../db/src/index.js").Airing>, Schema.String>>>;
        readonly playCount: Schema.Int;
        readonly lastPlayedAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>>>;
        readonly purgedAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>>>;
        readonly kind: Schema.Literal<"manifest">;
        readonly objectKey: Schema.Null;
        readonly contentType: Schema.Null;
        readonly bytes: Schema.Null;
        readonly manifestKey: Schema.refine<import("../../types/src/index.js").ObjectKey, Schema.NonEmptyString>;
        readonly tags: Schema.$Array<Schema.NonEmptyString>;
        readonly showId: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Uuid<import("../../db/src/index.js").Show>, Schema.String>>>;
    }> & import("./list-resource.js").RelationFields<{
        show: import("./list-resource.js").Relation<"showId", Schema.Struct<{
            readonly createdAt: Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>;
            readonly updatedAt: Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>;
            readonly deletedAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>>>;
            readonly id: Schema.refine<import("../../types/src/index.js").Uuid<import("../../db/src/index.js").Show>, Schema.String>;
            readonly stationId: Schema.refine<import("../../types/src/index.js").Uuid<import("../../db/src/index.js").Station>, Schema.String>;
            readonly hostId: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").MemberId, Schema.String>>>;
            readonly name: Schema.NonEmptyString;
            readonly description: Schema.optionalKey<Schema.NullishOr<Schema.String>>;
            readonly hostAlias: Schema.optionalKey<Schema.NullishOr<Schema.String>>;
            readonly backupPlaylistId: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Uuid<import("../../db/src/index.js").Playlist>, Schema.String>>>;
            readonly recording: Schema.optionalKey<Schema.NullishOr<Schema.Boolean>>;
            readonly intro: Schema.optionalKey<Schema.NullishOr<Schema.Union<readonly [Schema.Struct<{
                readonly kind: Schema.Literal<"none">;
            }>, Schema.Struct<{
                readonly kind: Schema.Literal<"track">;
                readonly trackId: Schema.refine<import("../../types/src/index.js").Uuid<import("../../db/src/index.js").Track>, Schema.String>;
            }>, Schema.Struct<{
                readonly kind: Schema.Literal<"tag">;
                readonly tagId: Schema.refine<import("../../types/src/index.js").Uuid<import("../../db/src/index.js").Tag>, Schema.String>;
            }>]>>>;
            readonly overrunMs: Schema.optionalKey<Schema.NullishOr<Schema.Int>>;
            readonly hostName: Schema.optionalKey<Schema.NullishOr<Schema.String>>;
            readonly hostEmail: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Email, Schema.String>>>;
            readonly scheduledBlocks: Schema.Int;
            readonly tags: Schema.$Array<Schema.NonEmptyString>;
        }>>;
    }>>]>;
    listQuery: {
        sort: Schema.optional<Schema.refine<readonly import("./list-resource.js").SortKey<"createdAt" | "durationMs" | "playCount" | "recordedAt" | "title" | "updatedAt">[], Schema.decodeTo<Schema.$Array<Schema.String>, Schema.Union<readonly [Schema.String, Schema.$Array<Schema.String>]>, never, never>>>;
        expand: Schema.optional<Schema.refine<readonly "show"[], Schema.decodeTo<Schema.$Array<Schema.String>, Schema.Union<readonly [Schema.String, Schema.$Array<Schema.String>]>, never, never>>>;
        fields: Schema.optional<Schema.refine<readonly ("airingId" | "bytes" | "contentType" | "createdAt" | "deletedAt" | "description" | "durationMs" | "hasAudio" | "id" | "kind" | "lastPlayedAt" | "manifestKey" | "objectKey" | "playCount" | "publishedAt" | "purgedAt" | "recordedAt" | "showId" | "slug" | "stationId" | "tags" | "title" | "updatedAt")[], Schema.decodeTo<Schema.$Array<Schema.String>, Schema.Union<readonly [Schema.String, Schema.$Array<Schema.String>]>, never, never>>>;
    };
    extras: {
        sortable: readonly ["recordedAt", "title", "createdAt", "updatedAt", "durationMs", "playCount"];
        expandable: "show"[];
        selectable: readonly ("airingId" | "bytes" | "contentType" | "createdAt" | "deletedAt" | "description" | "durationMs" | "hasAudio" | "id" | "kind" | "lastPlayedAt" | "manifestKey" | "objectKey" | "playCount" | "publishedAt" | "purgedAt" | "recordedAt" | "showId" | "slug" | "stationId" | "tags" | "title" | "updatedAt")[];
    };
    query: {
        limit: Schema.optional<Schema.decodeTo<Schema.Number, Schema.String, never, never>>;
        cursor: Schema.optional<Schema.refine<import("../../types/src/index.js").PageCursor, Schema.String>>;
        q: Schema.optional<Schema.String>;
        sort: Schema.optional<Schema.refine<readonly import("./list-resource.js").SortKey<"createdAt" | "durationMs" | "playCount" | "recordedAt" | "title" | "updatedAt">[], Schema.decodeTo<Schema.$Array<Schema.String>, Schema.Union<readonly [Schema.String, Schema.$Array<Schema.String>]>, never, never>>>;
        expand: Schema.optional<Schema.refine<readonly "show"[], Schema.decodeTo<Schema.$Array<Schema.String>, Schema.Union<readonly [Schema.String, Schema.$Array<Schema.String>]>, never, never>>>;
        fields: Schema.optional<Schema.refine<readonly ("airingId" | "bytes" | "contentType" | "createdAt" | "deletedAt" | "description" | "durationMs" | "hasAudio" | "id" | "kind" | "lastPlayedAt" | "manifestKey" | "objectKey" | "playCount" | "publishedAt" | "purgedAt" | "recordedAt" | "showId" | "slug" | "stationId" | "tags" | "title" | "updatedAt")[], Schema.decodeTo<Schema.$Array<Schema.String>, Schema.Union<readonly [Schema.String, Schema.$Array<Schema.String>]>, never, never>>>;
    };
    success: Schema.Union<readonly [Schema.Struct<{
        readonly items: Schema.$Array<Schema.Union<readonly [Schema.Struct<{
            readonly id: Schema.refine<import("../../types/src/index.js").Uuid<import("../../db/src/index.js").Tape>, Schema.String>;
        } & import("./list-resource.js").OptionalFields<{
            readonly createdAt: Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>;
            readonly updatedAt: Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>;
            readonly deletedAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>>>;
            readonly stationId: Schema.refine<import("../../types/src/index.js").Uuid<import("../../db/src/index.js").Station>, Schema.String>;
            readonly slug: Schema.refine<import("../../types/src/index.js").Slug<import("../../db/src/index.js").Tape>, Schema.String>;
            readonly title: Schema.NonEmptyString;
            readonly description: Schema.optionalKey<Schema.NullishOr<Schema.String>>;
            readonly durationMs: Schema.Int;
            readonly recordedAt: Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>;
            readonly publishedAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>>>;
            readonly hasAudio: Schema.decodeTo<Schema.Boolean, Schema.Number, never, never>;
            readonly airingId: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Uuid<import("../../db/src/index.js").Airing>, Schema.String>>>;
            readonly playCount: Schema.Int;
            readonly lastPlayedAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>>>;
            readonly purgedAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>>>;
            readonly kind: Schema.Literal<"file">;
            readonly objectKey: Schema.refine<import("../../types/src/index.js").ObjectKey, Schema.NonEmptyString>;
            readonly contentType: Schema.refine<import("../../types/src/index.js").MediaType, Schema.String>;
            readonly bytes: Schema.Int;
            readonly manifestKey: Schema.Null;
            readonly tags: Schema.$Array<Schema.NonEmptyString>;
            readonly showId: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Uuid<import("../../db/src/index.js").Show>, Schema.String>>>;
        }> & import("./list-resource.js").RelationFields<{
            show: import("./list-resource.js").Relation<"showId", Schema.Struct<{
                readonly createdAt: Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>;
                readonly updatedAt: Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>;
                readonly deletedAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>>>;
                readonly id: Schema.refine<import("../../types/src/index.js").Uuid<import("../../db/src/index.js").Show>, Schema.String>;
                readonly stationId: Schema.refine<import("../../types/src/index.js").Uuid<import("../../db/src/index.js").Station>, Schema.String>;
                readonly hostId: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").MemberId, Schema.String>>>;
                readonly name: Schema.NonEmptyString;
                readonly description: Schema.optionalKey<Schema.NullishOr<Schema.String>>;
                readonly hostAlias: Schema.optionalKey<Schema.NullishOr<Schema.String>>;
                readonly backupPlaylistId: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Uuid<import("../../db/src/index.js").Playlist>, Schema.String>>>;
                readonly recording: Schema.optionalKey<Schema.NullishOr<Schema.Boolean>>;
                readonly intro: Schema.optionalKey<Schema.NullishOr<Schema.Union<readonly [Schema.Struct<{
                    readonly kind: Schema.Literal<"none">;
                }>, Schema.Struct<{
                    readonly kind: Schema.Literal<"track">;
                    readonly trackId: Schema.refine<import("../../types/src/index.js").Uuid<import("../../db/src/index.js").Track>, Schema.String>;
                }>, Schema.Struct<{
                    readonly kind: Schema.Literal<"tag">;
                    readonly tagId: Schema.refine<import("../../types/src/index.js").Uuid<import("../../db/src/index.js").Tag>, Schema.String>;
                }>]>>>;
                readonly overrunMs: Schema.optionalKey<Schema.NullishOr<Schema.Int>>;
                readonly hostName: Schema.optionalKey<Schema.NullishOr<Schema.String>>;
                readonly hostEmail: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Email, Schema.String>>>;
                readonly scheduledBlocks: Schema.Int;
                readonly tags: Schema.$Array<Schema.NonEmptyString>;
            }>>;
        }>>, Schema.Struct<{
            readonly id: Schema.refine<import("../../types/src/index.js").Uuid<import("../../db/src/index.js").Tape>, Schema.String>;
        } & import("./list-resource.js").OptionalFields<{
            readonly createdAt: Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>;
            readonly updatedAt: Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>;
            readonly deletedAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>>>;
            readonly stationId: Schema.refine<import("../../types/src/index.js").Uuid<import("../../db/src/index.js").Station>, Schema.String>;
            readonly slug: Schema.refine<import("../../types/src/index.js").Slug<import("../../db/src/index.js").Tape>, Schema.String>;
            readonly title: Schema.NonEmptyString;
            readonly description: Schema.optionalKey<Schema.NullishOr<Schema.String>>;
            readonly durationMs: Schema.Int;
            readonly recordedAt: Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>;
            readonly publishedAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>>>;
            readonly hasAudio: Schema.decodeTo<Schema.Boolean, Schema.Number, never, never>;
            readonly airingId: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Uuid<import("../../db/src/index.js").Airing>, Schema.String>>>;
            readonly playCount: Schema.Int;
            readonly lastPlayedAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>>>;
            readonly purgedAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>>>;
            readonly kind: Schema.Literal<"manifest">;
            readonly objectKey: Schema.Null;
            readonly contentType: Schema.Null;
            readonly bytes: Schema.Null;
            readonly manifestKey: Schema.refine<import("../../types/src/index.js").ObjectKey, Schema.NonEmptyString>;
            readonly tags: Schema.$Array<Schema.NonEmptyString>;
            readonly showId: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Uuid<import("../../db/src/index.js").Show>, Schema.String>>>;
        }> & import("./list-resource.js").RelationFields<{
            show: import("./list-resource.js").Relation<"showId", Schema.Struct<{
                readonly createdAt: Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>;
                readonly updatedAt: Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>;
                readonly deletedAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>>>;
                readonly id: Schema.refine<import("../../types/src/index.js").Uuid<import("../../db/src/index.js").Show>, Schema.String>;
                readonly stationId: Schema.refine<import("../../types/src/index.js").Uuid<import("../../db/src/index.js").Station>, Schema.String>;
                readonly hostId: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").MemberId, Schema.String>>>;
                readonly name: Schema.NonEmptyString;
                readonly description: Schema.optionalKey<Schema.NullishOr<Schema.String>>;
                readonly hostAlias: Schema.optionalKey<Schema.NullishOr<Schema.String>>;
                readonly backupPlaylistId: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Uuid<import("../../db/src/index.js").Playlist>, Schema.String>>>;
                readonly recording: Schema.optionalKey<Schema.NullishOr<Schema.Boolean>>;
                readonly intro: Schema.optionalKey<Schema.NullishOr<Schema.Union<readonly [Schema.Struct<{
                    readonly kind: Schema.Literal<"none">;
                }>, Schema.Struct<{
                    readonly kind: Schema.Literal<"track">;
                    readonly trackId: Schema.refine<import("../../types/src/index.js").Uuid<import("../../db/src/index.js").Track>, Schema.String>;
                }>, Schema.Struct<{
                    readonly kind: Schema.Literal<"tag">;
                    readonly tagId: Schema.refine<import("../../types/src/index.js").Uuid<import("../../db/src/index.js").Tag>, Schema.String>;
                }>]>>>;
                readonly overrunMs: Schema.optionalKey<Schema.NullishOr<Schema.Int>>;
                readonly hostName: Schema.optionalKey<Schema.NullishOr<Schema.String>>;
                readonly hostEmail: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Email, Schema.String>>>;
                readonly scheduledBlocks: Schema.Int;
                readonly tags: Schema.$Array<Schema.NonEmptyString>;
            }>>;
        }>>]>>;
        readonly nextCursor: Schema.NullOr<Schema.refine<import("../../types/src/index.js").PageCursor, Schema.String>>;
        readonly fields: Schema.$Array<Schema.Literals<readonly ("airingId" | "bytes" | "contentType" | "createdAt" | "deletedAt" | "description" | "durationMs" | "hasAudio" | "id" | "kind" | "lastPlayedAt" | "manifestKey" | "objectKey" | "playCount" | "publishedAt" | "purgedAt" | "recordedAt" | "showId" | "slug" | "stationId" | "tags" | "title" | "updatedAt")[]>>;
    }>, Schema.Struct<{
        readonly items: Schema.$Array<Schema.Union<readonly [Schema.Struct<{
            readonly createdAt: Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>;
            readonly updatedAt: Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>;
            readonly deletedAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>>>;
            readonly id: Schema.refine<import("../../types/src/index.js").Uuid<import("../../db/src/index.js").Tape>, Schema.String>;
            readonly stationId: Schema.refine<import("../../types/src/index.js").Uuid<import("../../db/src/index.js").Station>, Schema.String>;
            readonly slug: Schema.refine<import("../../types/src/index.js").Slug<import("../../db/src/index.js").Tape>, Schema.String>;
            readonly title: Schema.NonEmptyString;
            readonly description: Schema.optionalKey<Schema.NullishOr<Schema.String>>;
            readonly durationMs: Schema.Int;
            readonly recordedAt: Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>;
            readonly publishedAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>>>;
            readonly hasAudio: Schema.decodeTo<Schema.Boolean, Schema.Number, never, never>;
            readonly airingId: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Uuid<import("../../db/src/index.js").Airing>, Schema.String>>>;
            readonly playCount: Schema.Int;
            readonly lastPlayedAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>>>;
            readonly purgedAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>>>;
            readonly kind: Schema.Literal<"file">;
            readonly objectKey: Schema.refine<import("../../types/src/index.js").ObjectKey, Schema.NonEmptyString>;
            readonly contentType: Schema.refine<import("../../types/src/index.js").MediaType, Schema.String>;
            readonly bytes: Schema.Int;
            readonly manifestKey: Schema.Null;
            readonly tags: Schema.$Array<Schema.NonEmptyString>;
            readonly showId: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Uuid<import("../../db/src/index.js").Show>, Schema.String>>>;
            readonly show: Schema.optionalKey<Schema.NullOr<Schema.Struct<{
                readonly createdAt: Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>;
                readonly updatedAt: Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>;
                readonly deletedAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>>>;
                readonly id: Schema.refine<import("../../types/src/index.js").Uuid<import("../../db/src/index.js").Show>, Schema.String>;
                readonly stationId: Schema.refine<import("../../types/src/index.js").Uuid<import("../../db/src/index.js").Station>, Schema.String>;
                readonly hostId: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").MemberId, Schema.String>>>;
                readonly name: Schema.NonEmptyString;
                readonly description: Schema.optionalKey<Schema.NullishOr<Schema.String>>;
                readonly hostAlias: Schema.optionalKey<Schema.NullishOr<Schema.String>>;
                readonly backupPlaylistId: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Uuid<import("../../db/src/index.js").Playlist>, Schema.String>>>;
                readonly recording: Schema.optionalKey<Schema.NullishOr<Schema.Boolean>>;
                readonly intro: Schema.optionalKey<Schema.NullishOr<Schema.Union<readonly [Schema.Struct<{
                    readonly kind: Schema.Literal<"none">;
                }>, Schema.Struct<{
                    readonly kind: Schema.Literal<"track">;
                    readonly trackId: Schema.refine<import("../../types/src/index.js").Uuid<import("../../db/src/index.js").Track>, Schema.String>;
                }>, Schema.Struct<{
                    readonly kind: Schema.Literal<"tag">;
                    readonly tagId: Schema.refine<import("../../types/src/index.js").Uuid<import("../../db/src/index.js").Tag>, Schema.String>;
                }>]>>>;
                readonly overrunMs: Schema.optionalKey<Schema.NullishOr<Schema.Int>>;
                readonly hostName: Schema.optionalKey<Schema.NullishOr<Schema.String>>;
                readonly hostEmail: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Email, Schema.String>>>;
                readonly scheduledBlocks: Schema.Int;
                readonly tags: Schema.$Array<Schema.NonEmptyString>;
            }>>>;
        }>, Schema.Struct<{
            readonly createdAt: Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>;
            readonly updatedAt: Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>;
            readonly deletedAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>>>;
            readonly id: Schema.refine<import("../../types/src/index.js").Uuid<import("../../db/src/index.js").Tape>, Schema.String>;
            readonly stationId: Schema.refine<import("../../types/src/index.js").Uuid<import("../../db/src/index.js").Station>, Schema.String>;
            readonly slug: Schema.refine<import("../../types/src/index.js").Slug<import("../../db/src/index.js").Tape>, Schema.String>;
            readonly title: Schema.NonEmptyString;
            readonly description: Schema.optionalKey<Schema.NullishOr<Schema.String>>;
            readonly durationMs: Schema.Int;
            readonly recordedAt: Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>;
            readonly publishedAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>>>;
            readonly hasAudio: Schema.decodeTo<Schema.Boolean, Schema.Number, never, never>;
            readonly airingId: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Uuid<import("../../db/src/index.js").Airing>, Schema.String>>>;
            readonly playCount: Schema.Int;
            readonly lastPlayedAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>>>;
            readonly purgedAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>>>;
            readonly kind: Schema.Literal<"manifest">;
            readonly objectKey: Schema.Null;
            readonly contentType: Schema.Null;
            readonly bytes: Schema.Null;
            readonly manifestKey: Schema.refine<import("../../types/src/index.js").ObjectKey, Schema.NonEmptyString>;
            readonly tags: Schema.$Array<Schema.NonEmptyString>;
            readonly showId: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Uuid<import("../../db/src/index.js").Show>, Schema.String>>>;
            readonly show: Schema.optionalKey<Schema.NullOr<Schema.Struct<{
                readonly createdAt: Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>;
                readonly updatedAt: Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>;
                readonly deletedAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>>>;
                readonly id: Schema.refine<import("../../types/src/index.js").Uuid<import("../../db/src/index.js").Show>, Schema.String>;
                readonly stationId: Schema.refine<import("../../types/src/index.js").Uuid<import("../../db/src/index.js").Station>, Schema.String>;
                readonly hostId: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").MemberId, Schema.String>>>;
                readonly name: Schema.NonEmptyString;
                readonly description: Schema.optionalKey<Schema.NullishOr<Schema.String>>;
                readonly hostAlias: Schema.optionalKey<Schema.NullishOr<Schema.String>>;
                readonly backupPlaylistId: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Uuid<import("../../db/src/index.js").Playlist>, Schema.String>>>;
                readonly recording: Schema.optionalKey<Schema.NullishOr<Schema.Boolean>>;
                readonly intro: Schema.optionalKey<Schema.NullishOr<Schema.Union<readonly [Schema.Struct<{
                    readonly kind: Schema.Literal<"none">;
                }>, Schema.Struct<{
                    readonly kind: Schema.Literal<"track">;
                    readonly trackId: Schema.refine<import("../../types/src/index.js").Uuid<import("../../db/src/index.js").Track>, Schema.String>;
                }>, Schema.Struct<{
                    readonly kind: Schema.Literal<"tag">;
                    readonly tagId: Schema.refine<import("../../types/src/index.js").Uuid<import("../../db/src/index.js").Tag>, Schema.String>;
                }>]>>>;
                readonly overrunMs: Schema.optionalKey<Schema.NullishOr<Schema.Int>>;
                readonly hostName: Schema.optionalKey<Schema.NullishOr<Schema.String>>;
                readonly hostEmail: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Email, Schema.String>>>;
                readonly scheduledBlocks: Schema.Int;
                readonly tags: Schema.$Array<Schema.NonEmptyString>;
            }>>>;
        }>]>>;
        readonly nextCursor: Schema.NullOr<Schema.refine<import("../../types/src/index.js").PageCursor, Schema.String>>;
    }>]>;
};
export declare const playsResource: {
    name: string;
    item: Schema.Struct<{
        readonly createdAt: Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>;
        readonly updatedAt: Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>;
        readonly deletedAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>>>;
        readonly id: Schema.refine<import("../../types/src/index.js").Uuid<import("../../db/src/index.js").Play>, Schema.String>;
        readonly stationId: Schema.refine<import("../../types/src/index.js").Uuid<import("../../db/src/index.js").Station>, Schema.String>;
        readonly source: Schema.Literals<readonly ["live", "backup", "clock", "import"]>;
        readonly title: Schema.NonEmptyString;
        readonly artist: Schema.optionalKey<Schema.NullishOr<Schema.String>>;
        readonly album: Schema.optionalKey<Schema.NullishOr<Schema.String>>;
        readonly trackId: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Uuid<import("../../db/src/index.js").Track>, Schema.String>>>;
        readonly tapeId: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Uuid<import("../../db/src/index.js").Tape>, Schema.String>>>;
        readonly stationTrackId: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Uuid<import("../../db/src/index.js").StationTrack>, Schema.String>>>;
        readonly airingId: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Uuid<import("../../db/src/index.js").Airing>, Schema.String>>>;
        readonly showId: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Uuid<import("../../db/src/index.js").Show>, Schema.String>>>;
        readonly playlistId: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Uuid<import("../../db/src/index.js").Playlist>, Schema.String>>>;
        readonly playlistEntryId: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Uuid<import("../../db/src/index.js").PlaylistEntry>, Schema.String>>>;
        readonly rule: Schema.optionalKey<Schema.NullishOr<Schema.String>>;
        readonly startedAt: Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>;
        readonly endedAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>>>;
        readonly listeners: Schema.Int;
        readonly isrc: Schema.optionalKey<Schema.NullishOr<Schema.decodeTo<Schema.refine<import("../../types/src/index.js").Isrc, Schema.String>, Schema.String, never, never>>>;
        readonly label: Schema.optionalKey<Schema.NullishOr<Schema.String>>;
        readonly composer: Schema.optionalKey<Schema.NullishOr<Schema.String>>;
        readonly iswc: Schema.optionalKey<Schema.NullishOr<Schema.decodeTo<Schema.refine<import("../../types/src/index.js").Iswc, Schema.String>, Schema.String, never, never>>>;
        readonly correctedIsrc: Schema.optionalKey<Schema.NullishOr<Schema.decodeTo<Schema.refine<import("../../types/src/index.js").Isrc, Schema.String>, Schema.String, never, never>>>;
        readonly correctedArtist: Schema.optionalKey<Schema.NullishOr<Schema.String>>;
        readonly correctedComposer: Schema.optionalKey<Schema.NullishOr<Schema.String>>;
        readonly matchedTitle: Schema.optionalKey<Schema.NullishOr<Schema.NonEmptyString>>;
        readonly matchedArtist: Schema.optionalKey<Schema.NullishOr<Schema.String>>;
        readonly matchedAlbum: Schema.optionalKey<Schema.NullishOr<Schema.String>>;
        readonly artworkUrl: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Url, Schema.String>>>;
        readonly artworkSource: Schema.optionalKey<Schema.NullishOr<Schema.Literals<readonly ["spotify", "appleMusic", "tidal"]>>>;
        readonly spotifyId: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").ExternalId<"spotifyTrack">, Schema.NonEmptyString>>>;
        readonly appleMusicId: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").ExternalId<"appleMusicSong">, Schema.NonEmptyString>>>;
        readonly tidalId: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").ExternalId<"tidalTrack">, Schema.NonEmptyString>>>;
        readonly correlation: Schema.optionalKey<Schema.NullishOr<Schema.Literals<readonly ["pending", "matched", "no-match", "rejected"]>>>;
        readonly correlatedAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>>>;
        readonly kind: Schema.Literals<readonly ["track", "talk", "station-id"]>;
        readonly historyImportId: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Uuid<import("../../db/src/index.js").HistoryImport>, Schema.String>>>;
    }>;
    key: "id";
    sortable: readonly ["startedAt", "createdAt", "updatedAt", "title", "listeners"];
    relations: {
        readonly track: import("./list-resource.js").Relation<"trackId", Schema.Struct<{
            readonly createdAt: Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>;
            readonly updatedAt: Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>;
            readonly deletedAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>>>;
            readonly id: Schema.refine<import("../../types/src/index.js").Uuid<import("../../db/src/index.js").Track>, Schema.String>;
            readonly title: Schema.NonEmptyString;
            readonly artist: Schema.optionalKey<Schema.NullishOr<Schema.String>>;
            readonly album: Schema.optionalKey<Schema.NullishOr<Schema.String>>;
            readonly isrc: Schema.optionalKey<Schema.NullishOr<Schema.decodeTo<Schema.refine<import("../../types/src/index.js").Isrc, Schema.String>, Schema.String, never, never>>>;
            readonly label: Schema.optionalKey<Schema.NullishOr<Schema.String>>;
            readonly composer: Schema.optionalKey<Schema.NullishOr<Schema.String>>;
            readonly iswc: Schema.optionalKey<Schema.NullishOr<Schema.decodeTo<Schema.refine<import("../../types/src/index.js").Iswc, Schema.String>, Schema.String, never, never>>>;
            readonly durationMs: Schema.Int;
            readonly objectKey: Schema.refine<import("../../types/src/index.js").ObjectKey, Schema.NonEmptyString>;
            readonly contentType: Schema.refine<import("../../types/src/index.js").MediaType, Schema.String>;
            readonly bytes: Schema.Int;
            readonly uploadedAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>>>;
            readonly manifestKey: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").ObjectKey, Schema.NonEmptyString>>>;
            readonly segmentedAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>>>;
            readonly segmentError: Schema.optionalKey<Schema.NullishOr<Schema.String>>;
            readonly playCount: Schema.Int;
            readonly lastPlayedAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>>>;
            readonly uploadedBy: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").MemberId, Schema.String>>>;
            readonly purgedAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>>>;
            readonly matchedTitle: Schema.optionalKey<Schema.NullishOr<Schema.NonEmptyString>>;
            readonly matchedArtist: Schema.optionalKey<Schema.NullishOr<Schema.String>>;
            readonly matchedAlbum: Schema.optionalKey<Schema.NullishOr<Schema.String>>;
            readonly artworkUrl: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Url, Schema.String>>>;
            readonly artworkSource: Schema.optionalKey<Schema.NullishOr<Schema.Literals<readonly ["spotify", "appleMusic", "tidal"]>>>;
            readonly spotifyId: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").ExternalId<"spotifyTrack">, Schema.NonEmptyString>>>;
            readonly appleMusicId: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").ExternalId<"appleMusicSong">, Schema.NonEmptyString>>>;
            readonly tidalId: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").ExternalId<"tidalTrack">, Schema.NonEmptyString>>>;
            readonly correlation: Schema.optionalKey<Schema.NullishOr<Schema.Literals<readonly ["pending", "matched", "no-match", "rejected"]>>>;
            readonly correlatedAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>>>;
            readonly correlationAskedAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>>>;
            readonly isrcSource: Schema.optionalKey<Schema.NullishOr<Schema.Literals<readonly ["match"]>>>;
            readonly labelSource: Schema.optionalKey<Schema.NullishOr<Schema.Literals<readonly ["match"]>>>;
            readonly composerSource: Schema.optionalKey<Schema.NullishOr<Schema.Literals<readonly ["match"]>>>;
            readonly iswcSource: Schema.optionalKey<Schema.NullishOr<Schema.Literals<readonly ["match"]>>>;
            readonly tags: Schema.$Array<Schema.NonEmptyString>;
        }>>;
        readonly tape: import("./list-resource.js").Relation<"tapeId", Schema.Union<readonly [Schema.Struct<{
            readonly createdAt: Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>;
            readonly updatedAt: Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>;
            readonly deletedAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>>>;
            readonly id: Schema.refine<import("../../types/src/index.js").Uuid<import("../../db/src/index.js").Tape>, Schema.String>;
            readonly stationId: Schema.refine<import("../../types/src/index.js").Uuid<import("../../db/src/index.js").Station>, Schema.String>;
            readonly slug: Schema.refine<import("../../types/src/index.js").Slug<import("../../db/src/index.js").Tape>, Schema.String>;
            readonly title: Schema.NonEmptyString;
            readonly description: Schema.optionalKey<Schema.NullishOr<Schema.String>>;
            readonly durationMs: Schema.Int;
            readonly recordedAt: Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>;
            readonly publishedAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>>>;
            readonly hasAudio: Schema.decodeTo<Schema.Boolean, Schema.Number, never, never>;
            readonly airingId: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Uuid<import("../../db/src/index.js").Airing>, Schema.String>>>;
            readonly playCount: Schema.Int;
            readonly lastPlayedAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>>>;
            readonly purgedAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>>>;
            readonly kind: Schema.Literal<"file">;
            readonly objectKey: Schema.refine<import("../../types/src/index.js").ObjectKey, Schema.NonEmptyString>;
            readonly contentType: Schema.refine<import("../../types/src/index.js").MediaType, Schema.String>;
            readonly bytes: Schema.Int;
            readonly manifestKey: Schema.Null;
            readonly tags: Schema.$Array<Schema.NonEmptyString>;
            readonly showId: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Uuid<import("../../db/src/index.js").Show>, Schema.String>>>;
        }>, Schema.Struct<{
            readonly createdAt: Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>;
            readonly updatedAt: Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>;
            readonly deletedAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>>>;
            readonly id: Schema.refine<import("../../types/src/index.js").Uuid<import("../../db/src/index.js").Tape>, Schema.String>;
            readonly stationId: Schema.refine<import("../../types/src/index.js").Uuid<import("../../db/src/index.js").Station>, Schema.String>;
            readonly slug: Schema.refine<import("../../types/src/index.js").Slug<import("../../db/src/index.js").Tape>, Schema.String>;
            readonly title: Schema.NonEmptyString;
            readonly description: Schema.optionalKey<Schema.NullishOr<Schema.String>>;
            readonly durationMs: Schema.Int;
            readonly recordedAt: Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>;
            readonly publishedAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>>>;
            readonly hasAudio: Schema.decodeTo<Schema.Boolean, Schema.Number, never, never>;
            readonly airingId: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Uuid<import("../../db/src/index.js").Airing>, Schema.String>>>;
            readonly playCount: Schema.Int;
            readonly lastPlayedAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>>>;
            readonly purgedAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>>>;
            readonly kind: Schema.Literal<"manifest">;
            readonly objectKey: Schema.Null;
            readonly contentType: Schema.Null;
            readonly bytes: Schema.Null;
            readonly manifestKey: Schema.refine<import("../../types/src/index.js").ObjectKey, Schema.NonEmptyString>;
            readonly tags: Schema.$Array<Schema.NonEmptyString>;
            readonly showId: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Uuid<import("../../db/src/index.js").Show>, Schema.String>>>;
        }>]>>;
        readonly show: import("./list-resource.js").Relation<"showId", Schema.Struct<{
            readonly createdAt: Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>;
            readonly updatedAt: Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>;
            readonly deletedAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>>>;
            readonly id: Schema.refine<import("../../types/src/index.js").Uuid<import("../../db/src/index.js").Show>, Schema.String>;
            readonly stationId: Schema.refine<import("../../types/src/index.js").Uuid<import("../../db/src/index.js").Station>, Schema.String>;
            readonly hostId: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").MemberId, Schema.String>>>;
            readonly name: Schema.NonEmptyString;
            readonly description: Schema.optionalKey<Schema.NullishOr<Schema.String>>;
            readonly hostAlias: Schema.optionalKey<Schema.NullishOr<Schema.String>>;
            readonly backupPlaylistId: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Uuid<import("../../db/src/index.js").Playlist>, Schema.String>>>;
            readonly recording: Schema.optionalKey<Schema.NullishOr<Schema.Boolean>>;
            readonly intro: Schema.optionalKey<Schema.NullishOr<Schema.Union<readonly [Schema.Struct<{
                readonly kind: Schema.Literal<"none">;
            }>, Schema.Struct<{
                readonly kind: Schema.Literal<"track">;
                readonly trackId: Schema.refine<import("../../types/src/index.js").Uuid<import("../../db/src/index.js").Track>, Schema.String>;
            }>, Schema.Struct<{
                readonly kind: Schema.Literal<"tag">;
                readonly tagId: Schema.refine<import("../../types/src/index.js").Uuid<import("../../db/src/index.js").Tag>, Schema.String>;
            }>]>>>;
            readonly overrunMs: Schema.optionalKey<Schema.NullishOr<Schema.Int>>;
            readonly hostName: Schema.optionalKey<Schema.NullishOr<Schema.String>>;
            readonly hostEmail: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Email, Schema.String>>>;
            readonly scheduledBlocks: Schema.Int;
            readonly tags: Schema.$Array<Schema.NonEmptyString>;
        }>>;
        readonly playlist: import("./list-resource.js").Relation<"playlistId", Schema.Struct<{
            readonly createdAt: Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>;
            readonly updatedAt: Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>;
            readonly deletedAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>>>;
            readonly id: Schema.refine<import("../../types/src/index.js").Uuid<import("../../db/src/index.js").Playlist>, Schema.String>;
            readonly name: Schema.NonEmptyString;
            readonly description: Schema.optionalKey<Schema.NullishOr<Schema.String>>;
            readonly showId: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Uuid<import("../../db/src/index.js").Show>, Schema.String>>>;
            readonly ownerName: Schema.optionalKey<Schema.NullishOr<Schema.String>>;
            readonly entryCount: Schema.Int;
            readonly ruleCount: Schema.Int;
            readonly totalDurationMs: Schema.Int;
            readonly tags: Schema.$Array<Schema.NonEmptyString>;
        }>>;
    };
    fields: readonly ("airingId" | "album" | "appleMusicId" | "artist" | "artworkSource" | "artworkUrl" | "composer" | "correctedArtist" | "correctedComposer" | "correctedIsrc" | "correlatedAt" | "correlation" | "createdAt" | "deletedAt" | "endedAt" | "historyImportId" | "id" | "isrc" | "iswc" | "kind" | "label" | "listeners" | "matchedAlbum" | "matchedArtist" | "matchedTitle" | "playlistEntryId" | "playlistId" | "rule" | "showId" | "source" | "spotifyId" | "startedAt" | "stationId" | "stationTrackId" | "tapeId" | "tidalId" | "title" | "trackId" | "updatedAt")[];
    full: Schema.Struct<{
        readonly createdAt: Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>;
        readonly updatedAt: Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>;
        readonly deletedAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>>>;
        readonly id: Schema.refine<import("../../types/src/index.js").Uuid<import("../../db/src/index.js").Play>, Schema.String>;
        readonly stationId: Schema.refine<import("../../types/src/index.js").Uuid<import("../../db/src/index.js").Station>, Schema.String>;
        readonly source: Schema.Literals<readonly ["live", "backup", "clock", "import"]>;
        readonly title: Schema.NonEmptyString;
        readonly artist: Schema.optionalKey<Schema.NullishOr<Schema.String>>;
        readonly album: Schema.optionalKey<Schema.NullishOr<Schema.String>>;
        readonly trackId: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Uuid<import("../../db/src/index.js").Track>, Schema.String>>>;
        readonly tapeId: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Uuid<import("../../db/src/index.js").Tape>, Schema.String>>>;
        readonly stationTrackId: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Uuid<import("../../db/src/index.js").StationTrack>, Schema.String>>>;
        readonly airingId: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Uuid<import("../../db/src/index.js").Airing>, Schema.String>>>;
        readonly showId: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Uuid<import("../../db/src/index.js").Show>, Schema.String>>>;
        readonly playlistId: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Uuid<import("../../db/src/index.js").Playlist>, Schema.String>>>;
        readonly playlistEntryId: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Uuid<import("../../db/src/index.js").PlaylistEntry>, Schema.String>>>;
        readonly rule: Schema.optionalKey<Schema.NullishOr<Schema.String>>;
        readonly startedAt: Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>;
        readonly endedAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>>>;
        readonly listeners: Schema.Int;
        readonly isrc: Schema.optionalKey<Schema.NullishOr<Schema.decodeTo<Schema.refine<import("../../types/src/index.js").Isrc, Schema.String>, Schema.String, never, never>>>;
        readonly label: Schema.optionalKey<Schema.NullishOr<Schema.String>>;
        readonly composer: Schema.optionalKey<Schema.NullishOr<Schema.String>>;
        readonly iswc: Schema.optionalKey<Schema.NullishOr<Schema.decodeTo<Schema.refine<import("../../types/src/index.js").Iswc, Schema.String>, Schema.String, never, never>>>;
        readonly correctedIsrc: Schema.optionalKey<Schema.NullishOr<Schema.decodeTo<Schema.refine<import("../../types/src/index.js").Isrc, Schema.String>, Schema.String, never, never>>>;
        readonly correctedArtist: Schema.optionalKey<Schema.NullishOr<Schema.String>>;
        readonly correctedComposer: Schema.optionalKey<Schema.NullishOr<Schema.String>>;
        readonly matchedTitle: Schema.optionalKey<Schema.NullishOr<Schema.NonEmptyString>>;
        readonly matchedArtist: Schema.optionalKey<Schema.NullishOr<Schema.String>>;
        readonly matchedAlbum: Schema.optionalKey<Schema.NullishOr<Schema.String>>;
        readonly artworkUrl: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Url, Schema.String>>>;
        readonly artworkSource: Schema.optionalKey<Schema.NullishOr<Schema.Literals<readonly ["spotify", "appleMusic", "tidal"]>>>;
        readonly spotifyId: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").ExternalId<"spotifyTrack">, Schema.NonEmptyString>>>;
        readonly appleMusicId: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").ExternalId<"appleMusicSong">, Schema.NonEmptyString>>>;
        readonly tidalId: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").ExternalId<"tidalTrack">, Schema.NonEmptyString>>>;
        readonly correlation: Schema.optionalKey<Schema.NullishOr<Schema.Literals<readonly ["pending", "matched", "no-match", "rejected"]>>>;
        readonly correlatedAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>>>;
        readonly kind: Schema.Literals<readonly ["track", "talk", "station-id"]>;
        readonly historyImportId: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Uuid<import("../../db/src/index.js").HistoryImport>, Schema.String>>>;
        readonly track: Schema.optionalKey<Schema.NullOr<Schema.Struct<{
            readonly createdAt: Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>;
            readonly updatedAt: Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>;
            readonly deletedAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>>>;
            readonly id: Schema.refine<import("../../types/src/index.js").Uuid<import("../../db/src/index.js").Track>, Schema.String>;
            readonly title: Schema.NonEmptyString;
            readonly artist: Schema.optionalKey<Schema.NullishOr<Schema.String>>;
            readonly album: Schema.optionalKey<Schema.NullishOr<Schema.String>>;
            readonly isrc: Schema.optionalKey<Schema.NullishOr<Schema.decodeTo<Schema.refine<import("../../types/src/index.js").Isrc, Schema.String>, Schema.String, never, never>>>;
            readonly label: Schema.optionalKey<Schema.NullishOr<Schema.String>>;
            readonly composer: Schema.optionalKey<Schema.NullishOr<Schema.String>>;
            readonly iswc: Schema.optionalKey<Schema.NullishOr<Schema.decodeTo<Schema.refine<import("../../types/src/index.js").Iswc, Schema.String>, Schema.String, never, never>>>;
            readonly durationMs: Schema.Int;
            readonly objectKey: Schema.refine<import("../../types/src/index.js").ObjectKey, Schema.NonEmptyString>;
            readonly contentType: Schema.refine<import("../../types/src/index.js").MediaType, Schema.String>;
            readonly bytes: Schema.Int;
            readonly uploadedAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>>>;
            readonly manifestKey: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").ObjectKey, Schema.NonEmptyString>>>;
            readonly segmentedAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>>>;
            readonly segmentError: Schema.optionalKey<Schema.NullishOr<Schema.String>>;
            readonly playCount: Schema.Int;
            readonly lastPlayedAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>>>;
            readonly uploadedBy: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").MemberId, Schema.String>>>;
            readonly purgedAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>>>;
            readonly matchedTitle: Schema.optionalKey<Schema.NullishOr<Schema.NonEmptyString>>;
            readonly matchedArtist: Schema.optionalKey<Schema.NullishOr<Schema.String>>;
            readonly matchedAlbum: Schema.optionalKey<Schema.NullishOr<Schema.String>>;
            readonly artworkUrl: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Url, Schema.String>>>;
            readonly artworkSource: Schema.optionalKey<Schema.NullishOr<Schema.Literals<readonly ["spotify", "appleMusic", "tidal"]>>>;
            readonly spotifyId: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").ExternalId<"spotifyTrack">, Schema.NonEmptyString>>>;
            readonly appleMusicId: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").ExternalId<"appleMusicSong">, Schema.NonEmptyString>>>;
            readonly tidalId: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").ExternalId<"tidalTrack">, Schema.NonEmptyString>>>;
            readonly correlation: Schema.optionalKey<Schema.NullishOr<Schema.Literals<readonly ["pending", "matched", "no-match", "rejected"]>>>;
            readonly correlatedAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>>>;
            readonly correlationAskedAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>>>;
            readonly isrcSource: Schema.optionalKey<Schema.NullishOr<Schema.Literals<readonly ["match"]>>>;
            readonly labelSource: Schema.optionalKey<Schema.NullishOr<Schema.Literals<readonly ["match"]>>>;
            readonly composerSource: Schema.optionalKey<Schema.NullishOr<Schema.Literals<readonly ["match"]>>>;
            readonly iswcSource: Schema.optionalKey<Schema.NullishOr<Schema.Literals<readonly ["match"]>>>;
            readonly tags: Schema.$Array<Schema.NonEmptyString>;
        }>>>;
        readonly tape: Schema.optionalKey<Schema.NullOr<Schema.Union<readonly [Schema.Struct<{
            readonly createdAt: Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>;
            readonly updatedAt: Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>;
            readonly deletedAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>>>;
            readonly id: Schema.refine<import("../../types/src/index.js").Uuid<import("../../db/src/index.js").Tape>, Schema.String>;
            readonly stationId: Schema.refine<import("../../types/src/index.js").Uuid<import("../../db/src/index.js").Station>, Schema.String>;
            readonly slug: Schema.refine<import("../../types/src/index.js").Slug<import("../../db/src/index.js").Tape>, Schema.String>;
            readonly title: Schema.NonEmptyString;
            readonly description: Schema.optionalKey<Schema.NullishOr<Schema.String>>;
            readonly durationMs: Schema.Int;
            readonly recordedAt: Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>;
            readonly publishedAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>>>;
            readonly hasAudio: Schema.decodeTo<Schema.Boolean, Schema.Number, never, never>;
            readonly airingId: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Uuid<import("../../db/src/index.js").Airing>, Schema.String>>>;
            readonly playCount: Schema.Int;
            readonly lastPlayedAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>>>;
            readonly purgedAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>>>;
            readonly kind: Schema.Literal<"file">;
            readonly objectKey: Schema.refine<import("../../types/src/index.js").ObjectKey, Schema.NonEmptyString>;
            readonly contentType: Schema.refine<import("../../types/src/index.js").MediaType, Schema.String>;
            readonly bytes: Schema.Int;
            readonly manifestKey: Schema.Null;
            readonly tags: Schema.$Array<Schema.NonEmptyString>;
            readonly showId: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Uuid<import("../../db/src/index.js").Show>, Schema.String>>>;
        }>, Schema.Struct<{
            readonly createdAt: Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>;
            readonly updatedAt: Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>;
            readonly deletedAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>>>;
            readonly id: Schema.refine<import("../../types/src/index.js").Uuid<import("../../db/src/index.js").Tape>, Schema.String>;
            readonly stationId: Schema.refine<import("../../types/src/index.js").Uuid<import("../../db/src/index.js").Station>, Schema.String>;
            readonly slug: Schema.refine<import("../../types/src/index.js").Slug<import("../../db/src/index.js").Tape>, Schema.String>;
            readonly title: Schema.NonEmptyString;
            readonly description: Schema.optionalKey<Schema.NullishOr<Schema.String>>;
            readonly durationMs: Schema.Int;
            readonly recordedAt: Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>;
            readonly publishedAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>>>;
            readonly hasAudio: Schema.decodeTo<Schema.Boolean, Schema.Number, never, never>;
            readonly airingId: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Uuid<import("../../db/src/index.js").Airing>, Schema.String>>>;
            readonly playCount: Schema.Int;
            readonly lastPlayedAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>>>;
            readonly purgedAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>>>;
            readonly kind: Schema.Literal<"manifest">;
            readonly objectKey: Schema.Null;
            readonly contentType: Schema.Null;
            readonly bytes: Schema.Null;
            readonly manifestKey: Schema.refine<import("../../types/src/index.js").ObjectKey, Schema.NonEmptyString>;
            readonly tags: Schema.$Array<Schema.NonEmptyString>;
            readonly showId: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Uuid<import("../../db/src/index.js").Show>, Schema.String>>>;
        }>]>>>;
        readonly show: Schema.optionalKey<Schema.NullOr<Schema.Struct<{
            readonly createdAt: Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>;
            readonly updatedAt: Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>;
            readonly deletedAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>>>;
            readonly id: Schema.refine<import("../../types/src/index.js").Uuid<import("../../db/src/index.js").Show>, Schema.String>;
            readonly stationId: Schema.refine<import("../../types/src/index.js").Uuid<import("../../db/src/index.js").Station>, Schema.String>;
            readonly hostId: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").MemberId, Schema.String>>>;
            readonly name: Schema.NonEmptyString;
            readonly description: Schema.optionalKey<Schema.NullishOr<Schema.String>>;
            readonly hostAlias: Schema.optionalKey<Schema.NullishOr<Schema.String>>;
            readonly backupPlaylistId: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Uuid<import("../../db/src/index.js").Playlist>, Schema.String>>>;
            readonly recording: Schema.optionalKey<Schema.NullishOr<Schema.Boolean>>;
            readonly intro: Schema.optionalKey<Schema.NullishOr<Schema.Union<readonly [Schema.Struct<{
                readonly kind: Schema.Literal<"none">;
            }>, Schema.Struct<{
                readonly kind: Schema.Literal<"track">;
                readonly trackId: Schema.refine<import("../../types/src/index.js").Uuid<import("../../db/src/index.js").Track>, Schema.String>;
            }>, Schema.Struct<{
                readonly kind: Schema.Literal<"tag">;
                readonly tagId: Schema.refine<import("../../types/src/index.js").Uuid<import("../../db/src/index.js").Tag>, Schema.String>;
            }>]>>>;
            readonly overrunMs: Schema.optionalKey<Schema.NullishOr<Schema.Int>>;
            readonly hostName: Schema.optionalKey<Schema.NullishOr<Schema.String>>;
            readonly hostEmail: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Email, Schema.String>>>;
            readonly scheduledBlocks: Schema.Int;
            readonly tags: Schema.$Array<Schema.NonEmptyString>;
        }>>>;
        readonly playlist: Schema.optionalKey<Schema.NullOr<Schema.Struct<{
            readonly createdAt: Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>;
            readonly updatedAt: Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>;
            readonly deletedAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>>>;
            readonly id: Schema.refine<import("../../types/src/index.js").Uuid<import("../../db/src/index.js").Playlist>, Schema.String>;
            readonly name: Schema.NonEmptyString;
            readonly description: Schema.optionalKey<Schema.NullishOr<Schema.String>>;
            readonly showId: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Uuid<import("../../db/src/index.js").Show>, Schema.String>>>;
            readonly ownerName: Schema.optionalKey<Schema.NullishOr<Schema.String>>;
            readonly entryCount: Schema.Int;
            readonly ruleCount: Schema.Int;
            readonly totalDurationMs: Schema.Int;
            readonly tags: Schema.$Array<Schema.NonEmptyString>;
        }>>>;
    }>;
    projected: Schema.Struct<{
        readonly id: Schema.refine<import("../../types/src/index.js").Uuid<import("../../db/src/index.js").Play>, Schema.String>;
    } & import("./list-resource.js").OptionalFields<{
        readonly createdAt: Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>;
        readonly updatedAt: Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>;
        readonly deletedAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>>>;
        readonly stationId: Schema.refine<import("../../types/src/index.js").Uuid<import("../../db/src/index.js").Station>, Schema.String>;
        readonly source: Schema.Literals<readonly ["live", "backup", "clock", "import"]>;
        readonly title: Schema.NonEmptyString;
        readonly artist: Schema.optionalKey<Schema.NullishOr<Schema.String>>;
        readonly album: Schema.optionalKey<Schema.NullishOr<Schema.String>>;
        readonly trackId: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Uuid<import("../../db/src/index.js").Track>, Schema.String>>>;
        readonly tapeId: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Uuid<import("../../db/src/index.js").Tape>, Schema.String>>>;
        readonly stationTrackId: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Uuid<import("../../db/src/index.js").StationTrack>, Schema.String>>>;
        readonly airingId: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Uuid<import("../../db/src/index.js").Airing>, Schema.String>>>;
        readonly showId: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Uuid<import("../../db/src/index.js").Show>, Schema.String>>>;
        readonly playlistId: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Uuid<import("../../db/src/index.js").Playlist>, Schema.String>>>;
        readonly playlistEntryId: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Uuid<import("../../db/src/index.js").PlaylistEntry>, Schema.String>>>;
        readonly rule: Schema.optionalKey<Schema.NullishOr<Schema.String>>;
        readonly startedAt: Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>;
        readonly endedAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>>>;
        readonly listeners: Schema.Int;
        readonly isrc: Schema.optionalKey<Schema.NullishOr<Schema.decodeTo<Schema.refine<import("../../types/src/index.js").Isrc, Schema.String>, Schema.String, never, never>>>;
        readonly label: Schema.optionalKey<Schema.NullishOr<Schema.String>>;
        readonly composer: Schema.optionalKey<Schema.NullishOr<Schema.String>>;
        readonly iswc: Schema.optionalKey<Schema.NullishOr<Schema.decodeTo<Schema.refine<import("../../types/src/index.js").Iswc, Schema.String>, Schema.String, never, never>>>;
        readonly correctedIsrc: Schema.optionalKey<Schema.NullishOr<Schema.decodeTo<Schema.refine<import("../../types/src/index.js").Isrc, Schema.String>, Schema.String, never, never>>>;
        readonly correctedArtist: Schema.optionalKey<Schema.NullishOr<Schema.String>>;
        readonly correctedComposer: Schema.optionalKey<Schema.NullishOr<Schema.String>>;
        readonly matchedTitle: Schema.optionalKey<Schema.NullishOr<Schema.NonEmptyString>>;
        readonly matchedArtist: Schema.optionalKey<Schema.NullishOr<Schema.String>>;
        readonly matchedAlbum: Schema.optionalKey<Schema.NullishOr<Schema.String>>;
        readonly artworkUrl: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Url, Schema.String>>>;
        readonly artworkSource: Schema.optionalKey<Schema.NullishOr<Schema.Literals<readonly ["spotify", "appleMusic", "tidal"]>>>;
        readonly spotifyId: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").ExternalId<"spotifyTrack">, Schema.NonEmptyString>>>;
        readonly appleMusicId: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").ExternalId<"appleMusicSong">, Schema.NonEmptyString>>>;
        readonly tidalId: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").ExternalId<"tidalTrack">, Schema.NonEmptyString>>>;
        readonly correlation: Schema.optionalKey<Schema.NullishOr<Schema.Literals<readonly ["pending", "matched", "no-match", "rejected"]>>>;
        readonly correlatedAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>>>;
        readonly kind: Schema.Literals<readonly ["track", "talk", "station-id"]>;
        readonly historyImportId: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Uuid<import("../../db/src/index.js").HistoryImport>, Schema.String>>>;
    }> & import("./list-resource.js").RelationFields<{
        readonly track: import("./list-resource.js").Relation<"trackId", Schema.Struct<{
            readonly createdAt: Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>;
            readonly updatedAt: Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>;
            readonly deletedAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>>>;
            readonly id: Schema.refine<import("../../types/src/index.js").Uuid<import("../../db/src/index.js").Track>, Schema.String>;
            readonly title: Schema.NonEmptyString;
            readonly artist: Schema.optionalKey<Schema.NullishOr<Schema.String>>;
            readonly album: Schema.optionalKey<Schema.NullishOr<Schema.String>>;
            readonly isrc: Schema.optionalKey<Schema.NullishOr<Schema.decodeTo<Schema.refine<import("../../types/src/index.js").Isrc, Schema.String>, Schema.String, never, never>>>;
            readonly label: Schema.optionalKey<Schema.NullishOr<Schema.String>>;
            readonly composer: Schema.optionalKey<Schema.NullishOr<Schema.String>>;
            readonly iswc: Schema.optionalKey<Schema.NullishOr<Schema.decodeTo<Schema.refine<import("../../types/src/index.js").Iswc, Schema.String>, Schema.String, never, never>>>;
            readonly durationMs: Schema.Int;
            readonly objectKey: Schema.refine<import("../../types/src/index.js").ObjectKey, Schema.NonEmptyString>;
            readonly contentType: Schema.refine<import("../../types/src/index.js").MediaType, Schema.String>;
            readonly bytes: Schema.Int;
            readonly uploadedAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>>>;
            readonly manifestKey: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").ObjectKey, Schema.NonEmptyString>>>;
            readonly segmentedAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>>>;
            readonly segmentError: Schema.optionalKey<Schema.NullishOr<Schema.String>>;
            readonly playCount: Schema.Int;
            readonly lastPlayedAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>>>;
            readonly uploadedBy: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").MemberId, Schema.String>>>;
            readonly purgedAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>>>;
            readonly matchedTitle: Schema.optionalKey<Schema.NullishOr<Schema.NonEmptyString>>;
            readonly matchedArtist: Schema.optionalKey<Schema.NullishOr<Schema.String>>;
            readonly matchedAlbum: Schema.optionalKey<Schema.NullishOr<Schema.String>>;
            readonly artworkUrl: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Url, Schema.String>>>;
            readonly artworkSource: Schema.optionalKey<Schema.NullishOr<Schema.Literals<readonly ["spotify", "appleMusic", "tidal"]>>>;
            readonly spotifyId: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").ExternalId<"spotifyTrack">, Schema.NonEmptyString>>>;
            readonly appleMusicId: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").ExternalId<"appleMusicSong">, Schema.NonEmptyString>>>;
            readonly tidalId: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").ExternalId<"tidalTrack">, Schema.NonEmptyString>>>;
            readonly correlation: Schema.optionalKey<Schema.NullishOr<Schema.Literals<readonly ["pending", "matched", "no-match", "rejected"]>>>;
            readonly correlatedAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>>>;
            readonly correlationAskedAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>>>;
            readonly isrcSource: Schema.optionalKey<Schema.NullishOr<Schema.Literals<readonly ["match"]>>>;
            readonly labelSource: Schema.optionalKey<Schema.NullishOr<Schema.Literals<readonly ["match"]>>>;
            readonly composerSource: Schema.optionalKey<Schema.NullishOr<Schema.Literals<readonly ["match"]>>>;
            readonly iswcSource: Schema.optionalKey<Schema.NullishOr<Schema.Literals<readonly ["match"]>>>;
            readonly tags: Schema.$Array<Schema.NonEmptyString>;
        }>>;
        readonly tape: import("./list-resource.js").Relation<"tapeId", Schema.Union<readonly [Schema.Struct<{
            readonly createdAt: Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>;
            readonly updatedAt: Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>;
            readonly deletedAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>>>;
            readonly id: Schema.refine<import("../../types/src/index.js").Uuid<import("../../db/src/index.js").Tape>, Schema.String>;
            readonly stationId: Schema.refine<import("../../types/src/index.js").Uuid<import("../../db/src/index.js").Station>, Schema.String>;
            readonly slug: Schema.refine<import("../../types/src/index.js").Slug<import("../../db/src/index.js").Tape>, Schema.String>;
            readonly title: Schema.NonEmptyString;
            readonly description: Schema.optionalKey<Schema.NullishOr<Schema.String>>;
            readonly durationMs: Schema.Int;
            readonly recordedAt: Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>;
            readonly publishedAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>>>;
            readonly hasAudio: Schema.decodeTo<Schema.Boolean, Schema.Number, never, never>;
            readonly airingId: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Uuid<import("../../db/src/index.js").Airing>, Schema.String>>>;
            readonly playCount: Schema.Int;
            readonly lastPlayedAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>>>;
            readonly purgedAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>>>;
            readonly kind: Schema.Literal<"file">;
            readonly objectKey: Schema.refine<import("../../types/src/index.js").ObjectKey, Schema.NonEmptyString>;
            readonly contentType: Schema.refine<import("../../types/src/index.js").MediaType, Schema.String>;
            readonly bytes: Schema.Int;
            readonly manifestKey: Schema.Null;
            readonly tags: Schema.$Array<Schema.NonEmptyString>;
            readonly showId: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Uuid<import("../../db/src/index.js").Show>, Schema.String>>>;
        }>, Schema.Struct<{
            readonly createdAt: Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>;
            readonly updatedAt: Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>;
            readonly deletedAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>>>;
            readonly id: Schema.refine<import("../../types/src/index.js").Uuid<import("../../db/src/index.js").Tape>, Schema.String>;
            readonly stationId: Schema.refine<import("../../types/src/index.js").Uuid<import("../../db/src/index.js").Station>, Schema.String>;
            readonly slug: Schema.refine<import("../../types/src/index.js").Slug<import("../../db/src/index.js").Tape>, Schema.String>;
            readonly title: Schema.NonEmptyString;
            readonly description: Schema.optionalKey<Schema.NullishOr<Schema.String>>;
            readonly durationMs: Schema.Int;
            readonly recordedAt: Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>;
            readonly publishedAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>>>;
            readonly hasAudio: Schema.decodeTo<Schema.Boolean, Schema.Number, never, never>;
            readonly airingId: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Uuid<import("../../db/src/index.js").Airing>, Schema.String>>>;
            readonly playCount: Schema.Int;
            readonly lastPlayedAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>>>;
            readonly purgedAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>>>;
            readonly kind: Schema.Literal<"manifest">;
            readonly objectKey: Schema.Null;
            readonly contentType: Schema.Null;
            readonly bytes: Schema.Null;
            readonly manifestKey: Schema.refine<import("../../types/src/index.js").ObjectKey, Schema.NonEmptyString>;
            readonly tags: Schema.$Array<Schema.NonEmptyString>;
            readonly showId: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Uuid<import("../../db/src/index.js").Show>, Schema.String>>>;
        }>]>>;
        readonly show: import("./list-resource.js").Relation<"showId", Schema.Struct<{
            readonly createdAt: Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>;
            readonly updatedAt: Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>;
            readonly deletedAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>>>;
            readonly id: Schema.refine<import("../../types/src/index.js").Uuid<import("../../db/src/index.js").Show>, Schema.String>;
            readonly stationId: Schema.refine<import("../../types/src/index.js").Uuid<import("../../db/src/index.js").Station>, Schema.String>;
            readonly hostId: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").MemberId, Schema.String>>>;
            readonly name: Schema.NonEmptyString;
            readonly description: Schema.optionalKey<Schema.NullishOr<Schema.String>>;
            readonly hostAlias: Schema.optionalKey<Schema.NullishOr<Schema.String>>;
            readonly backupPlaylistId: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Uuid<import("../../db/src/index.js").Playlist>, Schema.String>>>;
            readonly recording: Schema.optionalKey<Schema.NullishOr<Schema.Boolean>>;
            readonly intro: Schema.optionalKey<Schema.NullishOr<Schema.Union<readonly [Schema.Struct<{
                readonly kind: Schema.Literal<"none">;
            }>, Schema.Struct<{
                readonly kind: Schema.Literal<"track">;
                readonly trackId: Schema.refine<import("../../types/src/index.js").Uuid<import("../../db/src/index.js").Track>, Schema.String>;
            }>, Schema.Struct<{
                readonly kind: Schema.Literal<"tag">;
                readonly tagId: Schema.refine<import("../../types/src/index.js").Uuid<import("../../db/src/index.js").Tag>, Schema.String>;
            }>]>>>;
            readonly overrunMs: Schema.optionalKey<Schema.NullishOr<Schema.Int>>;
            readonly hostName: Schema.optionalKey<Schema.NullishOr<Schema.String>>;
            readonly hostEmail: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Email, Schema.String>>>;
            readonly scheduledBlocks: Schema.Int;
            readonly tags: Schema.$Array<Schema.NonEmptyString>;
        }>>;
        readonly playlist: import("./list-resource.js").Relation<"playlistId", Schema.Struct<{
            readonly createdAt: Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>;
            readonly updatedAt: Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>;
            readonly deletedAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>>>;
            readonly id: Schema.refine<import("../../types/src/index.js").Uuid<import("../../db/src/index.js").Playlist>, Schema.String>;
            readonly name: Schema.NonEmptyString;
            readonly description: Schema.optionalKey<Schema.NullishOr<Schema.String>>;
            readonly showId: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Uuid<import("../../db/src/index.js").Show>, Schema.String>>>;
            readonly ownerName: Schema.optionalKey<Schema.NullishOr<Schema.String>>;
            readonly entryCount: Schema.Int;
            readonly ruleCount: Schema.Int;
            readonly totalDurationMs: Schema.Int;
            readonly tags: Schema.$Array<Schema.NonEmptyString>;
        }>>;
    }>>;
    listQuery: {
        sort: Schema.optional<Schema.refine<readonly import("./list-resource.js").SortKey<"createdAt" | "listeners" | "startedAt" | "title" | "updatedAt">[], Schema.decodeTo<Schema.$Array<Schema.String>, Schema.Union<readonly [Schema.String, Schema.$Array<Schema.String>]>, never, never>>>;
        expand: Schema.optional<Schema.refine<readonly ("playlist" | "show" | "tape" | "track")[], Schema.decodeTo<Schema.$Array<Schema.String>, Schema.Union<readonly [Schema.String, Schema.$Array<Schema.String>]>, never, never>>>;
        fields: Schema.optional<Schema.refine<readonly ("airingId" | "album" | "appleMusicId" | "artist" | "artworkSource" | "artworkUrl" | "composer" | "correctedArtist" | "correctedComposer" | "correctedIsrc" | "correlatedAt" | "correlation" | "createdAt" | "deletedAt" | "endedAt" | "historyImportId" | "id" | "isrc" | "iswc" | "kind" | "label" | "listeners" | "matchedAlbum" | "matchedArtist" | "matchedTitle" | "playlistEntryId" | "playlistId" | "rule" | "showId" | "source" | "spotifyId" | "startedAt" | "stationId" | "stationTrackId" | "tapeId" | "tidalId" | "title" | "trackId" | "updatedAt")[], Schema.decodeTo<Schema.$Array<Schema.String>, Schema.Union<readonly [Schema.String, Schema.$Array<Schema.String>]>, never, never>>>;
    };
    extras: {
        sortable: readonly ["startedAt", "createdAt", "updatedAt", "title", "listeners"];
        expandable: ("playlist" | "show" | "tape" | "track")[];
        selectable: readonly ("airingId" | "album" | "appleMusicId" | "artist" | "artworkSource" | "artworkUrl" | "composer" | "correctedArtist" | "correctedComposer" | "correctedIsrc" | "correlatedAt" | "correlation" | "createdAt" | "deletedAt" | "endedAt" | "historyImportId" | "id" | "isrc" | "iswc" | "kind" | "label" | "listeners" | "matchedAlbum" | "matchedArtist" | "matchedTitle" | "playlistEntryId" | "playlistId" | "rule" | "showId" | "source" | "spotifyId" | "startedAt" | "stationId" | "stationTrackId" | "tapeId" | "tidalId" | "title" | "trackId" | "updatedAt")[];
    };
    query: {
        limit: Schema.optional<Schema.decodeTo<Schema.Number, Schema.String, never, never>>;
        cursor: Schema.optional<Schema.refine<import("../../types/src/index.js").PageCursor, Schema.String>>;
        q: Schema.optional<Schema.String>;
        sort: Schema.optional<Schema.refine<readonly import("./list-resource.js").SortKey<"createdAt" | "listeners" | "startedAt" | "title" | "updatedAt">[], Schema.decodeTo<Schema.$Array<Schema.String>, Schema.Union<readonly [Schema.String, Schema.$Array<Schema.String>]>, never, never>>>;
        expand: Schema.optional<Schema.refine<readonly ("playlist" | "show" | "tape" | "track")[], Schema.decodeTo<Schema.$Array<Schema.String>, Schema.Union<readonly [Schema.String, Schema.$Array<Schema.String>]>, never, never>>>;
        fields: Schema.optional<Schema.refine<readonly ("airingId" | "album" | "appleMusicId" | "artist" | "artworkSource" | "artworkUrl" | "composer" | "correctedArtist" | "correctedComposer" | "correctedIsrc" | "correlatedAt" | "correlation" | "createdAt" | "deletedAt" | "endedAt" | "historyImportId" | "id" | "isrc" | "iswc" | "kind" | "label" | "listeners" | "matchedAlbum" | "matchedArtist" | "matchedTitle" | "playlistEntryId" | "playlistId" | "rule" | "showId" | "source" | "spotifyId" | "startedAt" | "stationId" | "stationTrackId" | "tapeId" | "tidalId" | "title" | "trackId" | "updatedAt")[], Schema.decodeTo<Schema.$Array<Schema.String>, Schema.Union<readonly [Schema.String, Schema.$Array<Schema.String>]>, never, never>>>;
    };
    success: Schema.Union<readonly [Schema.Struct<{
        readonly items: Schema.$Array<Schema.Struct<{
            readonly id: Schema.refine<import("../../types/src/index.js").Uuid<import("../../db/src/index.js").Play>, Schema.String>;
        } & import("./list-resource.js").OptionalFields<{
            readonly createdAt: Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>;
            readonly updatedAt: Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>;
            readonly deletedAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>>>;
            readonly stationId: Schema.refine<import("../../types/src/index.js").Uuid<import("../../db/src/index.js").Station>, Schema.String>;
            readonly source: Schema.Literals<readonly ["live", "backup", "clock", "import"]>;
            readonly title: Schema.NonEmptyString;
            readonly artist: Schema.optionalKey<Schema.NullishOr<Schema.String>>;
            readonly album: Schema.optionalKey<Schema.NullishOr<Schema.String>>;
            readonly trackId: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Uuid<import("../../db/src/index.js").Track>, Schema.String>>>;
            readonly tapeId: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Uuid<import("../../db/src/index.js").Tape>, Schema.String>>>;
            readonly stationTrackId: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Uuid<import("../../db/src/index.js").StationTrack>, Schema.String>>>;
            readonly airingId: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Uuid<import("../../db/src/index.js").Airing>, Schema.String>>>;
            readonly showId: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Uuid<import("../../db/src/index.js").Show>, Schema.String>>>;
            readonly playlistId: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Uuid<import("../../db/src/index.js").Playlist>, Schema.String>>>;
            readonly playlistEntryId: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Uuid<import("../../db/src/index.js").PlaylistEntry>, Schema.String>>>;
            readonly rule: Schema.optionalKey<Schema.NullishOr<Schema.String>>;
            readonly startedAt: Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>;
            readonly endedAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>>>;
            readonly listeners: Schema.Int;
            readonly isrc: Schema.optionalKey<Schema.NullishOr<Schema.decodeTo<Schema.refine<import("../../types/src/index.js").Isrc, Schema.String>, Schema.String, never, never>>>;
            readonly label: Schema.optionalKey<Schema.NullishOr<Schema.String>>;
            readonly composer: Schema.optionalKey<Schema.NullishOr<Schema.String>>;
            readonly iswc: Schema.optionalKey<Schema.NullishOr<Schema.decodeTo<Schema.refine<import("../../types/src/index.js").Iswc, Schema.String>, Schema.String, never, never>>>;
            readonly correctedIsrc: Schema.optionalKey<Schema.NullishOr<Schema.decodeTo<Schema.refine<import("../../types/src/index.js").Isrc, Schema.String>, Schema.String, never, never>>>;
            readonly correctedArtist: Schema.optionalKey<Schema.NullishOr<Schema.String>>;
            readonly correctedComposer: Schema.optionalKey<Schema.NullishOr<Schema.String>>;
            readonly matchedTitle: Schema.optionalKey<Schema.NullishOr<Schema.NonEmptyString>>;
            readonly matchedArtist: Schema.optionalKey<Schema.NullishOr<Schema.String>>;
            readonly matchedAlbum: Schema.optionalKey<Schema.NullishOr<Schema.String>>;
            readonly artworkUrl: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Url, Schema.String>>>;
            readonly artworkSource: Schema.optionalKey<Schema.NullishOr<Schema.Literals<readonly ["spotify", "appleMusic", "tidal"]>>>;
            readonly spotifyId: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").ExternalId<"spotifyTrack">, Schema.NonEmptyString>>>;
            readonly appleMusicId: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").ExternalId<"appleMusicSong">, Schema.NonEmptyString>>>;
            readonly tidalId: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").ExternalId<"tidalTrack">, Schema.NonEmptyString>>>;
            readonly correlation: Schema.optionalKey<Schema.NullishOr<Schema.Literals<readonly ["pending", "matched", "no-match", "rejected"]>>>;
            readonly correlatedAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>>>;
            readonly kind: Schema.Literals<readonly ["track", "talk", "station-id"]>;
            readonly historyImportId: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Uuid<import("../../db/src/index.js").HistoryImport>, Schema.String>>>;
        }> & import("./list-resource.js").RelationFields<{
            readonly track: import("./list-resource.js").Relation<"trackId", Schema.Struct<{
                readonly createdAt: Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>;
                readonly updatedAt: Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>;
                readonly deletedAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>>>;
                readonly id: Schema.refine<import("../../types/src/index.js").Uuid<import("../../db/src/index.js").Track>, Schema.String>;
                readonly title: Schema.NonEmptyString;
                readonly artist: Schema.optionalKey<Schema.NullishOr<Schema.String>>;
                readonly album: Schema.optionalKey<Schema.NullishOr<Schema.String>>;
                readonly isrc: Schema.optionalKey<Schema.NullishOr<Schema.decodeTo<Schema.refine<import("../../types/src/index.js").Isrc, Schema.String>, Schema.String, never, never>>>;
                readonly label: Schema.optionalKey<Schema.NullishOr<Schema.String>>;
                readonly composer: Schema.optionalKey<Schema.NullishOr<Schema.String>>;
                readonly iswc: Schema.optionalKey<Schema.NullishOr<Schema.decodeTo<Schema.refine<import("../../types/src/index.js").Iswc, Schema.String>, Schema.String, never, never>>>;
                readonly durationMs: Schema.Int;
                readonly objectKey: Schema.refine<import("../../types/src/index.js").ObjectKey, Schema.NonEmptyString>;
                readonly contentType: Schema.refine<import("../../types/src/index.js").MediaType, Schema.String>;
                readonly bytes: Schema.Int;
                readonly uploadedAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>>>;
                readonly manifestKey: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").ObjectKey, Schema.NonEmptyString>>>;
                readonly segmentedAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>>>;
                readonly segmentError: Schema.optionalKey<Schema.NullishOr<Schema.String>>;
                readonly playCount: Schema.Int;
                readonly lastPlayedAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>>>;
                readonly uploadedBy: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").MemberId, Schema.String>>>;
                readonly purgedAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>>>;
                readonly matchedTitle: Schema.optionalKey<Schema.NullishOr<Schema.NonEmptyString>>;
                readonly matchedArtist: Schema.optionalKey<Schema.NullishOr<Schema.String>>;
                readonly matchedAlbum: Schema.optionalKey<Schema.NullishOr<Schema.String>>;
                readonly artworkUrl: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Url, Schema.String>>>;
                readonly artworkSource: Schema.optionalKey<Schema.NullishOr<Schema.Literals<readonly ["spotify", "appleMusic", "tidal"]>>>;
                readonly spotifyId: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").ExternalId<"spotifyTrack">, Schema.NonEmptyString>>>;
                readonly appleMusicId: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").ExternalId<"appleMusicSong">, Schema.NonEmptyString>>>;
                readonly tidalId: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").ExternalId<"tidalTrack">, Schema.NonEmptyString>>>;
                readonly correlation: Schema.optionalKey<Schema.NullishOr<Schema.Literals<readonly ["pending", "matched", "no-match", "rejected"]>>>;
                readonly correlatedAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>>>;
                readonly correlationAskedAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>>>;
                readonly isrcSource: Schema.optionalKey<Schema.NullishOr<Schema.Literals<readonly ["match"]>>>;
                readonly labelSource: Schema.optionalKey<Schema.NullishOr<Schema.Literals<readonly ["match"]>>>;
                readonly composerSource: Schema.optionalKey<Schema.NullishOr<Schema.Literals<readonly ["match"]>>>;
                readonly iswcSource: Schema.optionalKey<Schema.NullishOr<Schema.Literals<readonly ["match"]>>>;
                readonly tags: Schema.$Array<Schema.NonEmptyString>;
            }>>;
            readonly tape: import("./list-resource.js").Relation<"tapeId", Schema.Union<readonly [Schema.Struct<{
                readonly createdAt: Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>;
                readonly updatedAt: Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>;
                readonly deletedAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>>>;
                readonly id: Schema.refine<import("../../types/src/index.js").Uuid<import("../../db/src/index.js").Tape>, Schema.String>;
                readonly stationId: Schema.refine<import("../../types/src/index.js").Uuid<import("../../db/src/index.js").Station>, Schema.String>;
                readonly slug: Schema.refine<import("../../types/src/index.js").Slug<import("../../db/src/index.js").Tape>, Schema.String>;
                readonly title: Schema.NonEmptyString;
                readonly description: Schema.optionalKey<Schema.NullishOr<Schema.String>>;
                readonly durationMs: Schema.Int;
                readonly recordedAt: Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>;
                readonly publishedAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>>>;
                readonly hasAudio: Schema.decodeTo<Schema.Boolean, Schema.Number, never, never>;
                readonly airingId: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Uuid<import("../../db/src/index.js").Airing>, Schema.String>>>;
                readonly playCount: Schema.Int;
                readonly lastPlayedAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>>>;
                readonly purgedAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>>>;
                readonly kind: Schema.Literal<"file">;
                readonly objectKey: Schema.refine<import("../../types/src/index.js").ObjectKey, Schema.NonEmptyString>;
                readonly contentType: Schema.refine<import("../../types/src/index.js").MediaType, Schema.String>;
                readonly bytes: Schema.Int;
                readonly manifestKey: Schema.Null;
                readonly tags: Schema.$Array<Schema.NonEmptyString>;
                readonly showId: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Uuid<import("../../db/src/index.js").Show>, Schema.String>>>;
            }>, Schema.Struct<{
                readonly createdAt: Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>;
                readonly updatedAt: Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>;
                readonly deletedAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>>>;
                readonly id: Schema.refine<import("../../types/src/index.js").Uuid<import("../../db/src/index.js").Tape>, Schema.String>;
                readonly stationId: Schema.refine<import("../../types/src/index.js").Uuid<import("../../db/src/index.js").Station>, Schema.String>;
                readonly slug: Schema.refine<import("../../types/src/index.js").Slug<import("../../db/src/index.js").Tape>, Schema.String>;
                readonly title: Schema.NonEmptyString;
                readonly description: Schema.optionalKey<Schema.NullishOr<Schema.String>>;
                readonly durationMs: Schema.Int;
                readonly recordedAt: Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>;
                readonly publishedAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>>>;
                readonly hasAudio: Schema.decodeTo<Schema.Boolean, Schema.Number, never, never>;
                readonly airingId: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Uuid<import("../../db/src/index.js").Airing>, Schema.String>>>;
                readonly playCount: Schema.Int;
                readonly lastPlayedAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>>>;
                readonly purgedAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>>>;
                readonly kind: Schema.Literal<"manifest">;
                readonly objectKey: Schema.Null;
                readonly contentType: Schema.Null;
                readonly bytes: Schema.Null;
                readonly manifestKey: Schema.refine<import("../../types/src/index.js").ObjectKey, Schema.NonEmptyString>;
                readonly tags: Schema.$Array<Schema.NonEmptyString>;
                readonly showId: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Uuid<import("../../db/src/index.js").Show>, Schema.String>>>;
            }>]>>;
            readonly show: import("./list-resource.js").Relation<"showId", Schema.Struct<{
                readonly createdAt: Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>;
                readonly updatedAt: Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>;
                readonly deletedAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>>>;
                readonly id: Schema.refine<import("../../types/src/index.js").Uuid<import("../../db/src/index.js").Show>, Schema.String>;
                readonly stationId: Schema.refine<import("../../types/src/index.js").Uuid<import("../../db/src/index.js").Station>, Schema.String>;
                readonly hostId: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").MemberId, Schema.String>>>;
                readonly name: Schema.NonEmptyString;
                readonly description: Schema.optionalKey<Schema.NullishOr<Schema.String>>;
                readonly hostAlias: Schema.optionalKey<Schema.NullishOr<Schema.String>>;
                readonly backupPlaylistId: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Uuid<import("../../db/src/index.js").Playlist>, Schema.String>>>;
                readonly recording: Schema.optionalKey<Schema.NullishOr<Schema.Boolean>>;
                readonly intro: Schema.optionalKey<Schema.NullishOr<Schema.Union<readonly [Schema.Struct<{
                    readonly kind: Schema.Literal<"none">;
                }>, Schema.Struct<{
                    readonly kind: Schema.Literal<"track">;
                    readonly trackId: Schema.refine<import("../../types/src/index.js").Uuid<import("../../db/src/index.js").Track>, Schema.String>;
                }>, Schema.Struct<{
                    readonly kind: Schema.Literal<"tag">;
                    readonly tagId: Schema.refine<import("../../types/src/index.js").Uuid<import("../../db/src/index.js").Tag>, Schema.String>;
                }>]>>>;
                readonly overrunMs: Schema.optionalKey<Schema.NullishOr<Schema.Int>>;
                readonly hostName: Schema.optionalKey<Schema.NullishOr<Schema.String>>;
                readonly hostEmail: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Email, Schema.String>>>;
                readonly scheduledBlocks: Schema.Int;
                readonly tags: Schema.$Array<Schema.NonEmptyString>;
            }>>;
            readonly playlist: import("./list-resource.js").Relation<"playlistId", Schema.Struct<{
                readonly createdAt: Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>;
                readonly updatedAt: Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>;
                readonly deletedAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>>>;
                readonly id: Schema.refine<import("../../types/src/index.js").Uuid<import("../../db/src/index.js").Playlist>, Schema.String>;
                readonly name: Schema.NonEmptyString;
                readonly description: Schema.optionalKey<Schema.NullishOr<Schema.String>>;
                readonly showId: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Uuid<import("../../db/src/index.js").Show>, Schema.String>>>;
                readonly ownerName: Schema.optionalKey<Schema.NullishOr<Schema.String>>;
                readonly entryCount: Schema.Int;
                readonly ruleCount: Schema.Int;
                readonly totalDurationMs: Schema.Int;
                readonly tags: Schema.$Array<Schema.NonEmptyString>;
            }>>;
        }>>>;
        readonly nextCursor: Schema.NullOr<Schema.refine<import("../../types/src/index.js").PageCursor, Schema.String>>;
        readonly fields: Schema.$Array<Schema.Literals<readonly ("airingId" | "album" | "appleMusicId" | "artist" | "artworkSource" | "artworkUrl" | "composer" | "correctedArtist" | "correctedComposer" | "correctedIsrc" | "correlatedAt" | "correlation" | "createdAt" | "deletedAt" | "endedAt" | "historyImportId" | "id" | "isrc" | "iswc" | "kind" | "label" | "listeners" | "matchedAlbum" | "matchedArtist" | "matchedTitle" | "playlistEntryId" | "playlistId" | "rule" | "showId" | "source" | "spotifyId" | "startedAt" | "stationId" | "stationTrackId" | "tapeId" | "tidalId" | "title" | "trackId" | "updatedAt")[]>>;
    }>, Schema.Struct<{
        readonly items: Schema.$Array<Schema.Struct<{
            readonly createdAt: Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>;
            readonly updatedAt: Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>;
            readonly deletedAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>>>;
            readonly id: Schema.refine<import("../../types/src/index.js").Uuid<import("../../db/src/index.js").Play>, Schema.String>;
            readonly stationId: Schema.refine<import("../../types/src/index.js").Uuid<import("../../db/src/index.js").Station>, Schema.String>;
            readonly source: Schema.Literals<readonly ["live", "backup", "clock", "import"]>;
            readonly title: Schema.NonEmptyString;
            readonly artist: Schema.optionalKey<Schema.NullishOr<Schema.String>>;
            readonly album: Schema.optionalKey<Schema.NullishOr<Schema.String>>;
            readonly trackId: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Uuid<import("../../db/src/index.js").Track>, Schema.String>>>;
            readonly tapeId: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Uuid<import("../../db/src/index.js").Tape>, Schema.String>>>;
            readonly stationTrackId: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Uuid<import("../../db/src/index.js").StationTrack>, Schema.String>>>;
            readonly airingId: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Uuid<import("../../db/src/index.js").Airing>, Schema.String>>>;
            readonly showId: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Uuid<import("../../db/src/index.js").Show>, Schema.String>>>;
            readonly playlistId: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Uuid<import("../../db/src/index.js").Playlist>, Schema.String>>>;
            readonly playlistEntryId: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Uuid<import("../../db/src/index.js").PlaylistEntry>, Schema.String>>>;
            readonly rule: Schema.optionalKey<Schema.NullishOr<Schema.String>>;
            readonly startedAt: Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>;
            readonly endedAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>>>;
            readonly listeners: Schema.Int;
            readonly isrc: Schema.optionalKey<Schema.NullishOr<Schema.decodeTo<Schema.refine<import("../../types/src/index.js").Isrc, Schema.String>, Schema.String, never, never>>>;
            readonly label: Schema.optionalKey<Schema.NullishOr<Schema.String>>;
            readonly composer: Schema.optionalKey<Schema.NullishOr<Schema.String>>;
            readonly iswc: Schema.optionalKey<Schema.NullishOr<Schema.decodeTo<Schema.refine<import("../../types/src/index.js").Iswc, Schema.String>, Schema.String, never, never>>>;
            readonly correctedIsrc: Schema.optionalKey<Schema.NullishOr<Schema.decodeTo<Schema.refine<import("../../types/src/index.js").Isrc, Schema.String>, Schema.String, never, never>>>;
            readonly correctedArtist: Schema.optionalKey<Schema.NullishOr<Schema.String>>;
            readonly correctedComposer: Schema.optionalKey<Schema.NullishOr<Schema.String>>;
            readonly matchedTitle: Schema.optionalKey<Schema.NullishOr<Schema.NonEmptyString>>;
            readonly matchedArtist: Schema.optionalKey<Schema.NullishOr<Schema.String>>;
            readonly matchedAlbum: Schema.optionalKey<Schema.NullishOr<Schema.String>>;
            readonly artworkUrl: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Url, Schema.String>>>;
            readonly artworkSource: Schema.optionalKey<Schema.NullishOr<Schema.Literals<readonly ["spotify", "appleMusic", "tidal"]>>>;
            readonly spotifyId: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").ExternalId<"spotifyTrack">, Schema.NonEmptyString>>>;
            readonly appleMusicId: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").ExternalId<"appleMusicSong">, Schema.NonEmptyString>>>;
            readonly tidalId: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").ExternalId<"tidalTrack">, Schema.NonEmptyString>>>;
            readonly correlation: Schema.optionalKey<Schema.NullishOr<Schema.Literals<readonly ["pending", "matched", "no-match", "rejected"]>>>;
            readonly correlatedAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>>>;
            readonly kind: Schema.Literals<readonly ["track", "talk", "station-id"]>;
            readonly historyImportId: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Uuid<import("../../db/src/index.js").HistoryImport>, Schema.String>>>;
            readonly track: Schema.optionalKey<Schema.NullOr<Schema.Struct<{
                readonly createdAt: Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>;
                readonly updatedAt: Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>;
                readonly deletedAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>>>;
                readonly id: Schema.refine<import("../../types/src/index.js").Uuid<import("../../db/src/index.js").Track>, Schema.String>;
                readonly title: Schema.NonEmptyString;
                readonly artist: Schema.optionalKey<Schema.NullishOr<Schema.String>>;
                readonly album: Schema.optionalKey<Schema.NullishOr<Schema.String>>;
                readonly isrc: Schema.optionalKey<Schema.NullishOr<Schema.decodeTo<Schema.refine<import("../../types/src/index.js").Isrc, Schema.String>, Schema.String, never, never>>>;
                readonly label: Schema.optionalKey<Schema.NullishOr<Schema.String>>;
                readonly composer: Schema.optionalKey<Schema.NullishOr<Schema.String>>;
                readonly iswc: Schema.optionalKey<Schema.NullishOr<Schema.decodeTo<Schema.refine<import("../../types/src/index.js").Iswc, Schema.String>, Schema.String, never, never>>>;
                readonly durationMs: Schema.Int;
                readonly objectKey: Schema.refine<import("../../types/src/index.js").ObjectKey, Schema.NonEmptyString>;
                readonly contentType: Schema.refine<import("../../types/src/index.js").MediaType, Schema.String>;
                readonly bytes: Schema.Int;
                readonly uploadedAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>>>;
                readonly manifestKey: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").ObjectKey, Schema.NonEmptyString>>>;
                readonly segmentedAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>>>;
                readonly segmentError: Schema.optionalKey<Schema.NullishOr<Schema.String>>;
                readonly playCount: Schema.Int;
                readonly lastPlayedAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>>>;
                readonly uploadedBy: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").MemberId, Schema.String>>>;
                readonly purgedAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>>>;
                readonly matchedTitle: Schema.optionalKey<Schema.NullishOr<Schema.NonEmptyString>>;
                readonly matchedArtist: Schema.optionalKey<Schema.NullishOr<Schema.String>>;
                readonly matchedAlbum: Schema.optionalKey<Schema.NullishOr<Schema.String>>;
                readonly artworkUrl: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Url, Schema.String>>>;
                readonly artworkSource: Schema.optionalKey<Schema.NullishOr<Schema.Literals<readonly ["spotify", "appleMusic", "tidal"]>>>;
                readonly spotifyId: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").ExternalId<"spotifyTrack">, Schema.NonEmptyString>>>;
                readonly appleMusicId: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").ExternalId<"appleMusicSong">, Schema.NonEmptyString>>>;
                readonly tidalId: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").ExternalId<"tidalTrack">, Schema.NonEmptyString>>>;
                readonly correlation: Schema.optionalKey<Schema.NullishOr<Schema.Literals<readonly ["pending", "matched", "no-match", "rejected"]>>>;
                readonly correlatedAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>>>;
                readonly correlationAskedAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>>>;
                readonly isrcSource: Schema.optionalKey<Schema.NullishOr<Schema.Literals<readonly ["match"]>>>;
                readonly labelSource: Schema.optionalKey<Schema.NullishOr<Schema.Literals<readonly ["match"]>>>;
                readonly composerSource: Schema.optionalKey<Schema.NullishOr<Schema.Literals<readonly ["match"]>>>;
                readonly iswcSource: Schema.optionalKey<Schema.NullishOr<Schema.Literals<readonly ["match"]>>>;
                readonly tags: Schema.$Array<Schema.NonEmptyString>;
            }>>>;
            readonly tape: Schema.optionalKey<Schema.NullOr<Schema.Union<readonly [Schema.Struct<{
                readonly createdAt: Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>;
                readonly updatedAt: Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>;
                readonly deletedAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>>>;
                readonly id: Schema.refine<import("../../types/src/index.js").Uuid<import("../../db/src/index.js").Tape>, Schema.String>;
                readonly stationId: Schema.refine<import("../../types/src/index.js").Uuid<import("../../db/src/index.js").Station>, Schema.String>;
                readonly slug: Schema.refine<import("../../types/src/index.js").Slug<import("../../db/src/index.js").Tape>, Schema.String>;
                readonly title: Schema.NonEmptyString;
                readonly description: Schema.optionalKey<Schema.NullishOr<Schema.String>>;
                readonly durationMs: Schema.Int;
                readonly recordedAt: Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>;
                readonly publishedAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>>>;
                readonly hasAudio: Schema.decodeTo<Schema.Boolean, Schema.Number, never, never>;
                readonly airingId: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Uuid<import("../../db/src/index.js").Airing>, Schema.String>>>;
                readonly playCount: Schema.Int;
                readonly lastPlayedAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>>>;
                readonly purgedAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>>>;
                readonly kind: Schema.Literal<"file">;
                readonly objectKey: Schema.refine<import("../../types/src/index.js").ObjectKey, Schema.NonEmptyString>;
                readonly contentType: Schema.refine<import("../../types/src/index.js").MediaType, Schema.String>;
                readonly bytes: Schema.Int;
                readonly manifestKey: Schema.Null;
                readonly tags: Schema.$Array<Schema.NonEmptyString>;
                readonly showId: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Uuid<import("../../db/src/index.js").Show>, Schema.String>>>;
            }>, Schema.Struct<{
                readonly createdAt: Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>;
                readonly updatedAt: Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>;
                readonly deletedAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>>>;
                readonly id: Schema.refine<import("../../types/src/index.js").Uuid<import("../../db/src/index.js").Tape>, Schema.String>;
                readonly stationId: Schema.refine<import("../../types/src/index.js").Uuid<import("../../db/src/index.js").Station>, Schema.String>;
                readonly slug: Schema.refine<import("../../types/src/index.js").Slug<import("../../db/src/index.js").Tape>, Schema.String>;
                readonly title: Schema.NonEmptyString;
                readonly description: Schema.optionalKey<Schema.NullishOr<Schema.String>>;
                readonly durationMs: Schema.Int;
                readonly recordedAt: Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>;
                readonly publishedAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>>>;
                readonly hasAudio: Schema.decodeTo<Schema.Boolean, Schema.Number, never, never>;
                readonly airingId: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Uuid<import("../../db/src/index.js").Airing>, Schema.String>>>;
                readonly playCount: Schema.Int;
                readonly lastPlayedAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>>>;
                readonly purgedAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>>>;
                readonly kind: Schema.Literal<"manifest">;
                readonly objectKey: Schema.Null;
                readonly contentType: Schema.Null;
                readonly bytes: Schema.Null;
                readonly manifestKey: Schema.refine<import("../../types/src/index.js").ObjectKey, Schema.NonEmptyString>;
                readonly tags: Schema.$Array<Schema.NonEmptyString>;
                readonly showId: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Uuid<import("../../db/src/index.js").Show>, Schema.String>>>;
            }>]>>>;
            readonly show: Schema.optionalKey<Schema.NullOr<Schema.Struct<{
                readonly createdAt: Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>;
                readonly updatedAt: Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>;
                readonly deletedAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>>>;
                readonly id: Schema.refine<import("../../types/src/index.js").Uuid<import("../../db/src/index.js").Show>, Schema.String>;
                readonly stationId: Schema.refine<import("../../types/src/index.js").Uuid<import("../../db/src/index.js").Station>, Schema.String>;
                readonly hostId: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").MemberId, Schema.String>>>;
                readonly name: Schema.NonEmptyString;
                readonly description: Schema.optionalKey<Schema.NullishOr<Schema.String>>;
                readonly hostAlias: Schema.optionalKey<Schema.NullishOr<Schema.String>>;
                readonly backupPlaylistId: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Uuid<import("../../db/src/index.js").Playlist>, Schema.String>>>;
                readonly recording: Schema.optionalKey<Schema.NullishOr<Schema.Boolean>>;
                readonly intro: Schema.optionalKey<Schema.NullishOr<Schema.Union<readonly [Schema.Struct<{
                    readonly kind: Schema.Literal<"none">;
                }>, Schema.Struct<{
                    readonly kind: Schema.Literal<"track">;
                    readonly trackId: Schema.refine<import("../../types/src/index.js").Uuid<import("../../db/src/index.js").Track>, Schema.String>;
                }>, Schema.Struct<{
                    readonly kind: Schema.Literal<"tag">;
                    readonly tagId: Schema.refine<import("../../types/src/index.js").Uuid<import("../../db/src/index.js").Tag>, Schema.String>;
                }>]>>>;
                readonly overrunMs: Schema.optionalKey<Schema.NullishOr<Schema.Int>>;
                readonly hostName: Schema.optionalKey<Schema.NullishOr<Schema.String>>;
                readonly hostEmail: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Email, Schema.String>>>;
                readonly scheduledBlocks: Schema.Int;
                readonly tags: Schema.$Array<Schema.NonEmptyString>;
            }>>>;
            readonly playlist: Schema.optionalKey<Schema.NullOr<Schema.Struct<{
                readonly createdAt: Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>;
                readonly updatedAt: Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>;
                readonly deletedAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>>>;
                readonly id: Schema.refine<import("../../types/src/index.js").Uuid<import("../../db/src/index.js").Playlist>, Schema.String>;
                readonly name: Schema.NonEmptyString;
                readonly description: Schema.optionalKey<Schema.NullishOr<Schema.String>>;
                readonly showId: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Uuid<import("../../db/src/index.js").Show>, Schema.String>>>;
                readonly ownerName: Schema.optionalKey<Schema.NullishOr<Schema.String>>;
                readonly entryCount: Schema.Int;
                readonly ruleCount: Schema.Int;
                readonly totalDurationMs: Schema.Int;
                readonly tags: Schema.$Array<Schema.NonEmptyString>;
            }>>>;
        }>>;
        readonly nextCursor: Schema.NullOr<Schema.refine<import("../../types/src/index.js").PageCursor, Schema.String>>;
    }>]>;
};
export declare const auditResource: {
    name: string;
    item: Schema.Struct<{
        readonly id: Schema.refine<import("../../types/src/index.js").Uuid<import("../../db/src/index.js").AuditEvent>, Schema.String>;
        readonly at: Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>;
        readonly stationId: Schema.refine<import("../../types/src/index.js").Uuid<import("../../db/src/index.js").Station>, Schema.String>;
        readonly actorKind: Schema.Literals<readonly ["member", "platform", "relay", "station-token", "api-token", "oauth-app", "system"]>;
        readonly actorId: Schema.NullOr<Schema.String>;
        readonly actorLabel: Schema.NullOr<Schema.String>;
        readonly kind: Schema.Union<readonly [Schema.Union<readonly [Schema.Literals<readonly ["auth.signed-in", "auth.signed-out", "auth.session-expired", "auth.passkey-added", "auth.password-changed", "auth.locked-out", "air.went-live", "air.left-air", "air.held", "air.kicked", "air.cut-off", "air.refused", "air.taken-over", "team.invited", "team.joined", "team.role-changed", "team.removed", "token.minted", "token.revoked", "app.approved", "app.revoked", "import.ran", "platform.acted", "webhook.rotated", "royalty.target-updated", "royalty.credentials-cleared", "royalty.credential-removed", "royalty.key-generated", "royalty.submitted", "royalty.submission-acted", "royalty.issue-acted", "royalty.enriched", "history.uploaded", "history.reviewed", "history.applied", "history.undone", "royalty.surveyed", "audience.uploaded", "audience.reviewed", "audience.applied", "audience.undone", "audience.discarded"]>, Schema.TemplateLiteral<readonly [Schema.Literals<readonly ["station", "track", "tag", "playlist", "scheduleEntry", "tape", "show", "team", "play", "role", "liveGrant", "audit", "view", "retentionRule", "retentionRun", "reportDelivery", "royaltyTarget", "royaltySubmission", "royaltyIssue", "historyImport", "royaltySurvey", "audienceImport", "webhook", "sourceKey", "auth", "air"]>, ".", Schema.Literals<readonly ["created", "updated", "deleted", "tagged", "resegmented", "revoked", "rotated", "regenerated", "trashed", "restored", "purged", "archived", "skipped-in-rotation"]>]>]>, Schema.refine<import("../../db/src/index.js").UnrecognisedAuditKind, Schema.String>]>;
        readonly subjectType: Schema.NullOr<Schema.String>;
        readonly subjectId: Schema.NullOr<Schema.String>;
        readonly detail: Schema.Unknown;
        readonly requestId: Schema.NullOr<Schema.refine<import("../../types/src/index.js").ExternalId<"cloudflareRay">, Schema.NonEmptyString>>;
    }>;
    key: "id";
    sortable: readonly ["at", "kind"];
    relations: {};
    fields: readonly ("actorId" | "actorKind" | "actorLabel" | "at" | "detail" | "id" | "kind" | "requestId" | "stationId" | "subjectId" | "subjectType")[];
    full: Schema.Struct<{
        readonly id: Schema.refine<import("../../types/src/index.js").Uuid<import("../../db/src/index.js").AuditEvent>, Schema.String>;
        readonly at: Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>;
        readonly stationId: Schema.refine<import("../../types/src/index.js").Uuid<import("../../db/src/index.js").Station>, Schema.String>;
        readonly actorKind: Schema.Literals<readonly ["member", "platform", "relay", "station-token", "api-token", "oauth-app", "system"]>;
        readonly actorId: Schema.NullOr<Schema.String>;
        readonly actorLabel: Schema.NullOr<Schema.String>;
        readonly kind: Schema.Union<readonly [Schema.Union<readonly [Schema.Literals<readonly ["auth.signed-in", "auth.signed-out", "auth.session-expired", "auth.passkey-added", "auth.password-changed", "auth.locked-out", "air.went-live", "air.left-air", "air.held", "air.kicked", "air.cut-off", "air.refused", "air.taken-over", "team.invited", "team.joined", "team.role-changed", "team.removed", "token.minted", "token.revoked", "app.approved", "app.revoked", "import.ran", "platform.acted", "webhook.rotated", "royalty.target-updated", "royalty.credentials-cleared", "royalty.credential-removed", "royalty.key-generated", "royalty.submitted", "royalty.submission-acted", "royalty.issue-acted", "royalty.enriched", "history.uploaded", "history.reviewed", "history.applied", "history.undone", "royalty.surveyed", "audience.uploaded", "audience.reviewed", "audience.applied", "audience.undone", "audience.discarded"]>, Schema.TemplateLiteral<readonly [Schema.Literals<readonly ["station", "track", "tag", "playlist", "scheduleEntry", "tape", "show", "team", "play", "role", "liveGrant", "audit", "view", "retentionRule", "retentionRun", "reportDelivery", "royaltyTarget", "royaltySubmission", "royaltyIssue", "historyImport", "royaltySurvey", "audienceImport", "webhook", "sourceKey", "auth", "air"]>, ".", Schema.Literals<readonly ["created", "updated", "deleted", "tagged", "resegmented", "revoked", "rotated", "regenerated", "trashed", "restored", "purged", "archived", "skipped-in-rotation"]>]>]>, Schema.refine<import("../../db/src/index.js").UnrecognisedAuditKind, Schema.String>]>;
        readonly subjectType: Schema.NullOr<Schema.String>;
        readonly subjectId: Schema.NullOr<Schema.String>;
        readonly detail: Schema.Unknown;
        readonly requestId: Schema.NullOr<Schema.refine<import("../../types/src/index.js").ExternalId<"cloudflareRay">, Schema.NonEmptyString>>;
    }>;
    projected: Schema.Struct<{
        readonly id: Schema.refine<import("../../types/src/index.js").Uuid<import("../../db/src/index.js").AuditEvent>, Schema.String>;
    } & import("./list-resource.js").OptionalFields<{
        readonly at: Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>;
        readonly stationId: Schema.refine<import("../../types/src/index.js").Uuid<import("../../db/src/index.js").Station>, Schema.String>;
        readonly actorKind: Schema.Literals<readonly ["member", "platform", "relay", "station-token", "api-token", "oauth-app", "system"]>;
        readonly actorId: Schema.NullOr<Schema.String>;
        readonly actorLabel: Schema.NullOr<Schema.String>;
        readonly kind: Schema.Union<readonly [Schema.Union<readonly [Schema.Literals<readonly ["auth.signed-in", "auth.signed-out", "auth.session-expired", "auth.passkey-added", "auth.password-changed", "auth.locked-out", "air.went-live", "air.left-air", "air.held", "air.kicked", "air.cut-off", "air.refused", "air.taken-over", "team.invited", "team.joined", "team.role-changed", "team.removed", "token.minted", "token.revoked", "app.approved", "app.revoked", "import.ran", "platform.acted", "webhook.rotated", "royalty.target-updated", "royalty.credentials-cleared", "royalty.credential-removed", "royalty.key-generated", "royalty.submitted", "royalty.submission-acted", "royalty.issue-acted", "royalty.enriched", "history.uploaded", "history.reviewed", "history.applied", "history.undone", "royalty.surveyed", "audience.uploaded", "audience.reviewed", "audience.applied", "audience.undone", "audience.discarded"]>, Schema.TemplateLiteral<readonly [Schema.Literals<readonly ["station", "track", "tag", "playlist", "scheduleEntry", "tape", "show", "team", "play", "role", "liveGrant", "audit", "view", "retentionRule", "retentionRun", "reportDelivery", "royaltyTarget", "royaltySubmission", "royaltyIssue", "historyImport", "royaltySurvey", "audienceImport", "webhook", "sourceKey", "auth", "air"]>, ".", Schema.Literals<readonly ["created", "updated", "deleted", "tagged", "resegmented", "revoked", "rotated", "regenerated", "trashed", "restored", "purged", "archived", "skipped-in-rotation"]>]>]>, Schema.refine<import("../../db/src/index.js").UnrecognisedAuditKind, Schema.String>]>;
        readonly subjectType: Schema.NullOr<Schema.String>;
        readonly subjectId: Schema.NullOr<Schema.String>;
        readonly detail: Schema.Unknown;
        readonly requestId: Schema.NullOr<Schema.refine<import("../../types/src/index.js").ExternalId<"cloudflareRay">, Schema.NonEmptyString>>;
    }> & import("./list-resource.js").RelationFields<{}>>;
    listQuery: {
        sort: Schema.optional<Schema.refine<readonly import("./list-resource.js").SortKey<"at" | "kind">[], Schema.decodeTo<Schema.$Array<Schema.String>, Schema.Union<readonly [Schema.String, Schema.$Array<Schema.String>]>, never, never>>>;
        expand: Schema.optional<Schema.refine<readonly never[], Schema.decodeTo<Schema.$Array<Schema.String>, Schema.Union<readonly [Schema.String, Schema.$Array<Schema.String>]>, never, never>>>;
        fields: Schema.optional<Schema.refine<readonly ("actorId" | "actorKind" | "actorLabel" | "at" | "detail" | "id" | "kind" | "requestId" | "stationId" | "subjectId" | "subjectType")[], Schema.decodeTo<Schema.$Array<Schema.String>, Schema.Union<readonly [Schema.String, Schema.$Array<Schema.String>]>, never, never>>>;
    };
    extras: {
        sortable: readonly ["at", "kind"];
        expandable: never[];
        selectable: readonly ("actorId" | "actorKind" | "actorLabel" | "at" | "detail" | "id" | "kind" | "requestId" | "stationId" | "subjectId" | "subjectType")[];
    };
    query: {
        limit: Schema.optional<Schema.decodeTo<Schema.Number, Schema.String, never, never>>;
        cursor: Schema.optional<Schema.refine<import("../../types/src/index.js").PageCursor, Schema.String>>;
        q: Schema.optional<Schema.String>;
        sort: Schema.optional<Schema.refine<readonly import("./list-resource.js").SortKey<"at" | "kind">[], Schema.decodeTo<Schema.$Array<Schema.String>, Schema.Union<readonly [Schema.String, Schema.$Array<Schema.String>]>, never, never>>>;
        expand: Schema.optional<Schema.refine<readonly never[], Schema.decodeTo<Schema.$Array<Schema.String>, Schema.Union<readonly [Schema.String, Schema.$Array<Schema.String>]>, never, never>>>;
        fields: Schema.optional<Schema.refine<readonly ("actorId" | "actorKind" | "actorLabel" | "at" | "detail" | "id" | "kind" | "requestId" | "stationId" | "subjectId" | "subjectType")[], Schema.decodeTo<Schema.$Array<Schema.String>, Schema.Union<readonly [Schema.String, Schema.$Array<Schema.String>]>, never, never>>>;
    };
    success: Schema.Union<readonly [Schema.Struct<{
        readonly items: Schema.$Array<Schema.Struct<{
            readonly id: Schema.refine<import("../../types/src/index.js").Uuid<import("../../db/src/index.js").AuditEvent>, Schema.String>;
        } & import("./list-resource.js").OptionalFields<{
            readonly at: Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>;
            readonly stationId: Schema.refine<import("../../types/src/index.js").Uuid<import("../../db/src/index.js").Station>, Schema.String>;
            readonly actorKind: Schema.Literals<readonly ["member", "platform", "relay", "station-token", "api-token", "oauth-app", "system"]>;
            readonly actorId: Schema.NullOr<Schema.String>;
            readonly actorLabel: Schema.NullOr<Schema.String>;
            readonly kind: Schema.Union<readonly [Schema.Union<readonly [Schema.Literals<readonly ["auth.signed-in", "auth.signed-out", "auth.session-expired", "auth.passkey-added", "auth.password-changed", "auth.locked-out", "air.went-live", "air.left-air", "air.held", "air.kicked", "air.cut-off", "air.refused", "air.taken-over", "team.invited", "team.joined", "team.role-changed", "team.removed", "token.minted", "token.revoked", "app.approved", "app.revoked", "import.ran", "platform.acted", "webhook.rotated", "royalty.target-updated", "royalty.credentials-cleared", "royalty.credential-removed", "royalty.key-generated", "royalty.submitted", "royalty.submission-acted", "royalty.issue-acted", "royalty.enriched", "history.uploaded", "history.reviewed", "history.applied", "history.undone", "royalty.surveyed", "audience.uploaded", "audience.reviewed", "audience.applied", "audience.undone", "audience.discarded"]>, Schema.TemplateLiteral<readonly [Schema.Literals<readonly ["station", "track", "tag", "playlist", "scheduleEntry", "tape", "show", "team", "play", "role", "liveGrant", "audit", "view", "retentionRule", "retentionRun", "reportDelivery", "royaltyTarget", "royaltySubmission", "royaltyIssue", "historyImport", "royaltySurvey", "audienceImport", "webhook", "sourceKey", "auth", "air"]>, ".", Schema.Literals<readonly ["created", "updated", "deleted", "tagged", "resegmented", "revoked", "rotated", "regenerated", "trashed", "restored", "purged", "archived", "skipped-in-rotation"]>]>]>, Schema.refine<import("../../db/src/index.js").UnrecognisedAuditKind, Schema.String>]>;
            readonly subjectType: Schema.NullOr<Schema.String>;
            readonly subjectId: Schema.NullOr<Schema.String>;
            readonly detail: Schema.Unknown;
            readonly requestId: Schema.NullOr<Schema.refine<import("../../types/src/index.js").ExternalId<"cloudflareRay">, Schema.NonEmptyString>>;
        }> & import("./list-resource.js").RelationFields<{}>>>;
        readonly nextCursor: Schema.NullOr<Schema.refine<import("../../types/src/index.js").PageCursor, Schema.String>>;
        readonly fields: Schema.$Array<Schema.Literals<readonly ("actorId" | "actorKind" | "actorLabel" | "at" | "detail" | "id" | "kind" | "requestId" | "stationId" | "subjectId" | "subjectType")[]>>;
    }>, Schema.Struct<{
        readonly items: Schema.$Array<Schema.Struct<{
            readonly id: Schema.refine<import("../../types/src/index.js").Uuid<import("../../db/src/index.js").AuditEvent>, Schema.String>;
            readonly at: Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>;
            readonly stationId: Schema.refine<import("../../types/src/index.js").Uuid<import("../../db/src/index.js").Station>, Schema.String>;
            readonly actorKind: Schema.Literals<readonly ["member", "platform", "relay", "station-token", "api-token", "oauth-app", "system"]>;
            readonly actorId: Schema.NullOr<Schema.String>;
            readonly actorLabel: Schema.NullOr<Schema.String>;
            readonly kind: Schema.Union<readonly [Schema.Union<readonly [Schema.Literals<readonly ["auth.signed-in", "auth.signed-out", "auth.session-expired", "auth.passkey-added", "auth.password-changed", "auth.locked-out", "air.went-live", "air.left-air", "air.held", "air.kicked", "air.cut-off", "air.refused", "air.taken-over", "team.invited", "team.joined", "team.role-changed", "team.removed", "token.minted", "token.revoked", "app.approved", "app.revoked", "import.ran", "platform.acted", "webhook.rotated", "royalty.target-updated", "royalty.credentials-cleared", "royalty.credential-removed", "royalty.key-generated", "royalty.submitted", "royalty.submission-acted", "royalty.issue-acted", "royalty.enriched", "history.uploaded", "history.reviewed", "history.applied", "history.undone", "royalty.surveyed", "audience.uploaded", "audience.reviewed", "audience.applied", "audience.undone", "audience.discarded"]>, Schema.TemplateLiteral<readonly [Schema.Literals<readonly ["station", "track", "tag", "playlist", "scheduleEntry", "tape", "show", "team", "play", "role", "liveGrant", "audit", "view", "retentionRule", "retentionRun", "reportDelivery", "royaltyTarget", "royaltySubmission", "royaltyIssue", "historyImport", "royaltySurvey", "audienceImport", "webhook", "sourceKey", "auth", "air"]>, ".", Schema.Literals<readonly ["created", "updated", "deleted", "tagged", "resegmented", "revoked", "rotated", "regenerated", "trashed", "restored", "purged", "archived", "skipped-in-rotation"]>]>]>, Schema.refine<import("../../db/src/index.js").UnrecognisedAuditKind, Schema.String>]>;
            readonly subjectType: Schema.NullOr<Schema.String>;
            readonly subjectId: Schema.NullOr<Schema.String>;
            readonly detail: Schema.Unknown;
            readonly requestId: Schema.NullOr<Schema.refine<import("../../types/src/index.js").ExternalId<"cloudflareRay">, Schema.NonEmptyString>>;
        }>>;
        readonly nextCursor: Schema.NullOr<Schema.refine<import("../../types/src/index.js").PageCursor, Schema.String>>;
    }>]>;
};
export declare const viewsResource: {
    name: string;
    item: Schema.Struct<{
        readonly createdAt: Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>;
        readonly updatedAt: Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>;
        readonly deletedAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>>>;
        readonly id: Schema.refine<import("../../types/src/index.js").Uuid<import("../../db/src/index.js").SavedView>, Schema.String>;
        readonly stationId: Schema.refine<import("../../types/src/index.js").Uuid<import("../../db/src/index.js").Station>, Schema.String>;
        readonly name: Schema.NonEmptyString;
        readonly slug: Schema.refine<import("../../types/src/index.js").Slug<import("../../db/src/index.js").SavedView>, Schema.String>;
        readonly kind: Schema.Literals<readonly ["track", "playlist", "tape", "show"]>;
        readonly definition: Schema.Union<readonly [Schema.Struct<{
            readonly kind: Schema.Literal<"track">;
            readonly filter: Schema.Struct<{
                readonly query: Schema.String;
                readonly tags: Schema.$Array<Schema.NonEmptyString>;
                readonly match: Schema.Literals<readonly ["any", "all"]>;
                readonly awaitingOnly: Schema.Boolean;
                readonly missingIsrcOnly: Schema.optionalKey<Schema.Boolean>;
            }>;
        }>, Schema.Struct<{
            readonly kind: Schema.Literal<"playlist">;
            readonly filter: Schema.Struct<{
                readonly query: Schema.String;
                readonly tags: Schema.$Array<Schema.NonEmptyString>;
                readonly match: Schema.Literals<readonly ["any", "all"]>;
                readonly dynamicOnly: Schema.Boolean;
            }>;
        }>, Schema.Struct<{
            readonly kind: Schema.Literal<"tape">;
            readonly filter: Schema.Struct<{
                readonly query: Schema.String;
                readonly tags: Schema.$Array<Schema.NonEmptyString>;
                readonly match: Schema.Literals<readonly ["any", "all"]>;
                readonly showId: Schema.NullOr<Schema.refine<import("../../types/src/index.js").Uuid<import("../../db/src/index.js").Show>, Schema.String>>;
                readonly unpublishedOnly: Schema.Boolean;
            }>;
        }>, Schema.Struct<{
            readonly kind: Schema.Literal<"show">;
            readonly filter: Schema.Struct<{
                readonly query: Schema.String;
                readonly tags: Schema.$Array<Schema.NonEmptyString>;
                readonly match: Schema.Literals<readonly ["any", "all"]>;
                readonly noBackupOnly: Schema.Boolean;
            }>;
        }>]>;
        readonly visibility: Schema.Literals<readonly ["station", "personal"]>;
        readonly position: Schema.Finite;
        readonly createdBy: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").MemberId, Schema.String>>>;
    }>;
    key: "id";
    sortable: readonly ["createdAt", "updatedAt", "name", "position"];
    relations: {};
    fields: readonly ("createdAt" | "createdBy" | "definition" | "deletedAt" | "id" | "kind" | "name" | "position" | "slug" | "stationId" | "updatedAt" | "visibility")[];
    full: Schema.Struct<{
        readonly createdAt: Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>;
        readonly updatedAt: Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>;
        readonly deletedAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>>>;
        readonly id: Schema.refine<import("../../types/src/index.js").Uuid<import("../../db/src/index.js").SavedView>, Schema.String>;
        readonly stationId: Schema.refine<import("../../types/src/index.js").Uuid<import("../../db/src/index.js").Station>, Schema.String>;
        readonly name: Schema.NonEmptyString;
        readonly slug: Schema.refine<import("../../types/src/index.js").Slug<import("../../db/src/index.js").SavedView>, Schema.String>;
        readonly kind: Schema.Literals<readonly ["track", "playlist", "tape", "show"]>;
        readonly definition: Schema.Union<readonly [Schema.Struct<{
            readonly kind: Schema.Literal<"track">;
            readonly filter: Schema.Struct<{
                readonly query: Schema.String;
                readonly tags: Schema.$Array<Schema.NonEmptyString>;
                readonly match: Schema.Literals<readonly ["any", "all"]>;
                readonly awaitingOnly: Schema.Boolean;
                readonly missingIsrcOnly: Schema.optionalKey<Schema.Boolean>;
            }>;
        }>, Schema.Struct<{
            readonly kind: Schema.Literal<"playlist">;
            readonly filter: Schema.Struct<{
                readonly query: Schema.String;
                readonly tags: Schema.$Array<Schema.NonEmptyString>;
                readonly match: Schema.Literals<readonly ["any", "all"]>;
                readonly dynamicOnly: Schema.Boolean;
            }>;
        }>, Schema.Struct<{
            readonly kind: Schema.Literal<"tape">;
            readonly filter: Schema.Struct<{
                readonly query: Schema.String;
                readonly tags: Schema.$Array<Schema.NonEmptyString>;
                readonly match: Schema.Literals<readonly ["any", "all"]>;
                readonly showId: Schema.NullOr<Schema.refine<import("../../types/src/index.js").Uuid<import("../../db/src/index.js").Show>, Schema.String>>;
                readonly unpublishedOnly: Schema.Boolean;
            }>;
        }>, Schema.Struct<{
            readonly kind: Schema.Literal<"show">;
            readonly filter: Schema.Struct<{
                readonly query: Schema.String;
                readonly tags: Schema.$Array<Schema.NonEmptyString>;
                readonly match: Schema.Literals<readonly ["any", "all"]>;
                readonly noBackupOnly: Schema.Boolean;
            }>;
        }>]>;
        readonly visibility: Schema.Literals<readonly ["station", "personal"]>;
        readonly position: Schema.Finite;
        readonly createdBy: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").MemberId, Schema.String>>>;
    }>;
    projected: Schema.Struct<{
        readonly id: Schema.refine<import("../../types/src/index.js").Uuid<import("../../db/src/index.js").SavedView>, Schema.String>;
    } & import("./list-resource.js").OptionalFields<{
        readonly createdAt: Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>;
        readonly updatedAt: Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>;
        readonly deletedAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>>>;
        readonly stationId: Schema.refine<import("../../types/src/index.js").Uuid<import("../../db/src/index.js").Station>, Schema.String>;
        readonly name: Schema.NonEmptyString;
        readonly slug: Schema.refine<import("../../types/src/index.js").Slug<import("../../db/src/index.js").SavedView>, Schema.String>;
        readonly kind: Schema.Literals<readonly ["track", "playlist", "tape", "show"]>;
        readonly definition: Schema.Union<readonly [Schema.Struct<{
            readonly kind: Schema.Literal<"track">;
            readonly filter: Schema.Struct<{
                readonly query: Schema.String;
                readonly tags: Schema.$Array<Schema.NonEmptyString>;
                readonly match: Schema.Literals<readonly ["any", "all"]>;
                readonly awaitingOnly: Schema.Boolean;
                readonly missingIsrcOnly: Schema.optionalKey<Schema.Boolean>;
            }>;
        }>, Schema.Struct<{
            readonly kind: Schema.Literal<"playlist">;
            readonly filter: Schema.Struct<{
                readonly query: Schema.String;
                readonly tags: Schema.$Array<Schema.NonEmptyString>;
                readonly match: Schema.Literals<readonly ["any", "all"]>;
                readonly dynamicOnly: Schema.Boolean;
            }>;
        }>, Schema.Struct<{
            readonly kind: Schema.Literal<"tape">;
            readonly filter: Schema.Struct<{
                readonly query: Schema.String;
                readonly tags: Schema.$Array<Schema.NonEmptyString>;
                readonly match: Schema.Literals<readonly ["any", "all"]>;
                readonly showId: Schema.NullOr<Schema.refine<import("../../types/src/index.js").Uuid<import("../../db/src/index.js").Show>, Schema.String>>;
                readonly unpublishedOnly: Schema.Boolean;
            }>;
        }>, Schema.Struct<{
            readonly kind: Schema.Literal<"show">;
            readonly filter: Schema.Struct<{
                readonly query: Schema.String;
                readonly tags: Schema.$Array<Schema.NonEmptyString>;
                readonly match: Schema.Literals<readonly ["any", "all"]>;
                readonly noBackupOnly: Schema.Boolean;
            }>;
        }>]>;
        readonly visibility: Schema.Literals<readonly ["station", "personal"]>;
        readonly position: Schema.Finite;
        readonly createdBy: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").MemberId, Schema.String>>>;
    }> & import("./list-resource.js").RelationFields<{}>>;
    listQuery: {
        sort: Schema.optional<Schema.refine<readonly import("./list-resource.js").SortKey<"createdAt" | "name" | "position" | "updatedAt">[], Schema.decodeTo<Schema.$Array<Schema.String>, Schema.Union<readonly [Schema.String, Schema.$Array<Schema.String>]>, never, never>>>;
        expand: Schema.optional<Schema.refine<readonly never[], Schema.decodeTo<Schema.$Array<Schema.String>, Schema.Union<readonly [Schema.String, Schema.$Array<Schema.String>]>, never, never>>>;
        fields: Schema.optional<Schema.refine<readonly ("createdAt" | "createdBy" | "definition" | "deletedAt" | "id" | "kind" | "name" | "position" | "slug" | "stationId" | "updatedAt" | "visibility")[], Schema.decodeTo<Schema.$Array<Schema.String>, Schema.Union<readonly [Schema.String, Schema.$Array<Schema.String>]>, never, never>>>;
    };
    extras: {
        sortable: readonly ["createdAt", "updatedAt", "name", "position"];
        expandable: never[];
        selectable: readonly ("createdAt" | "createdBy" | "definition" | "deletedAt" | "id" | "kind" | "name" | "position" | "slug" | "stationId" | "updatedAt" | "visibility")[];
    };
    query: {
        limit: Schema.optional<Schema.decodeTo<Schema.Number, Schema.String, never, never>>;
        cursor: Schema.optional<Schema.refine<import("../../types/src/index.js").PageCursor, Schema.String>>;
        q: Schema.optional<Schema.String>;
        sort: Schema.optional<Schema.refine<readonly import("./list-resource.js").SortKey<"createdAt" | "name" | "position" | "updatedAt">[], Schema.decodeTo<Schema.$Array<Schema.String>, Schema.Union<readonly [Schema.String, Schema.$Array<Schema.String>]>, never, never>>>;
        expand: Schema.optional<Schema.refine<readonly never[], Schema.decodeTo<Schema.$Array<Schema.String>, Schema.Union<readonly [Schema.String, Schema.$Array<Schema.String>]>, never, never>>>;
        fields: Schema.optional<Schema.refine<readonly ("createdAt" | "createdBy" | "definition" | "deletedAt" | "id" | "kind" | "name" | "position" | "slug" | "stationId" | "updatedAt" | "visibility")[], Schema.decodeTo<Schema.$Array<Schema.String>, Schema.Union<readonly [Schema.String, Schema.$Array<Schema.String>]>, never, never>>>;
    };
    success: Schema.Union<readonly [Schema.Struct<{
        readonly items: Schema.$Array<Schema.Struct<{
            readonly id: Schema.refine<import("../../types/src/index.js").Uuid<import("../../db/src/index.js").SavedView>, Schema.String>;
        } & import("./list-resource.js").OptionalFields<{
            readonly createdAt: Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>;
            readonly updatedAt: Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>;
            readonly deletedAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>>>;
            readonly stationId: Schema.refine<import("../../types/src/index.js").Uuid<import("../../db/src/index.js").Station>, Schema.String>;
            readonly name: Schema.NonEmptyString;
            readonly slug: Schema.refine<import("../../types/src/index.js").Slug<import("../../db/src/index.js").SavedView>, Schema.String>;
            readonly kind: Schema.Literals<readonly ["track", "playlist", "tape", "show"]>;
            readonly definition: Schema.Union<readonly [Schema.Struct<{
                readonly kind: Schema.Literal<"track">;
                readonly filter: Schema.Struct<{
                    readonly query: Schema.String;
                    readonly tags: Schema.$Array<Schema.NonEmptyString>;
                    readonly match: Schema.Literals<readonly ["any", "all"]>;
                    readonly awaitingOnly: Schema.Boolean;
                    readonly missingIsrcOnly: Schema.optionalKey<Schema.Boolean>;
                }>;
            }>, Schema.Struct<{
                readonly kind: Schema.Literal<"playlist">;
                readonly filter: Schema.Struct<{
                    readonly query: Schema.String;
                    readonly tags: Schema.$Array<Schema.NonEmptyString>;
                    readonly match: Schema.Literals<readonly ["any", "all"]>;
                    readonly dynamicOnly: Schema.Boolean;
                }>;
            }>, Schema.Struct<{
                readonly kind: Schema.Literal<"tape">;
                readonly filter: Schema.Struct<{
                    readonly query: Schema.String;
                    readonly tags: Schema.$Array<Schema.NonEmptyString>;
                    readonly match: Schema.Literals<readonly ["any", "all"]>;
                    readonly showId: Schema.NullOr<Schema.refine<import("../../types/src/index.js").Uuid<import("../../db/src/index.js").Show>, Schema.String>>;
                    readonly unpublishedOnly: Schema.Boolean;
                }>;
            }>, Schema.Struct<{
                readonly kind: Schema.Literal<"show">;
                readonly filter: Schema.Struct<{
                    readonly query: Schema.String;
                    readonly tags: Schema.$Array<Schema.NonEmptyString>;
                    readonly match: Schema.Literals<readonly ["any", "all"]>;
                    readonly noBackupOnly: Schema.Boolean;
                }>;
            }>]>;
            readonly visibility: Schema.Literals<readonly ["station", "personal"]>;
            readonly position: Schema.Finite;
            readonly createdBy: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").MemberId, Schema.String>>>;
        }> & import("./list-resource.js").RelationFields<{}>>>;
        readonly nextCursor: Schema.NullOr<Schema.refine<import("../../types/src/index.js").PageCursor, Schema.String>>;
        readonly fields: Schema.$Array<Schema.Literals<readonly ("createdAt" | "createdBy" | "definition" | "deletedAt" | "id" | "kind" | "name" | "position" | "slug" | "stationId" | "updatedAt" | "visibility")[]>>;
    }>, Schema.Struct<{
        readonly items: Schema.$Array<Schema.Struct<{
            readonly createdAt: Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>;
            readonly updatedAt: Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>;
            readonly deletedAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>>>;
            readonly id: Schema.refine<import("../../types/src/index.js").Uuid<import("../../db/src/index.js").SavedView>, Schema.String>;
            readonly stationId: Schema.refine<import("../../types/src/index.js").Uuid<import("../../db/src/index.js").Station>, Schema.String>;
            readonly name: Schema.NonEmptyString;
            readonly slug: Schema.refine<import("../../types/src/index.js").Slug<import("../../db/src/index.js").SavedView>, Schema.String>;
            readonly kind: Schema.Literals<readonly ["track", "playlist", "tape", "show"]>;
            readonly definition: Schema.Union<readonly [Schema.Struct<{
                readonly kind: Schema.Literal<"track">;
                readonly filter: Schema.Struct<{
                    readonly query: Schema.String;
                    readonly tags: Schema.$Array<Schema.NonEmptyString>;
                    readonly match: Schema.Literals<readonly ["any", "all"]>;
                    readonly awaitingOnly: Schema.Boolean;
                    readonly missingIsrcOnly: Schema.optionalKey<Schema.Boolean>;
                }>;
            }>, Schema.Struct<{
                readonly kind: Schema.Literal<"playlist">;
                readonly filter: Schema.Struct<{
                    readonly query: Schema.String;
                    readonly tags: Schema.$Array<Schema.NonEmptyString>;
                    readonly match: Schema.Literals<readonly ["any", "all"]>;
                    readonly dynamicOnly: Schema.Boolean;
                }>;
            }>, Schema.Struct<{
                readonly kind: Schema.Literal<"tape">;
                readonly filter: Schema.Struct<{
                    readonly query: Schema.String;
                    readonly tags: Schema.$Array<Schema.NonEmptyString>;
                    readonly match: Schema.Literals<readonly ["any", "all"]>;
                    readonly showId: Schema.NullOr<Schema.refine<import("../../types/src/index.js").Uuid<import("../../db/src/index.js").Show>, Schema.String>>;
                    readonly unpublishedOnly: Schema.Boolean;
                }>;
            }>, Schema.Struct<{
                readonly kind: Schema.Literal<"show">;
                readonly filter: Schema.Struct<{
                    readonly query: Schema.String;
                    readonly tags: Schema.$Array<Schema.NonEmptyString>;
                    readonly match: Schema.Literals<readonly ["any", "all"]>;
                    readonly noBackupOnly: Schema.Boolean;
                }>;
            }>]>;
            readonly visibility: Schema.Literals<readonly ["station", "personal"]>;
            readonly position: Schema.Finite;
            readonly createdBy: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").MemberId, Schema.String>>>;
        }>>;
        readonly nextCursor: Schema.NullOr<Schema.refine<import("../../types/src/index.js").PageCursor, Schema.String>>;
    }>]>;
};
export declare const webhooksResource: {
    name: string;
    item: Schema.Struct<{
        readonly createdAt: Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>;
        readonly updatedAt: Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>;
        readonly deletedAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>>>;
        readonly id: Schema.refine<import("../../types/src/index.js").Uuid<import("../../db/src/index.js").Webhook>, Schema.String>;
        readonly url: Schema.refine<import("../../types/src/index.js").Url, Schema.String>;
        readonly events: Schema.$Array<Schema.Literals<readonly ["play.started", "play.ended", "air.live", "air.backup", "air.off", "airing.started", "airing.ended", "recording.created", "recording.published", "track.ready", "track.failed", "schedule.changed", "show.changed", "playlist.changed", "team.changed"]>>;
        readonly enabled: Schema.Boolean;
        readonly description: Schema.optionalKey<Schema.NullishOr<Schema.String>>;
        readonly consecutiveFailures: Schema.Number;
        readonly disabledAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>>>;
    }>;
    key: "id";
    sortable: readonly ["createdAt", "updatedAt", "url"];
    relations: {};
    fields: readonly ("consecutiveFailures" | "createdAt" | "deletedAt" | "description" | "disabledAt" | "enabled" | "events" | "id" | "updatedAt" | "url")[];
    full: Schema.Struct<{
        readonly createdAt: Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>;
        readonly updatedAt: Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>;
        readonly deletedAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>>>;
        readonly id: Schema.refine<import("../../types/src/index.js").Uuid<import("../../db/src/index.js").Webhook>, Schema.String>;
        readonly url: Schema.refine<import("../../types/src/index.js").Url, Schema.String>;
        readonly events: Schema.$Array<Schema.Literals<readonly ["play.started", "play.ended", "air.live", "air.backup", "air.off", "airing.started", "airing.ended", "recording.created", "recording.published", "track.ready", "track.failed", "schedule.changed", "show.changed", "playlist.changed", "team.changed"]>>;
        readonly enabled: Schema.Boolean;
        readonly description: Schema.optionalKey<Schema.NullishOr<Schema.String>>;
        readonly consecutiveFailures: Schema.Number;
        readonly disabledAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>>>;
    }>;
    projected: Schema.Struct<{
        readonly id: Schema.refine<import("../../types/src/index.js").Uuid<import("../../db/src/index.js").Webhook>, Schema.String>;
    } & import("./list-resource.js").OptionalFields<{
        readonly createdAt: Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>;
        readonly updatedAt: Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>;
        readonly deletedAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>>>;
        readonly url: Schema.refine<import("../../types/src/index.js").Url, Schema.String>;
        readonly events: Schema.$Array<Schema.Literals<readonly ["play.started", "play.ended", "air.live", "air.backup", "air.off", "airing.started", "airing.ended", "recording.created", "recording.published", "track.ready", "track.failed", "schedule.changed", "show.changed", "playlist.changed", "team.changed"]>>;
        readonly enabled: Schema.Boolean;
        readonly description: Schema.optionalKey<Schema.NullishOr<Schema.String>>;
        readonly consecutiveFailures: Schema.Number;
        readonly disabledAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>>>;
    }> & import("./list-resource.js").RelationFields<{}>>;
    listQuery: {
        sort: Schema.optional<Schema.refine<readonly import("./list-resource.js").SortKey<"createdAt" | "updatedAt" | "url">[], Schema.decodeTo<Schema.$Array<Schema.String>, Schema.Union<readonly [Schema.String, Schema.$Array<Schema.String>]>, never, never>>>;
        expand: Schema.optional<Schema.refine<readonly never[], Schema.decodeTo<Schema.$Array<Schema.String>, Schema.Union<readonly [Schema.String, Schema.$Array<Schema.String>]>, never, never>>>;
        fields: Schema.optional<Schema.refine<readonly ("consecutiveFailures" | "createdAt" | "deletedAt" | "description" | "disabledAt" | "enabled" | "events" | "id" | "updatedAt" | "url")[], Schema.decodeTo<Schema.$Array<Schema.String>, Schema.Union<readonly [Schema.String, Schema.$Array<Schema.String>]>, never, never>>>;
    };
    extras: {
        sortable: readonly ["createdAt", "updatedAt", "url"];
        expandable: never[];
        selectable: readonly ("consecutiveFailures" | "createdAt" | "deletedAt" | "description" | "disabledAt" | "enabled" | "events" | "id" | "updatedAt" | "url")[];
    };
    query: {
        limit: Schema.optional<Schema.decodeTo<Schema.Number, Schema.String, never, never>>;
        cursor: Schema.optional<Schema.refine<import("../../types/src/index.js").PageCursor, Schema.String>>;
        q: Schema.optional<Schema.String>;
        sort: Schema.optional<Schema.refine<readonly import("./list-resource.js").SortKey<"createdAt" | "updatedAt" | "url">[], Schema.decodeTo<Schema.$Array<Schema.String>, Schema.Union<readonly [Schema.String, Schema.$Array<Schema.String>]>, never, never>>>;
        expand: Schema.optional<Schema.refine<readonly never[], Schema.decodeTo<Schema.$Array<Schema.String>, Schema.Union<readonly [Schema.String, Schema.$Array<Schema.String>]>, never, never>>>;
        fields: Schema.optional<Schema.refine<readonly ("consecutiveFailures" | "createdAt" | "deletedAt" | "description" | "disabledAt" | "enabled" | "events" | "id" | "updatedAt" | "url")[], Schema.decodeTo<Schema.$Array<Schema.String>, Schema.Union<readonly [Schema.String, Schema.$Array<Schema.String>]>, never, never>>>;
    };
    success: Schema.Union<readonly [Schema.Struct<{
        readonly items: Schema.$Array<Schema.Struct<{
            readonly id: Schema.refine<import("../../types/src/index.js").Uuid<import("../../db/src/index.js").Webhook>, Schema.String>;
        } & import("./list-resource.js").OptionalFields<{
            readonly createdAt: Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>;
            readonly updatedAt: Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>;
            readonly deletedAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>>>;
            readonly url: Schema.refine<import("../../types/src/index.js").Url, Schema.String>;
            readonly events: Schema.$Array<Schema.Literals<readonly ["play.started", "play.ended", "air.live", "air.backup", "air.off", "airing.started", "airing.ended", "recording.created", "recording.published", "track.ready", "track.failed", "schedule.changed", "show.changed", "playlist.changed", "team.changed"]>>;
            readonly enabled: Schema.Boolean;
            readonly description: Schema.optionalKey<Schema.NullishOr<Schema.String>>;
            readonly consecutiveFailures: Schema.Number;
            readonly disabledAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>>>;
        }> & import("./list-resource.js").RelationFields<{}>>>;
        readonly nextCursor: Schema.NullOr<Schema.refine<import("../../types/src/index.js").PageCursor, Schema.String>>;
        readonly fields: Schema.$Array<Schema.Literals<readonly ("consecutiveFailures" | "createdAt" | "deletedAt" | "description" | "disabledAt" | "enabled" | "events" | "id" | "updatedAt" | "url")[]>>;
    }>, Schema.Struct<{
        readonly items: Schema.$Array<Schema.Struct<{
            readonly createdAt: Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>;
            readonly updatedAt: Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>;
            readonly deletedAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>>>;
            readonly id: Schema.refine<import("../../types/src/index.js").Uuid<import("../../db/src/index.js").Webhook>, Schema.String>;
            readonly url: Schema.refine<import("../../types/src/index.js").Url, Schema.String>;
            readonly events: Schema.$Array<Schema.Literals<readonly ["play.started", "play.ended", "air.live", "air.backup", "air.off", "airing.started", "airing.ended", "recording.created", "recording.published", "track.ready", "track.failed", "schedule.changed", "show.changed", "playlist.changed", "team.changed"]>>;
            readonly enabled: Schema.Boolean;
            readonly description: Schema.optionalKey<Schema.NullishOr<Schema.String>>;
            readonly consecutiveFailures: Schema.Number;
            readonly disabledAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>>>;
        }>>;
        readonly nextCursor: Schema.NullOr<Schema.refine<import("../../types/src/index.js").PageCursor, Schema.String>>;
    }>]>;
};
export declare const deliveriesResource: {
    name: string;
    item: Schema.Struct<{
        readonly id: Schema.refine<import("../../types/src/index.js").Uuid<import("../../db/src/index.js").WebhookDelivery>, Schema.String>;
        readonly webhookId: Schema.refine<import("../../types/src/index.js").Uuid<import("../../db/src/index.js").Webhook>, Schema.String>;
        readonly eventId: Schema.Union<readonly [Schema.refine<import("../../aux/src/index.js").AuxEventId, Schema.String>, Schema.refine<import("../../db/src/index.js").WebhookTestEventId, Schema.String>]>;
        readonly eventName: Schema.Union<readonly [Schema.Literals<readonly ["play.started", "play.ended", "air.live", "air.backup", "air.off", "airing.started", "airing.ended", "recording.created", "recording.published", "track.ready", "track.failed", "schedule.changed", "show.changed", "playlist.changed", "team.changed"]>, Schema.Literal<"test">, Schema.refine<import("../../db/src/index.js").UnrecognisedEventName, Schema.String>]>;
        readonly eventBody: Schema.String;
        readonly attempt: Schema.Number;
        readonly status: Schema.Literals<readonly ["pending", "delivered", "failed"]>;
        readonly responseStatus: Schema.optionalKey<Schema.NullishOr<Schema.Number>>;
        readonly error: Schema.optionalKey<Schema.NullishOr<Schema.String>>;
        readonly nextAttemptAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>>>;
        readonly deliveredAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>>>;
        readonly createdAt: Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>;
    }>;
    key: "id";
    sortable: readonly ["createdAt", "attempt"];
    relations: {};
    fields: readonly ("attempt" | "createdAt" | "deliveredAt" | "error" | "eventBody" | "eventId" | "eventName" | "id" | "nextAttemptAt" | "responseStatus" | "status" | "webhookId")[];
    full: Schema.Struct<{
        readonly id: Schema.refine<import("../../types/src/index.js").Uuid<import("../../db/src/index.js").WebhookDelivery>, Schema.String>;
        readonly webhookId: Schema.refine<import("../../types/src/index.js").Uuid<import("../../db/src/index.js").Webhook>, Schema.String>;
        readonly eventId: Schema.Union<readonly [Schema.refine<import("../../aux/src/index.js").AuxEventId, Schema.String>, Schema.refine<import("../../db/src/index.js").WebhookTestEventId, Schema.String>]>;
        readonly eventName: Schema.Union<readonly [Schema.Literals<readonly ["play.started", "play.ended", "air.live", "air.backup", "air.off", "airing.started", "airing.ended", "recording.created", "recording.published", "track.ready", "track.failed", "schedule.changed", "show.changed", "playlist.changed", "team.changed"]>, Schema.Literal<"test">, Schema.refine<import("../../db/src/index.js").UnrecognisedEventName, Schema.String>]>;
        readonly eventBody: Schema.String;
        readonly attempt: Schema.Number;
        readonly status: Schema.Literals<readonly ["pending", "delivered", "failed"]>;
        readonly responseStatus: Schema.optionalKey<Schema.NullishOr<Schema.Number>>;
        readonly error: Schema.optionalKey<Schema.NullishOr<Schema.String>>;
        readonly nextAttemptAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>>>;
        readonly deliveredAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>>>;
        readonly createdAt: Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>;
    }>;
    projected: Schema.Struct<{
        readonly id: Schema.refine<import("../../types/src/index.js").Uuid<import("../../db/src/index.js").WebhookDelivery>, Schema.String>;
    } & import("./list-resource.js").OptionalFields<{
        readonly webhookId: Schema.refine<import("../../types/src/index.js").Uuid<import("../../db/src/index.js").Webhook>, Schema.String>;
        readonly eventId: Schema.Union<readonly [Schema.refine<import("../../aux/src/index.js").AuxEventId, Schema.String>, Schema.refine<import("../../db/src/index.js").WebhookTestEventId, Schema.String>]>;
        readonly eventName: Schema.Union<readonly [Schema.Literals<readonly ["play.started", "play.ended", "air.live", "air.backup", "air.off", "airing.started", "airing.ended", "recording.created", "recording.published", "track.ready", "track.failed", "schedule.changed", "show.changed", "playlist.changed", "team.changed"]>, Schema.Literal<"test">, Schema.refine<import("../../db/src/index.js").UnrecognisedEventName, Schema.String>]>;
        readonly eventBody: Schema.String;
        readonly attempt: Schema.Number;
        readonly status: Schema.Literals<readonly ["pending", "delivered", "failed"]>;
        readonly responseStatus: Schema.optionalKey<Schema.NullishOr<Schema.Number>>;
        readonly error: Schema.optionalKey<Schema.NullishOr<Schema.String>>;
        readonly nextAttemptAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>>>;
        readonly deliveredAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>>>;
        readonly createdAt: Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>;
    }> & import("./list-resource.js").RelationFields<{}>>;
    listQuery: {
        sort: Schema.optional<Schema.refine<readonly import("./list-resource.js").SortKey<"attempt" | "createdAt">[], Schema.decodeTo<Schema.$Array<Schema.String>, Schema.Union<readonly [Schema.String, Schema.$Array<Schema.String>]>, never, never>>>;
        expand: Schema.optional<Schema.refine<readonly never[], Schema.decodeTo<Schema.$Array<Schema.String>, Schema.Union<readonly [Schema.String, Schema.$Array<Schema.String>]>, never, never>>>;
        fields: Schema.optional<Schema.refine<readonly ("attempt" | "createdAt" | "deliveredAt" | "error" | "eventBody" | "eventId" | "eventName" | "id" | "nextAttemptAt" | "responseStatus" | "status" | "webhookId")[], Schema.decodeTo<Schema.$Array<Schema.String>, Schema.Union<readonly [Schema.String, Schema.$Array<Schema.String>]>, never, never>>>;
    };
    extras: {
        sortable: readonly ["createdAt", "attempt"];
        expandable: never[];
        selectable: readonly ("attempt" | "createdAt" | "deliveredAt" | "error" | "eventBody" | "eventId" | "eventName" | "id" | "nextAttemptAt" | "responseStatus" | "status" | "webhookId")[];
    };
    query: {
        limit: Schema.optional<Schema.decodeTo<Schema.Number, Schema.String, never, never>>;
        cursor: Schema.optional<Schema.refine<import("../../types/src/index.js").PageCursor, Schema.String>>;
        q: Schema.optional<Schema.String>;
        sort: Schema.optional<Schema.refine<readonly import("./list-resource.js").SortKey<"attempt" | "createdAt">[], Schema.decodeTo<Schema.$Array<Schema.String>, Schema.Union<readonly [Schema.String, Schema.$Array<Schema.String>]>, never, never>>>;
        expand: Schema.optional<Schema.refine<readonly never[], Schema.decodeTo<Schema.$Array<Schema.String>, Schema.Union<readonly [Schema.String, Schema.$Array<Schema.String>]>, never, never>>>;
        fields: Schema.optional<Schema.refine<readonly ("attempt" | "createdAt" | "deliveredAt" | "error" | "eventBody" | "eventId" | "eventName" | "id" | "nextAttemptAt" | "responseStatus" | "status" | "webhookId")[], Schema.decodeTo<Schema.$Array<Schema.String>, Schema.Union<readonly [Schema.String, Schema.$Array<Schema.String>]>, never, never>>>;
    };
    success: Schema.Union<readonly [Schema.Struct<{
        readonly items: Schema.$Array<Schema.Struct<{
            readonly id: Schema.refine<import("../../types/src/index.js").Uuid<import("../../db/src/index.js").WebhookDelivery>, Schema.String>;
        } & import("./list-resource.js").OptionalFields<{
            readonly webhookId: Schema.refine<import("../../types/src/index.js").Uuid<import("../../db/src/index.js").Webhook>, Schema.String>;
            readonly eventId: Schema.Union<readonly [Schema.refine<import("../../aux/src/index.js").AuxEventId, Schema.String>, Schema.refine<import("../../db/src/index.js").WebhookTestEventId, Schema.String>]>;
            readonly eventName: Schema.Union<readonly [Schema.Literals<readonly ["play.started", "play.ended", "air.live", "air.backup", "air.off", "airing.started", "airing.ended", "recording.created", "recording.published", "track.ready", "track.failed", "schedule.changed", "show.changed", "playlist.changed", "team.changed"]>, Schema.Literal<"test">, Schema.refine<import("../../db/src/index.js").UnrecognisedEventName, Schema.String>]>;
            readonly eventBody: Schema.String;
            readonly attempt: Schema.Number;
            readonly status: Schema.Literals<readonly ["pending", "delivered", "failed"]>;
            readonly responseStatus: Schema.optionalKey<Schema.NullishOr<Schema.Number>>;
            readonly error: Schema.optionalKey<Schema.NullishOr<Schema.String>>;
            readonly nextAttemptAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>>>;
            readonly deliveredAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>>>;
            readonly createdAt: Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>;
        }> & import("./list-resource.js").RelationFields<{}>>>;
        readonly nextCursor: Schema.NullOr<Schema.refine<import("../../types/src/index.js").PageCursor, Schema.String>>;
        readonly fields: Schema.$Array<Schema.Literals<readonly ("attempt" | "createdAt" | "deliveredAt" | "error" | "eventBody" | "eventId" | "eventName" | "id" | "nextAttemptAt" | "responseStatus" | "status" | "webhookId")[]>>;
    }>, Schema.Struct<{
        readonly items: Schema.$Array<Schema.Struct<{
            readonly id: Schema.refine<import("../../types/src/index.js").Uuid<import("../../db/src/index.js").WebhookDelivery>, Schema.String>;
            readonly webhookId: Schema.refine<import("../../types/src/index.js").Uuid<import("../../db/src/index.js").Webhook>, Schema.String>;
            readonly eventId: Schema.Union<readonly [Schema.refine<import("../../aux/src/index.js").AuxEventId, Schema.String>, Schema.refine<import("../../db/src/index.js").WebhookTestEventId, Schema.String>]>;
            readonly eventName: Schema.Union<readonly [Schema.Literals<readonly ["play.started", "play.ended", "air.live", "air.backup", "air.off", "airing.started", "airing.ended", "recording.created", "recording.published", "track.ready", "track.failed", "schedule.changed", "show.changed", "playlist.changed", "team.changed"]>, Schema.Literal<"test">, Schema.refine<import("../../db/src/index.js").UnrecognisedEventName, Schema.String>]>;
            readonly eventBody: Schema.String;
            readonly attempt: Schema.Number;
            readonly status: Schema.Literals<readonly ["pending", "delivered", "failed"]>;
            readonly responseStatus: Schema.optionalKey<Schema.NullishOr<Schema.Number>>;
            readonly error: Schema.optionalKey<Schema.NullishOr<Schema.String>>;
            readonly nextAttemptAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>>>;
            readonly deliveredAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>>>;
            readonly createdAt: Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>;
        }>>;
        readonly nextCursor: Schema.NullOr<Schema.refine<import("../../types/src/index.js").PageCursor, Schema.String>>;
    }>]>;
};
export declare const teamMembersResource: {
    name: string;
    item: Schema.Struct<{
        readonly id: Schema.refine<import("../../types/src/index.js").MemberId, Schema.String>;
        readonly userId: Schema.refine<import("../../types/src/index.js").ExternalId<"authUser">, Schema.NonEmptyString>;
        readonly name: Schema.String;
        readonly email: Schema.refine<import("../../types/src/index.js").Email, Schema.String>;
        readonly role: Schema.Union<readonly [Schema.Literals<readonly ["owner", "manager", "dj", "observer", "guest"]>, Schema.refine<import("../../db/src/index.js").CustomRoleName, Schema.String>]>;
        readonly createdAt: Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>;
        readonly displayName: Schema.optionalKey<Schema.NullishOr<Schema.String>>;
        readonly lastSessionAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>>>;
        readonly hostedShowIds: Schema.$Array<Schema.refine<import("../../types/src/index.js").Uuid<import("../../db/src/index.js").Show>, Schema.String>>;
        readonly sourceKey: Schema.Struct<{
            readonly present: Schema.Boolean;
            readonly createdAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>>>;
            readonly updatedAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>>>;
        }>;
        readonly invitationId: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").ExternalId<"authInvitation">, Schema.NonEmptyString>>>;
        readonly invitedAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>>>;
        readonly invitedBy: Schema.optionalKey<Schema.NullishOr<Schema.Struct<{
            readonly name: Schema.String;
            readonly email: Schema.String;
        }>>>;
    }>;
    key: "id";
    sortable: readonly ["name", "email", "role", "createdAt", "displayName", "lastSessionAt"];
    relations: {};
    fields: readonly ("createdAt" | "displayName" | "email" | "hostedShowIds" | "id" | "invitationId" | "invitedAt" | "invitedBy" | "lastSessionAt" | "name" | "role" | "sourceKey" | "userId")[];
    full: Schema.Struct<{
        readonly id: Schema.refine<import("../../types/src/index.js").MemberId, Schema.String>;
        readonly userId: Schema.refine<import("../../types/src/index.js").ExternalId<"authUser">, Schema.NonEmptyString>;
        readonly name: Schema.String;
        readonly email: Schema.refine<import("../../types/src/index.js").Email, Schema.String>;
        readonly role: Schema.Union<readonly [Schema.Literals<readonly ["owner", "manager", "dj", "observer", "guest"]>, Schema.refine<import("../../db/src/index.js").CustomRoleName, Schema.String>]>;
        readonly createdAt: Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>;
        readonly displayName: Schema.optionalKey<Schema.NullishOr<Schema.String>>;
        readonly lastSessionAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>>>;
        readonly hostedShowIds: Schema.$Array<Schema.refine<import("../../types/src/index.js").Uuid<import("../../db/src/index.js").Show>, Schema.String>>;
        readonly sourceKey: Schema.Struct<{
            readonly present: Schema.Boolean;
            readonly createdAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>>>;
            readonly updatedAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>>>;
        }>;
        readonly invitationId: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").ExternalId<"authInvitation">, Schema.NonEmptyString>>>;
        readonly invitedAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>>>;
        readonly invitedBy: Schema.optionalKey<Schema.NullishOr<Schema.Struct<{
            readonly name: Schema.String;
            readonly email: Schema.String;
        }>>>;
    }>;
    projected: Schema.Struct<{
        readonly id: Schema.refine<import("../../types/src/index.js").MemberId, Schema.String>;
    } & import("./list-resource.js").OptionalFields<{
        readonly userId: Schema.refine<import("../../types/src/index.js").ExternalId<"authUser">, Schema.NonEmptyString>;
        readonly name: Schema.String;
        readonly email: Schema.refine<import("../../types/src/index.js").Email, Schema.String>;
        readonly role: Schema.Union<readonly [Schema.Literals<readonly ["owner", "manager", "dj", "observer", "guest"]>, Schema.refine<import("../../db/src/index.js").CustomRoleName, Schema.String>]>;
        readonly createdAt: Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>;
        readonly displayName: Schema.optionalKey<Schema.NullishOr<Schema.String>>;
        readonly lastSessionAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>>>;
        readonly hostedShowIds: Schema.$Array<Schema.refine<import("../../types/src/index.js").Uuid<import("../../db/src/index.js").Show>, Schema.String>>;
        readonly sourceKey: Schema.Struct<{
            readonly present: Schema.Boolean;
            readonly createdAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>>>;
            readonly updatedAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>>>;
        }>;
        readonly invitationId: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").ExternalId<"authInvitation">, Schema.NonEmptyString>>>;
        readonly invitedAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>>>;
        readonly invitedBy: Schema.optionalKey<Schema.NullishOr<Schema.Struct<{
            readonly name: Schema.String;
            readonly email: Schema.String;
        }>>>;
    }> & import("./list-resource.js").RelationFields<{}>>;
    listQuery: {
        sort: Schema.optional<Schema.refine<readonly import("./list-resource.js").SortKey<"createdAt" | "displayName" | "email" | "lastSessionAt" | "name" | "role">[], Schema.decodeTo<Schema.$Array<Schema.String>, Schema.Union<readonly [Schema.String, Schema.$Array<Schema.String>]>, never, never>>>;
        expand: Schema.optional<Schema.refine<readonly never[], Schema.decodeTo<Schema.$Array<Schema.String>, Schema.Union<readonly [Schema.String, Schema.$Array<Schema.String>]>, never, never>>>;
        fields: Schema.optional<Schema.refine<readonly ("createdAt" | "displayName" | "email" | "hostedShowIds" | "id" | "invitationId" | "invitedAt" | "invitedBy" | "lastSessionAt" | "name" | "role" | "sourceKey" | "userId")[], Schema.decodeTo<Schema.$Array<Schema.String>, Schema.Union<readonly [Schema.String, Schema.$Array<Schema.String>]>, never, never>>>;
    };
    extras: {
        sortable: readonly ["name", "email", "role", "createdAt", "displayName", "lastSessionAt"];
        expandable: never[];
        selectable: readonly ("createdAt" | "displayName" | "email" | "hostedShowIds" | "id" | "invitationId" | "invitedAt" | "invitedBy" | "lastSessionAt" | "name" | "role" | "sourceKey" | "userId")[];
    };
    query: {
        limit: Schema.optional<Schema.decodeTo<Schema.Number, Schema.String, never, never>>;
        cursor: Schema.optional<Schema.refine<import("../../types/src/index.js").PageCursor, Schema.String>>;
        q: Schema.optional<Schema.String>;
        sort: Schema.optional<Schema.refine<readonly import("./list-resource.js").SortKey<"createdAt" | "displayName" | "email" | "lastSessionAt" | "name" | "role">[], Schema.decodeTo<Schema.$Array<Schema.String>, Schema.Union<readonly [Schema.String, Schema.$Array<Schema.String>]>, never, never>>>;
        expand: Schema.optional<Schema.refine<readonly never[], Schema.decodeTo<Schema.$Array<Schema.String>, Schema.Union<readonly [Schema.String, Schema.$Array<Schema.String>]>, never, never>>>;
        fields: Schema.optional<Schema.refine<readonly ("createdAt" | "displayName" | "email" | "hostedShowIds" | "id" | "invitationId" | "invitedAt" | "invitedBy" | "lastSessionAt" | "name" | "role" | "sourceKey" | "userId")[], Schema.decodeTo<Schema.$Array<Schema.String>, Schema.Union<readonly [Schema.String, Schema.$Array<Schema.String>]>, never, never>>>;
    };
    success: Schema.Union<readonly [Schema.Struct<{
        readonly items: Schema.$Array<Schema.Struct<{
            readonly id: Schema.refine<import("../../types/src/index.js").MemberId, Schema.String>;
        } & import("./list-resource.js").OptionalFields<{
            readonly userId: Schema.refine<import("../../types/src/index.js").ExternalId<"authUser">, Schema.NonEmptyString>;
            readonly name: Schema.String;
            readonly email: Schema.refine<import("../../types/src/index.js").Email, Schema.String>;
            readonly role: Schema.Union<readonly [Schema.Literals<readonly ["owner", "manager", "dj", "observer", "guest"]>, Schema.refine<import("../../db/src/index.js").CustomRoleName, Schema.String>]>;
            readonly createdAt: Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>;
            readonly displayName: Schema.optionalKey<Schema.NullishOr<Schema.String>>;
            readonly lastSessionAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>>>;
            readonly hostedShowIds: Schema.$Array<Schema.refine<import("../../types/src/index.js").Uuid<import("../../db/src/index.js").Show>, Schema.String>>;
            readonly sourceKey: Schema.Struct<{
                readonly present: Schema.Boolean;
                readonly createdAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>>>;
                readonly updatedAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>>>;
            }>;
            readonly invitationId: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").ExternalId<"authInvitation">, Schema.NonEmptyString>>>;
            readonly invitedAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>>>;
            readonly invitedBy: Schema.optionalKey<Schema.NullishOr<Schema.Struct<{
                readonly name: Schema.String;
                readonly email: Schema.String;
            }>>>;
        }> & import("./list-resource.js").RelationFields<{}>>>;
        readonly nextCursor: Schema.NullOr<Schema.refine<import("../../types/src/index.js").PageCursor, Schema.String>>;
        readonly fields: Schema.$Array<Schema.Literals<readonly ("createdAt" | "displayName" | "email" | "hostedShowIds" | "id" | "invitationId" | "invitedAt" | "invitedBy" | "lastSessionAt" | "name" | "role" | "sourceKey" | "userId")[]>>;
    }>, Schema.Struct<{
        readonly items: Schema.$Array<Schema.Struct<{
            readonly id: Schema.refine<import("../../types/src/index.js").MemberId, Schema.String>;
            readonly userId: Schema.refine<import("../../types/src/index.js").ExternalId<"authUser">, Schema.NonEmptyString>;
            readonly name: Schema.String;
            readonly email: Schema.refine<import("../../types/src/index.js").Email, Schema.String>;
            readonly role: Schema.Union<readonly [Schema.Literals<readonly ["owner", "manager", "dj", "observer", "guest"]>, Schema.refine<import("../../db/src/index.js").CustomRoleName, Schema.String>]>;
            readonly createdAt: Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>;
            readonly displayName: Schema.optionalKey<Schema.NullishOr<Schema.String>>;
            readonly lastSessionAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>>>;
            readonly hostedShowIds: Schema.$Array<Schema.refine<import("../../types/src/index.js").Uuid<import("../../db/src/index.js").Show>, Schema.String>>;
            readonly sourceKey: Schema.Struct<{
                readonly present: Schema.Boolean;
                readonly createdAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>>>;
                readonly updatedAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>>>;
            }>;
            readonly invitationId: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").ExternalId<"authInvitation">, Schema.NonEmptyString>>>;
            readonly invitedAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>>>;
            readonly invitedBy: Schema.optionalKey<Schema.NullishOr<Schema.Struct<{
                readonly name: Schema.String;
                readonly email: Schema.String;
            }>>>;
        }>>;
        readonly nextCursor: Schema.NullOr<Schema.refine<import("../../types/src/index.js").PageCursor, Schema.String>>;
    }>]>;
};
export declare const teamInvitationsResource: {
    name: string;
    item: Schema.Struct<{
        readonly id: Schema.refine<import("../../types/src/index.js").ExternalId<"authInvitation">, Schema.NonEmptyString>;
        readonly email: Schema.refine<import("../../types/src/index.js").Email, Schema.String>;
        readonly role: Schema.Union<readonly [Schema.Literals<readonly ["owner", "manager", "dj", "observer", "guest"]>, Schema.refine<import("../../db/src/index.js").CustomRoleName, Schema.String>]>;
        readonly status: Schema.Literals<readonly ["pending", "accepted", "rejected", "canceled"]>;
        readonly expiresAt: Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>;
    }>;
    key: "id";
    sortable: readonly ["email", "role", "status", "expiresAt"];
    relations: {};
    fields: readonly ("email" | "expiresAt" | "id" | "role" | "status")[];
    full: Schema.Struct<{
        readonly id: Schema.refine<import("../../types/src/index.js").ExternalId<"authInvitation">, Schema.NonEmptyString>;
        readonly email: Schema.refine<import("../../types/src/index.js").Email, Schema.String>;
        readonly role: Schema.Union<readonly [Schema.Literals<readonly ["owner", "manager", "dj", "observer", "guest"]>, Schema.refine<import("../../db/src/index.js").CustomRoleName, Schema.String>]>;
        readonly status: Schema.Literals<readonly ["pending", "accepted", "rejected", "canceled"]>;
        readonly expiresAt: Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>;
    }>;
    projected: Schema.Struct<{
        readonly id: Schema.refine<import("../../types/src/index.js").ExternalId<"authInvitation">, Schema.NonEmptyString>;
    } & import("./list-resource.js").OptionalFields<{
        readonly email: Schema.refine<import("../../types/src/index.js").Email, Schema.String>;
        readonly role: Schema.Union<readonly [Schema.Literals<readonly ["owner", "manager", "dj", "observer", "guest"]>, Schema.refine<import("../../db/src/index.js").CustomRoleName, Schema.String>]>;
        readonly status: Schema.Literals<readonly ["pending", "accepted", "rejected", "canceled"]>;
        readonly expiresAt: Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>;
    }> & import("./list-resource.js").RelationFields<{}>>;
    listQuery: {
        sort: Schema.optional<Schema.refine<readonly import("./list-resource.js").SortKey<"email" | "expiresAt" | "role" | "status">[], Schema.decodeTo<Schema.$Array<Schema.String>, Schema.Union<readonly [Schema.String, Schema.$Array<Schema.String>]>, never, never>>>;
        expand: Schema.optional<Schema.refine<readonly never[], Schema.decodeTo<Schema.$Array<Schema.String>, Schema.Union<readonly [Schema.String, Schema.$Array<Schema.String>]>, never, never>>>;
        fields: Schema.optional<Schema.refine<readonly ("email" | "expiresAt" | "id" | "role" | "status")[], Schema.decodeTo<Schema.$Array<Schema.String>, Schema.Union<readonly [Schema.String, Schema.$Array<Schema.String>]>, never, never>>>;
    };
    extras: {
        sortable: readonly ["email", "role", "status", "expiresAt"];
        expandable: never[];
        selectable: readonly ("email" | "expiresAt" | "id" | "role" | "status")[];
    };
    query: {
        limit: Schema.optional<Schema.decodeTo<Schema.Number, Schema.String, never, never>>;
        cursor: Schema.optional<Schema.refine<import("../../types/src/index.js").PageCursor, Schema.String>>;
        q: Schema.optional<Schema.String>;
        sort: Schema.optional<Schema.refine<readonly import("./list-resource.js").SortKey<"email" | "expiresAt" | "role" | "status">[], Schema.decodeTo<Schema.$Array<Schema.String>, Schema.Union<readonly [Schema.String, Schema.$Array<Schema.String>]>, never, never>>>;
        expand: Schema.optional<Schema.refine<readonly never[], Schema.decodeTo<Schema.$Array<Schema.String>, Schema.Union<readonly [Schema.String, Schema.$Array<Schema.String>]>, never, never>>>;
        fields: Schema.optional<Schema.refine<readonly ("email" | "expiresAt" | "id" | "role" | "status")[], Schema.decodeTo<Schema.$Array<Schema.String>, Schema.Union<readonly [Schema.String, Schema.$Array<Schema.String>]>, never, never>>>;
    };
    success: Schema.Union<readonly [Schema.Struct<{
        readonly items: Schema.$Array<Schema.Struct<{
            readonly id: Schema.refine<import("../../types/src/index.js").ExternalId<"authInvitation">, Schema.NonEmptyString>;
        } & import("./list-resource.js").OptionalFields<{
            readonly email: Schema.refine<import("../../types/src/index.js").Email, Schema.String>;
            readonly role: Schema.Union<readonly [Schema.Literals<readonly ["owner", "manager", "dj", "observer", "guest"]>, Schema.refine<import("../../db/src/index.js").CustomRoleName, Schema.String>]>;
            readonly status: Schema.Literals<readonly ["pending", "accepted", "rejected", "canceled"]>;
            readonly expiresAt: Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>;
        }> & import("./list-resource.js").RelationFields<{}>>>;
        readonly nextCursor: Schema.NullOr<Schema.refine<import("../../types/src/index.js").PageCursor, Schema.String>>;
        readonly fields: Schema.$Array<Schema.Literals<readonly ("email" | "expiresAt" | "id" | "role" | "status")[]>>;
    }>, Schema.Struct<{
        readonly items: Schema.$Array<Schema.Struct<{
            readonly id: Schema.refine<import("../../types/src/index.js").ExternalId<"authInvitation">, Schema.NonEmptyString>;
            readonly email: Schema.refine<import("../../types/src/index.js").Email, Schema.String>;
            readonly role: Schema.Union<readonly [Schema.Literals<readonly ["owner", "manager", "dj", "observer", "guest"]>, Schema.refine<import("../../db/src/index.js").CustomRoleName, Schema.String>]>;
            readonly status: Schema.Literals<readonly ["pending", "accepted", "rejected", "canceled"]>;
            readonly expiresAt: Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>;
        }>>;
        readonly nextCursor: Schema.NullOr<Schema.refine<import("../../types/src/index.js").PageCursor, Schema.String>>;
    }>]>;
};
export declare const liveGrantsResource: {
    name: string;
    item: Schema.Struct<{
        readonly id: Schema.refine<import("../../db/src/index.js").LiveGrantKey, Schema.String>;
        readonly role: Schema.Union<readonly [Schema.Literals<readonly ["owner", "manager", "dj", "observer", "guest"]>, Schema.refine<import("../../db/src/index.js").CustomRoleName, Schema.String>]>;
        readonly capability: Schema.Literals<readonly ["go-live-anytime", "go-live-when-clear", "override-backup", "override-scheduled", "kick", "takeover"]>;
        readonly granted: Schema.Boolean;
    }>;
    key: "id";
    sortable: readonly ["role", "capability", "granted"];
    relations: {};
    fields: readonly ("capability" | "granted" | "id" | "role")[];
    full: Schema.Struct<{
        readonly id: Schema.refine<import("../../db/src/index.js").LiveGrantKey, Schema.String>;
        readonly role: Schema.Union<readonly [Schema.Literals<readonly ["owner", "manager", "dj", "observer", "guest"]>, Schema.refine<import("../../db/src/index.js").CustomRoleName, Schema.String>]>;
        readonly capability: Schema.Literals<readonly ["go-live-anytime", "go-live-when-clear", "override-backup", "override-scheduled", "kick", "takeover"]>;
        readonly granted: Schema.Boolean;
    }>;
    projected: Schema.Struct<{
        readonly id: Schema.refine<import("../../db/src/index.js").LiveGrantKey, Schema.String>;
    } & import("./list-resource.js").OptionalFields<{
        readonly role: Schema.Union<readonly [Schema.Literals<readonly ["owner", "manager", "dj", "observer", "guest"]>, Schema.refine<import("../../db/src/index.js").CustomRoleName, Schema.String>]>;
        readonly capability: Schema.Literals<readonly ["go-live-anytime", "go-live-when-clear", "override-backup", "override-scheduled", "kick", "takeover"]>;
        readonly granted: Schema.Boolean;
    }> & import("./list-resource.js").RelationFields<{}>>;
    listQuery: {
        sort: Schema.optional<Schema.refine<readonly import("./list-resource.js").SortKey<"capability" | "granted" | "role">[], Schema.decodeTo<Schema.$Array<Schema.String>, Schema.Union<readonly [Schema.String, Schema.$Array<Schema.String>]>, never, never>>>;
        expand: Schema.optional<Schema.refine<readonly never[], Schema.decodeTo<Schema.$Array<Schema.String>, Schema.Union<readonly [Schema.String, Schema.$Array<Schema.String>]>, never, never>>>;
        fields: Schema.optional<Schema.refine<readonly ("capability" | "granted" | "id" | "role")[], Schema.decodeTo<Schema.$Array<Schema.String>, Schema.Union<readonly [Schema.String, Schema.$Array<Schema.String>]>, never, never>>>;
    };
    extras: {
        sortable: readonly ["role", "capability", "granted"];
        expandable: never[];
        selectable: readonly ("capability" | "granted" | "id" | "role")[];
    };
    query: {
        limit: Schema.optional<Schema.decodeTo<Schema.Number, Schema.String, never, never>>;
        cursor: Schema.optional<Schema.refine<import("../../types/src/index.js").PageCursor, Schema.String>>;
        q: Schema.optional<Schema.String>;
        sort: Schema.optional<Schema.refine<readonly import("./list-resource.js").SortKey<"capability" | "granted" | "role">[], Schema.decodeTo<Schema.$Array<Schema.String>, Schema.Union<readonly [Schema.String, Schema.$Array<Schema.String>]>, never, never>>>;
        expand: Schema.optional<Schema.refine<readonly never[], Schema.decodeTo<Schema.$Array<Schema.String>, Schema.Union<readonly [Schema.String, Schema.$Array<Schema.String>]>, never, never>>>;
        fields: Schema.optional<Schema.refine<readonly ("capability" | "granted" | "id" | "role")[], Schema.decodeTo<Schema.$Array<Schema.String>, Schema.Union<readonly [Schema.String, Schema.$Array<Schema.String>]>, never, never>>>;
    };
    success: Schema.Union<readonly [Schema.Struct<{
        readonly items: Schema.$Array<Schema.Struct<{
            readonly id: Schema.refine<import("../../db/src/index.js").LiveGrantKey, Schema.String>;
        } & import("./list-resource.js").OptionalFields<{
            readonly role: Schema.Union<readonly [Schema.Literals<readonly ["owner", "manager", "dj", "observer", "guest"]>, Schema.refine<import("../../db/src/index.js").CustomRoleName, Schema.String>]>;
            readonly capability: Schema.Literals<readonly ["go-live-anytime", "go-live-when-clear", "override-backup", "override-scheduled", "kick", "takeover"]>;
            readonly granted: Schema.Boolean;
        }> & import("./list-resource.js").RelationFields<{}>>>;
        readonly nextCursor: Schema.NullOr<Schema.refine<import("../../types/src/index.js").PageCursor, Schema.String>>;
        readonly fields: Schema.$Array<Schema.Literals<readonly ("capability" | "granted" | "id" | "role")[]>>;
    }>, Schema.Struct<{
        readonly items: Schema.$Array<Schema.Struct<{
            readonly id: Schema.refine<import("../../db/src/index.js").LiveGrantKey, Schema.String>;
            readonly role: Schema.Union<readonly [Schema.Literals<readonly ["owner", "manager", "dj", "observer", "guest"]>, Schema.refine<import("../../db/src/index.js").CustomRoleName, Schema.String>]>;
            readonly capability: Schema.Literals<readonly ["go-live-anytime", "go-live-when-clear", "override-backup", "override-scheduled", "kick", "takeover"]>;
            readonly granted: Schema.Boolean;
        }>>;
        readonly nextCursor: Schema.NullOr<Schema.refine<import("../../types/src/index.js").PageCursor, Schema.String>>;
    }>]>;
};
export declare const importRunsResource: {
    name: string;
    item: Schema.Struct<{
        readonly id: Schema.refine<import("../../types/src/index.js").Uuid<import("./schemas.js").ImportRun>, Schema.String>;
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
        readonly createdAt: Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>;
        readonly updatedAt: Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>;
        readonly completedAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>>>;
    }>;
    key: "id";
    sortable: readonly ["createdAt", "updatedAt", "completedAt", "adapter", "status"];
    relations: {};
    fields: readonly ("adapter" | "completedAt" | "counts" | "createdAt" | "id" | "log" | "status" | "updatedAt")[];
    full: Schema.Struct<{
        readonly id: Schema.refine<import("../../types/src/index.js").Uuid<import("./schemas.js").ImportRun>, Schema.String>;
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
        readonly createdAt: Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>;
        readonly updatedAt: Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>;
        readonly completedAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>>>;
    }>;
    projected: Schema.Struct<{
        readonly id: Schema.refine<import("../../types/src/index.js").Uuid<import("./schemas.js").ImportRun>, Schema.String>;
    } & import("./list-resource.js").OptionalFields<{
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
        readonly createdAt: Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>;
        readonly updatedAt: Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>;
        readonly completedAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>>>;
    }> & import("./list-resource.js").RelationFields<{}>>;
    listQuery: {
        sort: Schema.optional<Schema.refine<readonly import("./list-resource.js").SortKey<"adapter" | "completedAt" | "createdAt" | "status" | "updatedAt">[], Schema.decodeTo<Schema.$Array<Schema.String>, Schema.Union<readonly [Schema.String, Schema.$Array<Schema.String>]>, never, never>>>;
        expand: Schema.optional<Schema.refine<readonly never[], Schema.decodeTo<Schema.$Array<Schema.String>, Schema.Union<readonly [Schema.String, Schema.$Array<Schema.String>]>, never, never>>>;
        fields: Schema.optional<Schema.refine<readonly ("adapter" | "completedAt" | "counts" | "createdAt" | "id" | "log" | "status" | "updatedAt")[], Schema.decodeTo<Schema.$Array<Schema.String>, Schema.Union<readonly [Schema.String, Schema.$Array<Schema.String>]>, never, never>>>;
    };
    extras: {
        sortable: readonly ["createdAt", "updatedAt", "completedAt", "adapter", "status"];
        expandable: never[];
        selectable: readonly ("adapter" | "completedAt" | "counts" | "createdAt" | "id" | "log" | "status" | "updatedAt")[];
    };
    query: {
        limit: Schema.optional<Schema.decodeTo<Schema.Number, Schema.String, never, never>>;
        cursor: Schema.optional<Schema.refine<import("../../types/src/index.js").PageCursor, Schema.String>>;
        q: Schema.optional<Schema.String>;
        sort: Schema.optional<Schema.refine<readonly import("./list-resource.js").SortKey<"adapter" | "completedAt" | "createdAt" | "status" | "updatedAt">[], Schema.decodeTo<Schema.$Array<Schema.String>, Schema.Union<readonly [Schema.String, Schema.$Array<Schema.String>]>, never, never>>>;
        expand: Schema.optional<Schema.refine<readonly never[], Schema.decodeTo<Schema.$Array<Schema.String>, Schema.Union<readonly [Schema.String, Schema.$Array<Schema.String>]>, never, never>>>;
        fields: Schema.optional<Schema.refine<readonly ("adapter" | "completedAt" | "counts" | "createdAt" | "id" | "log" | "status" | "updatedAt")[], Schema.decodeTo<Schema.$Array<Schema.String>, Schema.Union<readonly [Schema.String, Schema.$Array<Schema.String>]>, never, never>>>;
    };
    success: Schema.Union<readonly [Schema.Struct<{
        readonly items: Schema.$Array<Schema.Struct<{
            readonly id: Schema.refine<import("../../types/src/index.js").Uuid<import("./schemas.js").ImportRun>, Schema.String>;
        } & import("./list-resource.js").OptionalFields<{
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
            readonly createdAt: Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>;
            readonly updatedAt: Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>;
            readonly completedAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>>>;
        }> & import("./list-resource.js").RelationFields<{}>>>;
        readonly nextCursor: Schema.NullOr<Schema.refine<import("../../types/src/index.js").PageCursor, Schema.String>>;
        readonly fields: Schema.$Array<Schema.Literals<readonly ("adapter" | "completedAt" | "counts" | "createdAt" | "id" | "log" | "status" | "updatedAt")[]>>;
    }>, Schema.Struct<{
        readonly items: Schema.$Array<Schema.Struct<{
            readonly id: Schema.refine<import("../../types/src/index.js").Uuid<import("./schemas.js").ImportRun>, Schema.String>;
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
            readonly createdAt: Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>;
            readonly updatedAt: Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>;
            readonly completedAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>>>;
        }>>;
        readonly nextCursor: Schema.NullOr<Schema.refine<import("../../types/src/index.js").PageCursor, Schema.String>>;
    }>]>;
};
