import { type AudienceImport } from '../../db/src/index.js';
import { Timestamp, Uuid } from '../../types/src/index.js';
import { Schema } from 'effect';
import { HttpApiEndpoint, HttpApiGroup } from 'effect/unstable/httpapi';
declare const audienceQuestionSchema: Schema.Union<readonly [Schema.Struct<{
    readonly kind: Schema.Literal<"column">;
    readonly role: Schema.Literals<readonly ["at", "listeners"]>;
}>, Schema.Struct<{
    readonly kind: Schema.Literal<"dateOrder">;
    readonly sample: Schema.String;
    readonly suggested: Schema.Literals<readonly ["monthFirst", "dayFirst"]>;
}>, Schema.Struct<{
    readonly kind: Schema.Literal<"timeZone">;
    readonly sample: Schema.String;
}>, Schema.Struct<{
    readonly kind: Schema.Literal<"platform">;
}>, Schema.Struct<{
    readonly kind: Schema.Literal<"alwaysOn">;
    readonly group: Schema.NullOr<Schema.String>;
}>, Schema.Struct<{
    readonly kind: Schema.Literal<"missingRows">;
}>]>;
export type AudienceQuestionWire = typeof audienceQuestionSchema.Type;
export declare const audienceReviewSchema: Schema.Struct<{
    readonly audienceImport: Schema.Struct<{
        readonly createdAt: Schema.refine<Timestamp, Schema.String>;
        readonly updatedAt: Schema.refine<Timestamp, Schema.String>;
        readonly deletedAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<Timestamp, Schema.String>>>;
        readonly id: Schema.refine<Uuid<AudienceImport>, Schema.String>;
        readonly stationId: Schema.refine<Uuid<import("../../db/src/index.js").Station>, Schema.String>;
        readonly filename: Schema.NonEmptyString;
        readonly bodyKey: Schema.refine<import("../../types/src/index.js").ObjectKey, Schema.NonEmptyString>;
        readonly platform: Schema.String;
        readonly status: Schema.Literals<readonly ["review", "applied", "undone"]>;
        readonly mapping: Schema.Struct<{
            readonly columns: Schema.Struct<{
                readonly at: Schema.optionalKey<Schema.Int>;
                readonly average: Schema.optionalKey<Schema.Int>;
                readonly peak: Schema.optionalKey<Schema.Int>;
                readonly seconds: Schema.optionalKey<Schema.Int>;
                readonly group: Schema.optionalKey<Schema.Int>;
            }>;
            readonly timeZone: Schema.NullOr<Schema.refine<import("../../db/src/index.js").TimeZone, Schema.String>>;
            readonly dateOrder: Schema.optionalKey<Schema.Literals<readonly ["monthFirst", "dayFirst"]>>;
        }>;
        readonly decisions: Schema.$Array<Schema.Struct<{
            readonly group: Schema.NullOr<Schema.String>;
            readonly include: Schema.Boolean;
        }>>;
        readonly missingMeans: Schema.optionalKey<Schema.NullishOr<Schema.Literals<readonly ["nobody", "unknown"]>>>;
        readonly coversFrom: Schema.optionalKey<Schema.NullishOr<Schema.refine<Timestamp, Schema.String>>>;
        readonly coversTo: Schema.optionalKey<Schema.NullishOr<Schema.refine<Timestamp, Schema.String>>>;
        readonly appliedAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<Timestamp, Schema.String>>>;
        readonly countedAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<Timestamp, Schema.String>>>;
        readonly countFailedAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<Timestamp, Schema.String>>>;
        readonly countedKey: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").ObjectKey, Schema.NonEmptyString>>>;
        readonly undoneAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<Timestamp, Schema.String>>>;
    }>;
    readonly header: Schema.$Array<Schema.String>;
    readonly questions: Schema.$Array<Schema.Union<readonly [Schema.Struct<{
        readonly kind: Schema.Literal<"column">;
        readonly role: Schema.Literals<readonly ["at", "listeners"]>;
    }>, Schema.Struct<{
        readonly kind: Schema.Literal<"dateOrder">;
        readonly sample: Schema.String;
        readonly suggested: Schema.Literals<readonly ["monthFirst", "dayFirst"]>;
    }>, Schema.Struct<{
        readonly kind: Schema.Literal<"timeZone">;
        readonly sample: Schema.String;
    }>, Schema.Struct<{
        readonly kind: Schema.Literal<"platform">;
    }>, Schema.Struct<{
        readonly kind: Schema.Literal<"alwaysOn">;
        readonly group: Schema.NullOr<Schema.String>;
    }>, Schema.Struct<{
        readonly kind: Schema.Literal<"missingRows">;
    }>]>>;
    readonly ready: Schema.Boolean;
    readonly from: Schema.optionalKey<Schema.NullishOr<Schema.refine<Timestamp, Schema.String>>>;
    readonly to: Schema.optionalKey<Schema.NullishOr<Schema.refine<Timestamp, Schema.String>>>;
    readonly bucketSeconds: Schema.Number;
    readonly buckets: Schema.Int;
    readonly missingBuckets: Schema.Int;
    readonly unreadable: Schema.Int;
    readonly repeated: Schema.Int;
    readonly alwaysOn: Schema.$Array<Schema.Struct<{
        readonly group: Schema.NullOr<Schema.String>;
        readonly connections: Schema.Int;
        readonly present: Schema.Int;
        readonly buckets: Schema.Int;
        readonly listenerHours: Schema.Number;
        readonly include: Schema.NullOr<Schema.Boolean>;
    }>>;
    readonly listenerHours: Schema.Number;
    readonly countedListenerHours: Schema.Number;
    readonly addsTo: Schema.$Array<Schema.String>;
    readonly plays: Schema.Int;
}>;
export type AudienceReviewWire = typeof audienceReviewSchema.Type;
export declare const audienceImportsResource: {
    name: string;
    item: Schema.Struct<{
        readonly createdAt: Schema.refine<Timestamp, Schema.String>;
        readonly updatedAt: Schema.refine<Timestamp, Schema.String>;
        readonly deletedAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<Timestamp, Schema.String>>>;
        readonly id: Schema.refine<Uuid<AudienceImport>, Schema.String>;
        readonly stationId: Schema.refine<Uuid<import("../../db/src/index.js").Station>, Schema.String>;
        readonly filename: Schema.NonEmptyString;
        readonly bodyKey: Schema.refine<import("../../types/src/index.js").ObjectKey, Schema.NonEmptyString>;
        readonly platform: Schema.String;
        readonly status: Schema.Literals<readonly ["review", "applied", "undone"]>;
        readonly mapping: Schema.Struct<{
            readonly columns: Schema.Struct<{
                readonly at: Schema.optionalKey<Schema.Int>;
                readonly average: Schema.optionalKey<Schema.Int>;
                readonly peak: Schema.optionalKey<Schema.Int>;
                readonly seconds: Schema.optionalKey<Schema.Int>;
                readonly group: Schema.optionalKey<Schema.Int>;
            }>;
            readonly timeZone: Schema.NullOr<Schema.refine<import("../../db/src/index.js").TimeZone, Schema.String>>;
            readonly dateOrder: Schema.optionalKey<Schema.Literals<readonly ["monthFirst", "dayFirst"]>>;
        }>;
        readonly decisions: Schema.$Array<Schema.Struct<{
            readonly group: Schema.NullOr<Schema.String>;
            readonly include: Schema.Boolean;
        }>>;
        readonly missingMeans: Schema.optionalKey<Schema.NullishOr<Schema.Literals<readonly ["nobody", "unknown"]>>>;
        readonly coversFrom: Schema.optionalKey<Schema.NullishOr<Schema.refine<Timestamp, Schema.String>>>;
        readonly coversTo: Schema.optionalKey<Schema.NullishOr<Schema.refine<Timestamp, Schema.String>>>;
        readonly appliedAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<Timestamp, Schema.String>>>;
        readonly countedAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<Timestamp, Schema.String>>>;
        readonly countFailedAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<Timestamp, Schema.String>>>;
        readonly countedKey: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").ObjectKey, Schema.NonEmptyString>>>;
        readonly undoneAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<Timestamp, Schema.String>>>;
    }>;
    key: "id";
    sortable: readonly ["createdAt", "updatedAt"];
    relations: {};
    fields: readonly ("appliedAt" | "bodyKey" | "countFailedAt" | "countedAt" | "countedKey" | "coversFrom" | "coversTo" | "createdAt" | "decisions" | "deletedAt" | "filename" | "id" | "mapping" | "missingMeans" | "platform" | "stationId" | "status" | "undoneAt" | "updatedAt")[];
    full: Schema.Struct<{
        readonly createdAt: Schema.refine<Timestamp, Schema.String>;
        readonly updatedAt: Schema.refine<Timestamp, Schema.String>;
        readonly deletedAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<Timestamp, Schema.String>>>;
        readonly id: Schema.refine<Uuid<AudienceImport>, Schema.String>;
        readonly stationId: Schema.refine<Uuid<import("../../db/src/index.js").Station>, Schema.String>;
        readonly filename: Schema.NonEmptyString;
        readonly bodyKey: Schema.refine<import("../../types/src/index.js").ObjectKey, Schema.NonEmptyString>;
        readonly platform: Schema.String;
        readonly status: Schema.Literals<readonly ["review", "applied", "undone"]>;
        readonly mapping: Schema.Struct<{
            readonly columns: Schema.Struct<{
                readonly at: Schema.optionalKey<Schema.Int>;
                readonly average: Schema.optionalKey<Schema.Int>;
                readonly peak: Schema.optionalKey<Schema.Int>;
                readonly seconds: Schema.optionalKey<Schema.Int>;
                readonly group: Schema.optionalKey<Schema.Int>;
            }>;
            readonly timeZone: Schema.NullOr<Schema.refine<import("../../db/src/index.js").TimeZone, Schema.String>>;
            readonly dateOrder: Schema.optionalKey<Schema.Literals<readonly ["monthFirst", "dayFirst"]>>;
        }>;
        readonly decisions: Schema.$Array<Schema.Struct<{
            readonly group: Schema.NullOr<Schema.String>;
            readonly include: Schema.Boolean;
        }>>;
        readonly missingMeans: Schema.optionalKey<Schema.NullishOr<Schema.Literals<readonly ["nobody", "unknown"]>>>;
        readonly coversFrom: Schema.optionalKey<Schema.NullishOr<Schema.refine<Timestamp, Schema.String>>>;
        readonly coversTo: Schema.optionalKey<Schema.NullishOr<Schema.refine<Timestamp, Schema.String>>>;
        readonly appliedAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<Timestamp, Schema.String>>>;
        readonly countedAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<Timestamp, Schema.String>>>;
        readonly countFailedAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<Timestamp, Schema.String>>>;
        readonly countedKey: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").ObjectKey, Schema.NonEmptyString>>>;
        readonly undoneAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<Timestamp, Schema.String>>>;
    }>;
    projected: Schema.Struct<{
        readonly id: Schema.refine<Uuid<AudienceImport>, Schema.String>;
    } & import("./list-resource.js").OptionalFields<{
        readonly createdAt: Schema.refine<Timestamp, Schema.String>;
        readonly updatedAt: Schema.refine<Timestamp, Schema.String>;
        readonly deletedAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<Timestamp, Schema.String>>>;
        readonly stationId: Schema.refine<Uuid<import("../../db/src/index.js").Station>, Schema.String>;
        readonly filename: Schema.NonEmptyString;
        readonly bodyKey: Schema.refine<import("../../types/src/index.js").ObjectKey, Schema.NonEmptyString>;
        readonly platform: Schema.String;
        readonly status: Schema.Literals<readonly ["review", "applied", "undone"]>;
        readonly mapping: Schema.Struct<{
            readonly columns: Schema.Struct<{
                readonly at: Schema.optionalKey<Schema.Int>;
                readonly average: Schema.optionalKey<Schema.Int>;
                readonly peak: Schema.optionalKey<Schema.Int>;
                readonly seconds: Schema.optionalKey<Schema.Int>;
                readonly group: Schema.optionalKey<Schema.Int>;
            }>;
            readonly timeZone: Schema.NullOr<Schema.refine<import("../../db/src/index.js").TimeZone, Schema.String>>;
            readonly dateOrder: Schema.optionalKey<Schema.Literals<readonly ["monthFirst", "dayFirst"]>>;
        }>;
        readonly decisions: Schema.$Array<Schema.Struct<{
            readonly group: Schema.NullOr<Schema.String>;
            readonly include: Schema.Boolean;
        }>>;
        readonly missingMeans: Schema.optionalKey<Schema.NullishOr<Schema.Literals<readonly ["nobody", "unknown"]>>>;
        readonly coversFrom: Schema.optionalKey<Schema.NullishOr<Schema.refine<Timestamp, Schema.String>>>;
        readonly coversTo: Schema.optionalKey<Schema.NullishOr<Schema.refine<Timestamp, Schema.String>>>;
        readonly appliedAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<Timestamp, Schema.String>>>;
        readonly countedAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<Timestamp, Schema.String>>>;
        readonly countFailedAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<Timestamp, Schema.String>>>;
        readonly countedKey: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").ObjectKey, Schema.NonEmptyString>>>;
        readonly undoneAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<Timestamp, Schema.String>>>;
    }> & import("./list-resource.js").RelationFields<{}>>;
    listQuery: {
        sort: Schema.optional<Schema.refine<readonly import("./list-resource.js").SortKey<"createdAt" | "updatedAt">[], Schema.decodeTo<Schema.$Array<Schema.String>, Schema.Union<readonly [Schema.String, Schema.$Array<Schema.String>]>, never, never>>>;
        expand: Schema.optional<Schema.refine<readonly never[], Schema.decodeTo<Schema.$Array<Schema.String>, Schema.Union<readonly [Schema.String, Schema.$Array<Schema.String>]>, never, never>>>;
        fields: Schema.optional<Schema.refine<readonly ("appliedAt" | "bodyKey" | "countFailedAt" | "countedAt" | "countedKey" | "coversFrom" | "coversTo" | "createdAt" | "decisions" | "deletedAt" | "filename" | "id" | "mapping" | "missingMeans" | "platform" | "stationId" | "status" | "undoneAt" | "updatedAt")[], Schema.decodeTo<Schema.$Array<Schema.String>, Schema.Union<readonly [Schema.String, Schema.$Array<Schema.String>]>, never, never>>>;
    };
    extras: {
        sortable: readonly ["createdAt", "updatedAt"];
        expandable: never[];
        selectable: readonly ("appliedAt" | "bodyKey" | "countFailedAt" | "countedAt" | "countedKey" | "coversFrom" | "coversTo" | "createdAt" | "decisions" | "deletedAt" | "filename" | "id" | "mapping" | "missingMeans" | "platform" | "stationId" | "status" | "undoneAt" | "updatedAt")[];
    };
    query: {
        limit: Schema.optional<Schema.decodeTo<Schema.Number, Schema.String, never, never>>;
        cursor: Schema.optional<Schema.refine<import("../../types/src/index.js").PageCursor, Schema.String>>;
        q: Schema.optional<Schema.String>;
        sort: Schema.optional<Schema.refine<readonly import("./list-resource.js").SortKey<"createdAt" | "updatedAt">[], Schema.decodeTo<Schema.$Array<Schema.String>, Schema.Union<readonly [Schema.String, Schema.$Array<Schema.String>]>, never, never>>>;
        expand: Schema.optional<Schema.refine<readonly never[], Schema.decodeTo<Schema.$Array<Schema.String>, Schema.Union<readonly [Schema.String, Schema.$Array<Schema.String>]>, never, never>>>;
        fields: Schema.optional<Schema.refine<readonly ("appliedAt" | "bodyKey" | "countFailedAt" | "countedAt" | "countedKey" | "coversFrom" | "coversTo" | "createdAt" | "decisions" | "deletedAt" | "filename" | "id" | "mapping" | "missingMeans" | "platform" | "stationId" | "status" | "undoneAt" | "updatedAt")[], Schema.decodeTo<Schema.$Array<Schema.String>, Schema.Union<readonly [Schema.String, Schema.$Array<Schema.String>]>, never, never>>>;
    };
    success: Schema.Union<readonly [Schema.Struct<{
        readonly items: Schema.$Array<Schema.Struct<{
            readonly id: Schema.refine<Uuid<AudienceImport>, Schema.String>;
        } & import("./list-resource.js").OptionalFields<{
            readonly createdAt: Schema.refine<Timestamp, Schema.String>;
            readonly updatedAt: Schema.refine<Timestamp, Schema.String>;
            readonly deletedAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<Timestamp, Schema.String>>>;
            readonly stationId: Schema.refine<Uuid<import("../../db/src/index.js").Station>, Schema.String>;
            readonly filename: Schema.NonEmptyString;
            readonly bodyKey: Schema.refine<import("../../types/src/index.js").ObjectKey, Schema.NonEmptyString>;
            readonly platform: Schema.String;
            readonly status: Schema.Literals<readonly ["review", "applied", "undone"]>;
            readonly mapping: Schema.Struct<{
                readonly columns: Schema.Struct<{
                    readonly at: Schema.optionalKey<Schema.Int>;
                    readonly average: Schema.optionalKey<Schema.Int>;
                    readonly peak: Schema.optionalKey<Schema.Int>;
                    readonly seconds: Schema.optionalKey<Schema.Int>;
                    readonly group: Schema.optionalKey<Schema.Int>;
                }>;
                readonly timeZone: Schema.NullOr<Schema.refine<import("../../db/src/index.js").TimeZone, Schema.String>>;
                readonly dateOrder: Schema.optionalKey<Schema.Literals<readonly ["monthFirst", "dayFirst"]>>;
            }>;
            readonly decisions: Schema.$Array<Schema.Struct<{
                readonly group: Schema.NullOr<Schema.String>;
                readonly include: Schema.Boolean;
            }>>;
            readonly missingMeans: Schema.optionalKey<Schema.NullishOr<Schema.Literals<readonly ["nobody", "unknown"]>>>;
            readonly coversFrom: Schema.optionalKey<Schema.NullishOr<Schema.refine<Timestamp, Schema.String>>>;
            readonly coversTo: Schema.optionalKey<Schema.NullishOr<Schema.refine<Timestamp, Schema.String>>>;
            readonly appliedAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<Timestamp, Schema.String>>>;
            readonly countedAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<Timestamp, Schema.String>>>;
            readonly countFailedAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<Timestamp, Schema.String>>>;
            readonly countedKey: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").ObjectKey, Schema.NonEmptyString>>>;
            readonly undoneAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<Timestamp, Schema.String>>>;
        }> & import("./list-resource.js").RelationFields<{}>>>;
        readonly nextCursor: Schema.NullOr<Schema.refine<import("../../types/src/index.js").PageCursor, Schema.String>>;
        readonly fields: Schema.$Array<Schema.Literals<readonly ("appliedAt" | "bodyKey" | "countFailedAt" | "countedAt" | "countedKey" | "coversFrom" | "coversTo" | "createdAt" | "decisions" | "deletedAt" | "filename" | "id" | "mapping" | "missingMeans" | "platform" | "stationId" | "status" | "undoneAt" | "updatedAt")[]>>;
    }>, Schema.Struct<{
        readonly items: Schema.$Array<Schema.Struct<{
            readonly createdAt: Schema.refine<Timestamp, Schema.String>;
            readonly updatedAt: Schema.refine<Timestamp, Schema.String>;
            readonly deletedAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<Timestamp, Schema.String>>>;
            readonly id: Schema.refine<Uuid<AudienceImport>, Schema.String>;
            readonly stationId: Schema.refine<Uuid<import("../../db/src/index.js").Station>, Schema.String>;
            readonly filename: Schema.NonEmptyString;
            readonly bodyKey: Schema.refine<import("../../types/src/index.js").ObjectKey, Schema.NonEmptyString>;
            readonly platform: Schema.String;
            readonly status: Schema.Literals<readonly ["review", "applied", "undone"]>;
            readonly mapping: Schema.Struct<{
                readonly columns: Schema.Struct<{
                    readonly at: Schema.optionalKey<Schema.Int>;
                    readonly average: Schema.optionalKey<Schema.Int>;
                    readonly peak: Schema.optionalKey<Schema.Int>;
                    readonly seconds: Schema.optionalKey<Schema.Int>;
                    readonly group: Schema.optionalKey<Schema.Int>;
                }>;
                readonly timeZone: Schema.NullOr<Schema.refine<import("../../db/src/index.js").TimeZone, Schema.String>>;
                readonly dateOrder: Schema.optionalKey<Schema.Literals<readonly ["monthFirst", "dayFirst"]>>;
            }>;
            readonly decisions: Schema.$Array<Schema.Struct<{
                readonly group: Schema.NullOr<Schema.String>;
                readonly include: Schema.Boolean;
            }>>;
            readonly missingMeans: Schema.optionalKey<Schema.NullishOr<Schema.Literals<readonly ["nobody", "unknown"]>>>;
            readonly coversFrom: Schema.optionalKey<Schema.NullishOr<Schema.refine<Timestamp, Schema.String>>>;
            readonly coversTo: Schema.optionalKey<Schema.NullishOr<Schema.refine<Timestamp, Schema.String>>>;
            readonly appliedAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<Timestamp, Schema.String>>>;
            readonly countedAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<Timestamp, Schema.String>>>;
            readonly countFailedAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<Timestamp, Schema.String>>>;
            readonly countedKey: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").ObjectKey, Schema.NonEmptyString>>>;
            readonly undoneAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<Timestamp, Schema.String>>>;
        }>>;
        readonly nextCursor: Schema.NullOr<Schema.refine<import("../../types/src/index.js").PageCursor, Schema.String>>;
    }>]>;
};
export declare const audienceGroup: HttpApiGroup.HttpApiGroup<"audience", HttpApiEndpoint.HttpApiEndpoint<"apply", "POST", "/audience-imports/:audienceImportId/apply", Schema.toCodecStringTree<Schema.Struct<{
    audienceImportId: Schema.refine<Uuid<AudienceImport>, Schema.String>;
}>>, never, never, never, Schema.toCodecJson<Schema.Struct<{
    readonly createdAt: Schema.refine<Timestamp, Schema.String>;
    readonly updatedAt: Schema.refine<Timestamp, Schema.String>;
    readonly deletedAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<Timestamp, Schema.String>>>;
    readonly id: Schema.refine<Uuid<AudienceImport>, Schema.String>;
    readonly stationId: Schema.refine<Uuid<import("../../db/src/index.js").Station>, Schema.String>;
    readonly filename: Schema.NonEmptyString;
    readonly bodyKey: Schema.refine<import("../../types/src/index.js").ObjectKey, Schema.NonEmptyString>;
    readonly platform: Schema.String;
    readonly status: Schema.Literals<readonly ["review", "applied", "undone"]>;
    readonly mapping: Schema.Struct<{
        readonly columns: Schema.Struct<{
            readonly at: Schema.optionalKey<Schema.Int>;
            readonly average: Schema.optionalKey<Schema.Int>;
            readonly peak: Schema.optionalKey<Schema.Int>;
            readonly seconds: Schema.optionalKey<Schema.Int>;
            readonly group: Schema.optionalKey<Schema.Int>;
        }>;
        readonly timeZone: Schema.NullOr<Schema.refine<import("../../db/src/index.js").TimeZone, Schema.String>>;
        readonly dateOrder: Schema.optionalKey<Schema.Literals<readonly ["monthFirst", "dayFirst"]>>;
    }>;
    readonly decisions: Schema.$Array<Schema.Struct<{
        readonly group: Schema.NullOr<Schema.String>;
        readonly include: Schema.Boolean;
    }>>;
    readonly missingMeans: Schema.optionalKey<Schema.NullishOr<Schema.Literals<readonly ["nobody", "unknown"]>>>;
    readonly coversFrom: Schema.optionalKey<Schema.NullishOr<Schema.refine<Timestamp, Schema.String>>>;
    readonly coversTo: Schema.optionalKey<Schema.NullishOr<Schema.refine<Timestamp, Schema.String>>>;
    readonly appliedAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<Timestamp, Schema.String>>>;
    readonly countedAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<Timestamp, Schema.String>>>;
    readonly countFailedAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<Timestamp, Schema.String>>>;
    readonly countedKey: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").ObjectKey, Schema.NonEmptyString>>>;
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
}, never, never>, Schema.$Record<Schema.String, Schema.Unknown>, never, never>>, never, never> | HttpApiEndpoint.HttpApiEndpoint<"discard", "DELETE", "/audience-imports/:audienceImportId", Schema.toCodecStringTree<Schema.Struct<{
    audienceImportId: Schema.refine<Uuid<AudienceImport>, Schema.String>;
}>>, never, never, never, Schema.toCodecJson<Schema.Struct<{
    readonly createdAt: Schema.refine<Timestamp, Schema.String>;
    readonly updatedAt: Schema.refine<Timestamp, Schema.String>;
    readonly deletedAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<Timestamp, Schema.String>>>;
    readonly id: Schema.refine<Uuid<AudienceImport>, Schema.String>;
    readonly stationId: Schema.refine<Uuid<import("../../db/src/index.js").Station>, Schema.String>;
    readonly filename: Schema.NonEmptyString;
    readonly bodyKey: Schema.refine<import("../../types/src/index.js").ObjectKey, Schema.NonEmptyString>;
    readonly platform: Schema.String;
    readonly status: Schema.Literals<readonly ["review", "applied", "undone"]>;
    readonly mapping: Schema.Struct<{
        readonly columns: Schema.Struct<{
            readonly at: Schema.optionalKey<Schema.Int>;
            readonly average: Schema.optionalKey<Schema.Int>;
            readonly peak: Schema.optionalKey<Schema.Int>;
            readonly seconds: Schema.optionalKey<Schema.Int>;
            readonly group: Schema.optionalKey<Schema.Int>;
        }>;
        readonly timeZone: Schema.NullOr<Schema.refine<import("../../db/src/index.js").TimeZone, Schema.String>>;
        readonly dateOrder: Schema.optionalKey<Schema.Literals<readonly ["monthFirst", "dayFirst"]>>;
    }>;
    readonly decisions: Schema.$Array<Schema.Struct<{
        readonly group: Schema.NullOr<Schema.String>;
        readonly include: Schema.Boolean;
    }>>;
    readonly missingMeans: Schema.optionalKey<Schema.NullishOr<Schema.Literals<readonly ["nobody", "unknown"]>>>;
    readonly coversFrom: Schema.optionalKey<Schema.NullishOr<Schema.refine<Timestamp, Schema.String>>>;
    readonly coversTo: Schema.optionalKey<Schema.NullishOr<Schema.refine<Timestamp, Schema.String>>>;
    readonly appliedAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<Timestamp, Schema.String>>>;
    readonly countedAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<Timestamp, Schema.String>>>;
    readonly countFailedAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<Timestamp, Schema.String>>>;
    readonly countedKey: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").ObjectKey, Schema.NonEmptyString>>>;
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
}, never, never>, Schema.$Record<Schema.String, Schema.Unknown>, never, never>>, never, never> | HttpApiEndpoint.HttpApiEndpoint<"list", "GET", "/audience-imports", never, Schema.toCodecStringTree<Schema.Struct<{
    limit: Schema.optional<Schema.decodeTo<Schema.Number, Schema.String, never, never>>;
    cursor: Schema.optional<Schema.refine<import("../../types/src/index.js").PageCursor, Schema.String>>;
    q: Schema.optional<Schema.String>;
    sort: Schema.optional<Schema.refine<readonly import("./list-resource.js").SortKey<"createdAt" | "updatedAt">[], Schema.decodeTo<Schema.$Array<Schema.String>, Schema.Union<readonly [Schema.String, Schema.$Array<Schema.String>]>, never, never>>>;
    expand: Schema.optional<Schema.refine<readonly never[], Schema.decodeTo<Schema.$Array<Schema.String>, Schema.Union<readonly [Schema.String, Schema.$Array<Schema.String>]>, never, never>>>;
    fields: Schema.optional<Schema.refine<readonly ("appliedAt" | "bodyKey" | "countFailedAt" | "countedAt" | "countedKey" | "coversFrom" | "coversTo" | "createdAt" | "decisions" | "deletedAt" | "filename" | "id" | "mapping" | "missingMeans" | "platform" | "stationId" | "status" | "undoneAt" | "updatedAt")[], Schema.decodeTo<Schema.$Array<Schema.String>, Schema.Union<readonly [Schema.String, Schema.$Array<Schema.String>]>, never, never>>>;
    since: Schema.optionalKey<Schema.compose<Schema.refine<Timestamp, Schema.String>, Schema.String>>;
}>>, never, never, Schema.toCodecJson<Schema.Union<readonly [Schema.Struct<{
    readonly items: Schema.$Array<Schema.Struct<{
        readonly id: Schema.refine<Uuid<AudienceImport>, Schema.String>;
    } & import("./list-resource.js").OptionalFields<{
        readonly createdAt: Schema.refine<Timestamp, Schema.String>;
        readonly updatedAt: Schema.refine<Timestamp, Schema.String>;
        readonly deletedAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<Timestamp, Schema.String>>>;
        readonly stationId: Schema.refine<Uuid<import("../../db/src/index.js").Station>, Schema.String>;
        readonly filename: Schema.NonEmptyString;
        readonly bodyKey: Schema.refine<import("../../types/src/index.js").ObjectKey, Schema.NonEmptyString>;
        readonly platform: Schema.String;
        readonly status: Schema.Literals<readonly ["review", "applied", "undone"]>;
        readonly mapping: Schema.Struct<{
            readonly columns: Schema.Struct<{
                readonly at: Schema.optionalKey<Schema.Int>;
                readonly average: Schema.optionalKey<Schema.Int>;
                readonly peak: Schema.optionalKey<Schema.Int>;
                readonly seconds: Schema.optionalKey<Schema.Int>;
                readonly group: Schema.optionalKey<Schema.Int>;
            }>;
            readonly timeZone: Schema.NullOr<Schema.refine<import("../../db/src/index.js").TimeZone, Schema.String>>;
            readonly dateOrder: Schema.optionalKey<Schema.Literals<readonly ["monthFirst", "dayFirst"]>>;
        }>;
        readonly decisions: Schema.$Array<Schema.Struct<{
            readonly group: Schema.NullOr<Schema.String>;
            readonly include: Schema.Boolean;
        }>>;
        readonly missingMeans: Schema.optionalKey<Schema.NullishOr<Schema.Literals<readonly ["nobody", "unknown"]>>>;
        readonly coversFrom: Schema.optionalKey<Schema.NullishOr<Schema.refine<Timestamp, Schema.String>>>;
        readonly coversTo: Schema.optionalKey<Schema.NullishOr<Schema.refine<Timestamp, Schema.String>>>;
        readonly appliedAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<Timestamp, Schema.String>>>;
        readonly countedAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<Timestamp, Schema.String>>>;
        readonly countFailedAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<Timestamp, Schema.String>>>;
        readonly countedKey: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").ObjectKey, Schema.NonEmptyString>>>;
        readonly undoneAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<Timestamp, Schema.String>>>;
    }> & import("./list-resource.js").RelationFields<{}>>>;
    readonly nextCursor: Schema.NullOr<Schema.refine<import("../../types/src/index.js").PageCursor, Schema.String>>;
    readonly fields: Schema.$Array<Schema.Literals<readonly ("appliedAt" | "bodyKey" | "countFailedAt" | "countedAt" | "countedKey" | "coversFrom" | "coversTo" | "createdAt" | "decisions" | "deletedAt" | "filename" | "id" | "mapping" | "missingMeans" | "platform" | "stationId" | "status" | "undoneAt" | "updatedAt")[]>>;
}>, Schema.Struct<{
    readonly items: Schema.$Array<Schema.Struct<{
        readonly createdAt: Schema.refine<Timestamp, Schema.String>;
        readonly updatedAt: Schema.refine<Timestamp, Schema.String>;
        readonly deletedAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<Timestamp, Schema.String>>>;
        readonly id: Schema.refine<Uuid<AudienceImport>, Schema.String>;
        readonly stationId: Schema.refine<Uuid<import("../../db/src/index.js").Station>, Schema.String>;
        readonly filename: Schema.NonEmptyString;
        readonly bodyKey: Schema.refine<import("../../types/src/index.js").ObjectKey, Schema.NonEmptyString>;
        readonly platform: Schema.String;
        readonly status: Schema.Literals<readonly ["review", "applied", "undone"]>;
        readonly mapping: Schema.Struct<{
            readonly columns: Schema.Struct<{
                readonly at: Schema.optionalKey<Schema.Int>;
                readonly average: Schema.optionalKey<Schema.Int>;
                readonly peak: Schema.optionalKey<Schema.Int>;
                readonly seconds: Schema.optionalKey<Schema.Int>;
                readonly group: Schema.optionalKey<Schema.Int>;
            }>;
            readonly timeZone: Schema.NullOr<Schema.refine<import("../../db/src/index.js").TimeZone, Schema.String>>;
            readonly dateOrder: Schema.optionalKey<Schema.Literals<readonly ["monthFirst", "dayFirst"]>>;
        }>;
        readonly decisions: Schema.$Array<Schema.Struct<{
            readonly group: Schema.NullOr<Schema.String>;
            readonly include: Schema.Boolean;
        }>>;
        readonly missingMeans: Schema.optionalKey<Schema.NullishOr<Schema.Literals<readonly ["nobody", "unknown"]>>>;
        readonly coversFrom: Schema.optionalKey<Schema.NullishOr<Schema.refine<Timestamp, Schema.String>>>;
        readonly coversTo: Schema.optionalKey<Schema.NullishOr<Schema.refine<Timestamp, Schema.String>>>;
        readonly appliedAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<Timestamp, Schema.String>>>;
        readonly countedAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<Timestamp, Schema.String>>>;
        readonly countFailedAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<Timestamp, Schema.String>>>;
        readonly countedKey: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").ObjectKey, Schema.NonEmptyString>>>;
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
}, never, never>, Schema.$Record<Schema.String, Schema.Unknown>, never, never>>, never, never> | HttpApiEndpoint.HttpApiEndpoint<"review", "GET", "/audience-imports/:audienceImportId", Schema.toCodecStringTree<Schema.Struct<{
    audienceImportId: Schema.refine<Uuid<AudienceImport>, Schema.String>;
}>>, never, never, never, Schema.toCodecJson<Schema.Struct<{
    readonly audienceImport: Schema.Struct<{
        readonly createdAt: Schema.refine<Timestamp, Schema.String>;
        readonly updatedAt: Schema.refine<Timestamp, Schema.String>;
        readonly deletedAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<Timestamp, Schema.String>>>;
        readonly id: Schema.refine<Uuid<AudienceImport>, Schema.String>;
        readonly stationId: Schema.refine<Uuid<import("../../db/src/index.js").Station>, Schema.String>;
        readonly filename: Schema.NonEmptyString;
        readonly bodyKey: Schema.refine<import("../../types/src/index.js").ObjectKey, Schema.NonEmptyString>;
        readonly platform: Schema.String;
        readonly status: Schema.Literals<readonly ["review", "applied", "undone"]>;
        readonly mapping: Schema.Struct<{
            readonly columns: Schema.Struct<{
                readonly at: Schema.optionalKey<Schema.Int>;
                readonly average: Schema.optionalKey<Schema.Int>;
                readonly peak: Schema.optionalKey<Schema.Int>;
                readonly seconds: Schema.optionalKey<Schema.Int>;
                readonly group: Schema.optionalKey<Schema.Int>;
            }>;
            readonly timeZone: Schema.NullOr<Schema.refine<import("../../db/src/index.js").TimeZone, Schema.String>>;
            readonly dateOrder: Schema.optionalKey<Schema.Literals<readonly ["monthFirst", "dayFirst"]>>;
        }>;
        readonly decisions: Schema.$Array<Schema.Struct<{
            readonly group: Schema.NullOr<Schema.String>;
            readonly include: Schema.Boolean;
        }>>;
        readonly missingMeans: Schema.optionalKey<Schema.NullishOr<Schema.Literals<readonly ["nobody", "unknown"]>>>;
        readonly coversFrom: Schema.optionalKey<Schema.NullishOr<Schema.refine<Timestamp, Schema.String>>>;
        readonly coversTo: Schema.optionalKey<Schema.NullishOr<Schema.refine<Timestamp, Schema.String>>>;
        readonly appliedAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<Timestamp, Schema.String>>>;
        readonly countedAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<Timestamp, Schema.String>>>;
        readonly countFailedAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<Timestamp, Schema.String>>>;
        readonly countedKey: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").ObjectKey, Schema.NonEmptyString>>>;
        readonly undoneAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<Timestamp, Schema.String>>>;
    }>;
    readonly header: Schema.$Array<Schema.String>;
    readonly questions: Schema.$Array<Schema.Union<readonly [Schema.Struct<{
        readonly kind: Schema.Literal<"column">;
        readonly role: Schema.Literals<readonly ["at", "listeners"]>;
    }>, Schema.Struct<{
        readonly kind: Schema.Literal<"dateOrder">;
        readonly sample: Schema.String;
        readonly suggested: Schema.Literals<readonly ["monthFirst", "dayFirst"]>;
    }>, Schema.Struct<{
        readonly kind: Schema.Literal<"timeZone">;
        readonly sample: Schema.String;
    }>, Schema.Struct<{
        readonly kind: Schema.Literal<"platform">;
    }>, Schema.Struct<{
        readonly kind: Schema.Literal<"alwaysOn">;
        readonly group: Schema.NullOr<Schema.String>;
    }>, Schema.Struct<{
        readonly kind: Schema.Literal<"missingRows">;
    }>]>>;
    readonly ready: Schema.Boolean;
    readonly from: Schema.optionalKey<Schema.NullishOr<Schema.refine<Timestamp, Schema.String>>>;
    readonly to: Schema.optionalKey<Schema.NullishOr<Schema.refine<Timestamp, Schema.String>>>;
    readonly bucketSeconds: Schema.Number;
    readonly buckets: Schema.Int;
    readonly missingBuckets: Schema.Int;
    readonly unreadable: Schema.Int;
    readonly repeated: Schema.Int;
    readonly alwaysOn: Schema.$Array<Schema.Struct<{
        readonly group: Schema.NullOr<Schema.String>;
        readonly connections: Schema.Int;
        readonly present: Schema.Int;
        readonly buckets: Schema.Int;
        readonly listenerHours: Schema.Number;
        readonly include: Schema.NullOr<Schema.Boolean>;
    }>>;
    readonly listenerHours: Schema.Number;
    readonly countedListenerHours: Schema.Number;
    readonly addsTo: Schema.$Array<Schema.String>;
    readonly plays: Schema.Int;
}>>, Schema.toCodecJson<Schema.decodeTo<Schema.Codec<import("./errors.js").Forbidden, {
    readonly _tag: "Forbidden";
}, never, never>, Schema.$Record<Schema.String, Schema.Unknown>, never, never> | Schema.decodeTo<Schema.Codec<import("./errors.js").NotFound, {
    readonly _tag: "NotFound";
}, never, never>, Schema.$Record<Schema.String, Schema.Unknown>, never, never> | Schema.decodeTo<Schema.Codec<import("./errors.js").Unauthorized, {
    readonly _tag: "Unauthorized";
}, never, never>, Schema.$Record<Schema.String, Schema.Unknown>, never, never>>, never, never> | HttpApiEndpoint.HttpApiEndpoint<"undo", "POST", "/audience-imports/:audienceImportId/undo", Schema.toCodecStringTree<Schema.Struct<{
    audienceImportId: Schema.refine<Uuid<AudienceImport>, Schema.String>;
}>>, never, never, never, Schema.toCodecJson<Schema.Struct<{
    readonly createdAt: Schema.refine<Timestamp, Schema.String>;
    readonly updatedAt: Schema.refine<Timestamp, Schema.String>;
    readonly deletedAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<Timestamp, Schema.String>>>;
    readonly id: Schema.refine<Uuid<AudienceImport>, Schema.String>;
    readonly stationId: Schema.refine<Uuid<import("../../db/src/index.js").Station>, Schema.String>;
    readonly filename: Schema.NonEmptyString;
    readonly bodyKey: Schema.refine<import("../../types/src/index.js").ObjectKey, Schema.NonEmptyString>;
    readonly platform: Schema.String;
    readonly status: Schema.Literals<readonly ["review", "applied", "undone"]>;
    readonly mapping: Schema.Struct<{
        readonly columns: Schema.Struct<{
            readonly at: Schema.optionalKey<Schema.Int>;
            readonly average: Schema.optionalKey<Schema.Int>;
            readonly peak: Schema.optionalKey<Schema.Int>;
            readonly seconds: Schema.optionalKey<Schema.Int>;
            readonly group: Schema.optionalKey<Schema.Int>;
        }>;
        readonly timeZone: Schema.NullOr<Schema.refine<import("../../db/src/index.js").TimeZone, Schema.String>>;
        readonly dateOrder: Schema.optionalKey<Schema.Literals<readonly ["monthFirst", "dayFirst"]>>;
    }>;
    readonly decisions: Schema.$Array<Schema.Struct<{
        readonly group: Schema.NullOr<Schema.String>;
        readonly include: Schema.Boolean;
    }>>;
    readonly missingMeans: Schema.optionalKey<Schema.NullishOr<Schema.Literals<readonly ["nobody", "unknown"]>>>;
    readonly coversFrom: Schema.optionalKey<Schema.NullishOr<Schema.refine<Timestamp, Schema.String>>>;
    readonly coversTo: Schema.optionalKey<Schema.NullishOr<Schema.refine<Timestamp, Schema.String>>>;
    readonly appliedAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<Timestamp, Schema.String>>>;
    readonly countedAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<Timestamp, Schema.String>>>;
    readonly countFailedAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<Timestamp, Schema.String>>>;
    readonly countedKey: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").ObjectKey, Schema.NonEmptyString>>>;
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
}, never, never>, Schema.$Record<Schema.String, Schema.Unknown>, never, never>>, never, never> | HttpApiEndpoint.HttpApiEndpoint<"update", "PUT", "/audience-imports/:audienceImportId", Schema.toCodecStringTree<Schema.Struct<{
    audienceImportId: Schema.refine<Uuid<AudienceImport>, Schema.String>;
}>>, never, Schema.toCodecJson<Schema.Struct<{
    readonly platform: Schema.String;
    readonly mapping: Schema.Struct<{
        readonly columns: Schema.Struct<{
            readonly at: Schema.optionalKey<Schema.Int>;
            readonly average: Schema.optionalKey<Schema.Int>;
            readonly peak: Schema.optionalKey<Schema.Int>;
            readonly seconds: Schema.optionalKey<Schema.Int>;
            readonly group: Schema.optionalKey<Schema.Int>;
        }>;
        readonly timeZone: Schema.NullOr<Schema.refine<import("../../db/src/index.js").TimeZone, Schema.String>>;
        readonly dateOrder: Schema.optionalKey<Schema.Literals<readonly ["monthFirst", "dayFirst"]>>;
    }>;
    readonly decisions: Schema.$Array<Schema.Struct<{
        readonly group: Schema.NullOr<Schema.String>;
        readonly include: Schema.Boolean;
    }>>;
    readonly missingMeans: Schema.NullOr<Schema.Literals<readonly ["nobody", "unknown"]>>;
}>>, never, Schema.toCodecJson<Schema.Struct<{
    readonly audienceImport: Schema.Struct<{
        readonly createdAt: Schema.refine<Timestamp, Schema.String>;
        readonly updatedAt: Schema.refine<Timestamp, Schema.String>;
        readonly deletedAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<Timestamp, Schema.String>>>;
        readonly id: Schema.refine<Uuid<AudienceImport>, Schema.String>;
        readonly stationId: Schema.refine<Uuid<import("../../db/src/index.js").Station>, Schema.String>;
        readonly filename: Schema.NonEmptyString;
        readonly bodyKey: Schema.refine<import("../../types/src/index.js").ObjectKey, Schema.NonEmptyString>;
        readonly platform: Schema.String;
        readonly status: Schema.Literals<readonly ["review", "applied", "undone"]>;
        readonly mapping: Schema.Struct<{
            readonly columns: Schema.Struct<{
                readonly at: Schema.optionalKey<Schema.Int>;
                readonly average: Schema.optionalKey<Schema.Int>;
                readonly peak: Schema.optionalKey<Schema.Int>;
                readonly seconds: Schema.optionalKey<Schema.Int>;
                readonly group: Schema.optionalKey<Schema.Int>;
            }>;
            readonly timeZone: Schema.NullOr<Schema.refine<import("../../db/src/index.js").TimeZone, Schema.String>>;
            readonly dateOrder: Schema.optionalKey<Schema.Literals<readonly ["monthFirst", "dayFirst"]>>;
        }>;
        readonly decisions: Schema.$Array<Schema.Struct<{
            readonly group: Schema.NullOr<Schema.String>;
            readonly include: Schema.Boolean;
        }>>;
        readonly missingMeans: Schema.optionalKey<Schema.NullishOr<Schema.Literals<readonly ["nobody", "unknown"]>>>;
        readonly coversFrom: Schema.optionalKey<Schema.NullishOr<Schema.refine<Timestamp, Schema.String>>>;
        readonly coversTo: Schema.optionalKey<Schema.NullishOr<Schema.refine<Timestamp, Schema.String>>>;
        readonly appliedAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<Timestamp, Schema.String>>>;
        readonly countedAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<Timestamp, Schema.String>>>;
        readonly countFailedAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<Timestamp, Schema.String>>>;
        readonly countedKey: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").ObjectKey, Schema.NonEmptyString>>>;
        readonly undoneAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<Timestamp, Schema.String>>>;
    }>;
    readonly header: Schema.$Array<Schema.String>;
    readonly questions: Schema.$Array<Schema.Union<readonly [Schema.Struct<{
        readonly kind: Schema.Literal<"column">;
        readonly role: Schema.Literals<readonly ["at", "listeners"]>;
    }>, Schema.Struct<{
        readonly kind: Schema.Literal<"dateOrder">;
        readonly sample: Schema.String;
        readonly suggested: Schema.Literals<readonly ["monthFirst", "dayFirst"]>;
    }>, Schema.Struct<{
        readonly kind: Schema.Literal<"timeZone">;
        readonly sample: Schema.String;
    }>, Schema.Struct<{
        readonly kind: Schema.Literal<"platform">;
    }>, Schema.Struct<{
        readonly kind: Schema.Literal<"alwaysOn">;
        readonly group: Schema.NullOr<Schema.String>;
    }>, Schema.Struct<{
        readonly kind: Schema.Literal<"missingRows">;
    }>]>>;
    readonly ready: Schema.Boolean;
    readonly from: Schema.optionalKey<Schema.NullishOr<Schema.refine<Timestamp, Schema.String>>>;
    readonly to: Schema.optionalKey<Schema.NullishOr<Schema.refine<Timestamp, Schema.String>>>;
    readonly bucketSeconds: Schema.Number;
    readonly buckets: Schema.Int;
    readonly missingBuckets: Schema.Int;
    readonly unreadable: Schema.Int;
    readonly repeated: Schema.Int;
    readonly alwaysOn: Schema.$Array<Schema.Struct<{
        readonly group: Schema.NullOr<Schema.String>;
        readonly connections: Schema.Int;
        readonly present: Schema.Int;
        readonly buckets: Schema.Int;
        readonly listenerHours: Schema.Number;
        readonly include: Schema.NullOr<Schema.Boolean>;
    }>>;
    readonly listenerHours: Schema.Number;
    readonly countedListenerHours: Schema.Number;
    readonly addsTo: Schema.$Array<Schema.String>;
    readonly plays: Schema.Int;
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
}, never, never>, Schema.$Record<Schema.String, Schema.Unknown>, never, never>>, never, never> | HttpApiEndpoint.HttpApiEndpoint<"upload", "POST", "/audience-imports", never, never, Schema.toCodecJson<Schema.Struct<{
    readonly filename: Schema.NonEmptyString;
    readonly body: Schema.String;
}>>, never, Schema.toCodecJson<Schema.Struct<{
    readonly audienceImport: Schema.Struct<{
        readonly createdAt: Schema.refine<Timestamp, Schema.String>;
        readonly updatedAt: Schema.refine<Timestamp, Schema.String>;
        readonly deletedAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<Timestamp, Schema.String>>>;
        readonly id: Schema.refine<Uuid<AudienceImport>, Schema.String>;
        readonly stationId: Schema.refine<Uuid<import("../../db/src/index.js").Station>, Schema.String>;
        readonly filename: Schema.NonEmptyString;
        readonly bodyKey: Schema.refine<import("../../types/src/index.js").ObjectKey, Schema.NonEmptyString>;
        readonly platform: Schema.String;
        readonly status: Schema.Literals<readonly ["review", "applied", "undone"]>;
        readonly mapping: Schema.Struct<{
            readonly columns: Schema.Struct<{
                readonly at: Schema.optionalKey<Schema.Int>;
                readonly average: Schema.optionalKey<Schema.Int>;
                readonly peak: Schema.optionalKey<Schema.Int>;
                readonly seconds: Schema.optionalKey<Schema.Int>;
                readonly group: Schema.optionalKey<Schema.Int>;
            }>;
            readonly timeZone: Schema.NullOr<Schema.refine<import("../../db/src/index.js").TimeZone, Schema.String>>;
            readonly dateOrder: Schema.optionalKey<Schema.Literals<readonly ["monthFirst", "dayFirst"]>>;
        }>;
        readonly decisions: Schema.$Array<Schema.Struct<{
            readonly group: Schema.NullOr<Schema.String>;
            readonly include: Schema.Boolean;
        }>>;
        readonly missingMeans: Schema.optionalKey<Schema.NullishOr<Schema.Literals<readonly ["nobody", "unknown"]>>>;
        readonly coversFrom: Schema.optionalKey<Schema.NullishOr<Schema.refine<Timestamp, Schema.String>>>;
        readonly coversTo: Schema.optionalKey<Schema.NullishOr<Schema.refine<Timestamp, Schema.String>>>;
        readonly appliedAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<Timestamp, Schema.String>>>;
        readonly countedAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<Timestamp, Schema.String>>>;
        readonly countFailedAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<Timestamp, Schema.String>>>;
        readonly countedKey: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").ObjectKey, Schema.NonEmptyString>>>;
        readonly undoneAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<Timestamp, Schema.String>>>;
    }>;
    readonly header: Schema.$Array<Schema.String>;
    readonly questions: Schema.$Array<Schema.Union<readonly [Schema.Struct<{
        readonly kind: Schema.Literal<"column">;
        readonly role: Schema.Literals<readonly ["at", "listeners"]>;
    }>, Schema.Struct<{
        readonly kind: Schema.Literal<"dateOrder">;
        readonly sample: Schema.String;
        readonly suggested: Schema.Literals<readonly ["monthFirst", "dayFirst"]>;
    }>, Schema.Struct<{
        readonly kind: Schema.Literal<"timeZone">;
        readonly sample: Schema.String;
    }>, Schema.Struct<{
        readonly kind: Schema.Literal<"platform">;
    }>, Schema.Struct<{
        readonly kind: Schema.Literal<"alwaysOn">;
        readonly group: Schema.NullOr<Schema.String>;
    }>, Schema.Struct<{
        readonly kind: Schema.Literal<"missingRows">;
    }>]>>;
    readonly ready: Schema.Boolean;
    readonly from: Schema.optionalKey<Schema.NullishOr<Schema.refine<Timestamp, Schema.String>>>;
    readonly to: Schema.optionalKey<Schema.NullishOr<Schema.refine<Timestamp, Schema.String>>>;
    readonly bucketSeconds: Schema.Number;
    readonly buckets: Schema.Int;
    readonly missingBuckets: Schema.Int;
    readonly unreadable: Schema.Int;
    readonly repeated: Schema.Int;
    readonly alwaysOn: Schema.$Array<Schema.Struct<{
        readonly group: Schema.NullOr<Schema.String>;
        readonly connections: Schema.Int;
        readonly present: Schema.Int;
        readonly buckets: Schema.Int;
        readonly listenerHours: Schema.Number;
        readonly include: Schema.NullOr<Schema.Boolean>;
    }>>;
    readonly listenerHours: Schema.Number;
    readonly countedListenerHours: Schema.Number;
    readonly addsTo: Schema.$Array<Schema.String>;
    readonly plays: Schema.Int;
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
export {};
