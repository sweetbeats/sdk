import { chmodSync } from 'node:fs';
import { build, type Metafile, type Plugin } from 'esbuild';

// How a published package is bundled, in this repository and in the public
// mirror alike. `plugins` is where the mirror says how to find the modules it
// carries under `vendor/`.

// lodash is CommonJS, and esbuild's ESM output has no `require` of its own for
// a CommonJS module to reach Node's built-ins through, so the application's
// bundle is given one (`containers/transducer/bundle.ts` does the same).
const APPLICATION_BANNER =
  "import { createRequire } from 'node:module'; const require = createRequire(import.meta.url);";

export type BundleInput = {
  readonly kind: 'library' | 'application';
  readonly entry: string;
  readonly outfile: string;
  readonly plugins?: readonly Plugin[];
};

export const bundle = async (input: BundleInput): Promise<Metafile> => {
  const entryPoints = [input.entry];
  const plugins = [...(input.plugins ?? [])];
  const common = {
    outfile: input.outfile,
    bundle: true,
    format: 'esm',
    legalComments: 'none',
    metafile: true,
    logLevel: 'warning',
  } as const;
  if (input.kind === 'application') {
    const result = await build({
      ...common,
      entryPoints,
      plugins,
      platform: 'node',
      target: 'node22',
      banner: { js: APPLICATION_BANNER },
    });
    chmodSync(input.outfile, 0o755);
    return result.metafile;
  }
  const result = await build({
    ...common,
    entryPoints,
    plugins,
    // Neutral, so nothing Node-shaped is assumed: the output runs on Node, Bun,
    // Deno, Workers and in a browser. `effect` stays the consumer's.
    platform: 'neutral',
    target: 'es2022',
    mainFields: ['module', 'main'],
    conditions: ['import'],
    external: ['effect', 'effect/*'],
  });
  return result.metafile;
};
