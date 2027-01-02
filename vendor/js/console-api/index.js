import {
  CalendarDate,
  ConsoleAuxEntity,
  ConsoleEventName,
  CustomRoleName,
  DateOrder,
  FiledField,
  HistoryRole,
  LiveGrantCapability,
  LiveGrantKey,
  MissingMeans,
  PlayKind,
  ReportSpan,
  RoleName,
  RoyaltyCredentialField,
  RoyaltyExportFormat,
  RoyaltyTarget,
  RoyaltyTransport,
  ScheduleFaultKey,
  StationSlug,
  TapeSlug,
  TransmissionCategory,
  ViewKind,
  ViewRef,
  Weekday,
  airingSchema,
  alwaysOnDecisionSchema,
  audienceImportSchema,
  audienceMappingSchema,
  audienceReportSchema,
  auditEventSchema,
  describedPlaylistEntrySchema,
  historyImportSchema,
  historyMappingSchema,
  hostedShowSchema,
  nullish,
  playExportSchema,
  playSchema,
  playlistCreateInputSchema,
  playlistEntryCreateInputSchema,
  playlistEntryPlaySchema,
  playlistSchema,
  playlistSummarySchema,
  playlistVersionSchema,
  portalSurveySchema,
  reportDeliverySchema,
  reportDeliverySettingsInputSchema,
  reportDeliverySettingsSchema,
  retentionDecisionSchema,
  retentionRuleCreateInputSchema,
  retentionRuleSchema,
  retentionRuleUpdateInputSchema,
  retentionRunSchema,
  retentionTrashItemSchema,
  royaltyConnectionCheckSchema,
  royaltyFinancialInputsSchema,
  royaltyHostKeyRequestSchema,
  royaltyHostKeyResultSchema,
  royaltyIssueSchema,
  royaltyPreflightIssueSchema,
  royaltyReportSchema,
  royaltySubmissionSchema,
  royaltyTargetConfigInputSchema,
  royaltyTargetConfigSchema,
  royaltyTotalsSchema,
  savedViewCreateInputSchema,
  savedViewSchema,
  savedViewUpdateInputSchema,
  scheduleEntryCreateInputSchema,
  scheduleEntrySchema,
  scheduleEntryUpdateInputSchema,
  scheduleFaultBlockIds,
  scheduleFaultKinds,
  scheduleFaultSchema,
  scheduleOccurrenceSchema,
  showCreateInputSchema,
  showSchema,
  showUpdateInputSchema,
  stationSchema,
  stationUpdateInputSchema,
  storageUsageSchema,
  tagSchema,
  taggedFileTapeSchema,
  taggedManifestTapeSchema,
  taggedMaterializedTapeSchema,
  taggedTrackSchema,
  trackCreateInputSchema,
  trackUpdateInputSchema,
  webhookDeliverySchema,
  webhookSchema
} from "../shared/chunk-JM4XSP3E.js";
import "../shared/chunk-MX5TJ2ZR.js";
import {
  PLATFORM_SCRIPTS,
  nonProductionStages
} from "../shared/chunk-S7B7X5LP.js";
import "../shared/chunk-PFRFP2XM.js";
import {
  ApiToken,
  Email,
  ExternalId,
  HexColor,
  Hostname,
  Isrc,
  MemberId,
  MigrationName,
  PAGE_DEFAULT_LIMIT,
  PAGE_MAX_LIMIT,
  PageCursor,
  Secret,
  Timestamp,
  Url,
  Uuid,
  anyOf,
  opaqueCursor,
  pageOf,
  pageQueryOf,
  strongEntries,
  strongFromEntries,
  strongKeys
} from "../shared/chunk-F23KRVOZ.js";

// packages/patchbay/src/aux-vocabulary.ts
import { Schema as Schema3 } from "effect";

// packages/patchbay/src/processing.ts
import { Schema } from "effect";
var processingSummarySchema = Schema.Struct({
  slug: StationSlug,
  segmenting: Schema.Int,
  failed: Schema.Int,
  latestError: Schema.NullOr(Schema.String),
  at: Timestamp
});
var PROCESSING_KEY_PREFIX = "processing:";

// packages/patchbay/src/rotation.ts
import { Schema as Schema2 } from "effect";
var rotationChangedSchema = Schema2.Struct({
  slug: StationSlug,
  at: Timestamp
});
var ROTATION_KEY_PREFIX = "rotation:";

// packages/patchbay/src/aux-vocabulary.ts
var ConsoleAuxKey = [
  "storage",
  "health",
  "usage",
  "listening",
  "billedStorage",
  "audience",
  "plan",
  "import",
  "listeners"
];
var PlatformAuxEntity = [
  "station",
  "release",
  "scheduledUpgrade",
  "health",
  "tier",
  "waitlist",
  "subscription",
  "alerts",
  "alertSettings",
  "incidents",
  "inboxThread",
  "inboxMessage",
  "bugReport",
  "signupSettings",
  "billingState",
  "nonProfitClaim"
];
var DEPLOY_PROGRESS_KEY_PREFIX = "deploy-progress:";
var oneOf = (list) => (value) => list.some((word) => word === value);
var consoleAuxVocabulary = {
  isEntity: oneOf(ConsoleAuxEntity),
  isKey: oneOf(ConsoleAuxKey),
  isEvent: oneOf(ConsoleEventName)
};
var isSlug = Schema3.is(StationSlug);
var isPlatformKey = (value) => [DEPLOY_PROGRESS_KEY_PREFIX, PROCESSING_KEY_PREFIX, ROTATION_KEY_PREFIX].some(
  (prefix) => value.startsWith(prefix) && isSlug(value.slice(prefix.length))
);
var platformAuxVocabulary = {
  isEntity: oneOf(PlatformAuxEntity),
  isKey: isPlatformKey,
  isEvent: (_value) => false
};

// packages/console-api/src/api.ts
import { Schema as Schema33 } from "effect";
import {
  HttpApi,
  HttpApiEndpoint as HttpApiEndpoint10,
  HttpApiGroup as HttpApiGroup10,
  HttpApiSchema as HttpApiSchema11,
  OpenApi as OpenApi2
} from "effect/unstable/httpapi";

// packages/entitlements/src/definitions.ts
import { Schema as Schema4 } from "effect";
var EntitlementUnit = ["bytes", "count", "days", "hours", "switch"];
var EntitlementMode = ["wall", "meter"];
var boundSchema = Schema4.NullOr(Schema4.Int.check(Schema4.isGreaterThanOrEqualTo(0)));
var UNBOUNDED = null;
var entitlementValueSchema = Schema4.Struct({
  bound: boundSchema,
  mode: Schema4.Literals(EntitlementMode)
});
var unbounded = (mode) => ({ bound: UNBOUNDED, mode });
var entitlementDefinitions = {
  libraryBytes: {
    unit: "bytes",
    label: "Library storage",
    description: "Uploaded tracks. An upload that would cross a wall is refused before it starts.",
    fallback: unbounded("wall")
  },
  archiveBytes: {
    unit: "bytes",
    label: "Recording archive",
    description: "Tapes and recordings. Recording is never refused; this is a meter.",
    fallback: unbounded("meter")
  },
  seats: {
    unit: "count",
    label: "DJ and staff seats",
    description: "Members plus outstanding invitations. The invite past a wall is refused.",
    fallback: unbounded("wall")
  },
  developerApi: {
    unit: "switch",
    label: "Developer API",
    description: "Write tokens, webhooks and OAuth apps. Read tokens are never gated.",
    fallback: unbounded("wall")
  },
  // pricing.html's "Custom domain, white-label embed" row: Community snippets
  // include a plain-HTML attribution link outside the iframe; Station and
  // Network may remove it.
  whiteLabelEmbed: {
    unit: "switch",
    label: "White-label embed",
    description: "Remove the sweetbeats.studio attribution link from generated embed snippets.",
    fallback: unbounded("wall")
  },
  auditHorizonDays: {
    unit: "days",
    label: "Audit log horizon",
    description: "How far back Activity and its export may read. Older rows are kept, not shown.",
    fallback: unbounded("wall")
  },
  // pricing.html's "Stations" row: one on Community and Station, three
  // included on Network with $12 a month for each after (issue#247). The bound
  // is what a subscription includes; a wall refuses a station past it and a
  // meter lets it through and bills it as an extra on the subscription.
  stations: {
    unit: "count",
    label: "Stations per subscription",
    description: "Stations one subscription covers. Past a wall the add is refused; past a meter each extra station is billed on the subscription.",
    fallback: unbounded("wall")
  },
  // pricing.html's "Recording archive" row states a byte bound and a day
  // bound together (`archiveBytes` is the other one) — issue#278. This is the
  // built-in retention rule every station's rule list ends on and cannot
  // remove: a recording older than the bound is deleted once nothing else
  // has already deleted it. Unbounded means no built-in rule at
  // all, which is what a plan with no opinion here already means today.
  archiveRetentionDays: {
    unit: "days",
    label: "Recording retention",
    description: "The tier's built-in last rule: a recording older than this is deleted, unless an earlier rule already decided it.",
    fallback: unbounded("meter")
  },
  // pricing.html's headline allowance, and the one quantity no station can
  // measure alone: the station's `Listeners` object keeps a cumulative total,
  // and Waveguide differences its readings into a billing period (issue#217).
  // A lower bound, so no listener is billed for time nobody can show they
  // spent. Never a wall — no overage interrupts audio, and nothing in the
  // broadcast plane could act on one.
  listenerHours: {
    unit: "hours",
    label: "Listener-hours",
    description: "Hours listened this billing period, summed over every listener the station served. Never refused; this is a meter.",
    fallback: unbounded("meter")
  }
};

// packages/entitlements/src/plan.ts
import { differenceInCalendarDays, parseISO } from "date-fns";
import { Schema as Schema5 } from "effect";
var PastDueStage = ["banner", "readOnly", "fillerOnly"];
var TierId = Uuid();
var stationPlanSchema = Schema5.Struct({
  at: Timestamp,
  tier: Schema5.NullOr(Schema5.Struct({ id: TierId, name: Schema5.NonEmptyString })),
  entitlements: Schema5.Record(Schema5.String, entitlementValueSchema),
  periodEnd: Schema5.NullOr(Timestamp),
  pastDue: Schema5.NullOr(Schema5.Struct({ since: Timestamp, stage: Schema5.Literals(PastDueStage) })),
  // The filler-only rotation staff picked for this station, in play order —
  // Waveguide's `stationPlanSettingsSchema.fillerTrackIds`, carried on the
  // same channel `pastDue` already travels. `optionalKey`, not an empty-array
  // default: a console built before this existed, or a Waveguide that has not
  // upgraded yet, omits the key entirely, and `applyBillingStage` already
  // treats "nothing selected" and "key absent" as the same instruction — play
  // the fallback rotation.
  fillerTrackIds: Schema5.optionalKey(Schema5.Array(Uuid())),
  // The registry's clock gate for this station, carried so the station
  // reconciles its own copy (`workers/console/src/platform/readings.ts`). The
  // key is optional for the reason `fillerTrackIds` is: an older Waveguide
  // omits it, and a station reads absence as "no instruction".
  clockGated: Schema5.optionalKey(Schema5.Boolean)
});
var decodeStationPlan = Schema5.decodeUnknownResult(stationPlanSchema);

// packages/console-api/src/errors.ts
import { Schema as Schema7 } from "effect";

// packages/console-api/src/problem.ts
import { Effect, Schema as Schema6, SchemaGetter } from "effect";
import { HttpApiSchema } from "effect/unstable/httpapi";
var PROBLEM_BASE = "https://dev.sweetbeats.studio/problems/";
var problemDocumentSchema = Schema6.Record(Schema6.String, Schema6.Unknown);
var problemType = (tag) => `${PROBLEM_BASE}${tag}`;
var problemError = (errorSchema, status, title) => errorSchema.pipe(
  Schema6.encodeTo(problemDocumentSchema, {
    // Runs when reconstructing the class from the wire (the console
    // app's derived `HttpApiClient`, decoding a response): round-trip the
    // problem document through the class's own schema so extra RFC 9457
    // members are dropped and the class's own fields (`_tag` included)
    // survive. A document of another class is a failure and never a throw:
    // where two errors share a status the client tries each in turn, and a
    // throw ends that search at the first.
    decode: SchemaGetter.transformOrFail(
      (document) => Schema6.decodeUnknownEffect(errorSchema)(document).pipe(
        Effect.flatMap(Schema6.encodeEffect(errorSchema)),
        Effect.mapError((error) => error.issue)
      )
    ),
    // Runs when answering a request: the class's own encoded shape,
    // spread onto the five RFC 9457 members.
    encode: SchemaGetter.transform((encoded) => {
      const error = Schema6.decodeUnknownSync(errorSchema)(encoded);
      return { ...error, type: problemType(error._tag), title, status, instance: "" };
    })
  })
).pipe(
  HttpApiSchema.status(status),
  HttpApiSchema.asJson({ contentType: "application/problem+json" })
);

// packages/console-api/src/errors.ts
var entitlementKeys = strongKeys(entitlementDefinitions);
var Unauthorized = class extends Schema7.TaggedError()("Unauthorized", {}) {
};
var UnauthorizedSchema = problemError(Unauthorized, 401, "Unauthorized");
var NotFound = class extends Schema7.TaggedError()("NotFound", {}) {
};
var NotFoundSchema = problemError(NotFound, 404, "Not found");
var Forbidden = class extends Schema7.TaggedError()("Forbidden", {}) {
};
var ForbiddenSchema = problemError(Forbidden, 403, "Forbidden");
var ConflictReason = [
  "sourceKeyExists",
  "noAudioToSegment",
  // A role name already taken by a built-in or another custom role.
  "roleNameTaken",
  // A custom role still granted to a member cannot be deleted out from under
  // them — reassign first.
  "roleInUse",
  // A built-in role (owner included) is a template, not a row: it is edited
  // only by duplicating it into a custom role first.
  "builtInRoleImmutable",
  // The team's last owner cannot be demoted or removed — a station with nobody
  // able to promote anyone back is not a state a role change or a removal may
  // produce.
  "lastOwner",
  // `POST /import`'s file did not parse for the chosen adapter — the same
  // problem `POST /import/preview` reports as a row in `problems` rather than
  // an error, since a preview always answers 200 with whatever it could read.
  // Apply has to refuse outright: there is no partial plan to run.
  "importFileMalformed",
  // `POST /import` while a run is open for the station. Two runs of files that
  // name the same things would each create what the other is about to.
  "importRunOpen",
  // The OAuth provider plugin refused a client registration — a redirect URI
  // it does not accept, a scope outside what it was configured with. issue#142.
  "oauthClientRegistrationRefused",
  // A saved view's slug is already used by another view the same caller can
  // see of the same list.
  "viewSlugTaken",
  // A restore reached a trashed item whose R2 objects the daily purge has
  // already removed (`purgedAt` is set) — issue#278. The row stays
  // soft-deleted forever; there is nothing left to give back.
  "retentionItemPurged",
  // A rotation named a token past its expiry. Rotating mints a successor with
  // the predecessor's own expiry, so there is nothing valid to inherit.
  "tokenExpired",
  // A rotation named a token a live successor already stands in for. A second
  // successor would stop working with the grace hour the first one began.
  "tokenAlreadyRotated",
  // An `Idempotency-Key` replayed against an endpoint that mints a secret. The
  // secret was shown once, to the first request; the replay cannot repeat it.
  "secretAlreadyIssued",
  // "Not this song" on a play with no match to reject: it was never looked up,
  // the platform found nothing, or the match was already rejected.
  "playNotMatched",
  // "Not this recording" on a track with no match to reject.
  "trackNotMatched",
  // A royalty filing period that is already in flight, awaiting approval/MFA,
  // submitted, or accepted cannot be re-dispatched as a duplicate attempt.
  "royaltyPeriodAlreadyFiled",
  // Imported plays or their listener counts are still being written.
  "royaltyImportRunning",
  // A royalty submission action arrived after the row moved to a different state.
  "royaltyTransitionRefused",
  // A play history import that is no longer in review cannot be corrected or
  // applied again; one that is not applied has nothing to undo.
  "historyImportNotInReview",
  "historyImportNotApplied",
  // Applying a play history while review still has a question open: which
  // column is the start or the title, or which zone its times are in.
  "historyImportUnanswered",
  // A portal survey of the body is still running.
  "royaltySurveyRunning",
  // An applied audience import of the same platform covers some of the same
  // time, so its listeners would count twice.
  "audiencePlatformOverlaps",
  // The import's answers changed while it was being applied.
  "audienceImportChanged",
  // Another play history is being applied or undone.
  "historyImportRunning"
];
var Conflict = class extends Schema7.TaggedError()("Conflict", {
  reason: Schema7.Literals(ConflictReason)
}) {
};
var ConflictSchema = problemError(Conflict, 409, "Conflict");
var BadRequestReason = [
  "cursorMalformed",
  "cursorDisagreesWithQuery",
  "notFilterable",
  "notSortable",
  // A saved view's update named a definition for a different list than the
  // one it was saved over.
  "viewKindImmutable",
  // A list's `view` names no view the caller can see of that list.
  "unknownView",
  // A report names one end of its period and not the other.
  "periodIncomplete",
  // A period, a report's, an airplay-log download's or a schedule span's, that
  // ends before it starts.
  "periodInverted",
  // A report or airplay-log period longer than the airplay log is kept for.
  "periodTooLong",
  // A correction sent `null` for an ISRC or writer a library track holds: it is
  // changed on the track, not cleared from a play.
  "creditHeldByTrack",
  // An airplay-log download whose `from` or `to` is missing, or is neither a
  // calendar date nor an instant.
  "boundUnreadable",
  // A schedule span longer than `SCHEDULE_OCCURRENCES_MAX_DAYS`.
  "spanTooLong",
  // A preference put named a key the console does not know, or a value of the
  // wrong shape for its key.
  "preferenceMalformed",
  // An outbound royalty filing or PRO reply email targets a domain outside the
  // licensing body's official domains.
  "royaltyEmailNotAllowed",
  // A play history upload with no header row or no rows under it.
  "historyFileEmpty",
  // A connection test asked of a target whose saved channel is email, which
  // has nothing to sign in to.
  "royaltyTransportNotTestable",
  // A channel the licensing body does not accept: a saved transport, or a
  // host key or generated SSH key for a body that takes no file transfer.
  "royaltyTransportNotOffered"
];
var BadRequest = class extends Schema7.TaggedError()("BadRequest", {
  reason: Schema7.Literals(BadRequestReason)
}) {
};
var BadRequestSchema = problemError(BadRequest, 400, "Bad request");
var PreconditionFailed = class extends Schema7.TaggedError()(
  "PreconditionFailed",
  { current: Schema7.String }
) {
};
var PreconditionFailedSchema = problemError(
  PreconditionFailed,
  412,
  "Precondition failed"
);
var UnprocessableEntity = class extends Schema7.TaggedError()(
  "UnprocessableEntity",
  {}
) {
};
var UnprocessableEntitySchema = problemError(
  UnprocessableEntity,
  422,
  "Unprocessable entity"
);
var PlanLimitReached = class extends Schema7.TaggedError()("PlanLimitReached", {
  key: Schema7.Literals(entitlementKeys),
  bound: Schema7.Int,
  used: Schema7.Int,
  unit: Schema7.Literals(EntitlementUnit),
  reason: Schema7.String
}) {
};
var PlanLimitReachedSchema = problemError(PlanLimitReached, 409, "Plan limit reached");
var AccentContrast = class extends Schema7.TaggedError()("AccentContrast", {
  ratio: Schema7.Number,
  required: Schema7.Number,
  suggested: HexColor
}) {
};
var AccentContrastSchema = problemError(AccentContrast, 422, "Accent contrast too low");
var StationReadOnly = class extends Schema7.TaggedError()("StationReadOnly", {
  reason: Schema7.String
}) {
};
var StationReadOnlySchema = problemError(StationReadOnly, 409, "Station is read-only");
var PlatformUnreachable = class extends Schema7.TaggedError()(
  "PlatformUnreachable",
  { error: Schema7.String }
) {
};
var PlatformUnreachableSchema = problemError(
  PlatformUnreachable,
  502,
  "The platform could not be reached"
);
var TooManyRequests = class extends Schema7.TaggedError()("TooManyRequests", {}) {
};
var TooManyRequestsSchema = problemError(TooManyRequests, 429, "Too many requests");

// packages/console-api/src/etag.ts
import { Schema as Schema8 } from "effect";
import { HttpApiSchema as HttpApiSchema2 } from "effect/unstable/httpapi";
var withEtag = (schema) => schema.pipe(
  HttpApiSchema2.encodeToWithHeaders(
    { body: schema, headers: { etag: Schema8.optional(Schema8.String) } },
    {
      decode: ({ body }) => body,
      encode: (value) => ({
        body: value,
        headers: { etag: String(value.updatedAt) }
      })
    }
  )
);

// packages/console-api/src/import.ts
import { Schema as Schema9 } from "effect";
var importVersion = 1;
var IMPORT_PERMISSION = {
  library: ["upload"],
  schedule: ["edit"],
  show: ["create"]
};
var externalTrackRefSchema = Schema9.Struct({
  externalId: ExternalId("importSource")
});
var importPlaylistEntrySchema = Schema9.Union([
  Schema9.Struct({
    kind: Schema9.Literal("track"),
    track: externalTrackRefSchema
  }),
  Schema9.Struct({
    kind: Schema9.Literal("rule"),
    // Matches by tag name, not id — an import file has never seen this
    // station's tag rows, and the apply step is what resolves a name to one,
    // creating it if the station has never used it before.
    tag: Schema9.String,
    selects: Schema9.Literals(["track", "tape"]),
    count: Schema9.Int.check(Schema9.isGreaterThanOrEqualTo(1))
  })
]);
var importTrackSchema = Schema9.Struct({
  externalId: ExternalId("importSource"),
  title: Schema9.String,
  artist: Schema9.NullishOr(Schema9.String),
  album: Schema9.NullishOr(Schema9.String),
  // What a royalty report names the recording by (issue#156). Absent where the
  // source format does not carry them.
  isrc: nullish(Isrc),
  label: nullish(Schema9.String),
  durationMs: Schema9.NullishOr(Schema9.Int.check(Schema9.isGreaterThanOrEqualTo(0))),
  tags: Schema9.Array(Schema9.String),
  // Exactly one of these, or neither — a track an adapter could not find
  // audio for at all is legitimately both absent, and the library already
  // shows a track with no audio behind it as one awaiting it (issue#46's
  // `tape-without-audio` fault is the schedule-side version of the same
  // idea). `POST /import` fetches `audioUrl` into R2 through the existing
  // upload path; `file` names an entry inside the same multipart/zip upload
  // the preview was built from, for a source that ships audio alongside its
  // metadata rather than linking to it.
  audioUrl: Schema9.NullishOr(Url),
  file: Schema9.NullishOr(Schema9.String)
});
var importPlaylistSchema = Schema9.Struct({
  externalId: ExternalId("importSource"),
  name: Schema9.String,
  description: Schema9.NullishOr(Schema9.String),
  entries: Schema9.Array(importPlaylistEntrySchema)
});
var importShowSchema = Schema9.Struct({
  externalId: ExternalId("importSource"),
  name: Schema9.String,
  description: Schema9.NullishOr(Schema9.String),
  // Matched against an existing member's email at apply time. No match
  // leaves the show unhosted rather than failing the import — the same
  // fallback the schedule form already shows for a show nobody hosts yet.
  hostEmail: Schema9.NullishOr(Schema9.String)
});
var ImportScheduleSource = ["show", "playlist", "tape", "relay"];
var importScheduleEntrySchema = Schema9.Struct({
  kind: Schema9.Literals(["window", "default"]),
  source: Schema9.Literals(ImportScheduleSource),
  // The external id of the show/playlist/tape this row names — absent for
  // `source: 'relay'`, which names `relayUrl` instead. Resolved against
  // `import_items` at apply time, the same way a track ref is.
  ref: Schema9.NullishOr(ExternalId("importSource")),
  relayUrl: Schema9.NullishOr(Url),
  weekdays: Schema9.Array(Schema9.Literals(Weekday)),
  // "HH:MM" in the station's own timezone, the same convention the console's
  // schedule form already asks an operator to type into. `kind: 'default'`
  // ignores both, the same way a drop-out backup block does today.
  start: Schema9.NullishOr(Schema9.String),
  end: Schema9.NullishOr(Schema9.String),
  priority: Schema9.Int.check(Schema9.isGreaterThanOrEqualTo(0)),
  effectiveFrom: Schema9.NullishOr(CalendarDate),
  effectiveUntil: Schema9.NullishOr(CalendarDate)
});
var importDocumentSchema = Schema9.Struct({
  version: Schema9.Literal(importVersion),
  tracks: Schema9.Array(importTrackSchema),
  playlists: Schema9.Array(importPlaylistSchema),
  shows: Schema9.Array(importShowSchema),
  schedule: Schema9.Array(importScheduleEntrySchema)
});
var decodeImportDocument = Schema9.decodeUnknownResult(importDocumentSchema);
var ImportAdapter = ["native", "radiocult", "radio.co"];
var ImportOutcomeKind = ["created", "updated", "skipped"];
var importOutcomeSchema = Schema9.Struct({
  externalId: ExternalId("importSource"),
  name: Schema9.String,
  outcome: Schema9.Literals(ImportOutcomeKind),
  reason: Schema9.NullishOr(Schema9.String)
});
var importProblemSchema = Schema9.Struct({
  // What the problem is about, by external id, so the console can point at
  // the same row the outcome table shows.
  externalId: Schema9.NullishOr(ExternalId("importSource")),
  message: Schema9.String
});
var importPreviewSchema = Schema9.Struct({
  tracks: Schema9.Array(importOutcomeSchema),
  playlists: Schema9.Array(importOutcomeSchema),
  shows: Schema9.Array(importOutcomeSchema),
  schedule: Schema9.Array(importOutcomeSchema),
  problems: Schema9.Array(importProblemSchema)
});

// packages/console-api/src/reports.ts
import { Schema as Schema12 } from "effect";

// packages/console-api/src/list-resource.ts
import { Schema as Schema11, SchemaGetter as SchemaGetter2, Struct } from "effect";

// packages/console-api/src/pagination.ts
import { Option, Schema as Schema10 } from "effect";
import isEqual from "lodash/isEqual.js";
var FilterOp = ["eq", "ne", "gte", "lte", "in"];
var filterValueSchema = Schema10.Union([
  Schema10.String,
  Schema10.Struct({
    eq: Schema10.optional(Schema10.String),
    ne: Schema10.optional(Schema10.String),
    gte: Schema10.optional(Schema10.String),
    lte: Schema10.optional(Schema10.String),
    in: Schema10.optional(Schema10.Array(Schema10.String))
  })
]);
var pageLimitJsonSchema = {
  anyOf: [
    { type: "integer", minimum: 1, maximum: PAGE_MAX_LIMIT, default: PAGE_DEFAULT_LIMIT },
    { type: "null" }
  ]
};
var isRecord = (value) => typeof value === "object" && value !== null;
var withTypedLimit = (operation) => isRecord(operation) && Array.isArray(operation["parameters"]) ? {
  ...operation,
  parameters: operation["parameters"].map(
    (parameter) => isRecord(parameter) && parameter["in"] === "query" && parameter["name"] === "limit" ? { ...parameter, schema: pageLimitJsonSchema } : parameter
  )
} : operation;
var withTypedLimits = (paths) => isRecord(paths) ? strongFromEntries(
  strongEntries(paths).map(([path, methods]) => [
    path,
    isRecord(methods) ? strongFromEntries(
      strongEntries(methods).map(([method, operation]) => [
        method,
        withTypedLimit(operation)
      ])
    ) : methods
  ])
) : paths;
var sinceMark = Schema10.String.annotate({
  format: "date-time",
  description: "Return only rows modified after this timestamp, including soft-deleted rows. Without an explicit `sort`, results order oldest-change first so the last row supplies the next `since` mark. Supports `limit`, `cursor`, `sort`, `expand` and `fields`."
}).pipe(Schema10.decodeTo(Timestamp));
var sinceFilterFields = { since: Schema10.optionalKey(sinceMark) };
var listEnvelopeQuery = {
  ...pageQueryOf(PageCursor),
  q: Schema10.optional(Schema10.String)
};
var emptyFilterSchema = Schema10.Struct({});
var cursorSchema = opaqueCursor(
  Schema10.Struct({
    filter: Schema10.Unknown,
    sort: Schema10.Array(
      Schema10.Struct({ field: Schema10.String, direction: Schema10.Literals(["asc", "desc"]) })
    ),
    limit: Schema10.optional(Schema10.Number),
    after: Schema10.NullOr(Schema10.Array(Schema10.String))
  })
);
var decodeEnvelope = Schema10.decodeUnknownOption(cursorSchema);
var encodeEnvelope = Schema10.encodeSync(cursorSchema);
var decodeCursorText = Schema10.decodeUnknownSync(PageCursor);

// packages/console-api/src/list-resource.ts
var commaList = (isMember) => Schema11.Union([Schema11.String, Schema11.Array(Schema11.String)]).pipe(
  Schema11.decodeTo(Schema11.Array(Schema11.String), {
    decode: SchemaGetter2.transform(
      (input) => (typeof input === "string" ? [input] : input).flatMap(
        (text) => text === "" ? [] : text.split(",")
      )
    ),
    encode: SchemaGetter2.transform((items) => items.join(","))
  }),
  Schema11.refine((items) => items.every(isMember))
);
var relation = (declaration) => declaration;
var relationField = Struct.lambda(
  (declared) => Schema11.optionalKey(Schema11.NullOr(declared.schema))
);
var relationFields = (relations) => Struct.map(relations, relationField);
var optionalFields = (fields) => Struct.map(fields, Schema11.optionalKey);
var hasKey = (keys) => {
  const known = new Set(keys);
  return (text) => known.has(text);
};
var pagesOf = (name, full, projected, selectable) => Schema11.Union([
  Schema11.Struct({
    ...pageOf(projected.annotate({ identifier: `${name}Projection` }), PageCursor).fields,
    fields: Schema11.Array(Schema11.Literals(selectable).annotate({ identifier: `${name}Field` }))
  }),
  pageOf(full.annotate({ identifier: `${name}ListItem` }), PageCursor)
]);
var listingOf = (config) => {
  const sortKeys = [...config.sortable, ...config.sortable.map((key) => `-${key}`)];
  const isSort = hasKey(sortKeys);
  const relationNames = strongKeys(config.relations).filter(
    (name) => typeof name === "string"
  );
  const isRelation = hasKey(relationNames);
  const isField = hasKey(config.fields);
  return {
    name: config.name,
    // The row as it is stored, which is what a caller of the SDK gets back
    // when it names no `fields` and no `expand`.
    item: config.item,
    key: config.key,
    sortable: config.sortable,
    relations: config.relations,
    fields: config.fields,
    full: config.full,
    projected: config.projected,
    // Spread into the endpoint's `query` beside its own `filter`.
    listQuery: {
      sort: Schema11.optional(commaList(isSort)),
      expand: Schema11.optional(commaList(isRelation)),
      fields: Schema11.optional(commaList(isField))
    },
    // What `documented(...)` writes into the operation, for the developer site
    // and `withListParameters`.
    extras: {
      sortable: config.sortable,
      expandable: relationNames,
      selectable: config.fields
    }
  };
};
var listResourceOf = (config) => {
  const listing2 = listingOf({ ...config, key: config.key ?? "id" });
  return {
    ...listing2,
    query: { ...listEnvelopeQuery, ...listing2.listQuery },
    success: pagesOf(config.name, config.full, config.projected, config.fields)
  };
};
var expandedItem = (item, relations) => item.mapFields(Struct.assign(relationFields(relations)));
var projectedItem = (item, key, relations) => Schema11.Struct({
  ...Struct.pick(item.fields, [key]),
  ...optionalFields(Struct.omit(item.fields, [key])),
  ...relationFields(relations)
});
var selectableFields = (item) => strongKeys(item.fields).filter(
  (key) => typeof key === "string"
);
var listResource = (config) => listResourceOf({
  name: config.name,
  item: config.item,
  sortable: config.sortable,
  relations: config.relations,
  fields: selectableFields(config.item),
  full: expandedItem(config.item, config.relations),
  projected: projectedItem(config.item, "id", config.relations)
});
var keyedListResource = (config) => listResourceOf({
  name: config.name,
  item: config.item,
  key: config.key,
  sortable: config.sortable,
  relations: config.relations,
  fields: selectableFields(config.item),
  full: expandedItem(config.item, config.relations),
  projected: projectedItem(config.item, config.key, config.relations)
});
var isRecord2 = (value) => typeof value === "object" && value !== null;
var isTextList = (value) => Array.isArray(value) && value.every((member2) => typeof member2 === "string");
var listValuesOf = (operation, name) => {
  const sortable = operation["x-sortable"];
  const expandable = operation["x-expandable"];
  const selectable = operation["x-fields"];
  switch (name) {
    case "sort":
      return isTextList(sortable) ? [...sortable, ...sortable.map((key) => `-${key}`)] : void 0;
    case "expand":
      return isTextList(expandable) ? expandable : void 0;
    case "fields":
      return isTextList(selectable) ? selectable : void 0;
    default:
      return void 0;
  }
};
var listParameterSchema = (values) => ({
  type: "array",
  items: { type: "string", enum: values },
  uniqueItems: true
});
var withListParameter = (operation) => (parameter) => {
  if (!isRecord2(parameter) || parameter["in"] !== "query") {
    return [parameter];
  }
  const values = listValuesOf(operation, parameter["name"]);
  if (values === void 0) {
    return [parameter];
  }
  return values.length === 0 ? [] : [{ ...parameter, style: "form", explode: false, schema: listParameterSchema(values) }];
};
var withListParameters = (operation) => isRecord2(operation) && Array.isArray(operation["parameters"]) ? {
  ...operation,
  parameters: operation["parameters"].flatMap(withListParameter(operation))
} : operation;
var withListParametersOnPaths = (paths) => isRecord2(paths) ? strongFromEntries(
  strongEntries(paths).map(([path, methods]) => [
    path,
    isRecord2(methods) ? strongFromEntries(
      strongEntries(methods).map(([method, operation]) => [
        method,
        withListParameters(operation)
      ])
    ) : methods
  ])
) : paths;

// packages/console-api/src/reports.ts
var reportPeriodQuery = {
  from: Schema12.optional(CalendarDate),
  to: Schema12.optional(CalendarDate),
  // Which period "neither end named" means: the last complete `quarter`, or
  // `month`. A quarter when absent.
  span: Schema12.optional(Schema12.Literals(ReportSpan))
};
var ROYALTY_CSV_PATH = "/api/royalty.csv";
var royaltyCsvQuery = Schema12.Struct({
  format: Schema12.Literals(RoyaltyExportFormat),
  category: Schema12.optional(Schema12.Literals(TransmissionCategory)),
  from: reportPeriodQuery.from,
  to: reportPeriodQuery.to
});
var reportDeliveriesResource = listResource({
  name: "ReportDelivery",
  item: reportDeliverySchema,
  sortable: ["createdAt", "updatedAt"],
  relations: {}
});
var portalSurveysResource = listResource({
  name: "PortalSurvey",
  item: portalSurveySchema,
  sortable: ["createdAt", "updatedAt"],
  relations: {}
});
var royaltySubmissionsResource = listResource({
  name: "RoyaltySubmission",
  item: royaltySubmissionSchema,
  sortable: ["createdAt", "updatedAt"],
  relations: {}
});
var royaltyIssuesResource = listResource({
  name: "RoyaltyIssue",
  item: royaltyIssueSchema,
  sortable: ["createdAt", "updatedAt"],
  relations: {}
});
var reportDeliveriesSinceQuery = { since: Schema12.optionalKey(sinceMark) };
var royaltySinceQuery = { since: Schema12.optionalKey(sinceMark) };
var royaltyTargetParams = {
  target: Schema12.Literals(RoyaltyTarget)
};
var royaltyCredentialParams = {
  ...royaltyTargetParams,
  field: Schema12.Literals(RoyaltyCredentialField)
};
var royaltySubmissionParams = {
  submissionId: Uuid()
};
var FILED_MISSING = ["title", "artist", "album", "label", "isrc", "writer"];
var royaltyFilingSummarySchema = Schema12.Struct({
  filename: Schema12.NonEmptyString,
  // The file's rows, listed by the filing's own rows endpoint.
  rowCount: Schema12.Int,
  totals: royaltyTotalsSchema,
  listenerHours: Schema12.Finite,
  // The file's columns in order, under the body's own names. `field` is the key
  // a list of the rows sorts by, where it has one. `constant` is the value every
  // row holds, where they all hold one.
  columns: Schema12.Array(
    Schema12.Struct({
      name: Schema12.String,
      field: Schema12.NullOr(Schema12.Literals(FiledField)),
      constant: Schema12.NullOr(Schema12.String)
    })
  ),
  // How many rows have nothing in a field the file has a column for.
  missing: Schema12.Array(Schema12.Struct({ field: Schema12.Literals(FILED_MISSING), rows: Schema12.Int }))
});
var royaltyFilingPreviewSchema = Schema12.Struct({
  submissionId: Uuid(),
  ...royaltyFilingSummarySchema.fields,
  transport: Schema12.Literals(RoyaltyTransport),
  // The email the file is attached to. Null when the filing goes another way.
  mail: Schema12.NullOr(
    Schema12.Struct({ to: Email, replyTo: Email, subject: Schema12.String, text: Schema12.String })
  ),
  // Why approving would send nothing: no address, one off the body's domains,
  // no portal login, or an import still running.
  problem: Schema12.NullOr(Schema12.String)
});
var royaltyFilingCheckSchema = Schema12.Struct({ stale: Schema12.Boolean });
var FiledText = Schema12.String;
var royaltyFilingRowsResource = keyedListResource({
  name: "RoyaltyFilingRow",
  item: Schema12.Struct({
    // The row's line in the file.
    line: Schema12.Int.check(Schema12.isGreaterThanOrEqualTo(1)),
    // The play the row stands for, to correct it by. Null when the file was
    // read after the play log had moved past it.
    playId: Schema12.NullOr(Uuid()),
    title: FiledText,
    artist: FiledText,
    album: FiledText,
    label: FiledText,
    isrc: FiledText,
    writer: FiledText,
    plays: Schema12.Int,
    listeners: Schema12.Int,
    // The whole line, in the order of the preview's `columns`.
    cells: Schema12.Array(Schema12.String)
  }),
  key: "line",
  sortable: ["line", ...FiledField],
  relations: {}
});
var royaltyFilingRowsFilterFields = {
  q: Schema12.optionalKey(Schema12.String),
  missing: Schema12.optionalKey(Schema12.Literals(FILED_MISSING))
};
var royaltyIssueParams = {
  issueId: Uuid()
};
var royaltySubmitPeriodInputSchema = Schema12.Struct({
  target: Schema12.Literals(RoyaltyTarget),
  from: Schema12.optionalKey(CalendarDate),
  to: Schema12.optionalKey(CalendarDate),
  // Submit even if pre-flight returns errors (warnings never block).
  force: Schema12.optionalKey(Schema12.Boolean),
  // Wait for approval whatever the body's setting says.
  hold: Schema12.optionalKey(Schema12.Boolean)
});
var royaltySubmissionActionInputSchema = Schema12.Struct({
  kind: Schema12.Literals(["approve", "decline", "resume_mfa"]),
  otpCode: Schema12.optionalKey(Schema12.String),
  // Optional admin-certified financial / BMI Exhibit B figures supplied on approve.
  financials: Schema12.optionalKey(royaltyFinancialInputsSchema),
  // With `approve`, the channel the approver was shown. Refused if the body's
  // setting has moved to another since.
  transport: Schema12.optionalKey(Schema12.Literals(RoyaltyTransport))
});
var royaltyIssueActionInputSchema = Schema12.Struct({
  kind: Schema12.Literals(["remediate", "diagnose", "send_reply", "resolve", "escalate"]),
  note: Schema12.optionalKey(Schema12.String),
  // Used with `send_reply` after a station admin reviews/edits the AI draft.
  replyTo: Schema12.optionalKey(Email),
  replySubject: Schema12.optionalKey(Schema12.NonEmptyString),
  replyBody: Schema12.optionalKey(Schema12.NonEmptyString)
});
var royaltyPreflightQuery = {
  ...reportPeriodQuery,
  target: Schema12.optional(Schema12.Literals(RoyaltyTarget))
};
var royaltyPreflightTargetSchema = Schema12.Struct({
  target: Schema12.Literals(RoyaltyTarget),
  from: CalendarDate,
  to: CalendarDate,
  ready: Schema12.Boolean,
  blockingCount: Schema12.Int.check(Schema12.isGreaterThanOrEqualTo(0)),
  warningCount: Schema12.Int.check(Schema12.isGreaterThanOrEqualTo(0)),
  listenerPerformances: Schema12.Int.check(Schema12.isGreaterThanOrEqualTo(0)),
  listenerHours: Schema12.Finite.check(Schema12.isGreaterThanOrEqualTo(0)),
  replyAddress: Email,
  issues: Schema12.Array(royaltyPreflightIssueSchema)
});
var timeSpanSchema = Schema12.Struct({ from: Timestamp, to: Timestamp });
var dataGapsResource = keyedListResource({
  name: "DataGap",
  item: Schema12.Struct({
    from: CalendarDate,
    to: CalendarDate,
    missing: Schema12.Literals(["plays", "audience"])
  }),
  key: "from",
  sortable: ["from"],
  relations: {}
});
var dataGapsQuery = {
  ...dataGapsResource.query,
  from: CalendarDate,
  to: CalendarDate
};
var royaltyEnrichPeriodInputSchema = Schema12.Struct({
  from: Schema12.optionalKey(CalendarDate),
  to: Schema12.optionalKey(CalendarDate),
  span: Schema12.optionalKey(Schema12.Literals(ReportSpan))
});
var royaltyEnrichPeriodResultSchema = Schema12.Struct({
  from: CalendarDate,
  to: CalendarDate,
  requeuedPlays: Schema12.Int.check(Schema12.isGreaterThanOrEqualTo(0))
});

// packages/console-api/src/list-resources.ts
import { Schema as Schema20 } from "effect";

// packages/console-api/src/schedule-faults.ts
import { Schema as Schema13, Tuple } from "effect";
var scheduleFaultItemSchema = scheduleFaultSchema.mapMembers(
  Tuple.map(Schema13.fieldsAssign({ id: ScheduleFaultKey }))
);
var scheduleFaultSelectable = ["id", "kind", "blockIds"];
var scheduleFaultProjectionSchema = Schema13.Struct({
  id: ScheduleFaultKey,
  kind: Schema13.optionalKey(Schema13.Literals(scheduleFaultKinds)),
  blockIds: Schema13.optionalKey(scheduleFaultBlockIds)
});

// packages/station/src/alchemy.ts
import { Schema as Schema14 } from "effect";
var AlchemyResourceAction = [
  "create",
  "update",
  "adopted",
  "replace",
  "delete",
  "orphaned",
  "noop"
];
var AlchemyStackAction = ["run", "delete", "noop"];
var alchemyPlannedActionSchema = Schema14.Union([
  Schema14.Struct({
    nodeKind: Schema14.Literal("resource"),
    action: Schema14.Literals(AlchemyResourceAction)
  }),
  Schema14.Struct({
    nodeKind: Schema14.Literal("action"),
    action: Schema14.Literals(AlchemyStackAction)
  })
]);
var AlchemyFqn = Schema14.NonEmptyString.pipe(Schema14.refine(anyOf()));
var AlchemyLogicalId = Schema14.NonEmptyString.pipe(
  Schema14.refine(anyOf())
);
var AlchemyResourceType = Schema14.NonEmptyString.pipe(
  Schema14.refine(anyOf())
);
var AlchemyProviderName = Schema14.NonEmptyString.pipe(
  Schema14.refine(anyOf())
);
var AlchemyStateStore = Schema14.NonEmptyString.pipe(
  Schema14.refine(anyOf())
);
var AlchemyEventTag = Schema14.NonEmptyString.pipe(Schema14.refine(anyOf()));

// packages/station/src/reserved.ts
var RESERVED = [
  // The platform's own hosts.
  ...PLATFORM_SCRIPTS,
  "git",
  "docs",
  "www",
  // Conventional hostnames that would be confusing or actively harmful for a
  // tenant to own. `mail`, `smtp` and friends matter because a station holding
  // one could receive mail addressed to the platform.
  "admin",
  "api",
  "app",
  "assets",
  "cdn",
  "dashboard",
  "mail",
  "smtp",
  "imap",
  "mx",
  "ns",
  "static",
  "support",
  "help",
  "blog",
  "test",
  "staging",
  "internal",
  // Certificate validation and well-known paths.
  "_acme-challenge",
  "autoconfig",
  "autodiscover"
];
var RESERVED_SET = new Set(RESERVED);
var STAGE_SUFFIXES = nonProductionStages.map((stage) => `-${stage}`);

// packages/station/src/roles.ts
var StationWorkerRole = ["impulse", "reverb", "console", "gateway"];

// packages/station/src/slug.ts
import { Option as Option3, Schema as Schema16 } from "effect";

// packages/station/src/station.ts
import { Option as Option2, Schema as Schema15 } from "effect";
var StationRegion = [
  "wnam",
  "enam",
  "sam",
  "weur",
  "eeur",
  "apac",
  "apac-ne",
  "apac-se",
  "oc",
  "afr",
  "me"
];
var StationJurisdiction = ["eu", "us", "fedramp"];
var stationSlugSchema = StationSlug;
var stationSpecSchema = Schema15.Struct({
  slug: stationSlugSchema,
  name: Schema15.NonEmptyString,
  region: Schema15.Literals(StationRegion),
  jurisdiction: Schema15.optional(Schema15.Literals(StationJurisdiction))
});

// packages/station/src/slug.ts
var decodeSlug = Schema16.decodeUnknownOption(StationSlug);

// packages/auth/src/ownership.ts
var FIELD_RULES = {
  // The station's say over how a show sounds and runs, never the host's:
  // recording, the intro that plays over its slot and the overrun it is
  // allowed past it.
  show: {
    recording: { requires: "show:edit", onCreate: true },
    intro: { requires: "show:edit", onCreate: true },
    overrunMs: { requires: "show:edit", onCreate: true },
    hostId: { requires: "show:edit", onCreate: false }
  },
  playlist: {},
  track: {},
  tape: {},
  play: {},
  member: {
    role: { requires: "team:edit", onCreate: false }
  },
  token: {},
  view: {},
  "app-consent": {}
};

// packages/console-api/src/schemas.ts
import { Schema as Schema19, Struct as Struct2 } from "effect";

// packages/patchbay/src/listeners.ts
import { Schema as Schema17 } from "effect";
var listenerRegionSchema = Schema17.Struct({
  country: Schema17.String,
  region: Schema17.NullOr(Schema17.String),
  count: Schema17.Int.check(Schema17.isGreaterThanOrEqualTo(0))
});
var listenerSummarySchema = Schema17.Struct({
  sideband: Schema17.Int.check(Schema17.isGreaterThanOrEqualTo(0)),
  stream: Schema17.Int.check(Schema17.isGreaterThanOrEqualTo(0)),
  // A plain HLS player, counted by its per-session playlist fetches (issue#269)
  // as listens in the latest settled 30-second bucket (issue#415): up to about
  // two minutes behind in a release, where Analytics Engine takes up to a minute
  // to make a bucket complete. Nearfield and the embed are `sideband`, not this.
  // The shared playlist's listeners (issue#418) are in it too, from the zone's
  // analytics, about five minutes behind.
  hls: Schema17.Int.check(Schema17.isGreaterThanOrEqualTo(0)),
  total: Schema17.Int.check(Schema17.isGreaterThanOrEqualTo(0)),
  // One row per country, and per state within the US. Open sessions only, so
  // this sums to `total` minus `unplaced`.
  regions: Schema17.Array(listenerRegionSchema),
  // Open sessions Cloudflare gave no country for.
  unplaced: Schema17.Int.check(Schema17.isGreaterThanOrEqualTo(0)),
  at: Timestamp
});
var listenerTimeSchema = Schema17.Struct({
  listenerMs: Schema17.Int.check(Schema17.isGreaterThanOrEqualTo(0)),
  at: Timestamp
});

// packages/patchbay/src/station-readings.ts
import { Schema as Schema18 } from "effect";
var HealthService = ["reverb", "impulse", "console", "gateway"];
var platformServiceReadingSchema = Schema18.Struct({
  service: Schema18.Literals(HealthService),
  ok: Schema18.Boolean,
  // Null when the probe could not even complete — a timeout or a network
  // failure carries no status code to report.
  status: Schema18.NullOr(Schema18.Int),
  latencyMs: Schema18.NullOr(Schema18.Int),
  at: Timestamp,
  errors24h: Schema18.Int
});
var stationUsageReadingSchema = Schema18.Struct({
  // Calendar days (`2026-09-01`), the billing month's first and last.
  from: CalendarDate,
  to: CalendarDate,
  egressBytes: Schema18.Int.check(Schema18.isGreaterThanOrEqualTo(0)),
  requests: Schema18.Int.check(Schema18.isGreaterThanOrEqualTo(0))
});
var stationAudienceReadingSchema = Schema18.Struct({
  // Distinct playlist fetchers in the sampling window, which is the closest
  // thing the analytics API has to "a listener".
  estimatedListeners: Schema18.Int.check(Schema18.isGreaterThanOrEqualTo(0)),
  // The end of the window the estimate covers.
  sampledAt: Timestamp,
  windowMinutes: Schema18.Int.check(Schema18.isGreaterThan(0))
});
var stationListeningReadingSchema = Schema18.Struct({
  periodStart: Timestamp,
  through: Timestamp,
  listenerHours: Schema18.Number.check(Schema18.isGreaterThanOrEqualTo(0))
});
var stationStorageReadingSchema = Schema18.Struct({
  periodStart: Timestamp,
  through: Timestamp,
  libraryGbMonths: Schema18.Number.check(Schema18.isGreaterThanOrEqualTo(0)),
  archiveGbMonths: Schema18.Number.check(Schema18.isGreaterThanOrEqualTo(0))
});
var stationReadingsSchema = Schema18.Struct({
  at: Timestamp,
  health: Schema18.Array(platformServiceReadingSchema),
  usage: Schema18.NullOr(stationUsageReadingSchema),
  audience: Schema18.NullOr(stationAudienceReadingSchema),
  // `optionalKey` as well as null: a Waveguide older than issue#217 sends no
  // key at all, and a console that refused its whole answer for that would
  // lose health and usage along with it.
  listening: Schema18.optionalKey(Schema18.NullOr(stationListeningReadingSchema)),
  // `optionalKey` for the same reason, from issue#150.
  storage: Schema18.optionalKey(Schema18.NullOr(stationStorageReadingSchema))
});
var decodeStationReadings = Schema18.decodeUnknownResult(stationReadingsSchema);

// packages/console-api/src/schemas.ts
var viewerFields = {
  name: Schema19.String,
  email: Email,
  image: Schema19.NullishOr(Url),
  // Not `Schema.Literals(StationRole)`: a station may have created its own
  // roles (issue#137), and this is whichever one — built-in or custom — the
  // signed-in member holds.
  role: RoleName,
  // This person's *membership* of this station, which is what a show's host is
  // recorded as. A DJ manages the shows they host, and that question is asked
  // by comparing this with the show's `hostId`.
  memberId: Schema19.NullishOr(MemberId),
  // A guest, seated by `/sign-in/anonymous` (issue#233) and gone within a
  // day. What `PasskeyPrompt` reads to skip offering a credential an account
  // this short-lived has no business holding.
  isAnonymous: Schema19.Boolean,
  // What `role` actually grants — verbs per resource, `grantOf`'s own shape
  // (built-in roles read from the compiled table, a custom one from its
  // stored row), resolved server-side the same way `requirePermission`
  // resolves it on every write. issue#235/issue#239: a viewer's own grant
  // cannot always be reconstructed client-side from `role` alone — a custom
  // role's grants live in the `roles` collection, which a viewer without
  // `roles:view` may not read — so this is computed once, here, and is what
  // `apps/console`'s collection gating and `useCan` both read instead of
  // asking the roles collection to answer for its own permission.
  grant: Schema19.Record(Schema19.String, Schema19.Array(Schema19.String)),
  // better-auth's handle for this station's team.
  //
  // Not a tenant. It is the id of the single organization row provisioning
  // creates, and it is here only because the plugin's own endpoints —
  // `inviteMember`, `updateMemberRole`, `removeMember` — take one. Nothing on
  // this platform scopes by it any more; if the plugin ever stopped needing it,
  // this field would go with it. issue#11.
  // Null only for a crate with no organization row, which provisioning never
  // leaves; a viewer's team actions are unavailable in that state.
  organizationId: Schema19.NullOr(ExternalId("authOrganization"))
};
var InvitationStatus = ["pending", "accepted", "rejected", "canceled"];
var viewerSchema = Schema19.Union([
  Schema19.Struct({
    ...viewerFields,
    platform: Schema19.Literal(false),
    id: ExternalId("authUser")
  }),
  Schema19.Struct({
    ...viewerFields,
    platform: Schema19.Literal(true),
    id: ExternalId("staff")
  })
]);
var sourceKeyStateSchema = Schema19.Struct({
  present: Schema19.Boolean,
  createdAt: nullish(Timestamp),
  updatedAt: nullish(Timestamp)
});
var memberSchema = Schema19.Struct({
  id: MemberId,
  userId: ExternalId("authUser"),
  name: Schema19.String,
  email: Email,
  role: RoleName,
  createdAt: Timestamp,
  // The station's own name for this person, distinct from their account name
  // — a DJ's on-air name is the station's business. Null until the station
  // sets one, in which case the account name is what a screen shows.
  displayName: nullish(Schema19.String),
  // From better-auth's own `session` table, keyed by this member's user — the
  // most recent one, or null for somebody who has never signed in.
  lastSessionAt: nullish(Timestamp),
  // Every show this member currently hosts. A show names its host, not the
  // reverse, so this is resolved once here rather than asked of every screen
  // that wants to know who is idle.
  hostedShowIds: Schema19.Array(Uuid()),
  sourceKey: sourceKeyStateSchema,
  // The invitation this membership was accepted from, and when — issue#147.
  // Null for a member who predates the column, and for the station's
  // bootstrap operator, who was never invited. `invitedBy` is the inviter as
  // they were at invitation time (better-auth keeps no history if their own
  // name or email later changes), read from the same join as `invitedAt`, so
  // one is present exactly when the other is.
  invitationId: nullish(ExternalId("authInvitation")),
  invitedAt: nullish(Timestamp),
  invitedBy: nullish(Schema19.Struct({ name: Schema19.String, email: Schema19.String }))
});
var memberCardSchema = memberSchema.mapFields(Struct2.pick(["id", "name", "email", "displayName"])).annotate({ identifier: "MemberCard" });
var invitationSchema = Schema19.Struct({
  id: ExternalId("authInvitation"),
  email: Email,
  role: RoleName,
  status: Schema19.Literals(InvitationStatus),
  expiresAt: Timestamp
});
var invitationLookupSchema = Schema19.Struct({
  email: Email,
  role: RoleName,
  stationName: Schema19.String,
  expiresAt: Timestamp,
  status: Schema19.Literals(InvitationStatus)
});
var invitationLinkSchema = Schema19.Struct({
  url: Url
});
var teamMemberUpdateInputSchema = Schema19.Struct({
  displayName: Schema19.optionalKey(Schema19.NullOr(Schema19.String)),
  role: Schema19.optionalKey(RoleName)
});
void FIELD_RULES.member;
var roleSchema = Schema19.Struct({
  // A better-auth `organizationRole` row id for a custom role, or the role's
  // own name for one of the four built-ins (`builtInRoles` in
  // `workers/console/src/db/roles.ts`) — both non-empty strings, so
  // `ExternalId` admits either.
  id: ExternalId("authRole"),
  name: RoleName,
  builtIn: Schema19.Boolean,
  permissions: Schema19.Record(Schema19.String, Schema19.Array(Schema19.String))
});
var roleCreateInputSchema = Schema19.Struct({
  name: CustomRoleName,
  duplicateFrom: Schema19.optionalKey(ExternalId("authRole")),
  permissions: Schema19.optionalKey(Schema19.Record(Schema19.String, Schema19.Array(Schema19.String)))
});
var roleUpdateInputSchema = Schema19.Struct({
  name: Schema19.optionalKey(CustomRoleName),
  permissions: Schema19.optionalKey(Schema19.Record(Schema19.String, Schema19.Array(Schema19.String)))
});
var liveGrantSchema = Schema19.Struct({
  id: LiveGrantKey,
  role: RoleName,
  capability: Schema19.Literals(LiveGrantCapability),
  granted: Schema19.Boolean
});
var liveGrantUpdateInputSchema = Schema19.Struct({
  role: RoleName,
  capability: Schema19.Literals(LiveGrantCapability),
  granted: Schema19.Boolean
});
var nowPlayingCardSchema = Schema19.Struct({
  title: Schema19.NullishOr(Schema19.String),
  artist: Schema19.NullishOr(Schema19.String),
  elapsedMs: Schema19.NullishOr(Schema19.Int),
  remainingMs: Schema19.NullishOr(Schema19.Int),
  // What the clock plays after this. Null on the live plane, which has no
  // tracklist to look ahead in — its "next" is whatever the schedule fills
  // with if the encoder drops, and the upcoming-blocks widget already says.
  next: Schema19.NullishOr(
    Schema19.Struct({ title: Schema19.String, artist: Schema19.NullishOr(Schema19.String) })
  ),
  serverNow: Timestamp
});
var airStatusSchema = Schema19.Struct({
  onAir: Schema19.Boolean,
  // The show the current on-air session belongs to, for the dashboard's
  // "on now" line — null off air, and null on air when nothing scheduled
  // covers this moment. issue#194.
  showId: nullish(Uuid()),
  source: stationSchema.fields.source,
  lastSegmentAt: Schema19.NullishOr(Timestamp),
  //
  // `connectedPlayers` and `listeners` are the live audience, which is
  // `listeners:view-live` apart from the station's own state: `null` for a
  // caller who does not hold it.
  connectedPlayers: Schema19.NullOr(Schema19.Int),
  // A `scheduled`-policy station's connected-but-not-yet-admitted source —
  // distinct from both on air and off air with nobody connected. issue#34.
  held: Schema19.Boolean,
  heldSince: Schema19.NullishOr(Timestamp),
  // The `Listeners` DO's own count — sideband sockets plus open continuous
  // streams, the sessions the origin can actually see. issue#3.
  listeners: Schema19.NullOr(listenerSummarySchema)
});
var healthErrorSchema = Schema19.Struct({
  at: Timestamp,
  service: Schema19.Literals(StationWorkerRole),
  route: Schema19.String,
  status: Schema19.Int,
  tag: Schema19.String
});
var serviceHealthSchema = Schema19.Struct({
  // `null` is a service the probe has not answered for yet: not checked, which
  // is a different fact from checked and failing.
  ok: Schema19.NullOr(Schema19.Boolean),
  status: Schema19.NullishOr(Schema19.Int),
  latencyMs: Schema19.NullishOr(Schema19.Int),
  at: Timestamp,
  errors24h: Schema19.Int,
  lastErrors: Schema19.Array(healthErrorSchema)
});
var stationHealthSchema = Schema19.Struct({
  services: Schema19.Struct({
    reverb: serviceHealthSchema,
    impulse: serviceHealthSchema,
    console: serviceHealthSchema,
    gateway: serviceHealthSchema
  }),
  onAir: Schema19.Boolean,
  showId: nullish(Uuid()),
  lastSegmentAt: Schema19.NullishOr(Timestamp),
  storage: Schema19.Int
});
var consoleHealthEndpointSchema = Schema19.Struct({
  ok: Schema19.Boolean,
  schemaVersion: Schema19.NullOr(MigrationName)
});
var publicServiceStatusSchema = Schema19.Struct({
  ok: Schema19.Boolean,
  // Null before the platform's probe has answered once for this station —
  // freshly provisioned, or checked between deploys of this page and that
  // probe. Rendered as "not yet checked", never as an outage.
  at: Schema19.NullishOr(Timestamp)
});
var publicGuestSignInSchema = Schema19.Struct({
  enabled: Schema19.Boolean,
  turnstileSiteKey: Schema19.NullOr(ExternalId("turnstileSiteKey"))
});
var icecastAddressSchema = Schema19.Struct({
  host: Hostname,
  port: Schema19.Int
});
var stationWithAvailabilitySchema = Schema19.Struct({
  ...stationSchema.fields,
  guestSignInAvailable: Schema19.Boolean,
  icecast: Schema19.NullOr(icecastAddressSchema)
});
var stationStatusSchema = Schema19.Struct({
  station: Schema19.String,
  onAir: Schema19.Boolean,
  // The show currently on air, for a public reader to ask "which show is
  // on" — null off air, and null on air when nothing scheduled covers this
  // moment. issue#194.
  showId: nullish(Uuid()),
  guestSignIn: publicGuestSignInSchema,
  services: Schema19.Struct({
    reverb: publicServiceStatusSchema,
    impulse: publicServiceStatusSchema,
    console: publicServiceStatusSchema,
    gateway: publicServiceStatusSchema
  }),
  // One entry per day, oldest first, for the 30-day strip — issue#159. `null`
  // is a day the platform never rolled (a station younger than 30 days, or a
  // gap), rendered as unknown rather than as an outage that did not happen.
  days: Schema19.Array(
    Schema19.Struct({
      day: CalendarDate,
      ok: Schema19.NullishOr(Schema19.Boolean)
    })
  )
});
var accountReportSchema = Schema19.Struct({
  tracks: Schema19.Int,
  // Tracks registered but still waiting for their audio. Worth surfacing: a
  // rotation containing one plays silence at that position.
  tracksAwaitingAudio: Schema19.Int,
  playlists: Schema19.Int,
  tags: Schema19.Int,
  recordings: Schema19.Int,
  publishedRecordings: Schema19.Int,
  // Whether this station would go silent if its encoder dropped — no schedule at
  // all. The single most actionable fact on the page, and now a yes/no rather
  // than a count, because there is one station to answer for.
  hasFallback: Schema19.Boolean,
  storageBytes: Schema19.Int
});
var dashboardSchema = Schema19.Struct({
  station: stationSchema,
  air: airStatusSchema,
  nowPlaying: nowPlayingCardSchema,
  storage: storageUsageSchema
});
var describedPlaylistEntryPlaySchema = Schema19.Struct({
  ...playlistEntryPlaySchema.fields,
  title: nullish(Schema19.String)
});
var sourceKeyStatusSchema = Schema19.Struct({
  present: Schema19.Boolean,
  createdAt: nullish(Timestamp),
  updatedAt: nullish(Timestamp)
});
var sourceKeySecretSchema = Schema19.Struct({
  password: Secret("sourceKey")
});
var tapePreviewUrlSchema = Schema19.Struct({
  url: Url,
  expiresAt: Timestamp
});
var ImportStatus = ["pending", "running", "completed", "failed"];
var importEntityCountsSchema = Schema19.Struct({
  created: Schema19.Int,
  updated: Schema19.Int,
  skipped: Schema19.Int
});
var importCountsSchema = Schema19.Struct({
  tracks: importEntityCountsSchema,
  playlists: importEntityCountsSchema,
  shows: importEntityCountsSchema,
  schedule: importEntityCountsSchema
});
var importRunSchema = Schema19.Struct({
  id: Uuid(),
  adapter: Schema19.Literals(ImportAdapter),
  status: Schema19.Literals(ImportStatus),
  counts: nullish(importCountsSchema),
  log: Schema19.Array(Schema19.String),
  createdAt: Timestamp,
  updatedAt: Timestamp,
  completedAt: nullish(Timestamp)
});
var importRequestSchema = Schema19.Struct({
  adapter: Schema19.Literals(ImportAdapter),
  body: Schema19.String
});
var importProgressSchema = Schema19.Struct({
  importId: Uuid(),
  status: Schema19.Literals(ImportStatus),
  counts: importCountsSchema,
  currentEntity: nullish(Schema19.Literals(["tracks", "playlists", "shows", "schedule"])),
  message: nullish(Schema19.String)
});

// packages/console-api/src/list-resources.ts
var library = { library: ["view"] };
var tapes = { tape: ["view"] };
var shows = { show: ["view"] };
var playlists = { playlist: ["view"] };
var team = { team: ["view"] };
var schedule = { schedule: ["view"] };
var rolesResource = listResource({
  name: "Role",
  item: roleSchema,
  sortable: ["name"],
  relations: {}
});
var processingResource = listResource({
  name: "ProcessingTrack",
  item: taggedTrackSchema,
  sortable: ["title", "createdAt", "updatedAt"],
  relations: {}
});
var tracksResource = listResource({
  name: "Track",
  item: taggedTrackSchema,
  sortable: ["title", "createdAt", "updatedAt", "durationMs", "playCount"],
  relations: {
    uploader: relation({ by: "uploadedBy", schema: memberCardSchema, permission: team })
  }
});
var tagsResource = listResource({
  name: "Tag",
  item: tagSchema,
  sortable: ["name", "createdAt", "updatedAt"],
  relations: {}
});
var playlistsResource = listResource({
  name: "Playlist",
  item: playlistSummarySchema,
  sortable: ["name", "createdAt", "updatedAt"],
  relations: {
    show: relation({ by: "showId", schema: hostedShowSchema, permission: shows })
  }
});
var entriesResource = listResource({
  name: "PlaylistEntry",
  item: describedPlaylistEntrySchema,
  sortable: ["position", "createdAt"],
  relations: {
    track: relation({ by: "trackId", schema: taggedTrackSchema, permission: library }),
    tape: relation({ by: "tapeId", schema: taggedMaterializedTapeSchema, permission: tapes }),
    tag: relation({ by: "tagId", schema: tagSchema, permission: library })
  }
});
var historyResource = listResource({
  name: "PlaylistPlay",
  item: describedPlaylistEntryPlaySchema,
  sortable: ["playedAt", "resolvedDay", "createdAt"],
  relations: {
    track: relation({ by: "trackId", schema: taggedTrackSchema, permission: library }),
    tape: relation({ by: "tapeId", schema: taggedMaterializedTapeSchema, permission: tapes })
  }
});
var versionsResource = listResource({
  name: "PlaylistVersion",
  item: playlistVersionSchema,
  sortable: ["createdAt"],
  relations: {}
});
var showsResource = listResource({
  name: "Show",
  item: hostedShowSchema,
  sortable: ["name", "createdAt", "updatedAt"],
  relations: {
    host: relation({ by: "hostId", schema: memberCardSchema, permission: team }),
    backupPlaylist: relation({
      by: "backupPlaylistId",
      schema: playlistSummarySchema,
      permission: playlists
    })
  }
});
var airingsResource = listResource({
  name: "Airing",
  item: airingSchema,
  sortable: ["startedAt", "createdAt"],
  relations: {
    scheduleEntry: relation({
      by: "scheduleEntryId",
      schema: scheduleEntrySchema,
      permission: schedule
    })
  }
});
var scheduleResource = listResource({
  name: "ScheduleEntry",
  item: scheduleEntrySchema,
  sortable: ["priority", "startMinute", "createdAt", "updatedAt"],
  relations: {
    show: relation({ by: "showId", schema: hostedShowSchema, permission: shows }),
    tape: relation({ by: "tapeId", schema: taggedMaterializedTapeSchema, permission: tapes }),
    playlist: relation({ by: "playlistId", schema: playlistSummarySchema, permission: playlists })
  }
});
var scheduleFaultsResource = listResourceOf({
  name: "ScheduleFault",
  item: scheduleFaultItemSchema,
  sortable: [],
  relations: {},
  fields: scheduleFaultSelectable,
  full: scheduleFaultItemSchema,
  projected: scheduleFaultProjectionSchema
});
var tapeRelations = {
  show: relation({ by: "showId", schema: hostedShowSchema, permission: shows })
};
var tapeSortable = [
  "recordedAt",
  "title",
  "createdAt",
  "updatedAt",
  "durationMs",
  "playCount"
];
var recordingsResource = listResourceOf({
  name: "Tape",
  item: taggedMaterializedTapeSchema,
  sortable: tapeSortable,
  relations: tapeRelations,
  fields: selectableFields(taggedFileTapeSchema),
  full: Schema20.Union([
    expandedItem(taggedFileTapeSchema, tapeRelations),
    expandedItem(taggedManifestTapeSchema, tapeRelations)
  ]),
  projected: Schema20.Union([
    projectedItem(taggedFileTapeSchema, "id", tapeRelations),
    projectedItem(taggedManifestTapeSchema, "id", tapeRelations)
  ])
});
var playsResource = listResource({
  name: "Play",
  item: playSchema,
  sortable: ["startedAt", "createdAt", "updatedAt", "title", "listeners"],
  relations: {
    track: relation({ by: "trackId", schema: taggedTrackSchema, permission: library }),
    tape: relation({ by: "tapeId", schema: taggedMaterializedTapeSchema, permission: tapes }),
    show: relation({ by: "showId", schema: hostedShowSchema, permission: shows }),
    playlist: relation({ by: "playlistId", schema: playlistSummarySchema, permission: playlists })
  }
});
var auditResource = listResource({
  name: "AuditEvent",
  item: auditEventSchema,
  sortable: ["at", "kind"],
  relations: {}
});
var viewsResource = listResource({
  name: "SavedView",
  item: savedViewSchema,
  sortable: ["createdAt", "updatedAt", "name", "position"],
  relations: {}
});
var webhooksResource = listResource({
  name: "Webhook",
  item: webhookSchema,
  sortable: ["createdAt", "updatedAt", "url"],
  relations: {}
});
var deliveriesResource = listResource({
  name: "WebhookDelivery",
  item: webhookDeliverySchema,
  sortable: ["createdAt", "attempt"],
  relations: {}
});
var teamMembersResource = keyedListResource({
  name: "TeamMember",
  item: memberSchema,
  key: "id",
  sortable: ["name", "email", "role", "createdAt", "displayName", "lastSessionAt"],
  relations: {}
});
var teamInvitationsResource = keyedListResource({
  name: "TeamInvitation",
  item: invitationSchema,
  key: "id",
  sortable: ["email", "role", "status", "expiresAt"],
  relations: {}
});
var liveGrantsResource = keyedListResource({
  name: "LiveGrant",
  item: liveGrantSchema,
  key: "id",
  sortable: ["role", "capability", "granted"],
  relations: {}
});
var importRunsResource = keyedListResource({
  name: "ImportRun",
  item: importRunSchema,
  key: "id",
  sortable: ["createdAt", "updatedAt", "completedAt", "adapter", "status"],
  relations: {}
});

// packages/console-api/src/play-credits.ts
import { Schema as Schema21 } from "effect";
import isEmpty from "lodash/isEmpty.js";
var CreditText = Schema21.NonEmptyString.check(Schema21.isTrimmed());
var playCreditsSchema = Schema21.Struct({
  playId: Uuid(),
  title: Schema21.NonEmptyString,
  artist: Schema21.NullOr(Schema21.String),
  isrc: Schema21.NullOr(Isrc),
  composer: Schema21.NullOr(Schema21.String),
  // The library track that holds the play's ISRC and writer, so that correcting
  // them here corrects every play of it. Null when the play holds its own.
  trackId: Schema21.NullOr(Uuid()),
  // Which fields hold a correction on the play itself, the ones `null` clears.
  corrected: Schema21.Struct({
    artist: Schema21.Boolean,
    isrc: Schema21.Boolean,
    composer: Schema21.Boolean
  }),
  // How many other plays of this recording lack something this play was
  // corrected with, among those the caller may correct.
  others: Schema21.Int.check(Schema21.isGreaterThanOrEqualTo(0)),
  // Which fields the caller may correct.
  editable: Schema21.Struct({
    artist: Schema21.Boolean,
    isrc: Schema21.Boolean,
    composer: Schema21.Boolean
  })
});
var playCreditsInputSchema = Schema21.Struct({
  artist: Schema21.optionalKey(Schema21.NullOr(CreditText)),
  isrc: Schema21.optionalKey(Schema21.NullOr(Isrc)),
  composer: Schema21.optionalKey(Schema21.NullOr(CreditText))
}).check(Schema21.makeFilter((input) => !isEmpty(input) || "name a field to correct"));

// packages/console-api/src/apps.ts
import { Schema as Schema22 } from "effect";
import { HttpApiEndpoint, HttpApiGroup, HttpApiSchema as HttpApiSchema3 } from "effect/unstable/httpapi";

// packages/console-api/src/operation-copy.ts
import { OpenApi } from "effect/unstable/httpapi";

// packages/console-api/src/messages/en.json
var en_default = {
  "viewer.me": {
    summary: "Get current viewer",
    description: "Returns the member bound to the active token or session, their station role, and whether they hold platform staff access. Call this first to verify a credential."
  },
  "station.get": {
    summary: "Get station",
    description: "Returns the name, slug, time zone and public settings for this host's station."
  },
  "station.update": {
    summary: "Update station settings",
    description: "Updates station settings. Pass the ETag from a prior GET in If-Match to reject concurrent edits with 412 Precondition Failed."
  },
  "station.dashboard": {
    summary: "Get station dashboard",
    description: "Returns a live snapshot of on-air state, last received segment, connected listeners and storage usage. Treat this as a point-in-time snapshot rather than cacheable row data."
  },
  "team.members": {
    summary: "List members",
    description: "Returns all team members on the station and their assigned roles."
  },
  "team.invitations": {
    summary: "List pending invitations",
    description: "Returns invitations sent for this station that have not yet been accepted."
  },
  "team.updateMember": {
    summary: "Update member role",
    description: "Changes a team member's role or on-air display name, and returns the member. Rejects changes that would leave the station without an owner."
  },
  "team.getInvitation": {
    summary: "Get invitation",
    description: "Returns a pending invitation by ID so the acceptance flow can display the inviter and target role before sign-in."
  },
  "team.cancelInvitation": {
    summary: "Cancel invitation",
    description: "Withdraws a pending invitation and immediately invalidates its link."
  },
  "team.resendInvitation": {
    summary: "Resend invitation",
    description: "Resends an existing invitation email instead of creating a duplicate invitation."
  },
  "roles.list": {
    summary: "List roles",
    description: "Returns the station's built-in roles and custom roles along with their permission grants."
  },
  "roles.get": {
    summary: "Get role",
    description: "Returns a single role and the full set of resource:verb permissions it grants."
  },
  "roles.create": {
    summary: "Create custom role",
    description: "Creates a custom role with explicit permission grants. Built-in roles serve as read-only templates."
  },
  "roles.update": {
    summary: "Update custom role",
    description: "Updates a custom role's name or permissions. Rejects edits to built-in roles and duplicate role names."
  },
  "roles.remove": {
    summary: "Delete custom role",
    description: "Deletes a custom role. Rejects deletion while any team member still holds the role\u2014reassign those members first."
  },
  "liveGrants.list": {
    summary: "List live-broadcast grants",
    description: "Returns the per-role live-broadcast permission matrix governing which roles can go live over scheduled blocks or take another source off air."
  },
  "liveGrants.update": {
    summary: "Update live-broadcast grant",
    description: "Toggles a live-broadcast capability for a role. Requires owner access; you cannot modify the owner row because owners always hold all capabilities."
  },
  "sourceKey.status": {
    summary: "Get connection password status",
    description: "Returns whether the calling member has an encoder ingest password and when it last changed. Never returns the secret itself."
  },
  "sourceKey.mint": {
    summary: "Create connection password",
    description: "Generates a per-member encoder password for BUTT, LadioCast or Mixxx and returns it in plain text once. Store it immediately; no endpoint returns it again."
  },
  "sourceKey.mintBrowser": {
    summary: "Create browser broadcast key",
    description: "Generates a short-lived plain-text key for the console's in-browser broadcaster and returns it once. Replaces any prior browser key for the caller without affecting their encoder password."
  },
  "sourceKey.regenerate": {
    summary: "Rotate member connection password",
    description: "Issues a new encoder password for a member, invalidates the previous one, and returns the new secret once. Encoders using the old password lose access immediately."
  },
  "sourceKey.revoke": {
    summary: "Revoke member connection password",
    description: "Revokes a member's encoder password, blocking live ingest until they create a new one."
  },
  "library.tracks": {
    summary: "List tracks",
    description: "Returns tracks in the station's audio library with filtering, sorting and cursor pagination."
  },
  "library.get": {
    summary: "Get track",
    description: "Returns a single track with its metadata, tags and processing status."
  },
  "library.createTrack": {
    summary: "Create track",
    description: "Creates a track metadata record and returns its ID. Upload the audio bytes separately; until audio arrives, the track reports awaiting audio and will not play."
  },
  "library.updateTrack": {
    summary: "Update track metadata",
    description: "Updates listener-facing track metadata such as artist and title without modifying the audio."
  },
  "library.removeTrack": {
    summary: "Delete track",
    description: "Deletes a track and its audio. Playlist entries referencing this track stop resolving."
  },
  "library.resegment": {
    summary: "Re-segment track",
    description: "Re-segments a track's audio for HLS playback. Safe to call after replacing audio or when recovering from an incomplete segmenting job."
  },
  "library.rejectMatch": {
    summary: "Reject track match",
    description: "Marks the platform's automated recording match as incorrect, clearing auto-filled metadata (such as ISRC or label) while keeping user-entered values. Prevents re-matching until the title or artist changes. Requires tag permission or ownership of the uploaded track."
  },
  "library.setTags": {
    summary: "Replace track tags",
    description: "Replaces the track's full tag set with the supplied tags. Rule-based playlist slots match tracks using these tags."
  },
  "library.tags": {
    summary: "List library tags",
    description: "Returns all tags currently in use across the station's library."
  },
  "library.processing": {
    summary: "List processing tracks",
    description: "Returns uploaded tracks that have not yet finished audio segmenting."
  },
  "playlists.list": {
    summary: "List playlists",
    description: "Returns summary rows for all playlists on the station."
  },
  "playlists.get": {
    summary: "Get playlist",
    description: "Returns a playlist and its settings. Fetch track entries separately via the entries endpoint."
  },
  "playlists.create": {
    summary: "Create playlist",
    description: "Creates an empty playlist. Populate it using the playlist entries endpoint."
  },
  "playlists.entries": {
    summary: "List playlist entries",
    description: "Returns a playlist's ordered entries, including fixed tracks and dynamic tag-based rules."
  },
  "playlists.setEntries": {
    summary: "Replace playlist entries",
    description: "Replaces a playlist's entire ordered entry list in one write and saves a new version snapshot. Pass updatedAt in If-Match to fail with 412 on concurrent edits."
  },
  "playlists.versions": {
    summary: "List playlist versions",
    description: "Returns saved entry-list snapshots for a playlist, newest first."
  },
  "playlists.restoreVersion": {
    summary: "Restore playlist version",
    description: "Restores a playlist's entries to a previous snapshot and records the restore as a new version so you never lose history."
  },
  "playlists.history": {
    summary: "List playlist play history",
    description: "Returns airplay history originating from this playlist. Query the plays endpoint for the full station log."
  },
  "playlists.setTags": {
    summary: "Replace playlist tags",
    description: "Replaces the playlist's full tag set with the supplied tags."
  },
  "shows.list": {
    summary: "List shows",
    description: "Returns station shows and their hosts with filtering and cursor pagination."
  },
  "shows.get": {
    summary: "Get show",
    description: "Returns a single show with its host and settings."
  },
  "shows.create": {
    summary: "Create show",
    description: "Creates a show definition. Assign broadcast times separately using schedule entries."
  },
  "shows.update": {
    summary: "Update show",
    description: "Updates show metadata such as name, description and artwork. Pass the show's ETag (updatedAt) in If-Match to fail with 412 on concurrent edits."
  },
  "shows.remove": {
    summary: "Delete show",
    description: "Deletes a show. Any schedule entries pointing to it stop resolving."
  },
  "shows.airings": {
    summary: "List show airings",
    description: "Returns actual broadcast occurrences for this show, newest first (not future scheduled slots)."
  },
  "shows.setHost": {
    summary: "Set show host",
    description: "Assigns or clears a show's host. Requires show-edit permission."
  },
  "shows.setTags": {
    summary: "Replace show tags",
    description: "Replaces a show's full tag set. Show hosts can tag their own shows."
  },
  "views.list": {
    summary: "List saved views",
    description: "Returns shared station views and the caller's personal views across library, playlists, recordings and shows. Excludes other members' personal views."
  },
  "views.create": {
    summary: "Create saved view",
    description: "Saves a named filter over library, playlists, recordings or shows. Shared station views require view-sharing permission; personal views require only read permission on the target list."
  },
  "views.update": {
    summary: "Update saved view",
    description: "Renames, updates filters on, or reorders a saved view without changing its target list. Shared views require view-sharing permission; only the owner can edit a personal view."
  },
  "views.remove": {
    summary: "Delete saved view",
    description: "Deletes a saved view without modifying any underlying resources. Shared views require view-sharing permission; only the owner can delete a personal view."
  },
  "schedule.list": {
    summary: "List schedule entries",
    description: "Returns scheduled fallback and playlist blocks that play when nobody is broadcasting live."
  },
  "schedule.get": {
    summary: "Get schedule entry",
    description: "Returns a single schedule entry, its recurrence rule and its assigned source."
  },
  "schedule.occurrences": {
    summary: "List schedule occurrences",
    description: "Returns scheduled broadcast windows between from and to in the station's time zone, ordered by start time. Live broadcasts preempt scheduled windows. Defaults to now through seven days later, up to a 31-day span (longer or inverted ranges return 400). Includes windows that open before to even if they close after."
  },
  "schedule.faults": {
    summary: "List schedule faults",
    description: "Returns what the schedule would turn into silence or an unattributed show: a show with no host or backup, a rule that matches nothing, a playlist shorter than its window, a recording with no audio, an expired window, a repeating window with no start date and a relay with no address. Computed on each request."
  },
  "schedule.create": {
    summary: "Create schedule entry",
    description: "Adds an independent schedule policy without affecting existing schedule entries."
  },
  "schedule.update": {
    summary: "Update schedule entry",
    description: "Updates a schedule entry's time window, recurrence rule or assigned source."
  },
  "schedule.remove": {
    summary: "Delete schedule entry",
    description: "Deletes a single schedule entry without affecting other entries."
  },
  "recordings.list": {
    summary: "List recordings",
    description: "Returns archived broadcasts captured automatically during live shows."
  },
  "recordings.get": {
    summary: "Get recording",
    description: "Returns metadata for an archived broadcast addressed by slug."
  },
  "recordings.setPublished": {
    summary: "Set recording visibility",
    description: "Publishes a recording to the station's public archive and podcast feed, or unpublishes it to keep it private."
  },
  "recordings.previewUrl": {
    summary: "Create recording preview URL",
    description: "Generates a short-lived signed audio URL so hosts or editors can preview an unpublished recording."
  },
  "recordings.setTags": {
    summary: "Replace recording tags",
    description: "Replaces a recording's full tag set with the supplied tags."
  },
  "plays.list": {
    summary: "List airplay log",
    description: "Returns played tracks, timestamps and durations across the station with date filtering and cursor pagination."
  },
  "playExports.list": {
    summary: "List airplay log exports",
    description: "Returns the exports whose plays the caller may read. An export is removed 7 days after it was requested."
  },
  "playExports.create": {
    summary: "Export airplay log",
    description: "Starts writing a period of the airplay log to a zipped CSV and answers with the export at once. from and to are each a date, read as whole days in the station's timezone, or an ISO 8601 instant. A period is at most 400 days."
  },
  "playExports.get": {
    summary: "Get airplay log export",
    description: "Returns one export. When its status is ready, downloadPath is the address of the zip, read with the same credential."
  },
  "playExports.remove": {
    summary: "Delete airplay log export",
    description: "Removes an export and its file. One still being written is stopped."
  },
  "plays.rejectMatch": {
    summary: "Reject play match",
    description: "Clears an incorrect automated match on a live play while keeping the encoder's raw metadata and suppressing future lookups. Requires play-correction permission or host access to the play's show."
  },
  "plays.setKind": {
    summary: "Set play kind",
    description: "Classifies a play as a track, talk or station ID. Royalty reports include tracks only; marking a play as talk or station ID clears any match and suppresses re-matching. Requires play-correction permission or host access to the play's show."
  },
  "plays.credits": {
    summary: "Get play credits",
    description: "Returns one play's artist, ISRC and writer as royalty reports read them, and which of them the caller may correct."
  },
  "plays.setCredits": {
    summary: "Correct play credits",
    description: "Sets the artist, ISRC or writer of one play. For a play from a library track, the ISRC and writer are written to the track (every play of it gets them). Requires play-correction permission or host access to the play's show. Writing the track requires permission to edit it. A null removes the play's own correction."
  },
  "plays.applyCredits": {
    summary: "Apply play credits to the same recording",
    description: "Fills the blank artist, ISRC or writer of the other plays of this recording with this play's corrections. Plays from a library track are not changed. Covers the plays the caller may correct."
  },
  "audit.list": {
    summary: "List audit log",
    description: "Returns the station's append-only audit log of sign-ins, live sessions and write operations with filtering by actor, kind, subject or date range. Owner and manager only."
  },
  "reports.station": {
    summary: "Get station report",
    description: "Returns aggregated broadcast and listening metrics for a date range."
  },
  "reports.royalty": {
    summary: "Get royalty report",
    description: "Returns one row per distinct recording played in the period with title, artist, album, label, ISRC, play count and estimated listener-hours. Accepts inclusive station-local dates in `from` and `to` (defaults to the last complete calendar quarter). Listener-hours multiply each play's duration by the listener count at play start. Download licensing CSVs from `/api/royalty.csv`."
  },
  "reports.audience": {
    summary: "Get audience by show",
    description: "Returns shows, airings, play counts, peak and average listeners, and listener-hours for a period. Each play stays bound to the airing active when it started, even if the schedule changes later. Unscheduled plays report separately."
  },
  "reports.deliverySettings": {
    summary: "Get report delivery settings",
    description: "Returns quarterly royalty-report email settings, recipient list and export format. Requires report-download permission."
  },
  "reports.updateDeliverySettings": {
    summary: "Update report delivery settings",
    description: "Enables or disables automatic quarterly royalty-report emails and configures up to 10 recipients and the CSV format. The platform emails each completed calendar quarter's report seven days after quarter end in the station's time zone."
  },
  "reports.deliveries": {
    summary: "List report deliveries",
    description: "Returns past quarterly report email deliveries with recipients, timestamps and statuses. Failed deliveries retry automatically on the next scheduled run. Pass `since` to fetch rows updated after a timestamp."
  },
  "reports.preflight": {
    summary: "Check multi-PRO pre-flight readiness",
    description: "Runs format-specific validation for SoundExchange, BMI, ASCAP and SESAC over the selected date range (or each PRO's default completed period) without filing. Pass `target` to validate a single licensing body."
  },
  "reports.dataGaps": {
    summary: "List airplay log gaps",
    description: "Returns date ranges between `from` and `to` (in the station's time zone, up to today) that lack reporting data. `missing: plays` marks stretches with no logged plays; `missing: audience` marks stretches where plays lack listener counts."
  },
  "history.list": {
    summary: "List play history imports",
    description: "Returns the station's play history imports and their current status (review, applied, undone). Pass `since` to fetch rows updated after a timestamp."
  },
  "history.upload": {
    summary: "Upload play history",
    description: "Accepts a delimited text or JSON play-history export and returns a dry-run review with inferred column mappings plus counts of open questions, merged duplicate rows, unreadable rows, gaps and plays skipped because the station already logged that time. Does not modify the airplay log."
  },
  "history.review": {
    summary: "Get play history import review",
    description: "Returns the current review state for an import using its column mapping and kept-line overrides. Detailed row lists are served by the `removals`, `refused`, `unreadable`, `open` and `gaps` sub-endpoints."
  },
  "history.removals": {
    summary: "List merged rows for a play history import",
    description: "Lists duplicate or revised rows logged seconds apart for the same play. Each merged play keeps the earlier start time and prefers rows with an ISRC, then richer metadata for matching titles, or the duration-matching / later row when titles differ. Mark a line as kept to import it as a separate play."
  },
  "history.refused": {
    summary: "List skipped overlapping plays",
    description: "Lists imported rows that overlap plays the station already logged natively, alongside the overlapping station play window. These rows are not imported."
  },
  "history.unreadable": {
    summary: "List unreadable rows for a play history import",
    description: "Lists rows that failed parsing, along with the error reason and raw value."
  },
  "history.open": {
    summary: "List open plays in a play history import",
    description: "Lists imported plays missing an end time. These rows are excluded from import."
  },
  "history.gaps": {
    summary: "List gaps in a play history import",
    description: "Lists intervals longer than 10 minutes with no logged plays in the uploaded file."
  },
  "history.update": {
    summary: "Update play history review settings",
    description: "Updates column mappings, the day or month order of slashed dates (`dateOrder`), the fallback time zone for offset-less timestamps and kept-line overrides, then returns the refreshed review. Only imports in `review` status can be modified."
  },
  "history.apply": {
    summary: "Apply play history import",
    description: "Starts applying a reviewed import asynchronously and returns immediately with status `applying`. Plays are written to the airplay log in the background (`playsWritten` increments to `playsPlanned` before status becomes `applied`), skipping times already logged natively. Imported plays have no audience count until covered by a listener import, which blocks royalty filing. Open review questions or repeated job failures roll back written plays and return the import to `review` with a `failure` reason."
  },
  "history.undo": {
    summary: "Undo play history import",
    description: "Starts reverting an applied import asynchronously and returns immediately with status `undoing`. Written plays are removed in the background before status becomes `undone`."
  },
  "reports.enrich": {
    summary: "Re-enrich missing royalty metadata",
    description: "Re-queues plays in the selected period missing an ISRC, writer/composer or ISWC for catalogue and MusicBrainz lookup."
  },
  "reports.targets": {
    summary: "List PRO filing targets",
    description: "Returns automated royalty filing configuration for SoundExchange, BMI, ASCAP and SESAC. Credentials are encrypted at rest and never returned."
  },
  "reports.updateTarget": {
    summary: "Configure PRO filing target",
    description: "Updates the filing channel (official email, SFTP or browser portal automation), account metadata, approval gate and optional encrypted credentials for one licensing body."
  },
  "reports.clearTargetCredentials": {
    summary: "Clear stored PRO credentials",
    description: "Deletes all encrypted credentials and cached browser session state for one licensing body."
  },
  "reports.removeTargetCredential": {
    summary: "Remove a stored PRO credential",
    description: "Deletes one stored credential field (username, password, authenticator seed or SFTP private key) for a licensing body while keeping the rest. Removing a private key also deletes its public key, and removing a sign-in field clears the cached browser session. No-ops if the field is not stored."
  },
  "reports.readTargetHostKey": {
    summary: "Fetch SFTP server host key",
    description: "Connects to the given host and port without sending credentials and returns the SSH host key's SHA-256 fingerprint. The host must belong to an official licensing body domain. Save the fingerprint on the target to pin it."
  },
  "reports.generateTargetKey": {
    summary: "Generate SFTP SSH keypair",
    description: "Generates an Ed25519 keypair, stores the private key in the encrypted vault and returns the target with the public key ready to send to the licensing body."
  },
  "reports.testTarget": {
    summary: "Test PRO target sign-in",
    description: "Verifies stored credentials against the configured SFTP server or portal without uploading or filing anything. Returns the failing step on error."
  },
  "reports.submissions": {
    summary: "List royalty submissions",
    description: "Returns the filing ledger of automated royalty submissions, pre-flight issues, Live View MFA links and confirmation references."
  },
  "reports.filingPreview": {
    summary: "Preview royalty filing",
    description: "Returns a summary of the prepared filing artifact \u2014 filename, totals, row count, columns, missing-field counts and target email headers when filing by email. Does not transmit anything."
  },
  "reports.filingCheck": {
    summary: "Check royalty filing freshness",
    description: "Regenerates the period report and diffs it against the prepared file. When `stale` is true, the airplay log or filing settings changed since preparation and the filing must be regenerated before approval."
  },
  "reports.filingRows": {
    summary: "List royalty filing rows",
    description: "Returns rows from a submission's prepared file with `cells` ordered to match the preview's `columns`. Supports full-text search via `q` and missing-field filtering via `missing`."
  },
  "reports.submitPeriod": {
    summary: "Submit royalty report period",
    description: "Runs pre-flight checks and prepares the report artifact. Portal filings always pause for human approval; email and SFTP filings pause when approval is enabled on the target. Nothing is transmitted until approved."
  },
  "reports.actSubmission": {
    summary: "Approve, decline, or resume a submission",
    description: "Sends a human-approval decision or MFA completion event to a paused royalty submission workflow."
  },
  "reports.issues": {
    summary: "List royalty rejections and follow-ups",
    description: "Returns classified Tier 1\u20134 rejection notices and follow-ups ingested from portal validation or inbound PRO emails."
  },
  "reports.actIssue": {
    summary: "Remediate, resolve, or escalate a royalty issue",
    description: "Triggers Tier 2 automated metadata re-correlation and resubmission, marks an issue resolved, or escalates it for manual handling."
  },
  "import.preview": {
    summary: "Preview import",
    description: "Parses an import file without writing data and returns planned creations, matches against existing records, and row-level validation issues. Returns 200 even when individual rows fail validation."
  },
  "import.apply": {
    summary: "Apply import",
    description: "Starts an asynchronous import run and returns the pending run record. Poll the import run endpoint for progress. Rejects unparseable files and rejects concurrent imports on the same station."
  },
  "import.runs": {
    summary: "List import runs",
    description: "Returns past import runs, newest first, with outcome summaries."
  },
  "import.run": {
    summary: "Get import run",
    description: "Returns row-by-row results for a single import run."
  },
  "tokens.list": {
    summary: "List API tokens",
    description: "Returns your account tokens plus all station app tokens if you hold token-management permission. Never returns token secrets."
  },
  "tokens.mint": {
    summary: "Create API token",
    description: "Creates an account or scoped app token and returns its secret in plain text once. App tokens cannot exceed the creator's own permissions."
  },
  "tokens.rotate": {
    summary: "Rotate API token secret",
    description: "Issues a new secret for an existing token, invalidates the old secret, and returns the new value once without altering the token's ID or scopes."
  },
  "tokens.revoke": {
    summary: "Revoke API token",
    description: "Immediately revokes a token so subsequent requests using it fail with 401."
  },
  "bugReports.create": {
    summary: "Submit bug report",
    description: "Submits a bug report to platform staff including reporter identity, station, current page and console version. Available to any team member."
  },
  "billing.portal": {
    summary: "Create billing portal session",
    description: "Creates a Stripe customer-portal session for the station's subscription and returns its URL. Owner only."
  },
  "webhooks.list": {
    summary: "List webhooks",
    description: "Returns all registered webhooks for the station without signing secrets."
  },
  "webhooks.get": {
    summary: "Get webhook",
    description: "Returns a webhook's URL, subscribed event names, enabled state and consecutive failure count without its signing secret."
  },
  "webhooks.create": {
    summary: "Create webhook",
    description: "Registers a webhook URL for a set of event names and returns its signing secret in plain text once. Store it immediately; only rotate-secret returns a new secret later."
  },
  "webhooks.update": {
    summary: "Update webhook",
    description: "Updates a webhook's URL, subscribed events, enabled flag or description without modifying its signing secret."
  },
  "webhooks.remove": {
    summary: "Delete webhook",
    description: "Deletes a webhook subscription along with its delivery history and stops further deliveries immediately."
  },
  "webhooks.test": {
    summary: "Send test webhook delivery",
    description: "Sends a synthetic signed event through the standard delivery and retry pipeline to verify your receiver."
  },
  "webhooks.rotateSecret": {
    summary: "Rotate webhook signing secret",
    description: "Issues a new signing secret and returns it once. The previous secret remains valid for one hour to allow zero-downtime secret rotation."
  },
  "webhooks.deliveries": {
    summary: "List webhook deliveries",
    description: "Returns delivery attempts for a webhook, newest first, including status, attempt count, HTTP status and errors."
  },
  "webhooks.replayDelivery": {
    summary: "Replay webhook delivery",
    description: "Enqueues a new delivery attempt for the same event while preserving the original delivery record."
  },
  "apps.list": {
    summary: "List OAuth apps",
    description: "Returns OAuth 2.1 applications registered on this station and their approval states."
  },
  "apps.get": {
    summary: "Get OAuth app",
    description: "Returns an OAuth app's metadata, redirect URIs and requested scopes."
  },
  "apps.register": {
    summary: "Register OAuth app",
    description: "Registers a new OAuth 2.1 app and returns its client secret in plain text once. A station admin must approve the app before members can authorize it."
  },
  "apps.approve": {
    summary: "Approve OAuth app",
    description: "Approves a registered OAuth app so station members can grant it access."
  },
  "apps.suspend": {
    summary: "Suspend OAuth app",
    description: "Blocks new authorizations and revokes active tokens for an OAuth app while keeping its registration record."
  },
  "apps.delete": {
    summary: "Delete OAuth app",
    description: "Deletes an OAuth app registration and revokes all member grants."
  },
  "apps.installed": {
    summary: "List authorized apps",
    description: "Returns OAuth apps the calling member has personally authorized."
  },
  "apps.revoke": {
    summary: "Revoke app authorization",
    description: "Revokes the calling member's grant for an OAuth app and invalidates its tokens for that member without affecting other members."
  },
  "apps.consentClient": {
    summary: "Get app consent details",
    description: "Returns the app name, registration type and redirect hosts displayed on the OAuth consent screen. Readable by any station member."
  },
  "retention.listRules": {
    summary: "List retention rules",
    description: "Returns the station's ordered retention rules (first match wins), excluding the plan tier's implicit default fallback rule."
  },
  "retention.createRule": {
    summary: "Create retention rule",
    description: "Creates a retention rule at the specified priority. Scheduled items and items in active rotations stay protected from deletion regardless of matching rules."
  },
  "retention.updateRule": {
    summary: "Update retention rule",
    description: "Updates a retention rule's name, priority, matcher, action or enabled flag."
  },
  "retention.removeRule": {
    summary: "Delete retention rule",
    description: "Deletes a retention rule without reverting items it already trashed."
  },
  "retention.dryRun": {
    summary: "Preview retention rules",
    description: "Evaluates retention rules against the station's current library and recordings without making changes, returning the matched rule, planned action or skip reason per item."
  },
  "retention.listRuns": {
    summary: "List retention runs",
    description: "Returns daily retention run logs, newest first, with counts of trashed and skipped items."
  },
  "retention.trash": {
    summary: "List trashed items",
    description: "Returns soft-deleted tracks and recordings along with their scheduled permanent purge timestamps."
  },
  "retention.restore": {
    summary: "Restore trashed item",
    description: "Restores a soft-deleted track or recording within its grace window. Fails once the daily purge deletes the underlying audio objects."
  },
  "reports.surveyTarget": {
    summary: "Survey licensing body portal",
    description: "Starts a read-only browser agent using stored credentials to read the account, active licences, reporting periods with statuses, balances and notices from the licensing body's portal. Each finding includes the source page excerpt. Does not file or modify anything. Rejected while another survey for the same body is in progress."
  },
  "reports.surveys": {
    summary: "List portal surveys",
    description: "Returns the station's portal surveys with status (`running`, `complete` with findings, or `failed` with error details). Pass `since` to fetch rows updated after a timestamp."
  },
  "audience.list": {
    summary: "List audience imports",
    description: "Returns the station's listener-count imports and their status (review, applied, undone). Pass `since` to fetch rows updated after a timestamp."
  },
  "audience.upload": {
    summary: "Upload listener figures",
    description: "Accepts a delimited text or JSON listener export and returns a dry-run review covering date span, listener-hours, persistent connections and open questions. Does not modify any plays."
  },
  "audience.review": {
    summary: "Get audience import review",
    description: "Returns the current review state for a listener import using its platform, column mapping and question answers."
  },
  "audience.update": {
    summary: "Update audience import review",
    description: "Updates the platform name, column mapping, time zone and decisions on whether persistent connections count as listeners. Only imports in `review` status can be modified."
  },
  "audience.apply": {
    summary: "Apply audience import",
    description: "Applies listener counts to imported plays in the background, summing concurrent listeners at each play's start across all applied platforms (`countedAt` populates on completion). Rejected if review questions remain open or if an applied import for the same platform overlaps the date range."
  },
  "audience.undo": {
    summary: "Undo audience import",
    description: "Removes an applied import's listener counts from imported plays, recomputes remaining applied platforms and returns the import to `review` with saved answers intact."
  },
  "audience.discard": {
    summary: "Delete audience import",
    description: "Deletes an audience import in `review` status. Applied imports must be undone first."
  }
};

// packages/console-api/src/operation-scopes.ts
var none = { kind: "none" };
var viewer = { kind: "viewer" };
var member = { kind: "member" };
var scope = (permission) => ({ kind: "permission", permission });
var anyOf2 = (...permissions) => ({
  kind: "anyOf",
  permissions
});
var playlistEditOrOwn = anyOf2({ playlist: ["edit"] }, { playlist: ["edit-own"] });
var showEditOrOwn = anyOf2({ show: ["edit"] }, { show: ["edit-own"] });
var trackOrOwn = (verb) => anyOf2({ library: [verb] }, { library: ["manage-own"] });
var tapeRead = anyOf2({ tape: ["view"] }, { tape: ["view-own"] });
var playsRead = anyOf2({ plays: ["view"] }, { plays: ["view-own"] });
var auditRead = anyOf2({ audit: ["view"] }, { audit: ["view-own"] });
var viewWrite = anyOf2(
  { views: ["share"] },
  { library: ["view"] },
  { tape: ["view"] },
  { playlist: ["view"] },
  { show: ["view"] }
);
var tokenMintOwnOrManage = anyOf2({ token: ["mint-own"] }, { token: ["manage"] });
var importScope = scope(IMPORT_PERMISSION);
var operationScopes = {
  "viewer.me": viewer,
  "station.get": scope({ station: ["view"] }),
  "station.update": scope({ station: ["edit"] }),
  "station.dashboard": scope({ station: ["view"] }),
  "team.members": scope({ team: ["view"] }),
  "team.invitations": scope({ team: ["view"] }),
  "team.updateMember": scope({ team: ["edit"] }),
  "team.cancelInvitation": scope({ team: ["invite"] }),
  "team.resendInvitation": scope({ team: ["invite"] }),
  "team.getInvitation": none,
  "roles.list": scope({ roles: ["view"] }),
  "roles.get": scope({ roles: ["view"] }),
  "roles.create": scope({ roles: ["edit"] }),
  "roles.update": scope({ roles: ["edit"] }),
  "roles.remove": scope({ roles: ["edit"] }),
  // issue#126 — reading the grid is a `roles` read; changing it is
  // `air:grant`, the right to edit the crate's `live_grants` table.
  "liveGrants.list": scope({ roles: ["view"] }),
  "liveGrants.update": scope({ air: ["grant"] }),
  "sourceKey.status": member,
  "sourceKey.mint": scope({ "source-key": ["mint-own"] }),
  "sourceKey.mintBrowser": scope({ "source-key": ["mint-own"] }),
  "sourceKey.regenerate": anyOf2({ "source-key": ["mint-own"] }, { "source-key": ["reset"] }),
  "sourceKey.revoke": anyOf2({ air: ["go-live"] }, { "source-key": ["revoke"] }),
  "library.tracks": scope({ library: ["view"] }),
  "library.get": scope({ library: ["view"] }),
  "library.createTrack": scope({ library: ["upload"] }),
  "library.updateTrack": trackOrOwn("upload"),
  "library.setTags": trackOrOwn("tag"),
  "library.removeTrack": trackOrOwn("delete"),
  "library.resegment": trackOrOwn("upload"),
  "library.rejectMatch": trackOrOwn("tag"),
  "library.tags": scope({ library: ["view"] }),
  "library.processing": scope({ library: ["view"] }),
  "playlists.list": scope({ playlist: ["view"] }),
  "playlists.get": scope({ playlist: ["view"] }),
  "playlists.create": scope({ playlist: ["create"] }),
  "playlists.entries": scope({ playlist: ["view"] }),
  "playlists.setEntries": playlistEditOrOwn,
  "playlists.versions": scope({ playlist: ["view"] }),
  "playlists.restoreVersion": playlistEditOrOwn,
  "playlists.history": scope({ playlist: ["view"] }),
  "playlists.setTags": playlistEditOrOwn,
  "shows.list": scope({ show: ["view"] }),
  "shows.get": scope({ show: ["view"] }),
  // `show:create`, plus `show:edit` when the payload names a field that needs
  // it (`recording`/`intro`/`overrunMs`, `FIELD_RULES.show`). The catalogue
  // states the create verb every caller needs; the conditional second check
  // is narrower than what is stated here, not wider.
  "shows.create": scope({ show: ["create"] }),
  "shows.update": showEditOrOwn,
  "shows.remove": scope({ show: ["delete"] }),
  "shows.airings": scope({ show: ["view"] }),
  "shows.setHost": scope({ show: ["edit"] }),
  "shows.setTags": showEditOrOwn,
  "views.list": member,
  // `STATION_VIEW_PERMISSION` or `PERSONAL_VIEW_PERMISSION` in `views.ts`,
  // chosen by the view's visibility and kind.
  "views.create": viewWrite,
  "views.update": viewWrite,
  "views.remove": viewWrite,
  "schedule.list": scope({ schedule: ["view"] }),
  "schedule.get": scope({ schedule: ["view"] }),
  "schedule.occurrences": scope({ schedule: ["view"] }),
  "schedule.faults": scope({ schedule: ["view"] }),
  "schedule.create": scope({ schedule: ["edit"] }),
  "schedule.update": scope({ schedule: ["edit"] }),
  "schedule.remove": scope({ schedule: ["edit"] }),
  "recordings.list": tapeRead,
  "recordings.get": tapeRead,
  // Or `tape:publish-own` on a recording of a show the member hosts
  // (`OWNER_SCOPE.tape`). The catalogue states the station-wide verb, not the
  // hosting.
  "recordings.setPublished": scope({ tape: ["publish"] }),
  "recordings.previewUrl": scope({ tape: ["publish"] }),
  // Tagging a recording of your own show is the same `tape:publish-own`.
  "recordings.setTags": scope({ library: ["tag"] }),
  "reports.station": scope({ reports: ["view"] }),
  // Both reports are the airplay log read back, so they ask for the airplay
  // log's own broad verb as well: a member who may only see plays from shows
  // they host must not read every show's audience through a report.
  "reports.royalty": scope({ reports: ["view"], plays: ["view"] }),
  "reports.audience": scope({ reports: ["view"], plays: ["view"] }),
  // Who receives the mail is the station's to decide with the right to
  // download the reports, and the same right reads the setting and the log.
  "reports.deliverySettings": scope({ reports: ["export"] }),
  "reports.updateDeliverySettings": scope({ reports: ["export"] }),
  "reports.deliveries": scope({ reports: ["export"] }),
  "reports.preflight": anyOf2(
    { reports: ["export"], plays: ["view"] },
    { reports: ["file"], plays: ["view"] }
  ),
  "reports.dataGaps": anyOf2(
    { reports: ["export"], plays: ["view"] },
    { reports: ["file"], plays: ["view"] }
  ),
  "reports.enrich": scope({ reports: ["file"], plays: ["view"] }),
  "reports.targets": anyOf2({ reports: ["export"] }, { reports: ["file"] }),
  "reports.updateTarget": scope({ reports: ["file"] }),
  "reports.clearTargetCredentials": scope({ reports: ["file"] }),
  "reports.removeTargetCredential": scope({ reports: ["file"] }),
  "reports.readTargetHostKey": scope({ reports: ["file"] }),
  "reports.generateTargetKey": scope({ reports: ["file"] }),
  "reports.testTarget": scope({ reports: ["file"] }),
  "reports.surveyTarget": scope({ reports: ["file"] }),
  "reports.surveys": scope({ reports: ["file"] }),
  "reports.submissions": anyOf2({ reports: ["export"] }, { reports: ["file"] }),
  "reports.filingPreview": anyOf2({ reports: ["export"] }, { reports: ["file"] }),
  "reports.filingCheck": anyOf2({ reports: ["export"] }, { reports: ["file"] }),
  "reports.filingRows": anyOf2({ reports: ["export"] }, { reports: ["file"] }),
  "reports.submitPeriod": scope({ reports: ["file"], plays: ["view"] }),
  "reports.actSubmission": scope({ reports: ["file"] }),
  "reports.issues": anyOf2({ reports: ["export"] }, { reports: ["file"] }),
  "reports.actIssue": scope({ reports: ["file"] }),
  // A play history changes what a filing reports, so it is held to the
  // permission filing needs, not to the library import's verbs.
  "history.list": scope({ reports: ["file"] }),
  "history.upload": scope({ reports: ["file"], plays: ["view"] }),
  "history.review": scope({ reports: ["file"], plays: ["view"] }),
  "history.removals": scope({ reports: ["file"], plays: ["view"] }),
  "history.refused": scope({ reports: ["file"], plays: ["view"] }),
  "history.unreadable": scope({ reports: ["file"], plays: ["view"] }),
  "history.open": scope({ reports: ["file"], plays: ["view"] }),
  "history.gaps": scope({ reports: ["file"], plays: ["view"] }),
  "history.update": scope({ reports: ["file"], plays: ["view"] }),
  "history.apply": scope({ reports: ["file"], plays: ["view"] }),
  "history.undo": scope({ reports: ["file"] }),
  "audience.list": scope({ reports: ["file"] }),
  "audience.upload": scope({ reports: ["file"], plays: ["view"] }),
  "audience.review": scope({ reports: ["file"], plays: ["view"] }),
  "audience.update": scope({ reports: ["file"], plays: ["view"] }),
  "audience.apply": scope({ reports: ["file"], plays: ["view"] }),
  "audience.undo": scope({ reports: ["file"] }),
  "audience.discard": scope({ reports: ["file"] }),
  "plays.list": playsRead,
  "playExports.list": playsRead,
  "playExports.create": playsRead,
  "playExports.get": playsRead,
  "playExports.remove": playsRead,
  // `plays:correct`, or `plays:correct-own` over a play from a show the member
  // hosts (`OWNER_SCOPE.play`): the claim names the two verbs, not the hosting.
  "plays.rejectMatch": anyOf2({ plays: ["correct"] }, { plays: ["correct-own"] }),
  "plays.setKind": anyOf2({ plays: ["correct"] }, { plays: ["correct-own"] }),
  "plays.credits": scope({ plays: ["view"] }),
  // The verb for wherever each field is held: the play's, or its library
  // track's.
  "plays.applyCredits": anyOf2({ plays: ["correct"] }, { plays: ["correct-own"] }),
  "plays.setCredits": anyOf2(
    { plays: ["correct"] },
    { plays: ["correct-own"] },
    { library: ["upload"] },
    { library: ["manage-own"] }
  ),
  "audit.list": auditRead,
  "import.preview": importScope,
  "import.apply": importScope,
  "import.runs": importScope,
  "import.run": importScope,
  // Every member sees their own account tokens; an app token is added in for
  // `token:view` or `token:manage` — `tokens-handlers.ts`'s `list`. Neither
  // verb gates the read itself, only which rows come back, so the catalogue
  // states the membership floor rather than a verb nothing actually checks.
  "tokens.list": member,
  "tokens.mint": tokenMintOwnOrManage,
  "tokens.rotate": tokenMintOwnOrManage,
  "tokens.revoke": tokenMintOwnOrManage,
  "apps.list": scope({ app: ["manage"] }),
  "apps.get": scope({ app: ["manage"] }),
  "apps.register": scope({ app: ["manage"] }),
  "apps.approve": scope({ app: ["manage"] }),
  "apps.suspend": scope({ app: ["manage"] }),
  "apps.delete": scope({ app: ["manage"] }),
  // A member's own installs and their own consent, gated by ownership rather
  // than a permission verb — `apps-handlers.ts`'s `installed`/`revoke`.
  "apps.installed": member,
  "apps.revoke": member,
  "apps.consentClient": member,
  // The public API's webhooks (issue#141). `view` reads the subscription
  // list and its delivery log; every write — including `test` and
  // `rotateSecret`, neither of which is a station-facing "view" — takes
  // `manage`, the same as `tokens.mint`/`.rotate`/`.revoke` collapse onto one
  // verb rather than a per-action one.
  "webhooks.list": scope({ webhook: ["view"] }),
  "webhooks.get": scope({ webhook: ["view"] }),
  "webhooks.create": scope({ webhook: ["manage"] }),
  "webhooks.update": scope({ webhook: ["manage"] }),
  "webhooks.remove": scope({ webhook: ["manage"] }),
  "webhooks.test": scope({ webhook: ["manage"] }),
  "webhooks.rotateSecret": scope({ webhook: ["manage"] }),
  "webhooks.deliveries": scope({ webhook: ["view"] }),
  "webhooks.replayDelivery": scope({ webhook: ["manage"] }),
  // Settling the station's own bill (issue#274) — owner-only.
  "billing.portal": scope({ billing: ["manage"] }),
  // Any team member may report a bug.
  "bugReports.create": member,
  // Retention rules and the trash they feed (issue#278). `view` reads the
  // rule list, a dry run, the run history and the trash; every write —
  // including restoring a trashed item — takes `manage`, the same
  // view/manage split `webhook` already draws.
  "retention.listRules": scope({ retention: ["view"] }),
  "retention.createRule": scope({ retention: ["manage"] }),
  "retention.updateRule": scope({ retention: ["manage"] }),
  "retention.removeRule": scope({ retention: ["manage"] }),
  "retention.dryRun": scope({ retention: ["view"] }),
  "retention.listRuns": scope({ retention: ["view"] }),
  "retention.trash": scope({ retention: ["view"] }),
  "retention.restore": scope({ retention: ["manage"] })
};
var permissionScopes = (permission) => strongEntries(permission).flatMap(
  ([resource, verbs]) => (verbs ?? []).map((verb) => `${resource}:${verb}`)
);
var scopeSets = (value) => {
  switch (value.kind) {
    case "none":
      return [];
    case "viewer":
      return [["viewer"]];
    case "member":
      return [["member"]];
    case "permission":
      return [permissionScopes(value.permission)];
    case "anyOf":
      return value.permissions.map(permissionScopes);
  }
};

// packages/console-api/src/operation-copy.ts
var operationCopy = en_default;
var withExtensions = (key, extras) => (spec) => {
  const scopes = scopeSets(operationScopes[key]);
  return {
    ...spec,
    "x-scopes": scopes,
    ...extras?.filterable === void 0 ? {} : { "x-filterable": extras.filterable },
    ...extras?.sortable === void 0 ? {} : { "x-sortable": extras.sortable },
    ...extras?.expandable === void 0 ? {} : { "x-expandable": extras.expandable },
    ...extras?.selectable === void 0 ? {} : { "x-fields": extras.selectable }
  };
};
var documented = (endpoint, key, extras) => endpoint.annotateMerge(
  OpenApi.annotations({
    ...operationCopy[key],
    transform: withExtensions(key, extras)
  })
);

// packages/console-api/src/apps.ts
var OAuthAppStatus = ["pending", "approved", "suspended"];
var OAuthRegistrantKind = ["member", "staff", "platform", "dynamic"];
var oauthRegistrantSchema = Schema22.Union([
  Schema22.Struct({ kind: Schema22.Literal("member"), id: ExternalId("authUser") }),
  Schema22.Struct({ kind: Schema22.Literal("staff"), id: ExternalId("staff") }),
  Schema22.Struct({ kind: Schema22.Literal("platform") }),
  Schema22.Struct({ kind: Schema22.Literal("dynamic") })
]);
var scopesSchema = Schema22.Record(Schema22.String, Schema22.Array(Schema22.String));
var oauthAppSchema = Schema22.Struct({
  id: ExternalId("oauthClient"),
  name: Schema22.String,
  redirectUris: Schema22.Array(Url),
  scopes: scopesSchema,
  status: Schema22.Literals(OAuthAppStatus),
  registeredBy: oauthRegistrantSchema,
  createdAt: Timestamp
}).annotate({ identifier: "OAuthApp" });
var oauthAppSecretSchema = Schema22.Struct({
  app: oauthAppSchema,
  clientSecret: Secret("oauthClientSecret")
});
var oauthAppRegisterInputSchema = Schema22.Struct({
  name: Schema22.NonEmptyString,
  redirectUris: Schema22.NonEmptyArray(Schema22.String),
  scopes: scopesSchema
});
var installedAppSchema = Schema22.Struct({
  consentId: ExternalId("oauthConsent"),
  clientId: ExternalId("oauthClient"),
  name: Schema22.String,
  scopes: scopesSchema,
  createdAt: Timestamp
});
var appsResource = keyedListResource({
  name: "OAuthApp",
  item: oauthAppSchema,
  key: "id",
  sortable: ["name", "status", "createdAt"],
  relations: {}
});
var installedAppsResource = keyedListResource({
  name: "InstalledApp",
  item: installedAppSchema,
  key: "consentId",
  sortable: ["name", "createdAt"],
  relations: {
    app: relation({ by: "clientId", schema: oauthAppSchema, permission: { app: ["manage"] } })
  }
});
var consentClientSchema = Schema22.Struct({
  id: ExternalId("oauthClient"),
  name: Schema22.String,
  registeredByKind: Schema22.Literals(OAuthRegistrantKind),
  redirectHosts: Schema22.Array(Schema22.String)
});
var appParams = { appId: ExternalId("oauthClient") };
var consentClientParams = { clientId: ExternalId("oauthClient") };
var installedParams = { consentId: ExternalId("oauthConsent") };
var appsGroup = HttpApiGroup.make("apps").add(
  documented(
    HttpApiEndpoint.get("list", "/apps", {
      query: appsResource.query,
      success: appsResource.success,
      error: [UnauthorizedSchema, NotFoundSchema, ForbiddenSchema, BadRequestSchema]
    }),
    "apps.list",
    appsResource.extras
  )
).add(
  documented(
    HttpApiEndpoint.post("register", "/apps", {
      payload: oauthAppRegisterInputSchema,
      success: oauthAppSecretSchema.pipe(HttpApiSchema3.status(201)),
      error: [
        UnauthorizedSchema,
        NotFoundSchema,
        ForbiddenSchema,
        ConflictSchema,
        // The Developer API wall, or the station past due — issue#151.
        PlanLimitReachedSchema,
        StationReadOnlySchema
      ]
    }),
    "apps.register"
  )
).add(
  documented(
    HttpApiEndpoint.get("get", "/apps/:appId", {
      params: appParams,
      success: oauthAppSchema,
      error: [UnauthorizedSchema, NotFoundSchema, ForbiddenSchema]
    }),
    "apps.get"
  )
).add(
  documented(
    HttpApiEndpoint.post("approve", "/apps/:appId/approve", {
      params: appParams,
      success: oauthAppSchema,
      error: [
        UnauthorizedSchema,
        NotFoundSchema,
        ForbiddenSchema,
        // The Developer API wall, or the station past due — issue#151.
        PlanLimitReachedSchema,
        StationReadOnlySchema
      ]
    }),
    "apps.approve"
  )
).add(
  documented(
    HttpApiEndpoint.post("suspend", "/apps/:appId/suspend", {
      params: appParams,
      success: oauthAppSchema,
      error: [UnauthorizedSchema, NotFoundSchema, ForbiddenSchema, StationReadOnlySchema]
    }),
    "apps.suspend"
  )
).add(
  documented(
    HttpApiEndpoint.make("DELETE")("delete", "/apps/:appId", {
      params: appParams,
      success: HttpApiSchema3.NoContent,
      error: [UnauthorizedSchema, NotFoundSchema, ForbiddenSchema, StationReadOnlySchema]
    }),
    "apps.delete"
  )
).add(
  documented(
    HttpApiEndpoint.get("installed", "/apps/installed", {
      query: installedAppsResource.query,
      success: installedAppsResource.success,
      error: [UnauthorizedSchema, NotFoundSchema, ForbiddenSchema, BadRequestSchema]
    }),
    "apps.installed",
    installedAppsResource.extras
  )
).add(
  documented(
    HttpApiEndpoint.make("DELETE")("revoke", "/apps/installed/:consentId", {
      params: installedParams,
      success: HttpApiSchema3.NoContent,
      error: [UnauthorizedSchema, NotFoundSchema, ForbiddenSchema, StationReadOnlySchema]
    }),
    "apps.revoke"
  )
).add(
  documented(
    HttpApiEndpoint.get("consentClient", "/apps/clients/:clientId", {
      params: consentClientParams,
      success: consentClientSchema,
      error: [UnauthorizedSchema, NotFoundSchema]
    }),
    "apps.consentClient"
  )
);

// packages/console-api/src/billing.ts
import { Schema as Schema23 } from "effect";
import { HttpApiEndpoint as HttpApiEndpoint2, HttpApiGroup as HttpApiGroup2 } from "effect/unstable/httpapi";
var billingPortalSessionSchema = Schema23.Struct({ url: Schema23.NonEmptyString });
var billingGroup = HttpApiGroup2.make("billing").add(
  documented(
    HttpApiEndpoint2.post("portal", "/billing/portal", {
      success: billingPortalSessionSchema,
      error: [UnauthorizedSchema, ForbiddenSchema, NotFoundSchema, PlatformUnreachableSchema]
    }),
    "billing.portal"
  )
);

// packages/patchbay/src/bug-report.ts
import { Schema as Schema24 } from "effect";
var BUG_REPORT_BODY_MAX = 1e4;
var isBugReportBody = (value) => value.trim().length > 0 && value.length <= BUG_REPORT_BODY_MAX;
var BugReportBody = Schema24.String.pipe(Schema24.refine(isBugReportBody));
var BUG_REPORT_BOUNDS = {
  pagePath: 2e3,
  consoleVersion: 64,
  reporterName: 200,
  userAgent: 1e3
};
var shownText = (max) => Schema24.String.pipe(Schema24.refine((value) => value.length <= max));
var BugReportImageType = ["image/png", "image/jpeg", "image/webp"];
var BUG_REPORT_SCREENSHOT_MAX_BYTES = 4 * 1024 * 1024;
var SCREENSHOT_MAX_CHARS = Math.ceil(BUG_REPORT_SCREENSHOT_MAX_BYTES / 3) * 4;
var isBase64Image = (value) => value.length > 0 && value.length <= SCREENSHOT_MAX_CHARS && /^[A-Za-z0-9+/]+={0,2}$/.test(value);
var Base64Image = Schema24.String.pipe(Schema24.refine(isBase64Image));
var bugReportScreenshotSchema = Schema24.Struct({
  contentType: Schema24.Literals(BugReportImageType),
  data: Base64Image
});
var bugReportBrowserFields = {
  body: BugReportBody,
  // The console route the reporter was on, path and query.
  pagePath: shownText(BUG_REPORT_BOUNDS.pagePath),
  // The console app's own package version.
  consoleVersion: shownText(BUG_REPORT_BOUNDS.consoleVersion),
  screenshot: Schema24.NullOr(bugReportScreenshotSchema)
};
var stationBugReportSchema = Schema24.Struct({
  ...bugReportBrowserFields,
  // The reporter, read from the console's session.
  reporterEmail: Email,
  reporterName: shownText(BUG_REPORT_BOUNDS.reporterName),
  // Null for platform staff acting in a station's console, who hold no row in
  // its `member` table.
  reporterMemberId: Schema24.NullOr(MemberId),
  userAgent: shownText(BUG_REPORT_BOUNDS.userAgent)
});
var decodeStationBugReport = Schema24.decodeUnknownResult(stationBugReportSchema);
var encodeStationBugReport = Schema24.encodeSync(stationBugReportSchema);

// packages/console-api/src/bug-reports.ts
import { Schema as Schema25 } from "effect";
import { HttpApiEndpoint as HttpApiEndpoint3, HttpApiGroup as HttpApiGroup3, HttpApiSchema as HttpApiSchema4 } from "effect/unstable/httpapi";
var bugReportRequestSchema = Schema25.Struct(bugReportBrowserFields);
var bugReportsGroup = HttpApiGroup3.make("bugReports").add(
  documented(
    HttpApiEndpoint3.post("create", "/bug-reports", {
      payload: bugReportRequestSchema,
      success: HttpApiSchema4.NoContent,
      error: [UnauthorizedSchema, NotFoundSchema, TooManyRequestsSchema, PlatformUnreachableSchema]
    }),
    "bugReports.create"
  )
);

// packages/console-api/src/schedule-occurrences.ts
import { Schema as Schema26 } from "effect";
var scheduleOccurrencesQuery = {
  from: Schema26.optional(Timestamp),
  to: Schema26.optional(Timestamp)
};
var scheduleOccurrencesSuccess = Schema26.Array(scheduleOccurrenceSchema);

// packages/console-api/src/audience-imports.ts
import { Schema as Schema28 } from "effect";
import { HttpApiEndpoint as HttpApiEndpoint5, HttpApiGroup as HttpApiGroup5, HttpApiSchema as HttpApiSchema6 } from "effect/unstable/httpapi";

// packages/console-api/src/history-imports.ts
import { Schema as Schema27 } from "effect";
import { HttpApiEndpoint as HttpApiEndpoint4, HttpApiGroup as HttpApiGroup4, HttpApiSchema as HttpApiSchema5 } from "effect/unstable/httpapi";

// packages/console-api/src/history-import/vocabulary.ts
var REQUIRED_HISTORY_ROLES = [
  "startedAt",
  "title"
];
var RowProblem = ["noStart", "unreadableStart", "noTitle", "needsTimeZone"];
var RemovalKind = ["repeat", "revised"];

// packages/console-api/src/history-imports.ts
var HISTORY_IMPORT_MAX_BYTES = 20 * 1024 * 1024;
var historyImportUploadSchema = Schema27.Struct({
  filename: Schema27.NonEmptyString,
  body: Schema27.String.check(Schema27.isMaxLength(HISTORY_IMPORT_MAX_BYTES))
});
var historyImportUpdateSchema = Schema27.Struct({
  mapping: historyMappingSchema,
  keepLines: Schema27.Array(Schema27.Int.check(Schema27.isGreaterThanOrEqualTo(2)))
});
var Line = Schema27.Int.check(Schema27.isGreaterThanOrEqualTo(2));
var Count = Schema27.Int.check(Schema27.isGreaterThanOrEqualTo(0));
var columnEvidenceSchema = Schema27.Struct({
  column: Schema27.Int,
  header: Schema27.String,
  headerScore: Schema27.Number,
  shapeShare: Schema27.Number,
  score: Schema27.Number
});
var historyQuestionSchema = Schema27.Union([
  Schema27.Struct({
    kind: Schema27.Literal("column"),
    role: Schema27.Literals(REQUIRED_HISTORY_ROLES)
  }),
  Schema27.Struct({
    kind: Schema27.Literal("dateOrder"),
    column: Schema27.Int,
    sample: Schema27.String,
    suggested: Schema27.Literals(DateOrder)
  }),
  Schema27.Struct({
    kind: Schema27.Literal("timeZone"),
    column: Schema27.Int,
    sample: Schema27.String
  })
]);
var spanSchema = Schema27.Struct({ from: Timestamp, to: Timestamp });
var historyRemovalsResource = keyedListResource({
  name: "HistoryRemoval",
  item: Schema27.Struct({
    kind: Schema27.Literals(RemovalKind),
    // The row that is not imported.
    line: Line,
    title: Schema27.String,
    artist: nullish(Schema27.String),
    startedAt: Timestamp,
    secondsBeforeNext: Schema27.Int,
    // The row imported in its place.
    keptLine: Line,
    keptTitle: Schema27.String,
    keptArtist: nullish(Schema27.String)
  }),
  key: "line",
  sortable: ["line", "startedAt"],
  relations: {}
});
var historyRefusedResource = keyedListResource({
  name: "HistoryRefusedPlay",
  item: Schema27.Struct({
    line: Line,
    title: Schema27.String,
    startedAt: Timestamp,
    blockedBy: spanSchema
  }),
  key: "line",
  sortable: ["line", "startedAt"],
  relations: {}
});
var historyUnreadableResource = keyedListResource({
  name: "HistoryUnreadableRow",
  item: Schema27.Struct({ line: Line, problem: Schema27.Literals(RowProblem), value: Schema27.String }),
  key: "line",
  sortable: ["line"],
  relations: {}
});
var historyOpenResource = keyedListResource({
  name: "HistoryOpenPlay",
  item: Schema27.Struct({ line: Line, title: Schema27.String, startedAt: Timestamp }),
  key: "line",
  sortable: ["line", "startedAt"],
  relations: {}
});
var historyGapsResource = keyedListResource({
  name: "HistoryGap",
  item: spanSchema,
  key: "from",
  sortable: ["from"],
  relations: {}
});
var historyReviewSummarySchema = Schema27.Struct({
  header: Schema27.Array(Schema27.String),
  rows: Schema27.Int,
  proposals: Schema27.Array(
    Schema27.Struct({
      role: Schema27.Literals(HistoryRole),
      column: Schema27.NullOr(Schema27.Int),
      chosen: Schema27.NullOr(columnEvidenceSchema),
      alternatives: Schema27.Array(columnEvidenceSchema)
    })
  ),
  questions: Schema27.Array(historyQuestionSchema),
  ready: Schema27.Boolean,
  unreadable: Count,
  removals: Count,
  open: Count,
  gaps: Count,
  coverage: Schema27.NullOr(spanSchema),
  refused: Count,
  plays: Schema27.Int,
  playsWithoutIsrc: Schema27.Int
});
var historyReviewSchema = Schema27.Struct({
  historyImport: historyImportSchema,
  ...historyReviewSummarySchema.fields
});
var params = { historyImportId: Uuid() };
var historyImportsResource = listResource({
  name: "HistoryImport",
  item: historyImportSchema,
  sortable: ["createdAt", "updatedAt"],
  relations: {}
});
var listErrors = [UnauthorizedSchema, NotFoundSchema, ForbiddenSchema, BadRequestSchema];
var historyGroup = HttpApiGroup4.make("history").add(
  documented(
    HttpApiEndpoint4.get("list", "/history-imports", {
      query: { since: Schema27.optionalKey(sinceMark), ...historyImportsResource.query },
      success: historyImportsResource.success,
      error: listErrors
    }),
    "history.list",
    historyImportsResource.extras
  )
).add(
  documented(
    HttpApiEndpoint4.post("upload", "/history-imports", {
      payload: historyImportUploadSchema,
      success: historyReviewSchema.pipe(HttpApiSchema5.status(201)),
      error: [
        UnauthorizedSchema,
        NotFoundSchema,
        ForbiddenSchema,
        BadRequestSchema,
        StationReadOnlySchema
      ]
    }),
    "history.upload"
  )
).add(
  documented(
    HttpApiEndpoint4.get("review", "/history-imports/:historyImportId", {
      params,
      success: historyReviewSchema,
      error: [UnauthorizedSchema, NotFoundSchema, ForbiddenSchema]
    }),
    "history.review"
  )
).add(
  documented(
    HttpApiEndpoint4.get("removals", "/history-imports/:historyImportId/removals", {
      params,
      query: historyRemovalsResource.query,
      success: historyRemovalsResource.success,
      error: listErrors
    }),
    "history.removals",
    historyRemovalsResource.extras
  )
).add(
  documented(
    HttpApiEndpoint4.get("refused", "/history-imports/:historyImportId/refused", {
      params,
      query: historyRefusedResource.query,
      success: historyRefusedResource.success,
      error: listErrors
    }),
    "history.refused",
    historyRefusedResource.extras
  )
).add(
  documented(
    HttpApiEndpoint4.get("unreadable", "/history-imports/:historyImportId/unreadable", {
      params,
      query: historyUnreadableResource.query,
      success: historyUnreadableResource.success,
      error: listErrors
    }),
    "history.unreadable",
    historyUnreadableResource.extras
  )
).add(
  documented(
    HttpApiEndpoint4.get("open", "/history-imports/:historyImportId/open", {
      params,
      query: historyOpenResource.query,
      success: historyOpenResource.success,
      error: listErrors
    }),
    "history.open",
    historyOpenResource.extras
  )
).add(
  documented(
    HttpApiEndpoint4.get("gaps", "/history-imports/:historyImportId/gaps", {
      params,
      query: historyGapsResource.query,
      success: historyGapsResource.success,
      error: listErrors
    }),
    "history.gaps",
    historyGapsResource.extras
  )
).add(
  documented(
    HttpApiEndpoint4.put("update", "/history-imports/:historyImportId", {
      params,
      payload: historyImportUpdateSchema,
      success: historyReviewSchema,
      error: [
        UnauthorizedSchema,
        NotFoundSchema,
        ForbiddenSchema,
        ConflictSchema,
        StationReadOnlySchema
      ]
    }),
    "history.update"
  )
).add(
  documented(
    HttpApiEndpoint4.post("apply", "/history-imports/:historyImportId/apply", {
      params,
      success: historyImportSchema.pipe(HttpApiSchema5.status(202)),
      error: [
        UnauthorizedSchema,
        NotFoundSchema,
        ForbiddenSchema,
        ConflictSchema,
        StationReadOnlySchema
      ]
    }),
    "history.apply"
  )
).add(
  documented(
    HttpApiEndpoint4.post("undo", "/history-imports/:historyImportId/undo", {
      params,
      success: historyImportSchema.pipe(HttpApiSchema5.status(202)),
      error: [
        UnauthorizedSchema,
        NotFoundSchema,
        ForbiddenSchema,
        ConflictSchema,
        StationReadOnlySchema
      ]
    }),
    "history.undo"
  )
);

// packages/console-api/src/audience-imports.ts
var audienceQuestionSchema = Schema28.Union([
  Schema28.Struct({
    kind: Schema28.Literal("column"),
    role: Schema28.Literals(["at", "listeners"])
  }),
  Schema28.Struct({
    kind: Schema28.Literal("dateOrder"),
    sample: Schema28.String,
    suggested: Schema28.Literals(DateOrder)
  }),
  Schema28.Struct({ kind: Schema28.Literal("timeZone"), sample: Schema28.String }),
  Schema28.Struct({ kind: Schema28.Literal("platform") }),
  Schema28.Struct({ kind: Schema28.Literal("alwaysOn"), group: Schema28.NullOr(Schema28.String) }),
  Schema28.Struct({ kind: Schema28.Literal("missingRows") })
]);
var audienceReviewSchema = Schema28.Struct({
  audienceImport: audienceImportSchema,
  header: Schema28.Array(Schema28.String),
  questions: Schema28.Array(audienceQuestionSchema),
  ready: Schema28.Boolean,
  from: nullish(Timestamp),
  to: nullish(Timestamp),
  bucketSeconds: Schema28.Number,
  buckets: Schema28.Int,
  // Stretches inside the span with no row. A play that starts in one keeps an
  // unknown audience, unless `missingMeans` says nobody was listening.
  missingBuckets: Schema28.Int,
  unreadable: Schema28.Int,
  // Rows that repeat another exactly, counted once.
  repeated: Schema28.Int,
  // Connections present nearly all the time, and whether a member counts them.
  alwaysOn: Schema28.Array(
    Schema28.Struct({
      group: Schema28.NullOr(Schema28.String),
      connections: Schema28.Int,
      present: Schema28.Int,
      buckets: Schema28.Int,
      listenerHours: Schema28.Number,
      include: Schema28.NullOr(Schema28.Boolean)
    })
  ),
  listenerHours: Schema28.Number,
  countedListenerHours: Schema28.Number,
  // Applied platforms whose span overlaps this one: their listeners are added.
  addsTo: Schema28.Array(Schema28.String),
  // Imported plays that start inside the span.
  plays: Schema28.Int
});
var params2 = { audienceImportId: Uuid() };
var audienceImportsResource = listResource({
  name: "AudienceImport",
  item: audienceImportSchema,
  sortable: ["createdAt", "updatedAt"],
  relations: {}
});
var writeErrors = [
  UnauthorizedSchema,
  NotFoundSchema,
  ForbiddenSchema,
  ConflictSchema,
  StationReadOnlySchema
];
var audienceGroup = HttpApiGroup5.make("audience").add(
  documented(
    HttpApiEndpoint5.get("list", "/audience-imports", {
      query: { since: Schema28.optionalKey(sinceMark), ...audienceImportsResource.query },
      success: audienceImportsResource.success,
      error: [UnauthorizedSchema, NotFoundSchema, ForbiddenSchema, BadRequestSchema]
    }),
    "audience.list",
    audienceImportsResource.extras
  )
).add(
  documented(
    HttpApiEndpoint5.post("upload", "/audience-imports", {
      payload: historyImportUploadSchema,
      success: audienceReviewSchema.pipe(HttpApiSchema6.status(201)),
      error: [
        UnauthorizedSchema,
        NotFoundSchema,
        ForbiddenSchema,
        BadRequestSchema,
        StationReadOnlySchema
      ]
    }),
    "audience.upload"
  )
).add(
  documented(
    HttpApiEndpoint5.get("review", "/audience-imports/:audienceImportId", {
      params: params2,
      success: audienceReviewSchema,
      error: [UnauthorizedSchema, NotFoundSchema, ForbiddenSchema]
    }),
    "audience.review"
  )
).add(
  documented(
    HttpApiEndpoint5.put("update", "/audience-imports/:audienceImportId", {
      params: params2,
      payload: Schema28.Struct({
        platform: Schema28.String.check(Schema28.isMaxLength(80)),
        mapping: audienceMappingSchema,
        decisions: Schema28.Array(alwaysOnDecisionSchema),
        missingMeans: Schema28.NullOr(Schema28.Literals(MissingMeans))
      }),
      success: audienceReviewSchema,
      error: writeErrors
    }),
    "audience.update"
  )
).add(
  documented(
    HttpApiEndpoint5.post("apply", "/audience-imports/:audienceImportId/apply", {
      params: params2,
      success: audienceImportSchema,
      error: writeErrors
    }),
    "audience.apply"
  )
).add(
  documented(
    HttpApiEndpoint5.post("undo", "/audience-imports/:audienceImportId/undo", {
      params: params2,
      success: audienceImportSchema,
      error: writeErrors
    }),
    "audience.undo"
  )
).add(
  documented(
    HttpApiEndpoint5.delete("discard", "/audience-imports/:audienceImportId", {
      params: params2,
      success: audienceImportSchema,
      error: writeErrors
    }),
    "audience.discard"
  )
);

// packages/console-api/src/play-exports.ts
import { Schema as Schema29 } from "effect";
import { HttpApiEndpoint as HttpApiEndpoint6, HttpApiGroup as HttpApiGroup6, HttpApiSchema as HttpApiSchema7 } from "effect/unstable/httpapi";
var playExportRequestSchema = Schema29.Struct({
  from: Schema29.optional(Schema29.String),
  to: Schema29.optional(Schema29.String)
});
var playExportsResource = listResource({
  name: "PlayExport",
  item: playExportSchema,
  sortable: ["createdAt", "updatedAt"],
  relations: {}
});
var params3 = { exportId: Uuid() };
var playExportsGroup = HttpApiGroup6.make("playExports").add(
  documented(
    HttpApiEndpoint6.get("list", "/plays/exports", {
      query: playExportsResource.query,
      success: playExportsResource.success,
      error: [UnauthorizedSchema, NotFoundSchema, ForbiddenSchema, BadRequestSchema]
    }),
    "playExports.list",
    playExportsResource.extras
  )
).add(
  documented(
    HttpApiEndpoint6.post("create", "/plays/exports", {
      payload: playExportRequestSchema,
      success: playExportSchema.pipe(HttpApiSchema7.status(201)),
      error: [UnauthorizedSchema, NotFoundSchema, ForbiddenSchema, BadRequestSchema]
    }),
    "playExports.create"
  )
).add(
  documented(
    HttpApiEndpoint6.get("get", "/plays/exports/:exportId", {
      params: params3,
      success: playExportSchema,
      error: [UnauthorizedSchema, NotFoundSchema, ForbiddenSchema]
    }),
    "playExports.get"
  )
).add(
  documented(
    HttpApiEndpoint6.delete("remove", "/plays/exports/:exportId", {
      params: params3,
      success: HttpApiSchema7.NoContent,
      error: [UnauthorizedSchema, NotFoundSchema, ForbiddenSchema]
    }),
    "playExports.remove"
  )
);

// packages/console-api/src/retention.ts
import { Schema as Schema30 } from "effect";
import { HttpApiEndpoint as HttpApiEndpoint7, HttpApiGroup as HttpApiGroup7, HttpApiSchema as HttpApiSchema8 } from "effect/unstable/httpapi";
var ruleParams = { ruleId: Uuid() };
var sinceQuery = { since: Schema30.optionalKey(sinceMark) };
var retentionRulesResource = keyedListResource({
  name: "RetentionRule",
  item: retentionRuleSchema,
  key: "id",
  sortable: ["priority", "name", "enabled", "createdAt", "updatedAt"],
  relations: {}
});
var [noCursorRun, trackCursorRun, recordingCursorRun] = retentionRunSchema.members;
var retentionRunsResource = listResourceOf({
  name: "RetentionRun",
  item: retentionRunSchema,
  key: "id",
  sortable: ["startedAt", "completedAt", "status", "createdAt"],
  relations: {},
  fields: selectableFields(noCursorRun),
  full: Schema30.Union([
    expandedItem(noCursorRun, {}),
    expandedItem(trackCursorRun, {}),
    expandedItem(recordingCursorRun, {})
  ]),
  projected: Schema30.Union([
    projectedItem(noCursorRun, "id", {}),
    projectedItem(trackCursorRun, "id", {}),
    projectedItem(recordingCursorRun, "id", {})
  ])
});
var [trackTrashItem, recordingTrashItem] = retentionTrashItemSchema.members;
var retentionTrashResource = listResourceOf({
  name: "RetentionTrashItem",
  item: retentionTrashItemSchema,
  key: "id",
  sortable: ["kind", "title", "bytes", "deletedAt", "purgeAt"],
  relations: {},
  fields: selectableFields(trackTrashItem),
  full: Schema30.Union([expandedItem(trackTrashItem, {}), expandedItem(recordingTrashItem, {})]),
  projected: Schema30.Union([
    projectedItem(trackTrashItem, "id", {}),
    projectedItem(recordingTrashItem, "id", {})
  ])
});
var retentionDryRunInputSchema = Schema30.Struct({
  rules: Schema30.Array(
    Schema30.Struct({ ...retentionRuleCreateInputSchema.fields, id: Uuid() })
  )
});
var retentionDryRunResultSchema = Schema30.Struct({
  decisions: Schema30.Array(retentionDecisionSchema)
});
var retentionGroup = HttpApiGroup7.make("retention").add(
  documented(
    HttpApiEndpoint7.get("listRules", "/retention/rules", {
      query: { ...sinceQuery, ...retentionRulesResource.query },
      success: retentionRulesResource.success,
      error: [UnauthorizedSchema, NotFoundSchema, ForbiddenSchema, BadRequestSchema]
    }),
    "retention.listRules",
    retentionRulesResource.extras
  )
).add(
  documented(
    HttpApiEndpoint7.post("createRule", "/retention/rules", {
      payload: retentionRuleCreateInputSchema,
      success: retentionRuleSchema.pipe(HttpApiSchema8.status(201)),
      error: [
        UnauthorizedSchema,
        NotFoundSchema,
        ForbiddenSchema,
        BadRequestSchema,
        StationReadOnlySchema
      ]
    }),
    "retention.createRule"
  )
).add(
  documented(
    HttpApiEndpoint7.patch("updateRule", "/retention/rules/:ruleId", {
      params: ruleParams,
      payload: retentionRuleUpdateInputSchema,
      success: retentionRuleSchema,
      error: [
        UnauthorizedSchema,
        NotFoundSchema,
        ForbiddenSchema,
        ConflictSchema,
        BadRequestSchema,
        StationReadOnlySchema
      ]
    }),
    "retention.updateRule"
  )
).add(
  documented(
    HttpApiEndpoint7.make("DELETE")("removeRule", "/retention/rules/:ruleId", {
      params: ruleParams,
      success: HttpApiSchema8.NoContent,
      error: [UnauthorizedSchema, NotFoundSchema, ForbiddenSchema, StationReadOnlySchema]
    }),
    "retention.removeRule"
  )
).add(
  documented(
    HttpApiEndpoint7.post("dryRun", "/retention/dry-run", {
      payload: retentionDryRunInputSchema,
      success: retentionDryRunResultSchema,
      error: [
        UnauthorizedSchema,
        NotFoundSchema,
        ForbiddenSchema,
        BadRequestSchema,
        StationReadOnlySchema
      ]
    }),
    "retention.dryRun"
  )
).add(
  documented(
    HttpApiEndpoint7.get("listRuns", "/retention/runs", {
      query: retentionRunsResource.query,
      success: retentionRunsResource.success,
      error: [UnauthorizedSchema, NotFoundSchema, ForbiddenSchema, BadRequestSchema]
    }),
    "retention.listRuns",
    retentionRunsResource.extras
  )
).add(
  documented(
    HttpApiEndpoint7.get("trash", "/retention/trash", {
      query: retentionTrashResource.query,
      success: retentionTrashResource.success,
      error: [UnauthorizedSchema, NotFoundSchema, ForbiddenSchema, BadRequestSchema]
    }),
    "retention.trash",
    retentionTrashResource.extras
  )
).add(
  documented(
    HttpApiEndpoint7.post("restore", "/retention/trash/:kind/:itemId/restore", {
      // `itemId` is a track's or a tape's, decided by `kind`. One struct and
      // not a union of two: the OpenAPI generator declares no path parameters
      // for a union.
      params: Schema30.Struct({
        kind: Schema30.Literals(["track", "recording"]),
        itemId: Uuid()
      }),
      success: HttpApiSchema8.NoContent,
      error: [
        UnauthorizedSchema,
        NotFoundSchema,
        ForbiddenSchema,
        ConflictSchema,
        StationReadOnlySchema
      ]
    }),
    "retention.restore"
  )
);

// packages/console-api/src/tokens.ts
import { Schema as Schema31 } from "effect";
import { HttpApiEndpoint as HttpApiEndpoint8, HttpApiGroup as HttpApiGroup8, HttpApiSchema as HttpApiSchema9 } from "effect/unstable/httpapi";
var TokenKind = ["account", "app"];
var TokenExpiryDays = [30, 90, 365];
var tokenExpiryDaysSchema = Schema31.NullOr(Schema31.Literals(TokenExpiryDays));
var scopesSchema2 = Schema31.Record(Schema31.String, Schema31.Array(Schema31.String));
var tokenSchema = Schema31.Struct({
  // The plugin's own `apikey.id` — the same id `rotatedFrom`/`rotatedTo`
  // in `packages/auth/src/api-keys.ts` carry.
  id: ExternalId("authApiKey"),
  name: Schema31.String,
  kind: Schema31.Literals(TokenKind),
  // `null` for an account token, which carries none of its own; an app
  // token's own grant otherwise, always present even when empty.
  scopes: Schema31.NullOr(scopesSchema2),
  publishable: Schema31.Boolean,
  expiresAt: nullish(Timestamp),
  lastUsedAt: nullish(Timestamp),
  createdBy: ExternalId("authUser"),
  createdAt: Timestamp
});
var tokensResource = keyedListResource({
  name: "Token",
  item: tokenSchema,
  key: "id",
  sortable: ["name", "kind", "createdAt", "expiresAt", "lastUsedAt"],
  relations: {}
});
var TOKEN_NAME_MAX_LENGTH = 32;
var tokenMintInputSchema = Schema31.Struct({
  kind: Schema31.Literals(TokenKind),
  name: Schema31.NonEmptyString.check(Schema31.isMaxLength(TOKEN_NAME_MAX_LENGTH)),
  scopes: Schema31.optionalKey(scopesSchema2),
  publishable: Schema31.optionalKey(Schema31.Boolean),
  expiresInDays: tokenExpiryDaysSchema
});
var tokenSecretSchema = Schema31.Struct({
  token: tokenSchema,
  plaintext: ApiToken
});
var tokenParams = { tokenId: ExternalId("authApiKey") };
var tokensGroup = HttpApiGroup8.make("tokens").add(
  documented(
    HttpApiEndpoint8.get("list", "/tokens", {
      query: tokensResource.query,
      success: tokensResource.success,
      error: [UnauthorizedSchema, NotFoundSchema, ForbiddenSchema, BadRequestSchema]
    }),
    "tokens.list",
    tokensResource.extras
  )
).add(
  documented(
    HttpApiEndpoint8.post("mint", "/tokens", {
      payload: tokenMintInputSchema,
      success: tokenSecretSchema.pipe(HttpApiSchema9.status(201)),
      error: [
        UnauthorizedSchema,
        NotFoundSchema,
        ForbiddenSchema,
        ConflictSchema,
        // A non-read-scoped app token past the Developer API wall, or the
        // station past due — issue#151.
        PlanLimitReachedSchema,
        StationReadOnlySchema
      ]
    }),
    "tokens.mint"
  )
).add(
  documented(
    HttpApiEndpoint8.post("rotate", "/tokens/:tokenId/rotate", {
      params: tokenParams,
      success: tokenSecretSchema.pipe(HttpApiSchema9.status(201)),
      error: [
        UnauthorizedSchema,
        NotFoundSchema,
        ForbiddenSchema,
        // The token is already past its expiry.
        ConflictSchema,
        StationReadOnlySchema
      ]
    }),
    "tokens.rotate"
  )
).add(
  documented(
    HttpApiEndpoint8.make("DELETE")("revoke", "/tokens/:tokenId", {
      params: tokenParams,
      success: HttpApiSchema9.NoContent,
      error: [UnauthorizedSchema, NotFoundSchema, ForbiddenSchema, StationReadOnlySchema]
    }),
    "tokens.revoke"
  )
);

// packages/console-api/src/webhooks.ts
import { Schema as Schema32 } from "effect";
import { HttpApiEndpoint as HttpApiEndpoint9, HttpApiGroup as HttpApiGroup9, HttpApiSchema as HttpApiSchema10 } from "effect/unstable/httpapi";

// packages/console-api/src/events.ts
var EventName = ConsoleEventName;
var EventsCloseCode = {
  unauthorized: 4401,
  forbidden: 4403
};

// packages/console-api/src/webhooks.ts
var isPublicHostName = (hostname) => {
  const host = hostname.toLowerCase();
  if (host === "localhost" || host.startsWith("[") || /^[\d.]+$/.test(host)) {
    return false;
  }
  return host.includes(".") && !host.endsWith(".local");
};
var webhookUrlSchema = Url.check(
  Schema32.makeFilter((value) => {
    const parsed = (() => {
      try {
        return new URL(value);
      } catch {
        return null;
      }
    })();
    if (parsed === null) {
      return "must be a valid URL";
    }
    if (parsed.protocol !== "https:") {
      return "must be an https:// URL";
    }
    if (!isPublicHostName(parsed.hostname)) {
      return "must name a public host, not an address or a local name";
    }
    return void 0;
  })
);
var eventNamesSchema = Schema32.Array(Schema32.Literals(EventName));
var webhookSecretSchema = Schema32.Struct({
  webhook: webhookSchema,
  secret: Secret("webhookSecret")
});
var webhookCreateInputSchema = Schema32.Struct({
  url: webhookUrlSchema,
  events: eventNamesSchema,
  enabled: Schema32.optionalKey(Schema32.Boolean),
  description: Schema32.optionalKey(Schema32.NullOr(Schema32.String))
});
var webhookUpdateInputSchema = Schema32.Struct({
  url: Schema32.optionalKey(webhookUrlSchema),
  events: Schema32.optionalKey(eventNamesSchema),
  enabled: Schema32.optionalKey(Schema32.Boolean),
  description: Schema32.optionalKey(Schema32.NullOr(Schema32.String))
});
var webhookParams = { webhookId: Uuid() };
var deliveryParams = { webhookId: Uuid(), deliveryId: Uuid() };
var webhooksGroup = HttpApiGroup9.make("webhooks").add(
  documented(
    HttpApiEndpoint9.get("list", "/webhooks", {
      query: webhooksResource.query,
      success: webhooksResource.success,
      error: [UnauthorizedSchema, NotFoundSchema, ForbiddenSchema, BadRequestSchema]
    }),
    "webhooks.list",
    webhooksResource.extras
  )
).add(
  documented(
    HttpApiEndpoint9.get("get", "/webhooks/:webhookId", {
      params: webhookParams,
      success: webhookSchema,
      error: [UnauthorizedSchema, NotFoundSchema, ForbiddenSchema]
    }),
    "webhooks.get"
  )
).add(
  documented(
    HttpApiEndpoint9.post("create", "/webhooks", {
      payload: webhookCreateInputSchema,
      success: webhookSecretSchema.pipe(HttpApiSchema10.status(201)),
      error: [
        UnauthorizedSchema,
        NotFoundSchema,
        ForbiddenSchema,
        ConflictSchema,
        // The Developer API wall, or the station past due — issue#151.
        PlanLimitReachedSchema,
        StationReadOnlySchema
      ]
    }),
    "webhooks.create"
  )
).add(
  documented(
    HttpApiEndpoint9.patch("update", "/webhooks/:webhookId", {
      params: webhookParams,
      payload: webhookUpdateInputSchema,
      success: webhookSchema,
      error: [
        UnauthorizedSchema,
        NotFoundSchema,
        ForbiddenSchema,
        ConflictSchema,
        StationReadOnlySchema
      ]
    }),
    "webhooks.update"
  )
).add(
  documented(
    HttpApiEndpoint9.make("DELETE")("remove", "/webhooks/:webhookId", {
      params: webhookParams,
      success: HttpApiSchema10.NoContent,
      error: [UnauthorizedSchema, NotFoundSchema, ForbiddenSchema, StationReadOnlySchema]
    }),
    "webhooks.remove"
  )
).add(
  documented(
    HttpApiEndpoint9.post("test", "/webhooks/:webhookId/test", {
      params: webhookParams,
      success: webhookDeliverySchema.pipe(HttpApiSchema10.status(201)),
      error: [UnauthorizedSchema, NotFoundSchema, ForbiddenSchema, StationReadOnlySchema]
    }),
    "webhooks.test"
  )
).add(
  documented(
    HttpApiEndpoint9.post("rotateSecret", "/webhooks/:webhookId/rotate-secret", {
      params: webhookParams,
      success: webhookSecretSchema.pipe(HttpApiSchema10.status(201)),
      error: [UnauthorizedSchema, NotFoundSchema, ForbiddenSchema, StationReadOnlySchema]
    }),
    "webhooks.rotateSecret"
  )
).add(
  documented(
    HttpApiEndpoint9.get("deliveries", "/webhooks/:webhookId/deliveries", {
      params: webhookParams,
      query: deliveriesResource.query,
      success: deliveriesResource.success,
      error: [UnauthorizedSchema, NotFoundSchema, ForbiddenSchema, BadRequestSchema]
    }),
    "webhooks.deliveries",
    deliveriesResource.extras
  )
).add(
  documented(
    HttpApiEndpoint9.post("replayDelivery", "/webhooks/:webhookId/deliveries/:deliveryId/replay", {
      params: deliveryParams,
      success: webhookDeliverySchema.pipe(HttpApiSchema10.status(201)),
      error: [UnauthorizedSchema, NotFoundSchema, ForbiddenSchema, StationReadOnlySchema]
    }),
    "webhooks.replayDelivery"
  )
);

// packages/console-api/src/api.ts
var filterableFields = (fields) => strongKeys(fields);
var trackParams = { trackId: Uuid() };
var playlistParams = { playlistId: Uuid() };
var showParams = { showId: Uuid() };
var playParams = { playId: Uuid() };
var tapeParams = { tapeSlug: TapeSlug };
var tagsPayloadSchema = Schema33.Struct({ tags: Schema33.Array(Schema33.NonEmptyString) });
var sinceQuery2 = { since: Schema33.optional(sinceMark) };
var viewerGroup = HttpApiGroup10.make("viewer").add(
  documented(
    HttpApiEndpoint10.get("me", "/me", {
      success: viewerSchema,
      error: UnauthorizedSchema
    }),
    "viewer.me"
  )
);
var stationGroup = HttpApiGroup10.make("station").add(
  documented(
    HttpApiEndpoint10.get("get", "/station", {
      success: withEtag(stationWithAvailabilitySchema),
      error: [UnauthorizedSchema, NotFoundSchema, ForbiddenSchema]
    }),
    "station.get"
  )
).add(
  documented(
    HttpApiEndpoint10.patch("update", "/station", {
      payload: stationUpdateInputSchema,
      headers: { "if-match": Schema33.optional(Schema33.String) },
      success: withEtag(stationWithAvailabilitySchema),
      error: [
        UnauthorizedSchema,
        NotFoundSchema,
        ForbiddenSchema,
        PreconditionFailedSchema,
        AccentContrastSchema,
        StationReadOnlySchema
      ]
    }),
    "station.update"
  )
).add(
  documented(
    HttpApiEndpoint10.get("dashboard", "/station/dashboard", {
      success: dashboardSchema,
      error: [UnauthorizedSchema, NotFoundSchema, ForbiddenSchema]
    }),
    "station.dashboard"
  )
);
var teamGroup = HttpApiGroup10.make("team").add(
  documented(
    HttpApiEndpoint10.get("members", "/team/members", {
      query: teamMembersResource.query,
      success: teamMembersResource.success,
      error: [UnauthorizedSchema, NotFoundSchema, ForbiddenSchema, BadRequestSchema]
    }),
    "team.members",
    teamMembersResource.extras
  )
).add(
  documented(
    HttpApiEndpoint10.get("invitations", "/team/invitations", {
      query: teamInvitationsResource.query,
      success: teamInvitationsResource.success,
      error: [UnauthorizedSchema, NotFoundSchema, ForbiddenSchema, BadRequestSchema]
    }),
    "team.invitations",
    teamInvitationsResource.extras
  )
).add(
  documented(
    HttpApiEndpoint10.patch("updateMember", "/team/:memberId", {
      params: { memberId: MemberId },
      payload: teamMemberUpdateInputSchema,
      success: memberSchema,
      error: [
        UnauthorizedSchema,
        NotFoundSchema,
        ForbiddenSchema,
        ConflictSchema,
        StationReadOnlySchema
      ]
    }),
    "team.updateMember"
  )
).add(
  documented(
    HttpApiEndpoint10.post("cancelInvitation", "/team/invitations/:invitationId/cancel", {
      params: { invitationId: ExternalId("authInvitation") },
      success: HttpApiSchema11.NoContent,
      error: [UnauthorizedSchema, NotFoundSchema, ForbiddenSchema, StationReadOnlySchema]
    }),
    "team.cancelInvitation"
  )
).add(
  documented(
    HttpApiEndpoint10.post("resendInvitation", "/team/invitations/:invitationId/resend", {
      params: { invitationId: ExternalId("authInvitation") },
      success: invitationLinkSchema,
      error: [UnauthorizedSchema, NotFoundSchema, ForbiddenSchema, StationReadOnlySchema]
    }),
    "team.resendInvitation"
  )
).add(
  documented(
    HttpApiEndpoint10.get("getInvitation", "/team/invitations/:invitationId", {
      params: { invitationId: ExternalId("authInvitation") },
      success: invitationLookupSchema,
      error: [NotFoundSchema]
    }),
    "team.getInvitation"
  )
);
var rolesGroup = HttpApiGroup10.make("roles").add(
  // Small — the built-ins plus whatever a station has created — and paged in
  // memory rather than by a SQL keyset: the built-ins are a compiled array,
  // not rows, so there is no single column both halves could be ordered by
  // in the database. No filterable field of its own; the envelope is worth
  // having for consistency even here. issue#177.
  documented(
    HttpApiEndpoint10.get("list", "/roles", {
      query: rolesResource.query,
      success: rolesResource.success,
      error: [UnauthorizedSchema, NotFoundSchema, ForbiddenSchema, BadRequestSchema]
    }),
    "roles.list",
    rolesResource.extras
  )
).add(
  documented(
    HttpApiEndpoint10.get("get", "/roles/:roleId", {
      params: { roleId: ExternalId("authRole") },
      success: roleSchema,
      error: [UnauthorizedSchema, NotFoundSchema, ForbiddenSchema]
    }),
    "roles.get"
  )
).add(
  documented(
    HttpApiEndpoint10.post("create", "/roles", {
      payload: roleCreateInputSchema,
      success: roleSchema.pipe(HttpApiSchema11.status(201)),
      error: [
        UnauthorizedSchema,
        NotFoundSchema,
        ForbiddenSchema,
        ConflictSchema,
        StationReadOnlySchema
      ]
    }),
    "roles.create"
  )
).add(
  documented(
    HttpApiEndpoint10.patch("update", "/roles/:roleId", {
      params: { roleId: ExternalId("authRole") },
      payload: roleUpdateInputSchema,
      success: roleSchema,
      error: [
        UnauthorizedSchema,
        NotFoundSchema,
        ForbiddenSchema,
        ConflictSchema,
        StationReadOnlySchema
      ]
    }),
    "roles.update"
  )
).add(
  documented(
    HttpApiEndpoint10.make("DELETE")("remove", "/roles/:roleId", {
      params: { roleId: ExternalId("authRole") },
      success: HttpApiSchema11.NoContent,
      error: [
        UnauthorizedSchema,
        NotFoundSchema,
        ForbiddenSchema,
        ConflictSchema,
        StationReadOnlySchema
      ]
    }),
    "roles.remove"
  )
);
var liveGrantsGroup = HttpApiGroup10.make("liveGrants").add(
  documented(
    HttpApiEndpoint10.get("list", "/live-grants", {
      query: liveGrantsResource.query,
      success: liveGrantsResource.success,
      error: [UnauthorizedSchema, NotFoundSchema, ForbiddenSchema, BadRequestSchema]
    }),
    "liveGrants.list",
    liveGrantsResource.extras
  )
).add(
  documented(
    HttpApiEndpoint10.patch("update", "/live-grants", {
      payload: liveGrantUpdateInputSchema,
      success: liveGrantSchema,
      error: [
        UnauthorizedSchema,
        NotFoundSchema,
        ForbiddenSchema,
        ConflictSchema,
        BadRequestSchema,
        StationReadOnlySchema
      ]
    }),
    "liveGrants.update"
  )
);
var sourceKeyGroup = HttpApiGroup10.make("sourceKey").add(
  documented(
    HttpApiEndpoint10.get("status", "/source-key", {
      success: sourceKeyStatusSchema,
      error: [UnauthorizedSchema, NotFoundSchema]
    }),
    "sourceKey.status"
  )
).add(
  documented(
    HttpApiEndpoint10.post("mint", "/source-key", {
      success: sourceKeySecretSchema.pipe(HttpApiSchema11.status(201)),
      error: [
        UnauthorizedSchema,
        NotFoundSchema,
        ForbiddenSchema,
        ConflictSchema,
        StationReadOnlySchema
      ]
    }),
    "sourceKey.mint"
  )
).add(
  documented(
    HttpApiEndpoint10.post("mintBrowser", "/source-key/browser", {
      success: sourceKeySecretSchema.pipe(HttpApiSchema11.status(201)),
      error: [UnauthorizedSchema, NotFoundSchema, ForbiddenSchema, StationReadOnlySchema]
    }),
    "sourceKey.mintBrowser"
  )
).add(
  documented(
    HttpApiEndpoint10.post("regenerate", "/source-key/:memberId/regenerate", {
      params: { memberId: MemberId },
      success: sourceKeySecretSchema,
      error: [UnauthorizedSchema, NotFoundSchema, ForbiddenSchema, StationReadOnlySchema]
    }),
    "sourceKey.regenerate"
  )
).add(
  documented(
    HttpApiEndpoint10.make("DELETE")("revoke", "/source-keys/:memberId", {
      params: { memberId: MemberId },
      success: HttpApiSchema11.NoContent,
      error: [UnauthorizedSchema, NotFoundSchema, ForbiddenSchema, StationReadOnlySchema]
    }),
    "sourceKey.revoke"
  )
);
var libraryGroup = HttpApiGroup10.make("library").add(
  documented(
    HttpApiEndpoint10.get("tracks", "/tracks", {
      query: {
        ...sinceQuery2,
        ...tracksResource.query,
        search: Schema33.optional(Schema33.String),
        // Repeatable. Several tags mean "carries all of these", not "any" —
        // narrowing is what a filter is for. Kept as its own query param
        // rather than folded into `filter[tag]`: the shared filter grammar's
        // `in` means "any of", and this means "all of" — a second op the
        // grammar has no name for, so this stays what it already was rather
        // than a filter that lies about its own semantics.
        tag: Schema33.optional(Schema33.Array(Schema33.String)),
        // A saved view by id or slug, applied server-side before the page is cut:
        // the view's search, tags and columns, on top of any other filter here.
        // Resolved among the views the caller can see; a station view wins over a
        // personal view with the same slug.
        view: Schema33.optional(ViewRef)
      },
      success: tracksResource.success,
      error: [UnauthorizedSchema, NotFoundSchema, ForbiddenSchema, BadRequestSchema]
    }),
    "library.tracks",
    tracksResource.extras
  )
).add(
  documented(
    HttpApiEndpoint10.get("get", "/tracks/:trackId", {
      params: trackParams,
      success: taggedTrackSchema,
      error: [UnauthorizedSchema, NotFoundSchema, ForbiddenSchema]
    }),
    "library.get"
  )
).add(
  documented(
    HttpApiEndpoint10.post("createTrack", "/tracks", {
      payload: trackCreateInputSchema,
      success: taggedTrackSchema.pipe(HttpApiSchema11.status(201)),
      error: [UnauthorizedSchema, NotFoundSchema, ForbiddenSchema, StationReadOnlySchema]
    }),
    "library.createTrack"
  )
).add(
  documented(
    HttpApiEndpoint10.patch("updateTrack", "/tracks/:trackId", {
      params: trackParams,
      payload: trackUpdateInputSchema,
      success: taggedTrackSchema,
      error: [UnauthorizedSchema, NotFoundSchema, ForbiddenSchema, StationReadOnlySchema]
    }),
    "library.updateTrack"
  )
).add(
  documented(
    HttpApiEndpoint10.put("setTags", "/tracks/:trackId/tags", {
      params: trackParams,
      payload: tagsPayloadSchema,
      success: taggedTrackSchema,
      error: [UnauthorizedSchema, NotFoundSchema, ForbiddenSchema, StationReadOnlySchema]
    }),
    "library.setTags"
  )
).add(
  documented(
    HttpApiEndpoint10.make("DELETE")("removeTrack", "/tracks/:trackId", {
      params: trackParams,
      success: HttpApiSchema11.NoContent,
      error: [UnauthorizedSchema, NotFoundSchema, ForbiddenSchema, StationReadOnlySchema]
    }),
    "library.removeTrack"
  )
).add(
  documented(
    HttpApiEndpoint10.post("resegment", "/tracks/:trackId/segment", {
      params: trackParams,
      success: taggedTrackSchema,
      error: [
        UnauthorizedSchema,
        NotFoundSchema,
        ForbiddenSchema,
        ConflictSchema,
        StationReadOnlySchema
      ]
    }),
    "library.resegment"
  )
).add(
  documented(
    HttpApiEndpoint10.post("rejectMatch", "/tracks/:trackId/reject-match", {
      params: trackParams,
      success: taggedTrackSchema,
      error: [
        UnauthorizedSchema,
        NotFoundSchema,
        ForbiddenSchema,
        ConflictSchema,
        StationReadOnlySchema
      ]
    }),
    "library.rejectMatch"
  )
).add(
  documented(
    HttpApiEndpoint10.get("processing", "/processing", {
      query: processingResource.query,
      success: processingResource.success,
      error: [UnauthorizedSchema, NotFoundSchema, ForbiddenSchema, BadRequestSchema]
    }),
    "library.processing",
    processingResource.extras
  )
).add(
  documented(
    HttpApiEndpoint10.get("tags", "/tags", {
      // Small and station-curated — issue#177's own point that the envelope is
      // worth having for consistency even here, since a real cursor walk over
      // a station's tag vocabulary rarely matters. No filterable field of its
      // own; `?q=` searches the name.
      query: { ...sinceQuery2, ...tagsResource.query },
      success: tagsResource.success,
      error: [UnauthorizedSchema, NotFoundSchema, ForbiddenSchema, BadRequestSchema]
    }),
    "library.tags",
    tagsResource.extras
  )
);
var playlistsFilterSchema = Schema33.Struct({
  showId: Schema33.optional(filterValueSchema)
});
var playlistsQuery = {
  ...sinceQuery2,
  ...playlistsResource.query,
  // A saved view by id or slug, applied server-side before the page is cut:
  // the view's search, tags and columns, on top of any other filter here.
  // Resolved among the views the caller can see; a station view wins over a
  // personal view with the same slug.
  view: Schema33.optional(ViewRef),
  filter: Schema33.optional(Schema33.fromJsonString(playlistsFilterSchema))
};
var playlistsGroup = HttpApiGroup10.make("playlists").add(
  documented(
    HttpApiEndpoint10.get("list", "/playlists", {
      query: playlistsQuery,
      success: playlistsResource.success,
      error: [UnauthorizedSchema, NotFoundSchema, ForbiddenSchema, BadRequestSchema]
    }),
    "playlists.list",
    { filterable: filterableFields(playlistsFilterSchema.fields), ...playlistsResource.extras }
  )
).add(
  documented(
    HttpApiEndpoint10.get("get", "/playlists/:playlistId", {
      params: playlistParams,
      success: playlistSummarySchema,
      error: [UnauthorizedSchema, NotFoundSchema, ForbiddenSchema]
    }),
    "playlists.get"
  )
).add(
  documented(
    HttpApiEndpoint10.post("create", "/playlists", {
      payload: playlistCreateInputSchema,
      success: playlistSchema.pipe(HttpApiSchema11.status(201)),
      error: [UnauthorizedSchema, NotFoundSchema, ForbiddenSchema, StationReadOnlySchema]
    }),
    "playlists.create"
  )
).add(
  documented(
    HttpApiEndpoint10.put("setTags", "/playlists/:playlistId/tags", {
      params: playlistParams,
      payload: tagsPayloadSchema,
      success: playlistSummarySchema,
      error: [UnauthorizedSchema, NotFoundSchema, ForbiddenSchema, StationReadOnlySchema]
    }),
    "playlists.setTags"
  )
).add(
  // Bounded to one playlist's own composition — issue#183. A playlist with
  // thousands of entries is exactly what this pages against; there is
  // nothing on it to filter by, so the envelope carries only `limit`/`cursor`.
  documented(
    HttpApiEndpoint10.get("entries", "/playlists/:playlistId/entries", {
      params: playlistParams,
      query: entriesResource.query,
      success: entriesResource.success,
      error: [UnauthorizedSchema, NotFoundSchema, ForbiddenSchema, BadRequestSchema]
    }),
    "playlists.entries",
    entriesResource.extras
  )
).add(
  documented(
    HttpApiEndpoint10.put("setEntries", "/playlists/:playlistId/entries", {
      params: playlistParams,
      payload: Schema33.Struct({ entries: Schema33.Array(playlistEntryCreateInputSchema) }),
      headers: { "if-match": Schema33.optional(Schema33.String) },
      success: Schema33.Array(describedPlaylistEntrySchema),
      error: [
        UnauthorizedSchema,
        NotFoundSchema,
        ForbiddenSchema,
        PreconditionFailedSchema,
        StationReadOnlySchema
      ]
    }),
    "playlists.setEntries"
  )
).add(
  // Bounded to one playlist's own edit history — issue#183.
  documented(
    HttpApiEndpoint10.get("history", "/playlists/:playlistId/history", {
      params: playlistParams,
      query: historyResource.query,
      success: historyResource.success,
      error: [UnauthorizedSchema, NotFoundSchema, ForbiddenSchema, BadRequestSchema]
    }),
    "playlists.history",
    historyResource.extras
  )
).add(
  documented(
    HttpApiEndpoint10.get("versions", "/playlists/:playlistId/versions", {
      params: playlistParams,
      query: versionsResource.query,
      success: versionsResource.success,
      error: [UnauthorizedSchema, NotFoundSchema, ForbiddenSchema, BadRequestSchema]
    }),
    "playlists.versions",
    versionsResource.extras
  )
).add(
  documented(
    HttpApiEndpoint10.post("restoreVersion", "/playlists/:playlistId/versions/:versionId/restore", {
      params: { ...playlistParams, versionId: Uuid() },
      success: Schema33.Array(describedPlaylistEntrySchema),
      error: [UnauthorizedSchema, NotFoundSchema, ForbiddenSchema, StationReadOnlySchema]
    }),
    "playlists.restoreVersion"
  )
);
var showsFilterSchema = Schema33.Struct({
  hostId: Schema33.optional(filterValueSchema)
});
var showsQuery = {
  ...sinceQuery2,
  ...showsResource.query,
  // A saved view by id or slug, applied server-side before the page is cut:
  // the view's search, tags and columns, on top of any other filter here.
  // Resolved among the views the caller can see; a station view wins over a
  // personal view with the same slug.
  view: Schema33.optional(ViewRef),
  filter: Schema33.optional(Schema33.fromJsonString(showsFilterSchema))
};
var showsGroup = HttpApiGroup10.make("shows").add(
  documented(
    HttpApiEndpoint10.get("list", "/shows", {
      query: showsQuery,
      success: showsResource.success,
      error: [UnauthorizedSchema, NotFoundSchema, ForbiddenSchema, BadRequestSchema]
    }),
    "shows.list",
    { filterable: filterableFields(showsFilterSchema.fields), ...showsResource.extras }
  )
).add(
  documented(
    HttpApiEndpoint10.get("get", "/shows/:showId", {
      params: showParams,
      success: hostedShowSchema,
      error: [UnauthorizedSchema, NotFoundSchema, ForbiddenSchema]
    }),
    "shows.get"
  )
).add(
  documented(
    HttpApiEndpoint10.post("create", "/shows", {
      payload: showCreateInputSchema,
      success: showSchema.pipe(HttpApiSchema11.status(201)),
      error: [UnauthorizedSchema, NotFoundSchema, ForbiddenSchema, StationReadOnlySchema]
    }),
    "shows.create"
  )
).add(
  documented(
    HttpApiEndpoint10.patch("update", "/shows/:showId", {
      params: showParams,
      payload: showUpdateInputSchema,
      headers: { "if-match": Schema33.optional(Schema33.String) },
      success: withEtag(showSchema),
      error: [
        UnauthorizedSchema,
        NotFoundSchema,
        ForbiddenSchema,
        PreconditionFailedSchema,
        StationReadOnlySchema
      ]
    }),
    "shows.update"
  )
).add(
  documented(
    HttpApiEndpoint10.make("DELETE")("remove", "/shows/:showId", {
      params: showParams,
      success: HttpApiSchema11.NoContent,
      error: [UnauthorizedSchema, NotFoundSchema, ForbiddenSchema, StationReadOnlySchema]
    }),
    "shows.remove"
  )
).add(
  // Bounded to one show's own occurrences — issue#183. A long-running show
  // is exactly what this pages against; the envelope carries only
  // `limit`/`cursor`, since nothing on it is filterable.
  documented(
    HttpApiEndpoint10.get("airings", "/shows/:showId/airings", {
      params: showParams,
      query: airingsResource.query,
      success: airingsResource.success,
      error: [UnauthorizedSchema, NotFoundSchema, ForbiddenSchema, BadRequestSchema]
    }),
    "shows.airings",
    airingsResource.extras
  )
).add(
  documented(
    HttpApiEndpoint10.put("setHost", "/shows/:showId/host", {
      params: showParams,
      payload: Schema33.Struct({ hostId: Schema33.NullOr(MemberId) }),
      success: showSchema,
      error: [UnauthorizedSchema, NotFoundSchema, ForbiddenSchema, StationReadOnlySchema]
    }),
    "shows.setHost"
  )
).add(
  documented(
    HttpApiEndpoint10.put("setTags", "/shows/:showId/tags", {
      params: showParams,
      payload: tagsPayloadSchema,
      success: hostedShowSchema,
      error: [UnauthorizedSchema, NotFoundSchema, ForbiddenSchema, StationReadOnlySchema]
    }),
    "shows.setTags"
  )
);
var scheduleFilterSchema = Schema33.Struct({
  kind: Schema33.optional(filterValueSchema),
  source: Schema33.optional(filterValueSchema),
  showId: Schema33.optional(filterValueSchema)
});
var scheduleQuery = {
  ...sinceQuery2,
  ...scheduleResource.query,
  filter: Schema33.optional(Schema33.fromJsonString(scheduleFilterSchema))
};
var scheduleGroup = HttpApiGroup10.make("schedule").add(
  documented(
    HttpApiEndpoint10.get("list", "/schedule", {
      query: scheduleQuery,
      success: scheduleResource.success,
      error: [UnauthorizedSchema, NotFoundSchema, ForbiddenSchema, BadRequestSchema]
    }),
    "schedule.list",
    { filterable: filterableFields(scheduleFilterSchema.fields), ...scheduleResource.extras }
  )
).add(
  documented(
    HttpApiEndpoint10.get("occurrences", "/schedule/occurrences", {
      query: scheduleOccurrencesQuery,
      success: scheduleOccurrencesSuccess,
      error: [UnauthorizedSchema, NotFoundSchema, ForbiddenSchema, BadRequestSchema]
    }),
    "schedule.occurrences"
  )
).add(
  documented(
    HttpApiEndpoint10.get("faults", "/schedule/faults", {
      query: scheduleFaultsResource.query,
      success: scheduleFaultsResource.success,
      error: [UnauthorizedSchema, NotFoundSchema, ForbiddenSchema, BadRequestSchema]
    }),
    "schedule.faults",
    scheduleFaultsResource.extras
  )
).add(
  documented(
    HttpApiEndpoint10.get("get", "/schedule/:entryId", {
      params: { entryId: Uuid() },
      success: scheduleEntrySchema,
      error: [UnauthorizedSchema, NotFoundSchema, ForbiddenSchema]
    }),
    "schedule.get"
  )
).add(
  documented(
    HttpApiEndpoint10.post("create", "/schedule", {
      payload: scheduleEntryCreateInputSchema,
      success: scheduleEntrySchema.pipe(HttpApiSchema11.status(201)),
      error: [UnauthorizedSchema, NotFoundSchema, ForbiddenSchema, StationReadOnlySchema]
    }),
    "schedule.create"
  )
).add(
  documented(
    HttpApiEndpoint10.patch("update", "/schedule/:entryId", {
      params: { entryId: Uuid() },
      payload: scheduleEntryUpdateInputSchema,
      success: scheduleEntrySchema,
      error: [UnauthorizedSchema, NotFoundSchema, ForbiddenSchema, StationReadOnlySchema]
    }),
    "schedule.update"
  )
).add(
  documented(
    HttpApiEndpoint10.make("DELETE")("remove", "/schedule/:entryId", {
      params: { entryId: Uuid() },
      success: HttpApiSchema11.NoContent,
      error: [UnauthorizedSchema, NotFoundSchema, ForbiddenSchema, StationReadOnlySchema]
    }),
    "schedule.remove"
  )
);
var recordingsFilterSchema = Schema33.Struct({
  showId: Schema33.optional(filterValueSchema)
});
var recordingsQuery = {
  since: Schema33.optional(sinceMark),
  ...recordingsResource.query,
  // A saved view by id or slug, applied server-side before the page is cut:
  // the view's search, tags and columns, on top of any other filter here.
  // Resolved among the views the caller can see; a station view wins over a
  // personal view with the same slug.
  view: Schema33.optional(ViewRef),
  filter: Schema33.optional(Schema33.fromJsonString(recordingsFilterSchema))
};
var recordingsGroup = HttpApiGroup10.make("recordings").add(
  documented(
    HttpApiEndpoint10.get("list", "/recordings", {
      query: recordingsQuery,
      success: recordingsResource.success,
      error: [UnauthorizedSchema, NotFoundSchema, ForbiddenSchema, BadRequestSchema]
    }),
    "recordings.list",
    { filterable: filterableFields(recordingsFilterSchema.fields), ...recordingsResource.extras }
  )
).add(
  documented(
    HttpApiEndpoint10.get("get", "/recordings/:tapeSlug", {
      params: tapeParams,
      success: taggedMaterializedTapeSchema,
      error: [UnauthorizedSchema, NotFoundSchema, ForbiddenSchema]
    }),
    "recordings.get"
  )
).add(
  documented(
    HttpApiEndpoint10.patch("setPublished", "/recordings/:tapeSlug", {
      params: tapeParams,
      payload: Schema33.Struct({ published: Schema33.Boolean }),
      success: taggedMaterializedTapeSchema,
      error: [UnauthorizedSchema, NotFoundSchema, ForbiddenSchema, StationReadOnlySchema]
    }),
    "recordings.setPublished"
  )
).add(
  documented(
    HttpApiEndpoint10.post("previewUrl", "/recordings/:tapeSlug/preview-url", {
      params: tapeParams,
      success: tapePreviewUrlSchema.pipe(HttpApiSchema11.status(201)),
      error: [UnauthorizedSchema, NotFoundSchema, ForbiddenSchema, StationReadOnlySchema]
    }),
    "recordings.previewUrl"
  )
).add(
  documented(
    HttpApiEndpoint10.put("setTags", "/recordings/:tapeSlug/tags", {
      params: tapeParams,
      payload: tagsPayloadSchema,
      success: taggedMaterializedTapeSchema,
      error: [UnauthorizedSchema, NotFoundSchema, ForbiddenSchema, StationReadOnlySchema]
    }),
    "recordings.setTags"
  )
);
var playsFilterSchema = Schema33.Struct({
  startedAt: Schema33.optional(filterValueSchema),
  source: Schema33.optional(filterValueSchema),
  showId: Schema33.optional(filterValueSchema),
  playlistId: Schema33.optional(filterValueSchema)
});
var playsQuery = {
  // The aux send's watermark delta, unrelated to pagination: a bounded read
  // of what changed, always answered as a single page (`nextCursor: null`).
  since: Schema33.optional(sinceMark),
  ...playsResource.query,
  // Decoded from JSON rather than a nested struct directly: the wire format
  // a caller actually sends is `?filter[field][op]=value` bracket notation
  // (public-api.html §Conventions), which `denestFilterParams` collapses into
  // a single `filter=<json>` key before this ever runs — see that function's
  // own comment for why the router cannot decode the brackets itself.
  filter: Schema33.optional(Schema33.fromJsonString(playsFilterSchema))
};
var playsGroup = HttpApiGroup10.make("plays").add(
  documented(
    HttpApiEndpoint10.get("list", "/plays", {
      query: playsQuery,
      success: playsResource.success,
      error: [UnauthorizedSchema, NotFoundSchema, ForbiddenSchema, BadRequestSchema]
    }),
    "plays.list",
    { filterable: filterableFields(playsFilterSchema.fields), ...playsResource.extras }
  )
).add(
  // "Not this song": the platform's match for a live play is the wrong
  // recording. Clears everything the match wrote and keeps the play from being
  // looked up again; the words the encoder sent are untouched. Only a matched
  // play can be rejected, so anything else answers 409.
  documented(
    HttpApiEndpoint10.post("rejectMatch", "/plays/:playId/reject-match", {
      params: playParams,
      success: playSchema,
      error: [
        UnauthorizedSchema,
        NotFoundSchema,
        ForbiddenSchema,
        StationReadOnlySchema,
        ConflictSchema
      ]
    }),
    "plays.rejectMatch"
  )
).add(
  // What a play is: a track, talk, or a station ID. A royalty report counts
  // only tracks. Marking a play as talk or a station ID clears a match it
  // holds, and the play is not looked up again.
  documented(
    HttpApiEndpoint10.put("setKind", "/plays/:playId/kind", {
      params: playParams,
      payload: Schema33.Struct({ kind: Schema33.Literals(PlayKind) }),
      success: playSchema,
      error: [
        UnauthorizedSchema,
        NotFoundSchema,
        ForbiddenSchema,
        StationReadOnlySchema,
        BadRequestSchema
      ]
    }),
    "plays.setKind"
  )
).add(
  documented(
    HttpApiEndpoint10.get("credits", "/plays/:playId/credits", {
      params: playParams,
      success: playCreditsSchema,
      error: [UnauthorizedSchema, NotFoundSchema, ForbiddenSchema]
    }),
    "plays.credits"
  )
).add(
  documented(
    HttpApiEndpoint10.patch("setCredits", "/plays/:playId/credits", {
      params: playParams,
      payload: playCreditsInputSchema,
      success: playCreditsSchema,
      error: [
        UnauthorizedSchema,
        NotFoundSchema,
        ForbiddenSchema,
        StationReadOnlySchema,
        BadRequestSchema
      ]
    }),
    "plays.setCredits"
  )
).add(
  documented(
    HttpApiEndpoint10.post("applyCredits", "/plays/:playId/credits/others", {
      params: playParams,
      success: playCreditsSchema,
      error: [UnauthorizedSchema, NotFoundSchema, ForbiddenSchema, StationReadOnlySchema]
    }),
    "plays.applyCredits"
  )
);
var auditFilterSchema = Schema33.Struct({
  actorId: Schema33.optional(filterValueSchema),
  kind: Schema33.optional(filterValueSchema),
  subjectType: Schema33.optional(filterValueSchema),
  subjectId: Schema33.optional(filterValueSchema),
  at: Schema33.optional(filterValueSchema)
});
var auditQuery = {
  ...sinceQuery2,
  ...auditResource.query,
  filter: Schema33.optional(Schema33.fromJsonString(auditFilterSchema))
};
var auditGroup = HttpApiGroup10.make("audit").add(
  documented(
    HttpApiEndpoint10.get("list", "/audit", {
      query: auditQuery,
      success: auditResource.success,
      error: [UnauthorizedSchema, NotFoundSchema, ForbiddenSchema, BadRequestSchema]
    }),
    "audit.list",
    { filterable: filterableFields(auditFilterSchema.fields), ...auditResource.extras }
  )
);
var importGroup = HttpApiGroup10.make("import").add(
  documented(
    HttpApiEndpoint10.post("preview", "/import/preview", {
      payload: importRequestSchema,
      success: importPreviewSchema,
      error: [UnauthorizedSchema, NotFoundSchema, ForbiddenSchema, StationReadOnlySchema]
    }),
    "import.preview"
  )
).add(
  documented(
    HttpApiEndpoint10.post("apply", "/import", {
      payload: importRequestSchema,
      success: importRunSchema.pipe(HttpApiSchema11.status(202)),
      error: [
        UnauthorizedSchema,
        NotFoundSchema,
        ForbiddenSchema,
        ConflictSchema,
        StationReadOnlySchema
      ]
    }),
    "import.apply"
  )
).add(
  documented(
    HttpApiEndpoint10.get("runs", "/import/runs", {
      query: importRunsResource.query,
      success: importRunsResource.success,
      error: [UnauthorizedSchema, NotFoundSchema, ForbiddenSchema, BadRequestSchema]
    }),
    "import.runs",
    importRunsResource.extras
  )
).add(
  documented(
    HttpApiEndpoint10.get("run", "/import/runs/:importId", {
      params: { importId: Uuid() },
      success: importRunSchema,
      error: [UnauthorizedSchema, NotFoundSchema, ForbiddenSchema]
    }),
    "import.run"
  )
);
var reportsGroup = HttpApiGroup10.make("reports").add(
  documented(
    HttpApiEndpoint10.get("station", "/report", {
      success: accountReportSchema,
      error: [UnauthorizedSchema, NotFoundSchema, ForbiddenSchema]
    }),
    "reports.station"
  )
).add(
  documented(
    HttpApiEndpoint10.get("royalty", "/reports/royalty", {
      query: reportPeriodQuery,
      success: royaltyReportSchema,
      error: [UnauthorizedSchema, NotFoundSchema, ForbiddenSchema, BadRequestSchema]
    }),
    "reports.royalty"
  )
).add(
  documented(
    HttpApiEndpoint10.get("audience", "/reports/audience", {
      query: reportPeriodQuery,
      success: audienceReportSchema,
      error: [UnauthorizedSchema, NotFoundSchema, ForbiddenSchema, BadRequestSchema]
    }),
    "reports.audience"
  )
).add(
  documented(
    HttpApiEndpoint10.get("deliverySettings", "/reports/delivery", {
      success: reportDeliverySettingsSchema,
      error: [UnauthorizedSchema, NotFoundSchema, ForbiddenSchema]
    }),
    "reports.deliverySettings"
  )
).add(
  documented(
    HttpApiEndpoint10.put("updateDeliverySettings", "/reports/delivery", {
      payload: reportDeliverySettingsInputSchema,
      success: reportDeliverySettingsSchema,
      error: [UnauthorizedSchema, NotFoundSchema, ForbiddenSchema, StationReadOnlySchema]
    }),
    "reports.updateDeliverySettings"
  )
).add(
  documented(
    HttpApiEndpoint10.get("deliveries", "/reports/deliveries", {
      query: { ...reportDeliveriesSinceQuery, ...reportDeliveriesResource.query },
      success: reportDeliveriesResource.success,
      error: [UnauthorizedSchema, NotFoundSchema, ForbiddenSchema, BadRequestSchema]
    }),
    "reports.deliveries",
    reportDeliveriesResource.extras
  )
).add(
  documented(
    HttpApiEndpoint10.get("preflight", "/reports/preflight", {
      query: royaltyPreflightQuery,
      success: Schema33.Array(royaltyPreflightTargetSchema),
      error: [UnauthorizedSchema, NotFoundSchema, ForbiddenSchema, BadRequestSchema]
    }),
    "reports.preflight"
  )
).add(
  documented(
    HttpApiEndpoint10.get("dataGaps", "/reports/data-gaps", {
      query: dataGapsQuery,
      success: dataGapsResource.success,
      error: [UnauthorizedSchema, NotFoundSchema, ForbiddenSchema, BadRequestSchema]
    }),
    "reports.dataGaps",
    dataGapsResource.extras
  )
).add(
  documented(
    HttpApiEndpoint10.post("enrich", "/reports/enrich", {
      payload: royaltyEnrichPeriodInputSchema,
      success: royaltyEnrichPeriodResultSchema,
      error: [
        UnauthorizedSchema,
        NotFoundSchema,
        ForbiddenSchema,
        BadRequestSchema,
        StationReadOnlySchema
      ]
    }),
    "reports.enrich"
  )
).add(
  documented(
    HttpApiEndpoint10.get("targets", "/reports/targets", {
      success: Schema33.Array(royaltyTargetConfigSchema),
      error: [UnauthorizedSchema, NotFoundSchema, ForbiddenSchema]
    }),
    "reports.targets"
  )
).add(
  documented(
    HttpApiEndpoint10.put("updateTarget", "/reports/targets/:target", {
      params: royaltyTargetParams,
      payload: royaltyTargetConfigInputSchema,
      success: royaltyTargetConfigSchema,
      error: [
        UnauthorizedSchema,
        NotFoundSchema,
        ForbiddenSchema,
        BadRequestSchema,
        StationReadOnlySchema
      ]
    }),
    "reports.updateTarget"
  )
).add(
  documented(
    HttpApiEndpoint10.delete("clearTargetCredentials", "/reports/targets/:target/credentials", {
      params: royaltyTargetParams,
      success: royaltyTargetConfigSchema,
      error: [UnauthorizedSchema, NotFoundSchema, ForbiddenSchema, StationReadOnlySchema]
    }),
    "reports.clearTargetCredentials"
  )
).add(
  documented(
    HttpApiEndpoint10.delete(
      "removeTargetCredential",
      "/reports/targets/:target/credentials/:field",
      {
        params: royaltyCredentialParams,
        success: royaltyTargetConfigSchema,
        error: [UnauthorizedSchema, NotFoundSchema, ForbiddenSchema, StationReadOnlySchema]
      }
    ),
    "reports.removeTargetCredential"
  )
).add(
  documented(
    HttpApiEndpoint10.post("readTargetHostKey", "/reports/targets/:target/host-key", {
      params: royaltyTargetParams,
      payload: royaltyHostKeyRequestSchema,
      success: royaltyHostKeyResultSchema,
      error: [
        UnauthorizedSchema,
        NotFoundSchema,
        ForbiddenSchema,
        BadRequestSchema,
        StationReadOnlySchema
      ]
    }),
    "reports.readTargetHostKey"
  )
).add(
  documented(
    HttpApiEndpoint10.post("generateTargetKey", "/reports/targets/:target/ssh-key", {
      params: royaltyTargetParams,
      success: royaltyTargetConfigSchema,
      error: [
        UnauthorizedSchema,
        NotFoundSchema,
        ForbiddenSchema,
        BadRequestSchema,
        StationReadOnlySchema
      ]
    }),
    "reports.generateTargetKey"
  )
).add(
  documented(
    HttpApiEndpoint10.post("testTarget", "/reports/targets/:target/test", {
      params: royaltyTargetParams,
      success: royaltyConnectionCheckSchema,
      error: [
        UnauthorizedSchema,
        NotFoundSchema,
        ForbiddenSchema,
        BadRequestSchema,
        StationReadOnlySchema
      ]
    }),
    "reports.testTarget"
  )
).add(
  documented(
    HttpApiEndpoint10.post("surveyTarget", "/reports/targets/:target/survey", {
      params: royaltyTargetParams,
      success: portalSurveySchema.pipe(HttpApiSchema11.status(202)),
      error: [
        UnauthorizedSchema,
        NotFoundSchema,
        ForbiddenSchema,
        ConflictSchema,
        StationReadOnlySchema
      ]
    }),
    "reports.surveyTarget"
  )
).add(
  documented(
    HttpApiEndpoint10.get("surveys", "/reports/surveys", {
      query: { ...royaltySinceQuery, ...portalSurveysResource.query },
      success: portalSurveysResource.success,
      error: [UnauthorizedSchema, NotFoundSchema, ForbiddenSchema, BadRequestSchema]
    }),
    "reports.surveys",
    portalSurveysResource.extras
  )
).add(
  documented(
    HttpApiEndpoint10.get("submissions", "/reports/submissions", {
      query: { ...royaltySinceQuery, ...royaltySubmissionsResource.query },
      success: royaltySubmissionsResource.success,
      error: [UnauthorizedSchema, NotFoundSchema, ForbiddenSchema, BadRequestSchema]
    }),
    "reports.submissions",
    royaltySubmissionsResource.extras
  )
).add(
  documented(
    HttpApiEndpoint10.post("submitPeriod", "/reports/submissions", {
      payload: royaltySubmitPeriodInputSchema,
      success: royaltySubmissionSchema,
      error: [
        UnauthorizedSchema,
        NotFoundSchema,
        ForbiddenSchema,
        BadRequestSchema,
        ConflictSchema,
        StationReadOnlySchema
      ]
    }),
    "reports.submitPeriod"
  )
).add(
  documented(
    HttpApiEndpoint10.get("filingPreview", "/reports/submissions/:submissionId/preview", {
      params: royaltySubmissionParams,
      success: royaltyFilingPreviewSchema,
      error: [UnauthorizedSchema, NotFoundSchema, ForbiddenSchema, BadRequestSchema]
    }),
    "reports.filingPreview"
  )
).add(
  documented(
    HttpApiEndpoint10.get("filingCheck", "/reports/submissions/:submissionId/check", {
      params: royaltySubmissionParams,
      success: royaltyFilingCheckSchema,
      error: [UnauthorizedSchema, NotFoundSchema, ForbiddenSchema, BadRequestSchema]
    }),
    "reports.filingCheck"
  )
).add(
  documented(
    HttpApiEndpoint10.get("filingRows", "/reports/submissions/:submissionId/rows", {
      params: royaltySubmissionParams,
      query: { ...royaltyFilingRowsResource.query, ...royaltyFilingRowsFilterFields },
      success: royaltyFilingRowsResource.success,
      error: [UnauthorizedSchema, NotFoundSchema, ForbiddenSchema, BadRequestSchema]
    }),
    "reports.filingRows",
    royaltyFilingRowsResource.extras
  )
).add(
  documented(
    HttpApiEndpoint10.post("actSubmission", "/reports/submissions/:submissionId/action", {
      params: royaltySubmissionParams,
      payload: royaltySubmissionActionInputSchema,
      success: royaltySubmissionSchema,
      error: [
        UnauthorizedSchema,
        NotFoundSchema,
        ForbiddenSchema,
        BadRequestSchema,
        ConflictSchema,
        StationReadOnlySchema
      ]
    }),
    "reports.actSubmission"
  )
).add(
  documented(
    HttpApiEndpoint10.get("issues", "/reports/issues", {
      query: { ...royaltySinceQuery, ...royaltyIssuesResource.query },
      success: royaltyIssuesResource.success,
      error: [UnauthorizedSchema, NotFoundSchema, ForbiddenSchema, BadRequestSchema]
    }),
    "reports.issues",
    royaltyIssuesResource.extras
  )
).add(
  documented(
    HttpApiEndpoint10.post("actIssue", "/reports/issues/:issueId/action", {
      params: royaltyIssueParams,
      payload: royaltyIssueActionInputSchema,
      success: royaltyIssueSchema,
      error: [
        UnauthorizedSchema,
        NotFoundSchema,
        ForbiddenSchema,
        BadRequestSchema,
        StationReadOnlySchema
      ]
    }),
    "reports.actIssue"
  )
);
var viewParams = { viewId: Uuid() };
var viewsQuery = {
  ...sinceQuery2,
  ...viewsResource.query,
  kind: Schema33.optional(Schema33.Literals(ViewKind))
};
var viewsGroup = HttpApiGroup10.make("views").add(
  documented(
    HttpApiEndpoint10.get("list", "/views", {
      query: viewsQuery,
      success: viewsResource.success,
      error: [UnauthorizedSchema, NotFoundSchema, ForbiddenSchema, BadRequestSchema]
    }),
    "views.list",
    viewsResource.extras
  )
).add(
  documented(
    HttpApiEndpoint10.post("create", "/views", {
      payload: savedViewCreateInputSchema,
      success: savedViewSchema.pipe(HttpApiSchema11.status(201)),
      error: [
        UnauthorizedSchema,
        NotFoundSchema,
        ForbiddenSchema,
        ConflictSchema,
        StationReadOnlySchema
      ]
    }),
    "views.create"
  )
).add(
  documented(
    HttpApiEndpoint10.patch("update", "/views/:viewId", {
      params: viewParams,
      payload: savedViewUpdateInputSchema,
      success: savedViewSchema,
      error: [
        UnauthorizedSchema,
        NotFoundSchema,
        ForbiddenSchema,
        BadRequestSchema,
        ConflictSchema,
        StationReadOnlySchema
      ]
    }),
    "views.update"
  )
).add(
  documented(
    HttpApiEndpoint10.make("DELETE")("remove", "/views/:viewId", {
      params: viewParams,
      success: HttpApiSchema11.NoContent,
      error: [UnauthorizedSchema, NotFoundSchema, ForbiddenSchema, StationReadOnlySchema]
    }),
    "views.remove"
  )
);
var PublicApi = HttpApi.make("console").add(viewerGroup).add(stationGroup).add(teamGroup).add(rolesGroup).add(liveGrantsGroup).add(sourceKeyGroup).add(libraryGroup).add(playlistsGroup).add(showsGroup).add(scheduleGroup).add(recordingsGroup).add(viewsGroup).add(playsGroup).add(playExportsGroup).add(auditGroup).add(reportsGroup).add(importGroup).add(tokensGroup).add(appsGroup).add(webhooksGroup).add(billingGroup).add(bugReportsGroup).add(retentionGroup).add(historyGroup).add(audienceGroup).prefix("/api/v1").annotateMerge(
  OpenApi2.annotations({
    title: "sweet.beats.studio",
    version: "1.0.0",
    description: "Each station serves its API on its own host: https://<slug>.sweetbeats.studio/api/v1. Tokens work only on the station that issued them. Changes within v1 are additive: we may add fields, never remove or redefine existing fields, endpoints or methods.",
    // How to authenticate, stated in the document rather than declared as
    // `HttpApiSecurity` on every endpoint.
    //
    // The worker gates the whole JSON API at its entrypoint, before any
    // payload is decoded, precisely so a bad credential answers 401 rather
    // than a 400 about a body nobody should have parsed — so there is no
    // per-endpoint security to describe. Declaring it here as a transform
    // documents the truth without moving the check into the contract, where
    // it would change how the worker runs.
    transform: (spec) => ({
      ...spec,
      paths: withListParametersOnPaths(withTypedLimits(spec["paths"])),
      components: {
        ...spec["components"],
        securitySchemes: {
          bearerAuth: {
            type: "http",
            scheme: "bearer",
            description: "Bearer token created under Settings \u2192 Tokens in your station console. Send as `Authorization: Bearer <token>`."
          }
        }
      },
      security: [{ bearerAuth: [] }]
    })
  })
);

// packages/console-api/src/dereference.ts
import isEmpty2 from "lodash/isEmpty.js";

// packages/console-api/src/list-selection.ts
import isEmpty3 from "lodash/isEmpty.js";
var isRecord3 = (value) => typeof value === "object" && value !== null;
var isTextList2 = (value) => Array.isArray(value) && value.every((member2) => typeof member2 === "string");
var isPageFor = (resource, selection, page) => {
  if (!isRecord3(page) || !Array.isArray(page["items"])) {
    return false;
  }
  const named = selection.fields ?? [];
  const echoed = page["fields"];
  const fieldsAgree = isEmpty3(named) ? !("fields" in page) : isTextList2(echoed) && echoed.length === new Set(named).size && named.every((field) => echoed.includes(field));
  const items = page["items"];
  const expanded = (selection.expand ?? []).filter(
    (name) => Object.hasOwn(resource.relations, name)
  );
  return fieldsAgree && expanded.every(
    (relation2) => items.every((item) => isRecord3(item) && Object.hasOwn(item, relation2))
  );
};

// packages/console-api/src/listing.ts
import { Effect as Effect2 } from "effect";
var isRecord4 = (value) => typeof value === "object" && value !== null;
var isTextList3 = (value) => Array.isArray(value) && value.every((member2) => typeof member2 === "string");
var selectionOf = (request) => {
  const query = isRecord4(request) ? request["query"] : void 0;
  const fields = isRecord4(query) ? query["fields"] : void 0;
  const expand = isRecord4(query) ? query["expand"] : void 0;
  return {
    fields: isTextList3(fields) ? fields : [],
    expand: isTextList3(expand) ? expand : []
  };
};
var pageIn = (mode, answer) => mode === "decoded-and-response" ? Array.isArray(answer) ? answer[0] : void 0 : answer;
var isListedPage = (resource, request, answer) => isPageFor(resource, selectionOf(request), answer);
var isListed = (resource, request, answer) => {
  const mode = isRecord4(request) ? request["responseMode"] : void 0;
  const decoded = pageIn(mode, answer);
  const selection = selectionOf(request);
  return mode === "response-only" || isPageFor(resource, selection, decoded);
};
var mismatch = (request) => new Error(
  `a list answered a page that does not match the fields and expand it was asked for: ${JSON.stringify(selectionOf(request))}`
);
var listing = (resource, method) => Object.assign(
  (request) => Effect2.flatMap(
    method(request),
    (answer) => isListed(resource, request, answer) ? Effect2.succeed(answer) : Effect2.die(mismatch(request))
  ),
  { resource }
);
var clientLists = {
  roles: { list: rolesResource },
  library: { tracks: tracksResource, tags: tagsResource, processing: processingResource },
  playlists: {
    list: playlistsResource,
    entries: entriesResource,
    history: historyResource,
    versions: versionsResource
  },
  shows: { list: showsResource, airings: airingsResource },
  schedule: { list: scheduleResource, faults: scheduleFaultsResource },
  recordings: { list: recordingsResource },
  views: { list: viewsResource },
  plays: { list: playsResource },
  playExports: { list: playExportsResource },
  audit: { list: auditResource },
  webhooks: { list: webhooksResource, deliveries: deliveriesResource },
  team: { members: teamMembersResource, invitations: teamInvitationsResource },
  liveGrants: { list: liveGrantsResource },
  apps: { list: appsResource, installed: installedAppsResource },
  tokens: { list: tokensResource },
  reports: {
    deliveries: reportDeliveriesResource,
    dataGaps: dataGapsResource,
    surveys: portalSurveysResource,
    submissions: royaltySubmissionsResource,
    filingRows: royaltyFilingRowsResource,
    issues: royaltyIssuesResource
  },
  retention: {
    listRules: retentionRulesResource,
    listRuns: retentionRunsResource,
    trash: retentionTrashResource
  },
  import: { runs: importRunsResource },
  history: {
    list: historyImportsResource,
    removals: historyRemovalsResource,
    refused: historyRefusedResource,
    unreadable: historyUnreadableResource,
    open: historyOpenResource,
    gaps: historyGapsResource
  },
  audience: { list: audienceImportsResource }
};
var withListing = (client) => ({
  ...client,
  roles: { ...client.roles, list: listing(clientLists.roles.list, client.roles.list) },
  library: {
    ...client.library,
    tracks: listing(clientLists.library.tracks, client.library.tracks),
    tags: listing(clientLists.library.tags, client.library.tags),
    processing: listing(clientLists.library.processing, client.library.processing)
  },
  playlists: {
    ...client.playlists,
    list: listing(clientLists.playlists.list, client.playlists.list),
    entries: listing(clientLists.playlists.entries, client.playlists.entries),
    history: listing(clientLists.playlists.history, client.playlists.history),
    versions: listing(clientLists.playlists.versions, client.playlists.versions)
  },
  shows: {
    ...client.shows,
    list: listing(clientLists.shows.list, client.shows.list),
    airings: listing(clientLists.shows.airings, client.shows.airings)
  },
  schedule: {
    ...client.schedule,
    list: listing(clientLists.schedule.list, client.schedule.list),
    faults: listing(clientLists.schedule.faults, client.schedule.faults)
  },
  recordings: {
    ...client.recordings,
    list: listing(clientLists.recordings.list, client.recordings.list)
  },
  views: { ...client.views, list: listing(clientLists.views.list, client.views.list) },
  plays: { ...client.plays, list: listing(clientLists.plays.list, client.plays.list) },
  playExports: {
    ...client.playExports,
    list: listing(clientLists.playExports.list, client.playExports.list)
  },
  audit: { ...client.audit, list: listing(clientLists.audit.list, client.audit.list) },
  webhooks: {
    ...client.webhooks,
    list: listing(clientLists.webhooks.list, client.webhooks.list),
    deliveries: listing(clientLists.webhooks.deliveries, client.webhooks.deliveries)
  },
  team: {
    ...client.team,
    members: listing(clientLists.team.members, client.team.members),
    invitations: listing(clientLists.team.invitations, client.team.invitations)
  },
  liveGrants: {
    ...client.liveGrants,
    list: listing(clientLists.liveGrants.list, client.liveGrants.list)
  },
  apps: {
    ...client.apps,
    list: listing(clientLists.apps.list, client.apps.list),
    installed: listing(clientLists.apps.installed, client.apps.installed)
  },
  tokens: { ...client.tokens, list: listing(clientLists.tokens.list, client.tokens.list) },
  reports: {
    ...client.reports,
    deliveries: listing(clientLists.reports.deliveries, client.reports.deliveries),
    dataGaps: listing(clientLists.reports.dataGaps, client.reports.dataGaps),
    surveys: listing(clientLists.reports.surveys, client.reports.surveys),
    submissions: listing(clientLists.reports.submissions, client.reports.submissions),
    filingRows: listing(clientLists.reports.filingRows, client.reports.filingRows),
    issues: listing(clientLists.reports.issues, client.reports.issues)
  },
  retention: {
    ...client.retention,
    listRules: listing(clientLists.retention.listRules, client.retention.listRules),
    listRuns: listing(clientLists.retention.listRuns, client.retention.listRuns),
    trash: listing(clientLists.retention.trash, client.retention.trash)
  },
  import: { ...client.import, runs: listing(clientLists.import.runs, client.import.runs) },
  history: {
    ...client.history,
    list: listing(clientLists.history.list, client.history.list),
    removals: listing(clientLists.history.removals, client.history.removals),
    refused: listing(clientLists.history.refused, client.history.refused),
    unreadable: listing(clientLists.history.unreadable, client.history.unreadable),
    open: listing(clientLists.history.open, client.history.open),
    gaps: listing(clientLists.history.gaps, client.history.gaps)
  },
  audience: {
    ...client.audience,
    list: listing(clientLists.audience.list, client.audience.list)
  }
});
export {
  AccentContrast,
  AccentContrastSchema,
  BadRequest,
  BadRequestSchema,
  Conflict,
  ConflictSchema,
  EventsCloseCode,
  FilterOp,
  Forbidden,
  ForbiddenSchema,
  NotFound,
  NotFoundSchema,
  PageCursor,
  PlanLimitReached,
  PlanLimitReachedSchema,
  PlatformUnreachable,
  PlatformUnreachableSchema,
  PreconditionFailed,
  PreconditionFailedSchema,
  PublicApi,
  ROYALTY_CSV_PATH,
  StationReadOnly,
  StationReadOnlySchema,
  TooManyRequests,
  TooManyRequestsSchema,
  Unauthorized,
  UnauthorizedSchema,
  UnprocessableEntity,
  UnprocessableEntitySchema,
  clientLists,
  isListedPage,
  mismatch,
  operationScopes,
  scopeSets,
  withListing
};
