import isNil from 'lodash/isNil.js';
import type { Call, Command, Deps } from './command.ts';
import { parseCommand, USAGE } from './args.ts';
import { resolveContext } from './context.ts';
import { sdkRemote } from './remote.ts';
import { runUpload } from './upload-command.ts';

// `tracks upload` has its own argument grammar and its own report (`args.ts`,
// `upload-command.ts`); it is handed the command line whole and the shared
// pieces (who is asking, where output goes) come from `Deps` like any other.

const run = async (call: Call, deps: Deps): Promise<number> => {
  const parsed = parseCommand(call.argv);
  if (parsed.kind === 'help') {
    deps.out.stdout(USAGE.trimEnd());
    return 0;
  }
  if (parsed.kind === 'usage') {
    deps.out.stderr(`sweetbeats: ${parsed.message}\n\n${USAGE.trimEnd()}`);
    return 2;
  }
  const { options } = parsed;
  const resolution = await resolveContext(
    { station: options.station, token: options.token, origin: options.origin },
    deps.env,
    deps.stores,
    deps.clock(),
  );
  // Only a dry run goes without credentials: it uploads nothing.
  if (resolution.kind === 'missing' && !options.dryRun) {
    deps.out.stderr(`sweetbeats: ${resolution.message}`);
    return 2;
  }
  const config =
    resolution.kind === 'resolved' ? { ...resolution.resolved.config, fetch: deps.fetch } : null;
  const { exitCode } = await runUpload(options, {
    files: deps.files,
    remote: isNil(config) ? null : sdkRemote(config),
    station: config?.station ?? null,
    out: deps.out,
    clock: deps.clock,
  });
  return exitCode;
};

export const tracksUploadCommand: Command = {
  words: ['tracks', 'upload'],
  summary: 'upload a folder of audio as library tracks',
  positionals: [],
  options: {},
  passthrough: true,
  help: USAGE,
  run,
};
