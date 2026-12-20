import {
  PRODUCTION_STAGE
} from "./chunk-QBDRDY2J.js";
import {
  Hostname
} from "./chunk-7CEFB4RL.js";

// packages/routes/src/zone.ts
import { Schema } from "effect";
var PUBLIC_SERVICE_ZONE = Schema.decodeUnknownSync(Hostname)("sweetbeats.studio");
var PUBLIC_SERVICE_ADDRESSING = {
  zone: PUBLIC_SERVICE_ZONE,
  stage: PRODUCTION_STAGE
};

export {
  PUBLIC_SERVICE_ADDRESSING
};
