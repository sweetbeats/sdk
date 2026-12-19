import type { Schema } from 'effect';
import type { PageCursor } from './pagination.js';
export type ListedResource = {
    readonly item: Schema.Top;
    readonly key: string;
    readonly relations: Readonly<Record<string, {
        readonly schema: Schema.Top;
    }>>;
};
type Members<List> = List extends ReadonlyArray<infer Member extends string> ? Member : never;
type QueryField<Query, Key extends string> = Key extends keyof Query ? Query[Key] : undefined;
type PickRow<Row, Key extends PropertyKey> = Row extends unknown ? Pick<Row, Extract<keyof Row, Key>> : never;
type WithRelations<Row, Relations extends ListedResource['relations'], Expand> = [
    Members<Expand> & keyof Relations
] extends [never] ? Row : Row & {
    readonly [Name in Members<Expand> & keyof Relations]: Relations[Name]['schema']['Type'] | null;
};
export type ListedRow<Resource extends ListedResource, Fields, Expand> = WithRelations<Fields extends undefined | readonly [] ? Resource['item']['Type'] : PickRow<Resource['item']['Type'], Resource['key'] | Members<Fields>>, Resource['relations'], Expand>;
export type ListedRowOf<Resource extends ListedResource, Query> = ListedRow<Resource, QueryField<Query, 'fields'>, QueryField<Query, 'expand'>>;
export type ListedPage<Resource extends ListedResource, Query> = {
    readonly items: ReadonlyArray<ListedRowOf<Resource, Query>>;
    readonly nextCursor: PageCursor | null;
} & (QueryField<Query, 'fields'> extends undefined | readonly [] ? unknown : {
    readonly fields: ReadonlyArray<Members<QueryField<Query, 'fields'>>>;
});
export declare const isPageFor: (resource: Pick<ListedResource, 'relations'>, selection: {
    readonly fields?: ReadonlyArray<string> | undefined;
    readonly expand?: ReadonlyArray<string> | undefined;
}, page: unknown) => boolean;
export {};
