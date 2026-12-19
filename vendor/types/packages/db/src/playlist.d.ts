import { CalendarDate } from './calendar-date.js';
import { Timestamp, Uuid } from '../../types/src/index.js';
import { Schema } from 'effect';
import { type AsCreationAttributes, type AsUpdateAttributes } from './model.js';
import type { Show } from './show.js';
import type { Tag, Track } from './track.js';
import type { Tape } from './tape.js';
export declare const playlistSchema: Schema.Struct<{
    readonly createdAt: Schema.refine<Timestamp, Schema.String>;
    readonly updatedAt: Schema.refine<Timestamp, Schema.String>;
    readonly deletedAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<Timestamp, Schema.String>>>;
    readonly id: Schema.refine<Uuid<Playlist>, Schema.String>;
    readonly name: Schema.NonEmptyString;
    readonly description: Schema.optionalKey<Schema.NullishOr<Schema.String>>;
    readonly showId: Schema.optionalKey<Schema.NullishOr<Schema.refine<Uuid<Show>, Schema.String>>>;
}>;
export interface Playlist extends Schema.Struct.Type<typeof playlistSchema.fields> {
}
export declare const playlistCreateInputSchema: Schema.Struct<{
    readonly name: Schema.NonEmptyString;
    readonly description: Schema.optionalKey<Schema.NullishOr<Schema.String>>;
    readonly showId: Schema.optionalKey<Schema.NullishOr<Schema.refine<Uuid<Show>, Schema.String>>>;
}>;
export declare const playlistUpdateInputSchema: Schema.Struct<{
    readonly name: Schema.optionalKey<Schema.NonEmptyString>;
    readonly description: Schema.optionalKey<Schema.optionalKey<Schema.NullishOr<Schema.String>>>;
    readonly showId: Schema.optionalKey<Schema.optionalKey<Schema.NullishOr<Schema.refine<Uuid<Show>, Schema.String>>>>;
}>;
export type PlaylistCreateInput = AsCreationAttributes<Playlist>;
export type PlaylistUpdateInput = AsUpdateAttributes<Playlist>;
export declare const PlaylistEntryKind: readonly ['track', 'tape', 'rule'];
export type PlaylistEntryKind = (typeof PlaylistEntryKind)[number];
export declare const RuleSelects: readonly ['track', 'tape'];
export type RuleSelects = (typeof RuleSelects)[number];
export declare const RuleSelection: readonly ['random', 'newest', 'oldest'];
export type RuleSelection = (typeof RuleSelection)[number];
export declare const playlistEntrySchema: Schema.Struct<{
    readonly createdAt: Schema.refine<Timestamp, Schema.String>;
    readonly updatedAt: Schema.refine<Timestamp, Schema.String>;
    readonly deletedAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<Timestamp, Schema.String>>>;
    readonly id: Schema.refine<Uuid<PlaylistEntry>, Schema.String>;
    readonly playlistId: Schema.refine<Uuid<Playlist>, Schema.String>;
    readonly position: Schema.Int;
    readonly kind: Schema.Literals<readonly ["track", "tape", "rule"]>;
    readonly trackId: Schema.optionalKey<Schema.NullishOr<Schema.refine<Uuid<Track>, Schema.String>>>;
    readonly tapeId: Schema.optionalKey<Schema.NullishOr<Schema.refine<Uuid<Tape>, Schema.String>>>;
    readonly selects: Schema.optionalKey<Schema.NullishOr<Schema.Literals<readonly ["track", "tape"]>>>;
    readonly tagId: Schema.optionalKey<Schema.NullishOr<Schema.refine<Uuid<Tag>, Schema.String>>>;
    readonly count: Schema.optionalKey<Schema.NullishOr<Schema.Int>>;
    readonly selection: Schema.optionalKey<Schema.NullishOr<Schema.Literals<readonly ["random", "newest", "oldest"]>>>;
}>;
export interface PlaylistEntry extends Schema.Struct.Type<typeof playlistEntrySchema.fields> {
}
export declare const playlistEntryCreateInputSchema: Schema.Struct<{
    readonly position: Schema.Int;
    readonly kind: Schema.Literals<readonly ["track", "tape", "rule"]>;
    readonly trackId: Schema.optionalKey<Schema.NullishOr<Schema.refine<Uuid<Track>, Schema.String>>>;
    readonly tapeId: Schema.optionalKey<Schema.NullishOr<Schema.refine<Uuid<Tape>, Schema.String>>>;
    readonly selects: Schema.optionalKey<Schema.NullishOr<Schema.Literals<readonly ["track", "tape"]>>>;
    readonly tagId: Schema.optionalKey<Schema.NullishOr<Schema.refine<Uuid<Tag>, Schema.String>>>;
    readonly count: Schema.optionalKey<Schema.NullishOr<Schema.Int>>;
    readonly selection: Schema.optionalKey<Schema.NullishOr<Schema.Literals<readonly ["random", "newest", "oldest"]>>>;
}>;
export type PlaylistEntryCreateInput = Omit<AsCreationAttributes<PlaylistEntry>, 'playlistId'>;
export declare const describedPlaylistEntrySchema: Schema.Struct<{
    readonly createdAt: Schema.refine<Timestamp, Schema.String>;
    readonly updatedAt: Schema.refine<Timestamp, Schema.String>;
    readonly deletedAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<Timestamp, Schema.String>>>;
    readonly id: Schema.refine<Uuid<PlaylistEntry>, Schema.String>;
    readonly playlistId: Schema.refine<Uuid<Playlist>, Schema.String>;
    readonly position: Schema.Int;
    readonly kind: Schema.Literals<readonly ["track", "tape", "rule"]>;
    readonly trackId: Schema.optionalKey<Schema.NullishOr<Schema.refine<Uuid<Track>, Schema.String>>>;
    readonly tapeId: Schema.optionalKey<Schema.NullishOr<Schema.refine<Uuid<Tape>, Schema.String>>>;
    readonly selects: Schema.optionalKey<Schema.NullishOr<Schema.Literals<readonly ["track", "tape"]>>>;
    readonly tagId: Schema.optionalKey<Schema.NullishOr<Schema.refine<Uuid<Tag>, Schema.String>>>;
    readonly count: Schema.optionalKey<Schema.NullishOr<Schema.Int>>;
    readonly selection: Schema.optionalKey<Schema.NullishOr<Schema.Literals<readonly ["random", "newest", "oldest"]>>>;
    readonly title: Schema.optionalKey<Schema.NullishOr<Schema.String>>;
    readonly artist: Schema.optionalKey<Schema.NullishOr<Schema.String>>;
    readonly tagName: Schema.optionalKey<Schema.NullishOr<Schema.String>>;
    readonly durationMs: Schema.optionalKey<Schema.NullishOr<Schema.Int>>;
}>;
export interface DescribedPlaylistEntry extends Schema.Struct.Type<typeof describedPlaylistEntrySchema.fields> {
}
export declare const playlistEntryPlaySchema: Schema.Struct<{
    readonly id: Schema.refine<Uuid<PlaylistEntryPlay>, Schema.String>;
    readonly createdAt: Schema.refine<Timestamp, Schema.String>;
    readonly playlistId: Schema.refine<Uuid<Playlist>, Schema.String>;
    readonly playlistEntryId: Schema.refine<Uuid<PlaylistEntry>, Schema.String>;
    readonly resolvedDay: Schema.refine<CalendarDate, Schema.String>;
    readonly trackId: Schema.optionalKey<Schema.NullishOr<Schema.refine<Uuid<Track>, Schema.String>>>;
    readonly tapeId: Schema.optionalKey<Schema.NullishOr<Schema.refine<Uuid<Tape>, Schema.String>>>;
    readonly playedAt: Schema.refine<Timestamp, Schema.String>;
}>;
export interface PlaylistEntryPlay extends Schema.Struct.Type<typeof playlistEntryPlaySchema.fields> {
}
export declare const playlistVersionSchema: Schema.Struct<{
    readonly id: Schema.refine<Uuid<PlaylistVersion>, Schema.String>;
    readonly createdAt: Schema.refine<Timestamp, Schema.String>;
    readonly playlistId: Schema.refine<Uuid<Playlist>, Schema.String>;
    readonly entries: Schema.fromJsonString<Schema.$Array<Schema.Struct<{
        readonly position: Schema.Int;
        readonly kind: Schema.Literals<readonly ["track", "tape", "rule"]>;
        readonly trackId: Schema.optionalKey<Schema.NullishOr<Schema.refine<Uuid<Track>, Schema.String>>>;
        readonly tapeId: Schema.optionalKey<Schema.NullishOr<Schema.refine<Uuid<Tape>, Schema.String>>>;
        readonly selects: Schema.optionalKey<Schema.NullishOr<Schema.Literals<readonly ["track", "tape"]>>>;
        readonly tagId: Schema.optionalKey<Schema.NullishOr<Schema.refine<Uuid<Tag>, Schema.String>>>;
        readonly count: Schema.optionalKey<Schema.NullishOr<Schema.Int>>;
        readonly selection: Schema.optionalKey<Schema.NullishOr<Schema.Literals<readonly ["random", "newest", "oldest"]>>>;
    }>>>;
}>;
export interface PlaylistVersion extends Schema.Struct.Type<typeof playlistVersionSchema.fields> {
}
export declare const playlistSummarySchema: Schema.Struct<{
    readonly createdAt: Schema.refine<Timestamp, Schema.String>;
    readonly updatedAt: Schema.refine<Timestamp, Schema.String>;
    readonly deletedAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<Timestamp, Schema.String>>>;
    readonly id: Schema.refine<Uuid<Playlist>, Schema.String>;
    readonly name: Schema.NonEmptyString;
    readonly description: Schema.optionalKey<Schema.NullishOr<Schema.String>>;
    readonly showId: Schema.optionalKey<Schema.NullishOr<Schema.refine<Uuid<Show>, Schema.String>>>;
    readonly ownerName: Schema.optionalKey<Schema.NullishOr<Schema.String>>;
    readonly entryCount: Schema.Int;
    readonly ruleCount: Schema.Int;
    readonly totalDurationMs: Schema.Int;
    readonly tags: Schema.$Array<Schema.NonEmptyString>;
}>;
export interface PlaylistSummary extends Schema.Struct.Type<typeof playlistSummarySchema.fields> {
}
