# @sweet.beats/webhooks

Sign and verify [sweet.beats.studio](https://sweetbeats.studio) webhooks. It follows the Standard Webhooks
scheme and uses only WebCrypto, so it runs on Node, Bun, Deno, Cloudflare
Workers and in browsers.

Documentation: [Verifying webhook signatures](https://dev.sweetbeats.studio/guides/verifying-webhook-signatures) · [Developer docs](https://dev.sweetbeats.studio).

```sh
pnpm add @sweet.beats/webhooks effect@4.0.0-rc.112
```

`effect` is a peer dependency. Install the exact version above.

```ts
import { verifyWebhook } from '@sweet.beats/webhooks';

const ok = await verifyWebhook(request.headers, await request.text(), secret);
if (!ok) {
  return new Response('bad signature', { status: 400 });
}
```

`secret` is the `whsec_` value shown when the webhook was created. Read the
body as text before parsing it: the signature covers the raw bytes.
`signWebhook` makes the same headers, for testing a receiver.
