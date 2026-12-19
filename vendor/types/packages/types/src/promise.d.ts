import type { NonEmptyArray } from './emptiness.js';
export type Awaitable<T> = T | Promise<T>;
export declare function concurrentMap<U, T>(inputs: NonEmptyArray<T>, func: (arg0: T, index: number, array: T[]) => U | PromiseLike<U>, options?: {
    concurrency?: number;
}): Promise<NonEmptyArray<U>>;
export declare function concurrentMap<U, T>(inputs: T[], func: (arg0: T, index: number, array: T[]) => U | PromiseLike<U>, options?: {
    concurrency?: number;
}): Promise<U[]>;
/**
 * Traverse a list of promises with `identity`, turning it inside out
 * @param thunks
 */
export declare function sequence<T>(thunks: NonEmptyArray<() => Promise<T>>): Promise<NonEmptyArray<T>>;
export declare function sequence<T>(thunks: (() => Promise<T>)[]): Promise<T[]>;
type AsyncMapFn<I, O> = (inp: I, index: number, array: I[]) => Promise<O>;
/**
 * Serially iterate async map
 */
export declare function serialMap<I, O>(arr: NonEmptyArray<I>, fn: AsyncMapFn<I, O>): Promise<NonEmptyArray<O>>;
export declare function serialMap<I, O>(arr: I[], fn: AsyncMapFn<I, O>): Promise<O[]>;
export declare function sleep(ms: number): Promise<void>;
/**
 * Jittery backoff sleep
 * @param baseMs
 * @param nthBackoff
 * @returns
 */
export declare function jitterSleep(baseMs: number, nthBackoff: number): Promise<void>;
export {};
