import { AuxEventId } from '../../aux/src/messages.js';
import { Timestamp, Url, Uuid } from '../../types/src/index.js';
import { Schema } from 'effect';
export declare const webhookSchema: Schema.Struct<{
    readonly createdAt: Schema.refine<Timestamp, Schema.String>;
    readonly updatedAt: Schema.refine<Timestamp, Schema.String>;
    readonly deletedAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<Timestamp, Schema.String>>>;
    readonly id: Schema.refine<Uuid<Webhook>, Schema.String>;
    readonly url: Schema.refine<Url, Schema.String>;
    readonly events: Schema.$Array<Schema.Literals<readonly ["play.started", "play.ended", "air.live", "air.backup", "air.off", "airing.started", "airing.ended", "recording.created", "recording.published", "track.ready", "track.failed", "schedule.changed", "show.changed", "playlist.changed", "team.changed"]>>;
    readonly enabled: Schema.Boolean;
    readonly description: Schema.optionalKey<Schema.NullishOr<Schema.String>>;
    readonly consecutiveFailures: Schema.Number;
    readonly disabledAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<Timestamp, Schema.String>>>;
}>;
export interface Webhook extends Schema.Struct.Type<typeof webhookSchema.fields> {
}
export declare const WebhookDeliveryStatus: readonly ['pending', 'delivered', 'failed'];
export type WebhookDeliveryStatus = (typeof WebhookDeliveryStatus)[number];
export declare const WEBHOOK_TEST_EVENT = "test";
export type WebhookTestEventId = string & {
    _webhookTestEventIdBrand: 'WebhookTestEventId';
};
export declare const WebhookTestEventId: Schema.refine<WebhookTestEventId, Schema.String>;
export type UnrecognisedEventName = string & {
    _unrecognisedEventNameBrand: 'UnrecognisedEventName';
};
export declare const webhookDeliverySchema: Schema.Struct<{
    readonly id: Schema.refine<Uuid<WebhookDelivery>, Schema.String>;
    readonly webhookId: Schema.refine<Uuid<Webhook>, Schema.String>;
    readonly eventId: Schema.Union<readonly [Schema.refine<AuxEventId, Schema.String>, Schema.refine<WebhookTestEventId, Schema.String>]>;
    readonly eventName: Schema.Union<readonly [Schema.Literals<readonly ["play.started", "play.ended", "air.live", "air.backup", "air.off", "airing.started", "airing.ended", "recording.created", "recording.published", "track.ready", "track.failed", "schedule.changed", "show.changed", "playlist.changed", "team.changed"]>, Schema.Literal<"test">, Schema.refine<UnrecognisedEventName, Schema.String>]>;
    readonly eventBody: Schema.String;
    readonly attempt: Schema.Number;
    readonly status: Schema.Literals<readonly ["pending", "delivered", "failed"]>;
    readonly responseStatus: Schema.optionalKey<Schema.NullishOr<Schema.Number>>;
    readonly error: Schema.optionalKey<Schema.NullishOr<Schema.String>>;
    readonly nextAttemptAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<Timestamp, Schema.String>>>;
    readonly deliveredAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<Timestamp, Schema.String>>>;
    readonly createdAt: Schema.refine<Timestamp, Schema.String>;
}>;
export interface WebhookDelivery extends Schema.Struct.Type<typeof webhookDeliverySchema.fields> {
}
