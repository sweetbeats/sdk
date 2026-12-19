import { Schema } from 'effect';
export type Timestamp = string & {
    _timestampBrand: 'Timestamp';
};
export declare const Timestamp: Schema.refine<Timestamp, Schema.String>;
export declare const TimestampFromDate: Schema.decodeTo<Schema.Date, Schema.refine<Timestamp, Schema.String>, never, never>;
export declare const timestamp: (date: Date) => Timestamp;
export declare const now: () => Timestamp;
export declare const toEpochMs: (t: Timestamp) => number;
