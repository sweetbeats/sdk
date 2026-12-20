import type { AuxVocabularyGuards } from '../../aux/src/index.js';
import { ConsoleAuxEntity, ConsoleEventName, StationSlug } from '../../db/src/index.js';
import { PROCESSING_KEY_PREFIX } from './processing.js';
import { ROTATION_KEY_PREFIX } from './rotation.js';
export { ConsoleAuxEntity, ConsoleEventName } from '../../db/src/index.js';
export declare const ConsoleAuxKey: readonly ['storage', 'health', 'usage', 'listening', 'billedStorage', 'audience', 'plan', 'import', 'listeners'];
export type ConsoleAuxKey = (typeof ConsoleAuxKey)[number];
export declare const PlatformAuxEntity: readonly ['station', 'release', 'scheduledUpgrade', 'health', 'tier', 'waitlist', 'subscription', 'alerts', 'alertSettings', 'incidents', 'inboxThread', 'inboxMessage', 'bugReport', 'signupSettings', 'billingState', 'nonProfitClaim'];
export type PlatformAuxEntity = (typeof PlatformAuxEntity)[number];
export declare const DEPLOY_PROGRESS_KEY_PREFIX = "deploy-progress:";
export type PlatformAuxKey = `${typeof DEPLOY_PROGRESS_KEY_PREFIX}${StationSlug}` | `${typeof PROCESSING_KEY_PREFIX}${StationSlug}` | `${typeof ROTATION_KEY_PREFIX}${StationSlug}`;
export type ConsoleAuxVocabulary = {
    readonly entity: ConsoleAuxEntity;
    readonly key: ConsoleAuxKey;
    readonly event: ConsoleEventName;
};
export declare const CONSOLE_AUX_INSTANCE = "station";
export declare const PLATFORM_AUX_INSTANCE = "waveguide";
export type PlatformAuxVocabulary = {
    readonly entity: PlatformAuxEntity;
    readonly key: PlatformAuxKey;
    readonly event: never;
};
export declare const consoleAuxVocabulary: AuxVocabularyGuards<ConsoleAuxVocabulary>;
export declare const platformAuxVocabulary: AuxVocabularyGuards<PlatformAuxVocabulary>;
