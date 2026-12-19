export type OmitByValue<T, ValueType> = Pick<T, {
    [Key in keyof T]-?: T[Key] extends ValueType ? never : Key;
}[keyof T]>;
export type PossibleEntries<T> = OmitByValue<T, never>;
export declare function strongEntries<T extends Record<string, unknown>>(object: T): Array<[keyof PossibleEntries<T>, PossibleEntries<T>[keyof PossibleEntries<T>]]>;
export declare function strongKeys<T extends Record<string, unknown>>(object: T): Array<keyof T>;
export declare function strongValues<T extends Record<string, unknown>>(object: T): Array<T[keyof T]>;
export declare function strongFromEntries<T extends string | number | symbol, K>(object: (readonly [T, K])[] | [T, K][]): Record<T, K>;
export declare function removeUndefinedKeys<T extends Record<string, unknown>>(object: T): {
    [K in keyof T]: Exclude<T[K], undefined>;
};
export type WithRequired<TType, TFields extends keyof TType> = Omit<TType, TFields> & Required<Pick<TType, TFields>>;
export type WithSet<TType, TFields extends keyof TType> = Omit<TType, TFields> & {
    [P in TFields]-?: NonNullable<TType[P]>;
};
export type WithOptional<TType, TFields extends keyof TType> = Omit<TType, TFields> & Partial<Pick<TType, TFields>>;
export type NullableFields<TAttributes> = Omit<TAttributes, {
    [K in keyof TAttributes]-?: null extends TAttributes[K] ? never : K;
}[keyof TAttributes]>;
export type OptionalNullableFields<TAttributes> = Partial<NullableFields<TAttributes>> & Omit<TAttributes, keyof NullableFields<TAttributes>>;
export declare const strongGroupBy: <K extends string, V>(array: [K, V][], grouper: (a: [K, V]) => K) => { [k in K]: V[]; };
