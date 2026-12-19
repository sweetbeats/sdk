import { Timestamp } from '../../types/src/index.js';
import { Schema } from 'effect';
export declare const PAGE_DEFAULT_LIMIT = 50;
export declare const PAGE_MAX_LIMIT = 500;
export declare const FilterOp: readonly ['eq', 'ne', 'gte', 'lte', 'in'];
export type FilterOp = (typeof FilterOp)[number];
export declare const filterValueSchema: Schema.Union<readonly [Schema.String, Schema.Struct<{
    readonly eq: Schema.optional<Schema.String>;
    readonly ne: Schema.optional<Schema.String>;
    readonly gte: Schema.optional<Schema.String>;
    readonly lte: Schema.optional<Schema.String>;
    readonly in: Schema.optional<Schema.$Array<Schema.String>>;
}>]>;
export type FilterValue = typeof filterValueSchema.Type;
export type FilterClause = {
    readonly op: 'eq' | 'ne' | 'gte' | 'lte';
    readonly value: string;
} | {
    readonly op: 'in';
    readonly value: ReadonlyArray<string>;
};
export declare const normalizeFilterValue: (value: FilterValue) => ReadonlyArray<FilterClause>;
export declare const clampLimit: (raw: number | undefined) => number;
export declare const PageLimit: Schema.decodeTo<Schema.Number, Schema.String, never, never>;
export declare const withTypedLimits: (paths: unknown) => unknown;
export declare const sinceMark: Schema.compose<Schema.refine<Timestamp, Schema.String>, Schema.String>;
export declare const sinceFilterFields: {
    since: Schema.optionalKey<Schema.compose<Schema.refine<Timestamp, Schema.String>, Schema.String>>;
};
export declare const sinceFilter: (since: Timestamp | undefined) => {
    readonly since?: Timestamp;
};
export type PageCursor = string & {
    _pageCursorBrand: 'PageCursor';
};
export declare const PageCursor: Schema.refine<PageCursor, Schema.String>;
export declare const listEnvelopeQuery: {
    limit: Schema.optional<Schema.decodeTo<Schema.Number, Schema.String, never, never>>;
    cursor: Schema.optional<Schema.refine<PageCursor, Schema.String>>;
    q: Schema.optional<Schema.String>;
};
export type ListEnvelopeQuery = {
    readonly limit?: number | undefined;
    readonly cursor?: PageCursor | undefined;
    readonly q?: string | undefined;
};
export type SortField<Key extends string = string> = {
    readonly field: Key;
    readonly direction: 'asc' | 'desc';
};
export declare const parseSort: (requested: ReadonlyArray<string> | undefined) => ReadonlyArray<SortField>;
export declare const denestFilterParams: (search: URLSearchParams) => void;
export declare const emptyFilterSchema: Schema.Struct<{}>;
export declare const pageSchema: <A, I, R>(item: Schema.Codec<A, I, R>) => Schema.Struct<{
    readonly items: Schema.$Array<Schema.Codec<A, I, R, never>>;
    readonly nextCursor: Schema.NullOr<Schema.refine<PageCursor, Schema.String>>;
}>;
export type CursorPayload<Filter> = {
    readonly filter: Filter;
    readonly sort: ReadonlyArray<SortField>;
    readonly limit: number;
    readonly after: ReadonlyArray<string> | null;
};
export type CursorDecodeError = {
    readonly reason: 'malformed' | 'disagreesWithQuery';
};
export declare const makeCursorCodec: <Filter, FilterEncoded>(filterSchema: Schema.Codec<Filter, FilterEncoded>) => {
    encode: (payload: CursorPayload<Filter>) => PageCursor;
    decode: (cursor: PageCursor, against: {
        readonly filter: Filter;
        readonly sort: ReadonlyArray<SortField>;
        readonly limit: number;
    }) => CursorPayload<Filter> | CursorDecodeError;
};
export declare const isCursorDecodeError: (value: unknown) => value is CursorDecodeError;
