import { Timestamp, Uuid } from '../../types/src/index.js';
import { Schema } from 'effect';
import { RoleName } from './role.js';
import type { Station } from './station.js';
export declare const LiveGrantCapability: readonly ['go-live-anytime', 'go-live-when-clear', 'override-backup', 'override-scheduled', 'kick', 'takeover'];
export type LiveGrantCapability = (typeof LiveGrantCapability)[number];
export declare const liveGrantSchema: Schema.Struct<{
    readonly stationId: Schema.refine<Uuid<Station>, Schema.String>;
    readonly role: Schema.Union<readonly [Schema.Literals<readonly ["owner", "manager", "dj", "observer", "guest"]>, Schema.refine<import("./role.js").CustomRoleName, Schema.String>]>;
    readonly capability: Schema.Literals<readonly ["go-live-anytime", "go-live-when-clear", "override-backup", "override-scheduled", "kick", "takeover"]>;
    readonly granted: Schema.Boolean;
    readonly createdAt: Schema.refine<Timestamp, Schema.String>;
    readonly updatedAt: Schema.refine<Timestamp, Schema.String>;
}>;
export interface LiveGrant extends Schema.Struct.Type<typeof liveGrantSchema.fields> {
}
export type LiveGrantKey = string & {
    _liveGrantKeyBrand: 'LiveGrantKey';
};
export declare const LiveGrantKey: Schema.refine<LiveGrantKey, Schema.String>;
export declare const liveGrantKey: (role: RoleName, capability: LiveGrantCapability) => LiveGrantKey;
export declare const DEFAULT_LIVE_GRANTS: readonly {
    readonly role: RoleName;
    readonly capability: LiveGrantCapability;
}[];
export declare const effectiveGrantedRows: <T extends {
    readonly role: RoleName;
    readonly capability: LiveGrantCapability;
    readonly granted: boolean;
}>(role: RoleName, rowsForRole: readonly T[]) => readonly {
    readonly role: RoleName;
    readonly capability: LiveGrantCapability;
}[];
