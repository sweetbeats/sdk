# @sweet.beats/sdk

A typed client for the [sweet.beats.studio](https://sweetbeats.studio) station API. It runs on Node, Bun,
Deno, Cloudflare Workers and in browsers.

Documentation and examples: [Using the SDK](https://dev.sweetbeats.studio/guides/using-the-sdk) · [API reference](https://dev.sweetbeats.studio/reference).

```sh
pnpm add @sweet.beats/sdk effect@4.0.0-rc.112
```

`effect` is a peer dependency. Install the exact version above. Two copies of
a release candidate in one program do not work together.

```ts
import { apiToken, createClient, stationSlug } from '@sweet.beats/sdk';

const client = createClient({ station: stationSlug('my-station'), token: apiToken('sbk_...') });
const page = await client.library.tracks({ query: { fields: ['title'] } });
console.log(page.items.map((track) => track.title));
```

A list call returns rows with only the fields you name, plus `id`. A rejected
call carries the contract's own error, so `error instanceof NotFound` works.
`paginate` walks every page. `SweetBeats.layer` is the same client as an Effect
service.

The types use the web globals `fetch`, `Headers` and `Blob`. Set `lib` to
include `dom`, or install `@types/node`.
