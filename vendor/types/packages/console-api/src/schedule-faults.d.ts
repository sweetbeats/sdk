import { ScheduleFaultKey } from '../../db/src/index.js';
import { Schema } from 'effect';
export declare const scheduleFaultSchemaAgrees = true;
export declare const scheduleFaultItemSchema: Schema.Union<readonly [Schema.Struct<{
    readonly kind: Schema.Literal<"live-without-backup">;
    readonly showId: Schema.refine<import("../../types/src/index.js").Uuid<import("../../db/src/index.js").Show>, Schema.String>;
    readonly blockIds: Schema.$Array<Schema.refine<import("../../types/src/index.js").Uuid<import("../../db/src/index.js").ScheduleEntry>, Schema.String>>;
    readonly id: Schema.refine<ScheduleFaultKey, Schema.String>;
}>, Schema.Struct<{
    readonly kind: Schema.Literal<"show-without-host">;
    readonly showId: Schema.refine<import("../../types/src/index.js").Uuid<import("../../db/src/index.js").Show>, Schema.String>;
    readonly blockIds: Schema.$Array<Schema.refine<import("../../types/src/index.js").Uuid<import("../../db/src/index.js").ScheduleEntry>, Schema.String>>;
    readonly id: Schema.refine<ScheduleFaultKey, Schema.String>;
}>, Schema.Struct<{
    readonly kind: Schema.Literal<"empty-rule">;
    readonly playlistId: Schema.refine<import("../../types/src/index.js").Uuid<import("../../db/src/index.js").Playlist>, Schema.String>;
    readonly entryId: Schema.refine<import("../../types/src/index.js").Uuid<import("../../db/src/index.js").PlaylistEntry>, Schema.String>;
    readonly selects: Schema.Literals<readonly ["track", "tape"]>;
    readonly blockIds: Schema.$Array<Schema.refine<import("../../types/src/index.js").Uuid<import("../../db/src/index.js").ScheduleEntry>, Schema.String>>;
    readonly id: Schema.refine<ScheduleFaultKey, Schema.String>;
}>, Schema.Struct<{
    readonly kind: Schema.Literal<"playlist-too-short">;
    readonly playlistId: Schema.refine<import("../../types/src/index.js").Uuid<import("../../db/src/index.js").Playlist>, Schema.String>;
    readonly shortfallMs: Schema.Finite;
    readonly blockIds: Schema.$Array<Schema.refine<import("../../types/src/index.js").Uuid<import("../../db/src/index.js").ScheduleEntry>, Schema.String>>;
    readonly id: Schema.refine<ScheduleFaultKey, Schema.String>;
}>, Schema.Struct<{
    readonly kind: Schema.Literal<"tape-without-audio">;
    readonly tapeId: Schema.refine<import("../../types/src/index.js").Uuid<import("../../db/src/index.js").Tape>, Schema.String>;
    readonly blockIds: Schema.$Array<Schema.refine<import("../../types/src/index.js").Uuid<import("../../db/src/index.js").ScheduleEntry>, Schema.String>>;
    readonly id: Schema.refine<ScheduleFaultKey, Schema.String>;
}>, Schema.Struct<{
    readonly kind: Schema.Literal<"window-expired">;
    readonly until: Schema.refine<import("../../db/src/index.js").CalendarDate, Schema.String>;
    readonly blockIds: Schema.$Array<Schema.refine<import("../../types/src/index.js").Uuid<import("../../db/src/index.js").ScheduleEntry>, Schema.String>>;
    readonly id: Schema.refine<ScheduleFaultKey, Schema.String>;
}>, Schema.Struct<{
    readonly kind: Schema.Literal<"recurrence-without-anchor">;
    readonly interval: Schema.Int;
    readonly blockIds: Schema.$Array<Schema.refine<import("../../types/src/index.js").Uuid<import("../../db/src/index.js").ScheduleEntry>, Schema.String>>;
    readonly id: Schema.refine<ScheduleFaultKey, Schema.String>;
}>, Schema.Struct<{
    readonly kind: Schema.Literal<"relay-without-url">;
    readonly blockIds: Schema.$Array<Schema.refine<import("../../types/src/index.js").Uuid<import("../../db/src/index.js").ScheduleEntry>, Schema.String>>;
    readonly id: Schema.refine<ScheduleFaultKey, Schema.String>;
}>]>;
export declare const scheduleFaultSelectable: readonly ['id', 'kind', 'blockIds'];
export declare const scheduleFaultProjectionSchema: Schema.Struct<{
    readonly id: Schema.refine<ScheduleFaultKey, Schema.String>;
    readonly kind: Schema.optionalKey<Schema.Literals<("empty-rule" | "live-without-backup" | "playlist-too-short" | "recurrence-without-anchor" | "relay-without-url" | "show-without-host" | "tape-without-audio" | "window-expired")[]>>;
    readonly blockIds: Schema.optionalKey<Schema.$Array<Schema.refine<import("../../types/src/index.js").Uuid<import("../../db/src/index.js").ScheduleEntry>, Schema.String>>>;
}>;
