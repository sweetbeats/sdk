import { downloadPlaysExportStream, downloadPlaysExportZip, playExportId } from '@sweet.beats/sdk';
import { Result } from 'effect';
import isNil from 'lodash/isNil.js';
import { COMMON_OPTIONS, contextFlagsOf, isSet, textOf, type Command } from './command.ts';
import { resolveContext } from './context.ts';
import { renderFailure } from './failure.ts';
import { copy } from './plays-export.ts';

// `play-exports download <id>`: the file of an export already written. The CSV
// goes to stdout unless a file or the zip is asked for.

export const playExportsDownloadCommand: Command = {
  words: ['play-exports', 'download'],
  summary: 'fetch the file of an airplay log export by its id',
  positionals: [{ name: 'id', required: true }],
  options: {
    station: COMMON_OPTIONS.station,
    token: COMMON_OPTIONS.token,
    origin: COMMON_OPTIONS.origin,
    help: COMMON_OPTIONS.help,
    zip: { type: 'boolean' },
    output: { type: 'string', short: 'o' },
  },
  passthrough: false,
  help: `usage: sweetbeats play-exports download <id> [options] > plays.csv

Writes the CSV of an airplay log export on stdout. The export must be ready:
\`sweetbeats play-exports list\` shows each one's id and status. The station
keeps an export for 7 days. Needs the plays:view scope, or plays:view-own for an
export of the plays of the shows you host.

  --zip                  write the zip the station holds, not the CSV in it
  -o, --output <file>    write to a file; a name ending .zip gets the zip
  --station <slug>       the station (or SWEETBEATS_STATION, or \`sweetbeats use\`)
  --origin <url>         the station's address when it is not <slug>.sweetbeats.studio
  --token <token>        an API token (or SWEETBEATS_TOKEN, or \`sweetbeats login\`)
  -h, --help             show this
`,
  run: async (call, deps) => {
    const [text = ''] = call.positionals;
    const id = Result.try({ try: () => playExportId(text), catch: () => undefined });
    if (Result.isFailure(id)) {
      deps.out.stderr(`sweetbeats: ${text} is not an export id`);
      return 2;
    }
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
    const output = textOf(call, 'output');
    const zipped = isSet(call, 'zip') || (!isNil(output) && output.toLowerCase().endsWith('.zip'));
    const download = zipped ? downloadPlaysExportZip : downloadPlaysExportStream;
    try {
      const stream = await download({ ...config, fetch: deps.fetch }, id.success, {
        signal: deps.signal,
      });
      await (isNil(output) ? copy(stream, deps) : deps.saveFile(output, stream));
      return 0;
    } catch (error) {
      deps.out.stderr(renderFailure(error, { json: false, secrets }));
      return 1;
    }
  },
};
