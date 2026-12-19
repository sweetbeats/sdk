import { MemberId, Slug, Uuid, type Slug as SlugType } from '../../types/src/index.js';
import { Effect, Schema } from 'effect';
import type { Show } from './show.js';
import type { Station } from './station.js';
export declare const ViewKind: readonly ['track', 'playlist', 'tape', 'show'];
export type ViewKind = (typeof ViewKind)[number];
export declare const TagMatch: readonly ['any', 'all'];
export type TagMatch = (typeof TagMatch)[number];
export declare const trackViewFilterSchema: Schema.Struct<{
    readonly query: Schema.String;
    readonly tags: Schema.$Array<Schema.NonEmptyString>;
    readonly match: Schema.Literals<readonly ["any", "all"]>;
    readonly awaitingOnly: Schema.Boolean;
    readonly missingIsrcOnly: Schema.optionalKey<Schema.Boolean>;
}>;
export type TrackViewFilter = typeof trackViewFilterSchema.Type;
export declare const playlistViewFilterSchema: Schema.Struct<{
    readonly query: Schema.String;
    readonly tags: Schema.$Array<Schema.NonEmptyString>;
    readonly match: Schema.Literals<readonly ["any", "all"]>;
    readonly dynamicOnly: Schema.Boolean;
}>;
export type PlaylistViewFilter = typeof playlistViewFilterSchema.Type;
export declare const tapeViewFilterSchema: Schema.Struct<{
    readonly query: Schema.String;
    readonly tags: Schema.$Array<Schema.NonEmptyString>;
    readonly match: Schema.Literals<readonly ["any", "all"]>;
    readonly showId: Schema.NullOr<Schema.refine<Uuid<Show>, Schema.String>>;
    readonly unpublishedOnly: Schema.Boolean;
}>;
export type TapeViewFilter = typeof tapeViewFilterSchema.Type;
export declare const showViewFilterSchema: Schema.Struct<{
    readonly query: Schema.String;
    readonly tags: Schema.$Array<Schema.NonEmptyString>;
    readonly match: Schema.Literals<readonly ["any", "all"]>;
    readonly noBackupOnly: Schema.Boolean;
}>;
export type ShowViewFilter = typeof showViewFilterSchema.Type;
export declare const EMPTY_TRACK_FILTER: {
    readonly query: '';
    readonly tags: readonly [];
    readonly match: 'all';
    readonly awaitingOnly: false;
};
export declare const EMPTY_PLAYLIST_FILTER: {
    readonly query: '';
    readonly tags: readonly [];
    readonly match: 'any';
    readonly dynamicOnly: false;
};
export declare const EMPTY_TAPE_FILTER: {
    readonly query: '';
    readonly tags: readonly [];
    readonly match: 'all';
    readonly showId: null;
    readonly unpublishedOnly: false;
};
export declare const EMPTY_SHOW_FILTER: {
    readonly query: '';
    readonly tags: readonly [];
    readonly match: 'all';
    readonly noBackupOnly: false;
};
export declare const viewDefinitionSchema: Schema.Union<readonly [Schema.Struct<{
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
        readonly showId: Schema.NullOr<Schema.refine<Uuid<Show>, Schema.String>>;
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
export type ViewDefinition = typeof viewDefinitionSchema.Type;
export declare const VIEW_FILTER_SCHEMAS: {
    readonly track: Schema.Struct<{
        readonly query: Schema.String;
        readonly tags: Schema.$Array<Schema.NonEmptyString>;
        readonly match: Schema.Literals<readonly ["any", "all"]>;
        readonly awaitingOnly: Schema.Boolean;
        readonly missingIsrcOnly: Schema.optionalKey<Schema.Boolean>;
    }>;
    readonly playlist: Schema.Struct<{
        readonly query: Schema.String;
        readonly tags: Schema.$Array<Schema.NonEmptyString>;
        readonly match: Schema.Literals<readonly ["any", "all"]>;
        readonly dynamicOnly: Schema.Boolean;
    }>;
    readonly tape: Schema.Struct<{
        readonly query: Schema.String;
        readonly tags: Schema.$Array<Schema.NonEmptyString>;
        readonly match: Schema.Literals<readonly ["any", "all"]>;
        readonly showId: Schema.NullOr<Schema.refine<Uuid<Show>, Schema.String>>;
        readonly unpublishedOnly: Schema.Boolean;
    }>;
    readonly show: Schema.Struct<{
        readonly query: Schema.String;
        readonly tags: Schema.$Array<Schema.NonEmptyString>;
        readonly match: Schema.Literals<readonly ["any", "all"]>;
        readonly noBackupOnly: Schema.Boolean;
    }>;
};
export type ViewFilterOf<K extends ViewKind> = (typeof VIEW_FILTER_SCHEMAS)[K]['Type'];
export declare const ViewVisibility: readonly ['station', 'personal'];
export type ViewVisibility = (typeof ViewVisibility)[number];
export declare const VIEW_SLUG_PATTERN: RegExp;
export type ViewSlug = SlugType<SavedView>;
export declare const viewSlugSchema: Schema.refine<Slug<SavedView>, Schema.String>;
export declare const ViewRef: Schema.Union<readonly [Schema.refine<Uuid<SavedView>, Schema.String>, Schema.refine<Slug<SavedView>, Schema.String>]>;
export type ViewRef = typeof ViewRef.Type;
export declare const slugifyViewName: (name: string) => string;
export declare const savedViewSchema: Schema.Struct<{
    readonly createdAt: Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>;
    readonly updatedAt: Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>;
    readonly deletedAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>>>;
    readonly id: Schema.refine<Uuid<SavedView>, Schema.String>;
    readonly stationId: Schema.refine<Uuid<Station>, Schema.String>;
    readonly name: Schema.NonEmptyString;
    readonly slug: Schema.refine<Slug<SavedView>, Schema.String>;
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
            readonly showId: Schema.NullOr<Schema.refine<Uuid<Show>, Schema.String>>;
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
    readonly createdBy: Schema.optionalKey<Schema.NullishOr<Schema.refine<MemberId, Schema.String>>>;
}>;
export interface SavedView extends Schema.Struct.Type<typeof savedViewSchema.fields> {
}
export declare const savedViewCreateInputSchema: Schema.Struct<{
    readonly name: Schema.NonEmptyString;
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
            readonly showId: Schema.NullOr<Schema.refine<Uuid<Show>, Schema.String>>;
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
    readonly slug: Schema.optionalKey<Schema.refine<Slug<SavedView>, Schema.String>>;
}>;
export type SavedViewCreateInput = typeof savedViewCreateInputSchema.Type;
export declare const savedViewUpdateInputSchema: Schema.Struct<{
    readonly name: Schema.optionalKey<Schema.NonEmptyString>;
    readonly slug: Schema.optionalKey<Schema.refine<Slug<SavedView>, Schema.String>>;
    readonly definition: Schema.optionalKey<Schema.Union<readonly [Schema.Struct<{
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
            readonly showId: Schema.NullOr<Schema.refine<Uuid<Show>, Schema.String>>;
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
    }>]>>;
    readonly position: Schema.optionalKey<Schema.Finite>;
}>;
export type SavedViewUpdateInput = typeof savedViewUpdateInputSchema.Type;
export declare const decodeSavedView: (row: unknown) => Effect.Effect<{
    readonly createdAt: import("../../types/src/index.js").Timestamp;
    readonly updatedAt: import("../../types/src/index.js").Timestamp;
    readonly deletedAt?: import("../../types/src/index.js").Timestamp | null | undefined;
    readonly id: Uuid<SavedView>;
    readonly stationId: Uuid<Station>;
    readonly name: string;
    readonly slug: Slug<SavedView>;
    readonly kind: "playlist" | "show" | "tape" | "track";
    readonly definition: {
        readonly kind: "track";
        readonly filter: {
            readonly query: string;
            readonly tags: readonly string[];
            readonly match: "all" | "any";
            readonly awaitingOnly: boolean;
            readonly missingIsrcOnly?: boolean;
        };
    } | {
        readonly kind: "playlist";
        readonly filter: {
            readonly query: string;
            readonly tags: readonly string[];
            readonly match: "all" | "any";
            readonly dynamicOnly: boolean;
        };
    } | {
        readonly kind: "tape";
        readonly filter: {
            readonly query: string;
            readonly tags: readonly string[];
            readonly match: "all" | "any";
            readonly showId: Uuid<Show> | null;
            readonly unpublishedOnly: boolean;
        };
    } | {
        readonly kind: "show";
        readonly filter: {
            readonly query: string;
            readonly tags: readonly string[];
            readonly match: "all" | "any";
            readonly noBackupOnly: boolean;
        };
    };
    readonly visibility: "personal" | "station";
    readonly position: number;
    readonly createdBy?: MemberId | null | undefined;
}, Schema.SchemaError, never>;
export declare const savedViewDefinitionToColumns: (definition: ViewDefinition) => {
    readonly kind: ViewKind;
    readonly filter: string;
};
export declare const matchesTags: (rowTags: readonly string[], selection: {
    readonly tags: readonly string[];
    readonly match: TagMatch;
}) => boolean;
export declare const viewFiltersEqual: <F extends ViewDefinition['filter']>(left: F, right: F) => boolean;
export declare const countTagFacets: (rows: readonly {
    readonly tags: readonly string[];
}[]) => readonly {
    readonly name: string;
    readonly count: number;
}[];
