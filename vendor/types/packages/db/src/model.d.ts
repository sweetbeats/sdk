import { Timestamp, Uuid, type OptionalNullableFields, type Uuid as UuidOf } from '../../types/src/index.js';
import { Schema } from 'effect';
type ModelManagedKey = 'id' | 'createdAt' | 'updatedAt' | 'deletedAt' | 'created_at' | 'updated_at' | 'deleted_at';
export type AsCreationAttributes<T extends {
    id: UuidOf<T>;
}> = OptionalNullableFields<Omit<T, ModelManagedKey>>;
export type AsUpdateAttributes<T extends {
    id: UuidOf<T>;
}> = Pick<T, 'id'> & Partial<AsCreationAttributes<T>>;
export declare const nullish: <S extends Schema.Top>(schema: S) => Schema.optionalKey<Schema.NullishOr<S>>;
export declare const MODEL_OMIT: readonly ['id', 'createdAt', 'updatedAt', 'deletedAt'];
export declare const modelFields: <T>() => {
    createdAt: Schema.refine<Timestamp, Schema.String>;
    updatedAt: Schema.refine<Timestamp, Schema.String>;
    deletedAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<Timestamp, Schema.String>>>;
    id: Schema.refine<Uuid<T>, Schema.String>;
};
export declare const modelSchema: <T>() => Schema.Struct<{
    createdAt: Schema.refine<Timestamp, Schema.String>;
    updatedAt: Schema.refine<Timestamp, Schema.String>;
    deletedAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<Timestamp, Schema.String>>>;
    id: Schema.refine<Uuid<T>, Schema.String>;
}>;
export declare const junctionFields: <T>() => {
    createdAt: Schema.refine<Timestamp, Schema.String>;
    deletedAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<Timestamp, Schema.String>>>;
    id: Schema.refine<Uuid<T>, Schema.String>;
};
export declare const junctionSchema: <T>() => Schema.Struct<{
    createdAt: Schema.refine<Timestamp, Schema.String>;
    deletedAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<Timestamp, Schema.String>>>;
    id: Schema.refine<Uuid<T>, Schema.String>;
}>;
export declare const JUNCTION_OMIT: readonly ['id', 'createdAt', 'deletedAt'];
export {};
