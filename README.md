# sweet.beats.studio packages

The source of three npm packages for [sweet.beats.studio](https://sweetbeats.studio), an internet radio host:

- [`@sweet.beats/sdk`](packages/sdk): a typed client for the station API.
- [`@sweet.beats/cli`](packages/cli): command-line tools for a station.
- [`@sweet.beats/webhooks`](packages/webhooks): signs and verifies webhooks.

Documentation: [dev.sweetbeats.studio](https://dev.sweetbeats.studio).

## How a release is built

GitHub Actions builds every release from a tag in this repository and stages it to npm. npm records the commit and the workflow run as the package's provenance. A maintainer approves each version before it is public.

`vendor/` holds the parts of sweet.beats.studio's private packages that these three use, bundled.

## Build it yourself

Node 26 and pnpm 12:

```bash
pnpm install --frozen-lockfile
pnpm build
```

## Changes

This repository is generated from sweet.beats.studio's own, one commit per release. A change made here is overwritten by the next release.
