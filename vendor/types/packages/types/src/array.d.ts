import type { NonEmptyArray } from './emptiness.js';
/**
 * Similar to lodash groupBy, but collects into a typed array
 * and supports any key type
 */
export declare function collect<T, TKey>(arr: T[] | readonly T[], selector: (val: T) => TKey): Array<[TKey, ...NonEmptyArray<T>]>;
export declare function filter<T>(arr: T[], predicate: (value: T, index: number, array: T[]) => Promise<boolean>): Promise<T[]>;
/**
 * Like lodash takeWhile, except it's inclusive of the first
 * element for which the predicate returns false
 */
export declare const takeWhileInclusive: <T>(arr: T[], predicate: (value: T, index: number, array: T[]) => boolean) => T[];
export declare function collectAsyncGenerator<T>(generator: AsyncGenerator<T, unknown, unknown>): Promise<T[]>;
export declare function partitionWhile<T>(arr: T[], predicate: (value: T, index: number, array: T[]) => boolean): [T[], T[]];
