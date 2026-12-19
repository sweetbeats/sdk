import { Timestamp, Uuid } from '../../types/src/index.js';
import { Schema } from 'effect';
import { type AsCreationAttributes, type AsUpdateAttributes } from './model.js';
import type { Show } from './show.js';
import type { Tape } from './tape.js';
import type { Track } from './track.js';
import type { Station } from './station.js';
export declare const RetentionActionKind: readonly ['keep', 'archive', 'delete'];
export type RetentionActionKind = (typeof RetentionActionKind)[number];
export declare const retentionActionSchema: Schema.Union<readonly [Schema.Struct<{
    readonly kind: Schema.Literal<"keep">;
}>, Schema.Struct<{
    readonly kind: Schema.Literal<"archive">;
}>, Schema.Struct<{
    readonly kind: Schema.Literal<"delete">;
}>]>;
export type RetentionAction = typeof retentionActionSchema.Type;
export declare const RetentionMatchKind: readonly ['track', 'recording'];
export type RetentionMatchKind = (typeof RetentionMatchKind)[number];
export declare const RetentionTagMode: readonly ['any', 'all', 'none'];
export type RetentionTagMode = (typeof RetentionTagMode)[number];
export declare const retentionTagMatchSchema: Schema.Struct<{
    readonly mode: Schema.Literals<readonly ["any", "all", "none"]>;
    readonly tags: Schema.$Array<Schema.NonEmptyString>;
}>;
export type RetentionTagMatch = typeof retentionTagMatchSchema.Type;
export declare const RetentionAgeField: readonly ['created', 'lastPlayed'];
export type RetentionAgeField = (typeof RetentionAgeField)[number];
export declare const retentionAgeMatchSchema: Schema.Struct<{
    readonly field: Schema.Literals<readonly ["created", "lastPlayed"]>;
    readonly olderThanDays: Schema.Int;
}>;
export type RetentionAgeMatch = typeof retentionAgeMatchSchema.Type;
export declare const retentionSizeMatchSchema: Schema.Struct<{
    readonly overBytes: Schema.Int;
}>;
export type RetentionSizeMatch = typeof retentionSizeMatchSchema.Type;
export declare const retentionMatchSchema: Schema.Struct<{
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
    readonly showId: Schema.optionalKey<Schema.refine<Uuid<Show>, Schema.String>>;
}>;
export type RetentionMatch = typeof retentionMatchSchema.Type;
export declare const retentionRuleSchema: Schema.Struct<{
    readonly createdAt: Schema.refine<Timestamp, Schema.String>;
    readonly updatedAt: Schema.refine<Timestamp, Schema.String>;
    readonly deletedAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<Timestamp, Schema.String>>>;
    readonly id: Schema.refine<Uuid<RetentionRule>, Schema.String>;
    readonly stationId: Schema.refine<Uuid<Station>, Schema.String>;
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
        readonly showId: Schema.optionalKey<Schema.refine<Uuid<Show>, Schema.String>>;
    }>;
    readonly action: Schema.Union<readonly [Schema.Struct<{
        readonly kind: Schema.Literal<"keep">;
    }>, Schema.Struct<{
        readonly kind: Schema.Literal<"archive">;
    }>, Schema.Struct<{
        readonly kind: Schema.Literal<"delete">;
    }>]>;
}>;
export interface RetentionRule extends Schema.Struct.Type<typeof retentionRuleSchema.fields> {
}
export declare const BUILT_IN_RETENTION_RULE_ID = "plan-tier-retention";
export declare const RetentionRuleRef: Schema.Union<readonly [Schema.refine<Uuid<RetentionRule>, Schema.String>, Schema.Literal<"plan-tier-retention">]>;
export type RetentionRuleRef = typeof RetentionRuleRef.Type;
export declare const retentionRuleCreateInputSchema: Schema.Struct<{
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
        readonly showId: Schema.optionalKey<Schema.refine<Uuid<Show>, Schema.String>>;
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
}>;
export declare const retentionRuleUpdateInputSchema: Schema.Struct<{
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
        readonly showId: Schema.optionalKey<Schema.refine<Uuid<Show>, Schema.String>>;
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
}>;
declare const RETENTION_RULE_CREATE_OPTIONAL: readonly ['priority', 'enabled'];
export type RetentionRuleCreateInput = Omit<AsCreationAttributes<RetentionRule>, 'stationId' | (typeof RETENTION_RULE_CREATE_OPTIONAL)[number]> & Partial<Pick<RetentionRule, (typeof RETENTION_RULE_CREATE_OPTIONAL)[number]>>;
export type RetentionRuleUpdateInput = AsUpdateAttributes<Omit<RetentionRule, 'stationId'>>;
export declare const retentionRuleRowSchema: Schema.Struct<{
    readonly createdAt: Schema.refine<Timestamp, Schema.String>;
    readonly updatedAt: Schema.refine<Timestamp, Schema.String>;
    readonly deletedAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<Timestamp, Schema.String>>>;
    readonly id: Schema.refine<Uuid<RetentionRule>, Schema.String>;
    readonly stationId: Schema.refine<Uuid<Station>, Schema.String>;
    readonly name: Schema.NonEmptyString;
    readonly priority: Schema.Int;
    readonly match: Schema.fromJsonString<Schema.Struct<{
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
        readonly showId: Schema.optionalKey<Schema.refine<Uuid<Show>, Schema.String>>;
    }>>;
    readonly action: Schema.fromJsonString<Schema.Union<readonly [Schema.Struct<{
        readonly kind: Schema.Literal<"keep">;
    }>, Schema.Struct<{
        readonly kind: Schema.Literal<"archive">;
    }>, Schema.Struct<{
        readonly kind: Schema.Literal<"delete">;
    }>]>>;
    readonly enabled: Schema.decodeTo<Schema.Boolean, Schema.Number, never, never>;
}>;
export declare const decodeRetentionRuleRow: (input: unknown, options?: import("effect/SchemaAST").ParseOptions) => import("effect/Effect").Effect<{
    readonly createdAt: Timestamp;
    readonly updatedAt: Timestamp;
    readonly deletedAt?: Timestamp | null | undefined;
    readonly id: Uuid<RetentionRule>;
    readonly stationId: Uuid<Station>;
    readonly name: string;
    readonly priority: number;
    readonly match: {
        readonly kind?: "recording" | "track";
        readonly tags?: {
            readonly mode: "all" | "any" | "none";
            readonly tags: readonly string[];
        };
        readonly age?: {
            readonly field: "created" | "lastPlayed";
            readonly olderThanDays: number;
        };
        readonly size?: {
            readonly overBytes: number;
        };
        readonly showId?: Uuid<Show>;
    };
    readonly action: {
        readonly kind: "keep";
    } | {
        readonly kind: "archive";
    } | {
        readonly kind: "delete";
    };
    readonly enabled: boolean;
}, Schema.SchemaError, never>;
export declare const RetentionRunStatus: readonly ['running', 'completed', 'failed'];
export type RetentionRunStatus = (typeof RetentionRunStatus)[number];
export declare const RetentionOutcome: readonly ['archived', 'trashed', 'restored', 'kept', 'skippedInRotation', 'unmatched'];
export type RetentionOutcome = (typeof RetentionOutcome)[number];
export declare const retentionDecisionSchema: Schema.Union<readonly [Schema.Struct<{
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
}>]>;
export type RetentionDecision = typeof retentionDecisionSchema.Type;
export declare const retentionRunStatsSchema: Schema.Struct<{
    readonly archived: Schema.Int;
    readonly trashed: Schema.Int;
    readonly kept: Schema.Int;
    readonly skippedInRotation: Schema.Int;
    readonly scanned: Schema.Int;
}>;
export type RetentionRunStats = typeof retentionRunStatsSchema.Type;
declare const retentionRunBaseSchema: Schema.Struct<{
    readonly createdAt: Schema.refine<Timestamp, Schema.String>;
    readonly updatedAt: Schema.refine<Timestamp, Schema.String>;
    readonly deletedAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<Timestamp, Schema.String>>>;
    readonly id: Schema.refine<Uuid<RetentionRunBase>, Schema.String>;
    readonly stationId: Schema.refine<Uuid<Station>, Schema.String>;
    readonly status: Schema.Literals<readonly ["running", "completed", "failed"]>;
    readonly startedAt: Schema.refine<Timestamp, Schema.String>;
    readonly completedAt: Schema.NullOr<Schema.refine<Timestamp, Schema.String>>;
    readonly stats: Schema.Struct<{
        readonly archived: Schema.Int;
        readonly trashed: Schema.Int;
        readonly kept: Schema.Int;
        readonly skippedInRotation: Schema.Int;
        readonly scanned: Schema.Int;
    }>;
}>;
export interface RetentionRunBase extends Schema.Struct.Type<typeof retentionRunBaseSchema.fields> {
}
export declare const retentionRunSchema: Schema.Union<readonly [Schema.Struct<{
    readonly createdAt: Schema.refine<Timestamp, Schema.String>;
    readonly updatedAt: Schema.refine<Timestamp, Schema.String>;
    readonly deletedAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<Timestamp, Schema.String>>>;
    readonly id: Schema.refine<Uuid<RetentionRunBase>, Schema.String>;
    readonly stationId: Schema.refine<Uuid<Station>, Schema.String>;
    readonly status: Schema.Literals<readonly ["running", "completed", "failed"]>;
    readonly startedAt: Schema.refine<Timestamp, Schema.String>;
    readonly completedAt: Schema.NullOr<Schema.refine<Timestamp, Schema.String>>;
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
    readonly createdAt: Schema.refine<Timestamp, Schema.String>;
    readonly updatedAt: Schema.refine<Timestamp, Schema.String>;
    readonly deletedAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<Timestamp, Schema.String>>>;
    readonly id: Schema.refine<Uuid<RetentionRunBase>, Schema.String>;
    readonly stationId: Schema.refine<Uuid<Station>, Schema.String>;
    readonly status: Schema.Literals<readonly ["running", "completed", "failed"]>;
    readonly startedAt: Schema.refine<Timestamp, Schema.String>;
    readonly completedAt: Schema.NullOr<Schema.refine<Timestamp, Schema.String>>;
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
    readonly createdAt: Schema.refine<Timestamp, Schema.String>;
    readonly updatedAt: Schema.refine<Timestamp, Schema.String>;
    readonly deletedAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<Timestamp, Schema.String>>>;
    readonly id: Schema.refine<Uuid<RetentionRunBase>, Schema.String>;
    readonly stationId: Schema.refine<Uuid<Station>, Schema.String>;
    readonly status: Schema.Literals<readonly ["running", "completed", "failed"]>;
    readonly startedAt: Schema.refine<Timestamp, Schema.String>;
    readonly completedAt: Schema.NullOr<Schema.refine<Timestamp, Schema.String>>;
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
export type RetentionRun = typeof retentionRunSchema.Type;
export type RetentionCursor = RetentionRun extends infer Run ? Run extends RetentionRun ? Pick<Run, 'cursorKind' | 'cursorId'> : never : never;
export declare const decodeRetentionRunRow: (input: unknown, options?: import("effect/SchemaAST").ParseOptions) => import("effect/Effect").Effect<{
    readonly createdAt: Timestamp;
    readonly updatedAt: Timestamp;
    readonly deletedAt?: Timestamp | null | undefined;
    readonly id: Uuid<RetentionRunBase>;
    readonly stationId: Uuid<Station>;
    readonly status: "completed" | "failed" | "running";
    readonly startedAt: Timestamp;
    readonly completedAt: Timestamp | null;
    readonly cursorKind: null;
    readonly cursorId: null;
    readonly stats: {
        readonly archived: number;
        readonly trashed: number;
        readonly kept: number;
        readonly skippedInRotation: number;
        readonly scanned: number;
    };
} | {
    readonly createdAt: Timestamp;
    readonly updatedAt: Timestamp;
    readonly deletedAt?: Timestamp | null | undefined;
    readonly id: Uuid<RetentionRunBase>;
    readonly stationId: Uuid<Station>;
    readonly status: "completed" | "failed" | "running";
    readonly startedAt: Timestamp;
    readonly completedAt: Timestamp | null;
    readonly cursorKind: "track";
    readonly cursorId: Uuid<Track> | null;
    readonly stats: {
        readonly archived: number;
        readonly trashed: number;
        readonly kept: number;
        readonly skippedInRotation: number;
        readonly scanned: number;
    };
} | {
    readonly createdAt: Timestamp;
    readonly updatedAt: Timestamp;
    readonly deletedAt?: Timestamp | null | undefined;
    readonly id: Uuid<RetentionRunBase>;
    readonly stationId: Uuid<Station>;
    readonly status: "completed" | "failed" | "running";
    readonly startedAt: Timestamp;
    readonly completedAt: Timestamp | null;
    readonly cursorKind: "recording";
    readonly cursorId: Uuid<Tape> | null;
    readonly stats: {
        readonly archived: number;
        readonly trashed: number;
        readonly kept: number;
        readonly skippedInRotation: number;
        readonly scanned: number;
    };
}, Schema.SchemaError, never>;
export declare const retentionTrashItemSchema: Schema.Union<readonly [Schema.Struct<{
    readonly title: Schema.NonEmptyString;
    readonly bytes: Schema.NullOr<Schema.Int>;
    readonly deletedAt: Schema.refine<Timestamp, Schema.String>;
    readonly purgeAt: Schema.refine<Timestamp, Schema.String>;
    readonly kind: Schema.Literal<"track">;
    readonly id: Schema.refine<Uuid<Track>, Schema.String>;
}>, Schema.Struct<{
    readonly title: Schema.NonEmptyString;
    readonly bytes: Schema.NullOr<Schema.Int>;
    readonly deletedAt: Schema.refine<Timestamp, Schema.String>;
    readonly purgeAt: Schema.refine<Timestamp, Schema.String>;
    readonly kind: Schema.Literal<"recording">;
    readonly id: Schema.refine<Uuid<Tape>, Schema.String>;
}>]>;
export type RetentionTrashItem = typeof retentionTrashItemSchema.Type;
export declare const TRASH_GRACE_DAYS = 7;
export {};
