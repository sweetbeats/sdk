import { Timestamp, Uuid } from '../../types/src/index.js';
import type { StationTrack } from '../../db/src/index.js';
import { Schema } from 'effect';
import { type Bound, type EntitlementKey, type EntitlementValue } from './definitions.js';
export declare const PastDueStage: readonly ['banner', 'readOnly', 'fillerOnly'];
export type PastDueStage = (typeof PastDueStage)[number];
export type PastDueThresholds = {
    readonly readOnlyAfterDays: number;
    readonly fillerOnlyAfterDays: number;
};
export declare const DEFAULT_PAST_DUE_THRESHOLDS: {
    readonly readOnlyAfterDays: 14;
    readonly fillerOnlyAfterDays: 28;
};
export declare const pastDueStage: (since: Timestamp, at: Timestamp, thresholds: PastDueThresholds) => PastDueStage;
export type TierId = Uuid<'Tier'>;
export declare const TierId: Schema.refine<Uuid<"Tier">, Schema.String>;
export declare const stationPlanSchema: Schema.Struct<{
    readonly at: Schema.refine<Timestamp, Schema.String>;
    readonly tier: Schema.NullOr<Schema.Struct<{
        readonly id: Schema.refine<Uuid<"Tier">, Schema.String>;
        readonly name: Schema.NonEmptyString;
    }>>;
    readonly entitlements: Schema.$Record<Schema.String, Schema.Struct<{
        readonly bound: Schema.NullOr<Schema.Int>;
        readonly mode: Schema.Literals<readonly ["wall", "meter"]>;
    }>>;
    readonly periodEnd: Schema.NullOr<Schema.refine<Timestamp, Schema.String>>;
    readonly pastDue: Schema.NullOr<Schema.Struct<{
        readonly since: Schema.refine<Timestamp, Schema.String>;
        readonly stage: Schema.Literals<readonly ["banner", "readOnly", "fillerOnly"]>;
    }>>;
    readonly fillerTrackIds: Schema.optionalKey<Schema.$Array<Schema.refine<Uuid<StationTrack>, Schema.String>>>;
    readonly clockGated: Schema.optionalKey<Schema.Boolean>;
}>;
export interface StationPlan extends Schema.Struct.Type<typeof stationPlanSchema.fields> {
}
export declare const decodeStationPlan: (input: unknown, options?: import("effect/SchemaAST").ParseOptions) => import("effect/Result").Result<{
    readonly at: Timestamp;
    readonly tier: {
        readonly id: Uuid<"Tier">;
        readonly name: string;
    } | null;
    readonly entitlements: {
        readonly [x: string]: {
            readonly bound: number | null;
            readonly mode: "meter" | "wall";
        };
    };
    readonly periodEnd: Timestamp | null;
    readonly pastDue: {
        readonly since: Timestamp;
        readonly stage: "banner" | "fillerOnly" | "readOnly";
    } | null;
    readonly fillerTrackIds?: readonly Uuid<StationTrack>[];
    readonly clockGated?: boolean;
}, Schema.SchemaError>;
export type EntitlementLayer = Readonly<Record<string, EntitlementValue>>;
export declare const fallbackEntitlements: () => EntitlementLayer;
export declare const mergeEntitlements: (...layers: readonly EntitlementLayer[]) => EntitlementLayer;
export declare const planVersionLayer: (tier: EntitlementLayer, allowances: EntitlementLayer) => EntitlementLayer;
export declare const inheritedEntitlements: (tier: EntitlementLayer, allowances: EntitlementLayer) => EntitlementLayer;
export declare const allowancesBehind: (tier: EntitlementLayer, allowances: EntitlementLayer) => EntitlementLayer;
export declare const resolveEntitlement: (plan: StationPlan | null, key: EntitlementKey) => EntitlementValue;
export declare const enforcedBound: (plan: StationPlan | null, key: EntitlementKey) => Bound;
export type EntitlementCheck = {
    readonly allowed: true;
} | {
    readonly allowed: false;
    readonly key: EntitlementKey;
    readonly bound: number;
    readonly used: number;
};
export declare const checkEntitlementValue: (key: EntitlementKey, value: EntitlementValue, used: number, delta: number) => EntitlementCheck;
export declare const checkEntitlement: (plan: StationPlan | null, key: EntitlementKey, used: number, delta: number) => EntitlementCheck;
export declare const billableOverage: (value: EntitlementValue, used: number) => number;
export declare const isReadOnly: (plan: StationPlan | null) => boolean;
