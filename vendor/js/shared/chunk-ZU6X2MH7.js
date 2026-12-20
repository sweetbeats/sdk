import {
  stationHostname
} from "./chunk-STG5QUVA.js";
import {
  Url
} from "./chunk-7CEFB4RL.js";

// packages/routes/src/station-origin.ts
import { Schema } from "effect";
var stationOrigin = (addressing, slug) => Schema.decodeUnknownSync(Url)(`https://${stationHostname(addressing, slug)}`);

export {
  stationOrigin
};
