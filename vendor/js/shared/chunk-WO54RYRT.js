import {
  stationHostname
} from "./chunk-MX5TJ2ZR.js";
import {
  Url
} from "./chunk-F23KRVOZ.js";

// packages/routes/src/station-origin.ts
import { Schema } from "effect";
var stationOrigin = (addressing, slug) => Schema.decodeUnknownSync(Url)(`https://${stationHostname(addressing, slug)}`);

export {
  stationOrigin
};
