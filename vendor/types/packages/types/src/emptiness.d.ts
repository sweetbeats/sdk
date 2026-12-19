export type NonEmpty<T> = T & {
    __nonEmptyBrand: 'non-empty';
};
export declare const isNonNil: <T>(x: T) => x is Exclude<T, null | undefined>;
/**
 * Recursively drop all instances of null, undefined, [], and {}
 */
export declare function removeEmptyObj(obj: Record<string, unknown>): Record<string, unknown>;
/**
 * Recursively drop all instances of null, undefined, [], and {}
 */
export declare function removeEmptyArr(array: unknown[]): unknown[];
export type NonEmptyArray<T> = [T, ...T[]];
export type NonEmptyOf<T extends Array<unknown>> = T extends Array<infer U> ? NonEmptyArray<U> : never;
export declare const assertNonEmpty: <T>(arr: T[], message?: string) => NonEmptyArray<T>;
export declare function isNonEmptyArray<T>(arr: T[] | null | undefined): arr is NonEmptyArray<T>;
export declare function take<T, N extends number>(arr: NonEmptyArray<T>, n: 0 extends N ? never : N): NonEmptyArray<T>;
export declare function isNonEmpty<T extends string>(v: T | undefined | null): v is NonEmpty<Exclude<T, undefined>>;
export declare function isNonEmpty<T>(arr: T[] | null | undefined): arr is NonEmptyArray<T>;
