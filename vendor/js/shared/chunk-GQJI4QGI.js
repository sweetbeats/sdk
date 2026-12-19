import {
  stationHostname
} from "./chunk-WXHCIYGR.js";
import {
  Url
} from "./chunk-6FPMKCD7.js";

// packages/routes/src/station-origin.ts
import { Schema } from "effect";
var stationOrigin = (addressing, slug) => Schema.decodeUnknownSync(Url)(`https://${stationHostname(addressing, slug)}`);

export {
  stationOrigin
};
