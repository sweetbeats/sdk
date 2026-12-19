import { type Addressing, type EncodedAddressing } from '../../station/src/addressing.js';
import { Hostname } from '../../types/src/index.js';
export * from '../../station/src/addressing.js';
export declare const PUBLIC_SERVICE_ZONE: Hostname;
export declare const PUBLIC_SERVICE_ADDRESSING: {
    readonly zone: Hostname;
    readonly stage: "production";
};
export declare const stationWorkerAddressing: (bound: EncodedAddressing | undefined) => Addressing;
