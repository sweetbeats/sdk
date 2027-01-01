import { Schema } from 'effect';
import { Timestamp, Url, Uuid } from '../../types/src/index.js';
import { CalendarDate } from './calendar-date.js';
import { type AsCreationAttributes, type AsUpdateAttributes } from './model.js';
import { type Playlist, type PlaylistEntry } from './playlist.js';
import type { Show } from './show.js';
import type { Station } from './station.js';
import type { Tape } from './tape.js';
export declare const ScheduleKind: readonly ['default', 'window'];
export type ScheduleKind = (typeof ScheduleKind)[number];
export declare const ScheduleSource: readonly ['show', 'tape', 'playlist', 'relay'];
export declare const WeekdayOrdinal: readonly [1, 2, 3, 4, 5, -1];
export type WeekdayOrdinal = (typeof WeekdayOrdinal)[number];
export type ScheduleSource = (typeof ScheduleSource)[number];
export declare const scheduleEntrySchema: Schema.Struct<{
    readonly createdAt: Schema.refine<Timestamp, Schema.String>;
    readonly updatedAt: Schema.refine<Timestamp, Schema.String>;
    readonly deletedAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<Timestamp, Schema.String>>>;
    readonly id: Schema.refine<Uuid<ScheduleEntry>, Schema.String>;
    readonly stationId: Schema.refine<Uuid<Station>, Schema.String>;
    readonly kind: Schema.Literals<readonly ["default", "window"]>;
    readonly source: Schema.Literals<readonly ["show", "tape", "playlist", "relay"]>;
    readonly showId: Schema.optionalKey<Schema.NullishOr<Schema.refine<Uuid<Show>, Schema.String>>>;
    readonly tapeId: Schema.optionalKey<Schema.NullishOr<Schema.refine<Uuid<Tape>, Schema.String>>>;
    readonly playlistId: Schema.optionalKey<Schema.NullishOr<Schema.refine<Uuid<Playlist>, Schema.String>>>;
    readonly relayUrl: Schema.optionalKey<Schema.NullishOr<Schema.refine<Url, Schema.String>>>;
    readonly startMinute: Schema.optionalKey<Schema.NullishOr<Schema.Int>>;
    readonly endMinute: Schema.optionalKey<Schema.NullishOr<Schema.Int>>;
    readonly weekdayMask: Schema.optionalKey<Schema.NullishOr<Schema.Int>>;
    readonly effectiveFrom: Schema.optionalKey<Schema.NullishOr<Schema.refine<CalendarDate, Schema.String>>>;
    readonly effectiveUntil: Schema.optionalKey<Schema.NullishOr<Schema.refine<CalendarDate, Schema.String>>>;
    readonly recurrenceInterval: Schema.optionalKey<Schema.NullishOr<Schema.Int>>;
    readonly weekdayOrdinal: Schema.optionalKey<Schema.NullishOr<Schema.Literals<readonly [1, 2, 3, 4, 5, -1]>>>;
    readonly priority: Schema.Int;
}>;
export interface ScheduleEntry extends Schema.Struct.Type<typeof scheduleEntrySchema.fields> {
}
export declare const scheduleOccurrenceSchema: Schema.Struct<{
    readonly entryId: Schema.refine<Uuid<ScheduleEntry>, Schema.String>;
    readonly source: Schema.Literals<readonly ["show", "tape", "playlist", "relay"]>;
    readonly showId: Schema.optionalKey<Schema.NullishOr<Schema.refine<Uuid<Show>, Schema.String>>>;
    readonly tapeId: Schema.optionalKey<Schema.NullishOr<Schema.refine<Uuid<Tape>, Schema.String>>>;
    readonly playlistId: Schema.optionalKey<Schema.NullishOr<Schema.refine<Uuid<Playlist>, Schema.String>>>;
    readonly startsAt: Schema.refine<Timestamp, Schema.String>;
    readonly endsAt: Schema.refine<Timestamp, Schema.String>;
}>;
export interface ScheduleOccurrence extends Schema.Struct.Type<typeof scheduleOccurrenceSchema.fields> {
}
export declare const scheduleFaultBlockIds: Schema.$Array<Schema.refine<Uuid<ScheduleEntry>, Schema.String>>;
export declare const scheduleFaultSchema: Schema.Union<readonly [Schema.Struct<{
    readonly kind: Schema.Literal<"live-without-backup">;
    readonly showId: Schema.refine<Uuid<Show>, Schema.String>;
    readonly blockIds: Schema.$Array<Schema.refine<Uuid<ScheduleEntry>, Schema.String>>;
}>, Schema.Struct<{
    readonly kind: Schema.Literal<"show-without-host">;
    readonly showId: Schema.refine<Uuid<Show>, Schema.String>;
    readonly blockIds: Schema.$Array<Schema.refine<Uuid<ScheduleEntry>, Schema.String>>;
}>, Schema.Struct<{
    readonly kind: Schema.Literal<"empty-rule">;
    readonly playlistId: Schema.refine<Uuid<Playlist>, Schema.String>;
    readonly entryId: Schema.refine<Uuid<PlaylistEntry>, Schema.String>;
    readonly selects: Schema.Literals<readonly ["track", "tape"]>;
    readonly blockIds: Schema.$Array<Schema.refine<Uuid<ScheduleEntry>, Schema.String>>;
}>, Schema.Struct<{
    readonly kind: Schema.Literal<"playlist-too-short">;
    readonly playlistId: Schema.refine<Uuid<Playlist>, Schema.String>;
    readonly shortfallMs: Schema.Finite;
    readonly blockIds: Schema.$Array<Schema.refine<Uuid<ScheduleEntry>, Schema.String>>;
}>, Schema.Struct<{
    readonly kind: Schema.Literal<"tape-without-audio">;
    readonly tapeId: Schema.refine<Uuid<Tape>, Schema.String>;
    readonly blockIds: Schema.$Array<Schema.refine<Uuid<ScheduleEntry>, Schema.String>>;
}>, Schema.Struct<{
    readonly kind: Schema.Literal<"window-expired">;
    readonly until: Schema.refine<CalendarDate, Schema.String>;
    readonly blockIds: Schema.$Array<Schema.refine<Uuid<ScheduleEntry>, Schema.String>>;
}>, Schema.Struct<{
    readonly kind: Schema.Literal<"recurrence-without-anchor">;
    readonly interval: Schema.Int;
    readonly blockIds: Schema.$Array<Schema.refine<Uuid<ScheduleEntry>, Schema.String>>;
}>, Schema.Struct<{
    readonly kind: Schema.Literal<"relay-without-url">;
    readonly blockIds: Schema.$Array<Schema.refine<Uuid<ScheduleEntry>, Schema.String>>;
}>]>;
export declare const scheduleFaultKinds: ("empty-rule" | "live-without-backup" | "playlist-too-short" | "recurrence-without-anchor" | "relay-without-url" | "show-without-host" | "tape-without-audio" | "window-expired")[];
export type ScheduleFaultKey = string & {
    _scheduleFaultKeyBrand: 'ScheduleFaultKey';
};
export declare const ScheduleFaultKey: Schema.refine<ScheduleFaultKey, Schema.String>;
export declare const scheduleFaultKey: (fault: typeof scheduleFaultSchema.Type) => ScheduleFaultKey;
export declare const scheduleEntryCreateInputSchema: Schema.Struct<{
    readonly kind: Schema.Literals<readonly ["default", "window"]>;
    readonly source: Schema.Literals<readonly ["show", "tape", "playlist", "relay"]>;
    readonly showId: Schema.optionalKey<Schema.NullishOr<Schema.refine<Uuid<Show>, Schema.String>>>;
    readonly tapeId: Schema.optionalKey<Schema.NullishOr<Schema.refine<Uuid<Tape>, Schema.String>>>;
    readonly playlistId: Schema.optionalKey<Schema.NullishOr<Schema.refine<Uuid<Playlist>, Schema.String>>>;
    readonly relayUrl: Schema.optionalKey<Schema.NullishOr<Schema.refine<Url, Schema.String>>>;
    readonly startMinute: Schema.optionalKey<Schema.NullishOr<Schema.Int>>;
    readonly endMinute: Schema.optionalKey<Schema.NullishOr<Schema.Int>>;
    readonly weekdayMask: Schema.optionalKey<Schema.NullishOr<Schema.Int>>;
    readonly effectiveFrom: Schema.optionalKey<Schema.NullishOr<Schema.refine<CalendarDate, Schema.String>>>;
    readonly effectiveUntil: Schema.optionalKey<Schema.NullishOr<Schema.refine<CalendarDate, Schema.String>>>;
    readonly recurrenceInterval: Schema.optionalKey<Schema.NullishOr<Schema.Int>>;
    readonly weekdayOrdinal: Schema.optionalKey<Schema.NullishOr<Schema.Literals<readonly [1, 2, 3, 4, 5, -1]>>>;
    readonly priority: Schema.Int;
}>;
export declare const scheduleEntryUpdateInputSchema: Schema.Struct<{
    readonly kind: Schema.optionalKey<Schema.Literals<readonly ["default", "window"]>>;
    readonly source: Schema.optionalKey<Schema.Literals<readonly ["show", "tape", "playlist", "relay"]>>;
    readonly showId: Schema.optionalKey<Schema.optionalKey<Schema.NullishOr<Schema.refine<Uuid<Show>, Schema.String>>>>;
    readonly tapeId: Schema.optionalKey<Schema.optionalKey<Schema.NullishOr<Schema.refine<Uuid<Tape>, Schema.String>>>>;
    readonly playlistId: Schema.optionalKey<Schema.optionalKey<Schema.NullishOr<Schema.refine<Uuid<Playlist>, Schema.String>>>>;
    readonly relayUrl: Schema.optionalKey<Schema.optionalKey<Schema.NullishOr<Schema.refine<Url, Schema.String>>>>;
    readonly startMinute: Schema.optionalKey<Schema.optionalKey<Schema.NullishOr<Schema.Int>>>;
    readonly endMinute: Schema.optionalKey<Schema.optionalKey<Schema.NullishOr<Schema.Int>>>;
    readonly weekdayMask: Schema.optionalKey<Schema.optionalKey<Schema.NullishOr<Schema.Int>>>;
    readonly effectiveFrom: Schema.optionalKey<Schema.optionalKey<Schema.NullishOr<Schema.refine<CalendarDate, Schema.String>>>>;
    readonly effectiveUntil: Schema.optionalKey<Schema.optionalKey<Schema.NullishOr<Schema.refine<CalendarDate, Schema.String>>>>;
    readonly recurrenceInterval: Schema.optionalKey<Schema.optionalKey<Schema.NullishOr<Schema.Int>>>;
    readonly weekdayOrdinal: Schema.optionalKey<Schema.optionalKey<Schema.NullishOr<Schema.Literals<readonly [1, 2, 3, 4, 5, -1]>>>>;
    readonly priority: Schema.optionalKey<Schema.Int>;
}>;
export type ScheduleEntryCreateInput = Omit<AsCreationAttributes<ScheduleEntry>, 'stationId'>;
export type ScheduleEntryUpdateInput = AsUpdateAttributes<Omit<ScheduleEntry, 'stationId'>>;
export declare const Weekday: readonly ['monday', 'tuesday', 'wednesday', 'thursday', 'friday', 'saturday', 'sunday'];
export type Weekday = (typeof Weekday)[number];
export declare const weekdayBit: (day: Weekday) => number;
