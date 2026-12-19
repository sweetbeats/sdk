import type { Permission } from '../../auth/src/vocabulary.js';
import { Schema, Struct } from 'effect';
import { PageCursor } from './pagination.js';
export type Relation<By extends string = string, Target extends Schema.Top = Schema.Top> = {
    readonly by: By;
    readonly schema: Target;
    readonly permission: Permission;
};
export declare const relation: <const By extends string, Target extends Schema.Top>(declaration: Relation<By, Target>) => Relation<By, Target>;
interface RelationField extends Struct.Lambda {
    <Declared extends Relation>(declared: Declared): Schema.optionalKey<Schema.NullOr<Declared['schema']>>;
    readonly '~lambda.out': this['~lambda.in'] extends Relation ? Schema.optionalKey<Schema.NullOr<this['~lambda.in']['schema']>> : never;
}
export type RelationFields<Relations extends Readonly<Record<string, Relation>>> = {
    readonly [Name in keyof Relations]: Struct.Apply<RelationField, Relations[Name]>;
};
export type OptionalFields<Fields extends Schema.Struct.Fields> = {
    readonly [Name in keyof Fields]: Schema.optionalKey<Fields[Name]>;
};
export type SortKey<Keys extends string> = Keys | `-${Keys}`;
export type ListResourceConfig<Fields extends Schema.Struct.Fields, Sort extends ReadonlyArray<Extract<keyof Fields, string>>, Relations extends Readonly<Record<string, Relation<Extract<keyof Fields, string>>>>> = {
    readonly name: string;
    readonly item: Schema.Struct<Fields>;
    readonly sortable: Sort;
    readonly relations: Relations;
};
export type KeyedListResourceConfig<Fields extends Schema.Struct.Fields, Key extends Extract<keyof Fields, string>, Sort extends ReadonlyArray<Extract<keyof Fields, string>>, Relations extends Readonly<Record<string, Relation<Extract<keyof Fields, string>>>>> = ListResourceConfig<Fields, Sort, Relations> & {
    readonly key: Key;
};
export type ListResourceShape<Success extends Schema.Top = Schema.Top> = {
    readonly key: string;
    readonly sortable: ReadonlyArray<string>;
    readonly relations: Readonly<Record<string, Relation>>;
    readonly fields: ReadonlyArray<string>;
    readonly success: Success;
};
export declare const listResourceOf: <Item extends Schema.Top, Full extends Schema.Top, Projected extends Schema.Top, const Sort extends ReadonlyArray<string>, const Relations extends Readonly<Record<string, Relation>>, const Selectable extends string, const Key extends string = "id">(config: {
    readonly name: string;
    readonly item: Item;
    readonly sortable: Sort;
    readonly relations: Relations;
    readonly fields: ReadonlyArray<Selectable>;
    readonly full: Full;
    readonly projected: Projected;
    readonly key?: Key;
}) => {
    name: string;
    item: Item;
    key: "id" | Key;
    sortable: Sort;
    relations: Relations;
    fields: readonly Selectable[];
    full: Full;
    projected: Projected;
    listQuery: {
        sort: Schema.optional<Schema.refine<readonly SortKey<Sort[number]>[], Schema.decodeTo<Schema.$Array<Schema.String>, Schema.Union<readonly [Schema.String, Schema.$Array<Schema.String>]>, never, never>>>;
        expand: Schema.optional<Schema.refine<readonly Extract<keyof Relations, string>[], Schema.decodeTo<Schema.$Array<Schema.String>, Schema.Union<readonly [Schema.String, Schema.$Array<Schema.String>]>, never, never>>>;
        fields: Schema.optional<Schema.refine<readonly Selectable[], Schema.decodeTo<Schema.$Array<Schema.String>, Schema.Union<readonly [Schema.String, Schema.$Array<Schema.String>]>, never, never>>>;
    };
    extras: {
        sortable: Sort;
        expandable: Extract<keyof Relations, string>[];
        selectable: readonly Selectable[];
    };
    query: {
        limit: Schema.optional<Schema.decodeTo<Schema.Number, Schema.String, never, never>>;
        cursor: Schema.optional<Schema.refine<PageCursor, Schema.String>>;
        q: Schema.optional<Schema.String>;
        sort: Schema.optional<Schema.refine<readonly SortKey<Sort[number]>[], Schema.decodeTo<Schema.$Array<Schema.String>, Schema.Union<readonly [Schema.String, Schema.$Array<Schema.String>]>, never, never>>>;
        expand: Schema.optional<Schema.refine<readonly Extract<keyof Relations, string>[], Schema.decodeTo<Schema.$Array<Schema.String>, Schema.Union<readonly [Schema.String, Schema.$Array<Schema.String>]>, never, never>>>;
        fields: Schema.optional<Schema.refine<readonly Selectable[], Schema.decodeTo<Schema.$Array<Schema.String>, Schema.Union<readonly [Schema.String, Schema.$Array<Schema.String>]>, never, never>>>;
    };
    success: Schema.Union<readonly [Schema.Struct<{
        readonly items: Schema.$Array<Projected["Rebuild"]>;
        readonly nextCursor: Schema.NullOr<Schema.refine<PageCursor, Schema.String>>;
        readonly fields: Schema.$Array<Schema.Literals<readonly Selectable[]>>;
    }>, Schema.Struct<{
        readonly items: Schema.$Array<Full["Rebuild"]>;
        readonly nextCursor: Schema.NullOr<Schema.refine<PageCursor, Schema.String>>;
    }>]>;
};
export declare const expandedItem: <Fields extends Schema.Struct.Fields, const Relations extends Readonly<Record<string, Relation>>>(item: Schema.Struct<Fields>, relations: Relations) => Schema.Struct<Readonly<(keyof Fields & keyof Relations extends never ? Fields & RelationFields<Relations> : Omit<Fields, keyof Fields & keyof Relations> & RelationFields<Relations>) extends infer T_1 ? { [K in keyof T_1]: T_1[K]; } : never> extends infer T ? { [K in keyof T]: T[K]; } : never>;
export declare const projectedItem: <Fields extends Schema.Struct.Fields, const Key extends keyof Fields, const Relations extends Readonly<Record<string, Relation>>>(item: Schema.Struct<Fields>, key: Key, relations: Relations) => Schema.Struct<(Pick<Fields, Key> extends infer T ? { [K in keyof T]: T[K]; } : never) & OptionalFields<Omit<Fields, Key> extends infer T_1 ? { [K in keyof T_1]: T_1[K]; } : never> & RelationFields<Relations>>;
export declare const selectableFields: <Fields extends Schema.Struct.Fields>(item: Schema.Struct<Fields>) => Extract<keyof Fields, string>[];
export declare const listResource: <Fields extends Schema.Struct.Fields & {
    readonly id: Schema.Top;
}, const Sort extends ReadonlyArray<Extract<keyof Fields, string>>, const Relations extends Readonly<Record<string, Relation<Extract<keyof Fields, string>>>>>(config: ListResourceConfig<Fields, Sort, Relations>) => {
    name: string;
    item: Schema.Struct<Fields>;
    key: "id";
    sortable: Sort;
    relations: Relations;
    fields: readonly Extract<keyof Fields, string>[];
    full: Schema.Struct<Readonly<(keyof Fields & keyof Relations extends never ? Fields & RelationFields<Relations> : Omit<Fields, keyof Fields & keyof Relations> & RelationFields<Relations>) extends infer T_1 ? { [K in keyof T_1]: T_1[K]; } : never> extends infer T ? { [K in keyof T]: T[K]; } : never>;
    projected: Schema.Struct<{
        readonly id: Fields["id"];
    } & OptionalFields<Omit<Fields, "id"> extends infer T_2 ? { [K in keyof T_2]: T_2[K]; } : never> & RelationFields<Relations>>;
    listQuery: {
        sort: Schema.optional<Schema.refine<readonly SortKey<Sort[number]>[], Schema.decodeTo<Schema.$Array<Schema.String>, Schema.Union<readonly [Schema.String, Schema.$Array<Schema.String>]>, never, never>>>;
        expand: Schema.optional<Schema.refine<readonly Extract<keyof Relations, string>[], Schema.decodeTo<Schema.$Array<Schema.String>, Schema.Union<readonly [Schema.String, Schema.$Array<Schema.String>]>, never, never>>>;
        fields: Schema.optional<Schema.refine<readonly Extract<keyof Fields, string>[], Schema.decodeTo<Schema.$Array<Schema.String>, Schema.Union<readonly [Schema.String, Schema.$Array<Schema.String>]>, never, never>>>;
    };
    extras: {
        sortable: Sort;
        expandable: Extract<keyof Relations, string>[];
        selectable: readonly Extract<keyof Fields, string>[];
    };
    query: {
        limit: Schema.optional<Schema.decodeTo<Schema.Number, Schema.String, never, never>>;
        cursor: Schema.optional<Schema.refine<PageCursor, Schema.String>>;
        q: Schema.optional<Schema.String>;
        sort: Schema.optional<Schema.refine<readonly SortKey<Sort[number]>[], Schema.decodeTo<Schema.$Array<Schema.String>, Schema.Union<readonly [Schema.String, Schema.$Array<Schema.String>]>, never, never>>>;
        expand: Schema.optional<Schema.refine<readonly Extract<keyof Relations, string>[], Schema.decodeTo<Schema.$Array<Schema.String>, Schema.Union<readonly [Schema.String, Schema.$Array<Schema.String>]>, never, never>>>;
        fields: Schema.optional<Schema.refine<readonly Extract<keyof Fields, string>[], Schema.decodeTo<Schema.$Array<Schema.String>, Schema.Union<readonly [Schema.String, Schema.$Array<Schema.String>]>, never, never>>>;
    };
    success: Schema.Union<readonly [Schema.Struct<{
        readonly items: Schema.$Array<Schema.Struct<{
            readonly id: Fields["id"];
        } & OptionalFields<Omit<Fields, "id"> extends infer T_2 ? { [K in keyof T_2]: T_2[K]; } : never> & RelationFields<Relations>>>;
        readonly nextCursor: Schema.NullOr<Schema.refine<PageCursor, Schema.String>>;
        readonly fields: Schema.$Array<Schema.Literals<readonly Extract<keyof Fields, string>[]>>;
    }>, Schema.Struct<{
        readonly items: Schema.$Array<Schema.Struct<Readonly<(keyof Fields & keyof Relations extends never ? Fields & RelationFields<Relations> : Omit<Fields, keyof Fields & keyof Relations> & RelationFields<Relations>) extends infer T_1 ? { [K in keyof T_1]: T_1[K]; } : never> extends infer T ? { [K in keyof T]: T[K]; } : never>>;
        readonly nextCursor: Schema.NullOr<Schema.refine<PageCursor, Schema.String>>;
    }>]>;
};
export declare const keyedListResource: <Fields extends Schema.Struct.Fields, const Key extends Extract<keyof Fields, string>, const Sort extends ReadonlyArray<Extract<keyof Fields, string>>, const Relations extends Readonly<Record<string, Relation<Extract<keyof Fields, string>>>>>(config: KeyedListResourceConfig<Fields, Key, Sort, Relations>) => {
    name: string;
    item: Schema.Struct<Fields>;
    key: "id" | Key;
    sortable: Sort;
    relations: Relations;
    fields: readonly Extract<keyof Fields, string>[];
    full: Schema.Struct<Readonly<(keyof Fields & keyof Relations extends never ? Fields & RelationFields<Relations> : Omit<Fields, keyof Fields & keyof Relations> & RelationFields<Relations>) extends infer T_1 ? { [K in keyof T_1]: T_1[K]; } : never> extends infer T ? { [K in keyof T]: T[K]; } : never>;
    projected: Schema.Struct<(Pick<Fields, Key> extends infer T_2 ? { [K in keyof T_2]: T_2[K]; } : never) & OptionalFields<Omit<Fields, Key> extends infer T_3 ? { [K in keyof T_3]: T_3[K]; } : never> & RelationFields<Relations>>;
    listQuery: {
        sort: Schema.optional<Schema.refine<readonly SortKey<Sort[number]>[], Schema.decodeTo<Schema.$Array<Schema.String>, Schema.Union<readonly [Schema.String, Schema.$Array<Schema.String>]>, never, never>>>;
        expand: Schema.optional<Schema.refine<readonly Extract<keyof Relations, string>[], Schema.decodeTo<Schema.$Array<Schema.String>, Schema.Union<readonly [Schema.String, Schema.$Array<Schema.String>]>, never, never>>>;
        fields: Schema.optional<Schema.refine<readonly Extract<keyof Fields, string>[], Schema.decodeTo<Schema.$Array<Schema.String>, Schema.Union<readonly [Schema.String, Schema.$Array<Schema.String>]>, never, never>>>;
    };
    extras: {
        sortable: Sort;
        expandable: Extract<keyof Relations, string>[];
        selectable: readonly Extract<keyof Fields, string>[];
    };
    query: {
        limit: Schema.optional<Schema.decodeTo<Schema.Number, Schema.String, never, never>>;
        cursor: Schema.optional<Schema.refine<PageCursor, Schema.String>>;
        q: Schema.optional<Schema.String>;
        sort: Schema.optional<Schema.refine<readonly SortKey<Sort[number]>[], Schema.decodeTo<Schema.$Array<Schema.String>, Schema.Union<readonly [Schema.String, Schema.$Array<Schema.String>]>, never, never>>>;
        expand: Schema.optional<Schema.refine<readonly Extract<keyof Relations, string>[], Schema.decodeTo<Schema.$Array<Schema.String>, Schema.Union<readonly [Schema.String, Schema.$Array<Schema.String>]>, never, never>>>;
        fields: Schema.optional<Schema.refine<readonly Extract<keyof Fields, string>[], Schema.decodeTo<Schema.$Array<Schema.String>, Schema.Union<readonly [Schema.String, Schema.$Array<Schema.String>]>, never, never>>>;
    };
    success: Schema.Union<readonly [Schema.Struct<{
        readonly items: Schema.$Array<Schema.Struct<(Pick<Fields, Key> extends infer T_2 ? { [K in keyof T_2]: T_2[K]; } : never) & OptionalFields<Omit<Fields, Key> extends infer T_3 ? { [K in keyof T_3]: T_3[K]; } : never> & RelationFields<Relations>>>;
        readonly nextCursor: Schema.NullOr<Schema.refine<PageCursor, Schema.String>>;
        readonly fields: Schema.$Array<Schema.Literals<readonly Extract<keyof Fields, string>[]>>;
    }>, Schema.Struct<{
        readonly items: Schema.$Array<Schema.Struct<Readonly<(keyof Fields & keyof Relations extends never ? Fields & RelationFields<Relations> : Omit<Fields, keyof Fields & keyof Relations> & RelationFields<Relations>) extends infer T_1 ? { [K in keyof T_1]: T_1[K]; } : never> extends infer T ? { [K in keyof T]: T[K]; } : never>>;
        readonly nextCursor: Schema.NullOr<Schema.refine<PageCursor, Schema.String>>;
    }>]>;
};
export type ProjectedPage = {
    readonly fields: ReadonlyArray<string>;
};
export declare const isWholePage: <Page extends {
    readonly items: ReadonlyArray<unknown>;
}>(page: Page) => page is Exclude<Page, ProjectedPage>;
export declare const wholeItems: <Page extends {
    readonly items: ReadonlyArray<unknown>;
}>(page: Page) => Exclude<Page, ProjectedPage>['items'];
export declare const withListParametersOnPaths: (paths: unknown) => unknown;
export {};
