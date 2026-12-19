import { Schema } from 'effect';
import { HttpApiSchema } from 'effect/unstable/httpapi';
export declare const withEtag: <A extends {
    readonly updatedAt: unknown;
}, I>(schema: Schema.Codec<A, I>) => HttpApiSchema.encodeToWithHeaders<Schema.Codec<A, I, never, never>, Schema.Codec<A, I, never, never>, {
    etag: Schema.optional<Schema.String>;
}>;
