import { type HistoryImport } from '../../db/src/index.js';
import { Timestamp, Uuid } from '../../types/src/index.js';
import { Schema } from 'effect';
import { HttpApiEndpoint, HttpApiGroup } from 'effect/unstable/httpapi';
export declare const HISTORY_IMPORT_MAX_BYTES: number;
export declare const historyImportUploadSchema: Schema.Struct<{
    readonly filename: Schema.NonEmptyString;
    readonly body: Schema.String;
}>;
export declare const historyImportUpdateSchema: Schema.Struct<{
    readonly mapping: Schema.Struct<{
        readonly columns: Schema.Struct<{
            readonly startedAt: Schema.optionalKey<Schema.Int>;
            readonly endedAt: Schema.optionalKey<Schema.Int>;
            readonly duration: Schema.optionalKey<Schema.Int>;
            readonly title: Schema.optionalKey<Schema.Int>;
            readonly artist: Schema.optionalKey<Schema.Int>;
            readonly album: Schema.optionalKey<Schema.Int>;
            readonly label: Schema.optionalKey<Schema.Int>;
            readonly isrc: Schema.optionalKey<Schema.Int>;
            readonly iswc: Schema.optionalKey<Schema.Int>;
            readonly composer: Schema.optionalKey<Schema.Int>;
            readonly spotifyId: Schema.optionalKey<Schema.Int>;
            readonly show: Schema.optionalKey<Schema.Int>;
            readonly listeners: Schema.optionalKey<Schema.Int>;
        }>;
        readonly durationUnit: Schema.Literals<readonly ["seconds", "milliseconds", "clock"]>;
        readonly timeZone: Schema.NullOr<Schema.refine<import("../../db/src/index.js").TimeZone, Schema.String>>;
        readonly dateOrder: Schema.optionalKey<Schema.Literals<readonly ["monthFirst", "dayFirst"]>>;
    }>;
    readonly keepLines: Schema.$Array<Schema.Int>;
}>;
export declare const historyQuestionSchema: Schema.Union<readonly [Schema.Struct<{
    readonly kind: Schema.Literal<"column">;
    readonly role: Schema.Literals<readonly ["startedAt", "title"]>;
}>, Schema.Struct<{
    readonly kind: Schema.Literal<"dateOrder">;
    readonly column: Schema.Int;
    readonly sample: Schema.String;
    readonly suggested: Schema.Literals<readonly ["monthFirst", "dayFirst"]>;
}>, Schema.Struct<{
    readonly kind: Schema.Literal<"timeZone">;
    readonly column: Schema.Int;
    readonly sample: Schema.String;
}>]>;
export type HistoryQuestionWire = typeof historyQuestionSchema.Type;
export declare const historyRemovalsResource: {
    name: string;
    item: Schema.Struct<{
        readonly kind: Schema.Literals<readonly ["repeat", "revised"]>;
        readonly line: Schema.Int;
        readonly title: Schema.String;
        readonly artist: Schema.optionalKey<Schema.NullishOr<Schema.String>>;
        readonly startedAt: Schema.refine<Timestamp, Schema.String>;
        readonly secondsBeforeNext: Schema.Int;
        readonly keptLine: Schema.Int;
        readonly keptTitle: Schema.String;
        readonly keptArtist: Schema.optionalKey<Schema.NullishOr<Schema.String>>;
    }>;
    key: "id" | "line";
    sortable: readonly ["line", "startedAt"];
    relations: {};
    fields: readonly ("artist" | "keptArtist" | "keptLine" | "keptTitle" | "kind" | "line" | "secondsBeforeNext" | "startedAt" | "title")[];
    full: Schema.Struct<{
        readonly kind: Schema.Literals<readonly ["repeat", "revised"]>;
        readonly line: Schema.Int;
        readonly title: Schema.String;
        readonly artist: Schema.optionalKey<Schema.NullishOr<Schema.String>>;
        readonly startedAt: Schema.refine<Timestamp, Schema.String>;
        readonly secondsBeforeNext: Schema.Int;
        readonly keptLine: Schema.Int;
        readonly keptTitle: Schema.String;
        readonly keptArtist: Schema.optionalKey<Schema.NullishOr<Schema.String>>;
    }>;
    projected: Schema.Struct<{
        readonly line: Schema.Int;
    } & import("./list-resource.js").OptionalFields<{
        readonly kind: Schema.Literals<readonly ["repeat", "revised"]>;
        readonly title: Schema.String;
        readonly artist: Schema.optionalKey<Schema.NullishOr<Schema.String>>;
        readonly startedAt: Schema.refine<Timestamp, Schema.String>;
        readonly secondsBeforeNext: Schema.Int;
        readonly keptLine: Schema.Int;
        readonly keptTitle: Schema.String;
        readonly keptArtist: Schema.optionalKey<Schema.NullishOr<Schema.String>>;
    }> & import("./list-resource.js").RelationFields<{}>>;
    listQuery: {
        sort: Schema.optional<Schema.refine<readonly import("./list-resource.js").SortKey<"line" | "startedAt">[], Schema.decodeTo<Schema.$Array<Schema.String>, Schema.Union<readonly [Schema.String, Schema.$Array<Schema.String>]>, never, never>>>;
        expand: Schema.optional<Schema.refine<readonly never[], Schema.decodeTo<Schema.$Array<Schema.String>, Schema.Union<readonly [Schema.String, Schema.$Array<Schema.String>]>, never, never>>>;
        fields: Schema.optional<Schema.refine<readonly ("artist" | "keptArtist" | "keptLine" | "keptTitle" | "kind" | "line" | "secondsBeforeNext" | "startedAt" | "title")[], Schema.decodeTo<Schema.$Array<Schema.String>, Schema.Union<readonly [Schema.String, Schema.$Array<Schema.String>]>, never, never>>>;
    };
    extras: {
        sortable: readonly ["line", "startedAt"];
        expandable: never[];
        selectable: readonly ("artist" | "keptArtist" | "keptLine" | "keptTitle" | "kind" | "line" | "secondsBeforeNext" | "startedAt" | "title")[];
    };
    query: {
        limit: Schema.optional<Schema.decodeTo<Schema.Number, Schema.String, never, never>>;
        cursor: Schema.optional<Schema.refine<import("../../types/src/index.js").PageCursor, Schema.String>>;
        q: Schema.optional<Schema.String>;
        sort: Schema.optional<Schema.refine<readonly import("./list-resource.js").SortKey<"line" | "startedAt">[], Schema.decodeTo<Schema.$Array<Schema.String>, Schema.Union<readonly [Schema.String, Schema.$Array<Schema.String>]>, never, never>>>;
        expand: Schema.optional<Schema.refine<readonly never[], Schema.decodeTo<Schema.$Array<Schema.String>, Schema.Union<readonly [Schema.String, Schema.$Array<Schema.String>]>, never, never>>>;
        fields: Schema.optional<Schema.refine<readonly ("artist" | "keptArtist" | "keptLine" | "keptTitle" | "kind" | "line" | "secondsBeforeNext" | "startedAt" | "title")[], Schema.decodeTo<Schema.$Array<Schema.String>, Schema.Union<readonly [Schema.String, Schema.$Array<Schema.String>]>, never, never>>>;
    };
    success: Schema.Union<readonly [Schema.Struct<{
        readonly items: Schema.$Array<Schema.Struct<{
            readonly line: Schema.Int;
        } & import("./list-resource.js").OptionalFields<{
            readonly kind: Schema.Literals<readonly ["repeat", "revised"]>;
            readonly title: Schema.String;
            readonly artist: Schema.optionalKey<Schema.NullishOr<Schema.String>>;
            readonly startedAt: Schema.refine<Timestamp, Schema.String>;
            readonly secondsBeforeNext: Schema.Int;
            readonly keptLine: Schema.Int;
            readonly keptTitle: Schema.String;
            readonly keptArtist: Schema.optionalKey<Schema.NullishOr<Schema.String>>;
        }> & import("./list-resource.js").RelationFields<{}>>>;
        readonly nextCursor: Schema.NullOr<Schema.refine<import("../../types/src/index.js").PageCursor, Schema.String>>;
        readonly fields: Schema.$Array<Schema.Literals<readonly ("artist" | "keptArtist" | "keptLine" | "keptTitle" | "kind" | "line" | "secondsBeforeNext" | "startedAt" | "title")[]>>;
    }>, Schema.Struct<{
        readonly items: Schema.$Array<Schema.Struct<{
            readonly kind: Schema.Literals<readonly ["repeat", "revised"]>;
            readonly line: Schema.Int;
            readonly title: Schema.String;
            readonly artist: Schema.optionalKey<Schema.NullishOr<Schema.String>>;
            readonly startedAt: Schema.refine<Timestamp, Schema.String>;
            readonly secondsBeforeNext: Schema.Int;
            readonly keptLine: Schema.Int;
            readonly keptTitle: Schema.String;
            readonly keptArtist: Schema.optionalKey<Schema.NullishOr<Schema.String>>;
        }>>;
        readonly nextCursor: Schema.NullOr<Schema.refine<import("../../types/src/index.js").PageCursor, Schema.String>>;
    }>]>;
};
export declare const historyRefusedResource: {
    name: string;
    item: Schema.Struct<{
        readonly line: Schema.Int;
        readonly title: Schema.String;
        readonly startedAt: Schema.refine<Timestamp, Schema.String>;
        readonly blockedBy: Schema.Struct<{
            readonly from: Schema.refine<Timestamp, Schema.String>;
            readonly to: Schema.refine<Timestamp, Schema.String>;
        }>;
    }>;
    key: "id" | "line";
    sortable: readonly ["line", "startedAt"];
    relations: {};
    fields: readonly ("blockedBy" | "line" | "startedAt" | "title")[];
    full: Schema.Struct<{
        readonly line: Schema.Int;
        readonly title: Schema.String;
        readonly startedAt: Schema.refine<Timestamp, Schema.String>;
        readonly blockedBy: Schema.Struct<{
            readonly from: Schema.refine<Timestamp, Schema.String>;
            readonly to: Schema.refine<Timestamp, Schema.String>;
        }>;
    }>;
    projected: Schema.Struct<{
        readonly line: Schema.Int;
    } & import("./list-resource.js").OptionalFields<{
        readonly title: Schema.String;
        readonly startedAt: Schema.refine<Timestamp, Schema.String>;
        readonly blockedBy: Schema.Struct<{
            readonly from: Schema.refine<Timestamp, Schema.String>;
            readonly to: Schema.refine<Timestamp, Schema.String>;
        }>;
    }> & import("./list-resource.js").RelationFields<{}>>;
    listQuery: {
        sort: Schema.optional<Schema.refine<readonly import("./list-resource.js").SortKey<"line" | "startedAt">[], Schema.decodeTo<Schema.$Array<Schema.String>, Schema.Union<readonly [Schema.String, Schema.$Array<Schema.String>]>, never, never>>>;
        expand: Schema.optional<Schema.refine<readonly never[], Schema.decodeTo<Schema.$Array<Schema.String>, Schema.Union<readonly [Schema.String, Schema.$Array<Schema.String>]>, never, never>>>;
        fields: Schema.optional<Schema.refine<readonly ("blockedBy" | "line" | "startedAt" | "title")[], Schema.decodeTo<Schema.$Array<Schema.String>, Schema.Union<readonly [Schema.String, Schema.$Array<Schema.String>]>, never, never>>>;
    };
    extras: {
        sortable: readonly ["line", "startedAt"];
        expandable: never[];
        selectable: readonly ("blockedBy" | "line" | "startedAt" | "title")[];
    };
    query: {
        limit: Schema.optional<Schema.decodeTo<Schema.Number, Schema.String, never, never>>;
        cursor: Schema.optional<Schema.refine<import("../../types/src/index.js").PageCursor, Schema.String>>;
        q: Schema.optional<Schema.String>;
        sort: Schema.optional<Schema.refine<readonly import("./list-resource.js").SortKey<"line" | "startedAt">[], Schema.decodeTo<Schema.$Array<Schema.String>, Schema.Union<readonly [Schema.String, Schema.$Array<Schema.String>]>, never, never>>>;
        expand: Schema.optional<Schema.refine<readonly never[], Schema.decodeTo<Schema.$Array<Schema.String>, Schema.Union<readonly [Schema.String, Schema.$Array<Schema.String>]>, never, never>>>;
        fields: Schema.optional<Schema.refine<readonly ("blockedBy" | "line" | "startedAt" | "title")[], Schema.decodeTo<Schema.$Array<Schema.String>, Schema.Union<readonly [Schema.String, Schema.$Array<Schema.String>]>, never, never>>>;
    };
    success: Schema.Union<readonly [Schema.Struct<{
        readonly items: Schema.$Array<Schema.Struct<{
            readonly line: Schema.Int;
        } & import("./list-resource.js").OptionalFields<{
            readonly title: Schema.String;
            readonly startedAt: Schema.refine<Timestamp, Schema.String>;
            readonly blockedBy: Schema.Struct<{
                readonly from: Schema.refine<Timestamp, Schema.String>;
                readonly to: Schema.refine<Timestamp, Schema.String>;
            }>;
        }> & import("./list-resource.js").RelationFields<{}>>>;
        readonly nextCursor: Schema.NullOr<Schema.refine<import("../../types/src/index.js").PageCursor, Schema.String>>;
        readonly fields: Schema.$Array<Schema.Literals<readonly ("blockedBy" | "line" | "startedAt" | "title")[]>>;
    }>, Schema.Struct<{
        readonly items: Schema.$Array<Schema.Struct<{
            readonly line: Schema.Int;
            readonly title: Schema.String;
            readonly startedAt: Schema.refine<Timestamp, Schema.String>;
            readonly blockedBy: Schema.Struct<{
                readonly from: Schema.refine<Timestamp, Schema.String>;
                readonly to: Schema.refine<Timestamp, Schema.String>;
            }>;
        }>>;
        readonly nextCursor: Schema.NullOr<Schema.refine<import("../../types/src/index.js").PageCursor, Schema.String>>;
    }>]>;
};
export declare const historyUnreadableResource: {
    name: string;
    item: Schema.Struct<{
        readonly line: Schema.Int;
        readonly problem: Schema.Literals<readonly ["noStart", "unreadableStart", "noTitle", "needsTimeZone"]>;
        readonly value: Schema.String;
    }>;
    key: "id" | "line";
    sortable: readonly ["line"];
    relations: {};
    fields: readonly ("line" | "problem" | "value")[];
    full: Schema.Struct<{
        readonly line: Schema.Int;
        readonly problem: Schema.Literals<readonly ["noStart", "unreadableStart", "noTitle", "needsTimeZone"]>;
        readonly value: Schema.String;
    }>;
    projected: Schema.Struct<{
        readonly line: Schema.Int;
    } & import("./list-resource.js").OptionalFields<{
        readonly problem: Schema.Literals<readonly ["noStart", "unreadableStart", "noTitle", "needsTimeZone"]>;
        readonly value: Schema.String;
    }> & import("./list-resource.js").RelationFields<{}>>;
    listQuery: {
        sort: Schema.optional<Schema.refine<readonly import("./list-resource.js").SortKey<"line">[], Schema.decodeTo<Schema.$Array<Schema.String>, Schema.Union<readonly [Schema.String, Schema.$Array<Schema.String>]>, never, never>>>;
        expand: Schema.optional<Schema.refine<readonly never[], Schema.decodeTo<Schema.$Array<Schema.String>, Schema.Union<readonly [Schema.String, Schema.$Array<Schema.String>]>, never, never>>>;
        fields: Schema.optional<Schema.refine<readonly ("line" | "problem" | "value")[], Schema.decodeTo<Schema.$Array<Schema.String>, Schema.Union<readonly [Schema.String, Schema.$Array<Schema.String>]>, never, never>>>;
    };
    extras: {
        sortable: readonly ["line"];
        expandable: never[];
        selectable: readonly ("line" | "problem" | "value")[];
    };
    query: {
        limit: Schema.optional<Schema.decodeTo<Schema.Number, Schema.String, never, never>>;
        cursor: Schema.optional<Schema.refine<import("../../types/src/index.js").PageCursor, Schema.String>>;
        q: Schema.optional<Schema.String>;
        sort: Schema.optional<Schema.refine<readonly import("./list-resource.js").SortKey<"line">[], Schema.decodeTo<Schema.$Array<Schema.String>, Schema.Union<readonly [Schema.String, Schema.$Array<Schema.String>]>, never, never>>>;
        expand: Schema.optional<Schema.refine<readonly never[], Schema.decodeTo<Schema.$Array<Schema.String>, Schema.Union<readonly [Schema.String, Schema.$Array<Schema.String>]>, never, never>>>;
        fields: Schema.optional<Schema.refine<readonly ("line" | "problem" | "value")[], Schema.decodeTo<Schema.$Array<Schema.String>, Schema.Union<readonly [Schema.String, Schema.$Array<Schema.String>]>, never, never>>>;
    };
    success: Schema.Union<readonly [Schema.Struct<{
        readonly items: Schema.$Array<Schema.Struct<{
            readonly line: Schema.Int;
        } & import("./list-resource.js").OptionalFields<{
            readonly problem: Schema.Literals<readonly ["noStart", "unreadableStart", "noTitle", "needsTimeZone"]>;
            readonly value: Schema.String;
        }> & import("./list-resource.js").RelationFields<{}>>>;
        readonly nextCursor: Schema.NullOr<Schema.refine<import("../../types/src/index.js").PageCursor, Schema.String>>;
        readonly fields: Schema.$Array<Schema.Literals<readonly ("line" | "problem" | "value")[]>>;
    }>, Schema.Struct<{
        readonly items: Schema.$Array<Schema.Struct<{
            readonly line: Schema.Int;
            readonly problem: Schema.Literals<readonly ["noStart", "unreadableStart", "noTitle", "needsTimeZone"]>;
            readonly value: Schema.String;
        }>>;
        readonly nextCursor: Schema.NullOr<Schema.refine<import("../../types/src/index.js").PageCursor, Schema.String>>;
    }>]>;
};
export declare const historyOpenResource: {
    name: string;
    item: Schema.Struct<{
        readonly line: Schema.Int;
        readonly title: Schema.String;
        readonly startedAt: Schema.refine<Timestamp, Schema.String>;
    }>;
    key: "id" | "line";
    sortable: readonly ["line", "startedAt"];
    relations: {};
    fields: readonly ("line" | "startedAt" | "title")[];
    full: Schema.Struct<{
        readonly line: Schema.Int;
        readonly title: Schema.String;
        readonly startedAt: Schema.refine<Timestamp, Schema.String>;
    }>;
    projected: Schema.Struct<{
        readonly line: Schema.Int;
    } & import("./list-resource.js").OptionalFields<{
        readonly title: Schema.String;
        readonly startedAt: Schema.refine<Timestamp, Schema.String>;
    }> & import("./list-resource.js").RelationFields<{}>>;
    listQuery: {
        sort: Schema.optional<Schema.refine<readonly import("./list-resource.js").SortKey<"line" | "startedAt">[], Schema.decodeTo<Schema.$Array<Schema.String>, Schema.Union<readonly [Schema.String, Schema.$Array<Schema.String>]>, never, never>>>;
        expand: Schema.optional<Schema.refine<readonly never[], Schema.decodeTo<Schema.$Array<Schema.String>, Schema.Union<readonly [Schema.String, Schema.$Array<Schema.String>]>, never, never>>>;
        fields: Schema.optional<Schema.refine<readonly ("line" | "startedAt" | "title")[], Schema.decodeTo<Schema.$Array<Schema.String>, Schema.Union<readonly [Schema.String, Schema.$Array<Schema.String>]>, never, never>>>;
    };
    extras: {
        sortable: readonly ["line", "startedAt"];
        expandable: never[];
        selectable: readonly ("line" | "startedAt" | "title")[];
    };
    query: {
        limit: Schema.optional<Schema.decodeTo<Schema.Number, Schema.String, never, never>>;
        cursor: Schema.optional<Schema.refine<import("../../types/src/index.js").PageCursor, Schema.String>>;
        q: Schema.optional<Schema.String>;
        sort: Schema.optional<Schema.refine<readonly import("./list-resource.js").SortKey<"line" | "startedAt">[], Schema.decodeTo<Schema.$Array<Schema.String>, Schema.Union<readonly [Schema.String, Schema.$Array<Schema.String>]>, never, never>>>;
        expand: Schema.optional<Schema.refine<readonly never[], Schema.decodeTo<Schema.$Array<Schema.String>, Schema.Union<readonly [Schema.String, Schema.$Array<Schema.String>]>, never, never>>>;
        fields: Schema.optional<Schema.refine<readonly ("line" | "startedAt" | "title")[], Schema.decodeTo<Schema.$Array<Schema.String>, Schema.Union<readonly [Schema.String, Schema.$Array<Schema.String>]>, never, never>>>;
    };
    success: Schema.Union<readonly [Schema.Struct<{
        readonly items: Schema.$Array<Schema.Struct<{
            readonly line: Schema.Int;
        } & import("./list-resource.js").OptionalFields<{
            readonly title: Schema.String;
            readonly startedAt: Schema.refine<Timestamp, Schema.String>;
        }> & import("./list-resource.js").RelationFields<{}>>>;
        readonly nextCursor: Schema.NullOr<Schema.refine<import("../../types/src/index.js").PageCursor, Schema.String>>;
        readonly fields: Schema.$Array<Schema.Literals<readonly ("line" | "startedAt" | "title")[]>>;
    }>, Schema.Struct<{
        readonly items: Schema.$Array<Schema.Struct<{
            readonly line: Schema.Int;
            readonly title: Schema.String;
            readonly startedAt: Schema.refine<Timestamp, Schema.String>;
        }>>;
        readonly nextCursor: Schema.NullOr<Schema.refine<import("../../types/src/index.js").PageCursor, Schema.String>>;
    }>]>;
};
export declare const historyGapsResource: {
    name: string;
    item: Schema.Struct<{
        readonly from: Schema.refine<Timestamp, Schema.String>;
        readonly to: Schema.refine<Timestamp, Schema.String>;
    }>;
    key: "from" | "id";
    sortable: readonly ["from"];
    relations: {};
    fields: readonly ("from" | "to")[];
    full: Schema.Struct<{
        readonly from: Schema.refine<Timestamp, Schema.String>;
        readonly to: Schema.refine<Timestamp, Schema.String>;
    }>;
    projected: Schema.Struct<{
        readonly from: Schema.refine<Timestamp, Schema.String>;
    } & import("./list-resource.js").OptionalFields<{
        readonly to: Schema.refine<Timestamp, Schema.String>;
    }> & import("./list-resource.js").RelationFields<{}>>;
    listQuery: {
        sort: Schema.optional<Schema.refine<readonly import("./list-resource.js").SortKey<"from">[], Schema.decodeTo<Schema.$Array<Schema.String>, Schema.Union<readonly [Schema.String, Schema.$Array<Schema.String>]>, never, never>>>;
        expand: Schema.optional<Schema.refine<readonly never[], Schema.decodeTo<Schema.$Array<Schema.String>, Schema.Union<readonly [Schema.String, Schema.$Array<Schema.String>]>, never, never>>>;
        fields: Schema.optional<Schema.refine<readonly ("from" | "to")[], Schema.decodeTo<Schema.$Array<Schema.String>, Schema.Union<readonly [Schema.String, Schema.$Array<Schema.String>]>, never, never>>>;
    };
    extras: {
        sortable: readonly ["from"];
        expandable: never[];
        selectable: readonly ("from" | "to")[];
    };
    query: {
        limit: Schema.optional<Schema.decodeTo<Schema.Number, Schema.String, never, never>>;
        cursor: Schema.optional<Schema.refine<import("../../types/src/index.js").PageCursor, Schema.String>>;
        q: Schema.optional<Schema.String>;
        sort: Schema.optional<Schema.refine<readonly import("./list-resource.js").SortKey<"from">[], Schema.decodeTo<Schema.$Array<Schema.String>, Schema.Union<readonly [Schema.String, Schema.$Array<Schema.String>]>, never, never>>>;
        expand: Schema.optional<Schema.refine<readonly never[], Schema.decodeTo<Schema.$Array<Schema.String>, Schema.Union<readonly [Schema.String, Schema.$Array<Schema.String>]>, never, never>>>;
        fields: Schema.optional<Schema.refine<readonly ("from" | "to")[], Schema.decodeTo<Schema.$Array<Schema.String>, Schema.Union<readonly [Schema.String, Schema.$Array<Schema.String>]>, never, never>>>;
    };
    success: Schema.Union<readonly [Schema.Struct<{
        readonly items: Schema.$Array<Schema.Struct<{
            readonly from: Schema.refine<Timestamp, Schema.String>;
        } & import("./list-resource.js").OptionalFields<{
            readonly to: Schema.refine<Timestamp, Schema.String>;
        }> & import("./list-resource.js").RelationFields<{}>>>;
        readonly nextCursor: Schema.NullOr<Schema.refine<import("../../types/src/index.js").PageCursor, Schema.String>>;
        readonly fields: Schema.$Array<Schema.Literals<readonly ("from" | "to")[]>>;
    }>, Schema.Struct<{
        readonly items: Schema.$Array<Schema.Struct<{
            readonly from: Schema.refine<Timestamp, Schema.String>;
            readonly to: Schema.refine<Timestamp, Schema.String>;
        }>>;
        readonly nextCursor: Schema.NullOr<Schema.refine<import("../../types/src/index.js").PageCursor, Schema.String>>;
    }>]>;
};
export declare const historyReviewSummarySchema: Schema.Struct<{
    readonly header: Schema.$Array<Schema.String>;
    readonly rows: Schema.Int;
    readonly proposals: Schema.$Array<Schema.Struct<{
        readonly role: Schema.Literals<readonly ["startedAt", "endedAt", "duration", "title", "artist", "album", "label", "isrc", "iswc", "composer", "spotifyId", "show", "listeners"]>;
        readonly column: Schema.NullOr<Schema.Int>;
        readonly chosen: Schema.NullOr<Schema.Struct<{
            readonly column: Schema.Int;
            readonly header: Schema.String;
            readonly headerScore: Schema.Number;
            readonly shapeShare: Schema.Number;
            readonly score: Schema.Number;
        }>>;
        readonly alternatives: Schema.$Array<Schema.Struct<{
            readonly column: Schema.Int;
            readonly header: Schema.String;
            readonly headerScore: Schema.Number;
            readonly shapeShare: Schema.Number;
            readonly score: Schema.Number;
        }>>;
    }>>;
    readonly questions: Schema.$Array<Schema.Union<readonly [Schema.Struct<{
        readonly kind: Schema.Literal<"column">;
        readonly role: Schema.Literals<readonly ["startedAt", "title"]>;
    }>, Schema.Struct<{
        readonly kind: Schema.Literal<"dateOrder">;
        readonly column: Schema.Int;
        readonly sample: Schema.String;
        readonly suggested: Schema.Literals<readonly ["monthFirst", "dayFirst"]>;
    }>, Schema.Struct<{
        readonly kind: Schema.Literal<"timeZone">;
        readonly column: Schema.Int;
        readonly sample: Schema.String;
    }>]>>;
    readonly ready: Schema.Boolean;
    readonly unreadable: Schema.Int;
    readonly removals: Schema.Int;
    readonly open: Schema.Int;
    readonly gaps: Schema.Int;
    readonly coverage: Schema.NullOr<Schema.Struct<{
        readonly from: Schema.refine<Timestamp, Schema.String>;
        readonly to: Schema.refine<Timestamp, Schema.String>;
    }>>;
    readonly refused: Schema.Int;
    readonly plays: Schema.Int;
    readonly playsWithoutIsrc: Schema.Int;
}>;
export type HistoryReviewSummary = typeof historyReviewSummarySchema.Type;
export declare const historyReviewSchema: Schema.Struct<{
    readonly header: Schema.$Array<Schema.String>;
    readonly rows: Schema.Int;
    readonly proposals: Schema.$Array<Schema.Struct<{
        readonly role: Schema.Literals<readonly ["startedAt", "endedAt", "duration", "title", "artist", "album", "label", "isrc", "iswc", "composer", "spotifyId", "show", "listeners"]>;
        readonly column: Schema.NullOr<Schema.Int>;
        readonly chosen: Schema.NullOr<Schema.Struct<{
            readonly column: Schema.Int;
            readonly header: Schema.String;
            readonly headerScore: Schema.Number;
            readonly shapeShare: Schema.Number;
            readonly score: Schema.Number;
        }>>;
        readonly alternatives: Schema.$Array<Schema.Struct<{
            readonly column: Schema.Int;
            readonly header: Schema.String;
            readonly headerScore: Schema.Number;
            readonly shapeShare: Schema.Number;
            readonly score: Schema.Number;
        }>>;
    }>>;
    readonly questions: Schema.$Array<Schema.Union<readonly [Schema.Struct<{
        readonly kind: Schema.Literal<"column">;
        readonly role: Schema.Literals<readonly ["startedAt", "title"]>;
    }>, Schema.Struct<{
        readonly kind: Schema.Literal<"dateOrder">;
        readonly column: Schema.Int;
        readonly sample: Schema.String;
        readonly suggested: Schema.Literals<readonly ["monthFirst", "dayFirst"]>;
    }>, Schema.Struct<{
        readonly kind: Schema.Literal<"timeZone">;
        readonly column: Schema.Int;
        readonly sample: Schema.String;
    }>]>>;
    readonly ready: Schema.Boolean;
    readonly unreadable: Schema.Int;
    readonly removals: Schema.Int;
    readonly open: Schema.Int;
    readonly gaps: Schema.Int;
    readonly coverage: Schema.NullOr<Schema.Struct<{
        readonly from: Schema.refine<Timestamp, Schema.String>;
        readonly to: Schema.refine<Timestamp, Schema.String>;
    }>>;
    readonly refused: Schema.Int;
    readonly plays: Schema.Int;
    readonly playsWithoutIsrc: Schema.Int;
    readonly historyImport: Schema.Struct<{
        readonly createdAt: Schema.refine<Timestamp, Schema.String>;
        readonly updatedAt: Schema.refine<Timestamp, Schema.String>;
        readonly deletedAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<Timestamp, Schema.String>>>;
        readonly id: Schema.refine<Uuid<HistoryImport>, Schema.String>;
        readonly stationId: Schema.refine<Uuid<import("../../db/src/index.js").Station>, Schema.String>;
        readonly filename: Schema.NonEmptyString;
        readonly bodyKey: Schema.refine<import("../../types/src/index.js").ObjectKey, Schema.NonEmptyString>;
        readonly status: Schema.Literals<readonly ["review", "applying", "applied", "undoing", "undone"]>;
        readonly mapping: Schema.Struct<{
            readonly columns: Schema.Struct<{
                readonly startedAt: Schema.optionalKey<Schema.Int>;
                readonly endedAt: Schema.optionalKey<Schema.Int>;
                readonly duration: Schema.optionalKey<Schema.Int>;
                readonly title: Schema.optionalKey<Schema.Int>;
                readonly artist: Schema.optionalKey<Schema.Int>;
                readonly album: Schema.optionalKey<Schema.Int>;
                readonly label: Schema.optionalKey<Schema.Int>;
                readonly isrc: Schema.optionalKey<Schema.Int>;
                readonly iswc: Schema.optionalKey<Schema.Int>;
                readonly composer: Schema.optionalKey<Schema.Int>;
                readonly spotifyId: Schema.optionalKey<Schema.Int>;
                readonly show: Schema.optionalKey<Schema.Int>;
                readonly listeners: Schema.optionalKey<Schema.Int>;
            }>;
            readonly durationUnit: Schema.Literals<readonly ["seconds", "milliseconds", "clock"]>;
            readonly timeZone: Schema.NullOr<Schema.refine<import("../../db/src/index.js").TimeZone, Schema.String>>;
            readonly dateOrder: Schema.optionalKey<Schema.Literals<readonly ["monthFirst", "dayFirst"]>>;
        }>;
        readonly keepLines: Schema.$Array<Schema.Int>;
        readonly playsWritten: Schema.Int;
        readonly playsPlanned: Schema.optionalKey<Schema.NullishOr<Schema.Int>>;
        readonly failure: Schema.optionalKey<Schema.NullishOr<Schema.Literals<readonly ["unanswered", "stopped"]>>>;
        readonly appliedAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<Timestamp, Schema.String>>>;
        readonly undoneAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<Timestamp, Schema.String>>>;
    }>;
}>;
export type HistoryReviewWire = typeof historyReviewSchema.Type;
export declare const historyImportsResource: {
    name: string;
    item: Schema.Struct<{
        readonly createdAt: Schema.refine<Timestamp, Schema.String>;
        readonly updatedAt: Schema.refine<Timestamp, Schema.String>;
        readonly deletedAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<Timestamp, Schema.String>>>;
        readonly id: Schema.refine<Uuid<HistoryImport>, Schema.String>;
        readonly stationId: Schema.refine<Uuid<import("../../db/src/index.js").Station>, Schema.String>;
        readonly filename: Schema.NonEmptyString;
        readonly bodyKey: Schema.refine<import("../../types/src/index.js").ObjectKey, Schema.NonEmptyString>;
        readonly status: Schema.Literals<readonly ["review", "applying", "applied", "undoing", "undone"]>;
        readonly mapping: Schema.Struct<{
            readonly columns: Schema.Struct<{
                readonly startedAt: Schema.optionalKey<Schema.Int>;
                readonly endedAt: Schema.optionalKey<Schema.Int>;
                readonly duration: Schema.optionalKey<Schema.Int>;
                readonly title: Schema.optionalKey<Schema.Int>;
                readonly artist: Schema.optionalKey<Schema.Int>;
                readonly album: Schema.optionalKey<Schema.Int>;
                readonly label: Schema.optionalKey<Schema.Int>;
                readonly isrc: Schema.optionalKey<Schema.Int>;
                readonly iswc: Schema.optionalKey<Schema.Int>;
                readonly composer: Schema.optionalKey<Schema.Int>;
                readonly spotifyId: Schema.optionalKey<Schema.Int>;
                readonly show: Schema.optionalKey<Schema.Int>;
                readonly listeners: Schema.optionalKey<Schema.Int>;
            }>;
            readonly durationUnit: Schema.Literals<readonly ["seconds", "milliseconds", "clock"]>;
            readonly timeZone: Schema.NullOr<Schema.refine<import("../../db/src/index.js").TimeZone, Schema.String>>;
            readonly dateOrder: Schema.optionalKey<Schema.Literals<readonly ["monthFirst", "dayFirst"]>>;
        }>;
        readonly keepLines: Schema.$Array<Schema.Int>;
        readonly playsWritten: Schema.Int;
        readonly playsPlanned: Schema.optionalKey<Schema.NullishOr<Schema.Int>>;
        readonly failure: Schema.optionalKey<Schema.NullishOr<Schema.Literals<readonly ["unanswered", "stopped"]>>>;
        readonly appliedAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<Timestamp, Schema.String>>>;
        readonly undoneAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<Timestamp, Schema.String>>>;
    }>;
    key: "id";
    sortable: readonly ["createdAt", "updatedAt"];
    relations: {};
    fields: readonly ("appliedAt" | "bodyKey" | "createdAt" | "deletedAt" | "failure" | "filename" | "id" | "keepLines" | "mapping" | "playsPlanned" | "playsWritten" | "stationId" | "status" | "undoneAt" | "updatedAt")[];
    full: Schema.Struct<{
        readonly createdAt: Schema.refine<Timestamp, Schema.String>;
        readonly updatedAt: Schema.refine<Timestamp, Schema.String>;
        readonly deletedAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<Timestamp, Schema.String>>>;
        readonly id: Schema.refine<Uuid<HistoryImport>, Schema.String>;
        readonly stationId: Schema.refine<Uuid<import("../../db/src/index.js").Station>, Schema.String>;
        readonly filename: Schema.NonEmptyString;
        readonly bodyKey: Schema.refine<import("../../types/src/index.js").ObjectKey, Schema.NonEmptyString>;
        readonly status: Schema.Literals<readonly ["review", "applying", "applied", "undoing", "undone"]>;
        readonly mapping: Schema.Struct<{
            readonly columns: Schema.Struct<{
                readonly startedAt: Schema.optionalKey<Schema.Int>;
                readonly endedAt: Schema.optionalKey<Schema.Int>;
                readonly duration: Schema.optionalKey<Schema.Int>;
                readonly title: Schema.optionalKey<Schema.Int>;
                readonly artist: Schema.optionalKey<Schema.Int>;
                readonly album: Schema.optionalKey<Schema.Int>;
                readonly label: Schema.optionalKey<Schema.Int>;
                readonly isrc: Schema.optionalKey<Schema.Int>;
                readonly iswc: Schema.optionalKey<Schema.Int>;
                readonly composer: Schema.optionalKey<Schema.Int>;
                readonly spotifyId: Schema.optionalKey<Schema.Int>;
                readonly show: Schema.optionalKey<Schema.Int>;
                readonly listeners: Schema.optionalKey<Schema.Int>;
            }>;
            readonly durationUnit: Schema.Literals<readonly ["seconds", "milliseconds", "clock"]>;
            readonly timeZone: Schema.NullOr<Schema.refine<import("../../db/src/index.js").TimeZone, Schema.String>>;
            readonly dateOrder: Schema.optionalKey<Schema.Literals<readonly ["monthFirst", "dayFirst"]>>;
        }>;
        readonly keepLines: Schema.$Array<Schema.Int>;
        readonly playsWritten: Schema.Int;
        readonly playsPlanned: Schema.optionalKey<Schema.NullishOr<Schema.Int>>;
        readonly failure: Schema.optionalKey<Schema.NullishOr<Schema.Literals<readonly ["unanswered", "stopped"]>>>;
        readonly appliedAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<Timestamp, Schema.String>>>;
        readonly undoneAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<Timestamp, Schema.String>>>;
    }>;
    projected: Schema.Struct<{
        readonly id: Schema.refine<Uuid<HistoryImport>, Schema.String>;
    } & import("./list-resource.js").OptionalFields<{
        readonly createdAt: Schema.refine<Timestamp, Schema.String>;
        readonly updatedAt: Schema.refine<Timestamp, Schema.String>;
        readonly deletedAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<Timestamp, Schema.String>>>;
        readonly stationId: Schema.refine<Uuid<import("../../db/src/index.js").Station>, Schema.String>;
        readonly filename: Schema.NonEmptyString;
        readonly bodyKey: Schema.refine<import("../../types/src/index.js").ObjectKey, Schema.NonEmptyString>;
        readonly status: Schema.Literals<readonly ["review", "applying", "applied", "undoing", "undone"]>;
        readonly mapping: Schema.Struct<{
            readonly columns: Schema.Struct<{
                readonly startedAt: Schema.optionalKey<Schema.Int>;
                readonly endedAt: Schema.optionalKey<Schema.Int>;
                readonly duration: Schema.optionalKey<Schema.Int>;
                readonly title: Schema.optionalKey<Schema.Int>;
                readonly artist: Schema.optionalKey<Schema.Int>;
                readonly album: Schema.optionalKey<Schema.Int>;
                readonly label: Schema.optionalKey<Schema.Int>;
                readonly isrc: Schema.optionalKey<Schema.Int>;
                readonly iswc: Schema.optionalKey<Schema.Int>;
                readonly composer: Schema.optionalKey<Schema.Int>;
                readonly spotifyId: Schema.optionalKey<Schema.Int>;
                readonly show: Schema.optionalKey<Schema.Int>;
                readonly listeners: Schema.optionalKey<Schema.Int>;
            }>;
            readonly durationUnit: Schema.Literals<readonly ["seconds", "milliseconds", "clock"]>;
            readonly timeZone: Schema.NullOr<Schema.refine<import("../../db/src/index.js").TimeZone, Schema.String>>;
            readonly dateOrder: Schema.optionalKey<Schema.Literals<readonly ["monthFirst", "dayFirst"]>>;
        }>;
        readonly keepLines: Schema.$Array<Schema.Int>;
        readonly playsWritten: Schema.Int;
        readonly playsPlanned: Schema.optionalKey<Schema.NullishOr<Schema.Int>>;
        readonly failure: Schema.optionalKey<Schema.NullishOr<Schema.Literals<readonly ["unanswered", "stopped"]>>>;
        readonly appliedAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<Timestamp, Schema.String>>>;
        readonly undoneAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<Timestamp, Schema.String>>>;
    }> & import("./list-resource.js").RelationFields<{}>>;
    listQuery: {
        sort: Schema.optional<Schema.refine<readonly import("./list-resource.js").SortKey<"createdAt" | "updatedAt">[], Schema.decodeTo<Schema.$Array<Schema.String>, Schema.Union<readonly [Schema.String, Schema.$Array<Schema.String>]>, never, never>>>;
        expand: Schema.optional<Schema.refine<readonly never[], Schema.decodeTo<Schema.$Array<Schema.String>, Schema.Union<readonly [Schema.String, Schema.$Array<Schema.String>]>, never, never>>>;
        fields: Schema.optional<Schema.refine<readonly ("appliedAt" | "bodyKey" | "createdAt" | "deletedAt" | "failure" | "filename" | "id" | "keepLines" | "mapping" | "playsPlanned" | "playsWritten" | "stationId" | "status" | "undoneAt" | "updatedAt")[], Schema.decodeTo<Schema.$Array<Schema.String>, Schema.Union<readonly [Schema.String, Schema.$Array<Schema.String>]>, never, never>>>;
    };
    extras: {
        sortable: readonly ["createdAt", "updatedAt"];
        expandable: never[];
        selectable: readonly ("appliedAt" | "bodyKey" | "createdAt" | "deletedAt" | "failure" | "filename" | "id" | "keepLines" | "mapping" | "playsPlanned" | "playsWritten" | "stationId" | "status" | "undoneAt" | "updatedAt")[];
    };
    query: {
        limit: Schema.optional<Schema.decodeTo<Schema.Number, Schema.String, never, never>>;
        cursor: Schema.optional<Schema.refine<import("../../types/src/index.js").PageCursor, Schema.String>>;
        q: Schema.optional<Schema.String>;
        sort: Schema.optional<Schema.refine<readonly import("./list-resource.js").SortKey<"createdAt" | "updatedAt">[], Schema.decodeTo<Schema.$Array<Schema.String>, Schema.Union<readonly [Schema.String, Schema.$Array<Schema.String>]>, never, never>>>;
        expand: Schema.optional<Schema.refine<readonly never[], Schema.decodeTo<Schema.$Array<Schema.String>, Schema.Union<readonly [Schema.String, Schema.$Array<Schema.String>]>, never, never>>>;
        fields: Schema.optional<Schema.refine<readonly ("appliedAt" | "bodyKey" | "createdAt" | "deletedAt" | "failure" | "filename" | "id" | "keepLines" | "mapping" | "playsPlanned" | "playsWritten" | "stationId" | "status" | "undoneAt" | "updatedAt")[], Schema.decodeTo<Schema.$Array<Schema.String>, Schema.Union<readonly [Schema.String, Schema.$Array<Schema.String>]>, never, never>>>;
    };
    success: Schema.Union<readonly [Schema.Struct<{
        readonly items: Schema.$Array<Schema.Struct<{
            readonly id: Schema.refine<Uuid<HistoryImport>, Schema.String>;
        } & import("./list-resource.js").OptionalFields<{
            readonly createdAt: Schema.refine<Timestamp, Schema.String>;
            readonly updatedAt: Schema.refine<Timestamp, Schema.String>;
            readonly deletedAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<Timestamp, Schema.String>>>;
            readonly stationId: Schema.refine<Uuid<import("../../db/src/index.js").Station>, Schema.String>;
            readonly filename: Schema.NonEmptyString;
            readonly bodyKey: Schema.refine<import("../../types/src/index.js").ObjectKey, Schema.NonEmptyString>;
            readonly status: Schema.Literals<readonly ["review", "applying", "applied", "undoing", "undone"]>;
            readonly mapping: Schema.Struct<{
                readonly columns: Schema.Struct<{
                    readonly startedAt: Schema.optionalKey<Schema.Int>;
                    readonly endedAt: Schema.optionalKey<Schema.Int>;
                    readonly duration: Schema.optionalKey<Schema.Int>;
                    readonly title: Schema.optionalKey<Schema.Int>;
                    readonly artist: Schema.optionalKey<Schema.Int>;
                    readonly album: Schema.optionalKey<Schema.Int>;
                    readonly label: Schema.optionalKey<Schema.Int>;
                    readonly isrc: Schema.optionalKey<Schema.Int>;
                    readonly iswc: Schema.optionalKey<Schema.Int>;
                    readonly composer: Schema.optionalKey<Schema.Int>;
                    readonly spotifyId: Schema.optionalKey<Schema.Int>;
                    readonly show: Schema.optionalKey<Schema.Int>;
                    readonly listeners: Schema.optionalKey<Schema.Int>;
                }>;
                readonly durationUnit: Schema.Literals<readonly ["seconds", "milliseconds", "clock"]>;
                readonly timeZone: Schema.NullOr<Schema.refine<import("../../db/src/index.js").TimeZone, Schema.String>>;
                readonly dateOrder: Schema.optionalKey<Schema.Literals<readonly ["monthFirst", "dayFirst"]>>;
            }>;
            readonly keepLines: Schema.$Array<Schema.Int>;
            readonly playsWritten: Schema.Int;
            readonly playsPlanned: Schema.optionalKey<Schema.NullishOr<Schema.Int>>;
            readonly failure: Schema.optionalKey<Schema.NullishOr<Schema.Literals<readonly ["unanswered", "stopped"]>>>;
            readonly appliedAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<Timestamp, Schema.String>>>;
            readonly undoneAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<Timestamp, Schema.String>>>;
        }> & import("./list-resource.js").RelationFields<{}>>>;
        readonly nextCursor: Schema.NullOr<Schema.refine<import("../../types/src/index.js").PageCursor, Schema.String>>;
        readonly fields: Schema.$Array<Schema.Literals<readonly ("appliedAt" | "bodyKey" | "createdAt" | "deletedAt" | "failure" | "filename" | "id" | "keepLines" | "mapping" | "playsPlanned" | "playsWritten" | "stationId" | "status" | "undoneAt" | "updatedAt")[]>>;
    }>, Schema.Struct<{
        readonly items: Schema.$Array<Schema.Struct<{
            readonly createdAt: Schema.refine<Timestamp, Schema.String>;
            readonly updatedAt: Schema.refine<Timestamp, Schema.String>;
            readonly deletedAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<Timestamp, Schema.String>>>;
            readonly id: Schema.refine<Uuid<HistoryImport>, Schema.String>;
            readonly stationId: Schema.refine<Uuid<import("../../db/src/index.js").Station>, Schema.String>;
            readonly filename: Schema.NonEmptyString;
            readonly bodyKey: Schema.refine<import("../../types/src/index.js").ObjectKey, Schema.NonEmptyString>;
            readonly status: Schema.Literals<readonly ["review", "applying", "applied", "undoing", "undone"]>;
            readonly mapping: Schema.Struct<{
                readonly columns: Schema.Struct<{
                    readonly startedAt: Schema.optionalKey<Schema.Int>;
                    readonly endedAt: Schema.optionalKey<Schema.Int>;
                    readonly duration: Schema.optionalKey<Schema.Int>;
                    readonly title: Schema.optionalKey<Schema.Int>;
                    readonly artist: Schema.optionalKey<Schema.Int>;
                    readonly album: Schema.optionalKey<Schema.Int>;
                    readonly label: Schema.optionalKey<Schema.Int>;
                    readonly isrc: Schema.optionalKey<Schema.Int>;
                    readonly iswc: Schema.optionalKey<Schema.Int>;
                    readonly composer: Schema.optionalKey<Schema.Int>;
                    readonly spotifyId: Schema.optionalKey<Schema.Int>;
                    readonly show: Schema.optionalKey<Schema.Int>;
                    readonly listeners: Schema.optionalKey<Schema.Int>;
                }>;
                readonly durationUnit: Schema.Literals<readonly ["seconds", "milliseconds", "clock"]>;
                readonly timeZone: Schema.NullOr<Schema.refine<import("../../db/src/index.js").TimeZone, Schema.String>>;
                readonly dateOrder: Schema.optionalKey<Schema.Literals<readonly ["monthFirst", "dayFirst"]>>;
            }>;
            readonly keepLines: Schema.$Array<Schema.Int>;
            readonly playsWritten: Schema.Int;
            readonly playsPlanned: Schema.optionalKey<Schema.NullishOr<Schema.Int>>;
            readonly failure: Schema.optionalKey<Schema.NullishOr<Schema.Literals<readonly ["unanswered", "stopped"]>>>;
            readonly appliedAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<Timestamp, Schema.String>>>;
            readonly undoneAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<Timestamp, Schema.String>>>;
        }>>;
        readonly nextCursor: Schema.NullOr<Schema.refine<import("../../types/src/index.js").PageCursor, Schema.String>>;
    }>]>;
};
export declare const historyGroup: HttpApiGroup.HttpApiGroup<"history", HttpApiEndpoint.HttpApiEndpoint<"apply", "POST", "/history-imports/:historyImportId/apply", Schema.toCodecStringTree<Schema.Struct<{
    historyImportId: Schema.refine<Uuid<HistoryImport>, Schema.String>;
}>>, never, never, never, Schema.toCodecJson<Schema.Struct<{
    readonly createdAt: Schema.refine<Timestamp, Schema.String>;
    readonly updatedAt: Schema.refine<Timestamp, Schema.String>;
    readonly deletedAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<Timestamp, Schema.String>>>;
    readonly id: Schema.refine<Uuid<HistoryImport>, Schema.String>;
    readonly stationId: Schema.refine<Uuid<import("../../db/src/index.js").Station>, Schema.String>;
    readonly filename: Schema.NonEmptyString;
    readonly bodyKey: Schema.refine<import("../../types/src/index.js").ObjectKey, Schema.NonEmptyString>;
    readonly status: Schema.Literals<readonly ["review", "applying", "applied", "undoing", "undone"]>;
    readonly mapping: Schema.Struct<{
        readonly columns: Schema.Struct<{
            readonly startedAt: Schema.optionalKey<Schema.Int>;
            readonly endedAt: Schema.optionalKey<Schema.Int>;
            readonly duration: Schema.optionalKey<Schema.Int>;
            readonly title: Schema.optionalKey<Schema.Int>;
            readonly artist: Schema.optionalKey<Schema.Int>;
            readonly album: Schema.optionalKey<Schema.Int>;
            readonly label: Schema.optionalKey<Schema.Int>;
            readonly isrc: Schema.optionalKey<Schema.Int>;
            readonly iswc: Schema.optionalKey<Schema.Int>;
            readonly composer: Schema.optionalKey<Schema.Int>;
            readonly spotifyId: Schema.optionalKey<Schema.Int>;
            readonly show: Schema.optionalKey<Schema.Int>;
            readonly listeners: Schema.optionalKey<Schema.Int>;
        }>;
        readonly durationUnit: Schema.Literals<readonly ["seconds", "milliseconds", "clock"]>;
        readonly timeZone: Schema.NullOr<Schema.refine<import("../../db/src/index.js").TimeZone, Schema.String>>;
        readonly dateOrder: Schema.optionalKey<Schema.Literals<readonly ["monthFirst", "dayFirst"]>>;
    }>;
    readonly keepLines: Schema.$Array<Schema.Int>;
    readonly playsWritten: Schema.Int;
    readonly playsPlanned: Schema.optionalKey<Schema.NullishOr<Schema.Int>>;
    readonly failure: Schema.optionalKey<Schema.NullishOr<Schema.Literals<readonly ["unanswered", "stopped"]>>>;
    readonly appliedAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<Timestamp, Schema.String>>>;
    readonly undoneAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<Timestamp, Schema.String>>>;
}>>, Schema.toCodecJson<Schema.decodeTo<Schema.Codec<import("./errors.js").Conflict, {
    readonly _tag: "Conflict";
    readonly reason: "audienceImportChanged" | "audiencePlatformOverlaps" | "builtInRoleImmutable" | "historyImportNotApplied" | "historyImportNotInReview" | "historyImportRunning" | "historyImportUnanswered" | "importFileMalformed" | "importRunOpen" | "lastOwner" | "noAudioToSegment" | "oauthClientRegistrationRefused" | "playNotMatched" | "retentionItemPurged" | "roleInUse" | "roleNameTaken" | "royaltyImportRunning" | "royaltyPeriodAlreadyFiled" | "royaltySurveyRunning" | "royaltyTransitionRefused" | "secretAlreadyIssued" | "sourceKeyExists" | "tokenAlreadyRotated" | "tokenExpired" | "trackNotMatched" | "viewSlugTaken";
}, never, never>, Schema.$Record<Schema.String, Schema.Unknown>, never, never> | Schema.decodeTo<Schema.Codec<import("./errors.js").Forbidden, {
    readonly _tag: "Forbidden";
}, never, never>, Schema.$Record<Schema.String, Schema.Unknown>, never, never> | Schema.decodeTo<Schema.Codec<import("./errors.js").NotFound, {
    readonly _tag: "NotFound";
}, never, never>, Schema.$Record<Schema.String, Schema.Unknown>, never, never> | Schema.decodeTo<Schema.Codec<import("./errors.js").StationReadOnly, {
    readonly _tag: "StationReadOnly";
    readonly reason: string;
}, never, never>, Schema.$Record<Schema.String, Schema.Unknown>, never, never> | Schema.decodeTo<Schema.Codec<import("./errors.js").Unauthorized, {
    readonly _tag: "Unauthorized";
}, never, never>, Schema.$Record<Schema.String, Schema.Unknown>, never, never>>, never, never> | HttpApiEndpoint.HttpApiEndpoint<"gaps", "GET", "/history-imports/:historyImportId/gaps", Schema.toCodecStringTree<Schema.Struct<{
    historyImportId: Schema.refine<Uuid<HistoryImport>, Schema.String>;
}>>, Schema.toCodecStringTree<Schema.Struct<{
    limit: Schema.optional<Schema.decodeTo<Schema.Number, Schema.String, never, never>>;
    cursor: Schema.optional<Schema.refine<import("../../types/src/index.js").PageCursor, Schema.String>>;
    q: Schema.optional<Schema.String>;
    sort: Schema.optional<Schema.refine<readonly import("./list-resource.js").SortKey<"from">[], Schema.decodeTo<Schema.$Array<Schema.String>, Schema.Union<readonly [Schema.String, Schema.$Array<Schema.String>]>, never, never>>>;
    expand: Schema.optional<Schema.refine<readonly never[], Schema.decodeTo<Schema.$Array<Schema.String>, Schema.Union<readonly [Schema.String, Schema.$Array<Schema.String>]>, never, never>>>;
    fields: Schema.optional<Schema.refine<readonly ("from" | "to")[], Schema.decodeTo<Schema.$Array<Schema.String>, Schema.Union<readonly [Schema.String, Schema.$Array<Schema.String>]>, never, never>>>;
}>>, never, never, Schema.toCodecJson<Schema.Union<readonly [Schema.Struct<{
    readonly items: Schema.$Array<Schema.Struct<{
        readonly from: Schema.refine<Timestamp, Schema.String>;
    } & import("./list-resource.js").OptionalFields<{
        readonly to: Schema.refine<Timestamp, Schema.String>;
    }> & import("./list-resource.js").RelationFields<{}>>>;
    readonly nextCursor: Schema.NullOr<Schema.refine<import("../../types/src/index.js").PageCursor, Schema.String>>;
    readonly fields: Schema.$Array<Schema.Literals<readonly ("from" | "to")[]>>;
}>, Schema.Struct<{
    readonly items: Schema.$Array<Schema.Struct<{
        readonly from: Schema.refine<Timestamp, Schema.String>;
        readonly to: Schema.refine<Timestamp, Schema.String>;
    }>>;
    readonly nextCursor: Schema.NullOr<Schema.refine<import("../../types/src/index.js").PageCursor, Schema.String>>;
}>]>>, Schema.toCodecJson<Schema.decodeTo<Schema.Codec<import("./errors.js").BadRequest, {
    readonly _tag: "BadRequest";
    readonly reason: "boundUnreadable" | "creditHeldByTrack" | "cursorDisagreesWithQuery" | "cursorMalformed" | "historyFileEmpty" | "notFilterable" | "notSortable" | "periodIncomplete" | "periodInverted" | "periodTooLong" | "preferenceMalformed" | "royaltyEmailNotAllowed" | "royaltyTransportNotOffered" | "royaltyTransportNotTestable" | "spanTooLong" | "unknownView" | "viewKindImmutable";
}, never, never>, Schema.$Record<Schema.String, Schema.Unknown>, never, never> | Schema.decodeTo<Schema.Codec<import("./errors.js").Forbidden, {
    readonly _tag: "Forbidden";
}, never, never>, Schema.$Record<Schema.String, Schema.Unknown>, never, never> | Schema.decodeTo<Schema.Codec<import("./errors.js").NotFound, {
    readonly _tag: "NotFound";
}, never, never>, Schema.$Record<Schema.String, Schema.Unknown>, never, never> | Schema.decodeTo<Schema.Codec<import("./errors.js").Unauthorized, {
    readonly _tag: "Unauthorized";
}, never, never>, Schema.$Record<Schema.String, Schema.Unknown>, never, never>>, never, never> | HttpApiEndpoint.HttpApiEndpoint<"list", "GET", "/history-imports", never, Schema.toCodecStringTree<Schema.Struct<{
    limit: Schema.optional<Schema.decodeTo<Schema.Number, Schema.String, never, never>>;
    cursor: Schema.optional<Schema.refine<import("../../types/src/index.js").PageCursor, Schema.String>>;
    q: Schema.optional<Schema.String>;
    sort: Schema.optional<Schema.refine<readonly import("./list-resource.js").SortKey<"createdAt" | "updatedAt">[], Schema.decodeTo<Schema.$Array<Schema.String>, Schema.Union<readonly [Schema.String, Schema.$Array<Schema.String>]>, never, never>>>;
    expand: Schema.optional<Schema.refine<readonly never[], Schema.decodeTo<Schema.$Array<Schema.String>, Schema.Union<readonly [Schema.String, Schema.$Array<Schema.String>]>, never, never>>>;
    fields: Schema.optional<Schema.refine<readonly ("appliedAt" | "bodyKey" | "createdAt" | "deletedAt" | "failure" | "filename" | "id" | "keepLines" | "mapping" | "playsPlanned" | "playsWritten" | "stationId" | "status" | "undoneAt" | "updatedAt")[], Schema.decodeTo<Schema.$Array<Schema.String>, Schema.Union<readonly [Schema.String, Schema.$Array<Schema.String>]>, never, never>>>;
    since: Schema.optionalKey<Schema.compose<Schema.refine<Timestamp, Schema.String>, Schema.String>>;
}>>, never, never, Schema.toCodecJson<Schema.Union<readonly [Schema.Struct<{
    readonly items: Schema.$Array<Schema.Struct<{
        readonly id: Schema.refine<Uuid<HistoryImport>, Schema.String>;
    } & import("./list-resource.js").OptionalFields<{
        readonly createdAt: Schema.refine<Timestamp, Schema.String>;
        readonly updatedAt: Schema.refine<Timestamp, Schema.String>;
        readonly deletedAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<Timestamp, Schema.String>>>;
        readonly stationId: Schema.refine<Uuid<import("../../db/src/index.js").Station>, Schema.String>;
        readonly filename: Schema.NonEmptyString;
        readonly bodyKey: Schema.refine<import("../../types/src/index.js").ObjectKey, Schema.NonEmptyString>;
        readonly status: Schema.Literals<readonly ["review", "applying", "applied", "undoing", "undone"]>;
        readonly mapping: Schema.Struct<{
            readonly columns: Schema.Struct<{
                readonly startedAt: Schema.optionalKey<Schema.Int>;
                readonly endedAt: Schema.optionalKey<Schema.Int>;
                readonly duration: Schema.optionalKey<Schema.Int>;
                readonly title: Schema.optionalKey<Schema.Int>;
                readonly artist: Schema.optionalKey<Schema.Int>;
                readonly album: Schema.optionalKey<Schema.Int>;
                readonly label: Schema.optionalKey<Schema.Int>;
                readonly isrc: Schema.optionalKey<Schema.Int>;
                readonly iswc: Schema.optionalKey<Schema.Int>;
                readonly composer: Schema.optionalKey<Schema.Int>;
                readonly spotifyId: Schema.optionalKey<Schema.Int>;
                readonly show: Schema.optionalKey<Schema.Int>;
                readonly listeners: Schema.optionalKey<Schema.Int>;
            }>;
            readonly durationUnit: Schema.Literals<readonly ["seconds", "milliseconds", "clock"]>;
            readonly timeZone: Schema.NullOr<Schema.refine<import("../../db/src/index.js").TimeZone, Schema.String>>;
            readonly dateOrder: Schema.optionalKey<Schema.Literals<readonly ["monthFirst", "dayFirst"]>>;
        }>;
        readonly keepLines: Schema.$Array<Schema.Int>;
        readonly playsWritten: Schema.Int;
        readonly playsPlanned: Schema.optionalKey<Schema.NullishOr<Schema.Int>>;
        readonly failure: Schema.optionalKey<Schema.NullishOr<Schema.Literals<readonly ["unanswered", "stopped"]>>>;
        readonly appliedAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<Timestamp, Schema.String>>>;
        readonly undoneAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<Timestamp, Schema.String>>>;
    }> & import("./list-resource.js").RelationFields<{}>>>;
    readonly nextCursor: Schema.NullOr<Schema.refine<import("../../types/src/index.js").PageCursor, Schema.String>>;
    readonly fields: Schema.$Array<Schema.Literals<readonly ("appliedAt" | "bodyKey" | "createdAt" | "deletedAt" | "failure" | "filename" | "id" | "keepLines" | "mapping" | "playsPlanned" | "playsWritten" | "stationId" | "status" | "undoneAt" | "updatedAt")[]>>;
}>, Schema.Struct<{
    readonly items: Schema.$Array<Schema.Struct<{
        readonly createdAt: Schema.refine<Timestamp, Schema.String>;
        readonly updatedAt: Schema.refine<Timestamp, Schema.String>;
        readonly deletedAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<Timestamp, Schema.String>>>;
        readonly id: Schema.refine<Uuid<HistoryImport>, Schema.String>;
        readonly stationId: Schema.refine<Uuid<import("../../db/src/index.js").Station>, Schema.String>;
        readonly filename: Schema.NonEmptyString;
        readonly bodyKey: Schema.refine<import("../../types/src/index.js").ObjectKey, Schema.NonEmptyString>;
        readonly status: Schema.Literals<readonly ["review", "applying", "applied", "undoing", "undone"]>;
        readonly mapping: Schema.Struct<{
            readonly columns: Schema.Struct<{
                readonly startedAt: Schema.optionalKey<Schema.Int>;
                readonly endedAt: Schema.optionalKey<Schema.Int>;
                readonly duration: Schema.optionalKey<Schema.Int>;
                readonly title: Schema.optionalKey<Schema.Int>;
                readonly artist: Schema.optionalKey<Schema.Int>;
                readonly album: Schema.optionalKey<Schema.Int>;
                readonly label: Schema.optionalKey<Schema.Int>;
                readonly isrc: Schema.optionalKey<Schema.Int>;
                readonly iswc: Schema.optionalKey<Schema.Int>;
                readonly composer: Schema.optionalKey<Schema.Int>;
                readonly spotifyId: Schema.optionalKey<Schema.Int>;
                readonly show: Schema.optionalKey<Schema.Int>;
                readonly listeners: Schema.optionalKey<Schema.Int>;
            }>;
            readonly durationUnit: Schema.Literals<readonly ["seconds", "milliseconds", "clock"]>;
            readonly timeZone: Schema.NullOr<Schema.refine<import("../../db/src/index.js").TimeZone, Schema.String>>;
            readonly dateOrder: Schema.optionalKey<Schema.Literals<readonly ["monthFirst", "dayFirst"]>>;
        }>;
        readonly keepLines: Schema.$Array<Schema.Int>;
        readonly playsWritten: Schema.Int;
        readonly playsPlanned: Schema.optionalKey<Schema.NullishOr<Schema.Int>>;
        readonly failure: Schema.optionalKey<Schema.NullishOr<Schema.Literals<readonly ["unanswered", "stopped"]>>>;
        readonly appliedAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<Timestamp, Schema.String>>>;
        readonly undoneAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<Timestamp, Schema.String>>>;
    }>>;
    readonly nextCursor: Schema.NullOr<Schema.refine<import("../../types/src/index.js").PageCursor, Schema.String>>;
}>]>>, Schema.toCodecJson<Schema.decodeTo<Schema.Codec<import("./errors.js").BadRequest, {
    readonly _tag: "BadRequest";
    readonly reason: "boundUnreadable" | "creditHeldByTrack" | "cursorDisagreesWithQuery" | "cursorMalformed" | "historyFileEmpty" | "notFilterable" | "notSortable" | "periodIncomplete" | "periodInverted" | "periodTooLong" | "preferenceMalformed" | "royaltyEmailNotAllowed" | "royaltyTransportNotOffered" | "royaltyTransportNotTestable" | "spanTooLong" | "unknownView" | "viewKindImmutable";
}, never, never>, Schema.$Record<Schema.String, Schema.Unknown>, never, never> | Schema.decodeTo<Schema.Codec<import("./errors.js").Forbidden, {
    readonly _tag: "Forbidden";
}, never, never>, Schema.$Record<Schema.String, Schema.Unknown>, never, never> | Schema.decodeTo<Schema.Codec<import("./errors.js").NotFound, {
    readonly _tag: "NotFound";
}, never, never>, Schema.$Record<Schema.String, Schema.Unknown>, never, never> | Schema.decodeTo<Schema.Codec<import("./errors.js").Unauthorized, {
    readonly _tag: "Unauthorized";
}, never, never>, Schema.$Record<Schema.String, Schema.Unknown>, never, never>>, never, never> | HttpApiEndpoint.HttpApiEndpoint<"open", "GET", "/history-imports/:historyImportId/open", Schema.toCodecStringTree<Schema.Struct<{
    historyImportId: Schema.refine<Uuid<HistoryImport>, Schema.String>;
}>>, Schema.toCodecStringTree<Schema.Struct<{
    limit: Schema.optional<Schema.decodeTo<Schema.Number, Schema.String, never, never>>;
    cursor: Schema.optional<Schema.refine<import("../../types/src/index.js").PageCursor, Schema.String>>;
    q: Schema.optional<Schema.String>;
    sort: Schema.optional<Schema.refine<readonly import("./list-resource.js").SortKey<"line" | "startedAt">[], Schema.decodeTo<Schema.$Array<Schema.String>, Schema.Union<readonly [Schema.String, Schema.$Array<Schema.String>]>, never, never>>>;
    expand: Schema.optional<Schema.refine<readonly never[], Schema.decodeTo<Schema.$Array<Schema.String>, Schema.Union<readonly [Schema.String, Schema.$Array<Schema.String>]>, never, never>>>;
    fields: Schema.optional<Schema.refine<readonly ("line" | "startedAt" | "title")[], Schema.decodeTo<Schema.$Array<Schema.String>, Schema.Union<readonly [Schema.String, Schema.$Array<Schema.String>]>, never, never>>>;
}>>, never, never, Schema.toCodecJson<Schema.Union<readonly [Schema.Struct<{
    readonly items: Schema.$Array<Schema.Struct<{
        readonly line: Schema.Int;
    } & import("./list-resource.js").OptionalFields<{
        readonly title: Schema.String;
        readonly startedAt: Schema.refine<Timestamp, Schema.String>;
    }> & import("./list-resource.js").RelationFields<{}>>>;
    readonly nextCursor: Schema.NullOr<Schema.refine<import("../../types/src/index.js").PageCursor, Schema.String>>;
    readonly fields: Schema.$Array<Schema.Literals<readonly ("line" | "startedAt" | "title")[]>>;
}>, Schema.Struct<{
    readonly items: Schema.$Array<Schema.Struct<{
        readonly line: Schema.Int;
        readonly title: Schema.String;
        readonly startedAt: Schema.refine<Timestamp, Schema.String>;
    }>>;
    readonly nextCursor: Schema.NullOr<Schema.refine<import("../../types/src/index.js").PageCursor, Schema.String>>;
}>]>>, Schema.toCodecJson<Schema.decodeTo<Schema.Codec<import("./errors.js").BadRequest, {
    readonly _tag: "BadRequest";
    readonly reason: "boundUnreadable" | "creditHeldByTrack" | "cursorDisagreesWithQuery" | "cursorMalformed" | "historyFileEmpty" | "notFilterable" | "notSortable" | "periodIncomplete" | "periodInverted" | "periodTooLong" | "preferenceMalformed" | "royaltyEmailNotAllowed" | "royaltyTransportNotOffered" | "royaltyTransportNotTestable" | "spanTooLong" | "unknownView" | "viewKindImmutable";
}, never, never>, Schema.$Record<Schema.String, Schema.Unknown>, never, never> | Schema.decodeTo<Schema.Codec<import("./errors.js").Forbidden, {
    readonly _tag: "Forbidden";
}, never, never>, Schema.$Record<Schema.String, Schema.Unknown>, never, never> | Schema.decodeTo<Schema.Codec<import("./errors.js").NotFound, {
    readonly _tag: "NotFound";
}, never, never>, Schema.$Record<Schema.String, Schema.Unknown>, never, never> | Schema.decodeTo<Schema.Codec<import("./errors.js").Unauthorized, {
    readonly _tag: "Unauthorized";
}, never, never>, Schema.$Record<Schema.String, Schema.Unknown>, never, never>>, never, never> | HttpApiEndpoint.HttpApiEndpoint<"refused", "GET", "/history-imports/:historyImportId/refused", Schema.toCodecStringTree<Schema.Struct<{
    historyImportId: Schema.refine<Uuid<HistoryImport>, Schema.String>;
}>>, Schema.toCodecStringTree<Schema.Struct<{
    limit: Schema.optional<Schema.decodeTo<Schema.Number, Schema.String, never, never>>;
    cursor: Schema.optional<Schema.refine<import("../../types/src/index.js").PageCursor, Schema.String>>;
    q: Schema.optional<Schema.String>;
    sort: Schema.optional<Schema.refine<readonly import("./list-resource.js").SortKey<"line" | "startedAt">[], Schema.decodeTo<Schema.$Array<Schema.String>, Schema.Union<readonly [Schema.String, Schema.$Array<Schema.String>]>, never, never>>>;
    expand: Schema.optional<Schema.refine<readonly never[], Schema.decodeTo<Schema.$Array<Schema.String>, Schema.Union<readonly [Schema.String, Schema.$Array<Schema.String>]>, never, never>>>;
    fields: Schema.optional<Schema.refine<readonly ("blockedBy" | "line" | "startedAt" | "title")[], Schema.decodeTo<Schema.$Array<Schema.String>, Schema.Union<readonly [Schema.String, Schema.$Array<Schema.String>]>, never, never>>>;
}>>, never, never, Schema.toCodecJson<Schema.Union<readonly [Schema.Struct<{
    readonly items: Schema.$Array<Schema.Struct<{
        readonly line: Schema.Int;
    } & import("./list-resource.js").OptionalFields<{
        readonly title: Schema.String;
        readonly startedAt: Schema.refine<Timestamp, Schema.String>;
        readonly blockedBy: Schema.Struct<{
            readonly from: Schema.refine<Timestamp, Schema.String>;
            readonly to: Schema.refine<Timestamp, Schema.String>;
        }>;
    }> & import("./list-resource.js").RelationFields<{}>>>;
    readonly nextCursor: Schema.NullOr<Schema.refine<import("../../types/src/index.js").PageCursor, Schema.String>>;
    readonly fields: Schema.$Array<Schema.Literals<readonly ("blockedBy" | "line" | "startedAt" | "title")[]>>;
}>, Schema.Struct<{
    readonly items: Schema.$Array<Schema.Struct<{
        readonly line: Schema.Int;
        readonly title: Schema.String;
        readonly startedAt: Schema.refine<Timestamp, Schema.String>;
        readonly blockedBy: Schema.Struct<{
            readonly from: Schema.refine<Timestamp, Schema.String>;
            readonly to: Schema.refine<Timestamp, Schema.String>;
        }>;
    }>>;
    readonly nextCursor: Schema.NullOr<Schema.refine<import("../../types/src/index.js").PageCursor, Schema.String>>;
}>]>>, Schema.toCodecJson<Schema.decodeTo<Schema.Codec<import("./errors.js").BadRequest, {
    readonly _tag: "BadRequest";
    readonly reason: "boundUnreadable" | "creditHeldByTrack" | "cursorDisagreesWithQuery" | "cursorMalformed" | "historyFileEmpty" | "notFilterable" | "notSortable" | "periodIncomplete" | "periodInverted" | "periodTooLong" | "preferenceMalformed" | "royaltyEmailNotAllowed" | "royaltyTransportNotOffered" | "royaltyTransportNotTestable" | "spanTooLong" | "unknownView" | "viewKindImmutable";
}, never, never>, Schema.$Record<Schema.String, Schema.Unknown>, never, never> | Schema.decodeTo<Schema.Codec<import("./errors.js").Forbidden, {
    readonly _tag: "Forbidden";
}, never, never>, Schema.$Record<Schema.String, Schema.Unknown>, never, never> | Schema.decodeTo<Schema.Codec<import("./errors.js").NotFound, {
    readonly _tag: "NotFound";
}, never, never>, Schema.$Record<Schema.String, Schema.Unknown>, never, never> | Schema.decodeTo<Schema.Codec<import("./errors.js").Unauthorized, {
    readonly _tag: "Unauthorized";
}, never, never>, Schema.$Record<Schema.String, Schema.Unknown>, never, never>>, never, never> | HttpApiEndpoint.HttpApiEndpoint<"removals", "GET", "/history-imports/:historyImportId/removals", Schema.toCodecStringTree<Schema.Struct<{
    historyImportId: Schema.refine<Uuid<HistoryImport>, Schema.String>;
}>>, Schema.toCodecStringTree<Schema.Struct<{
    limit: Schema.optional<Schema.decodeTo<Schema.Number, Schema.String, never, never>>;
    cursor: Schema.optional<Schema.refine<import("../../types/src/index.js").PageCursor, Schema.String>>;
    q: Schema.optional<Schema.String>;
    sort: Schema.optional<Schema.refine<readonly import("./list-resource.js").SortKey<"line" | "startedAt">[], Schema.decodeTo<Schema.$Array<Schema.String>, Schema.Union<readonly [Schema.String, Schema.$Array<Schema.String>]>, never, never>>>;
    expand: Schema.optional<Schema.refine<readonly never[], Schema.decodeTo<Schema.$Array<Schema.String>, Schema.Union<readonly [Schema.String, Schema.$Array<Schema.String>]>, never, never>>>;
    fields: Schema.optional<Schema.refine<readonly ("artist" | "keptArtist" | "keptLine" | "keptTitle" | "kind" | "line" | "secondsBeforeNext" | "startedAt" | "title")[], Schema.decodeTo<Schema.$Array<Schema.String>, Schema.Union<readonly [Schema.String, Schema.$Array<Schema.String>]>, never, never>>>;
}>>, never, never, Schema.toCodecJson<Schema.Union<readonly [Schema.Struct<{
    readonly items: Schema.$Array<Schema.Struct<{
        readonly line: Schema.Int;
    } & import("./list-resource.js").OptionalFields<{
        readonly kind: Schema.Literals<readonly ["repeat", "revised"]>;
        readonly title: Schema.String;
        readonly artist: Schema.optionalKey<Schema.NullishOr<Schema.String>>;
        readonly startedAt: Schema.refine<Timestamp, Schema.String>;
        readonly secondsBeforeNext: Schema.Int;
        readonly keptLine: Schema.Int;
        readonly keptTitle: Schema.String;
        readonly keptArtist: Schema.optionalKey<Schema.NullishOr<Schema.String>>;
    }> & import("./list-resource.js").RelationFields<{}>>>;
    readonly nextCursor: Schema.NullOr<Schema.refine<import("../../types/src/index.js").PageCursor, Schema.String>>;
    readonly fields: Schema.$Array<Schema.Literals<readonly ("artist" | "keptArtist" | "keptLine" | "keptTitle" | "kind" | "line" | "secondsBeforeNext" | "startedAt" | "title")[]>>;
}>, Schema.Struct<{
    readonly items: Schema.$Array<Schema.Struct<{
        readonly kind: Schema.Literals<readonly ["repeat", "revised"]>;
        readonly line: Schema.Int;
        readonly title: Schema.String;
        readonly artist: Schema.optionalKey<Schema.NullishOr<Schema.String>>;
        readonly startedAt: Schema.refine<Timestamp, Schema.String>;
        readonly secondsBeforeNext: Schema.Int;
        readonly keptLine: Schema.Int;
        readonly keptTitle: Schema.String;
        readonly keptArtist: Schema.optionalKey<Schema.NullishOr<Schema.String>>;
    }>>;
    readonly nextCursor: Schema.NullOr<Schema.refine<import("../../types/src/index.js").PageCursor, Schema.String>>;
}>]>>, Schema.toCodecJson<Schema.decodeTo<Schema.Codec<import("./errors.js").BadRequest, {
    readonly _tag: "BadRequest";
    readonly reason: "boundUnreadable" | "creditHeldByTrack" | "cursorDisagreesWithQuery" | "cursorMalformed" | "historyFileEmpty" | "notFilterable" | "notSortable" | "periodIncomplete" | "periodInverted" | "periodTooLong" | "preferenceMalformed" | "royaltyEmailNotAllowed" | "royaltyTransportNotOffered" | "royaltyTransportNotTestable" | "spanTooLong" | "unknownView" | "viewKindImmutable";
}, never, never>, Schema.$Record<Schema.String, Schema.Unknown>, never, never> | Schema.decodeTo<Schema.Codec<import("./errors.js").Forbidden, {
    readonly _tag: "Forbidden";
}, never, never>, Schema.$Record<Schema.String, Schema.Unknown>, never, never> | Schema.decodeTo<Schema.Codec<import("./errors.js").NotFound, {
    readonly _tag: "NotFound";
}, never, never>, Schema.$Record<Schema.String, Schema.Unknown>, never, never> | Schema.decodeTo<Schema.Codec<import("./errors.js").Unauthorized, {
    readonly _tag: "Unauthorized";
}, never, never>, Schema.$Record<Schema.String, Schema.Unknown>, never, never>>, never, never> | HttpApiEndpoint.HttpApiEndpoint<"review", "GET", "/history-imports/:historyImportId", Schema.toCodecStringTree<Schema.Struct<{
    historyImportId: Schema.refine<Uuid<HistoryImport>, Schema.String>;
}>>, never, never, never, Schema.toCodecJson<Schema.Struct<{
    readonly header: Schema.$Array<Schema.String>;
    readonly rows: Schema.Int;
    readonly proposals: Schema.$Array<Schema.Struct<{
        readonly role: Schema.Literals<readonly ["startedAt", "endedAt", "duration", "title", "artist", "album", "label", "isrc", "iswc", "composer", "spotifyId", "show", "listeners"]>;
        readonly column: Schema.NullOr<Schema.Int>;
        readonly chosen: Schema.NullOr<Schema.Struct<{
            readonly column: Schema.Int;
            readonly header: Schema.String;
            readonly headerScore: Schema.Number;
            readonly shapeShare: Schema.Number;
            readonly score: Schema.Number;
        }>>;
        readonly alternatives: Schema.$Array<Schema.Struct<{
            readonly column: Schema.Int;
            readonly header: Schema.String;
            readonly headerScore: Schema.Number;
            readonly shapeShare: Schema.Number;
            readonly score: Schema.Number;
        }>>;
    }>>;
    readonly questions: Schema.$Array<Schema.Union<readonly [Schema.Struct<{
        readonly kind: Schema.Literal<"column">;
        readonly role: Schema.Literals<readonly ["startedAt", "title"]>;
    }>, Schema.Struct<{
        readonly kind: Schema.Literal<"dateOrder">;
        readonly column: Schema.Int;
        readonly sample: Schema.String;
        readonly suggested: Schema.Literals<readonly ["monthFirst", "dayFirst"]>;
    }>, Schema.Struct<{
        readonly kind: Schema.Literal<"timeZone">;
        readonly column: Schema.Int;
        readonly sample: Schema.String;
    }>]>>;
    readonly ready: Schema.Boolean;
    readonly unreadable: Schema.Int;
    readonly removals: Schema.Int;
    readonly open: Schema.Int;
    readonly gaps: Schema.Int;
    readonly coverage: Schema.NullOr<Schema.Struct<{
        readonly from: Schema.refine<Timestamp, Schema.String>;
        readonly to: Schema.refine<Timestamp, Schema.String>;
    }>>;
    readonly refused: Schema.Int;
    readonly plays: Schema.Int;
    readonly playsWithoutIsrc: Schema.Int;
    readonly historyImport: Schema.Struct<{
        readonly createdAt: Schema.refine<Timestamp, Schema.String>;
        readonly updatedAt: Schema.refine<Timestamp, Schema.String>;
        readonly deletedAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<Timestamp, Schema.String>>>;
        readonly id: Schema.refine<Uuid<HistoryImport>, Schema.String>;
        readonly stationId: Schema.refine<Uuid<import("../../db/src/index.js").Station>, Schema.String>;
        readonly filename: Schema.NonEmptyString;
        readonly bodyKey: Schema.refine<import("../../types/src/index.js").ObjectKey, Schema.NonEmptyString>;
        readonly status: Schema.Literals<readonly ["review", "applying", "applied", "undoing", "undone"]>;
        readonly mapping: Schema.Struct<{
            readonly columns: Schema.Struct<{
                readonly startedAt: Schema.optionalKey<Schema.Int>;
                readonly endedAt: Schema.optionalKey<Schema.Int>;
                readonly duration: Schema.optionalKey<Schema.Int>;
                readonly title: Schema.optionalKey<Schema.Int>;
                readonly artist: Schema.optionalKey<Schema.Int>;
                readonly album: Schema.optionalKey<Schema.Int>;
                readonly label: Schema.optionalKey<Schema.Int>;
                readonly isrc: Schema.optionalKey<Schema.Int>;
                readonly iswc: Schema.optionalKey<Schema.Int>;
                readonly composer: Schema.optionalKey<Schema.Int>;
                readonly spotifyId: Schema.optionalKey<Schema.Int>;
                readonly show: Schema.optionalKey<Schema.Int>;
                readonly listeners: Schema.optionalKey<Schema.Int>;
            }>;
            readonly durationUnit: Schema.Literals<readonly ["seconds", "milliseconds", "clock"]>;
            readonly timeZone: Schema.NullOr<Schema.refine<import("../../db/src/index.js").TimeZone, Schema.String>>;
            readonly dateOrder: Schema.optionalKey<Schema.Literals<readonly ["monthFirst", "dayFirst"]>>;
        }>;
        readonly keepLines: Schema.$Array<Schema.Int>;
        readonly playsWritten: Schema.Int;
        readonly playsPlanned: Schema.optionalKey<Schema.NullishOr<Schema.Int>>;
        readonly failure: Schema.optionalKey<Schema.NullishOr<Schema.Literals<readonly ["unanswered", "stopped"]>>>;
        readonly appliedAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<Timestamp, Schema.String>>>;
        readonly undoneAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<Timestamp, Schema.String>>>;
    }>;
}>>, Schema.toCodecJson<Schema.decodeTo<Schema.Codec<import("./errors.js").Forbidden, {
    readonly _tag: "Forbidden";
}, never, never>, Schema.$Record<Schema.String, Schema.Unknown>, never, never> | Schema.decodeTo<Schema.Codec<import("./errors.js").NotFound, {
    readonly _tag: "NotFound";
}, never, never>, Schema.$Record<Schema.String, Schema.Unknown>, never, never> | Schema.decodeTo<Schema.Codec<import("./errors.js").Unauthorized, {
    readonly _tag: "Unauthorized";
}, never, never>, Schema.$Record<Schema.String, Schema.Unknown>, never, never>>, never, never> | HttpApiEndpoint.HttpApiEndpoint<"undo", "POST", "/history-imports/:historyImportId/undo", Schema.toCodecStringTree<Schema.Struct<{
    historyImportId: Schema.refine<Uuid<HistoryImport>, Schema.String>;
}>>, never, never, never, Schema.toCodecJson<Schema.Struct<{
    readonly createdAt: Schema.refine<Timestamp, Schema.String>;
    readonly updatedAt: Schema.refine<Timestamp, Schema.String>;
    readonly deletedAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<Timestamp, Schema.String>>>;
    readonly id: Schema.refine<Uuid<HistoryImport>, Schema.String>;
    readonly stationId: Schema.refine<Uuid<import("../../db/src/index.js").Station>, Schema.String>;
    readonly filename: Schema.NonEmptyString;
    readonly bodyKey: Schema.refine<import("../../types/src/index.js").ObjectKey, Schema.NonEmptyString>;
    readonly status: Schema.Literals<readonly ["review", "applying", "applied", "undoing", "undone"]>;
    readonly mapping: Schema.Struct<{
        readonly columns: Schema.Struct<{
            readonly startedAt: Schema.optionalKey<Schema.Int>;
            readonly endedAt: Schema.optionalKey<Schema.Int>;
            readonly duration: Schema.optionalKey<Schema.Int>;
            readonly title: Schema.optionalKey<Schema.Int>;
            readonly artist: Schema.optionalKey<Schema.Int>;
            readonly album: Schema.optionalKey<Schema.Int>;
            readonly label: Schema.optionalKey<Schema.Int>;
            readonly isrc: Schema.optionalKey<Schema.Int>;
            readonly iswc: Schema.optionalKey<Schema.Int>;
            readonly composer: Schema.optionalKey<Schema.Int>;
            readonly spotifyId: Schema.optionalKey<Schema.Int>;
            readonly show: Schema.optionalKey<Schema.Int>;
            readonly listeners: Schema.optionalKey<Schema.Int>;
        }>;
        readonly durationUnit: Schema.Literals<readonly ["seconds", "milliseconds", "clock"]>;
        readonly timeZone: Schema.NullOr<Schema.refine<import("../../db/src/index.js").TimeZone, Schema.String>>;
        readonly dateOrder: Schema.optionalKey<Schema.Literals<readonly ["monthFirst", "dayFirst"]>>;
    }>;
    readonly keepLines: Schema.$Array<Schema.Int>;
    readonly playsWritten: Schema.Int;
    readonly playsPlanned: Schema.optionalKey<Schema.NullishOr<Schema.Int>>;
    readonly failure: Schema.optionalKey<Schema.NullishOr<Schema.Literals<readonly ["unanswered", "stopped"]>>>;
    readonly appliedAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<Timestamp, Schema.String>>>;
    readonly undoneAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<Timestamp, Schema.String>>>;
}>>, Schema.toCodecJson<Schema.decodeTo<Schema.Codec<import("./errors.js").Conflict, {
    readonly _tag: "Conflict";
    readonly reason: "audienceImportChanged" | "audiencePlatformOverlaps" | "builtInRoleImmutable" | "historyImportNotApplied" | "historyImportNotInReview" | "historyImportRunning" | "historyImportUnanswered" | "importFileMalformed" | "importRunOpen" | "lastOwner" | "noAudioToSegment" | "oauthClientRegistrationRefused" | "playNotMatched" | "retentionItemPurged" | "roleInUse" | "roleNameTaken" | "royaltyImportRunning" | "royaltyPeriodAlreadyFiled" | "royaltySurveyRunning" | "royaltyTransitionRefused" | "secretAlreadyIssued" | "sourceKeyExists" | "tokenAlreadyRotated" | "tokenExpired" | "trackNotMatched" | "viewSlugTaken";
}, never, never>, Schema.$Record<Schema.String, Schema.Unknown>, never, never> | Schema.decodeTo<Schema.Codec<import("./errors.js").Forbidden, {
    readonly _tag: "Forbidden";
}, never, never>, Schema.$Record<Schema.String, Schema.Unknown>, never, never> | Schema.decodeTo<Schema.Codec<import("./errors.js").NotFound, {
    readonly _tag: "NotFound";
}, never, never>, Schema.$Record<Schema.String, Schema.Unknown>, never, never> | Schema.decodeTo<Schema.Codec<import("./errors.js").StationReadOnly, {
    readonly _tag: "StationReadOnly";
    readonly reason: string;
}, never, never>, Schema.$Record<Schema.String, Schema.Unknown>, never, never> | Schema.decodeTo<Schema.Codec<import("./errors.js").Unauthorized, {
    readonly _tag: "Unauthorized";
}, never, never>, Schema.$Record<Schema.String, Schema.Unknown>, never, never>>, never, never> | HttpApiEndpoint.HttpApiEndpoint<"unreadable", "GET", "/history-imports/:historyImportId/unreadable", Schema.toCodecStringTree<Schema.Struct<{
    historyImportId: Schema.refine<Uuid<HistoryImport>, Schema.String>;
}>>, Schema.toCodecStringTree<Schema.Struct<{
    limit: Schema.optional<Schema.decodeTo<Schema.Number, Schema.String, never, never>>;
    cursor: Schema.optional<Schema.refine<import("../../types/src/index.js").PageCursor, Schema.String>>;
    q: Schema.optional<Schema.String>;
    sort: Schema.optional<Schema.refine<readonly import("./list-resource.js").SortKey<"line">[], Schema.decodeTo<Schema.$Array<Schema.String>, Schema.Union<readonly [Schema.String, Schema.$Array<Schema.String>]>, never, never>>>;
    expand: Schema.optional<Schema.refine<readonly never[], Schema.decodeTo<Schema.$Array<Schema.String>, Schema.Union<readonly [Schema.String, Schema.$Array<Schema.String>]>, never, never>>>;
    fields: Schema.optional<Schema.refine<readonly ("line" | "problem" | "value")[], Schema.decodeTo<Schema.$Array<Schema.String>, Schema.Union<readonly [Schema.String, Schema.$Array<Schema.String>]>, never, never>>>;
}>>, never, never, Schema.toCodecJson<Schema.Union<readonly [Schema.Struct<{
    readonly items: Schema.$Array<Schema.Struct<{
        readonly line: Schema.Int;
    } & import("./list-resource.js").OptionalFields<{
        readonly problem: Schema.Literals<readonly ["noStart", "unreadableStart", "noTitle", "needsTimeZone"]>;
        readonly value: Schema.String;
    }> & import("./list-resource.js").RelationFields<{}>>>;
    readonly nextCursor: Schema.NullOr<Schema.refine<import("../../types/src/index.js").PageCursor, Schema.String>>;
    readonly fields: Schema.$Array<Schema.Literals<readonly ("line" | "problem" | "value")[]>>;
}>, Schema.Struct<{
    readonly items: Schema.$Array<Schema.Struct<{
        readonly line: Schema.Int;
        readonly problem: Schema.Literals<readonly ["noStart", "unreadableStart", "noTitle", "needsTimeZone"]>;
        readonly value: Schema.String;
    }>>;
    readonly nextCursor: Schema.NullOr<Schema.refine<import("../../types/src/index.js").PageCursor, Schema.String>>;
}>]>>, Schema.toCodecJson<Schema.decodeTo<Schema.Codec<import("./errors.js").BadRequest, {
    readonly _tag: "BadRequest";
    readonly reason: "boundUnreadable" | "creditHeldByTrack" | "cursorDisagreesWithQuery" | "cursorMalformed" | "historyFileEmpty" | "notFilterable" | "notSortable" | "periodIncomplete" | "periodInverted" | "periodTooLong" | "preferenceMalformed" | "royaltyEmailNotAllowed" | "royaltyTransportNotOffered" | "royaltyTransportNotTestable" | "spanTooLong" | "unknownView" | "viewKindImmutable";
}, never, never>, Schema.$Record<Schema.String, Schema.Unknown>, never, never> | Schema.decodeTo<Schema.Codec<import("./errors.js").Forbidden, {
    readonly _tag: "Forbidden";
}, never, never>, Schema.$Record<Schema.String, Schema.Unknown>, never, never> | Schema.decodeTo<Schema.Codec<import("./errors.js").NotFound, {
    readonly _tag: "NotFound";
}, never, never>, Schema.$Record<Schema.String, Schema.Unknown>, never, never> | Schema.decodeTo<Schema.Codec<import("./errors.js").Unauthorized, {
    readonly _tag: "Unauthorized";
}, never, never>, Schema.$Record<Schema.String, Schema.Unknown>, never, never>>, never, never> | HttpApiEndpoint.HttpApiEndpoint<"update", "PUT", "/history-imports/:historyImportId", Schema.toCodecStringTree<Schema.Struct<{
    historyImportId: Schema.refine<Uuid<HistoryImport>, Schema.String>;
}>>, never, Schema.toCodecJson<Schema.Struct<{
    readonly mapping: Schema.Struct<{
        readonly columns: Schema.Struct<{
            readonly startedAt: Schema.optionalKey<Schema.Int>;
            readonly endedAt: Schema.optionalKey<Schema.Int>;
            readonly duration: Schema.optionalKey<Schema.Int>;
            readonly title: Schema.optionalKey<Schema.Int>;
            readonly artist: Schema.optionalKey<Schema.Int>;
            readonly album: Schema.optionalKey<Schema.Int>;
            readonly label: Schema.optionalKey<Schema.Int>;
            readonly isrc: Schema.optionalKey<Schema.Int>;
            readonly iswc: Schema.optionalKey<Schema.Int>;
            readonly composer: Schema.optionalKey<Schema.Int>;
            readonly spotifyId: Schema.optionalKey<Schema.Int>;
            readonly show: Schema.optionalKey<Schema.Int>;
            readonly listeners: Schema.optionalKey<Schema.Int>;
        }>;
        readonly durationUnit: Schema.Literals<readonly ["seconds", "milliseconds", "clock"]>;
        readonly timeZone: Schema.NullOr<Schema.refine<import("../../db/src/index.js").TimeZone, Schema.String>>;
        readonly dateOrder: Schema.optionalKey<Schema.Literals<readonly ["monthFirst", "dayFirst"]>>;
    }>;
    readonly keepLines: Schema.$Array<Schema.Int>;
}>>, never, Schema.toCodecJson<Schema.Struct<{
    readonly header: Schema.$Array<Schema.String>;
    readonly rows: Schema.Int;
    readonly proposals: Schema.$Array<Schema.Struct<{
        readonly role: Schema.Literals<readonly ["startedAt", "endedAt", "duration", "title", "artist", "album", "label", "isrc", "iswc", "composer", "spotifyId", "show", "listeners"]>;
        readonly column: Schema.NullOr<Schema.Int>;
        readonly chosen: Schema.NullOr<Schema.Struct<{
            readonly column: Schema.Int;
            readonly header: Schema.String;
            readonly headerScore: Schema.Number;
            readonly shapeShare: Schema.Number;
            readonly score: Schema.Number;
        }>>;
        readonly alternatives: Schema.$Array<Schema.Struct<{
            readonly column: Schema.Int;
            readonly header: Schema.String;
            readonly headerScore: Schema.Number;
            readonly shapeShare: Schema.Number;
            readonly score: Schema.Number;
        }>>;
    }>>;
    readonly questions: Schema.$Array<Schema.Union<readonly [Schema.Struct<{
        readonly kind: Schema.Literal<"column">;
        readonly role: Schema.Literals<readonly ["startedAt", "title"]>;
    }>, Schema.Struct<{
        readonly kind: Schema.Literal<"dateOrder">;
        readonly column: Schema.Int;
        readonly sample: Schema.String;
        readonly suggested: Schema.Literals<readonly ["monthFirst", "dayFirst"]>;
    }>, Schema.Struct<{
        readonly kind: Schema.Literal<"timeZone">;
        readonly column: Schema.Int;
        readonly sample: Schema.String;
    }>]>>;
    readonly ready: Schema.Boolean;
    readonly unreadable: Schema.Int;
    readonly removals: Schema.Int;
    readonly open: Schema.Int;
    readonly gaps: Schema.Int;
    readonly coverage: Schema.NullOr<Schema.Struct<{
        readonly from: Schema.refine<Timestamp, Schema.String>;
        readonly to: Schema.refine<Timestamp, Schema.String>;
    }>>;
    readonly refused: Schema.Int;
    readonly plays: Schema.Int;
    readonly playsWithoutIsrc: Schema.Int;
    readonly historyImport: Schema.Struct<{
        readonly createdAt: Schema.refine<Timestamp, Schema.String>;
        readonly updatedAt: Schema.refine<Timestamp, Schema.String>;
        readonly deletedAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<Timestamp, Schema.String>>>;
        readonly id: Schema.refine<Uuid<HistoryImport>, Schema.String>;
        readonly stationId: Schema.refine<Uuid<import("../../db/src/index.js").Station>, Schema.String>;
        readonly filename: Schema.NonEmptyString;
        readonly bodyKey: Schema.refine<import("../../types/src/index.js").ObjectKey, Schema.NonEmptyString>;
        readonly status: Schema.Literals<readonly ["review", "applying", "applied", "undoing", "undone"]>;
        readonly mapping: Schema.Struct<{
            readonly columns: Schema.Struct<{
                readonly startedAt: Schema.optionalKey<Schema.Int>;
                readonly endedAt: Schema.optionalKey<Schema.Int>;
                readonly duration: Schema.optionalKey<Schema.Int>;
                readonly title: Schema.optionalKey<Schema.Int>;
                readonly artist: Schema.optionalKey<Schema.Int>;
                readonly album: Schema.optionalKey<Schema.Int>;
                readonly label: Schema.optionalKey<Schema.Int>;
                readonly isrc: Schema.optionalKey<Schema.Int>;
                readonly iswc: Schema.optionalKey<Schema.Int>;
                readonly composer: Schema.optionalKey<Schema.Int>;
                readonly spotifyId: Schema.optionalKey<Schema.Int>;
                readonly show: Schema.optionalKey<Schema.Int>;
                readonly listeners: Schema.optionalKey<Schema.Int>;
            }>;
            readonly durationUnit: Schema.Literals<readonly ["seconds", "milliseconds", "clock"]>;
            readonly timeZone: Schema.NullOr<Schema.refine<import("../../db/src/index.js").TimeZone, Schema.String>>;
            readonly dateOrder: Schema.optionalKey<Schema.Literals<readonly ["monthFirst", "dayFirst"]>>;
        }>;
        readonly keepLines: Schema.$Array<Schema.Int>;
        readonly playsWritten: Schema.Int;
        readonly playsPlanned: Schema.optionalKey<Schema.NullishOr<Schema.Int>>;
        readonly failure: Schema.optionalKey<Schema.NullishOr<Schema.Literals<readonly ["unanswered", "stopped"]>>>;
        readonly appliedAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<Timestamp, Schema.String>>>;
        readonly undoneAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<Timestamp, Schema.String>>>;
    }>;
}>>, Schema.toCodecJson<Schema.decodeTo<Schema.Codec<import("./errors.js").Conflict, {
    readonly _tag: "Conflict";
    readonly reason: "audienceImportChanged" | "audiencePlatformOverlaps" | "builtInRoleImmutable" | "historyImportNotApplied" | "historyImportNotInReview" | "historyImportRunning" | "historyImportUnanswered" | "importFileMalformed" | "importRunOpen" | "lastOwner" | "noAudioToSegment" | "oauthClientRegistrationRefused" | "playNotMatched" | "retentionItemPurged" | "roleInUse" | "roleNameTaken" | "royaltyImportRunning" | "royaltyPeriodAlreadyFiled" | "royaltySurveyRunning" | "royaltyTransitionRefused" | "secretAlreadyIssued" | "sourceKeyExists" | "tokenAlreadyRotated" | "tokenExpired" | "trackNotMatched" | "viewSlugTaken";
}, never, never>, Schema.$Record<Schema.String, Schema.Unknown>, never, never> | Schema.decodeTo<Schema.Codec<import("./errors.js").Forbidden, {
    readonly _tag: "Forbidden";
}, never, never>, Schema.$Record<Schema.String, Schema.Unknown>, never, never> | Schema.decodeTo<Schema.Codec<import("./errors.js").NotFound, {
    readonly _tag: "NotFound";
}, never, never>, Schema.$Record<Schema.String, Schema.Unknown>, never, never> | Schema.decodeTo<Schema.Codec<import("./errors.js").StationReadOnly, {
    readonly _tag: "StationReadOnly";
    readonly reason: string;
}, never, never>, Schema.$Record<Schema.String, Schema.Unknown>, never, never> | Schema.decodeTo<Schema.Codec<import("./errors.js").Unauthorized, {
    readonly _tag: "Unauthorized";
}, never, never>, Schema.$Record<Schema.String, Schema.Unknown>, never, never>>, never, never> | HttpApiEndpoint.HttpApiEndpoint<"upload", "POST", "/history-imports", never, never, Schema.toCodecJson<Schema.Struct<{
    readonly filename: Schema.NonEmptyString;
    readonly body: Schema.String;
}>>, never, Schema.toCodecJson<Schema.Struct<{
    readonly header: Schema.$Array<Schema.String>;
    readonly rows: Schema.Int;
    readonly proposals: Schema.$Array<Schema.Struct<{
        readonly role: Schema.Literals<readonly ["startedAt", "endedAt", "duration", "title", "artist", "album", "label", "isrc", "iswc", "composer", "spotifyId", "show", "listeners"]>;
        readonly column: Schema.NullOr<Schema.Int>;
        readonly chosen: Schema.NullOr<Schema.Struct<{
            readonly column: Schema.Int;
            readonly header: Schema.String;
            readonly headerScore: Schema.Number;
            readonly shapeShare: Schema.Number;
            readonly score: Schema.Number;
        }>>;
        readonly alternatives: Schema.$Array<Schema.Struct<{
            readonly column: Schema.Int;
            readonly header: Schema.String;
            readonly headerScore: Schema.Number;
            readonly shapeShare: Schema.Number;
            readonly score: Schema.Number;
        }>>;
    }>>;
    readonly questions: Schema.$Array<Schema.Union<readonly [Schema.Struct<{
        readonly kind: Schema.Literal<"column">;
        readonly role: Schema.Literals<readonly ["startedAt", "title"]>;
    }>, Schema.Struct<{
        readonly kind: Schema.Literal<"dateOrder">;
        readonly column: Schema.Int;
        readonly sample: Schema.String;
        readonly suggested: Schema.Literals<readonly ["monthFirst", "dayFirst"]>;
    }>, Schema.Struct<{
        readonly kind: Schema.Literal<"timeZone">;
        readonly column: Schema.Int;
        readonly sample: Schema.String;
    }>]>>;
    readonly ready: Schema.Boolean;
    readonly unreadable: Schema.Int;
    readonly removals: Schema.Int;
    readonly open: Schema.Int;
    readonly gaps: Schema.Int;
    readonly coverage: Schema.NullOr<Schema.Struct<{
        readonly from: Schema.refine<Timestamp, Schema.String>;
        readonly to: Schema.refine<Timestamp, Schema.String>;
    }>>;
    readonly refused: Schema.Int;
    readonly plays: Schema.Int;
    readonly playsWithoutIsrc: Schema.Int;
    readonly historyImport: Schema.Struct<{
        readonly createdAt: Schema.refine<Timestamp, Schema.String>;
        readonly updatedAt: Schema.refine<Timestamp, Schema.String>;
        readonly deletedAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<Timestamp, Schema.String>>>;
        readonly id: Schema.refine<Uuid<HistoryImport>, Schema.String>;
        readonly stationId: Schema.refine<Uuid<import("../../db/src/index.js").Station>, Schema.String>;
        readonly filename: Schema.NonEmptyString;
        readonly bodyKey: Schema.refine<import("../../types/src/index.js").ObjectKey, Schema.NonEmptyString>;
        readonly status: Schema.Literals<readonly ["review", "applying", "applied", "undoing", "undone"]>;
        readonly mapping: Schema.Struct<{
            readonly columns: Schema.Struct<{
                readonly startedAt: Schema.optionalKey<Schema.Int>;
                readonly endedAt: Schema.optionalKey<Schema.Int>;
                readonly duration: Schema.optionalKey<Schema.Int>;
                readonly title: Schema.optionalKey<Schema.Int>;
                readonly artist: Schema.optionalKey<Schema.Int>;
                readonly album: Schema.optionalKey<Schema.Int>;
                readonly label: Schema.optionalKey<Schema.Int>;
                readonly isrc: Schema.optionalKey<Schema.Int>;
                readonly iswc: Schema.optionalKey<Schema.Int>;
                readonly composer: Schema.optionalKey<Schema.Int>;
                readonly spotifyId: Schema.optionalKey<Schema.Int>;
                readonly show: Schema.optionalKey<Schema.Int>;
                readonly listeners: Schema.optionalKey<Schema.Int>;
            }>;
            readonly durationUnit: Schema.Literals<readonly ["seconds", "milliseconds", "clock"]>;
            readonly timeZone: Schema.NullOr<Schema.refine<import("../../db/src/index.js").TimeZone, Schema.String>>;
            readonly dateOrder: Schema.optionalKey<Schema.Literals<readonly ["monthFirst", "dayFirst"]>>;
        }>;
        readonly keepLines: Schema.$Array<Schema.Int>;
        readonly playsWritten: Schema.Int;
        readonly playsPlanned: Schema.optionalKey<Schema.NullishOr<Schema.Int>>;
        readonly failure: Schema.optionalKey<Schema.NullishOr<Schema.Literals<readonly ["unanswered", "stopped"]>>>;
        readonly appliedAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<Timestamp, Schema.String>>>;
        readonly undoneAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<Timestamp, Schema.String>>>;
    }>;
}>>, Schema.toCodecJson<Schema.decodeTo<Schema.Codec<import("./errors.js").BadRequest, {
    readonly _tag: "BadRequest";
    readonly reason: "boundUnreadable" | "creditHeldByTrack" | "cursorDisagreesWithQuery" | "cursorMalformed" | "historyFileEmpty" | "notFilterable" | "notSortable" | "periodIncomplete" | "periodInverted" | "periodTooLong" | "preferenceMalformed" | "royaltyEmailNotAllowed" | "royaltyTransportNotOffered" | "royaltyTransportNotTestable" | "spanTooLong" | "unknownView" | "viewKindImmutable";
}, never, never>, Schema.$Record<Schema.String, Schema.Unknown>, never, never> | Schema.decodeTo<Schema.Codec<import("./errors.js").Forbidden, {
    readonly _tag: "Forbidden";
}, never, never>, Schema.$Record<Schema.String, Schema.Unknown>, never, never> | Schema.decodeTo<Schema.Codec<import("./errors.js").NotFound, {
    readonly _tag: "NotFound";
}, never, never>, Schema.$Record<Schema.String, Schema.Unknown>, never, never> | Schema.decodeTo<Schema.Codec<import("./errors.js").StationReadOnly, {
    readonly _tag: "StationReadOnly";
    readonly reason: string;
}, never, never>, Schema.$Record<Schema.String, Schema.Unknown>, never, never> | Schema.decodeTo<Schema.Codec<import("./errors.js").Unauthorized, {
    readonly _tag: "Unauthorized";
}, never, never>, Schema.$Record<Schema.String, Schema.Unknown>, never, never>>, never, never>, false>;
