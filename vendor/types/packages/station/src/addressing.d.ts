import { type Hostname } from '../../types/src/index.js';
import { Schema } from 'effect';
import { type Stage } from './stage.js';
export type Addressing = {
    readonly zone: Hostname;
    readonly stage: Stage;
};
export type EncodedAddressing = string & {
    _encodedAddressingBrand: 'EncodedAddressing';
};
export declare const parseAddressing: (value: string) => Addressing | null;
export declare const EncodedAddressing: Schema.refine<EncodedAddressing, Schema.String>;
export declare const encodeAddressing: (addressing: Addressing) => EncodedAddressing;
export declare const addressingOf: (encoded: EncodedAddressing) => Addressing;
export declare const PLATFORM_SCRIPTS: readonly ['waveguide', 'dev', 'site', 'status'];
export type PlatformScript = (typeof PLATFORM_SCRIPTS)[number];
export declare const hostOn: (addressing: Addressing, label: string) => Hostname;
export declare const platformHost: (addressing: Addressing, script: PlatformScript) => Hostname;
export declare const mailDomain: (addressing: Addressing) => Hostname;
