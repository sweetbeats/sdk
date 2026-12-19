import {
  hostOn,
  stageSuffixed
} from "./chunk-NGMACHLA.js";
import {
  Hostname,
  anyOf
} from "./chunk-6FPMKCD7.js";

// packages/station/src/names.ts
import { Schema } from "effect";
var WorkerScriptName = Schema.NonEmptyString.pipe(
  Schema.refine(anyOf())
);
var D1DatabaseName = Schema.NonEmptyString.pipe(Schema.refine(anyOf()));
var R2BucketName = Schema.NonEmptyString.pipe(Schema.refine(anyOf()));
var QueueName = Schema.NonEmptyString.pipe(Schema.refine(anyOf()));
var AnalyticsDatasetName = Schema.NonEmptyString.pipe(
  Schema.refine(anyOf())
);
var scriptName = Schema.decodeUnknownSync(WorkerScriptName);
var databaseName = Schema.decodeUnknownSync(D1DatabaseName);
var bucketName = Schema.decodeUnknownSync(R2BucketName);
var queueName = Schema.decodeUnknownSync(QueueName);
var datasetName = Schema.decodeUnknownSync(AnalyticsDatasetName);
var hostname = Schema.decodeUnknownSync(Hostname);
var WEBHOOK_QUEUE_PREFIX = "webhooks-";
var RETENTION_QUEUE_PREFIX = "retention-";
var IMPORT_QUEUE_PREFIX = "imports-";
var CORRELATE_QUEUE_PREFIX = "correlate-";
var stationNames = (slug, stage) => {
  const named = (base) => stageSuffixed(base, stage);
  const gateway = scriptName(named(`gateway-${slug}`));
  return {
    database: databaseName(named(`crate-${slug}`)),
    bucket: bucketName(named(`audio-${slug}`)),
    // Live segments' public copy, served from `mediaHostname` with no Worker
    // in front (issue#270). Apart from `bucket`, which holds the library and
    // recordings that must not be public.
    media: bucketName(named(`media-${slug}`)),
    gateway,
    impulse: scriptName(named(`impulse-${slug}`)),
    reverb: scriptName(named(`reverb-${slug}`)),
    console: scriptName(named(`console-${slug}`)),
    // The station's segmentation queue: produced and consumed by the console,
    // one per station because a consumer binds to one script. issue#52.
    segmentQueue: queueName(named(`segments-${slug}`)),
    // Where a segmentation that failed its retries is kept.
    segmentDeadLetters: queueName(named(`segments-${slug}-dlq`)),
    // The webhook dispatcher's wake-up queue — issue#141, same shape as
    // `segmentQueue`: produced and consumed by the console, one per station.
    webhookQueue: queueName(named(`${WEBHOOK_QUEUE_PREFIX}${slug}`)),
    // Retention's own R2 work (issue#278/issue#279): the cron only decides
    // and writes D1, one message per item action, so the R2 gets/puts/deletes
    // never run inside a Cron Trigger's own CPU/subrequest budget.
    retentionQueue: queueName(named(`${RETENTION_QUEUE_PREFIX}${slug}`)),
    retentionDeadLetters: queueName(named(`${RETENTION_QUEUE_PREFIX}${slug}-dlq`)),
    // The import runs the apply endpoint opens: one message per run, consumed
    // by the console. A run can outlast a `waitUntil` (thirty seconds past the
    // response) by minutes, and a queue consumer is given fifteen.
    importQueue: queueName(named(`${IMPORT_QUEUE_PREFIX}${slug}`)),
    // One message per live play, produced by Reverb's delay line after it
    // opens the play and consumed by the console, which asks the platform
    // which recording it is. No dead letters: an answer the platform cannot
    // give is the play left as it is, not a failure to retry.
    correlateQueue: queueName(named(`${CORRELATE_QUEUE_PREFIX}${slug}`)),
    // A station's public host: its slug on the zone, with the stage in the
    // label off production.
    hostname: (zone) => hostOn({ zone, stage }, slug),
    mediaHostname: (zone) => hostOn({ zone, stage }, `media-${slug}`)
  };
};
var stationHostname = (addressing, slug) => stationNames(slug, addressing.stage).hostname(addressing.zone);

export {
  stationHostname
};
