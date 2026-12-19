import { Schema } from 'effect';
export declare const PLAYS_CSV_PATH = "/api/plays.csv";
export declare const playsCsvQuery: Schema.Struct<{
    readonly from: Schema.Union<readonly [Schema.refine<import("../../db/src/index.js").CalendarDate, Schema.String>, Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>]>;
    readonly to: Schema.Union<readonly [Schema.refine<import("../../db/src/index.js").CalendarDate, Schema.String>, Schema.refine<import("../../types/src/index.js").Timestamp, Schema.String>]>;
}>;
