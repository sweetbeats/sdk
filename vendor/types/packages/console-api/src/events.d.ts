import { ConsoleEventName } from '../../patchbay/src/aux-vocabulary.js';
export declare const EventName: readonly ["play.started", "play.ended", "air.live", "air.backup", "air.off", "airing.started", "airing.ended", "recording.created", "recording.published", "track.ready", "track.failed", "schedule.changed", "show.changed", "playlist.changed", "team.changed"];
export type EventName = ConsoleEventName;
export declare const EVENT_PERMISSION: {
    readonly 'play.started': {
        readonly plays: readonly ["view"];
    };
    readonly 'play.ended': {
        readonly plays: readonly ["view"];
    };
    readonly 'air.live': {
        readonly station: readonly ["view"];
    };
    readonly 'air.backup': {
        readonly station: readonly ["view"];
    };
    readonly 'air.off': {
        readonly station: readonly ["view"];
    };
    readonly 'airing.started': {
        readonly show: readonly ["view"];
    };
    readonly 'airing.ended': {
        readonly show: readonly ["view"];
    };
    readonly 'recording.created': {
        readonly tape: readonly ["view"];
    };
    readonly 'recording.published': {
        readonly tape: readonly ["view"];
    };
    readonly 'track.ready': {
        readonly library: readonly ["view"];
    };
    readonly 'track.failed': {
        readonly library: readonly ["view"];
    };
    readonly 'schedule.changed': {
        readonly schedule: readonly ["view"];
    };
    readonly 'show.changed': {
        readonly show: readonly ["view"];
    };
    readonly 'playlist.changed': {
        readonly playlist: readonly ["view"];
    };
    readonly 'team.changed': {
        readonly team: readonly ["view"];
    };
};
export declare const EventsCloseCode: {
    readonly unauthorized: 4401;
    readonly forbidden: 4403;
};
