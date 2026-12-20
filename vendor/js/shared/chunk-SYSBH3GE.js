import {
  Timestamp,
  anyOf
} from "./chunk-7CEFB4RL.js";

// packages/aux/src/messages.ts
import { Schema } from "effect";
var AuxEntityName = Schema.NonEmptyString.pipe(Schema.refine(anyOf()));
var AuxValueKey = Schema.NonEmptyString.pipe(Schema.refine(anyOf()));
var AuxEventName = Schema.NonEmptyString.pipe(Schema.refine(anyOf()));
var AuxEventId = Schema.String.pipe(
  Schema.refine((value) => /^\d{16}$/.test(value))
);
var watermarkSchema = Schema.Struct({
  entity: AuxEntityName,
  watermark: Timestamp
});
var watermarksMessageSchema = Schema.Struct({
  type: Schema.Literal("watermarks"),
  watermarks: Schema.Array(watermarkSchema)
});
var valueMessageSchema = Schema.Struct({
  type: Schema.Literal("value"),
  // Which value. A client subscribes to the same socket for all of them and
  // dispatches on this.
  key: AuxValueKey,
  value: Schema.Unknown
});
var eventMessageSchema = Schema.Struct({
  type: Schema.Literal("event"),
  id: AuxEventId,
  at: Timestamp,
  name: AuxEventName,
  data: Schema.Unknown
});
var auxMessageSchema = Schema.Union([
  watermarksMessageSchema,
  valueMessageSchema,
  eventMessageSchema
]);
var decodeAuxMessage = Schema.decodeUnknownOption(auxMessageSchema);

export {
  AuxEventId,
  decodeAuxMessage
};
