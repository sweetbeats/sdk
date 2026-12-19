import { Schema } from 'effect';
export declare const EntitlementUnit: readonly ['bytes', 'count', 'days', 'hours', 'switch'];
export type EntitlementUnit = (typeof EntitlementUnit)[number];
export declare const EntitlementMode: readonly ['wall', 'meter'];
export type EntitlementMode = (typeof EntitlementMode)[number];
export declare const boundSchema: Schema.NullOr<Schema.Int>;
export type Bound = typeof boundSchema.Type;
export declare const UNBOUNDED: null;
export declare const SWITCH_OFF = 0;
export declare const entitlementValueSchema: Schema.Struct<{
    readonly bound: Schema.NullOr<Schema.Int>;
    readonly mode: Schema.Literals<readonly ["wall", "meter"]>;
}>;
export interface EntitlementValue extends Schema.Struct.Type<typeof entitlementValueSchema.fields> {
}
export type EntitlementDefinition = {
    readonly unit: EntitlementUnit;
    readonly label: string;
    readonly description: string;
    readonly fallback: EntitlementValue;
};
export declare const entitlementDefinitions: {
    readonly libraryBytes: {
        readonly unit: 'bytes';
        readonly label: 'Library storage';
        readonly description: 'Uploaded tracks. An upload that would cross a wall is refused before it starts.';
        readonly fallback: {
            readonly bound: null;
            readonly mode: "meter" | "wall";
        };
    };
    readonly archiveBytes: {
        readonly unit: 'bytes';
        readonly label: 'Recording archive';
        readonly description: 'Tapes and recordings. Recording is never refused; this is a meter.';
        readonly fallback: {
            readonly bound: null;
            readonly mode: "meter" | "wall";
        };
    };
    readonly seats: {
        readonly unit: 'count';
        readonly label: 'DJ and staff seats';
        readonly description: 'Members plus outstanding invitations. The invite past a wall is refused.';
        readonly fallback: {
            readonly bound: null;
            readonly mode: "meter" | "wall";
        };
    };
    readonly developerApi: {
        readonly unit: 'switch';
        readonly label: 'Developer API';
        readonly description: 'Write tokens, webhooks and OAuth apps. Read tokens are never gated.';
        readonly fallback: {
            readonly bound: null;
            readonly mode: "meter" | "wall";
        };
    };
    readonly whiteLabelEmbed: {
        readonly unit: 'switch';
        readonly label: 'White-label embed';
        readonly description: 'Remove the sweetbeats.studio attribution link from generated embed snippets.';
        readonly fallback: {
            readonly bound: null;
            readonly mode: "meter" | "wall";
        };
    };
    readonly auditHorizonDays: {
        readonly unit: 'days';
        readonly label: 'Audit log horizon';
        readonly description: 'How far back Activity and its export may read. Older rows are kept, not shown.';
        readonly fallback: {
            readonly bound: null;
            readonly mode: "meter" | "wall";
        };
    };
    readonly stations: {
        readonly unit: 'count';
        readonly label: 'Stations per subscription';
        readonly description: 'Stations one subscription covers. Past a wall the add is refused; past a meter each extra station is billed on the subscription.';
        readonly fallback: {
            readonly bound: null;
            readonly mode: "meter" | "wall";
        };
    };
    readonly archiveRetentionDays: {
        readonly unit: 'days';
        readonly label: 'Recording retention';
        readonly description: "The tier's built-in last rule: a recording older than this is deleted, unless an earlier rule already decided it.";
        readonly fallback: {
            readonly bound: null;
            readonly mode: "meter" | "wall";
        };
    };
    readonly listenerHours: {
        readonly unit: 'hours';
        readonly label: 'Listener-hours';
        readonly description: 'Hours listened this billing period, summed over every listener the station served. Never refused; this is a meter.';
        readonly fallback: {
            readonly bound: null;
            readonly mode: "meter" | "wall";
        };
    };
};
export type EntitlementKey = keyof typeof entitlementDefinitions;
export declare const formatQuantity: (unit: EntitlementUnit, value: number) => string;
