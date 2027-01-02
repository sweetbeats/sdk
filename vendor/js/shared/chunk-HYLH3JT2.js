import {
  AuxEventId
} from "./chunk-PFRFP2XM.js";
import {
  BooleanFromInteger,
  Email,
  ExternalId,
  HexColor,
  Hostname,
  Isrc,
  Iswc,
  MediaType,
  MemberId,
  ObjectKey,
  Secret,
  SecretHash,
  Slug,
  SshHostKeyFingerprint,
  SshPublicKey,
  Timestamp,
  Url,
  Uuid,
  anyOf,
  isNonNil
} from "./chunk-F23KRVOZ.js";

// packages/db/src/vocabulary.ts
var AuditedAuxEntity = [
  "station",
  "track",
  "tag",
  "playlist",
  "scheduleEntry",
  "tape",
  "show",
  "team",
  "play",
  "role",
  "liveGrant",
  "audit",
  "view",
  "retentionRule",
  "retentionRun",
  "reportDelivery",
  "royaltyTarget",
  "royaltySubmission",
  "royaltyIssue",
  "historyImport",
  "royaltySurvey",
  "audienceImport"
];
var ConsoleAuxEntity = [
  ...AuditedAuxEntity,
  "preference",
  "royaltyPeriodCheck",
  "playExport"
];
var ConsoleEventName = [
  "play.started",
  "play.ended",
  "air.live",
  "air.backup",
  "air.off",
  "airing.started",
  "airing.ended",
  "recording.created",
  "recording.published",
  "track.ready",
  "track.failed",
  "schedule.changed",
  "show.changed",
  "playlist.changed",
  "team.changed"
];

// packages/db/src/calendar-date.ts
import { Schema } from "effect";
import isNil from "lodash/isNil.js";
var PATTERN = /^(\d{4})-(\d{2})-(\d{2})$/;
var isCalendarDate = (value) => {
  const match = PATTERN.exec(value);
  if (isNil(match)) {
    return false;
  }
  const year = Number(match[1]);
  const month = Number(match[2]);
  const day = Number(match[3]);
  const asUtc = new Date(Date.UTC(year, month - 1, day));
  return asUtc.getUTCFullYear() === year && asUtc.getUTCMonth() === month - 1 && asUtc.getUTCDate() === day;
};
var CalendarDate = Schema.String.pipe(Schema.refine(isCalendarDate));

// packages/db/src/report.ts
import { Schema as Schema6 } from "effect";

// packages/db/src/airing.ts
import { Schema as Schema3, Struct as Struct2 } from "effect";

// packages/db/src/model.ts
import { Schema as Schema2, Struct } from "effect";
var nullish = (schema) => Schema2.optionalKey(Schema2.NullishOr(schema));
var timeFields = {
  createdAt: Timestamp,
  updatedAt: Timestamp,
  deletedAt: nullish(Timestamp)
};
var MODEL_OMIT = ["id", "createdAt", "updatedAt", "deletedAt"];
var modelFields = () => ({ id: Uuid(), ...timeFields });

// packages/db/src/airing.ts
var AiringFilledBy = ["live", "backup"];
var airingSchema = Schema3.Struct({
  ...modelFields(),
  stationId: Uuid(),
  // Null is an unscheduled live broadcast — the encoder went on air with
  // nothing on the schedule covering the moment.
  showId: nullish(Uuid()),
  // Which schedule row it resolved from, if any — the evidence for `showId`
  // rather than something a consumer has to re-derive.
  scheduleEntryId: nullish(Uuid()),
  startedAt: Timestamp,
  // Null while on air.
  endedAt: nullish(Timestamp),
  // Whether the host connected live, or the show's backup playlist ran in
  // their place.
  filledBy: Schema3.Literals(AiringFilledBy)
});
var airingCreateInputSchema = airingSchema.mapFields(
  Struct2.omit([...MODEL_OMIT, "stationId"])
);
var airingUpdateInputSchema = Schema3.Struct(
  Struct2.map(airingCreateInputSchema.fields, Schema3.optionalKey)
);

// packages/db/src/play.ts
import { Schema as Schema4 } from "effect";
var PlaySource = ["live", "backup", "clock", "import"];
var Catalogue = ["spotify", "appleMusic", "tidal"];
var PlayKind = ["track", "talk", "station-id"];
var PlayCorrelation = ["pending", "matched", "no-match", "rejected"];
var playSchema = Schema4.Struct({
  ...modelFields(),
  stationId: Uuid(),
  source: Schema4.Literals(PlaySource),
  title: Schema4.NonEmptyString,
  artist: nullish(Schema4.String),
  album: nullish(Schema4.String),
  trackId: nullish(Uuid()),
  tapeId: nullish(Uuid()),
  stationTrackId: nullish(Uuid()),
  airingId: nullish(Uuid()),
  showId: nullish(Uuid()),
  playlistId: nullish(Uuid()),
  playlistEntryId: nullish(Uuid()),
  rule: nullish(Schema4.String),
  startedAt: Timestamp,
  endedAt: nullish(Timestamp),
  listeners: Schema4.Int.check(Schema4.isGreaterThanOrEqualTo(0)),
  // What the catalogue found for a live play, beside what the encoder said.
  // `title`/`artist` above stay the reported words and are never overwritten;
  // everything here is null until the platform confirmed the pair, and is
  // cleared again when a member rejects the match.
  isrc: nullish(Isrc),
  label: nullish(Schema4.String),
  // Composition credits for PRO reporting (BMI, ASCAP, SESAC), alongside the
  // recording's own ISRC and label. Null until a catalogue supplies them.
  composer: nullish(Schema4.String),
  iswc: nullish(Iswc),
  // A member's correction, which a royalty report reads before anything above.
  // A lookup never writes these.
  correctedIsrc: nullish(Isrc),
  correctedArtist: nullish(Schema4.String),
  correctedComposer: nullish(Schema4.String),
  matchedTitle: nullish(Schema4.NonEmptyString),
  matchedArtist: nullish(Schema4.String),
  matchedAlbum: nullish(Schema4.String),
  artworkUrl: nullish(Url),
  // The catalogue `artworkUrl` came from, which a provider's terms ask to be
  // credited. Null whenever `artworkUrl` is.
  artworkSource: nullish(Schema4.Literals(Catalogue)),
  spotifyId: nullish(ExternalId("spotifyTrack")),
  appleMusicId: nullish(ExternalId("appleMusicSong")),
  tidalId: nullish(ExternalId("tidalTrack")),
  correlation: nullish(Schema4.Literals(PlayCorrelation)),
  correlatedAt: nullish(Timestamp),
  kind: Schema4.Literals(PlayKind),
  // The history import a play came from, for a play whose source is `import`.
  historyImportId: nullish(Uuid())
});

// packages/db/src/time-zone.ts
import { Schema as Schema5 } from "effect";
var isTimeZone = (value) => {
  try {
    new Intl.DateTimeFormat("en-US", { timeZone: value });
    return true;
  } catch {
    return false;
  }
};
var TimeZone = Schema5.String.pipe(Schema5.refine(isTimeZone));
var timeZone = (value) => Schema5.decodeUnknownSync(TimeZone)(value);
var UTC = timeZone("UTC");

// packages/db/src/report.ts
var PlaysBound = Schema6.Union([CalendarDate, Timestamp]);
var RoyaltyExportFormat = ["general", "soundexchange", "bmi", "ascap", "sesac"];
var StoredRoyaltyFormat = [...RoyaltyExportFormat, "prs"];
var TransmissionCategory = ["A", "B", "C", "H", "I", "J", "K"];
var ReportSpan = ["quarter", "month", "half-may"];
var reportPeriodSchema = Schema6.Struct({
  from: CalendarDate,
  to: CalendarDate,
  timeZone: TimeZone,
  startsAt: Timestamp,
  endsBefore: Timestamp,
  // True when the station did not name a period and this is the last complete
  // period for the request's span.
  isDefault: Schema6.Boolean
});
var Count = Schema6.Int.check(Schema6.isGreaterThanOrEqualTo(0));
var Measure = Schema6.Finite.check(Schema6.isGreaterThanOrEqualTo(0));
var reportPlaySchema = Schema6.Struct({
  id: Uuid(),
  source: Schema6.Literals(PlaySource),
  title: Schema6.NonEmptyString,
  artist: nullish(Schema6.String),
  album: nullish(Schema6.String),
  trackId: nullish(Uuid()),
  tapeId: nullish(Uuid()),
  airingId: nullish(Uuid()),
  startedAt: Timestamp,
  endedAt: nullish(Timestamp),
  listeners: Count,
  isrc: nullish(Isrc),
  label: nullish(Schema6.String),
  composer: nullish(Schema6.String),
  iswc: nullish(Iswc),
  reportedTitle: nullish(Schema6.NonEmptyString),
  reportedArtist: nullish(Schema6.String),
  // A royalty row is a recording, so only a `track` is one: talk and a station
  // ID count toward listening, and toward nothing else.
  kind: Schema6.Literals(PlayKind),
  // Nobody measured this play's audience: an imported play whose file had no
  // listener figure for it. Its `listeners` is 0 and means nothing.
  audienceUnknown: Schema6.Boolean
});
var reportAiringSchema = Schema6.Struct({
  id: Uuid(),
  showId: nullish(Uuid()),
  showName: nullish(Schema6.String),
  startedAt: Timestamp,
  endedAt: nullish(Timestamp),
  filledBy: Schema6.Literals(AiringFilledBy)
});
var royaltyRowSchema = Schema6.Struct({
  title: Schema6.NonEmptyString,
  artist: nullish(Schema6.String),
  album: nullish(Schema6.String),
  label: nullish(Schema6.String),
  isrc: nullish(Isrc),
  composer: nullish(Schema6.String),
  iswc: nullish(Iswc),
  // A library track this recording came from, when one did. A row with no ISRC
  // and a track is fixed in the library; one with no track (a live play the
  // platform did not match, or a clock play, which carry only a title and an
  // artist) cannot be.
  trackId: nullish(Uuid()),
  // The first play of this recording: the one a correction of the row is made
  // on.
  playId: nullish(Uuid()),
  // The words a DJ's encoder sent for the first play of this recording that
  // was matched, when they are not the recording's own title and artist. Null
  // for a row with no matched play.
  reportedTitle: nullish(Schema6.NonEmptyString),
  reportedArtist: nullish(Schema6.String),
  // How many times it was played: SoundExchange's play frequency, "the number
  // of times a sound recording is publicly performed by a Service during the
  // relevant period, without respect to the number of listeners".
  performances: Count,
  // The sum, over its plays, of the origin's listener count when each began:
  // SoundExchange's actual total performances, where "if 100 listeners receive
  // any portion of a single transmission of a sound recording, that
  // transmission accrued 100 performances". An estimate, for the reasons
  // `listenerHours` is.
  listenerPerformances: Count,
  // Airtime summed over the performances.
  playedSeconds: Count,
  // The sum, over the performances, of the origin's listener count when the
  // performance started times its length, in hours. An approximation: it
  // samples the audience once per performance and holds it fixed to the end.
  listenerHours: Measure
});
var royaltyPlayEventSchema = Schema6.Struct({
  id: Uuid(),
  trackId: nullish(Uuid()),
  title: Schema6.NonEmptyString,
  artist: nullish(Schema6.String),
  album: nullish(Schema6.String),
  label: nullish(Schema6.String),
  isrc: nullish(Isrc),
  composer: nullish(Schema6.String),
  iswc: nullish(Iswc),
  startedAt: Timestamp,
  durationSeconds: Count,
  listeners: Count
});
var FiledField = [
  "title",
  "artist",
  "album",
  "label",
  "isrc",
  "writer",
  "plays",
  "listeners"
];
var royaltyTotalsSchema = Schema6.Struct({
  recordings: Count,
  performances: Count,
  listenerPerformances: Count,
  playedSeconds: Count,
  listenerHours: Measure,
  recordingsWithoutIsrc: Count,
  performancesWithoutIsrc: Count,
  // Of `recordingsWithoutIsrc`, the ones with a library track to edit.
  recordingsFixableInLibrary: Count,
  // Performances in the rows without an ISRC that have no library track, so
  // no ISRC can be added to them: a live play the platform did not match, and
  // a clock play, carry a title and an artist and nothing else.
  performancesWithoutLibraryTrack: Count,
  // Closed plays in the period whose listener count nobody measured: plays
  // brought in from an earlier history before its audience was. Every listener
  // figure above treats them as heard by nobody, so a filing over them would
  // under-report.
  playsWithUnknownAudience: Count
});
var royaltyExcludedSchema = Schema6.Struct({
  // Plays of a recorded show. The music inside a recording is not itemised.
  tapePerformances: Count,
  // A play with no end yet has no length and is not counted.
  openPlays: Count,
  // Talk and station IDs, which are not recordings. Their listening still counts
  // in the webcast figures.
  nonTrackPlays: Count
});
var webcastFiguresSchema = Schema6.Struct({
  // Aggregate Tuning Hours: the listener-hours of every closed play, each the
  // listener count at its start held for its length. The same on every row of
  // a SoundExchange file.
  listenerHours: Measure,
  // The hours the station transmitted: the summed length of every closed
  // play. A station with gaps in its log transmitted fewer hours than the
  // period holds.
  transmittedHours: Measure,
  // Tracks webcast per transmitted hour: the plays in the royalty rows over
  // `transmittedHours`.
  tracksPerHour: Measure,
  // PPL's performances: tracks per hour times listener-hours.
  estimatedPerformances: Measure
});
var royaltyReportSchema = Schema6.Struct({
  period: reportPeriodSchema,
  rows: Schema6.Array(royaltyRowSchema),
  totals: royaltyTotalsSchema,
  webcast: webcastFiguresSchema,
  excluded: royaltyExcludedSchema
});
var audienceFigures = {
  plays: Count,
  playedSeconds: Count,
  // The highest listener count seen when any play in it started.
  peakListeners: Count,
  // The mean of those counts, each weighted by the play's length.
  averageListeners: Measure,
  listenerHours: Measure
};
var audienceAiringSchema = Schema6.Struct({
  airingId: Uuid(),
  startedAt: Timestamp,
  endedAt: nullish(Timestamp),
  filledBy: Schema6.Literals(AiringFilledBy),
  ...audienceFigures
});
var audienceShowSchema = Schema6.Struct({
  // Null is the unscheduled broadcasts: airings that resolved to no show.
  showId: nullish(Uuid()),
  name: nullish(Schema6.String),
  airingCount: Count,
  ...audienceFigures,
  airings: Schema6.Array(audienceAiringSchema)
});
var audienceReportSchema = Schema6.Struct({
  period: reportPeriodSchema,
  shows: Schema6.Array(audienceShowSchema),
  // Plays in the period that belong to no airing (a clock station's rotation
  // opens none). Their audience is not attributed to any show.
  unattributedPlays: Count
});

// packages/db/src/station.ts
import { Effect, Schema as Schema8, Struct as Struct3 } from "effect";

// packages/db/src/station-brand.ts
import { Schema as Schema7 } from "effect";
var BrandImageType = [
  "image/png",
  "image/jpeg",
  "image/webp",
  "image/x-icon",
  "image/svg+xml"
];
var BRAND_LIMITS = {
  logo: {
    maxBytes: 1024 * 1024,
    types: ["image/png", "image/jpeg", "image/webp", "image/svg+xml"]
  },
  favicon: {
    maxBytes: 512 * 1024,
    types: ["image/png", "image/jpeg", "image/webp", "image/x-icon", "image/svg+xml"]
  },
  share: {
    maxBytes: 1024 * 1024,
    types: ["image/png", "image/jpeg", "image/webp"]
  }
};
var BrandHash = Schema7.String.pipe(
  Schema7.refine((value) => /^[0-9a-f]{32}$/.test(value))
);
var BRAND_KEY_PATTERN = /^brand\/(logo|favicon|share)\.([0-9a-f]{32})\.(png|jpg|webp|ico|svg)$/;
var BrandObjectKey = (kind) => Schema7.String.pipe(
  Schema7.refine((value) => {
    const match = BRAND_KEY_PATTERN.exec(value);
    return isNonNil(match) && match[1] === kind;
  })
);
var assetSchema = (kind) => Schema7.Struct({
  key: BrandObjectKey(kind),
  contentType: Schema7.Literals(BrandImageType),
  bytes: Schema7.Int.check(Schema7.isGreaterThanOrEqualTo(0)),
  hash: BrandHash
});
var brandAssetSchemas = {
  logo: assetSchema("logo"),
  favicon: assetSchema("favicon"),
  share: assetSchema("share")
};
var themeAssetsSchema = Schema7.Struct({
  logo: Schema7.optionalKey(brandAssetSchemas.logo),
  favicon: Schema7.optionalKey(brandAssetSchemas.favicon),
  share: Schema7.optionalKey(brandAssetSchemas.share)
});
var themeAssetsField = nullish(themeAssetsSchema);
var themeAssetsFromJson = Schema7.fromJsonString(themeAssetsSchema);
var brandShapeSchema = Schema7.Union([
  Schema7.Struct({ shape: Schema7.Literal("any") }),
  Schema7.Struct({ shape: Schema7.Literal("square") }),
  Schema7.Struct({ shape: Schema7.Literal("exact"), width: Schema7.Int, height: Schema7.Int })
]);
var SvgFindingCode = [
  "script",
  "eventAttribute",
  "javascriptUrl",
  "foreignObject",
  "externalReference",
  "entityDeclaration"
];
var svgFindingSchema = Schema7.Struct({
  code: Schema7.Literals(SvgFindingCode),
  // The offending text, cut short.
  detail: Schema7.String
});
var brandRefusalSchema = Schema7.Union([
  Schema7.Struct({ reason: Schema7.Literal("lengthRequired") }),
  Schema7.Struct({ reason: Schema7.Literal("tooLarge"), maxBytes: Schema7.Int }),
  Schema7.Struct({ reason: Schema7.Literal("unsupportedType") }),
  Schema7.Struct({
    reason: Schema7.Literal("typeNotAllowed"),
    contentType: Schema7.Literals(BrandImageType)
  }),
  Schema7.Struct({ reason: Schema7.Literal("unsafeSvg"), findings: Schema7.Array(svgFindingSchema) }),
  // The image's own header gives no size, so it cannot be held to the kind's.
  Schema7.Struct({ reason: Schema7.Literal("unreadableSize"), required: brandShapeSchema }),
  Schema7.Struct({
    reason: Schema7.Literal("wrongSize"),
    width: Schema7.Int,
    height: Schema7.Int,
    required: brandShapeSchema
  }),
  // Another change to the station's brand is in progress.
  Schema7.Struct({ reason: Schema7.Literal("busy") })
]);

// packages/db/src/station.ts
var StationSource = ["live", "clock"];
var LivePolicy = ["anytime", "scheduled"];
var RecordingPolicy = ["off", "live", "everything"];
var recordingTagRuleSchema = Schema8.Union([
  Schema8.Struct({ kind: Schema8.Literal("fixed"), name: Schema8.NonEmptyString }),
  Schema8.Struct({ kind: Schema8.Literal("show") }),
  Schema8.Struct({ kind: Schema8.Literal("host") })
]);
var IntroKind = ["none", "track", "tag"];
var introSchema = Schema8.Union([
  Schema8.Struct({ kind: Schema8.Literal("none") }),
  Schema8.Struct({ kind: Schema8.Literal("track"), trackId: Uuid() }),
  Schema8.Struct({ kind: Schema8.Literal("tag"), tagId: Uuid() })
]);
var countryCodeSchema = Schema8.String.pipe(
  Schema8.refine((value) => /^[A-Z]{2}$/.test(value))
);
var ipOrCidrSchema = Schema8.String.pipe(
  Schema8.refine(
    (value) => /^(\d{1,3}(?:\.\d{1,3}){3}(?:\/\d{1,2})?|[0-9a-fA-F:]+(?:\/\d{1,3})?)$/.test(value)
  )
);
var STATION_SLUG_PATTERN = /^[a-z0-9][a-z0-9-]{1,38}[a-z0-9]$/;
var StationSlug = Slug(STATION_SLUG_PATTERN);
var stationSchema = Schema8.Struct({
  ...modelFields(),
  // Stable, human-readable, and the DO instance name. Changing it re-points the
  // station at a fresh, empty Durable Object, so treat it as immutable once on
  // air — that is why it is omitted from the update schema below.
  slug: StationSlug,
  name: Schema8.NonEmptyString,
  description: nullish(Schema8.String),
  source: Schema8.Literals(StationSource),
  // The anchor the synced-playlist clock counts from. Meaningless for a `live`
  // station and harmless to carry: `(now − epoch) mod totalDuration` is only
  // evaluated by Phase.
  epoch: Timestamp,
  // The station's own clock, as an IANA name (`Europe/London`) — never a UTC
  // offset, because an offset is a property of an instant rather than of a
  // station and changes twice a year under it.
  //
  // Every schedule window is read in this zone. Defaults to UTC, which is what
  // the schedule silently meant before the column existed. issue#4.
  timezone: TimeZone,
  // Whether a connected live source reaches air the instant it authenticates,
  // or only during its scheduled slot. Meaningless for a `clock` station (there
  // is no live ingest to gate) and harmless to carry there.
  livePolicy: Schema8.Literals(LivePolicy),
  // Grace window past a live block's scheduled end before the source is cut
  // off. Zero (the default) is a hard cutoff. issue#95.
  overrunMs: Schema8.Int.check(Schema8.isGreaterThanOrEqualTo(0)),
  recordingPolicy: Schema8.Literals(RecordingPolicy),
  recordingTagRules: Schema8.Array(recordingTagRuleSchema),
  // What plays once at the top of a block that names no show, or whose show
  // sets no intro of its own. issue#96.
  intro: introSchema,
  // Whether a member source that goes live at the top of a block is held until
  // its intro has played, rather than taking air immediately. The station-wide
  // ingest token is never held either way. issue#96.
  introHoldsLive: Schema8.Boolean,
  // Whether a guest may sign in anonymously and get the fixed, view-only
  // guest role (`packages/auth/src/permissions.ts`) — issue#233. Off by
  // default: this is what turns a station's own try-it sandbox on, or lets
  // any station offer the same public read-only demo of itself. Gated a
  // second way at sign-in time regardless of this flag: a Turnstile token
  // verified against `TURNSTILE_SECRET`, refused if that binding is absent —
  // see `workers/console/src/auth.ts`.
  guestSignInEnabled: Schema8.Boolean,
  // Whether the live listener count is readable without signing in: Reverb's
  // public `/listeners` answers it, and refuses while this is off. The
  // console's own copy is `listeners:view-live` whatever this says. Off by
  // default — issue#375.
  listenerCountPublic: Schema8.Boolean,
  // Whether the platform may show this station in the public directory on the
  // marketing site: its name, the show on air, its listener count and a play
  // button. A station that has not opted in answers the platform's directory
  // read with whether it is on air and nothing that names it
  // (`stationDirectoryReadingSchema`). Independent of `listenerCountPublic`,
  // which governs the station's own `/listeners` route. Off by default —
  // issue#447.
  listedInDirectory: Schema8.Boolean,
  // Stream access, applied to the media plane only (the playlist, segments,
  // the continuous stream, tapes and track audio) — see
  // `workers/reverb/migrations/0052_stream_access.sql`. Deny wins over
  // allow; an empty allow list means every country is admitted.
  streamAllowedCountries: Schema8.Array(countryCodeSchema),
  streamDeniedCountries: Schema8.Array(countryCodeSchema),
  streamDeniedIps: Schema8.Array(ipOrCidrSchema),
  // The accent the station's console, embed and front page are drawn in —
  // issue#10. Absent or null is the platform's own colour. The shape is checked
  // here and the contrast against the dark ground in the console's write
  // (`checkAccent` in `@sweet.beats/ui`), which can answer with the
  // ratio a schema failure cannot carry.
  themeAccent: nullish(HexColor),
  // The station's logo, favicon and share image (issue#410): per slot, the
  // object's key in the station's bucket, its type, size and content hash. Absent
  // or null is the platform default. Written only by the console's byte routes,
  // which check the bytes, so it is not in the create or update shapes below.
  themeAssets: themeAssetsField
});
var stationCreateInputSchema = stationSchema.mapFields(Struct3.omit([...MODEL_OMIT, "themeAssets"])).mapFields((fields) => ({
  ...fields,
  timezone: Schema8.optionalKey(fields.timezone),
  livePolicy: Schema8.optionalKey(fields.livePolicy),
  overrunMs: Schema8.optionalKey(fields.overrunMs),
  recordingPolicy: Schema8.optionalKey(fields.recordingPolicy),
  recordingTagRules: Schema8.optionalKey(fields.recordingTagRules),
  intro: Schema8.optionalKey(fields.intro),
  introHoldsLive: Schema8.optionalKey(fields.introHoldsLive),
  guestSignInEnabled: Schema8.optionalKey(fields.guestSignInEnabled),
  listenerCountPublic: Schema8.optionalKey(fields.listenerCountPublic),
  listedInDirectory: Schema8.optionalKey(fields.listedInDirectory),
  streamAllowedCountries: Schema8.optionalKey(fields.streamAllowedCountries),
  streamDeniedCountries: Schema8.optionalKey(fields.streamDeniedCountries),
  streamDeniedIps: Schema8.optionalKey(fields.streamDeniedIps)
}));
var stationCreatePayloadSchema = Schema8.Struct({
  ...stationCreateInputSchema.fields,
  id: stationSchema.fields.id
});
var stationUpdateInputSchema = Schema8.Struct({
  ...Struct3.map(Struct3.omit(stationCreateInputSchema.fields, ["slug"]), Schema8.optionalKey),
  id: stationSchema.fields.id
});
var stationRowSchema = Schema8.Struct({
  ...Struct3.omit(stationSchema.fields, [
    "recordingTagRules",
    "intro",
    "introHoldsLive",
    "guestSignInEnabled",
    "listenerCountPublic",
    "listedInDirectory",
    "streamAllowedCountries",
    "streamDeniedCountries",
    "streamDeniedIps",
    "themeAssets"
  ]),
  themeAssets: nullish(themeAssetsFromJson),
  recordingTagRules: Schema8.fromJsonString(Schema8.Array(recordingTagRuleSchema)),
  introKind: Schema8.Literals(IntroKind),
  introTrackId: nullish(Uuid()),
  introTagId: nullish(Uuid()),
  introHoldsLive: BooleanFromInteger,
  guestSignInEnabled: BooleanFromInteger,
  listenerCountPublic: BooleanFromInteger,
  listedInDirectory: BooleanFromInteger,
  streamAllowedCountries: Schema8.fromJsonString(Schema8.Array(countryCodeSchema)),
  streamDeniedCountries: Schema8.fromJsonString(Schema8.Array(countryCodeSchema)),
  streamDeniedIps: Schema8.fromJsonString(Schema8.Array(ipOrCidrSchema))
});
var decodeStationRow = Schema8.decodeUnknownEffect(stationRowSchema);

// packages/db/src/tape.ts
import { Schema as Schema9, Struct as Struct4 } from "effect";
var TapeKind = ["file", "manifest"];
var TAPE_SLUG_PATTERN = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;
var TapeSlug = Slug(TAPE_SLUG_PATTERN);
var tapeBaseSchema = Schema9.Struct({
  ...modelFields(),
  stationId: Uuid(),
  // The pretty path (`/tape/:slug`). Unique per station.
  slug: TapeSlug,
  title: Schema9.NonEmptyString,
  description: nullish(Schema9.String),
  kind: Schema9.Literals(TapeKind),
  durationMs: Schema9.Int.check(Schema9.isGreaterThanOrEqualTo(0)),
  // When the broadcast happened, which is not when the row was written — a
  // retention roll archives yesterday.
  recordedAt: Timestamp,
  // Null means unpublished: the catalog hides it and the audio route demands a
  // signed URL. Publishing is setting this, never moving bytes.
  publishedAt: nullish(Timestamp),
  objectKey: nullish(ObjectKey),
  contentType: nullish(MediaType),
  bytes: nullish(Schema9.Int.check(Schema9.isGreaterThanOrEqualTo(0))),
  manifestKey: nullish(ObjectKey),
  // Whether the audio this row names is confirmed to exist — stamped when the
  // object is written, never set by a client. A tape whose audio never landed
  // is a row the schedule can still name, which is exactly the fault the
  // schedule lint exists to find: without this it reads as a tape that will
  // play. issue#46.
  hasAudio: BooleanFromInteger,
  // Which occurrence of a show this is a recording of, if any — set by the
  // retention roll from the airing covering the day it archived. Null for a
  // tape the roll could tie to no airing (broadcast before the feature
  // shipped, or an upload with no live session behind it) and for a `file`
  // tape, which is never the retention roll's doing. issue#25.
  airingId: nullish(Uuid()),
  // The running balance `playlist_entry_plays` is the ledger of — incremented
  // by `DelayLine` once a day a playlist resolves to this tape, never by a
  // client.
  playCount: Schema9.Int.check(Schema9.isGreaterThanOrEqualTo(0)),
  lastPlayedAt: nullish(Timestamp),
  // When the retention purge removed this tape's R2 objects — issue#278.
  // Distinct from `deletedAt`: a soft-deleted row is in the trash and still
  // restorable; once this is set its bytes are gone and a restore is
  // refused. Never set by a client.
  purgedAt: nullish(Timestamp)
});
var fileTapeSchema = Schema9.Struct({
  ...tapeBaseSchema.fields,
  kind: Schema9.Literal("file"),
  objectKey: ObjectKey,
  contentType: MediaType,
  bytes: Schema9.Int.check(Schema9.isGreaterThanOrEqualTo(0)),
  manifestKey: Schema9.Null
});
var manifestTapeSchema = Schema9.Struct({
  ...tapeBaseSchema.fields,
  kind: Schema9.Literal("manifest"),
  objectKey: Schema9.Null,
  contentType: Schema9.Null,
  bytes: Schema9.Null,
  manifestKey: ObjectKey
});
var materializedTapeSchema = Schema9.Union([fileTapeSchema, manifestTapeSchema]);
var taggedFields = {
  tags: Schema9.Array(Schema9.NonEmptyString),
  showId: nullish(Uuid())
};
var taggedFileTapeSchema = Schema9.Struct({
  ...fileTapeSchema.fields,
  ...taggedFields
}).annotate({ identifier: "FileTape" });
var taggedManifestTapeSchema = Schema9.Struct({
  ...manifestTapeSchema.fields,
  ...taggedFields
}).annotate({ identifier: "ManifestTape" });
var taggedMaterializedTapeSchema = Schema9.Union([
  taggedFileTapeSchema,
  taggedManifestTapeSchema
]).annotate({ identifier: "Tape" });
var TAPE_WRITE_OMIT = [
  ...MODEL_OMIT,
  "kind",
  "objectKey",
  "contentType",
  "bytes",
  "manifestKey",
  "hasAudio",
  "airingId",
  "playCount",
  "lastPlayedAt",
  "purgedAt"
];
var tapeCreateInputSchema = tapeBaseSchema.mapFields(Struct4.omit(TAPE_WRITE_OMIT));
var tapeCreatePayloadSchema = Schema9.Struct({
  ...tapeCreateInputSchema.fields,
  id: tapeBaseSchema.fields.id
});
var tapeUpdateInputSchema = Schema9.Struct({
  ...Struct4.map(tapeCreateInputSchema.fields, Schema9.optionalKey),
  id: tapeBaseSchema.fields.id
});

// packages/db/src/view.ts
import { Effect as Effect2, Schema as Schema10, Struct as Struct5 } from "effect";
import isEmpty from "lodash/isEmpty.js";
import isEqual from "lodash/isEqual.js";
var ViewKind = ["track", "playlist", "tape", "show"];
var TagMatch = ["any", "all"];
var baseFilterFields = {
  query: Schema10.String,
  tags: Schema10.Array(Schema10.NonEmptyString),
  match: Schema10.Literals(TagMatch)
};
var trackViewFilterSchema = Schema10.Struct({
  ...baseFilterFields,
  // Tracks registered without their audio. The one thing worth pulling a
  // library down to: a row somebody started and did not finish.
  awaitingOnly: Schema10.Boolean,
  // Tracks with no ISRC, the ones a royalty report names as missing one
  // (issue#156). An optional key, absent meaning "any": a view saved before
  // this existed has no such key and still decodes, and a filter that is off
  // is written without it so it still equals the empty filter.
  missingIsrcOnly: Schema10.optionalKey(Schema10.Boolean)
});
var playlistViewFilterSchema = Schema10.Struct({
  ...baseFilterFields,
  // The reference's `HAS TAG SLOTS`: only playlists that resolve something at
  // play time. The one facet worth a control of its own, because "does this
  // play the same thing every time" is the question the shape column exists
  // to answer.
  dynamicOnly: Schema10.Boolean
});
var tapeViewFilterSchema = Schema10.Struct({
  ...baseFilterFields,
  // One show's recordings. `null` is every show.
  showId: Schema10.NullOr(Uuid()),
  unpublishedOnly: Schema10.Boolean
});
var showViewFilterSchema = Schema10.Struct({
  ...baseFilterFields,
  // The reference's `NO BACKUP` facet: shows that go silent if their host
  // never turns up. The one thing about a show worth filtering the list down
  // to, because it is the one that costs air time.
  noBackupOnly: Schema10.Boolean
});
var viewDefinitionSchema = Schema10.Union([
  Schema10.Struct({ kind: Schema10.Literal("track"), filter: trackViewFilterSchema }),
  Schema10.Struct({ kind: Schema10.Literal("playlist"), filter: playlistViewFilterSchema }),
  Schema10.Struct({ kind: Schema10.Literal("tape"), filter: tapeViewFilterSchema }),
  Schema10.Struct({ kind: Schema10.Literal("show"), filter: showViewFilterSchema })
]);
var ViewVisibility = ["station", "personal"];
var VIEW_SLUG_PATTERN = /^(?=.{1,64}$)[a-z0-9]+(?:-[a-z0-9]+)*$/;
var viewSlugSchema = Slug(VIEW_SLUG_PATTERN);
var ViewRef = Schema10.Union([Uuid(), viewSlugSchema]);
var savedViewSchema = Schema10.Struct({
  ...modelFields(),
  stationId: Uuid(),
  name: Schema10.NonEmptyString,
  // What an API caller applies the view by: `GET /tracks?view=<slug>`. Derived
  // from the name when the view is saved and kept on rename. Unique among the
  // station's views of one list, and among one member's own.
  slug: viewSlugSchema,
  // Repeats `definition.kind`. A live query selects one list's views by it,
  // and the query builder cannot compare through the `definition` union.
  // Both are decoded from the one `kind` column, so they cannot disagree.
  kind: Schema10.Literals(ViewKind),
  definition: viewDefinitionSchema,
  // Fixed once saved: changing who a view is for is saving a different view.
  visibility: Schema10.Literals(ViewVisibility),
  // Tab order within one kind. Ties fall back to creation order. A `REAL`
  // under SQLite's `INTEGER` affinity (it stores a non-integral value
  // losslessly rather than rounding it), which is what lets a drag insert
  // between two neighbours by writing the one tab that moved, at the
  // midpoint of their positions, instead of renumbering every tab after it.
  position: Schema10.Finite,
  // The membership that saved it, and the owner of a personal view. Null for
  // platform staff, who hold no membership row and so save only station
  // views.
  createdBy: nullish(MemberId)
});
var savedViewCreateInputSchema = Schema10.Struct({
  name: Schema10.NonEmptyString,
  definition: viewDefinitionSchema,
  visibility: Schema10.Literals(ViewVisibility),
  // Chosen by the caller, or derived from the name when absent.
  slug: Schema10.optionalKey(viewSlugSchema)
});
var savedViewUpdateInputSchema = Schema10.Struct(
  Struct5.map(
    Struct5.pick(savedViewSchema.fields, ["name", "slug", "definition", "position"]),
    Schema10.optionalKey
  )
);
var savedViewRowSchema = Schema10.Struct({
  ...Struct5.omit(savedViewSchema.fields, ["definition"]),
  filter: Schema10.fromJsonString(Schema10.Unknown)
});
var decodeSavedViewRow = Schema10.decodeUnknownEffect(savedViewRowSchema);
var decodeSavedViewShape = Schema10.decodeUnknownEffect(savedViewSchema);

// packages/db/src/audience-import.ts
import { Schema as Schema12 } from "effect";

// packages/db/src/history-import.ts
import { Schema as Schema11 } from "effect";
var HistoryRole = [
  "startedAt",
  "endedAt",
  "duration",
  "title",
  "artist",
  "album",
  "label",
  "isrc",
  "iswc",
  "composer",
  "spotifyId",
  "show",
  "listeners"
];
var DurationUnit = ["seconds", "milliseconds", "clock"];
var DateOrder = ["monthFirst", "dayFirst"];
var ColumnIndex = Schema11.Int.check(Schema11.isGreaterThanOrEqualTo(0));
var historyMappingSchema = Schema11.Struct({
  // Each role's column, by position in the header. A role with no key has no
  // column.
  columns: Schema11.Struct({
    startedAt: Schema11.optionalKey(ColumnIndex),
    endedAt: Schema11.optionalKey(ColumnIndex),
    duration: Schema11.optionalKey(ColumnIndex),
    title: Schema11.optionalKey(ColumnIndex),
    artist: Schema11.optionalKey(ColumnIndex),
    album: Schema11.optionalKey(ColumnIndex),
    label: Schema11.optionalKey(ColumnIndex),
    isrc: Schema11.optionalKey(ColumnIndex),
    iswc: Schema11.optionalKey(ColumnIndex),
    composer: Schema11.optionalKey(ColumnIndex),
    spotifyId: Schema11.optionalKey(ColumnIndex),
    show: Schema11.optionalKey(ColumnIndex),
    listeners: Schema11.optionalKey(ColumnIndex)
  }),
  durationUnit: Schema11.Literals(DurationUnit),
  // The IANA zone a timestamp without an offset is read in. Null until a
  // member names one; a file whose timestamps all carry an offset never
  // needs it.
  timeZone: Schema11.NullOr(TimeZone),
  // How slashed dates are read. Absent until a member says, and read month
  // first until then. A file with no slashed date, or with one that only reads
  // month first, is never asked.
  dateOrder: Schema11.optionalKey(Schema11.Literals(DateOrder))
});
var HistoryImportStatus = ["review", "applying", "applied", "undoing", "undone"];
var HistoryImportFailure = ["unanswered", "stopped"];
var LineNumber = Schema11.Int.check(Schema11.isGreaterThanOrEqualTo(2));
var historyImportSchema = Schema11.Struct({
  ...modelFields(),
  stationId: Uuid(),
  filename: Schema11.NonEmptyString,
  bodyKey: ObjectKey,
  status: Schema11.Literals(HistoryImportStatus),
  mapping: historyMappingSchema,
  // Lines review kept as plays of their own rather than folding them into
  // the claim that replaced them.
  keepLines: Schema11.Array(LineNumber),
  // How many plays are in the airplay log: it climbs while applying and falls
  // while undoing.
  playsWritten: Schema11.Int.check(Schema11.isGreaterThanOrEqualTo(0)),
  // How many there will be. Null until the file has been read.
  playsPlanned: nullish(Schema11.Int.check(Schema11.isGreaterThanOrEqualTo(0))),
  failure: nullish(Schema11.Literals(HistoryImportFailure)),
  appliedAt: nullish(Timestamp),
  undoneAt: nullish(Timestamp)
});
var decodeHistoryImportRow = Schema11.decodeUnknownEffect(
  historyImportSchema.mapFields((fields) => ({
    ...fields,
    mapping: Schema11.fromJsonString(fields.mapping),
    keepLines: Schema11.fromJsonString(fields.keepLines)
  }))
);

// packages/db/src/audience-import.ts
var ColumnIndex2 = Schema12.Int.check(Schema12.isGreaterThanOrEqualTo(0));
var audienceMappingSchema = Schema12.Struct({
  columns: Schema12.Struct({
    // When a row's stretch of time begins.
    at: Schema12.optionalKey(ColumnIndex2),
    // How many were listening, on average or at most, or the seconds they
    // listened between them. Seconds are used over an average, and an average
    // over a peak.
    average: Schema12.optionalKey(ColumnIndex2),
    peak: Schema12.optionalKey(ColumnIndex2),
    seconds: Schema12.optionalKey(ColumnIndex2),
    // What a row is broken down by, a country or a player. Rows of one time
    // are summed.
    group: Schema12.optionalKey(ColumnIndex2)
  }),
  timeZone: Schema12.NullOr(TimeZone),
  // Whether a slashed date writes the day or the month first. Left out, it is
  // month first, and the review asks where the file does not settle it.
  dateOrder: Schema12.optionalKey(Schema12.Literals(DateOrder))
});
var alwaysOnDecisionSchema = Schema12.Struct({
  group: Schema12.NullOr(Schema12.String),
  include: Schema12.Boolean
});
var MissingMeans = ["nobody", "unknown"];
var AudienceImportStatus = ["review", "applied", "undone"];
var audienceImportSchema = Schema12.Struct({
  ...modelFields(),
  stationId: Uuid(),
  filename: Schema12.NonEmptyString,
  bodyKey: ObjectKey,
  // The platform the figures came from, as a member names it. Empty until one
  // is named.
  platform: Schema12.String,
  status: Schema12.Literals(AudienceImportStatus),
  mapping: audienceMappingSchema,
  decisions: Schema12.Array(alwaysOnDecisionSchema),
  missingMeans: nullish(Schema12.Literals(MissingMeans)),
  // The span the file covers, set when it is applied.
  coversFrom: nullish(Timestamp),
  coversTo: nullish(Timestamp),
  appliedAt: nullish(Timestamp),
  // When an applied import's figures reached the plays. Null until then.
  countedAt: nullish(Timestamp),
  // When counting had failed often enough to say so. It is still tried.
  countFailedAt: nullish(Timestamp),
  // Where the listeners this import adds are stored, as the answers it was
  // applied with gave them.
  countedKey: nullish(ObjectKey),
  undoneAt: nullish(Timestamp)
});
var decodeAudienceImportRow = Schema12.decodeUnknownEffect(
  audienceImportSchema.mapFields((fields) => ({
    ...fields,
    mapping: Schema12.fromJsonString(fields.mapping),
    decisions: Schema12.fromJsonString(fields.decisions)
  }))
);

// packages/db/src/audit.ts
import { Option, Schema as Schema15 } from "effect";
import isNil2 from "lodash/isNil.js";

// packages/db/src/live-grant.ts
import { Schema as Schema14 } from "effect";

// packages/db/src/role.ts
import { Schema as Schema13 } from "effect";
var BuiltInRoleName = ["owner", "manager", "dj", "observer", "guest"];
var isBuiltInRole = (role) => BuiltInRoleName.some((name) => name === role);
var isCustomRoleNameString = (value) => value.length > 0 && !isBuiltInRole(value);
var CustomRoleName = Schema13.String.pipe(Schema13.refine(isCustomRoleNameString));
var RoleName = Schema13.Union([Schema13.Literals(BuiltInRoleName), CustomRoleName]);

// packages/db/src/live-grant.ts
var LiveGrantCapability = [
  // Preempt any block, including another host's show.
  "go-live-anytime",
  // Go live while nothing is on air: the default backup block, or a gap.
  "go-live-when-clear",
  // Preempt the station's default backup block specifically.
  "override-backup",
  // Preempt a scheduled playlist or tape window.
  "override-scheduled",
  // Take another source off air.
  "kick",
  // Take over from a source that is already live, instead of being refused —
  // `decideTakeover` in `workers/reverb/src/broadcast/live-admission.ts`.
  // issue#282.
  "takeover"
];
var liveGrantSchema = Schema14.Struct({
  stationId: Uuid(),
  role: RoleName,
  capability: Schema14.Literals(LiveGrantCapability),
  granted: Schema14.Boolean,
  createdAt: Timestamp,
  updatedAt: Timestamp
});
var isLiveGrantKey = (value) => {
  const at = value.lastIndexOf(":");
  const capability = value.slice(at + 1);
  return at > 0 && Schema14.is(RoleName)(value.slice(0, at)) && LiveGrantCapability.some((known) => known === capability);
};
var LiveGrantKey = Schema14.String.pipe(Schema14.refine(isLiveGrantKey));

// packages/db/src/audit.ts
var decodeStaffId = Schema15.decodeUnknownOption(ExternalId("staff"));
var decodeApiKeyId = Schema15.decodeUnknownOption(ExternalId("authApiKey"));
var decodeOauthClientId = Schema15.decodeUnknownOption(ExternalId("oauthClient"));
var AuditActorKind = [
  "member",
  "platform",
  "relay",
  "station-token",
  "api-token",
  "oauth-app",
  "system"
];
var AuditKind = [
  "auth.signed-in",
  "auth.signed-out",
  "auth.session-expired",
  "auth.passkey-added",
  "auth.password-changed",
  "auth.locked-out",
  "air.went-live",
  "air.left-air",
  "air.held",
  "air.kicked",
  "air.cut-off",
  "air.refused",
  // issue#282 — a member whose role holds the `takeover` live grant
  // (issue#126) connects while a DIFFERENT member is already live: the
  // outgoing source's airing closes with this kind, actor the outgoing
  // source, the same way `air.cut-off` closes an overrun — the incoming
  // source's own `air.went-live` follows as the ordinary off-air -> on-air
  // transition it is treated as from there.
  "air.taken-over",
  "team.invited",
  "team.joined",
  "team.role-changed",
  "team.removed",
  "token.minted",
  "token.revoked",
  "app.approved",
  "app.revoked",
  "import.ran",
  "platform.acted",
  // A webhook's secret replaced — issue#141. `webhook.created`/`.updated`/
  // `.deleted` need no entry of their own: `webhook` is not an `AuxEntity`
  // (the console page reads it the way `tokens` does, with
  // `invalidateQueries` rather than a live collection — no watermark to
  // announce), but the open `<entity>.<verb>` convention above covers those
  // three kinds regardless. `rotated` is not one of `created`/`updated`/
  // `deleted`, so it is spelled out the same way `token.minted` is.
  "webhook.rotated",
  "royalty.target-updated",
  "royalty.credentials-cleared",
  "royalty.credential-removed",
  "royalty.key-generated",
  "royalty.submitted",
  "royalty.submission-acted",
  "royalty.issue-acted",
  "royalty.enriched",
  "history.uploaded",
  "history.reviewed",
  "history.applied",
  "history.undone",
  "royalty.surveyed",
  "audience.uploaded",
  "audience.reviewed",
  "audience.applied",
  "audience.undone",
  "audience.discarded"
];
var AuditSubjectType = [
  ...AuditedAuxEntity,
  "webhook",
  "sourceKey",
  "auth",
  "air"
];
var AuditVerb = [
  "created",
  "updated",
  "deleted",
  "tagged",
  "resegmented",
  "revoked",
  "rotated",
  // A credential replaced in place: the old one stops working, a new one is
  // shown once — `sourceKey.regenerated`.
  "regenerated",
  "trashed",
  "restored",
  "purged",
  "archived",
  "skipped-in-rotation"
];
var AuditLifecycleKind = Schema15.TemplateLiteral([
  Schema15.Literals(AuditSubjectType),
  ".",
  Schema15.Literals(AuditVerb)
]);
var AuditEventKind = Schema15.Union([Schema15.Literals(AuditKind), AuditLifecycleKind]);
var UnrecognisedAuditKind = Schema15.String.pipe(Schema15.refine(anyOf()));
var auditSubjectId = {
  station: Uuid(),
  track: Uuid(),
  tag: Uuid(),
  playlist: Uuid(),
  scheduleEntry: Uuid(),
  tape: Uuid(),
  show: Uuid(),
  team: MemberId,
  play: Uuid(),
  role: ExternalId("authRole"),
  liveGrant: LiveGrantKey,
  audit: Uuid(),
  view: Uuid(),
  retentionRule: Uuid(),
  retentionRun: Uuid(),
  reportDelivery: Uuid(),
  royaltyTarget: Uuid(),
  royaltySubmission: Uuid(),
  royaltyIssue: Uuid(),
  historyImport: Uuid(),
  royaltySurvey: Uuid(),
  audienceImport: Uuid(),
  webhook: Uuid(),
  sourceKey: MemberId,
  auth: MemberId,
  air: Uuid()
};
var auditEventSchema = Schema15.Struct({
  id: Uuid(),
  at: Timestamp,
  stationId: Uuid(),
  actorKind: Schema15.Literals(AuditActorKind),
  actorId: Schema15.NullOr(Schema15.String),
  actorLabel: Schema15.NullOr(Schema15.String),
  kind: Schema15.Union([AuditEventKind, UnrecognisedAuditKind]),
  // The columns as stored; `auditSubjectOf` is how they are read, the same
  // way `auditActorOf` reads `actorKind`/`actorId`.
  subjectType: Schema15.NullOr(Schema15.String),
  subjectId: Schema15.NullOr(Schema15.String),
  // The patch payload for an update, `{ id }` for a create, `{ id, ...display
  // fields }` for a delete, `{ ip, userAgent, method }` for an auth event —
  // shape follows `kind`, so this is `Unknown` at the row level rather than a
  // union the schema would have to keep in step with every write site.
  detail: Schema15.Unknown,
  requestId: Schema15.NullOr(ExternalId("cloudflareRay"))
});

// packages/db/src/member-profile.ts
import { Schema as Schema16 } from "effect";
var memberProfileSchema = Schema16.Struct({
  memberId: MemberId,
  displayName: nullish(Schema16.String),
  // The invitation this membership was accepted from — set once, in
  // better-auth's `afterAcceptInvitation` hook, and never again. Null for
  // every member who predates the column and for the station's bootstrap
  // operator, who never held an invitation to begin with. issue#147.
  invitationId: nullish(ExternalId("authInvitation")),
  updatedAt: Timestamp
});

// packages/db/src/play-export.ts
import { Schema as Schema17 } from "effect";
var PlayExportStatus = ["queued", "running", "ready", "failed"];
var PlayExportDownloadPath = Schema17.String.pipe(Schema17.brand("PlayExportDownloadPath"));
var playExportSchema = Schema17.Struct({
  ...modelFields(),
  stationId: Uuid(),
  // Whose plays the file holds, fixed when it was asked for: every play when
  // null, and otherwise the plays of the shows this member hosts.
  ownedBy: Schema17.NullOr(MemberId),
  // The period as it was asked for.
  from: PlaysBound,
  to: PlaysBound,
  // The same period as instants, read in the station's timezone of the time.
  startsAt: Timestamp,
  endsBefore: Timestamp,
  status: Schema17.Literals(PlayExportStatus),
  // Plays written so far, and in all once `ready`.
  playCount: Schema17.Int,
  // The zip's size, once `ready`.
  sizeBytes: Schema17.NullOr(Schema17.Int),
  // The zip's address, once `ready`. Read with the credential that reads the row.
  downloadPath: Schema17.NullOr(PlayExportDownloadPath),
  // When the row and its file are removed.
  expiresAt: Timestamp
});
var decodePlayExport = Schema17.decodeUnknownEffect(playExportSchema);

// packages/db/src/preference.ts
import { Schema as Schema18, Struct as Struct6 } from "effect";
var preferenceFields = {
  memberId: MemberId,
  createdAt: Timestamp,
  updatedAt: Timestamp
};
var preferenceVariants = {
  // The Getting started card on the home page. `false` is a card put back.
  gettingStartedDismissed: Schema18.Struct({
    ...preferenceFields,
    key: Schema18.Literal("gettingStartedDismissed"),
    value: Schema18.Boolean
  })
};
var memberPreferenceSchema = Schema18.Union([preferenceVariants.gettingStartedDismissed]);
var memberPreferenceInputSchema = Schema18.Union([
  preferenceVariants.gettingStartedDismissed.mapFields(Struct6.pick(["key", "value"]))
]);

// packages/db/src/playlist.ts
import { Schema as Schema19, Struct as Struct7 } from "effect";
var playlistSchema = Schema19.Struct({
  ...modelFields(),
  name: Schema19.NonEmptyString,
  description: nullish(Schema19.String),
  // Whose it is. A show's playlists are its host's to manage; a station
  // playlist — null here — belongs to whoever runs the station.
  showId: nullish(Uuid())
});
var playlistCreateInputSchema = playlistSchema.mapFields(Struct7.omit([...MODEL_OMIT]));
var playlistUpdateInputSchema = Schema19.Struct(
  Struct7.map(playlistCreateInputSchema.fields, Schema19.optionalKey)
);
var PlaylistEntryKind = ["track", "tape", "rule"];
var RuleSelects = ["track", "tape"];
var RuleSelection = ["random", "newest", "oldest"];
var playlistEntrySchema = Schema19.Struct({
  ...modelFields(),
  playlistId: Uuid(),
  position: Schema19.Int.check(Schema19.isGreaterThanOrEqualTo(0)),
  kind: Schema19.Literals(PlaylistEntryKind),
  // Set by `kind`. Two nullable columns rather than one polymorphic id,
  // because a foreign key that could point at either table enforces neither.
  trackId: nullish(Uuid()),
  tapeId: nullish(Uuid()),
  // `rule` entries only.
  selects: nullish(Schema19.Literals(RuleSelects)),
  tagId: nullish(Uuid()),
  count: nullish(Schema19.Int.check(Schema19.isGreaterThanOrEqualTo(1))),
  selection: nullish(Schema19.Literals(RuleSelection))
});
var playlistEntryCreateInputSchema = playlistEntrySchema.mapFields(
  Struct7.omit([...MODEL_OMIT, "playlistId"])
);
var describedPlaylistEntrySchema = Schema19.Struct({
  ...playlistEntrySchema.fields,
  title: nullish(Schema19.String),
  artist: nullish(Schema19.String),
  tagName: nullish(Schema19.String),
  durationMs: nullish(Schema19.Int)
});
var playlistEntryPlaySchema = Schema19.Struct({
  id: Uuid(),
  createdAt: Timestamp,
  playlistId: Uuid(),
  playlistEntryId: Uuid(),
  // YYYY-MM-DD, the UTC day a rule's pick was drawn for.
  resolvedDay: CalendarDate,
  trackId: nullish(Uuid()),
  tapeId: nullish(Uuid()),
  playedAt: Timestamp
});
var playlistVersionSchema = Schema19.Struct({
  id: Uuid(),
  createdAt: Timestamp,
  playlistId: Uuid(),
  entries: Schema19.fromJsonString(Schema19.Array(playlistEntryCreateInputSchema))
});
var playlistSummarySchema = Schema19.Struct({
  ...playlistSchema.fields,
  // The show that owns it, resolved to a name so a row reads without a second
  // lookup. Null is a station playlist — nobody's but the schedule's.
  ownerName: nullish(Schema19.String),
  entryCount: Schema19.Int,
  ruleCount: Schema19.Int,
  totalDurationMs: Schema19.Int,
  tags: Schema19.Array(Schema19.NonEmptyString)
}).annotate({ identifier: "PlaylistSummary" });

// packages/db/src/report-delivery.ts
import { Schema as Schema20, Struct as Struct8 } from "effect";
var REPORT_DELIVERY_MAX_RECIPIENTS = 10;
var reportDeliverySettingsSchema = Schema20.Struct({
  ...modelFields(),
  enabled: Schema20.Boolean,
  recipients: Schema20.Array(Email).check(Schema20.isMaxLength(REPORT_DELIVERY_MAX_RECIPIENTS)),
  format: Schema20.Literals(RoyaltyExportFormat),
  // The category transmission code the SoundExchange file states.
  transmissionCategory: Schema20.Literals(TransmissionCategory)
});
var reportDeliverySettingsInputSchema = reportDeliverySettingsSchema.mapFields(
  Struct8.omit([...MODEL_OMIT])
);
var ReportDeliveryOutcome = ["pending", "sent", "failed"];
var reportDeliverySchema = Schema20.Struct({
  ...modelFields(),
  stationId: Uuid(),
  periodFrom: CalendarDate,
  periodTo: CalendarDate,
  // Stored rows may still name the retired 'prs' layout; they are read, never
  // written.
  format: Schema20.Literals(StoredRoyaltyFormat),
  recipients: Schema20.Array(Email),
  outcome: Schema20.Literals(ReportDeliveryOutcome),
  attempts: Schema20.Int.check(Schema20.isGreaterThanOrEqualTo(1)),
  error: nullish(Schema20.String),
  claimedAt: Timestamp,
  sentAt: nullish(Timestamp)
});
var decodeReportDeliverySettingsRow = Schema20.decodeUnknownEffect(
  reportDeliverySettingsSchema.mapFields((fields) => ({
    ...fields,
    enabled: BooleanFromInteger,
    recipients: Schema20.fromJsonString(fields.recipients)
  }))
);
var decodeReportDeliveryRow = Schema20.decodeUnknownEffect(
  reportDeliverySchema.mapFields((fields) => ({
    ...fields,
    recipients: Schema20.fromJsonString(fields.recipients)
  }))
);

// packages/db/src/royalty-filing.ts
import { Schema as Schema21 } from "effect";
var RoyaltyTarget = ["soundexchange", "bmi", "ascap", "sesac"];
var RoyaltyTransport = ["email", "sftp", "browser"];
var RoyaltySubmissionStatus = [
  "pending",
  "preflight_failed",
  "awaiting_approval",
  "awaiting_mfa",
  "submitting",
  "submitted",
  // The portal already shows this period as filed, and this run filed nothing.
  // The page text quoted as evidence names the period and was on the page the
  // agent was looking at; nobody on the platform confirmed it.
  "filed_elsewhere",
  "accepted",
  "rejected",
  "remediating",
  "needs_human"
];
var RoyaltyIssueSource = ["preflight", "email", "portal"];
var RoyaltyIssueCategory = [
  "format_error",
  "missing_isrc",
  "missing_metadata",
  "ath_mismatch",
  "duplicate_period",
  "audit_request",
  "billing_dispute",
  "auth_failed",
  "other"
];
var RoyaltyIssueStatus = [
  "open",
  "auto_remediating",
  "awaiting_approval",
  "resolved",
  "escalated"
];
var RoyaltyIssueTier = [1, 2, 3, 4];
var RoyaltyExportIssueCode = [
  "missing_isrc_and_fallback",
  "missing_artist",
  "missing_artist_and_writer",
  "missing_writer",
  "missing_service_url",
  "lossy_ascii",
  "unknown_audience"
];
var royaltyPreflightIssueSchema = Schema21.Struct({
  severity: Schema21.Literals(["error", "warning"]),
  code: Schema21.Literals(RoyaltyExportIssueCode),
  count: Schema21.Int.check(Schema21.isGreaterThanOrEqualTo(0))
});
var royaltyCredentialsPayloadSchema = Schema21.Struct({
  username: nullish(Schema21.String),
  password: nullish(Secret("royaltyCredential")),
  // Base32 RFC 6238 authenticator seed for automated TOTP MFA.
  totpSeed: nullish(Secret("royaltyCredential")),
  // PEM or OpenSSH private key for SFTP transport.
  sftpPrivateKey: nullish(Secret("royaltyCredential")),
  accountNumber: nullish(Schema21.String)
});
var RoyaltyCredentialField = [
  "username",
  "password",
  "totpSeed",
  "sftpPrivateKey"
];
var royaltyCredentialFieldsSchema = Schema21.Array(Schema21.Literals(RoyaltyCredentialField));
var royaltyTargetConfigSchema = Schema21.Struct({
  ...modelFields(),
  stationId: Uuid(),
  target: Schema21.Literals(RoyaltyTarget),
  enabled: Schema21.Boolean,
  transport: Schema21.Literals(RoyaltyTransport),
  transmissionCategory: Schema21.Literals(TransmissionCategory),
  accountNumber: nullish(Schema21.String),
  destinationEmail: nullish(Email),
  sftpHost: nullish(Schema21.String),
  sftpPort: Schema21.Int.check(Schema21.isBetween({ minimum: 1, maximum: 65535 })),
  sftpPath: nullish(Schema21.String),
  sftpHostKeyFingerprint: nullish(SshHostKeyFingerprint),
  // The public half of a keypair the console generated for this target. The
  // private half is in the credential vault.
  sftpPublicKey: nullish(SshPublicKey),
  // Financial / legal certification steps always require human approval; this
  // gate also pauses data-only uploads for review before final submit.
  requireApproval: Schema21.Boolean,
  hasCredentials: Schema21.Boolean,
  // Which fields the vault holds, by name and never by value. Null while
  // `hasCredentials` is true means the credentials were stored before this was
  // recorded, so which fields they are is not known.
  credentialFields: nullish(royaltyCredentialFieldsSchema),
  credentialsUpdatedAt: nullish(Timestamp),
  hasSessionState: Schema21.Boolean,
  // When a member finished adding this body. Null for a body the station has
  // not added: the Royalties page does not show it and nothing files to it.
  addedAt: nullish(Timestamp)
});
var royaltyTargetConfigInputSchema = Schema21.Struct({
  enabled: Schema21.Boolean,
  transport: Schema21.Literals(RoyaltyTransport),
  transmissionCategory: Schema21.Literals(TransmissionCategory),
  accountNumber: nullish(Schema21.String),
  destinationEmail: nullish(Email),
  sftpHost: nullish(Schema21.String),
  sftpPort: Schema21.optionalKey(Schema21.Int.check(Schema21.isBetween({ minimum: 1, maximum: 65535 }))),
  sftpPath: nullish(Schema21.String),
  sftpHostKeyFingerprint: nullish(SshHostKeyFingerprint),
  requireApproval: Schema21.Boolean,
  // Adds the body to the station (true) or removes it (false). Absent keeps
  // it as it is.
  added: Schema21.optionalKey(Schema21.Boolean),
  // Omitting `credentials` keeps the existing encrypted blob untouched.
  credentials: Schema21.optionalKey(royaltyCredentialsPayloadSchema)
});
var sftpPort = Schema21.Int.check(Schema21.isBetween({ minimum: 1, maximum: 65535 }));
var royaltyHostKeyRequestSchema = Schema21.Struct({
  host: Hostname,
  port: sftpPort
});
var royaltyHostKeySchema = Schema21.Struct({
  host: Hostname,
  port: sftpPort,
  fingerprint: SshHostKeyFingerprint
});
var RoyaltyConnectionFailure = [
  // Host, fingerprint or credentials not saved yet.
  "not_configured",
  // Waveguide has no SFTP or Browser Run service to test with.
  "service_unavailable",
  // The host is not one of the licensing bodies' domains.
  "host_not_allowed",
  // No answer from the host and port: DNS, a closed port, or a timeout.
  "unreachable",
  // The server presented a host key other than the pinned one.
  "host_key_mismatch",
  // Username, password or key refused.
  "auth_failed",
  // Signed in, but the remote folder does not exist.
  "path_missing",
  // Signed in, but the account may not read the remote folder.
  "permission_denied",
  // The portal asked for a code and no authenticator seed is stored.
  "mfa_required",
  // The portal showed a human verification challenge.
  "captcha",
  // The portal sent the browser to a host outside the body's domains.
  "portal_off_origin",
  // The portal answered 403 before the browser had signed in: it does not
  // admit an automated browser.
  "portal_refused",
  // The browser could not load the page: no such host, or no answer from it.
  "page_not_loaded",
  // The browser finished without reaching a signed-in page.
  "login_not_confirmed",
  // The portal opened, but the model that reads it refused the request or did
  // not answer: no key on the AI Gateway, no credit, a rate limit.
  "model_unavailable",
  "unknown"
];
var royaltyHostKeyResultSchema = Schema21.Union([
  Schema21.Struct({ ok: Schema21.Literal(true), hostKey: royaltyHostKeySchema }),
  Schema21.Struct({ ok: Schema21.Literal(false), failure: Schema21.Literals(RoyaltyConnectionFailure) })
]);
var RoyaltyTestableTransport = ["sftp", "browser"];
var royaltyConnectionCheckSchema = Schema21.Union([
  Schema21.Struct({
    ok: Schema21.Literal(true),
    transport: Schema21.Literals(RoyaltyTestableTransport),
    checkedAt: Timestamp
  }),
  Schema21.Struct({
    ok: Schema21.Literal(false),
    transport: Schema21.Literals(RoyaltyTestableTransport),
    failure: Schema21.Literals(RoyaltyConnectionFailure),
    // The host a `portal_off_origin` stop was sent to, for staff to approve.
    // Absent when the address names no hostname, and from a Waveguide that
    // does not send one.
    host: Schema21.optionalKey(Hostname),
    checkedAt: Timestamp
  })
]);
var royaltyFinancialInputsSchema = Schema21.Struct({
  advertisingRevenue: Schema21.optionalKey(Schema21.String),
  commissionsAndReferralFees: Schema21.optionalKey(Schema21.String),
  donationsAndContributions: Schema21.optionalKey(Schema21.String),
  tradeAndBarter: Schema21.optionalKey(Schema21.String),
  badDebtsRecovered: Schema21.optionalKey(Schema21.String),
  lessAgencyCommissions: Schema21.optionalKey(Schema21.String),
  lessBadDebts: Schema21.optionalKey(Schema21.String),
  note: Schema21.optionalKey(Schema21.String)
});
var royaltySubmissionSchema = Schema21.Struct({
  ...modelFields(),
  stationId: Uuid(),
  target: Schema21.Literals(RoyaltyTarget),
  transport: Schema21.Literals(RoyaltyTransport),
  periodFrom: CalendarDate,
  periodTo: CalendarDate,
  status: Schema21.Literals(RoyaltySubmissionStatus),
  attempt: Schema21.Int.check(Schema21.isGreaterThanOrEqualTo(1)),
  workflowInstanceId: nullish(ExternalId("workflowInstance")),
  artifactKey: nullish(ObjectKey),
  proofKey: nullish(ObjectKey),
  liveViewUrl: nullish(Url),
  preflightIssues: Schema21.Array(royaltyPreflightIssueSchema),
  // Redacted step-by-step log of actions taken by the Browser Run AI agent.
  agentTrace: Schema21.Array(Schema21.String),
  externalReference: nullish(Schema21.String),
  lastError: nullish(Schema21.String),
  submittedAt: nullish(Timestamp),
  resolvedAt: nullish(Timestamp)
});
var royaltyIssueSchema = Schema21.Struct({
  ...modelFields(),
  stationId: Uuid(),
  submissionId: nullish(Uuid()),
  target: Schema21.Literals(RoyaltyTarget),
  source: Schema21.Literals(RoyaltyIssueSource),
  tier: Schema21.Literals(RoyaltyIssueTier),
  category: Schema21.Literals(RoyaltyIssueCategory),
  summary: Schema21.NonEmptyString,
  rawMailKey: nullish(ObjectKey),
  affectedRows: Schema21.Array(Schema21.String),
  status: Schema21.Literals(RoyaltyIssueStatus),
  proposedAction: nullish(Schema21.String),
  resolutionNote: nullish(Schema21.String),
  // Grounded diagnostic summary produced by the Phase 4 AI issue-resolution
  // agent after inspecting station plays, archived reports, and catalogues.
  agentAnalysis: nullish(Schema21.String),
  // Human-reviewable draft email reply; never transmitted without explicit admin action.
  draftReplyTo: nullish(Email),
  draftReplySubject: nullish(Schema21.String),
  draftReplyBody: nullish(Schema21.String),
  replySentAt: nullish(Timestamp)
});
var decodeRoyaltyTargetRow = Schema21.decodeUnknownEffect(
  royaltyTargetConfigSchema.mapFields((fields) => ({
    ...fields,
    enabled: BooleanFromInteger,
    requireApproval: BooleanFromInteger,
    hasCredentials: BooleanFromInteger,
    hasSessionState: BooleanFromInteger,
    credentialFields: nullish(Schema21.fromJsonString(royaltyCredentialFieldsSchema))
  }))
);
var encodeRoyaltyCredentialFields = Schema21.encodeSync(
  Schema21.fromJsonString(royaltyCredentialFieldsSchema)
);
var decodeRoyaltySubmissionRow = Schema21.decodeUnknownEffect(
  royaltySubmissionSchema.mapFields((fields) => ({
    ...fields,
    preflightIssues: Schema21.fromJsonString(fields.preflightIssues),
    agentTrace: Schema21.fromJsonString(fields.agentTrace)
  }))
);
var decodeRoyaltyIssueRow = Schema21.decodeUnknownEffect(
  royaltyIssueSchema.mapFields((fields) => ({
    ...fields,
    affectedRows: Schema21.fromJsonString(fields.affectedRows)
  }))
);
var PortalPeriodStatus = ["filed", "outstanding", "in_progress", "unknown"];
var PortalPeriodStage = [
  "started",
  "received",
  "processing",
  "approved",
  "not_required"
];
var portalPeriodClaimSchema = Schema21.Struct({
  from: CalendarDate,
  to: CalendarDate,
  status: Schema21.Literals(PortalPeriodStatus),
  // What the portal says it is: a Report of Use, a statement of account, a
  // music-use report, an ATH certification.
  kind: Schema21.String,
  dueOn: nullish(CalendarDate),
  reference: nullish(Schema21.String),
  stage: nullish(Schema21.Literals(PortalPeriodStage)),
  filedOn: nullish(CalendarDate),
  // What was reported or paid, as the portal writes it.
  amount: nullish(Schema21.String),
  evidence: Schema21.NonEmptyString
});
var portalPeriodSchema = Schema21.Struct({
  ...portalPeriodClaimSchema.fields,
  source: nullish(Url)
});
var portalLicenseSchema = Schema21.Struct({
  name: Schema21.NonEmptyString,
  status: nullish(Schema21.String),
  startsOn: nullish(CalendarDate),
  endsOn: nullish(CalendarDate),
  evidence: Schema21.NonEmptyString
});
var PortalSection = ["due", "past", "balance", "licenses"];
var PortalAccess = ["shown", "unavailable"];
var portalSectionSchema = Schema21.Struct({
  section: Schema21.Literals(PortalSection),
  access: Schema21.Literals(PortalAccess),
  // The portal's words: the list's own heading or line, or why it is not there.
  evidence: Schema21.NonEmptyString,
  // When the station took this. A member opens one page at a time, so the parts
  // of one reading can be days apart.
  readAt: nullish(Timestamp)
});
var portalSurveyClaimsSchema = Schema21.Struct({
  accountNumber: nullish(Schema21.String),
  licenseeName: nullish(Schema21.String),
  licenses: Schema21.Array(portalLicenseSchema),
  periods: Schema21.Array(portalPeriodClaimSchema),
  // An amount the portal shows as owed, as the portal writes it.
  balance: nullish(Schema21.String),
  // Absent on a reading from before this was asked.
  sections: nullish(Schema21.Array(portalSectionSchema)),
  // Anything else the portal flags: a notice, a hold, a missing document.
  notices: Schema21.Array(Schema21.NonEmptyString)
});
var portalSurveyResultSchema = Schema21.Struct({
  ...portalSurveyClaimsSchema.fields,
  periods: Schema21.Array(portalPeriodSchema),
  // Reading stopped before every page was read.
  incomplete: nullish(Schema21.Boolean)
});
var PortalSurveyStatus = ["running", "complete", "failed"];
var PortalSurveyFailure = [
  ...RoyaltyConnectionFailure,
  // Signed in, but the agent ran out of steps before it reported.
  "survey_incomplete"
];
var portalSurveySchema = Schema21.Struct({
  ...modelFields(),
  stationId: Uuid(),
  target: Schema21.Literals(RoyaltyTarget),
  status: Schema21.Literals(PortalSurveyStatus),
  failure: nullish(Schema21.Literals(PortalSurveyFailure)),
  result: nullish(portalSurveyResultSchema),
  agentTrace: Schema21.Array(Schema21.String),
  workflowInstanceId: nullish(ExternalId("workflowInstance")),
  finishedAt: nullish(Timestamp)
});
var decodePortalSurveyRow = Schema21.decodeUnknownEffect(
  portalSurveySchema.mapFields((fields) => ({
    ...fields,
    result: nullish(Schema21.fromJsonString(portalSurveyResultSchema)),
    agentTrace: Schema21.fromJsonString(fields.agentTrace)
  }))
);

// packages/db/src/retention.ts
import { Schema as Schema22, Struct as Struct9 } from "effect";
var retentionActionSchema = Schema22.Union([
  Schema22.Struct({ kind: Schema22.Literal("keep") }),
  Schema22.Struct({ kind: Schema22.Literal("delete") })
]);
var RetentionMatchKind = ["track", "recording"];
var RetentionTagMode = ["any", "all", "none"];
var retentionTagMatchSchema = Schema22.Struct({
  mode: Schema22.Literals(RetentionTagMode),
  tags: Schema22.Array(Schema22.NonEmptyString)
});
var RetentionAgeField = ["created", "lastPlayed"];
var retentionAgeMatchSchema = Schema22.Struct({
  field: Schema22.Literals(RetentionAgeField),
  olderThanDays: Schema22.Int.check(Schema22.isGreaterThan(0))
});
var retentionSizeMatchSchema = Schema22.Struct({
  overBytes: Schema22.Int.check(Schema22.isGreaterThan(0))
});
var retentionMatchSchema = Schema22.Struct({
  kind: Schema22.optionalKey(Schema22.Literals(RetentionMatchKind)),
  tags: Schema22.optionalKey(retentionTagMatchSchema),
  age: Schema22.optionalKey(retentionAgeMatchSchema),
  size: Schema22.optionalKey(retentionSizeMatchSchema),
  showId: Schema22.optionalKey(Uuid())
});
var retentionRuleSchema = Schema22.Struct({
  ...modelFields(),
  stationId: Uuid(),
  name: Schema22.NonEmptyString,
  // Evaluation order, lowest first — the same "stated rather than inferred
  // from creation order" reasoning `ScheduleEntry.priority` already carries,
  // so reordering rules is an edit, not a delete-and-recreate.
  priority: Schema22.Int.check(Schema22.isGreaterThanOrEqualTo(0)),
  enabled: Schema22.Boolean,
  match: retentionMatchSchema,
  action: retentionActionSchema
});
var BUILT_IN_RETENTION_RULE_ID = "plan-tier-retention";
var RetentionRuleRef = Schema22.Union([
  Uuid(),
  Schema22.Literal(BUILT_IN_RETENTION_RULE_ID)
]);
var retentionRuleCreateInputSchema = retentionRuleSchema.mapFields(Struct9.omit([...MODEL_OMIT, "stationId"])).mapFields((fields) => ({
  ...fields,
  priority: Schema22.optionalKey(fields.priority),
  enabled: Schema22.optionalKey(fields.enabled)
}));
var retentionRuleUpdateInputSchema = Schema22.Struct(
  Struct9.map(retentionRuleCreateInputSchema.fields, Schema22.optionalKey)
);
var retentionRuleRowSchema = Schema22.Struct({
  ...Struct9.omit(retentionRuleSchema.fields, ["match", "action", "enabled"]),
  match: Schema22.fromJsonString(retentionMatchSchema),
  action: Schema22.fromJsonString(retentionActionSchema),
  // SQLite has no boolean column type — `createRetentionRule`/`updateRetentionRule`
  // write it as 0/1 (`workers/console/src/db/retention.ts`), so the row this
  // decodes is always an integer, the same reason `station.ts`'s row schema
  // gives `introHoldsLive`/`guestSignInEnabled` the same treatment.
  enabled: BooleanFromInteger
});
var decodeRetentionRuleRow = Schema22.decodeUnknownEffect(retentionRuleRowSchema);
var RetentionRunStatus = ["running", "completed", "failed"];
var RetentionOutcome = [
  "trashed",
  "restored",
  "kept",
  "skippedInRotation",
  "unmatched"
];
var retentionItemId = {
  track: Uuid(),
  recording: Uuid()
};
var decisionFields = {
  itemLabel: Schema22.String,
  outcome: Schema22.Literals(RetentionOutcome),
  ruleId: Schema22.NullOr(RetentionRuleRef),
  ruleName: Schema22.NullOr(Schema22.String)
};
var retentionDecisionSchema = Schema22.Union([
  Schema22.Struct({
    itemKind: Schema22.Literal("track"),
    itemId: retentionItemId.track,
    ...decisionFields
  }),
  Schema22.Struct({
    itemKind: Schema22.Literal("recording"),
    itemId: retentionItemId.recording,
    ...decisionFields
  })
]);
var retentionRunStatsSchema = Schema22.Struct({
  trashed: Schema22.Int,
  kept: Schema22.Int,
  skippedInRotation: Schema22.Int,
  scanned: Schema22.Int
});
var retentionRunBaseSchema = Schema22.Struct({
  ...modelFields(),
  stationId: Uuid(),
  status: Schema22.Literals(RetentionRunStatus),
  startedAt: Timestamp,
  completedAt: Schema22.NullOr(Timestamp),
  stats: retentionRunStatsSchema
});
var noCursor = { cursorKind: Schema22.Null, cursorId: Schema22.Null };
var trackCursor = {
  cursorKind: Schema22.Literal("track"),
  cursorId: Schema22.NullOr(retentionItemId.track)
};
var recordingCursor = {
  cursorKind: Schema22.Literal("recording"),
  cursorId: Schema22.NullOr(retentionItemId.recording)
};
var retentionRunSchema = Schema22.Union([
  Schema22.Struct({ ...retentionRunBaseSchema.fields, ...noCursor }),
  Schema22.Struct({ ...retentionRunBaseSchema.fields, ...trackCursor }),
  Schema22.Struct({ ...retentionRunBaseSchema.fields, ...recordingCursor })
]);
var runRowFields = {
  ...Struct9.omit(retentionRunBaseSchema.fields, ["stats"]),
  stats: Schema22.fromJsonString(retentionRunStatsSchema)
};
var retentionRunRowSchema = Schema22.Union([
  Schema22.Struct({ ...runRowFields, ...noCursor }),
  Schema22.Struct({ ...runRowFields, ...trackCursor }),
  Schema22.Struct({ ...runRowFields, ...recordingCursor })
]);
var decodeRetentionRunRow = Schema22.decodeUnknownEffect(retentionRunRowSchema);
var trashFields = {
  title: Schema22.NonEmptyString,
  bytes: Schema22.NullOr(Schema22.Int),
  deletedAt: Timestamp,
  purgeAt: Timestamp
};
var retentionTrashItemSchema = Schema22.Union([
  Schema22.Struct({ kind: Schema22.Literal("track"), id: retentionItemId.track, ...trashFields }),
  Schema22.Struct({
    kind: Schema22.Literal("recording"),
    id: retentionItemId.recording,
    ...trashFields
  })
]);

// packages/db/src/schedule.ts
import { Schema as Schema23, Struct as Struct10 } from "effect";
import head from "lodash/head.js";
var ScheduleKind = ["default", "window"];
var ScheduleSource = ["show", "tape", "playlist", "relay"];
var WeekdayOrdinal = [1, 2, 3, 4, 5, -1];
var scheduleEntrySchema = Schema23.Struct({
  ...modelFields(),
  stationId: Uuid(),
  kind: Schema23.Literals(ScheduleKind),
  source: Schema23.Literals(ScheduleSource),
  // Exactly one of these is set, decided by `source`. Kept as separate
  // nullable columns rather than one polymorphic id because a foreign key that
  // could point at any of three tables enforces none of them.
  showId: nullish(Uuid()),
  tapeId: nullish(Uuid()),
  playlistId: nullish(Uuid()),
  // `source: 'relay'` only. The upstream Icecast/HTTP stream a relay pulls
  // from. Required in practice whenever `source` is `'relay'`, but kept
  // nullable like the other three — a foreign-key-shaped CHECK across a
  // sibling column is not something SQLite can enforce, so `findScheduleFaults`
  // is what actually reports a relay entry with no URL.
  relayUrl: nullish(Url),
  // `window` entries only. Minutes from midnight in the station's local day —
  // its `timezone`, which is the zone the resolver reads both these and the
  // weekday mask in — and a bitmask of weekdays. An offline-hours block is
  // "23:00–06:00, Mon–Fri", which is one row rather than five.
  //
  // The two have to be read in the *same* zone or a window runs on the wrong
  // night for half the year: "Friday 23:00" in Los Angeles is Saturday 06:00
  // UTC. This said "local day" before a station had a zone at all, when it
  // meant UTC for everyone. issue#4.
  //
  // A window may wrap past midnight (`startMinute > endMinute`); the resolver
  // handles that rather than the schema splitting it into two rows, because
  // "overnight" is one thing an operator scheduled.
  startMinute: nullish(Schema23.Int.check(Schema23.isBetween({ minimum: 0, maximum: 1439 }))),
  endMinute: nullish(Schema23.Int.check(Schema23.isBetween({ minimum: 0, maximum: 1439 }))),
  // Bit 0 is Monday. 0b1111111 is every day.
  weekdayMask: nullish(Schema23.Int.check(Schema23.isBetween({ minimum: 0, maximum: 127 }))),
  // `window` entries only. The first and last local day the window may run on,
  // both inclusive, in the same zone the minutes and the mask are read in. Both
  // absent is a window that has always run and always will, which is what every
  // row written before these columns existed means.
  //
  // A one-off is `effectiveFrom === effectiveUntil` with the mask set to that
  // day: "just this Thursday" is the same row shape as "every Thursday", bounded
  // to one of them, rather than a second kind. issue#118.
  //
  // Bounds are compared against the local day the occurrence *started* on, not
  // against the instant, so an overnight window is bounded by the night it
  // opened rather than by the morning it ends in — the same rule the weekday
  // mask already follows.
  effectiveFrom: nullish(CalendarDate),
  effectiveUntil: nullish(CalendarDate),
  // Every N weeks. Absent and 1 both mean weekly, which is what every row
  // written before this column means; 2 is "every other Tuesday". Counted in
  // whole Monday-first weeks from the week `effectiveFrom` falls in, so a mask
  // naming two days keeps them in the same week rather than splitting them
  // across the interval.
  //
  // Above 1 this needs `effectiveFrom` — an interval has to be counted from
  // somewhere, and a row that leaves it unset describes no week in particular.
  // `findScheduleFaults` reports that rather than the resolver guessing.
  recurrenceInterval: nullish(Schema23.Int.check(Schema23.isGreaterThanOrEqualTo(1))),
  // `window` entries only. Which occurrence of the masked weekday(s) within
  // its month this block runs on: 1..5 counts from the start, -1 is the last.
  // Null means every matching weekday, which is exactly today's behaviour —
  // the column was added to a table already full of rows meaning that, so
  // nothing is backfilled. issue#119.
  //
  // Needs `weekdayMask` to say which day(s); a mask naming more than one
  // weekday applies the ordinal to each independently — "first Monday and
  // first Wednesday", not "the first of either" — because the arithmetic in
  // `occursOnLocalDate` is per-weekday and there is no cheaper way to ask
  // "first Monday only" than a second row.
  weekdayOrdinal: nullish(Schema23.Literals(WeekdayOrdinal)),
  // Higher wins where two windows overlap. Stated rather than inferred from
  // creation order, so an operator can put a one-off over a recurring block
  // without deleting anything.
  priority: Schema23.Int.check(Schema23.isGreaterThanOrEqualTo(0))
}).annotate({ identifier: "ScheduleEntry" });
var scheduleOccurrenceSchema = Schema23.Struct({
  entryId: Uuid(),
  source: Schema23.Literals(ScheduleSource),
  showId: nullish(Uuid()),
  tapeId: nullish(Uuid()),
  playlistId: nullish(Uuid()),
  startsAt: Timestamp,
  endsAt: Timestamp
});
var scheduleFaultBlockIds = Schema23.Array(Uuid());
var scheduleFaultSchema = Schema23.Union([
  Schema23.Struct({
    kind: Schema23.Literal("live-without-backup"),
    showId: Uuid(),
    blockIds: scheduleFaultBlockIds
  }),
  Schema23.Struct({
    kind: Schema23.Literal("show-without-host"),
    showId: Uuid(),
    blockIds: scheduleFaultBlockIds
  }),
  Schema23.Struct({
    kind: Schema23.Literal("empty-rule"),
    playlistId: Uuid(),
    entryId: Uuid(),
    selects: Schema23.Literals(RuleSelects),
    blockIds: scheduleFaultBlockIds
  }),
  Schema23.Struct({
    kind: Schema23.Literal("playlist-too-short"),
    playlistId: Uuid(),
    shortfallMs: Schema23.Finite,
    blockIds: scheduleFaultBlockIds
  }),
  Schema23.Struct({
    kind: Schema23.Literal("tape-without-audio"),
    tapeId: Uuid(),
    blockIds: scheduleFaultBlockIds
  }),
  Schema23.Struct({
    kind: Schema23.Literal("window-expired"),
    until: CalendarDate,
    blockIds: scheduleFaultBlockIds
  }),
  Schema23.Struct({
    kind: Schema23.Literal("recurrence-without-anchor"),
    interval: Schema23.Int,
    blockIds: scheduleFaultBlockIds
  }),
  Schema23.Struct({
    kind: Schema23.Literal("relay-without-url"),
    blockIds: scheduleFaultBlockIds
  })
]);
var scheduleFaultKinds = scheduleFaultSchema.members.map(
  (member) => member.fields.kind.literal
);
var isScheduleFaultKey = (value) => {
  const at = value.indexOf(":");
  return scheduleFaultKinds.some((kind) => kind === value.slice(0, at)) && Schema23.is(Uuid())(value.slice(at + 1));
};
var ScheduleFaultKey = Schema23.String.pipe(Schema23.refine(isScheduleFaultKey));
var scheduleEntryCreateInputSchema = scheduleEntrySchema.mapFields(
  Struct10.omit([...MODEL_OMIT, "stationId"])
);
var scheduleEntryUpdateInputSchema = Schema23.Struct(
  Struct10.map(scheduleEntryCreateInputSchema.fields, Schema23.optionalKey)
);
var Weekday = [
  "monday",
  "tuesday",
  "wednesday",
  "thursday",
  "friday",
  "saturday",
  "sunday"
];

// packages/db/src/show.ts
import { Effect as Effect3, Schema as Schema24, Struct as Struct11 } from "effect";
import isNil3 from "lodash/isNil.js";
var showSchema = Schema24.Struct({
  ...modelFields(),
  stationId: Uuid(),
  // The host's *membership*, not their user: their place on this station is
  // what grants them the show. Null is a show nobody hosts yet — a slot an
  // owner has named and not filled.
  hostId: nullish(MemberId),
  name: Schema24.NonEmptyString,
  description: nullish(Schema24.String),
  // What this host is billed as on this show. An artist is a user and a show
  // is the resource, so one person hosts several — and is not necessarily the
  // same name on each. Null means "their own name", which is what a show that
  // has never set one means.
  hostAlias: nullish(Schema24.String),
  // What plays when this show is scheduled and its host never goes live. The
  // DJ's own answer to "what if I do not turn up", which is why it is theirs
  // to set rather than the station's.
  backupPlaylistId: nullish(Uuid()),
  // Overrides the station's `recordingPolicy` for this show's own airings.
  // `null` inherits, `true`/`false` forces the answer either way. The
  // station's own policy, not the host's, decides whether a show can be set
  // — `FIELD_RULES.show` in `@sweet.beats/auth`. issue#30.
  recording: nullish(Schema24.Boolean),
  // Overrides the station's default `intro` for this show's own blocks.
  // `null` inherits the station default; `{ kind: 'none' }` explicitly opts
  // out of it. `show:edit` only — a host cannot change what plays over the
  // top of their own slot. issue#96.
  intro: nullish(introSchema),
  // Overrides the station's `overrunMs` grace window for this show's own
  // airings. `null` inherits the station value; a non-NULL value (including
  // 0) is an explicit choice, the same shape as `recording`. `show:edit`
  // only — a host cannot loosen or tighten how long they may run past their
  // own slot. issue#103.
  overrunMs: nullish(Schema24.Int.check(Schema24.isGreaterThanOrEqualTo(0)))
});
var showCreateInputSchema = showSchema.mapFields(
  Struct11.omit([...MODEL_OMIT, "stationId"])
);
var showUpdateInputSchema = Schema24.Struct(
  Struct11.map(showCreateInputSchema.fields, Schema24.optionalKey)
);
var hostedShowSchema = Schema24.Struct({
  ...showSchema.fields,
  // The name to print: the alias if this show sets one, otherwise the host's
  // own. Resolved in the query so no screen has to remember the fallback.
  hostName: nullish(Schema24.String),
  hostEmail: nullish(Email),
  scheduledBlocks: Schema24.Int,
  // The show's tags, folded onto the summary the way `playlistSummarySchema`
  // carries a playlist's: the list never renders a show without them.
  tags: Schema24.Array(Schema24.NonEmptyString)
}).annotate({ identifier: "HostedShow" });
var showRowSchema = Schema24.Struct({
  ...Struct11.omit(showSchema.fields, ["recording", "intro"]),
  recording: nullish(BooleanFromInteger),
  introKind: nullish(Schema24.Literals(IntroKind)),
  introTrackId: nullish(Uuid()),
  introTagId: nullish(Uuid())
});
var decodeShowRow = Schema24.decodeUnknownEffect(showRowSchema);
var hostedShowRowSchema = Schema24.Struct({
  ...showRowSchema.fields,
  hostName: nullish(Schema24.String),
  hostEmail: nullish(Email),
  scheduledBlocks: Schema24.Int,
  // The tag names as one `GROUP_CONCAT(name, char(31))` column. A unit
  // separator cannot appear in a tag typed into a form, so splitting on it is
  // exact.
  tagNames: Schema24.String
});
var TAG_NAME_SEPARATOR = String.fromCharCode(31);
var decodeHostedShowRow = Schema24.decodeUnknownEffect(hostedShowRowSchema);

// packages/db/src/source-key.ts
import { Schema as Schema25 } from "effect";
var SourceKeyKind = ["encoder", "browser"];
var BROWSER_SOURCE_KEY_TTL_MS = 12 * 60 * 60 * 1e3;
var sourceKeySchema = Schema25.Struct({
  ...modelFields(),
  // The better-auth `member` row this key opens the air for. Not `userId`: a
  // membership is scoped to this station's database, which is the scope of
  // the grant itself — the key lives in the station's crate and nowhere else.
  memberId: MemberId,
  // What the crate holds: never the password, only the SHA-256 of it, as
  // lowercase hex. A leaked database is then a pile of unusable digests
  // rather than every broadcaster's working credential, and the comparison on
  // the ingest path is timing-safe between equal-length hashes instead of
  // unequal-length secrets.
  passwordHash: SecretHash("sourceKey"),
  kind: Schema25.Literals(SourceKeyKind),
  // Set only on a `browser` key. `null` on an `encoder` key means exactly
  // what it always meant before this column existed: works until reset or
  // revoked, no clock involved.
  expiresAt: nullish(Timestamp)
});

// packages/db/src/station-track.ts
import { Schema as Schema26, Struct as Struct12 } from "effect";
var stationTrackSchema = Schema26.Struct({
  ...modelFields(),
  stationId: Uuid(),
  // Ordinal within the rotation. Only the ordering matters — the clock walks
  // tracks sorted by this column, so gaps left by a removal are harmless and
  // renumbering the block after every edit would be write amplification for
  // nothing.
  position: Schema26.Int.check(Schema26.isGreaterThanOrEqualTo(0)),
  title: Schema26.NonEmptyString,
  artist: nullish(Schema26.String),
  durationMs: Schema26.Int.check(Schema26.isGreaterThan(0)),
  // Key into the audio bucket. Whole immutable objects — the degenerate, and
  // therefore best, case for a CDN: first listener in a region warms the cache,
  // everyone after is a pure edge hit, and Range lets them land mid-track.
  objectKey: ObjectKey,
  contentType: MediaType,
  bytes: Schema26.Int.check(Schema26.isGreaterThanOrEqualTo(0))
});
var STATION_TRACK_WRITE_OMIT = [...MODEL_OMIT, "objectKey", "contentType", "bytes"];
var stationTrackCreateInputSchema = stationTrackSchema.mapFields(
  Struct12.omit(STATION_TRACK_WRITE_OMIT)
);
var stationTrackCreatePayloadSchema = Schema26.Struct({
  ...stationTrackCreateInputSchema.fields,
  id: stationTrackSchema.fields.id
});
var stationTrackUpdateInputSchema = Schema26.Struct({
  ...Struct12.map(stationTrackCreateInputSchema.fields, Schema26.optionalKey),
  id: stationTrackSchema.fields.id
});

// packages/db/src/storage.ts
import { Schema as Schema27 } from "effect";
var storageUsageSchema = Schema27.Struct({
  trackBytes: Schema27.Int,
  tapeBytes: Schema27.Int,
  totalBytes: Schema27.Int
});

// packages/db/src/track.ts
import { Schema as Schema28, Struct as Struct13 } from "effect";
var TrackFieldSource = ["match"];
var trackSchema = Schema28.Struct({
  ...modelFields(),
  // The owning account. Every library read is scoped by it — a track is never
  // visible across tenants.
  title: Schema28.NonEmptyString,
  artist: nullish(Schema28.String),
  album: nullish(Schema28.String),
  // What a royalty report names the recording and its underlying composition
  // by. Any of them may be unknown, and a track without them is still reported
  // with the field empty.
  isrc: nullish(Isrc),
  label: nullish(Schema28.String),
  composer: nullish(Schema28.String),
  iswc: nullish(Iswc),
  // Measured by the uploading client. A Worker has no codecs and cannot measure
  // a file it is streaming past, and this is the term the rotation clock walks —
  // one wrong duration desynchronises every listener on a clock station.
  durationMs: Schema28.Int.check(Schema28.isGreaterThan(0)),
  // Key into the audio bucket. Derived from the id, so it is known before any
  // bytes exist and the upload is a separate, idempotent call.
  objectKey: ObjectKey,
  contentType: MediaType,
  bytes: Schema28.Int.check(Schema28.isGreaterThanOrEqualTo(0)),
  // Null until the audio lands. A row with no `uploadedAt` is a placeholder the
  // library shows as pending rather than as a track that will not play.
  uploadedAt: nullish(Timestamp),
  // Key into the audio bucket for this track's own segmented form — issue#5.
  // Null means the track cannot be spliced into the live HLS timeline: the
  // clock plane still plays it from `objectKey`. On its own this cannot tell
  // "still segmenting" from "could not be segmented" — `segmentedAt` is what
  // separates them, and both are stamped by the segmenter when it finishes.
  manifestKey: nullish(ObjectKey),
  // When segmentation finished with this track, either way. Null means it has
  // not finished — which is pending, not failure: the cut sits on the station's
  // queue and this row is the one place that can say so. issue#52.
  segmentedAt: nullish(Timestamp),
  // The last segmentation attempt's failure, if the most recent one failed.
  // Stamped before the queue consumer retries, so a message that eventually
  // dead-letters still leaves something on the row for an operator to read —
  // the alternative was a track stuck "Segmenting" forever with no reason
  // given. Cleared the moment a cut succeeds. issue#66.
  segmentError: nullish(Schema28.String),
  // The running balance `playlist_entry_plays` is the ledger of — incremented
  // by `DelayLine` once a day a playlist resolves to this track, never by a
  // client.
  playCount: Schema28.Int.check(Schema28.isGreaterThanOrEqualTo(0)),
  lastPlayedAt: nullish(Timestamp),
  // The uploading member, stamped from the authenticated viewer at upload
  // time — the same reason `objectKey`/`uploadedAt` are server-stamped rather
  // than accepted from the payload. Null for a track uploaded before this
  // field existed, or one with no person behind it. issue#62.
  uploadedBy: nullish(MemberId),
  // When the retention purge removed this track's R2 objects — issue#278.
  // Distinct from `deletedAt`: a soft-deleted row is in the trash and still
  // restorable; once this is set its bytes are gone and a restore is
  // refused. Never set by a client.
  purgedAt: nullish(Timestamp),
  // What the catalogue found for the track, beside the library's own words
  // above. Null until the platform confirmed the pair, and cleared when a
  // member rejects the match. `title`/`artist`/`album` are never overwritten.
  matchedTitle: nullish(Schema28.NonEmptyString),
  matchedArtist: nullish(Schema28.String),
  matchedAlbum: nullish(Schema28.String),
  artworkUrl: nullish(Url),
  // The catalogue `artworkUrl` came from, which a provider's terms ask to be
  // credited. Null whenever `artworkUrl` is.
  artworkSource: nullish(Schema28.Literals(Catalogue)),
  spotifyId: nullish(ExternalId("spotifyTrack")),
  appleMusicId: nullish(ExternalId("appleMusicSong")),
  tidalId: nullish(ExternalId("tidalTrack")),
  // Where the lookup stands: see `PlayCorrelation`. Null is never asked, or
  // given up on (`correlatedAt` is set then).
  correlation: nullish(Schema28.Literals(PlayCorrelation)),
  correlatedAt: nullish(Timestamp),
  // When the sweep last sent the track to be looked up. Server bookkeeping.
  correlationAskedAt: nullish(Timestamp),
  // `match` when the platform filled the field, null when a member typed it.
  isrcSource: nullish(Schema28.Literals(TrackFieldSource)),
  labelSource: nullish(Schema28.Literals(TrackFieldSource)),
  composerSource: nullish(Schema28.Literals(TrackFieldSource)),
  iswcSource: nullish(Schema28.Literals(TrackFieldSource))
});
var TRACK_WRITE_OMIT = [
  ...MODEL_OMIT,
  "objectKey",
  "contentType",
  "bytes",
  "uploadedAt",
  "manifestKey",
  "segmentedAt",
  "segmentError",
  "playCount",
  "lastPlayedAt",
  "uploadedBy",
  "purgedAt",
  "matchedTitle",
  "matchedArtist",
  "matchedAlbum",
  "artworkUrl",
  "artworkSource",
  "spotifyId",
  "appleMusicId",
  "tidalId",
  "correlation",
  "correlatedAt",
  "correlationAskedAt",
  "isrcSource",
  "labelSource",
  "composerSource",
  "iswcSource"
];
var trackCreateInputSchema = trackSchema.mapFields(Struct13.omit(TRACK_WRITE_OMIT));
var trackUpdateInputSchema = Schema28.Struct(
  Struct13.map(trackCreateInputSchema.fields, Schema28.optionalKey)
);
var tagSchema = Schema28.Struct({
  ...modelFields(),
  name: Schema28.NonEmptyString
}).annotate({ identifier: "Tag" });
var tagCreateInputSchema = tagSchema.mapFields(Struct13.omit([...MODEL_OMIT]));
var taggedTrackSchema = Schema28.Struct({
  ...trackSchema.fields,
  tags: Schema28.Array(Schema28.NonEmptyString)
}).annotate({ identifier: "Track" });
var trackIdSchema = Uuid();

// packages/db/src/webhook.ts
import { Schema as Schema29 } from "effect";
var webhookSchema = Schema29.Struct({
  ...modelFields(),
  url: Url,
  events: Schema29.Array(Schema29.Literals(ConsoleEventName)),
  enabled: Schema29.Boolean,
  description: nullish(Schema29.String),
  consecutiveFailures: Schema29.Number,
  disabledAt: nullish(Timestamp)
});
var WebhookDeliveryStatus = ["pending", "delivered", "failed"];
var WEBHOOK_TEST_EVENT = "test";
var WebhookTestEventId = Schema29.String.pipe(
  Schema29.refine(
    (value) => /^test-[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(value)
  )
);
var UnrecognisedEventName = Schema29.String.pipe(Schema29.refine(anyOf()));
var webhookDeliverySchema = Schema29.Struct({
  id: Uuid(),
  webhookId: Uuid(),
  // The aux send's own event id (`eventMessageSchema.id` in `packages/aux`),
  // or a test delivery's own.
  eventId: Schema29.Union([AuxEventId, WebhookTestEventId]),
  eventName: Schema29.Union([
    Schema29.Literals(ConsoleEventName),
    Schema29.Literal(WEBHOOK_TEST_EVENT),
    UnrecognisedEventName
  ]),
  eventBody: Schema29.String,
  attempt: Schema29.Number,
  status: Schema29.Literals(WebhookDeliveryStatus),
  responseStatus: nullish(Schema29.Number),
  error: nullish(Schema29.String),
  nextAttemptAt: nullish(Timestamp),
  deliveredAt: nullish(Timestamp),
  createdAt: Timestamp
});

export {
  nullish,
  HistoryRole,
  DateOrder,
  historyMappingSchema,
  historyImportSchema,
  audienceMappingSchema,
  alwaysOnDecisionSchema,
  MissingMeans,
  audienceImportSchema,
  airingSchema,
  CustomRoleName,
  RoleName,
  LiveGrantCapability,
  LiveGrantKey,
  ConsoleAuxEntity,
  ConsoleEventName,
  auditEventSchema,
  CalendarDate,
  PlayKind,
  playSchema,
  RoyaltyExportFormat,
  TransmissionCategory,
  ReportSpan,
  FiledField,
  royaltyTotalsSchema,
  royaltyReportSchema,
  audienceReportSchema,
  playExportSchema,
  playlistSchema,
  playlistCreateInputSchema,
  playlistEntryCreateInputSchema,
  describedPlaylistEntrySchema,
  playlistEntryPlaySchema,
  playlistVersionSchema,
  playlistSummarySchema,
  reportDeliverySettingsSchema,
  reportDeliverySettingsInputSchema,
  reportDeliverySchema,
  RoyaltyTarget,
  RoyaltyTransport,
  royaltyPreflightIssueSchema,
  RoyaltyCredentialField,
  royaltyTargetConfigSchema,
  royaltyTargetConfigInputSchema,
  royaltyHostKeyRequestSchema,
  royaltyHostKeyResultSchema,
  royaltyConnectionCheckSchema,
  royaltyFinancialInputsSchema,
  royaltySubmissionSchema,
  royaltyIssueSchema,
  portalSurveySchema,
  retentionRuleSchema,
  retentionRuleCreateInputSchema,
  retentionRuleUpdateInputSchema,
  retentionDecisionSchema,
  retentionRunSchema,
  retentionTrashItemSchema,
  scheduleEntrySchema,
  scheduleOccurrenceSchema,
  scheduleFaultBlockIds,
  scheduleFaultSchema,
  scheduleFaultKinds,
  ScheduleFaultKey,
  scheduleEntryCreateInputSchema,
  scheduleEntryUpdateInputSchema,
  Weekday,
  StationSlug,
  stationSchema,
  stationUpdateInputSchema,
  showSchema,
  showCreateInputSchema,
  showUpdateInputSchema,
  hostedShowSchema,
  storageUsageSchema,
  TapeSlug,
  taggedFileTapeSchema,
  taggedManifestTapeSchema,
  taggedMaterializedTapeSchema,
  trackCreateInputSchema,
  trackUpdateInputSchema,
  tagSchema,
  taggedTrackSchema,
  webhookSchema,
  webhookDeliverySchema,
  ViewKind,
  ViewRef,
  savedViewSchema,
  savedViewCreateInputSchema,
  savedViewUpdateInputSchema
};
