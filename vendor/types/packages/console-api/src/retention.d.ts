import { type RetentionRule, type Tape, type Track } from '../../db/src/index.js';
import { Uuid } from '../../types/src/index.js';
import { Schema } from 'effect';
import { HttpApiEndpoint, HttpApiGroup, HttpApiSchema } from 'effect/unstable/httpapi';
export declare const retentionRulesResource: {
    name: string;
    item: Schema.Struct<{
        readonly createdAt: Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>;
        readonly updatedAt: Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>;
        readonly deletedAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>>>;
        readonly id: Schema.refine<Uuid<RetentionRule>, Schema.String>;
        readonly stationId: Schema.refine<Uuid<import("../../db/src/index.js").Station>, Schema.String>;
        readonly name: Schema.NonEmptyString;
        readonly priority: Schema.Int;
        readonly enabled: Schema.Boolean;
        readonly match: Schema.Struct<{
            readonly kind: Schema.optionalKey<Schema.Literals<readonly ["track", "recording"]>>;
            readonly tags: Schema.optionalKey<Schema.Struct<{
                readonly mode: Schema.Literals<readonly ["any", "all", "none"]>;
                readonly tags: Schema.$Array<Schema.NonEmptyString>;
            }>>;
            readonly age: Schema.optionalKey<Schema.Struct<{
                readonly field: Schema.Literals<readonly ["created", "lastPlayed"]>;
                readonly olderThanDays: Schema.Int;
            }>>;
            readonly size: Schema.optionalKey<Schema.Struct<{
                readonly overBytes: Schema.Int;
            }>>;
            readonly showId: Schema.optionalKey<Schema.refine<Uuid<import("../../db/src/index.js").Show>, Schema.String>>;
        }>;
        readonly action: Schema.Union<readonly [Schema.Struct<{
            readonly kind: Schema.Literal<"keep">;
        }>, Schema.Struct<{
            readonly kind: Schema.Literal<"archive">;
        }>, Schema.Struct<{
            readonly kind: Schema.Literal<"delete">;
        }>]>;
    }>;
    key: "id";
    sortable: readonly ["priority", "name", "enabled", "createdAt", "updatedAt"];
    relations: {};
    fields: readonly ("action" | "createdAt" | "deletedAt" | "enabled" | "id" | "match" | "name" | "priority" | "stationId" | "updatedAt")[];
    full: Schema.Struct<{
        readonly createdAt: Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>;
        readonly updatedAt: Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>;
        readonly deletedAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>>>;
        readonly id: Schema.refine<Uuid<RetentionRule>, Schema.String>;
        readonly stationId: Schema.refine<Uuid<import("../../db/src/index.js").Station>, Schema.String>;
        readonly name: Schema.NonEmptyString;
        readonly priority: Schema.Int;
        readonly enabled: Schema.Boolean;
        readonly match: Schema.Struct<{
            readonly kind: Schema.optionalKey<Schema.Literals<readonly ["track", "recording"]>>;
            readonly tags: Schema.optionalKey<Schema.Struct<{
                readonly mode: Schema.Literals<readonly ["any", "all", "none"]>;
                readonly tags: Schema.$Array<Schema.NonEmptyString>;
            }>>;
            readonly age: Schema.optionalKey<Schema.Struct<{
                readonly field: Schema.Literals<readonly ["created", "lastPlayed"]>;
                readonly olderThanDays: Schema.Int;
            }>>;
            readonly size: Schema.optionalKey<Schema.Struct<{
                readonly overBytes: Schema.Int;
            }>>;
            readonly showId: Schema.optionalKey<Schema.refine<Uuid<import("../../db/src/index.js").Show>, Schema.String>>;
        }>;
        readonly action: Schema.Union<readonly [Schema.Struct<{
            readonly kind: Schema.Literal<"keep">;
        }>, Schema.Struct<{
            readonly kind: Schema.Literal<"archive">;
        }>, Schema.Struct<{
            readonly kind: Schema.Literal<"delete">;
        }>]>;
    }>;
    projected: Schema.Struct<{
        readonly id: Schema.refine<Uuid<RetentionRule>, Schema.String>;
    } & import("./list-resource.js").OptionalFields<{
        readonly createdAt: Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>;
        readonly updatedAt: Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>;
        readonly deletedAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>>>;
        readonly stationId: Schema.refine<Uuid<import("../../db/src/index.js").Station>, Schema.String>;
        readonly name: Schema.NonEmptyString;
        readonly priority: Schema.Int;
        readonly enabled: Schema.Boolean;
        readonly match: Schema.Struct<{
            readonly kind: Schema.optionalKey<Schema.Literals<readonly ["track", "recording"]>>;
            readonly tags: Schema.optionalKey<Schema.Struct<{
                readonly mode: Schema.Literals<readonly ["any", "all", "none"]>;
                readonly tags: Schema.$Array<Schema.NonEmptyString>;
            }>>;
            readonly age: Schema.optionalKey<Schema.Struct<{
                readonly field: Schema.Literals<readonly ["created", "lastPlayed"]>;
                readonly olderThanDays: Schema.Int;
            }>>;
            readonly size: Schema.optionalKey<Schema.Struct<{
                readonly overBytes: Schema.Int;
            }>>;
            readonly showId: Schema.optionalKey<Schema.refine<Uuid<import("../../db/src/index.js").Show>, Schema.String>>;
        }>;
        readonly action: Schema.Union<readonly [Schema.Struct<{
            readonly kind: Schema.Literal<"keep">;
        }>, Schema.Struct<{
            readonly kind: Schema.Literal<"archive">;
        }>, Schema.Struct<{
            readonly kind: Schema.Literal<"delete">;
        }>]>;
    }> & import("./list-resource.js").RelationFields<{}>>;
    listQuery: {
        sort: Schema.optional<Schema.refine<readonly import("./list-resource.js").SortKey<"createdAt" | "enabled" | "name" | "priority" | "updatedAt">[], Schema.decodeTo<Schema.$Array<Schema.String>, Schema.Union<readonly [Schema.String, Schema.$Array<Schema.String>]>, never, never>>>;
        expand: Schema.optional<Schema.refine<readonly never[], Schema.decodeTo<Schema.$Array<Schema.String>, Schema.Union<readonly [Schema.String, Schema.$Array<Schema.String>]>, never, never>>>;
        fields: Schema.optional<Schema.refine<readonly ("action" | "createdAt" | "deletedAt" | "enabled" | "id" | "match" | "name" | "priority" | "stationId" | "updatedAt")[], Schema.decodeTo<Schema.$Array<Schema.String>, Schema.Union<readonly [Schema.String, Schema.$Array<Schema.String>]>, never, never>>>;
    };
    extras: {
        sortable: readonly ["priority", "name", "enabled", "createdAt", "updatedAt"];
        expandable: never[];
        selectable: readonly ("action" | "createdAt" | "deletedAt" | "enabled" | "id" | "match" | "name" | "priority" | "stationId" | "updatedAt")[];
    };
    query: {
        limit: Schema.optional<Schema.decodeTo<Schema.Number, Schema.String, never, never>>;
        cursor: Schema.optional<Schema.refine<import("./pagination.js").PageCursor, Schema.String>>;
        q: Schema.optional<Schema.String>;
        sort: Schema.optional<Schema.refine<readonly import("./list-resource.js").SortKey<"createdAt" | "enabled" | "name" | "priority" | "updatedAt">[], Schema.decodeTo<Schema.$Array<Schema.String>, Schema.Union<readonly [Schema.String, Schema.$Array<Schema.String>]>, never, never>>>;
        expand: Schema.optional<Schema.refine<readonly never[], Schema.decodeTo<Schema.$Array<Schema.String>, Schema.Union<readonly [Schema.String, Schema.$Array<Schema.String>]>, never, never>>>;
        fields: Schema.optional<Schema.refine<readonly ("action" | "createdAt" | "deletedAt" | "enabled" | "id" | "match" | "name" | "priority" | "stationId" | "updatedAt")[], Schema.decodeTo<Schema.$Array<Schema.String>, Schema.Union<readonly [Schema.String, Schema.$Array<Schema.String>]>, never, never>>>;
    };
    success: Schema.Union<readonly [Schema.Struct<{
        readonly items: Schema.$Array<Schema.Struct<{
            readonly id: Schema.refine<Uuid<RetentionRule>, Schema.String>;
        } & import("./list-resource.js").OptionalFields<{
            readonly createdAt: Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>;
            readonly updatedAt: Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>;
            readonly deletedAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>>>;
            readonly stationId: Schema.refine<Uuid<import("../../db/src/index.js").Station>, Schema.String>;
            readonly name: Schema.NonEmptyString;
            readonly priority: Schema.Int;
            readonly enabled: Schema.Boolean;
            readonly match: Schema.Struct<{
                readonly kind: Schema.optionalKey<Schema.Literals<readonly ["track", "recording"]>>;
                readonly tags: Schema.optionalKey<Schema.Struct<{
                    readonly mode: Schema.Literals<readonly ["any", "all", "none"]>;
                    readonly tags: Schema.$Array<Schema.NonEmptyString>;
                }>>;
                readonly age: Schema.optionalKey<Schema.Struct<{
                    readonly field: Schema.Literals<readonly ["created", "lastPlayed"]>;
                    readonly olderThanDays: Schema.Int;
                }>>;
                readonly size: Schema.optionalKey<Schema.Struct<{
                    readonly overBytes: Schema.Int;
                }>>;
                readonly showId: Schema.optionalKey<Schema.refine<Uuid<import("../../db/src/index.js").Show>, Schema.String>>;
            }>;
            readonly action: Schema.Union<readonly [Schema.Struct<{
                readonly kind: Schema.Literal<"keep">;
            }>, Schema.Struct<{
                readonly kind: Schema.Literal<"archive">;
            }>, Schema.Struct<{
                readonly kind: Schema.Literal<"delete">;
            }>]>;
        }> & import("./list-resource.js").RelationFields<{}>>>;
        readonly nextCursor: Schema.NullOr<Schema.refine<import("./pagination.js").PageCursor, Schema.String>>;
        readonly fields: Schema.$Array<Schema.Literals<readonly ("action" | "createdAt" | "deletedAt" | "enabled" | "id" | "match" | "name" | "priority" | "stationId" | "updatedAt")[]>>;
    }>, Schema.Struct<{
        readonly items: Schema.$Array<Schema.Struct<{
            readonly createdAt: Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>;
            readonly updatedAt: Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>;
            readonly deletedAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>>>;
            readonly id: Schema.refine<Uuid<RetentionRule>, Schema.String>;
            readonly stationId: Schema.refine<Uuid<import("../../db/src/index.js").Station>, Schema.String>;
            readonly name: Schema.NonEmptyString;
            readonly priority: Schema.Int;
            readonly enabled: Schema.Boolean;
            readonly match: Schema.Struct<{
                readonly kind: Schema.optionalKey<Schema.Literals<readonly ["track", "recording"]>>;
                readonly tags: Schema.optionalKey<Schema.Struct<{
                    readonly mode: Schema.Literals<readonly ["any", "all", "none"]>;
                    readonly tags: Schema.$Array<Schema.NonEmptyString>;
                }>>;
                readonly age: Schema.optionalKey<Schema.Struct<{
                    readonly field: Schema.Literals<readonly ["created", "lastPlayed"]>;
                    readonly olderThanDays: Schema.Int;
                }>>;
                readonly size: Schema.optionalKey<Schema.Struct<{
                    readonly overBytes: Schema.Int;
                }>>;
                readonly showId: Schema.optionalKey<Schema.refine<Uuid<import("../../db/src/index.js").Show>, Schema.String>>;
            }>;
            readonly action: Schema.Union<readonly [Schema.Struct<{
                readonly kind: Schema.Literal<"keep">;
            }>, Schema.Struct<{
                readonly kind: Schema.Literal<"archive">;
            }>, Schema.Struct<{
                readonly kind: Schema.Literal<"delete">;
            }>]>;
        }>>;
        readonly nextCursor: Schema.NullOr<Schema.refine<import("./pagination.js").PageCursor, Schema.String>>;
    }>]>;
};
export declare const retentionRunsResource: {
    name: string;
    item: Schema.Union<readonly [Schema.Struct<{
        readonly createdAt: Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>;
        readonly updatedAt: Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>;
        readonly deletedAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>>>;
        readonly id: Schema.refine<Uuid<import("../../db/src/index.js").RetentionRunBase>, Schema.String>;
        readonly stationId: Schema.refine<Uuid<import("../../db/src/index.js").Station>, Schema.String>;
        readonly status: Schema.Literals<readonly ["running", "completed", "failed"]>;
        readonly startedAt: Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>;
        readonly completedAt: Schema.NullOr<Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>>;
        readonly stats: Schema.Struct<{
            readonly archived: Schema.Int;
            readonly trashed: Schema.Int;
            readonly kept: Schema.Int;
            readonly skippedInRotation: Schema.Int;
            readonly scanned: Schema.Int;
        }>;
        readonly cursorKind: Schema.Null;
        readonly cursorId: Schema.Null;
    }>, Schema.Struct<{
        readonly createdAt: Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>;
        readonly updatedAt: Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>;
        readonly deletedAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>>>;
        readonly id: Schema.refine<Uuid<import("../../db/src/index.js").RetentionRunBase>, Schema.String>;
        readonly stationId: Schema.refine<Uuid<import("../../db/src/index.js").Station>, Schema.String>;
        readonly status: Schema.Literals<readonly ["running", "completed", "failed"]>;
        readonly startedAt: Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>;
        readonly completedAt: Schema.NullOr<Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>>;
        readonly stats: Schema.Struct<{
            readonly archived: Schema.Int;
            readonly trashed: Schema.Int;
            readonly kept: Schema.Int;
            readonly skippedInRotation: Schema.Int;
            readonly scanned: Schema.Int;
        }>;
        readonly cursorKind: Schema.Literal<"track">;
        readonly cursorId: Schema.NullOr<Schema.refine<Uuid<Track>, Schema.String>>;
    }>, Schema.Struct<{
        readonly createdAt: Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>;
        readonly updatedAt: Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>;
        readonly deletedAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>>>;
        readonly id: Schema.refine<Uuid<import("../../db/src/index.js").RetentionRunBase>, Schema.String>;
        readonly stationId: Schema.refine<Uuid<import("../../db/src/index.js").Station>, Schema.String>;
        readonly status: Schema.Literals<readonly ["running", "completed", "failed"]>;
        readonly startedAt: Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>;
        readonly completedAt: Schema.NullOr<Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>>;
        readonly stats: Schema.Struct<{
            readonly archived: Schema.Int;
            readonly trashed: Schema.Int;
            readonly kept: Schema.Int;
            readonly skippedInRotation: Schema.Int;
            readonly scanned: Schema.Int;
        }>;
        readonly cursorKind: Schema.Literal<"recording">;
        readonly cursorId: Schema.NullOr<Schema.refine<Uuid<Tape>, Schema.String>>;
    }>]>;
    key: "id";
    sortable: readonly ["startedAt", "completedAt", "status", "createdAt"];
    relations: {};
    fields: readonly ("completedAt" | "createdAt" | "cursorId" | "cursorKind" | "deletedAt" | "id" | "startedAt" | "stationId" | "stats" | "status" | "updatedAt")[];
    full: Schema.Union<readonly [Schema.Struct<{
        readonly createdAt: Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>;
        readonly updatedAt: Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>;
        readonly deletedAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>>>;
        readonly id: Schema.refine<Uuid<import("../../db/src/index.js").RetentionRunBase>, Schema.String>;
        readonly stationId: Schema.refine<Uuid<import("../../db/src/index.js").Station>, Schema.String>;
        readonly status: Schema.Literals<readonly ["running", "completed", "failed"]>;
        readonly startedAt: Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>;
        readonly completedAt: Schema.NullOr<Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>>;
        readonly stats: Schema.Struct<{
            readonly archived: Schema.Int;
            readonly trashed: Schema.Int;
            readonly kept: Schema.Int;
            readonly skippedInRotation: Schema.Int;
            readonly scanned: Schema.Int;
        }>;
        readonly cursorKind: Schema.Null;
        readonly cursorId: Schema.Null;
    }>, Schema.Struct<{
        readonly createdAt: Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>;
        readonly updatedAt: Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>;
        readonly deletedAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>>>;
        readonly id: Schema.refine<Uuid<import("../../db/src/index.js").RetentionRunBase>, Schema.String>;
        readonly stationId: Schema.refine<Uuid<import("../../db/src/index.js").Station>, Schema.String>;
        readonly status: Schema.Literals<readonly ["running", "completed", "failed"]>;
        readonly startedAt: Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>;
        readonly completedAt: Schema.NullOr<Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>>;
        readonly stats: Schema.Struct<{
            readonly archived: Schema.Int;
            readonly trashed: Schema.Int;
            readonly kept: Schema.Int;
            readonly skippedInRotation: Schema.Int;
            readonly scanned: Schema.Int;
        }>;
        readonly cursorKind: Schema.Literal<"track">;
        readonly cursorId: Schema.NullOr<Schema.refine<Uuid<Track>, Schema.String>>;
    }>, Schema.Struct<{
        readonly createdAt: Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>;
        readonly updatedAt: Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>;
        readonly deletedAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>>>;
        readonly id: Schema.refine<Uuid<import("../../db/src/index.js").RetentionRunBase>, Schema.String>;
        readonly stationId: Schema.refine<Uuid<import("../../db/src/index.js").Station>, Schema.String>;
        readonly status: Schema.Literals<readonly ["running", "completed", "failed"]>;
        readonly startedAt: Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>;
        readonly completedAt: Schema.NullOr<Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>>;
        readonly stats: Schema.Struct<{
            readonly archived: Schema.Int;
            readonly trashed: Schema.Int;
            readonly kept: Schema.Int;
            readonly skippedInRotation: Schema.Int;
            readonly scanned: Schema.Int;
        }>;
        readonly cursorKind: Schema.Literal<"recording">;
        readonly cursorId: Schema.NullOr<Schema.refine<Uuid<Tape>, Schema.String>>;
    }>]>;
    projected: Schema.Union<readonly [Schema.Struct<{
        readonly id: Schema.refine<Uuid<import("../../db/src/index.js").RetentionRunBase>, Schema.String>;
    } & import("./list-resource.js").OptionalFields<{
        readonly createdAt: Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>;
        readonly updatedAt: Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>;
        readonly deletedAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>>>;
        readonly stationId: Schema.refine<Uuid<import("../../db/src/index.js").Station>, Schema.String>;
        readonly status: Schema.Literals<readonly ["running", "completed", "failed"]>;
        readonly startedAt: Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>;
        readonly completedAt: Schema.NullOr<Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>>;
        readonly stats: Schema.Struct<{
            readonly archived: Schema.Int;
            readonly trashed: Schema.Int;
            readonly kept: Schema.Int;
            readonly skippedInRotation: Schema.Int;
            readonly scanned: Schema.Int;
        }>;
        readonly cursorKind: Schema.Null;
        readonly cursorId: Schema.Null;
    }> & import("./list-resource.js").RelationFields<{}>>, Schema.Struct<{
        readonly id: Schema.refine<Uuid<import("../../db/src/index.js").RetentionRunBase>, Schema.String>;
    } & import("./list-resource.js").OptionalFields<{
        readonly createdAt: Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>;
        readonly updatedAt: Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>;
        readonly deletedAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>>>;
        readonly stationId: Schema.refine<Uuid<import("../../db/src/index.js").Station>, Schema.String>;
        readonly status: Schema.Literals<readonly ["running", "completed", "failed"]>;
        readonly startedAt: Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>;
        readonly completedAt: Schema.NullOr<Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>>;
        readonly stats: Schema.Struct<{
            readonly archived: Schema.Int;
            readonly trashed: Schema.Int;
            readonly kept: Schema.Int;
            readonly skippedInRotation: Schema.Int;
            readonly scanned: Schema.Int;
        }>;
        readonly cursorKind: Schema.Literal<"track">;
        readonly cursorId: Schema.NullOr<Schema.refine<Uuid<Track>, Schema.String>>;
    }> & import("./list-resource.js").RelationFields<{}>>, Schema.Struct<{
        readonly id: Schema.refine<Uuid<import("../../db/src/index.js").RetentionRunBase>, Schema.String>;
    } & import("./list-resource.js").OptionalFields<{
        readonly createdAt: Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>;
        readonly updatedAt: Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>;
        readonly deletedAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>>>;
        readonly stationId: Schema.refine<Uuid<import("../../db/src/index.js").Station>, Schema.String>;
        readonly status: Schema.Literals<readonly ["running", "completed", "failed"]>;
        readonly startedAt: Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>;
        readonly completedAt: Schema.NullOr<Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>>;
        readonly stats: Schema.Struct<{
            readonly archived: Schema.Int;
            readonly trashed: Schema.Int;
            readonly kept: Schema.Int;
            readonly skippedInRotation: Schema.Int;
            readonly scanned: Schema.Int;
        }>;
        readonly cursorKind: Schema.Literal<"recording">;
        readonly cursorId: Schema.NullOr<Schema.refine<Uuid<Tape>, Schema.String>>;
    }> & import("./list-resource.js").RelationFields<{}>>]>;
    listQuery: {
        sort: Schema.optional<Schema.refine<readonly import("./list-resource.js").SortKey<"completedAt" | "createdAt" | "startedAt" | "status">[], Schema.decodeTo<Schema.$Array<Schema.String>, Schema.Union<readonly [Schema.String, Schema.$Array<Schema.String>]>, never, never>>>;
        expand: Schema.optional<Schema.refine<readonly never[], Schema.decodeTo<Schema.$Array<Schema.String>, Schema.Union<readonly [Schema.String, Schema.$Array<Schema.String>]>, never, never>>>;
        fields: Schema.optional<Schema.refine<readonly ("completedAt" | "createdAt" | "cursorId" | "cursorKind" | "deletedAt" | "id" | "startedAt" | "stationId" | "stats" | "status" | "updatedAt")[], Schema.decodeTo<Schema.$Array<Schema.String>, Schema.Union<readonly [Schema.String, Schema.$Array<Schema.String>]>, never, never>>>;
    };
    extras: {
        sortable: readonly ["startedAt", "completedAt", "status", "createdAt"];
        expandable: never[];
        selectable: readonly ("completedAt" | "createdAt" | "cursorId" | "cursorKind" | "deletedAt" | "id" | "startedAt" | "stationId" | "stats" | "status" | "updatedAt")[];
    };
    query: {
        limit: Schema.optional<Schema.decodeTo<Schema.Number, Schema.String, never, never>>;
        cursor: Schema.optional<Schema.refine<import("./pagination.js").PageCursor, Schema.String>>;
        q: Schema.optional<Schema.String>;
        sort: Schema.optional<Schema.refine<readonly import("./list-resource.js").SortKey<"completedAt" | "createdAt" | "startedAt" | "status">[], Schema.decodeTo<Schema.$Array<Schema.String>, Schema.Union<readonly [Schema.String, Schema.$Array<Schema.String>]>, never, never>>>;
        expand: Schema.optional<Schema.refine<readonly never[], Schema.decodeTo<Schema.$Array<Schema.String>, Schema.Union<readonly [Schema.String, Schema.$Array<Schema.String>]>, never, never>>>;
        fields: Schema.optional<Schema.refine<readonly ("completedAt" | "createdAt" | "cursorId" | "cursorKind" | "deletedAt" | "id" | "startedAt" | "stationId" | "stats" | "status" | "updatedAt")[], Schema.decodeTo<Schema.$Array<Schema.String>, Schema.Union<readonly [Schema.String, Schema.$Array<Schema.String>]>, never, never>>>;
    };
    success: Schema.Union<readonly [Schema.Struct<{
        readonly items: Schema.$Array<Schema.Union<readonly [Schema.Struct<{
            readonly id: Schema.refine<Uuid<import("../../db/src/index.js").RetentionRunBase>, Schema.String>;
        } & import("./list-resource.js").OptionalFields<{
            readonly createdAt: Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>;
            readonly updatedAt: Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>;
            readonly deletedAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>>>;
            readonly stationId: Schema.refine<Uuid<import("../../db/src/index.js").Station>, Schema.String>;
            readonly status: Schema.Literals<readonly ["running", "completed", "failed"]>;
            readonly startedAt: Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>;
            readonly completedAt: Schema.NullOr<Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>>;
            readonly stats: Schema.Struct<{
                readonly archived: Schema.Int;
                readonly trashed: Schema.Int;
                readonly kept: Schema.Int;
                readonly skippedInRotation: Schema.Int;
                readonly scanned: Schema.Int;
            }>;
            readonly cursorKind: Schema.Null;
            readonly cursorId: Schema.Null;
        }> & import("./list-resource.js").RelationFields<{}>>, Schema.Struct<{
            readonly id: Schema.refine<Uuid<import("../../db/src/index.js").RetentionRunBase>, Schema.String>;
        } & import("./list-resource.js").OptionalFields<{
            readonly createdAt: Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>;
            readonly updatedAt: Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>;
            readonly deletedAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>>>;
            readonly stationId: Schema.refine<Uuid<import("../../db/src/index.js").Station>, Schema.String>;
            readonly status: Schema.Literals<readonly ["running", "completed", "failed"]>;
            readonly startedAt: Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>;
            readonly completedAt: Schema.NullOr<Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>>;
            readonly stats: Schema.Struct<{
                readonly archived: Schema.Int;
                readonly trashed: Schema.Int;
                readonly kept: Schema.Int;
                readonly skippedInRotation: Schema.Int;
                readonly scanned: Schema.Int;
            }>;
            readonly cursorKind: Schema.Literal<"track">;
            readonly cursorId: Schema.NullOr<Schema.refine<Uuid<Track>, Schema.String>>;
        }> & import("./list-resource.js").RelationFields<{}>>, Schema.Struct<{
            readonly id: Schema.refine<Uuid<import("../../db/src/index.js").RetentionRunBase>, Schema.String>;
        } & import("./list-resource.js").OptionalFields<{
            readonly createdAt: Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>;
            readonly updatedAt: Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>;
            readonly deletedAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>>>;
            readonly stationId: Schema.refine<Uuid<import("../../db/src/index.js").Station>, Schema.String>;
            readonly status: Schema.Literals<readonly ["running", "completed", "failed"]>;
            readonly startedAt: Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>;
            readonly completedAt: Schema.NullOr<Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>>;
            readonly stats: Schema.Struct<{
                readonly archived: Schema.Int;
                readonly trashed: Schema.Int;
                readonly kept: Schema.Int;
                readonly skippedInRotation: Schema.Int;
                readonly scanned: Schema.Int;
            }>;
            readonly cursorKind: Schema.Literal<"recording">;
            readonly cursorId: Schema.NullOr<Schema.refine<Uuid<Tape>, Schema.String>>;
        }> & import("./list-resource.js").RelationFields<{}>>]>>;
        readonly nextCursor: Schema.NullOr<Schema.refine<import("./pagination.js").PageCursor, Schema.String>>;
        readonly fields: Schema.$Array<Schema.Literals<readonly ("completedAt" | "createdAt" | "cursorId" | "cursorKind" | "deletedAt" | "id" | "startedAt" | "stationId" | "stats" | "status" | "updatedAt")[]>>;
    }>, Schema.Struct<{
        readonly items: Schema.$Array<Schema.Union<readonly [Schema.Struct<{
            readonly createdAt: Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>;
            readonly updatedAt: Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>;
            readonly deletedAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>>>;
            readonly id: Schema.refine<Uuid<import("../../db/src/index.js").RetentionRunBase>, Schema.String>;
            readonly stationId: Schema.refine<Uuid<import("../../db/src/index.js").Station>, Schema.String>;
            readonly status: Schema.Literals<readonly ["running", "completed", "failed"]>;
            readonly startedAt: Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>;
            readonly completedAt: Schema.NullOr<Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>>;
            readonly stats: Schema.Struct<{
                readonly archived: Schema.Int;
                readonly trashed: Schema.Int;
                readonly kept: Schema.Int;
                readonly skippedInRotation: Schema.Int;
                readonly scanned: Schema.Int;
            }>;
            readonly cursorKind: Schema.Null;
            readonly cursorId: Schema.Null;
        }>, Schema.Struct<{
            readonly createdAt: Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>;
            readonly updatedAt: Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>;
            readonly deletedAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>>>;
            readonly id: Schema.refine<Uuid<import("../../db/src/index.js").RetentionRunBase>, Schema.String>;
            readonly stationId: Schema.refine<Uuid<import("../../db/src/index.js").Station>, Schema.String>;
            readonly status: Schema.Literals<readonly ["running", "completed", "failed"]>;
            readonly startedAt: Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>;
            readonly completedAt: Schema.NullOr<Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>>;
            readonly stats: Schema.Struct<{
                readonly archived: Schema.Int;
                readonly trashed: Schema.Int;
                readonly kept: Schema.Int;
                readonly skippedInRotation: Schema.Int;
                readonly scanned: Schema.Int;
            }>;
            readonly cursorKind: Schema.Literal<"track">;
            readonly cursorId: Schema.NullOr<Schema.refine<Uuid<Track>, Schema.String>>;
        }>, Schema.Struct<{
            readonly createdAt: Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>;
            readonly updatedAt: Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>;
            readonly deletedAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>>>;
            readonly id: Schema.refine<Uuid<import("../../db/src/index.js").RetentionRunBase>, Schema.String>;
            readonly stationId: Schema.refine<Uuid<import("../../db/src/index.js").Station>, Schema.String>;
            readonly status: Schema.Literals<readonly ["running", "completed", "failed"]>;
            readonly startedAt: Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>;
            readonly completedAt: Schema.NullOr<Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>>;
            readonly stats: Schema.Struct<{
                readonly archived: Schema.Int;
                readonly trashed: Schema.Int;
                readonly kept: Schema.Int;
                readonly skippedInRotation: Schema.Int;
                readonly scanned: Schema.Int;
            }>;
            readonly cursorKind: Schema.Literal<"recording">;
            readonly cursorId: Schema.NullOr<Schema.refine<Uuid<Tape>, Schema.String>>;
        }>]>>;
        readonly nextCursor: Schema.NullOr<Schema.refine<import("./pagination.js").PageCursor, Schema.String>>;
    }>]>;
};
export declare const retentionTrashResource: {
    name: string;
    item: Schema.Union<readonly [Schema.Struct<{
        readonly title: Schema.NonEmptyString;
        readonly bytes: Schema.NullOr<Schema.Int>;
        readonly deletedAt: Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>;
        readonly purgeAt: Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>;
        readonly kind: Schema.Literal<"track">;
        readonly id: Schema.refine<Uuid<Track>, Schema.String>;
    }>, Schema.Struct<{
        readonly title: Schema.NonEmptyString;
        readonly bytes: Schema.NullOr<Schema.Int>;
        readonly deletedAt: Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>;
        readonly purgeAt: Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>;
        readonly kind: Schema.Literal<"recording">;
        readonly id: Schema.refine<Uuid<Tape>, Schema.String>;
    }>]>;
    key: "id";
    sortable: readonly ["kind", "title", "bytes", "deletedAt", "purgeAt"];
    relations: {};
    fields: readonly ("bytes" | "deletedAt" | "id" | "kind" | "purgeAt" | "title")[];
    full: Schema.Union<readonly [Schema.Struct<{
        readonly title: Schema.NonEmptyString;
        readonly bytes: Schema.NullOr<Schema.Int>;
        readonly deletedAt: Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>;
        readonly purgeAt: Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>;
        readonly kind: Schema.Literal<"track">;
        readonly id: Schema.refine<Uuid<Track>, Schema.String>;
    }>, Schema.Struct<{
        readonly title: Schema.NonEmptyString;
        readonly bytes: Schema.NullOr<Schema.Int>;
        readonly deletedAt: Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>;
        readonly purgeAt: Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>;
        readonly kind: Schema.Literal<"recording">;
        readonly id: Schema.refine<Uuid<Tape>, Schema.String>;
    }>]>;
    projected: Schema.Union<readonly [Schema.Struct<{
        readonly id: Schema.refine<Uuid<Track>, Schema.String>;
    } & import("./list-resource.js").OptionalFields<{
        readonly title: Schema.NonEmptyString;
        readonly bytes: Schema.NullOr<Schema.Int>;
        readonly deletedAt: Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>;
        readonly purgeAt: Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>;
        readonly kind: Schema.Literal<"track">;
    }> & import("./list-resource.js").RelationFields<{}>>, Schema.Struct<{
        readonly id: Schema.refine<Uuid<Tape>, Schema.String>;
    } & import("./list-resource.js").OptionalFields<{
        readonly title: Schema.NonEmptyString;
        readonly bytes: Schema.NullOr<Schema.Int>;
        readonly deletedAt: Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>;
        readonly purgeAt: Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>;
        readonly kind: Schema.Literal<"recording">;
    }> & import("./list-resource.js").RelationFields<{}>>]>;
    listQuery: {
        sort: Schema.optional<Schema.refine<readonly import("./list-resource.js").SortKey<"bytes" | "deletedAt" | "kind" | "purgeAt" | "title">[], Schema.decodeTo<Schema.$Array<Schema.String>, Schema.Union<readonly [Schema.String, Schema.$Array<Schema.String>]>, never, never>>>;
        expand: Schema.optional<Schema.refine<readonly never[], Schema.decodeTo<Schema.$Array<Schema.String>, Schema.Union<readonly [Schema.String, Schema.$Array<Schema.String>]>, never, never>>>;
        fields: Schema.optional<Schema.refine<readonly ("bytes" | "deletedAt" | "id" | "kind" | "purgeAt" | "title")[], Schema.decodeTo<Schema.$Array<Schema.String>, Schema.Union<readonly [Schema.String, Schema.$Array<Schema.String>]>, never, never>>>;
    };
    extras: {
        sortable: readonly ["kind", "title", "bytes", "deletedAt", "purgeAt"];
        expandable: never[];
        selectable: readonly ("bytes" | "deletedAt" | "id" | "kind" | "purgeAt" | "title")[];
    };
    query: {
        limit: Schema.optional<Schema.decodeTo<Schema.Number, Schema.String, never, never>>;
        cursor: Schema.optional<Schema.refine<import("./pagination.js").PageCursor, Schema.String>>;
        q: Schema.optional<Schema.String>;
        sort: Schema.optional<Schema.refine<readonly import("./list-resource.js").SortKey<"bytes" | "deletedAt" | "kind" | "purgeAt" | "title">[], Schema.decodeTo<Schema.$Array<Schema.String>, Schema.Union<readonly [Schema.String, Schema.$Array<Schema.String>]>, never, never>>>;
        expand: Schema.optional<Schema.refine<readonly never[], Schema.decodeTo<Schema.$Array<Schema.String>, Schema.Union<readonly [Schema.String, Schema.$Array<Schema.String>]>, never, never>>>;
        fields: Schema.optional<Schema.refine<readonly ("bytes" | "deletedAt" | "id" | "kind" | "purgeAt" | "title")[], Schema.decodeTo<Schema.$Array<Schema.String>, Schema.Union<readonly [Schema.String, Schema.$Array<Schema.String>]>, never, never>>>;
    };
    success: Schema.Union<readonly [Schema.Struct<{
        readonly items: Schema.$Array<Schema.Union<readonly [Schema.Struct<{
            readonly id: Schema.refine<Uuid<Track>, Schema.String>;
        } & import("./list-resource.js").OptionalFields<{
            readonly title: Schema.NonEmptyString;
            readonly bytes: Schema.NullOr<Schema.Int>;
            readonly deletedAt: Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>;
            readonly purgeAt: Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>;
            readonly kind: Schema.Literal<"track">;
        }> & import("./list-resource.js").RelationFields<{}>>, Schema.Struct<{
            readonly id: Schema.refine<Uuid<Tape>, Schema.String>;
        } & import("./list-resource.js").OptionalFields<{
            readonly title: Schema.NonEmptyString;
            readonly bytes: Schema.NullOr<Schema.Int>;
            readonly deletedAt: Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>;
            readonly purgeAt: Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>;
            readonly kind: Schema.Literal<"recording">;
        }> & import("./list-resource.js").RelationFields<{}>>]>>;
        readonly nextCursor: Schema.NullOr<Schema.refine<import("./pagination.js").PageCursor, Schema.String>>;
        readonly fields: Schema.$Array<Schema.Literals<readonly ("bytes" | "deletedAt" | "id" | "kind" | "purgeAt" | "title")[]>>;
    }>, Schema.Struct<{
        readonly items: Schema.$Array<Schema.Union<readonly [Schema.Struct<{
            readonly title: Schema.NonEmptyString;
            readonly bytes: Schema.NullOr<Schema.Int>;
            readonly deletedAt: Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>;
            readonly purgeAt: Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>;
            readonly kind: Schema.Literal<"track">;
            readonly id: Schema.refine<Uuid<Track>, Schema.String>;
        }>, Schema.Struct<{
            readonly title: Schema.NonEmptyString;
            readonly bytes: Schema.NullOr<Schema.Int>;
            readonly deletedAt: Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>;
            readonly purgeAt: Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>;
            readonly kind: Schema.Literal<"recording">;
            readonly id: Schema.refine<Uuid<Tape>, Schema.String>;
        }>]>>;
        readonly nextCursor: Schema.NullOr<Schema.refine<import("./pagination.js").PageCursor, Schema.String>>;
    }>]>;
};
export declare const retentionDryRunInputSchema: Schema.Struct<{
    readonly rules: Schema.$Array<Schema.Struct<{
        readonly name: Schema.NonEmptyString;
        readonly match: Schema.Struct<{
            readonly kind: Schema.optionalKey<Schema.Literals<readonly ["track", "recording"]>>;
            readonly tags: Schema.optionalKey<Schema.Struct<{
                readonly mode: Schema.Literals<readonly ["any", "all", "none"]>;
                readonly tags: Schema.$Array<Schema.NonEmptyString>;
            }>>;
            readonly age: Schema.optionalKey<Schema.Struct<{
                readonly field: Schema.Literals<readonly ["created", "lastPlayed"]>;
                readonly olderThanDays: Schema.Int;
            }>>;
            readonly size: Schema.optionalKey<Schema.Struct<{
                readonly overBytes: Schema.Int;
            }>>;
            readonly showId: Schema.optionalKey<Schema.refine<Uuid<import("../../db/src/index.js").Show>, Schema.String>>;
        }>;
        readonly action: Schema.Union<readonly [Schema.Struct<{
            readonly kind: Schema.Literal<"keep">;
        }>, Schema.Struct<{
            readonly kind: Schema.Literal<"archive">;
        }>, Schema.Struct<{
            readonly kind: Schema.Literal<"delete">;
        }>]>;
        readonly priority: Schema.optionalKey<Schema.Int>;
        readonly enabled: Schema.optionalKey<Schema.Boolean>;
        readonly id: Schema.refine<Uuid<RetentionRule>, Schema.String>;
    }>>;
}>;
export declare const retentionDryRunResultSchema: Schema.Struct<{
    readonly decisions: Schema.$Array<Schema.Union<readonly [Schema.Struct<{
        readonly itemLabel: Schema.String;
        readonly outcome: Schema.Literals<readonly ["archived", "trashed", "restored", "kept", "skippedInRotation", "unmatched"]>;
        readonly ruleId: Schema.NullOr<Schema.Union<readonly [Schema.refine<Uuid<RetentionRule>, Schema.String>, Schema.Literal<"plan-tier-retention">]>>;
        readonly ruleName: Schema.NullOr<Schema.String>;
        readonly itemKind: Schema.Literal<"track">;
        readonly itemId: Schema.refine<Uuid<Track>, Schema.String>;
    }>, Schema.Struct<{
        readonly itemLabel: Schema.String;
        readonly outcome: Schema.Literals<readonly ["archived", "trashed", "restored", "kept", "skippedInRotation", "unmatched"]>;
        readonly ruleId: Schema.NullOr<Schema.Union<readonly [Schema.refine<Uuid<RetentionRule>, Schema.String>, Schema.Literal<"plan-tier-retention">]>>;
        readonly ruleName: Schema.NullOr<Schema.String>;
        readonly itemKind: Schema.Literal<"recording">;
        readonly itemId: Schema.refine<Uuid<Tape>, Schema.String>;
    }>]>>;
}>;
export declare const retentionGroup: HttpApiGroup.HttpApiGroup<"retention", HttpApiEndpoint.HttpApiEndpoint<"createRule", "POST", "/retention/rules", never, never, Schema.toCodecJson<Schema.Struct<{
    readonly name: Schema.NonEmptyString;
    readonly match: Schema.Struct<{
        readonly kind: Schema.optionalKey<Schema.Literals<readonly ["track", "recording"]>>;
        readonly tags: Schema.optionalKey<Schema.Struct<{
            readonly mode: Schema.Literals<readonly ["any", "all", "none"]>;
            readonly tags: Schema.$Array<Schema.NonEmptyString>;
        }>>;
        readonly age: Schema.optionalKey<Schema.Struct<{
            readonly field: Schema.Literals<readonly ["created", "lastPlayed"]>;
            readonly olderThanDays: Schema.Int;
        }>>;
        readonly size: Schema.optionalKey<Schema.Struct<{
            readonly overBytes: Schema.Int;
        }>>;
        readonly showId: Schema.optionalKey<Schema.refine<Uuid<import("../../db/src/index.js").Show>, Schema.String>>;
    }>;
    readonly action: Schema.Union<readonly [Schema.Struct<{
        readonly kind: Schema.Literal<"keep">;
    }>, Schema.Struct<{
        readonly kind: Schema.Literal<"archive">;
    }>, Schema.Struct<{
        readonly kind: Schema.Literal<"delete">;
    }>]>;
    readonly priority: Schema.optionalKey<Schema.Int>;
    readonly enabled: Schema.optionalKey<Schema.Boolean>;
}>>, never, Schema.toCodecJson<Schema.Struct<{
    readonly createdAt: Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>;
    readonly updatedAt: Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>;
    readonly deletedAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>>>;
    readonly id: Schema.refine<Uuid<RetentionRule>, Schema.String>;
    readonly stationId: Schema.refine<Uuid<import("../../db/src/index.js").Station>, Schema.String>;
    readonly name: Schema.NonEmptyString;
    readonly priority: Schema.Int;
    readonly enabled: Schema.Boolean;
    readonly match: Schema.Struct<{
        readonly kind: Schema.optionalKey<Schema.Literals<readonly ["track", "recording"]>>;
        readonly tags: Schema.optionalKey<Schema.Struct<{
            readonly mode: Schema.Literals<readonly ["any", "all", "none"]>;
            readonly tags: Schema.$Array<Schema.NonEmptyString>;
        }>>;
        readonly age: Schema.optionalKey<Schema.Struct<{
            readonly field: Schema.Literals<readonly ["created", "lastPlayed"]>;
            readonly olderThanDays: Schema.Int;
        }>>;
        readonly size: Schema.optionalKey<Schema.Struct<{
            readonly overBytes: Schema.Int;
        }>>;
        readonly showId: Schema.optionalKey<Schema.refine<Uuid<import("../../db/src/index.js").Show>, Schema.String>>;
    }>;
    readonly action: Schema.Union<readonly [Schema.Struct<{
        readonly kind: Schema.Literal<"keep">;
    }>, Schema.Struct<{
        readonly kind: Schema.Literal<"archive">;
    }>, Schema.Struct<{
        readonly kind: Schema.Literal<"delete">;
    }>]>;
}>>, Schema.toCodecJson<Schema.decodeTo<Schema.Codec<import("./errors.js").BadRequest, {
    readonly _tag: "BadRequest";
    readonly reason: "boundUnreadable" | "cursorDisagreesWithQuery" | "cursorMalformed" | "historyFileEmpty" | "notFilterable" | "notSortable" | "periodIncomplete" | "periodInverted" | "periodTooLong" | "preferenceMalformed" | "royaltyEmailNotAllowed" | "royaltyTransportNotOffered" | "royaltyTransportNotTestable" | "spanTooLong" | "unknownView" | "viewKindImmutable";
}, never, never>, Schema.$Record<Schema.String, Schema.Unknown>, never, never> | Schema.decodeTo<Schema.Codec<import("./errors.js").Forbidden, {
    readonly _tag: "Forbidden";
}, never, never>, Schema.$Record<Schema.String, Schema.Unknown>, never, never> | Schema.decodeTo<Schema.Codec<import("./errors.js").NotFound, {
    readonly _tag: "NotFound";
}, never, never>, Schema.$Record<Schema.String, Schema.Unknown>, never, never> | Schema.decodeTo<Schema.Codec<import("./errors.js").StationReadOnly, {
    readonly _tag: "StationReadOnly";
    readonly reason: string;
}, never, never>, Schema.$Record<Schema.String, Schema.Unknown>, never, never> | Schema.decodeTo<Schema.Codec<import("./errors.js").Unauthorized, {
    readonly _tag: "Unauthorized";
}, never, never>, Schema.$Record<Schema.String, Schema.Unknown>, never, never>>, never, never> | HttpApiEndpoint.HttpApiEndpoint<"dryRun", "POST", "/retention/dry-run", never, never, Schema.toCodecJson<Schema.Struct<{
    readonly rules: Schema.$Array<Schema.Struct<{
        readonly name: Schema.NonEmptyString;
        readonly match: Schema.Struct<{
            readonly kind: Schema.optionalKey<Schema.Literals<readonly ["track", "recording"]>>;
            readonly tags: Schema.optionalKey<Schema.Struct<{
                readonly mode: Schema.Literals<readonly ["any", "all", "none"]>;
                readonly tags: Schema.$Array<Schema.NonEmptyString>;
            }>>;
            readonly age: Schema.optionalKey<Schema.Struct<{
                readonly field: Schema.Literals<readonly ["created", "lastPlayed"]>;
                readonly olderThanDays: Schema.Int;
            }>>;
            readonly size: Schema.optionalKey<Schema.Struct<{
                readonly overBytes: Schema.Int;
            }>>;
            readonly showId: Schema.optionalKey<Schema.refine<Uuid<import("../../db/src/index.js").Show>, Schema.String>>;
        }>;
        readonly action: Schema.Union<readonly [Schema.Struct<{
            readonly kind: Schema.Literal<"keep">;
        }>, Schema.Struct<{
            readonly kind: Schema.Literal<"archive">;
        }>, Schema.Struct<{
            readonly kind: Schema.Literal<"delete">;
        }>]>;
        readonly priority: Schema.optionalKey<Schema.Int>;
        readonly enabled: Schema.optionalKey<Schema.Boolean>;
        readonly id: Schema.refine<Uuid<RetentionRule>, Schema.String>;
    }>>;
}>>, never, Schema.toCodecJson<Schema.Struct<{
    readonly decisions: Schema.$Array<Schema.Union<readonly [Schema.Struct<{
        readonly itemLabel: Schema.String;
        readonly outcome: Schema.Literals<readonly ["archived", "trashed", "restored", "kept", "skippedInRotation", "unmatched"]>;
        readonly ruleId: Schema.NullOr<Schema.Union<readonly [Schema.refine<Uuid<RetentionRule>, Schema.String>, Schema.Literal<"plan-tier-retention">]>>;
        readonly ruleName: Schema.NullOr<Schema.String>;
        readonly itemKind: Schema.Literal<"track">;
        readonly itemId: Schema.refine<Uuid<Track>, Schema.String>;
    }>, Schema.Struct<{
        readonly itemLabel: Schema.String;
        readonly outcome: Schema.Literals<readonly ["archived", "trashed", "restored", "kept", "skippedInRotation", "unmatched"]>;
        readonly ruleId: Schema.NullOr<Schema.Union<readonly [Schema.refine<Uuid<RetentionRule>, Schema.String>, Schema.Literal<"plan-tier-retention">]>>;
        readonly ruleName: Schema.NullOr<Schema.String>;
        readonly itemKind: Schema.Literal<"recording">;
        readonly itemId: Schema.refine<Uuid<Tape>, Schema.String>;
    }>]>>;
}>>, Schema.toCodecJson<Schema.decodeTo<Schema.Codec<import("./errors.js").BadRequest, {
    readonly _tag: "BadRequest";
    readonly reason: "boundUnreadable" | "cursorDisagreesWithQuery" | "cursorMalformed" | "historyFileEmpty" | "notFilterable" | "notSortable" | "periodIncomplete" | "periodInverted" | "periodTooLong" | "preferenceMalformed" | "royaltyEmailNotAllowed" | "royaltyTransportNotOffered" | "royaltyTransportNotTestable" | "spanTooLong" | "unknownView" | "viewKindImmutable";
}, never, never>, Schema.$Record<Schema.String, Schema.Unknown>, never, never> | Schema.decodeTo<Schema.Codec<import("./errors.js").Forbidden, {
    readonly _tag: "Forbidden";
}, never, never>, Schema.$Record<Schema.String, Schema.Unknown>, never, never> | Schema.decodeTo<Schema.Codec<import("./errors.js").NotFound, {
    readonly _tag: "NotFound";
}, never, never>, Schema.$Record<Schema.String, Schema.Unknown>, never, never> | Schema.decodeTo<Schema.Codec<import("./errors.js").StationReadOnly, {
    readonly _tag: "StationReadOnly";
    readonly reason: string;
}, never, never>, Schema.$Record<Schema.String, Schema.Unknown>, never, never> | Schema.decodeTo<Schema.Codec<import("./errors.js").Unauthorized, {
    readonly _tag: "Unauthorized";
}, never, never>, Schema.$Record<Schema.String, Schema.Unknown>, never, never>>, never, never> | HttpApiEndpoint.HttpApiEndpoint<"listRules", "GET", "/retention/rules", never, Schema.toCodecStringTree<Schema.Struct<{
    limit: Schema.optional<Schema.decodeTo<Schema.Number, Schema.String, never, never>>;
    cursor: Schema.optional<Schema.refine<import("./pagination.js").PageCursor, Schema.String>>;
    q: Schema.optional<Schema.String>;
    sort: Schema.optional<Schema.refine<readonly import("./list-resource.js").SortKey<"createdAt" | "enabled" | "name" | "priority" | "updatedAt">[], Schema.decodeTo<Schema.$Array<Schema.String>, Schema.Union<readonly [Schema.String, Schema.$Array<Schema.String>]>, never, never>>>;
    expand: Schema.optional<Schema.refine<readonly never[], Schema.decodeTo<Schema.$Array<Schema.String>, Schema.Union<readonly [Schema.String, Schema.$Array<Schema.String>]>, never, never>>>;
    fields: Schema.optional<Schema.refine<readonly ("action" | "createdAt" | "deletedAt" | "enabled" | "id" | "match" | "name" | "priority" | "stationId" | "updatedAt")[], Schema.decodeTo<Schema.$Array<Schema.String>, Schema.Union<readonly [Schema.String, Schema.$Array<Schema.String>]>, never, never>>>;
    since: Schema.optionalKey<Schema.compose<Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>, Schema.String>>;
}>>, never, never, Schema.toCodecJson<Schema.Union<readonly [Schema.Struct<{
    readonly items: Schema.$Array<Schema.Struct<{
        readonly id: Schema.refine<Uuid<RetentionRule>, Schema.String>;
    } & import("./list-resource.js").OptionalFields<{
        readonly createdAt: Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>;
        readonly updatedAt: Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>;
        readonly deletedAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>>>;
        readonly stationId: Schema.refine<Uuid<import("../../db/src/index.js").Station>, Schema.String>;
        readonly name: Schema.NonEmptyString;
        readonly priority: Schema.Int;
        readonly enabled: Schema.Boolean;
        readonly match: Schema.Struct<{
            readonly kind: Schema.optionalKey<Schema.Literals<readonly ["track", "recording"]>>;
            readonly tags: Schema.optionalKey<Schema.Struct<{
                readonly mode: Schema.Literals<readonly ["any", "all", "none"]>;
                readonly tags: Schema.$Array<Schema.NonEmptyString>;
            }>>;
            readonly age: Schema.optionalKey<Schema.Struct<{
                readonly field: Schema.Literals<readonly ["created", "lastPlayed"]>;
                readonly olderThanDays: Schema.Int;
            }>>;
            readonly size: Schema.optionalKey<Schema.Struct<{
                readonly overBytes: Schema.Int;
            }>>;
            readonly showId: Schema.optionalKey<Schema.refine<Uuid<import("../../db/src/index.js").Show>, Schema.String>>;
        }>;
        readonly action: Schema.Union<readonly [Schema.Struct<{
            readonly kind: Schema.Literal<"keep">;
        }>, Schema.Struct<{
            readonly kind: Schema.Literal<"archive">;
        }>, Schema.Struct<{
            readonly kind: Schema.Literal<"delete">;
        }>]>;
    }> & import("./list-resource.js").RelationFields<{}>>>;
    readonly nextCursor: Schema.NullOr<Schema.refine<import("./pagination.js").PageCursor, Schema.String>>;
    readonly fields: Schema.$Array<Schema.Literals<readonly ("action" | "createdAt" | "deletedAt" | "enabled" | "id" | "match" | "name" | "priority" | "stationId" | "updatedAt")[]>>;
}>, Schema.Struct<{
    readonly items: Schema.$Array<Schema.Struct<{
        readonly createdAt: Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>;
        readonly updatedAt: Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>;
        readonly deletedAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>>>;
        readonly id: Schema.refine<Uuid<RetentionRule>, Schema.String>;
        readonly stationId: Schema.refine<Uuid<import("../../db/src/index.js").Station>, Schema.String>;
        readonly name: Schema.NonEmptyString;
        readonly priority: Schema.Int;
        readonly enabled: Schema.Boolean;
        readonly match: Schema.Struct<{
            readonly kind: Schema.optionalKey<Schema.Literals<readonly ["track", "recording"]>>;
            readonly tags: Schema.optionalKey<Schema.Struct<{
                readonly mode: Schema.Literals<readonly ["any", "all", "none"]>;
                readonly tags: Schema.$Array<Schema.NonEmptyString>;
            }>>;
            readonly age: Schema.optionalKey<Schema.Struct<{
                readonly field: Schema.Literals<readonly ["created", "lastPlayed"]>;
                readonly olderThanDays: Schema.Int;
            }>>;
            readonly size: Schema.optionalKey<Schema.Struct<{
                readonly overBytes: Schema.Int;
            }>>;
            readonly showId: Schema.optionalKey<Schema.refine<Uuid<import("../../db/src/index.js").Show>, Schema.String>>;
        }>;
        readonly action: Schema.Union<readonly [Schema.Struct<{
            readonly kind: Schema.Literal<"keep">;
        }>, Schema.Struct<{
            readonly kind: Schema.Literal<"archive">;
        }>, Schema.Struct<{
            readonly kind: Schema.Literal<"delete">;
        }>]>;
    }>>;
    readonly nextCursor: Schema.NullOr<Schema.refine<import("./pagination.js").PageCursor, Schema.String>>;
}>]>>, Schema.toCodecJson<Schema.decodeTo<Schema.Codec<import("./errors.js").BadRequest, {
    readonly _tag: "BadRequest";
    readonly reason: "boundUnreadable" | "cursorDisagreesWithQuery" | "cursorMalformed" | "historyFileEmpty" | "notFilterable" | "notSortable" | "periodIncomplete" | "periodInverted" | "periodTooLong" | "preferenceMalformed" | "royaltyEmailNotAllowed" | "royaltyTransportNotOffered" | "royaltyTransportNotTestable" | "spanTooLong" | "unknownView" | "viewKindImmutable";
}, never, never>, Schema.$Record<Schema.String, Schema.Unknown>, never, never> | Schema.decodeTo<Schema.Codec<import("./errors.js").Forbidden, {
    readonly _tag: "Forbidden";
}, never, never>, Schema.$Record<Schema.String, Schema.Unknown>, never, never> | Schema.decodeTo<Schema.Codec<import("./errors.js").NotFound, {
    readonly _tag: "NotFound";
}, never, never>, Schema.$Record<Schema.String, Schema.Unknown>, never, never> | Schema.decodeTo<Schema.Codec<import("./errors.js").Unauthorized, {
    readonly _tag: "Unauthorized";
}, never, never>, Schema.$Record<Schema.String, Schema.Unknown>, never, never>>, never, never> | HttpApiEndpoint.HttpApiEndpoint<"listRuns", "GET", "/retention/runs", never, Schema.toCodecStringTree<Schema.Struct<{
    limit: Schema.optional<Schema.decodeTo<Schema.Number, Schema.String, never, never>>;
    cursor: Schema.optional<Schema.refine<import("./pagination.js").PageCursor, Schema.String>>;
    q: Schema.optional<Schema.String>;
    sort: Schema.optional<Schema.refine<readonly import("./list-resource.js").SortKey<"completedAt" | "createdAt" | "startedAt" | "status">[], Schema.decodeTo<Schema.$Array<Schema.String>, Schema.Union<readonly [Schema.String, Schema.$Array<Schema.String>]>, never, never>>>;
    expand: Schema.optional<Schema.refine<readonly never[], Schema.decodeTo<Schema.$Array<Schema.String>, Schema.Union<readonly [Schema.String, Schema.$Array<Schema.String>]>, never, never>>>;
    fields: Schema.optional<Schema.refine<readonly ("completedAt" | "createdAt" | "cursorId" | "cursorKind" | "deletedAt" | "id" | "startedAt" | "stationId" | "stats" | "status" | "updatedAt")[], Schema.decodeTo<Schema.$Array<Schema.String>, Schema.Union<readonly [Schema.String, Schema.$Array<Schema.String>]>, never, never>>>;
}>>, never, never, Schema.toCodecJson<Schema.Union<readonly [Schema.Struct<{
    readonly items: Schema.$Array<Schema.Union<readonly [Schema.Struct<{
        readonly id: Schema.refine<Uuid<import("../../db/src/index.js").RetentionRunBase>, Schema.String>;
    } & import("./list-resource.js").OptionalFields<{
        readonly createdAt: Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>;
        readonly updatedAt: Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>;
        readonly deletedAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>>>;
        readonly stationId: Schema.refine<Uuid<import("../../db/src/index.js").Station>, Schema.String>;
        readonly status: Schema.Literals<readonly ["running", "completed", "failed"]>;
        readonly startedAt: Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>;
        readonly completedAt: Schema.NullOr<Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>>;
        readonly stats: Schema.Struct<{
            readonly archived: Schema.Int;
            readonly trashed: Schema.Int;
            readonly kept: Schema.Int;
            readonly skippedInRotation: Schema.Int;
            readonly scanned: Schema.Int;
        }>;
        readonly cursorKind: Schema.Null;
        readonly cursorId: Schema.Null;
    }> & import("./list-resource.js").RelationFields<{}>>, Schema.Struct<{
        readonly id: Schema.refine<Uuid<import("../../db/src/index.js").RetentionRunBase>, Schema.String>;
    } & import("./list-resource.js").OptionalFields<{
        readonly createdAt: Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>;
        readonly updatedAt: Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>;
        readonly deletedAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>>>;
        readonly stationId: Schema.refine<Uuid<import("../../db/src/index.js").Station>, Schema.String>;
        readonly status: Schema.Literals<readonly ["running", "completed", "failed"]>;
        readonly startedAt: Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>;
        readonly completedAt: Schema.NullOr<Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>>;
        readonly stats: Schema.Struct<{
            readonly archived: Schema.Int;
            readonly trashed: Schema.Int;
            readonly kept: Schema.Int;
            readonly skippedInRotation: Schema.Int;
            readonly scanned: Schema.Int;
        }>;
        readonly cursorKind: Schema.Literal<"track">;
        readonly cursorId: Schema.NullOr<Schema.refine<Uuid<Track>, Schema.String>>;
    }> & import("./list-resource.js").RelationFields<{}>>, Schema.Struct<{
        readonly id: Schema.refine<Uuid<import("../../db/src/index.js").RetentionRunBase>, Schema.String>;
    } & import("./list-resource.js").OptionalFields<{
        readonly createdAt: Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>;
        readonly updatedAt: Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>;
        readonly deletedAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>>>;
        readonly stationId: Schema.refine<Uuid<import("../../db/src/index.js").Station>, Schema.String>;
        readonly status: Schema.Literals<readonly ["running", "completed", "failed"]>;
        readonly startedAt: Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>;
        readonly completedAt: Schema.NullOr<Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>>;
        readonly stats: Schema.Struct<{
            readonly archived: Schema.Int;
            readonly trashed: Schema.Int;
            readonly kept: Schema.Int;
            readonly skippedInRotation: Schema.Int;
            readonly scanned: Schema.Int;
        }>;
        readonly cursorKind: Schema.Literal<"recording">;
        readonly cursorId: Schema.NullOr<Schema.refine<Uuid<Tape>, Schema.String>>;
    }> & import("./list-resource.js").RelationFields<{}>>]>>;
    readonly nextCursor: Schema.NullOr<Schema.refine<import("./pagination.js").PageCursor, Schema.String>>;
    readonly fields: Schema.$Array<Schema.Literals<readonly ("completedAt" | "createdAt" | "cursorId" | "cursorKind" | "deletedAt" | "id" | "startedAt" | "stationId" | "stats" | "status" | "updatedAt")[]>>;
}>, Schema.Struct<{
    readonly items: Schema.$Array<Schema.Union<readonly [Schema.Struct<{
        readonly createdAt: Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>;
        readonly updatedAt: Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>;
        readonly deletedAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>>>;
        readonly id: Schema.refine<Uuid<import("../../db/src/index.js").RetentionRunBase>, Schema.String>;
        readonly stationId: Schema.refine<Uuid<import("../../db/src/index.js").Station>, Schema.String>;
        readonly status: Schema.Literals<readonly ["running", "completed", "failed"]>;
        readonly startedAt: Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>;
        readonly completedAt: Schema.NullOr<Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>>;
        readonly stats: Schema.Struct<{
            readonly archived: Schema.Int;
            readonly trashed: Schema.Int;
            readonly kept: Schema.Int;
            readonly skippedInRotation: Schema.Int;
            readonly scanned: Schema.Int;
        }>;
        readonly cursorKind: Schema.Null;
        readonly cursorId: Schema.Null;
    }>, Schema.Struct<{
        readonly createdAt: Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>;
        readonly updatedAt: Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>;
        readonly deletedAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>>>;
        readonly id: Schema.refine<Uuid<import("../../db/src/index.js").RetentionRunBase>, Schema.String>;
        readonly stationId: Schema.refine<Uuid<import("../../db/src/index.js").Station>, Schema.String>;
        readonly status: Schema.Literals<readonly ["running", "completed", "failed"]>;
        readonly startedAt: Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>;
        readonly completedAt: Schema.NullOr<Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>>;
        readonly stats: Schema.Struct<{
            readonly archived: Schema.Int;
            readonly trashed: Schema.Int;
            readonly kept: Schema.Int;
            readonly skippedInRotation: Schema.Int;
            readonly scanned: Schema.Int;
        }>;
        readonly cursorKind: Schema.Literal<"track">;
        readonly cursorId: Schema.NullOr<Schema.refine<Uuid<Track>, Schema.String>>;
    }>, Schema.Struct<{
        readonly createdAt: Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>;
        readonly updatedAt: Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>;
        readonly deletedAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>>>;
        readonly id: Schema.refine<Uuid<import("../../db/src/index.js").RetentionRunBase>, Schema.String>;
        readonly stationId: Schema.refine<Uuid<import("../../db/src/index.js").Station>, Schema.String>;
        readonly status: Schema.Literals<readonly ["running", "completed", "failed"]>;
        readonly startedAt: Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>;
        readonly completedAt: Schema.NullOr<Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>>;
        readonly stats: Schema.Struct<{
            readonly archived: Schema.Int;
            readonly trashed: Schema.Int;
            readonly kept: Schema.Int;
            readonly skippedInRotation: Schema.Int;
            readonly scanned: Schema.Int;
        }>;
        readonly cursorKind: Schema.Literal<"recording">;
        readonly cursorId: Schema.NullOr<Schema.refine<Uuid<Tape>, Schema.String>>;
    }>]>>;
    readonly nextCursor: Schema.NullOr<Schema.refine<import("./pagination.js").PageCursor, Schema.String>>;
}>]>>, Schema.toCodecJson<Schema.decodeTo<Schema.Codec<import("./errors.js").BadRequest, {
    readonly _tag: "BadRequest";
    readonly reason: "boundUnreadable" | "cursorDisagreesWithQuery" | "cursorMalformed" | "historyFileEmpty" | "notFilterable" | "notSortable" | "periodIncomplete" | "periodInverted" | "periodTooLong" | "preferenceMalformed" | "royaltyEmailNotAllowed" | "royaltyTransportNotOffered" | "royaltyTransportNotTestable" | "spanTooLong" | "unknownView" | "viewKindImmutable";
}, never, never>, Schema.$Record<Schema.String, Schema.Unknown>, never, never> | Schema.decodeTo<Schema.Codec<import("./errors.js").Forbidden, {
    readonly _tag: "Forbidden";
}, never, never>, Schema.$Record<Schema.String, Schema.Unknown>, never, never> | Schema.decodeTo<Schema.Codec<import("./errors.js").NotFound, {
    readonly _tag: "NotFound";
}, never, never>, Schema.$Record<Schema.String, Schema.Unknown>, never, never> | Schema.decodeTo<Schema.Codec<import("./errors.js").Unauthorized, {
    readonly _tag: "Unauthorized";
}, never, never>, Schema.$Record<Schema.String, Schema.Unknown>, never, never>>, never, never> | HttpApiEndpoint.HttpApiEndpoint<"removeRule", "DELETE", "/retention/rules/:ruleId", Schema.toCodecStringTree<Schema.Struct<{
    ruleId: Schema.refine<Uuid<RetentionRule>, Schema.String>;
}>>, never, never, never, Schema.toCodecJson<HttpApiSchema.NoContent>, Schema.toCodecJson<Schema.decodeTo<Schema.Codec<import("./errors.js").Forbidden, {
    readonly _tag: "Forbidden";
}, never, never>, Schema.$Record<Schema.String, Schema.Unknown>, never, never> | Schema.decodeTo<Schema.Codec<import("./errors.js").NotFound, {
    readonly _tag: "NotFound";
}, never, never>, Schema.$Record<Schema.String, Schema.Unknown>, never, never> | Schema.decodeTo<Schema.Codec<import("./errors.js").StationReadOnly, {
    readonly _tag: "StationReadOnly";
    readonly reason: string;
}, never, never>, Schema.$Record<Schema.String, Schema.Unknown>, never, never> | Schema.decodeTo<Schema.Codec<import("./errors.js").Unauthorized, {
    readonly _tag: "Unauthorized";
}, never, never>, Schema.$Record<Schema.String, Schema.Unknown>, never, never>>, never, never> | HttpApiEndpoint.HttpApiEndpoint<"restore", "POST", "/retention/trash/:kind/:itemId/restore", Schema.toCodecStringTree<Schema.Union<readonly [Schema.Struct<{
    readonly kind: Schema.Literal<"track">;
    readonly itemId: Schema.refine<Uuid<Track>, Schema.String>;
}>, Schema.Struct<{
    readonly kind: Schema.Literal<"recording">;
    readonly itemId: Schema.refine<Uuid<Tape>, Schema.String>;
}>]>>, never, never, never, Schema.toCodecJson<HttpApiSchema.NoContent>, Schema.toCodecJson<Schema.decodeTo<Schema.Codec<import("./errors.js").Conflict, {
    readonly _tag: "Conflict";
    readonly reason: "audienceImportChanged" | "audiencePlatformOverlaps" | "builtInRoleImmutable" | "historyImportNotApplied" | "historyImportNotInReview" | "historyImportRunning" | "historyImportUnanswered" | "importFileMalformed" | "importRunOpen" | "lastOwner" | "noAudioToSegment" | "oauthClientRegistrationRefused" | "playNotMatched" | "retentionItemPurged" | "roleInUse" | "roleNameTaken" | "royaltyImportRunning" | "royaltyPeriodAlreadyFiled" | "royaltySurveyRunning" | "royaltyTransitionRefused" | "secretAlreadyIssued" | "sourceKeyExists" | "tokenExpired" | "trackNotMatched" | "viewSlugTaken";
}, never, never>, Schema.$Record<Schema.String, Schema.Unknown>, never, never> | Schema.decodeTo<Schema.Codec<import("./errors.js").Forbidden, {
    readonly _tag: "Forbidden";
}, never, never>, Schema.$Record<Schema.String, Schema.Unknown>, never, never> | Schema.decodeTo<Schema.Codec<import("./errors.js").NotFound, {
    readonly _tag: "NotFound";
}, never, never>, Schema.$Record<Schema.String, Schema.Unknown>, never, never> | Schema.decodeTo<Schema.Codec<import("./errors.js").StationReadOnly, {
    readonly _tag: "StationReadOnly";
    readonly reason: string;
}, never, never>, Schema.$Record<Schema.String, Schema.Unknown>, never, never> | Schema.decodeTo<Schema.Codec<import("./errors.js").Unauthorized, {
    readonly _tag: "Unauthorized";
}, never, never>, Schema.$Record<Schema.String, Schema.Unknown>, never, never>>, never, never> | HttpApiEndpoint.HttpApiEndpoint<"trash", "GET", "/retention/trash", never, Schema.toCodecStringTree<Schema.Struct<{
    limit: Schema.optional<Schema.decodeTo<Schema.Number, Schema.String, never, never>>;
    cursor: Schema.optional<Schema.refine<import("./pagination.js").PageCursor, Schema.String>>;
    q: Schema.optional<Schema.String>;
    sort: Schema.optional<Schema.refine<readonly import("./list-resource.js").SortKey<"bytes" | "deletedAt" | "kind" | "purgeAt" | "title">[], Schema.decodeTo<Schema.$Array<Schema.String>, Schema.Union<readonly [Schema.String, Schema.$Array<Schema.String>]>, never, never>>>;
    expand: Schema.optional<Schema.refine<readonly never[], Schema.decodeTo<Schema.$Array<Schema.String>, Schema.Union<readonly [Schema.String, Schema.$Array<Schema.String>]>, never, never>>>;
    fields: Schema.optional<Schema.refine<readonly ("bytes" | "deletedAt" | "id" | "kind" | "purgeAt" | "title")[], Schema.decodeTo<Schema.$Array<Schema.String>, Schema.Union<readonly [Schema.String, Schema.$Array<Schema.String>]>, never, never>>>;
}>>, never, never, Schema.toCodecJson<Schema.Union<readonly [Schema.Struct<{
    readonly items: Schema.$Array<Schema.Union<readonly [Schema.Struct<{
        readonly id: Schema.refine<Uuid<Track>, Schema.String>;
    } & import("./list-resource.js").OptionalFields<{
        readonly title: Schema.NonEmptyString;
        readonly bytes: Schema.NullOr<Schema.Int>;
        readonly deletedAt: Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>;
        readonly purgeAt: Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>;
        readonly kind: Schema.Literal<"track">;
    }> & import("./list-resource.js").RelationFields<{}>>, Schema.Struct<{
        readonly id: Schema.refine<Uuid<Tape>, Schema.String>;
    } & import("./list-resource.js").OptionalFields<{
        readonly title: Schema.NonEmptyString;
        readonly bytes: Schema.NullOr<Schema.Int>;
        readonly deletedAt: Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>;
        readonly purgeAt: Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>;
        readonly kind: Schema.Literal<"recording">;
    }> & import("./list-resource.js").RelationFields<{}>>]>>;
    readonly nextCursor: Schema.NullOr<Schema.refine<import("./pagination.js").PageCursor, Schema.String>>;
    readonly fields: Schema.$Array<Schema.Literals<readonly ("bytes" | "deletedAt" | "id" | "kind" | "purgeAt" | "title")[]>>;
}>, Schema.Struct<{
    readonly items: Schema.$Array<Schema.Union<readonly [Schema.Struct<{
        readonly title: Schema.NonEmptyString;
        readonly bytes: Schema.NullOr<Schema.Int>;
        readonly deletedAt: Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>;
        readonly purgeAt: Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>;
        readonly kind: Schema.Literal<"track">;
        readonly id: Schema.refine<Uuid<Track>, Schema.String>;
    }>, Schema.Struct<{
        readonly title: Schema.NonEmptyString;
        readonly bytes: Schema.NullOr<Schema.Int>;
        readonly deletedAt: Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>;
        readonly purgeAt: Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>;
        readonly kind: Schema.Literal<"recording">;
        readonly id: Schema.refine<Uuid<Tape>, Schema.String>;
    }>]>>;
    readonly nextCursor: Schema.NullOr<Schema.refine<import("./pagination.js").PageCursor, Schema.String>>;
}>]>>, Schema.toCodecJson<Schema.decodeTo<Schema.Codec<import("./errors.js").BadRequest, {
    readonly _tag: "BadRequest";
    readonly reason: "boundUnreadable" | "cursorDisagreesWithQuery" | "cursorMalformed" | "historyFileEmpty" | "notFilterable" | "notSortable" | "periodIncomplete" | "periodInverted" | "periodTooLong" | "preferenceMalformed" | "royaltyEmailNotAllowed" | "royaltyTransportNotOffered" | "royaltyTransportNotTestable" | "spanTooLong" | "unknownView" | "viewKindImmutable";
}, never, never>, Schema.$Record<Schema.String, Schema.Unknown>, never, never> | Schema.decodeTo<Schema.Codec<import("./errors.js").Forbidden, {
    readonly _tag: "Forbidden";
}, never, never>, Schema.$Record<Schema.String, Schema.Unknown>, never, never> | Schema.decodeTo<Schema.Codec<import("./errors.js").NotFound, {
    readonly _tag: "NotFound";
}, never, never>, Schema.$Record<Schema.String, Schema.Unknown>, never, never> | Schema.decodeTo<Schema.Codec<import("./errors.js").Unauthorized, {
    readonly _tag: "Unauthorized";
}, never, never>, Schema.$Record<Schema.String, Schema.Unknown>, never, never>>, never, never> | HttpApiEndpoint.HttpApiEndpoint<"updateRule", "PATCH", "/retention/rules/:ruleId", Schema.toCodecStringTree<Schema.Struct<{
    ruleId: Schema.refine<Uuid<RetentionRule>, Schema.String>;
}>>, never, Schema.toCodecJson<Schema.Struct<{
    readonly name: Schema.optionalKey<Schema.NonEmptyString>;
    readonly match: Schema.optionalKey<Schema.Struct<{
        readonly kind: Schema.optionalKey<Schema.Literals<readonly ["track", "recording"]>>;
        readonly tags: Schema.optionalKey<Schema.Struct<{
            readonly mode: Schema.Literals<readonly ["any", "all", "none"]>;
            readonly tags: Schema.$Array<Schema.NonEmptyString>;
        }>>;
        readonly age: Schema.optionalKey<Schema.Struct<{
            readonly field: Schema.Literals<readonly ["created", "lastPlayed"]>;
            readonly olderThanDays: Schema.Int;
        }>>;
        readonly size: Schema.optionalKey<Schema.Struct<{
            readonly overBytes: Schema.Int;
        }>>;
        readonly showId: Schema.optionalKey<Schema.refine<Uuid<import("../../db/src/index.js").Show>, Schema.String>>;
    }>>;
    readonly action: Schema.optionalKey<Schema.Union<readonly [Schema.Struct<{
        readonly kind: Schema.Literal<"keep">;
    }>, Schema.Struct<{
        readonly kind: Schema.Literal<"archive">;
    }>, Schema.Struct<{
        readonly kind: Schema.Literal<"delete">;
    }>]>>;
    readonly priority: Schema.optionalKey<Schema.optionalKey<Schema.Int>>;
    readonly enabled: Schema.optionalKey<Schema.optionalKey<Schema.Boolean>>;
}>>, never, Schema.toCodecJson<Schema.Struct<{
    readonly createdAt: Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>;
    readonly updatedAt: Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>;
    readonly deletedAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>>>;
    readonly id: Schema.refine<Uuid<RetentionRule>, Schema.String>;
    readonly stationId: Schema.refine<Uuid<import("../../db/src/index.js").Station>, Schema.String>;
    readonly name: Schema.NonEmptyString;
    readonly priority: Schema.Int;
    readonly enabled: Schema.Boolean;
    readonly match: Schema.Struct<{
        readonly kind: Schema.optionalKey<Schema.Literals<readonly ["track", "recording"]>>;
        readonly tags: Schema.optionalKey<Schema.Struct<{
            readonly mode: Schema.Literals<readonly ["any", "all", "none"]>;
            readonly tags: Schema.$Array<Schema.NonEmptyString>;
        }>>;
        readonly age: Schema.optionalKey<Schema.Struct<{
            readonly field: Schema.Literals<readonly ["created", "lastPlayed"]>;
            readonly olderThanDays: Schema.Int;
        }>>;
        readonly size: Schema.optionalKey<Schema.Struct<{
            readonly overBytes: Schema.Int;
        }>>;
        readonly showId: Schema.optionalKey<Schema.refine<Uuid<import("../../db/src/index.js").Show>, Schema.String>>;
    }>;
    readonly action: Schema.Union<readonly [Schema.Struct<{
        readonly kind: Schema.Literal<"keep">;
    }>, Schema.Struct<{
        readonly kind: Schema.Literal<"archive">;
    }>, Schema.Struct<{
        readonly kind: Schema.Literal<"delete">;
    }>]>;
}>>, Schema.toCodecJson<Schema.decodeTo<Schema.Codec<import("./errors.js").BadRequest, {
    readonly _tag: "BadRequest";
    readonly reason: "boundUnreadable" | "cursorDisagreesWithQuery" | "cursorMalformed" | "historyFileEmpty" | "notFilterable" | "notSortable" | "periodIncomplete" | "periodInverted" | "periodTooLong" | "preferenceMalformed" | "royaltyEmailNotAllowed" | "royaltyTransportNotOffered" | "royaltyTransportNotTestable" | "spanTooLong" | "unknownView" | "viewKindImmutable";
}, never, never>, Schema.$Record<Schema.String, Schema.Unknown>, never, never> | Schema.decodeTo<Schema.Codec<import("./errors.js").Conflict, {
    readonly _tag: "Conflict";
    readonly reason: "audienceImportChanged" | "audiencePlatformOverlaps" | "builtInRoleImmutable" | "historyImportNotApplied" | "historyImportNotInReview" | "historyImportRunning" | "historyImportUnanswered" | "importFileMalformed" | "importRunOpen" | "lastOwner" | "noAudioToSegment" | "oauthClientRegistrationRefused" | "playNotMatched" | "retentionItemPurged" | "roleInUse" | "roleNameTaken" | "royaltyImportRunning" | "royaltyPeriodAlreadyFiled" | "royaltySurveyRunning" | "royaltyTransitionRefused" | "secretAlreadyIssued" | "sourceKeyExists" | "tokenExpired" | "trackNotMatched" | "viewSlugTaken";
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
