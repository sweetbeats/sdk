import { Schema } from 'effect';
export declare const ProblemTag: readonly ['BadRequest', 'Unauthorized', 'Forbidden', 'NotFound', 'Conflict', 'PreconditionFailed', 'UnprocessableEntity', 'AccentContrast', 'PlanLimitReached', 'StationReadOnly'];
export type ProblemTag = (typeof ProblemTag)[number];
export declare const problemType: (tag: string) => string;
export declare const problemError: <A extends {
    readonly _tag: string;
}, I>(errorSchema: Schema.Codec<A, I>, status: number, title: string) => Schema.decodeTo<Schema.Codec<A, I, never, never>, Schema.$Record<Schema.String, Schema.Unknown>, never, never>;
