import { Timestamp } from '../../types/src/index.js';
import { Schema } from 'effect';
export declare const SCHEDULE_OCCURRENCES_DEFAULT_DAYS = 7;
export declare const SCHEDULE_OCCURRENCES_MAX_DAYS = 31;
export declare const scheduleOccurrencesQuery: {
    from: Schema.optional<Schema.refine<Timestamp, Schema.String>>;
    to: Schema.optional<Schema.refine<Timestamp, Schema.String>>;
};
export declare const scheduleOccurrencesSuccess: Schema.$Array<Schema.Struct<{
    readonly entryId: Schema.refine<import("../../types/src/index.js").Uuid<import("../../db/src/index.js").ScheduleEntry>, Schema.String>;
    readonly source: Schema.Literals<readonly ["show", "tape", "playlist", "relay"]>;
    readonly showId: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Uuid<import("../../db/src/index.js").Show>, Schema.String>>>;
    readonly tapeId: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Uuid<import("../../db/src/index.js").Tape>, Schema.String>>>;
    readonly playlistId: Schema.optionalKey<Schema.NullishOr<Schema.refine<import("../../types/src/index.js").Uuid<import("../../db/src/index.js").Playlist>, Schema.String>>>;
    readonly startsAt: Schema.refine<Timestamp, Schema.String>;
    readonly endsAt: Schema.refine<Timestamp, Schema.String>;
}>>;
