import { StationSlug } from '../../db/src/index.js';
import { Timestamp } from '../../types/src/index.js';
import { Schema } from 'effect';
export declare const processingSummarySchema: Schema.Struct<{
    readonly slug: Schema.refine<import("../../types/src/index.js").Slug<import("../../db/src/index.js").Station>, Schema.String>;
    readonly segmenting: Schema.Int;
    readonly failed: Schema.Int;
    readonly latestError: Schema.NullOr<Schema.String>;
    readonly at: Schema.refine<Timestamp, Schema.String>;
}>;
export interface ProcessingSummary extends Schema.Struct.Type<typeof processingSummarySchema.fields> {
}
export declare const PROCESSING_KEY_PREFIX = "processing:";
export declare const processingKey: (slug: StationSlug) => `${typeof PROCESSING_KEY_PREFIX}${StationSlug}`;
export declare const isProcessingKey: (key: string) => boolean;
export declare const slugFromProcessingKey: (key: string) => StationSlug;
