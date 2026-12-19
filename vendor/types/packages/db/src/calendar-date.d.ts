import { Schema } from 'effect';
export type CalendarDate = string & {
    _calendarDateBrand: 'CalendarDate';
};
export declare const CalendarDate: Schema.refine<CalendarDate, Schema.String>;
export declare const calendarDate: (value: string) => CalendarDate;
