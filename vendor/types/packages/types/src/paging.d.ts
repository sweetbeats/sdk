import { Schema } from 'effect';
export declare const PAGE_DEFAULT_LIMIT = 50;
export declare const PAGE_MAX_LIMIT = 500;
export declare const clampLimit: (raw: number | undefined) => number;
export declare const PageLimit: Schema.decodeTo<Schema.Number, Schema.String, never, never>;
export declare const opaqueCursor: <Payload extends Schema.Top>(payload: Payload) => Schema.compose<Schema.fromJsonString<Payload>, Schema.StringFromBase64Url>;
export type PageCursor = string & {
    _pageCursorBrand: 'PageCursor';
};
export declare const PageCursor: Schema.refine<PageCursor, Schema.String>;
export declare const pageOf: <Item extends Schema.Top, Cursor extends Schema.Top>(item: Item, cursor: Cursor) => Schema.Struct<{
    readonly items: Schema.$Array<Item>;
    readonly nextCursor: Schema.NullOr<Cursor>;
}>;
export declare const pageQueryOf: <Cursor extends Schema.Top>(cursor: Cursor) => {
    limit: Schema.optional<Schema.decodeTo<Schema.Number, Schema.String, never, never>>;
    cursor: Schema.optional<Cursor>;
};
export declare const takePage: <Row, After>(rows: ReadonlyArray<Row>, limit: number, keysetOf: (row: Row) => After) => {
    readonly rows: ReadonlyArray<Row>;
    readonly after: After | null;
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
