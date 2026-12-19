import { MemberId, Timestamp } from '../../types/src/index.js';
import { Schema } from 'effect';
export declare const PreferenceKey: readonly ['gettingStartedDismissed'];
export type PreferenceKey = (typeof PreferenceKey)[number];
export declare const memberPreferenceSchema: Schema.Union<readonly [Schema.Struct<{
    readonly memberId: Schema.refine<MemberId, Schema.String>;
    readonly createdAt: Schema.refine<Timestamp, Schema.String>;
    readonly updatedAt: Schema.refine<Timestamp, Schema.String>;
    readonly key: Schema.Literal<"gettingStartedDismissed">;
    readonly value: Schema.Boolean;
}>]>;
export type MemberPreference = typeof memberPreferenceSchema.Type;
export declare const memberPreferenceInputSchema: Schema.Union<readonly [Schema.Struct<{
    readonly key: Schema.Literal<"gettingStartedDismissed">;
    readonly value: Schema.Boolean;
}>]>;
export type MemberPreferenceInput = typeof memberPreferenceInputSchema.Type;
