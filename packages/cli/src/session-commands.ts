import { StationSlug } from '@sweet.beats/db';
import { PUBLIC_SERVICE_ADDRESSING, stationOrigin } from '@sweet.beats/routes';
import { createClient } from '@sweet.beats/sdk';
import { isNonNil, strongEntries, Url } from '@sweet.beats/types';
import { Result, Schema } from 'effect';
import isNil from 'lodash/isNil.js';
import {
  COMMON_HELP,
  COMMON_OPTIONS,
  contextFlagsOf,
  isSet,
  textOf,
  type Command,
} from './command.ts';
import { decodeToken, resolveContext, resolveTarget } from './context.ts';
import { runDeviceLogin } from './device-login.ts';
import { renderFailure } from './failure.ts';
import { revokeLogin } from './oauth-revoke.ts';
import { renderBlock, renderJson } from './render.ts';

// The commands that are about the CLI's own state rather than an operation of
// the API: which station is current, and which credential to present to it.

const decodeStation = Schema.decodeUnknownResult(StationSlug);
const decodeOrigin = Schema.decodeUnknownResult(Url);

export const useCommand: Command = {
  words: ['use'],
  summary: 'set the current station, or show it',
  positionals: [{ name: 'station', required: false }],
  options: { origin: COMMON_OPTIONS.origin, help: COMMON_OPTIONS.help },
  passthrough: false,
  help: `usage: sweetbeats use [station] [--origin <url>]

Sets the station every other command talks to, in the configuration file. With
no argument, prints the current one. --origin names the station's address when
it is not <slug>.sweetbeats.studio (a local station), and is kept with it.

  --origin <url>     the station's address
  -h, --help         show this
`,
  run: async (call, deps) => {
    const [named] = call.positionals;
    if (isNil(named)) {
      const { station } = await deps.stores.config.get();
      if (isNil(station)) {
        deps.out.stderr('sweetbeats: no station is set; run: sweetbeats use <station>');
        return 1;
      }
      deps.out.stdout(station);
      return 0;
    }
    const station = decodeStation(named);
    if (Result.isFailure(station)) {
      deps.out.stderr(`sweetbeats: ${named} is not a station slug: ${station.failure.message}`);
      return 2;
    }
    const originText = textOf(call, 'origin');
    const origin = isNil(originText) ? undefined : decodeOrigin(originText);
    if (isNonNil(origin) && Result.isFailure(origin)) {
      deps.out.stderr(`sweetbeats: the origin is not a URL: ${origin.failure.message}`);
      return 2;
    }
    // Read first: a file that does not decode is reported, not written over.
    await deps.stores.config.get();
    await deps.stores.config.set({
      station: station.success,
      ...(isNil(origin) ? {} : { origin: origin.success }),
    });
    deps.out.stdout(`now using ${station.success}`);
    return 0;
  },
};

export const loginCommand: Command = {
  words: ['login'],
  summary: 'sign in to a station, or store an API token for it',
  positionals: [],
  options: { ...COMMON_OPTIONS, scope: { type: 'string', multiple: true } },
  passthrough: false,
  help: `usage: sweetbeats login [--station <slug>] [--scope <resource:verb> ...]
       sweetbeats login --token <token> [--station <slug>]

With no token, signs in through the browser. It prints an address and a code;
open the address, sign in if it asks, check that the code matches, and approve.
The station then gives this program a login that lasts thirty days and renews
itself while you use it. The prompts go to stderr.

--scope names what the login may do, each as <resource>:<verb> (plays:view,
library:upload). The login can never do more than your role allows. With no
--scope it may read everything your role can read, and upload and tag tracks.
Other commands need their scope named, for example --scope show:edit.

With --token, checks the token with one call to the station, then stores it for
that station in the credentials file (readable by you alone). Mint a token
under Settings, Tokens, in the station's console.

${COMMON_HELP}
  --scope <scope>    what the login may do (repeat it, or separate with commas)
`,
  run: async (call, deps) => {
    const json = isSet(call, 'json');
    const flags = contextFlagsOf(call);
    const text = flags.token ?? deps.env['SWEETBEATS_TOKEN'];
    if (isNil(text)) {
      return runDeviceLogin(call, deps);
    }
    const token = decodeToken(text);
    if (Result.isFailure(token)) {
      deps.out.stderr(`sweetbeats: ${token.failure}`);
      return 2;
    }
    const resolution = await resolveContext(
      { ...flags, token: text },
      deps.env,
      deps.stores,
      deps.clock(),
    );
    if (resolution.kind === 'missing') {
      deps.out.stderr(`sweetbeats: ${resolution.message}`);
      return 2;
    }
    const { config, secrets } = resolution.resolved;
    try {
      const viewer = await createClient({ ...config, fetch: deps.fetch }).viewer.me();
      await deps.stores.credentials.put(config.station, {
        kind: 'api-token',
        token: token.success,
      });
      deps.out.stdout(
        json
          ? renderJson({ station: config.station, name: viewer.name, email: viewer.email })
          : `logged in to ${config.station} as ${viewer.name} <${viewer.email}>`,
      );
      return 0;
    } catch (error) {
      deps.out.stderr(renderFailure(error, { json, secrets }));
      return 1;
    }
  },
};

export const logoutCommand: Command = {
  words: ['logout'],
  summary: 'sign out of a station, ending the login there',
  positionals: [],
  options: {
    station: COMMON_OPTIONS.station,
    origin: COMMON_OPTIONS.origin,
    help: COMMON_OPTIONS.help,
  },
  passthrough: false,
  help: `usage: sweetbeats logout [--station <slug>] [--origin <url>]

Ends a login made with \`sweetbeats login\`: the station is told to revoke it,
so a copy of the credential file stops working at once, and then the credential
is removed from this computer. Your other logins (another computer's) are not
affected. If the station cannot be reached, the credential is still removed, the
output says the station was not told, and the login can be ended under Settings,
Installed apps, in the station's console.

For an API token, only the stored copy is removed: the token itself stays valid
until you revoke it in the console.

  --station <slug>   the station (or SWEETBEATS_STATION, or \`sweetbeats use\`)
  --origin <url>     the station's address when it is not <slug>.sweetbeats.studio
  -h, --help         show this
`,
  run: async (call, deps) => {
    const target = await resolveTarget(contextFlagsOf(call), deps.env, deps.stores.config);
    if (Result.isFailure(target)) {
      deps.out.stderr(`sweetbeats: ${target.failure}`);
      return 2;
    }
    const { station } = target.success;
    const stored = await deps.stores.credentials.get(station);
    const told =
      stored?.kind === 'oauth'
        ? await revokeLogin(
            deps,
            target.success.origin ?? stationOrigin(PUBLIC_SERVICE_ADDRESSING, station),
            stored,
          )
        : null;
    const removed = await deps.stores.credentials.remove(station);
    if (!removed) {
      deps.out.stdout(`no stored credential for ${station}`);
      return 0;
    }
    deps.out.stdout(
      told?.kind === 'not-told'
        ? `logged out of ${station}, but the station was not told (${told.reason}). The login stays valid there until it expires; end it under Settings, Installed apps, in the console`
        : `logged out of ${station}`,
    );
    return 0;
  },
};

export const whoamiCommand: Command = {
  words: ['whoami'],
  summary: 'show who the credential is, and what it may do',
  positionals: [],
  options: COMMON_OPTIONS,
  passthrough: false,
  help: `usage: sweetbeats whoami [options]

Asks the station who the credential belongs to, the role it holds, and the
scopes (a list of verbs for each resource) that role grants.

${COMMON_HELP}
`,
  run: async (call, deps) => {
    const json = isSet(call, 'json');
    const resolution = await resolveContext(
      contextFlagsOf(call),
      deps.env,
      deps.stores,
      deps.clock(),
    );
    if (resolution.kind === 'missing') {
      deps.out.stderr(`sweetbeats: ${resolution.message}`);
      return 2;
    }
    const { config, secrets } = resolution.resolved;
    try {
      const viewer = await createClient({ ...config, fetch: deps.fetch }).viewer.me();
      if (json) {
        deps.out.stdout(renderJson(viewer));
        return 0;
      }
      const scopes = strongEntries(viewer.grant).map(
        ([resource, verbs]) => `  ${resource}: ${verbs.join(', ')}`,
      );
      deps.out.stdout(
        [
          renderBlock({
            station: config.station,
            name: viewer.name,
            email: viewer.email,
            role: viewer.role,
            id: viewer.id,
            platform: viewer.platform,
          }),
          'scopes:',
          ...scopes,
        ].join('\n'),
      );
      return 0;
    } catch (error) {
      deps.out.stderr(renderFailure(error, { json, secrets }));
      return 1;
    }
  },
};
