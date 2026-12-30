import type { Play, Track } from '../../db/src/index.js';
import { Isrc, Uuid } from '../../types/src/index.js';
import { Schema } from 'effect';
export declare const PlayCreditField: readonly ['artist', 'isrc', 'composer'];
export type PlayCreditField = (typeof PlayCreditField)[number];
export declare const playCreditsSchema: Schema.Struct<{
    readonly playId: Schema.refine<Uuid<Play>, Schema.String>;
    readonly title: Schema.NonEmptyString;
    readonly artist: Schema.NullOr<Schema.String>;
    readonly isrc: Schema.NullOr<Schema.decodeTo<Schema.refine<Isrc, Schema.String>, Schema.String, never, never>>;
    readonly composer: Schema.NullOr<Schema.String>;
    readonly trackId: Schema.NullOr<Schema.refine<Uuid<Track>, Schema.String>>;
    readonly corrected: Schema.Struct<{
        readonly artist: Schema.Boolean;
        readonly isrc: Schema.Boolean;
        readonly composer: Schema.Boolean;
    }>;
    readonly others: Schema.Int;
    readonly editable: Schema.Struct<{
        readonly artist: Schema.Boolean;
        readonly isrc: Schema.Boolean;
        readonly composer: Schema.Boolean;
    }>;
}>;
export type PlayCredits = typeof playCreditsSchema.Type;
export declare const playCreditsInputSchema: Schema.Struct<{
    readonly artist: Schema.optionalKey<Schema.NullOr<Schema.NonEmptyString>>;
    readonly isrc: Schema.optionalKey<Schema.NullOr<Schema.decodeTo<Schema.refine<Isrc, Schema.String>, Schema.String, never, never>>>;
    readonly composer: Schema.optionalKey<Schema.NullOr<Schema.NonEmptyString>>;
}>;
export type PlayCreditsInput = typeof playCreditsInputSchema.Type;
