import { MemberId, Secret, SecretHash, Timestamp } from '../../types/src/index.js';
import { Schema } from 'effect';
export declare const SourceKeyKind: readonly ['encoder', 'browser'];
export type SourceKeyKind = (typeof SourceKeyKind)[number];
export declare const BROWSER_SOURCE_KEY_TTL_MS: number;
export declare const sourceKeySchema: Schema.Struct<{
    readonly createdAt: Schema.refine<Timestamp, Schema.String>;
    readonly updatedAt: Schema.refine<Timestamp, Schema.String>;
    readonly deletedAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<Timestamp, Schema.String>>>;
    readonly id: Schema.refine<import("../../types/src/index.js").Uuid<SourceKey>, Schema.String>;
    readonly memberId: Schema.refine<MemberId, Schema.String>;
    readonly passwordHash: Schema.refine<SecretHash<"sourceKey">, Schema.NonEmptyString>;
    readonly kind: Schema.Literals<readonly ["encoder", "browser"]>;
    readonly expiresAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<Timestamp, Schema.String>>>;
}>;
export interface SourceKey extends Schema.Struct.Type<typeof sourceKeySchema.fields> {
}
export declare const generateSourceKeyPassword: () => Secret<'sourceKey'>;
export declare const sourceKeyHash: (password: string) => Promise<SecretHash<'sourceKey'>>;
