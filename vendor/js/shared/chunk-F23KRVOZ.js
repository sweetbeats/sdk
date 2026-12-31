// packages/types/src/brand.ts
import { Schema, SchemaGetter } from "effect";
var anyOf = () => (_value) => true;
var ExternalId = (_kind) => Schema.NonEmptyString.pipe(Schema.refine(anyOf()));
var Slug = (pattern) => Schema.String.pipe(Schema.refine((value) => pattern.test(value)));
var Secret = (_kind) => Schema.NonEmptyString.pipe(Schema.refine(anyOf()));
var ApiToken = Secret("apiToken");
var SecretHash = (_kind) => Schema.NonEmptyString.pipe(Schema.refine(anyOf()));
var ReleaseVersion = Schema.String.pipe(
  Schema.refine(
    (value) => /^[0-9A-Za-z][0-9A-Za-z._-]*$/.test(value)
  )
);
var ISRC_PATTERN = /^[A-Z]{2}[A-Z0-9]{3}\d{7}$/;
var isIsrc = (value) => ISRC_PATTERN.test(value);
var canonicalIsrc = (value) => value.replaceAll(/[\s-]/g, "").toUpperCase();
var Isrc = Schema.String.pipe(
  Schema.decodeTo(Schema.String.pipe(Schema.refine(isIsrc)), {
    decode: SchemaGetter.transform(canonicalIsrc),
    encode: SchemaGetter.transform((value) => value)
  })
);
var ISWC_PATTERN = /^T\d{10}$/;
var isIswc = (value) => ISWC_PATTERN.test(value);
var canonicalIswc = (value) => value.replaceAll(/[\s.-]/g, "").toUpperCase();
var Iswc = Schema.String.pipe(
  Schema.decodeTo(Schema.String.pipe(Schema.refine(isIswc)), {
    decode: SchemaGetter.transform(canonicalIswc),
    encode: SchemaGetter.transform((value) => value)
  })
);
var SSH_FINGERPRINT_B64_PATTERN = /^SHA256:([A-Za-z0-9+/]{42}[AEIMQUYcgkosw048])={0,2}$/;
var SSH_FINGERPRINT_HEX_PATTERN = /^(?:sha256:)?([0-9a-f]{64})$/i;
var isSshHostKeyFingerprint = (value) => /^SHA256:[A-Za-z0-9+/]{42}[AEIMQUYcgkosw048]$/.test(value);
var canonicalSshHostKeyFingerprint = (value) => {
  const trimmed = value.trim();
  const b64Match = SSH_FINGERPRINT_B64_PATTERN.exec(trimmed);
  if (b64Match?.[1] !== void 0) {
    return `SHA256:${b64Match[1]}`;
  }
  const hexMatch = SSH_FINGERPRINT_HEX_PATTERN.exec(trimmed);
  const hex = hexMatch?.[1];
  if (hex === void 0) {
    return trimmed;
  }
  const bytes = Array.from(
    { length: 32 },
    (_, index) => Number.parseInt(hex.slice(index * 2, index * 2 + 2), 16)
  );
  const binary = bytes.map((byte) => String.fromCharCode(byte)).join("");
  return `SHA256:${btoa(binary).replace(/=+$/, "")}`;
};
var SshHostKeyFingerprint = Schema.String.pipe(
  Schema.decodeTo(Schema.String.pipe(Schema.refine(isSshHostKeyFingerprint)), {
    decode: SchemaGetter.transform(canonicalSshHostKeyFingerprint),
    encode: SchemaGetter.transform((value) => value)
  })
);
var SshPublicKey = Schema.String.pipe(
  Schema.refine(
    (value) => /^(?:ssh-ed25519|ssh-rsa|ecdsa-sha2-nistp(?:256|384|521)) [A-Za-z0-9+/]+={0,3}(?: [^\r\n]*)?$/.test(
      value
    )
  )
);
var ArtifactHash = Schema.NonEmptyString.pipe(Schema.refine(anyOf()));
var MigrationName = Schema.NonEmptyString.pipe(Schema.refine(anyOf()));
var ObjectKey = Schema.NonEmptyString.pipe(Schema.refine(anyOf()));
var MediaType = Schema.String.pipe(
  Schema.refine(
    (value) => /^[a-z0-9!#$&^_.+-]+\/[a-z0-9!#$&^_.+-]+(?:\s*;.*)?$/i.test(value)
  )
);
var Email = Schema.String.pipe(
  Schema.refine((value) => /^[^\s@]+@[^\s@]+$/.test(value))
);
var Hostname = Schema.String.pipe(
  Schema.refine(
    (value) => /^(?=.{1,253}$)([a-z0-9]([a-z0-9-]{0,61}[a-z0-9])?)(\.[a-z0-9]([a-z0-9-]{0,61}[a-z0-9])?)*$/i.test(
      value
    )
  )
);
var parseHostname = (value) => Schema.is(Hostname)(value) ? value : null;
var IpAddress = Schema.String.pipe(
  Schema.refine(
    (value) => /^[0-9.]{7,15}$/.test(value) || /^[0-9a-fA-F:]{2,39}$/.test(value)
  )
);
var Url = Schema.String.pipe(
  Schema.refine((value) => /^https?:\/\/[^\s/$.?#].[^\s]*$/i.test(value))
);
var KeyThumbprint = Schema.String.pipe(
  Schema.refine((value) => /^[A-Za-z0-9_-]{16}$/.test(value))
);
var PublicKeyJwk = Schema.NonEmptyString.pipe(Schema.refine(anyOf()));
var OriginList = Schema.String.pipe(Schema.refine(anyOf()));

// packages/types/src/object.ts
import groupBy from "lodash/groupBy.js";
function strongEntries(object) {
  return Object.entries(object);
}
function strongKeys(object) {
  return Object.keys(object);
}
function strongValues(object) {
  return Object.values(object);
}
function strongFromEntries(object) {
  return Object.fromEntries(object);
}

// packages/types/src/emptiness.ts
import isEmpty from "lodash/isEmpty.js";
import isNil from "lodash/isNil.js";
var isNonNil = (x) => !isNil(x);

// packages/types/src/paging.ts
import { Schema as Schema2, SchemaGetter as SchemaGetter2 } from "effect";
import isNil2 from "lodash/isNil.js";
var PAGE_DEFAULT_LIMIT = 50;
var PAGE_MAX_LIMIT = 500;
var clampLimit = (raw) => {
  if (isNil2(raw) || !Number.isFinite(raw) || raw <= 0) {
    return PAGE_DEFAULT_LIMIT;
  }
  return Math.min(PAGE_MAX_LIMIT, Math.floor(raw));
};
var PageLimit = Schema2.Number.pipe(
  Schema2.encodeTo(Schema2.String, {
    decode: SchemaGetter2.transform((text) => clampLimit(Number(text))),
    encode: SchemaGetter2.transform((limit) => String(limit))
  })
);
var opaqueCursor = (payload) => Schema2.StringFromBase64Url.pipe(Schema2.decodeTo(Schema2.fromJsonString(payload)));
var PageCursor = Schema2.String.pipe(Schema2.refine(anyOf()));
var pageOf = (item, cursor) => Schema2.Struct({
  items: Schema2.Array(item),
  nextCursor: Schema2.NullOr(cursor)
});
var pageQueryOf = (cursor) => ({
  limit: Schema2.optional(PageLimit),
  cursor: Schema2.optional(cursor)
});

// packages/types/src/time.ts
import { Schema as Schema3, SchemaGetter as SchemaGetter3 } from "effect";
import { parseISO } from "date-fns";
var WRITTEN = /^\d{4}-(?:0[1-9]|1[0-2])-(?:0[1-9]|1\d|2[0-8])T(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d\.\d{3}Z$/u;
var epochMsOf = (iso) => WRITTEN.test(iso) ? Date.parse(iso) : parseISO(iso).getTime();
var isTimestamp = (s) => !Number.isNaN(epochMsOf(s));
var Timestamp = Schema3.String.pipe(Schema3.refine(isTimestamp)).annotate({
  expected: "an ISO 8601 instant"
});
var TimestampFromDate = Schema3.Date.pipe(
  Schema3.encodeTo(Timestamp, {
    decode: SchemaGetter3.transform((iso) => parseISO(iso)),
    encode: SchemaGetter3.transform((date) => timestamp(date))
  })
);
var decodeTimestamp = Schema3.decodeUnknownSync(Timestamp);
var timestamp = (date) => decodeTimestamp(date.toISOString());
var now = () => timestamp(/* @__PURE__ */ new Date());
var toEpochMs = (t) => epochMsOf(t);

// packages/types/src/uuid.ts
import { Schema as Schema4 } from "effect";
import { v7 } from "uuid";
var UUID_PATTERN = /^[0-9a-f]{8}-[0-9a-f]{4}-[1-8][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i;
var isUuidString = (value) => UUID_PATTERN.test(value);
var Uuid = () => Schema4.String.pipe(Schema4.refine(isUuidString));
var BETTER_AUTH_MEMBER_ID_PATTERN = /^[a-zA-Z0-9]{32}$/;
var isMemberIdString = (value) => BETTER_AUTH_MEMBER_ID_PATTERN.test(value) || isUuidString(value);
var MemberId = Schema4.String.pipe(Schema4.refine(isMemberIdString));

// packages/types/src/boolean.ts
import { Schema as Schema5, SchemaGetter as SchemaGetter4 } from "effect";
var BooleanFromInteger = Schema5.Boolean.pipe(
  Schema5.encodeTo(Schema5.Number, {
    // Anything non-zero is true. SQLite will only ever hand back what was
    // written, but a column that predates this codec may hold any integer, and
    // "not zero" is the reading every SQL dialect agrees on.
    decode: SchemaGetter4.transform((value) => value !== 0),
    encode: SchemaGetter4.transform((value) => value ? 1 : 0)
  })
);

// packages/types/src/color.ts
import { Schema as Schema6 } from "effect";
var isHexColor = (value) => /^#[0-9a-f]{6}$/.test(value);
var HexColor = Schema6.String.pipe(Schema6.refine(isHexColor));

// packages/types/src/equal.ts
import equalImpl from "fast-deep-equal";

// packages/types/src/promise.ts
import isNil3 from "lodash/isNil.js";

export {
  BooleanFromInteger,
  anyOf,
  ExternalId,
  Slug,
  Secret,
  ApiToken,
  SecretHash,
  Isrc,
  Iswc,
  SshHostKeyFingerprint,
  SshPublicKey,
  MigrationName,
  ObjectKey,
  MediaType,
  Email,
  Hostname,
  parseHostname,
  Url,
  HexColor,
  strongEntries,
  strongKeys,
  strongValues,
  strongFromEntries,
  isNonNil,
  PAGE_DEFAULT_LIMIT,
  PAGE_MAX_LIMIT,
  opaqueCursor,
  PageCursor,
  pageOf,
  pageQueryOf,
  Timestamp,
  timestamp,
  now,
  toEpochMs,
  Uuid,
  MemberId
};
