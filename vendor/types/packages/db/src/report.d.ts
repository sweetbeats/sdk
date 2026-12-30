import { Isrc, Iswc, Timestamp, Uuid } from '../../types/src/index.js';
import { Schema } from 'effect';
import { type Airing } from './airing.js';
import { CalendarDate } from './calendar-date.js';
import { type Play } from './play.js';
import type { Show } from './show.js';
import type { Tape } from './tape.js';
import { TimeZone } from './time-zone.js';
import type { Track } from './track.js';
export declare const REPORT_MAX_DAYS = 400;
export declare const PlaysBound: Schema.Union<readonly [Schema.refine<CalendarDate, Schema.String>, Schema.refine<Timestamp, Schema.String>]>;
export type PlaysBound = typeof PlaysBound.Type;
export declare const RoyaltyExportFormat: readonly ['general', 'soundexchange', 'bmi', 'ascap', 'sesac'];
export type RoyaltyExportFormat = (typeof RoyaltyExportFormat)[number];
export declare const StoredRoyaltyFormat: readonly ["general", "soundexchange", "bmi", "ascap", "sesac", "prs"];
export type StoredRoyaltyFormat = (typeof StoredRoyaltyFormat)[number];
export declare const TransmissionCategory: readonly ['A', 'B', 'C', 'H', 'I', 'J', 'K'];
export type TransmissionCategory = (typeof TransmissionCategory)[number];
export declare const DEFAULT_TRANSMISSION_CATEGORY: "A";
export declare const ReportSpan: readonly ['quarter', 'month', 'half-may'];
export type ReportSpan = (typeof ReportSpan)[number];
export declare const reportPeriodSchema: Schema.Struct<{
    readonly from: Schema.refine<CalendarDate, Schema.String>;
    readonly to: Schema.refine<CalendarDate, Schema.String>;
    readonly timeZone: Schema.refine<TimeZone, Schema.String>;
    readonly startsAt: Schema.refine<Timestamp, Schema.String>;
    readonly endsBefore: Schema.refine<Timestamp, Schema.String>;
    readonly isDefault: Schema.Boolean;
}>;
export interface ReportPeriod extends Schema.Struct.Type<typeof reportPeriodSchema.fields> {
}
export declare const reportPlaySchema: Schema.Struct<{
    readonly id: Schema.refine<Uuid<Play>, Schema.String>;
    readonly source: Schema.Literals<readonly ["live", "backup", "clock", "import"]>;
    readonly title: Schema.NonEmptyString;
    readonly artist: Schema.optionalKey<Schema.NullishOr<Schema.String>>;
    readonly album: Schema.optionalKey<Schema.NullishOr<Schema.String>>;
    readonly trackId: Schema.optionalKey<Schema.NullishOr<Schema.refine<Uuid<Track>, Schema.String>>>;
    readonly tapeId: Schema.optionalKey<Schema.NullishOr<Schema.refine<Uuid<Tape>, Schema.String>>>;
    readonly airingId: Schema.optionalKey<Schema.NullishOr<Schema.refine<Uuid<Airing>, Schema.String>>>;
    readonly startedAt: Schema.refine<Timestamp, Schema.String>;
    readonly endedAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<Timestamp, Schema.String>>>;
    readonly listeners: Schema.Int;
    readonly isrc: Schema.optionalKey<Schema.NullishOr<Schema.decodeTo<Schema.refine<Isrc, Schema.String>, Schema.String, never, never>>>;
    readonly label: Schema.optionalKey<Schema.NullishOr<Schema.String>>;
    readonly composer: Schema.optionalKey<Schema.NullishOr<Schema.String>>;
    readonly iswc: Schema.optionalKey<Schema.NullishOr<Schema.decodeTo<Schema.refine<Iswc, Schema.String>, Schema.String, never, never>>>;
    readonly reportedTitle: Schema.optionalKey<Schema.NullishOr<Schema.NonEmptyString>>;
    readonly reportedArtist: Schema.optionalKey<Schema.NullishOr<Schema.String>>;
    readonly kind: Schema.Literals<readonly ["track", "talk", "station-id"]>;
    readonly audienceUnknown: Schema.Boolean;
}>;
export interface ReportPlay extends Schema.Struct.Type<typeof reportPlaySchema.fields> {
}
export declare const reportAiringSchema: Schema.Struct<{
    readonly id: Schema.refine<Uuid<Airing>, Schema.String>;
    readonly showId: Schema.optionalKey<Schema.NullishOr<Schema.refine<Uuid<Show>, Schema.String>>>;
    readonly showName: Schema.optionalKey<Schema.NullishOr<Schema.String>>;
    readonly startedAt: Schema.refine<Timestamp, Schema.String>;
    readonly endedAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<Timestamp, Schema.String>>>;
    readonly filledBy: Schema.Literals<readonly ["live", "backup"]>;
}>;
export interface ReportAiring extends Schema.Struct.Type<typeof reportAiringSchema.fields> {
}
export declare const royaltyRowSchema: Schema.Struct<{
    readonly title: Schema.NonEmptyString;
    readonly artist: Schema.optionalKey<Schema.NullishOr<Schema.String>>;
    readonly album: Schema.optionalKey<Schema.NullishOr<Schema.String>>;
    readonly label: Schema.optionalKey<Schema.NullishOr<Schema.String>>;
    readonly isrc: Schema.optionalKey<Schema.NullishOr<Schema.decodeTo<Schema.refine<Isrc, Schema.String>, Schema.String, never, never>>>;
    readonly composer: Schema.optionalKey<Schema.NullishOr<Schema.String>>;
    readonly iswc: Schema.optionalKey<Schema.NullishOr<Schema.decodeTo<Schema.refine<Iswc, Schema.String>, Schema.String, never, never>>>;
    readonly trackId: Schema.optionalKey<Schema.NullishOr<Schema.refine<Uuid<Track>, Schema.String>>>;
    readonly playId: Schema.optionalKey<Schema.NullishOr<Schema.refine<Uuid<Play>, Schema.String>>>;
    readonly reportedTitle: Schema.optionalKey<Schema.NullishOr<Schema.NonEmptyString>>;
    readonly reportedArtist: Schema.optionalKey<Schema.NullishOr<Schema.String>>;
    readonly performances: Schema.Int;
    readonly listenerPerformances: Schema.Int;
    readonly playedSeconds: Schema.Int;
    readonly listenerHours: Schema.Finite;
}>;
export interface RoyaltyRow extends Schema.Struct.Type<typeof royaltyRowSchema.fields> {
}
export declare const royaltyPlayEventSchema: Schema.Struct<{
    readonly id: Schema.refine<Uuid<Play>, Schema.String>;
    readonly trackId: Schema.optionalKey<Schema.NullishOr<Schema.refine<Uuid<Track>, Schema.String>>>;
    readonly title: Schema.NonEmptyString;
    readonly artist: Schema.optionalKey<Schema.NullishOr<Schema.String>>;
    readonly album: Schema.optionalKey<Schema.NullishOr<Schema.String>>;
    readonly label: Schema.optionalKey<Schema.NullishOr<Schema.String>>;
    readonly isrc: Schema.optionalKey<Schema.NullishOr<Schema.decodeTo<Schema.refine<Isrc, Schema.String>, Schema.String, never, never>>>;
    readonly composer: Schema.optionalKey<Schema.NullishOr<Schema.String>>;
    readonly iswc: Schema.optionalKey<Schema.NullishOr<Schema.decodeTo<Schema.refine<Iswc, Schema.String>, Schema.String, never, never>>>;
    readonly startedAt: Schema.refine<Timestamp, Schema.String>;
    readonly durationSeconds: Schema.Int;
    readonly listeners: Schema.Int;
}>;
export interface RoyaltyPlayEvent extends Schema.Struct.Type<typeof royaltyPlayEventSchema.fields> {
}
export declare const FiledField: readonly ['title', 'artist', 'album', 'label', 'isrc', 'writer', 'plays', 'listeners'];
export type FiledField = (typeof FiledField)[number];
export declare const royaltyTotalsSchema: Schema.Struct<{
    readonly recordings: Schema.Int;
    readonly performances: Schema.Int;
    readonly listenerPerformances: Schema.Int;
    readonly playedSeconds: Schema.Int;
    readonly listenerHours: Schema.Finite;
    readonly recordingsWithoutIsrc: Schema.Int;
    readonly performancesWithoutIsrc: Schema.Int;
    readonly recordingsFixableInLibrary: Schema.Int;
    readonly performancesWithoutLibraryTrack: Schema.Int;
    readonly playsWithUnknownAudience: Schema.Int;
}>;
export interface RoyaltyTotals extends Schema.Struct.Type<typeof royaltyTotalsSchema.fields> {
}
export declare const royaltyExcludedSchema: Schema.Struct<{
    readonly tapePerformances: Schema.Int;
    readonly openPlays: Schema.Int;
    readonly nonTrackPlays: Schema.Int;
}>;
export declare const webcastFiguresSchema: Schema.Struct<{
    readonly listenerHours: Schema.Finite;
    readonly transmittedHours: Schema.Finite;
    readonly tracksPerHour: Schema.Finite;
    readonly estimatedPerformances: Schema.Finite;
}>;
export interface WebcastFigures extends Schema.Struct.Type<typeof webcastFiguresSchema.fields> {
}
export declare const royaltyReportSchema: Schema.Struct<{
    readonly period: Schema.Struct<{
        readonly from: Schema.refine<CalendarDate, Schema.String>;
        readonly to: Schema.refine<CalendarDate, Schema.String>;
        readonly timeZone: Schema.refine<TimeZone, Schema.String>;
        readonly startsAt: Schema.refine<Timestamp, Schema.String>;
        readonly endsBefore: Schema.refine<Timestamp, Schema.String>;
        readonly isDefault: Schema.Boolean;
    }>;
    readonly rows: Schema.$Array<Schema.Struct<{
        readonly title: Schema.NonEmptyString;
        readonly artist: Schema.optionalKey<Schema.NullishOr<Schema.String>>;
        readonly album: Schema.optionalKey<Schema.NullishOr<Schema.String>>;
        readonly label: Schema.optionalKey<Schema.NullishOr<Schema.String>>;
        readonly isrc: Schema.optionalKey<Schema.NullishOr<Schema.decodeTo<Schema.refine<Isrc, Schema.String>, Schema.String, never, never>>>;
        readonly composer: Schema.optionalKey<Schema.NullishOr<Schema.String>>;
        readonly iswc: Schema.optionalKey<Schema.NullishOr<Schema.decodeTo<Schema.refine<Iswc, Schema.String>, Schema.String, never, never>>>;
        readonly trackId: Schema.optionalKey<Schema.NullishOr<Schema.refine<Uuid<Track>, Schema.String>>>;
        readonly playId: Schema.optionalKey<Schema.NullishOr<Schema.refine<Uuid<Play>, Schema.String>>>;
        readonly reportedTitle: Schema.optionalKey<Schema.NullishOr<Schema.NonEmptyString>>;
        readonly reportedArtist: Schema.optionalKey<Schema.NullishOr<Schema.String>>;
        readonly performances: Schema.Int;
        readonly listenerPerformances: Schema.Int;
        readonly playedSeconds: Schema.Int;
        readonly listenerHours: Schema.Finite;
    }>>;
    readonly totals: Schema.Struct<{
        readonly recordings: Schema.Int;
        readonly performances: Schema.Int;
        readonly listenerPerformances: Schema.Int;
        readonly playedSeconds: Schema.Int;
        readonly listenerHours: Schema.Finite;
        readonly recordingsWithoutIsrc: Schema.Int;
        readonly performancesWithoutIsrc: Schema.Int;
        readonly recordingsFixableInLibrary: Schema.Int;
        readonly performancesWithoutLibraryTrack: Schema.Int;
        readonly playsWithUnknownAudience: Schema.Int;
    }>;
    readonly webcast: Schema.Struct<{
        readonly listenerHours: Schema.Finite;
        readonly transmittedHours: Schema.Finite;
        readonly tracksPerHour: Schema.Finite;
        readonly estimatedPerformances: Schema.Finite;
    }>;
    readonly excluded: Schema.Struct<{
        readonly tapePerformances: Schema.Int;
        readonly openPlays: Schema.Int;
        readonly nonTrackPlays: Schema.Int;
    }>;
}>;
export interface RoyaltyReport extends Schema.Struct.Type<typeof royaltyReportSchema.fields> {
}
export declare const audienceAiringSchema: Schema.Struct<{
    readonly plays: Schema.Int;
    readonly playedSeconds: Schema.Int;
    readonly peakListeners: Schema.Int;
    readonly averageListeners: Schema.Finite;
    readonly listenerHours: Schema.Finite;
    readonly airingId: Schema.refine<Uuid<Airing>, Schema.String>;
    readonly startedAt: Schema.refine<Timestamp, Schema.String>;
    readonly endedAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<Timestamp, Schema.String>>>;
    readonly filledBy: Schema.Literals<readonly ["live", "backup"]>;
}>;
export interface AudienceAiring extends Schema.Struct.Type<typeof audienceAiringSchema.fields> {
}
export declare const audienceShowSchema: Schema.Struct<{
    readonly plays: Schema.Int;
    readonly playedSeconds: Schema.Int;
    readonly peakListeners: Schema.Int;
    readonly averageListeners: Schema.Finite;
    readonly listenerHours: Schema.Finite;
    readonly showId: Schema.optionalKey<Schema.NullishOr<Schema.refine<Uuid<Show>, Schema.String>>>;
    readonly name: Schema.optionalKey<Schema.NullishOr<Schema.String>>;
    readonly airingCount: Schema.Int;
    readonly airings: Schema.$Array<Schema.Struct<{
        readonly plays: Schema.Int;
        readonly playedSeconds: Schema.Int;
        readonly peakListeners: Schema.Int;
        readonly averageListeners: Schema.Finite;
        readonly listenerHours: Schema.Finite;
        readonly airingId: Schema.refine<Uuid<Airing>, Schema.String>;
        readonly startedAt: Schema.refine<Timestamp, Schema.String>;
        readonly endedAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<Timestamp, Schema.String>>>;
        readonly filledBy: Schema.Literals<readonly ["live", "backup"]>;
    }>>;
}>;
export interface AudienceShow extends Schema.Struct.Type<typeof audienceShowSchema.fields> {
}
export declare const audienceReportSchema: Schema.Struct<{
    readonly period: Schema.Struct<{
        readonly from: Schema.refine<CalendarDate, Schema.String>;
        readonly to: Schema.refine<CalendarDate, Schema.String>;
        readonly timeZone: Schema.refine<TimeZone, Schema.String>;
        readonly startsAt: Schema.refine<Timestamp, Schema.String>;
        readonly endsBefore: Schema.refine<Timestamp, Schema.String>;
        readonly isDefault: Schema.Boolean;
    }>;
    readonly shows: Schema.$Array<Schema.Struct<{
        readonly plays: Schema.Int;
        readonly playedSeconds: Schema.Int;
        readonly peakListeners: Schema.Int;
        readonly averageListeners: Schema.Finite;
        readonly listenerHours: Schema.Finite;
        readonly showId: Schema.optionalKey<Schema.NullishOr<Schema.refine<Uuid<Show>, Schema.String>>>;
        readonly name: Schema.optionalKey<Schema.NullishOr<Schema.String>>;
        readonly airingCount: Schema.Int;
        readonly airings: Schema.$Array<Schema.Struct<{
            readonly plays: Schema.Int;
            readonly playedSeconds: Schema.Int;
            readonly peakListeners: Schema.Int;
            readonly averageListeners: Schema.Finite;
            readonly listenerHours: Schema.Finite;
            readonly airingId: Schema.refine<Uuid<Airing>, Schema.String>;
            readonly startedAt: Schema.refine<Timestamp, Schema.String>;
            readonly endedAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<Timestamp, Schema.String>>>;
            readonly filledBy: Schema.Literals<readonly ["live", "backup"]>;
        }>>;
    }>>;
    readonly unattributedPlays: Schema.Int;
}>;
export interface AudienceReport extends Schema.Struct.Type<typeof audienceReportSchema.fields> {
}
