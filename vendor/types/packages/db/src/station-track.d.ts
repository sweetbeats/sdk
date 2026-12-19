import { MediaType, ObjectKey, Uuid } from '../../types/src/index.js';
import { Schema } from 'effect';
import { type AsCreationAttributes, type AsUpdateAttributes } from './model.js';
import type { Station } from './station.js';
export declare const stationTrackSchema: Schema.Struct<{
    readonly createdAt: Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>;
    readonly updatedAt: Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>;
    readonly deletedAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>>>;
    readonly id: Schema.refine<Uuid<StationTrack>, Schema.String>;
    readonly stationId: Schema.refine<Uuid<Station>, Schema.String>;
    readonly position: Schema.Int;
    readonly title: Schema.NonEmptyString;
    readonly artist: Schema.optionalKey<Schema.NullishOr<Schema.String>>;
    readonly durationMs: Schema.Int;
    readonly objectKey: Schema.refine<ObjectKey, Schema.NonEmptyString>;
    readonly contentType: Schema.refine<MediaType, Schema.String>;
    readonly bytes: Schema.Int;
}>;
export interface StationTrack extends Schema.Struct.Type<typeof stationTrackSchema.fields> {
}
export type StationTrackCreateInput = Omit<AsCreationAttributes<StationTrack>, 'objectKey' | 'contentType' | 'bytes'>;
export type StationTrackCreatePayload = StationTrackCreateInput & Pick<StationTrack, 'id'>;
export type StationTrackUpdateInput = AsUpdateAttributes<Omit<StationTrack, 'objectKey' | 'contentType' | 'bytes'>>;
export declare const stationTrackCreateInputSchema: Schema.Struct<{
    readonly stationId: Schema.refine<Uuid<Station>, Schema.String>;
    readonly position: Schema.Int;
    readonly title: Schema.NonEmptyString;
    readonly artist: Schema.optionalKey<Schema.NullishOr<Schema.String>>;
    readonly durationMs: Schema.Int;
}>;
export declare const stationTrackCreatePayloadSchema: Schema.Struct<{
    readonly stationId: Schema.refine<Uuid<Station>, Schema.String>;
    readonly position: Schema.Int;
    readonly title: Schema.NonEmptyString;
    readonly artist: Schema.optionalKey<Schema.NullishOr<Schema.String>>;
    readonly durationMs: Schema.Int;
    readonly id: Schema.refine<Uuid<StationTrack>, Schema.String>;
}>;
export declare const stationTrackUpdateInputSchema: Schema.Struct<{
    readonly stationId: Schema.optionalKey<Schema.refine<Uuid<Station>, Schema.String>>;
    readonly position: Schema.optionalKey<Schema.Int>;
    readonly title: Schema.optionalKey<Schema.NonEmptyString>;
    readonly artist: Schema.optionalKey<Schema.optionalKey<Schema.NullishOr<Schema.String>>>;
    readonly durationMs: Schema.optionalKey<Schema.Int>;
    readonly id: Schema.refine<Uuid<StationTrack>, Schema.String>;
}>;
