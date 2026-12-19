import { Url } from '../../types/src/index.js';
import type { Addressing } from './zone.js';
import type { StationSlug } from '../../db/src/index.js';
export declare const stationOrigin: (addressing: Addressing, slug: StationSlug) => Url;
export declare const typedStationSlug: (input: string, addressing: Addressing) => string;
