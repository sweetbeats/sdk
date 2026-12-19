import type { NonEmptyArray } from './emptiness';
import type { Timestamp } from './time';

declare global {
  interface Array<T> {
    map<R>(
      this: NonEmptyArray<T>,
      callbackfn: (value: T, index: number, array: NonEmptyArray<T>) => R,
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      thisArg?: any,
    ): NonEmptyArray<R>;

    reverse(this: NonEmptyArray<T>): NonEmptyArray<T>;

    flat<U>(this: NonEmptyArray<NonEmptyArray<U>>): NonEmptyArray<U>;
    flat<U>(this: NonEmptyArray<U | U[]>): NonEmptyArray<U>;

    flatMap<U, This = undefined>(
      this: NonEmptyArray<T>,
      callback: (
        this: This,
        value: T,
        index: number,
        array: NonEmptyArray<T>,
      ) => U | NonEmptyArray<U>,
      thisArg?: This,
    ): NonEmptyArray<U>;
  }

  interface Date {
    toISOString(): Timestamp;
  }
}

declare module 'lodash' {
  interface LoDashStatic {
    first<T>(array: NonEmptyArray<T>): T;
    first<T>(array: T[]): T | undefined;

    head<T>(array: NonEmptyArray<T>): T;
    head<T>(array: T[]): T | undefined;

    last<T>(array: NonEmptyArray<T>): T;
    last<T>(array: T[]): T | undefined;

    groupBy<T>(
      collection: List<T> | null | undefined,
      iteratee?: ValueIteratee<T>,
    ): Dictionary<NonEmptyArray<T>>;
    groupBy<T extends object>(
      collection: T | null | undefined,
      iteratee?: ValueIteratee<T[keyof T]>,
    ): Dictionary<Array<T[keyof T]>>;

    sortBy<T>(array: NonEmptyArray<T>, iteratees?: Many<ListIteratee<T>>): NonEmptyArray<T>;
    sortBy<T>(array: T[], iteratees?: Many<ListIteratee<T>>): T[];

    orderBy<T>(
      collection: NonEmptyArray<T>,
      iteratees?: Many<ListIterator<T, NotVoid>>,
      orders?: Many<boolean | 'asc' | 'desc'>,
    ): NonEmptyArray<T>;
    orderBy<T>(
      collection: NonEmptyArray<T>,
      iteratees?: Many<ListIteratee<T>>,
      orders?: Many<boolean | 'asc' | 'desc'>,
    ): NonEmptyArray<T>;

    maxBy<T>(array: NonEmptyArray<T>, iteratee: ValueIteratee<T>): T;
    maxBy<T>(array: T[], iteratee: ValueIteratee<T>): T | undefined;

    uniqBy<T>(array: NonEmptyArray<T>, iteratee: ValueIteratee<T>): NonEmptyArray<T>;

    chunk<T>(array: NonEmptyArray<T>, size?: number): NonEmptyArray<NonEmptyArray<T>>;
  }
}

export * from './index';
