import {
  StationSlug
} from "../shared/chunk-H3SDCSBH.js";
import {
  stationOrigin
} from "../shared/chunk-ZU6X2MH7.js";
import "../shared/chunk-STG5QUVA.js";
import {
  PUBLIC_SERVICE_ADDRESSING
} from "../shared/chunk-PFEPN7MJ.js";
import "../shared/chunk-QBDRDY2J.js";
import "../shared/chunk-SYSBH3GE.js";
import {
  ExternalId
} from "../shared/chunk-7CEFB4RL.js";

// packages/routes/src/brand.routes.ts
var BRAND_PREFIX = "/brand";
var BrandRoutes = {
  // One per kind (`logo`, `favicon`, `share`): `PUT` uploads, `DELETE` removes.
  // Under the API's prefix so the session, the rate limit and the read-only gate
  // apply; native, because the body is an image.
  upload: "/api/v1/station/brand/:kind",
  asset: `${BRAND_PREFIX}/:file`
};

// packages/routes/src/cli.routes.ts
import { Schema } from "effect";
var CLI_OAUTH_CLIENT_ID = Schema.decodeUnknownSync(ExternalId("oauthClient"))(
  "sweetbeats-cli"
);
var DeviceRoutes = {
  // A page of the console app: the member opens it in a browser.
  verification: "/device",
  // The authorization server's own endpoints, which the CLI calls.
  code: "/api/auth/device/code",
  token: "/api/auth/oauth2/token",
  // RFC 7009. A public client revokes its own token with its client id alone.
  revoke: "/api/auth/oauth2/revoke"
};
var DEVICE_CODE_GRANT_TYPE = "urn:ietf:params:oauth:grant-type:device_code";
var CLI_DEFAULT_SCOPES = [
  "station:view",
  "team:view",
  "roles:view",
  "show:view",
  "schedule:view",
  "playlist:view",
  "library:view",
  "library:upload",
  "library:tag",
  "library:manage-own",
  "tape:view",
  "tape:view-own",
  "plays:view",
  "plays:view-own",
  "listeners:view-live",
  "reports:view",
  "token:view",
  "audit:view",
  "audit:view-own",
  "webhook:view",
  "retention:view"
];
var OFFLINE_ACCESS_SCOPE = "offline_access";

// packages/routes/src/console-api.routes.ts
var SecretMintingRoutes = [
  "/api/v1/tokens",
  "/api/v1/tokens/:tokenId/rotate",
  "/api/v1/source-key",
  "/api/v1/source-key/browser",
  "/api/v1/source-key/:memberId/regenerate",
  "/api/v1/webhooks",
  "/api/v1/webhooks/:webhookId/rotate-secret",
  "/api/v1/apps",
  // A URL that is itself the credential: whoever holds it is let in, for as
  // long as it lasts. issue#432.
  "/api/v1/billing/portal",
  "/api/v1/recordings/:tapeSlug/preview-url",
  "/api/v1/team/invitations/:invitationId/resend"
];
var escapeSegment = (segment) => segment.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
var routePattern = (route) => new RegExp(
  `^${route.split("/").map((segment) => segment.startsWith(":") ? "[^/]+" : escapeSegment(segment)).join("/")}/?$`
);
var SECRET_MINTING_PATTERNS = SecretMintingRoutes.map(routePattern);

// packages/routes/src/developers.routes.ts
import { Schema as Schema2 } from "effect";
var DEV_PORTAL_OAUTH_CLIENT_ID = Schema2.decodeUnknownSync(ExternalId("oauthClient"))(
  "dev-portal"
);
var SANDBOX_STATION_SLUG = Schema2.decodeUnknownSync(StationSlug)("try-me");

// packages/routes/src/discoverability.ts
import isEmpty from "lodash/isEmpty.js";

// packages/routes/src/embed.routes.ts
import isNil from "lodash/isNil.js";

// packages/routes/src/parameterize-path.ts
import isNil2 from "lodash/isNil.js";

// packages/routes/src/posthog-proxy.routes.ts
import isNil3 from "lodash/isNil.js";

// packages/routes/src/site.routes.ts
import { Schema as Schema3 } from "effect";

// packages/routes/src/station-hint.ts
import { Option, Schema as Schema4 } from "effect";
var STATION_HINT_MAX_AGE_SECONDS = 7 * 24 * 60 * 60;
var decodeSlug = Schema4.decodeUnknownOption(StationSlug);

// packages/routes/src/support.routes.ts
import { Schema as Schema5 } from "effect";
export {
  CLI_DEFAULT_SCOPES,
  CLI_OAUTH_CLIENT_ID,
  DEVICE_CODE_GRANT_TYPE,
  DeviceRoutes,
  OFFLINE_ACCESS_SCOPE,
  PUBLIC_SERVICE_ADDRESSING,
  stationOrigin
};
