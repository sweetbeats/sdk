import { ExternalId, MemberId, Timestamp } from '../../types/src/index.js';
import { Schema } from 'effect';
export declare const memberProfileSchema: Schema.Struct<{
    readonly memberId: Schema.refine<MemberId, Schema.String>;
    readonly displayName: Schema.optionalKey<Schema.NullishOr<Schema.String>>;
    readonly invitationId: Schema.optionalKey<Schema.NullishOr<Schema.refine<ExternalId<"authInvitation">, Schema.NonEmptyString>>>;
    readonly updatedAt: Schema.refine<Timestamp, Schema.String>;
}>;
export interface MemberProfile extends Schema.Struct.Type<typeof memberProfileSchema.fields> {
}
