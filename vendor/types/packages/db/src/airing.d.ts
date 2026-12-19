import { Timestamp, Uuid } from '../../types/src/index.js';
import { Schema } from 'effect';
import { type AsCreationAttributes, type AsUpdateAttributes } from './model.js';
import type { ScheduleEntry } from './schedule.js';
import type { Show } from './show.js';
import type { Station } from './station.js';
export declare const AiringFilledBy: readonly ['live', 'backup'];
export type AiringFilledBy = (typeof AiringFilledBy)[number];
export declare const airingSchema: Schema.Struct<{
    readonly createdAt: Schema.refine<Timestamp, Schema.String>;
    readonly updatedAt: Schema.refine<Timestamp, Schema.String>;
    readonly deletedAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<Timestamp, Schema.String>>>;
    readonly id: Schema.refine<Uuid<Airing>, Schema.String>;
    readonly stationId: Schema.refine<Uuid<Station>, Schema.String>;
    readonly showId: Schema.optionalKey<Schema.NullishOr<Schema.refine<Uuid<Show>, Schema.String>>>;
    readonly scheduleEntryId: Schema.optionalKey<Schema.NullishOr<Schema.refine<Uuid<ScheduleEntry>, Schema.String>>>;
    readonly startedAt: Schema.refine<Timestamp, Schema.String>;
    readonly endedAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<Timestamp, Schema.String>>>;
    readonly filledBy: Schema.Literals<readonly ["live", "backup"]>;
}>;
export interface Airing extends Schema.Struct.Type<typeof airingSchema.fields> {
}
export declare const airingCreateInputSchema: Schema.Struct<{
    readonly showId: Schema.optionalKey<Schema.NullishOr<Schema.refine<Uuid<Show>, Schema.String>>>;
    readonly scheduleEntryId: Schema.optionalKey<Schema.NullishOr<Schema.refine<Uuid<ScheduleEntry>, Schema.String>>>;
    readonly startedAt: Schema.refine<Timestamp, Schema.String>;
    readonly endedAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<Timestamp, Schema.String>>>;
    readonly filledBy: Schema.Literals<readonly ["live", "backup"]>;
}>;
export declare const airingUpdateInputSchema: Schema.Struct<{
    readonly showId: Schema.optionalKey<Schema.optionalKey<Schema.NullishOr<Schema.refine<Uuid<Show>, Schema.String>>>>;
    readonly scheduleEntryId: Schema.optionalKey<Schema.optionalKey<Schema.NullishOr<Schema.refine<Uuid<ScheduleEntry>, Schema.String>>>>;
    readonly startedAt: Schema.optionalKey<Schema.refine<Timestamp, Schema.String>>;
    readonly endedAt: Schema.optionalKey<Schema.optionalKey<Schema.NullishOr<Schema.refine<Timestamp, Schema.String>>>>;
    readonly filledBy: Schema.optionalKey<Schema.Literals<readonly ["live", "backup"]>>;
}>;
export type AiringCreateInput = Omit<AsCreationAttributes<Airing>, 'stationId'>;
export type AiringUpdateInput = AsUpdateAttributes<Omit<Airing, 'stationId'>>;
