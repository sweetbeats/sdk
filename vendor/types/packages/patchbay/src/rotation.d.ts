import { StationSlug } from '../../db/src/index.js';
import { Timestamp } from '../../types/src/index.js';
import { Schema } from 'effect';
export declare const rotationChangedSchema: Schema.Struct<{
    readonly slug: Schema.refine<import("../../types/src/index.js").Slug<import("../../db/src/index.js").Station>, Schema.String>;
    readonly at: Schema.refine<Timestamp, Schema.String>;
}>;
export interface RotationChanged extends Schema.Struct.Type<typeof rotationChangedSchema.fields> {
}
export declare const ROTATION_KEY_PREFIX = "rotation:";
export declare const rotationKey: (slug: StationSlug) => `${typeof ROTATION_KEY_PREFIX}${StationSlug}`;
