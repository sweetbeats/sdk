import {
  parseHostname
} from "./chunk-7CEFB4RL.js";

// packages/station/src/stage.ts
var Stage = ["production", "test"];
var PRODUCTION_STAGE = "production";
var isStage = (value) => Stage.some((stage) => stage === value);
var nonProductionStages = Stage.filter(
  (stage) => stage !== PRODUCTION_STAGE
);
var stageSuffixOf = (stage) => stage === PRODUCTION_STAGE ? "" : `-${stage}`;
var stageSuffixed = (base, stage) => `${base}${stageSuffixOf(stage)}`;

// packages/station/src/addressing.ts
import { Schema } from "effect";
var SEPARATOR = ":";
var parseAddressing = (value) => {
  const at = value.indexOf(SEPARATOR);
  if (at === -1) {
    const zone2 = parseHostname(value);
    return zone2 === null ? null : { zone: zone2, stage: PRODUCTION_STAGE };
  }
  const stage = value.slice(0, at);
  const zone = parseHostname(value.slice(at + 1));
  return isStage(stage) && stage !== PRODUCTION_STAGE && zone !== null ? { zone, stage } : null;
};
var EncodedAddressing = Schema.String.pipe(
  Schema.refine((value) => parseAddressing(value) !== null)
);
var decodeEncoded = Schema.decodeUnknownSync(EncodedAddressing);
var PLATFORM_SCRIPTS = ["waveguide", "dev", "site", "status"];
var decodeHostname = (value) => {
  const parsed = parseHostname(value);
  if (parsed === null) {
    throw new Error(`${value} is not a hostname`);
  }
  return parsed;
};
var hostOn = (addressing, label) => decodeHostname(`${stageSuffixed(label, addressing.stage)}.${addressing.zone}`);

export {
  PRODUCTION_STAGE,
  nonProductionStages,
  stageSuffixed,
  PLATFORM_SCRIPTS,
  hostOn
};
