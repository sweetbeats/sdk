import { Schema } from 'effect';
export type TimeZone = string & {
    _timeZoneBrand: 'TimeZone';
};
export declare const TimeZone: Schema.refine<TimeZone, Schema.String>;
export declare const timeZone: (value: string) => TimeZone;
export declare const UTC: TimeZone;
