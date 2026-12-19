import { spawnSync } from 'node:child_process';
import { existsSync, mkdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { dirname, join, posix } from 'node:path';
import { fileURLToPath } from 'node:url';
import type { Plugin } from 'esbuild';
import { bundle } from './bundle.ts';
import {
  declarationFile,
  isRelative,
  relativeSpecifier,
  rewriteSpecifiers,
  specifiersOf,
} from './specifiers.ts';

// `node scripts/build.ts <sdk|webhooks|cli>` — builds that package in place, in
// `packages/<name>/`, ready to publish from there.
//
// The package's own source is in `packages/<name>/src`. What it imports from
// sweet.beats.studio's private packages is in `vendor/`: bundled JavaScript
// under `vendor/js`, declarations under `vendor/types`, and `modules.json`
// saying which file answers which import.

const root = fileURLToPath(new URL('..', import.meta.url));
const VENDOR_TYPES = 'vendor/types/';

type Module = {
  // A file to bundle for this import, or `null` when only types are used.
  readonly js: string | null;
  // The source file its declaration was emitted from, repo-relative, or `null`
  // when no library imports it.
  readonly types: string | null;
};

const readJson = (path: string) => JSON.parse(readFileSync(join(root, path), 'utf8'));

const modules: Readonly<Record<string, Module>> = readJson('vendor/modules.json');

const [name] = process.argv.slice(2);
if (name === undefined || !/^[a-z]+$/.test(name) || !existsSync(join(root, 'packages', name))) {
  throw new Error('usage: build.ts <sdk|webhooks|cli>');
}
const dir = `packages/${name}`;
const manifest: { readonly bin?: Readonly<Record<string, string>> } = readJson(
  `${dir}/package.json`,
);
const [bin] = Object.values(manifest.bin ?? {});
const entry = `${dir}/src/${bin === undefined ? 'index' : 'main'}.ts`;

const vendored: Plugin = {
  name: 'vendored',
  setup: (build) => {
    build.onResolve({ filter: /^@sweet\.beats\// }, ({ path }) => {
      const js = modules[path]?.js;
      return typeof js === 'string'
        ? { path: join(root, js) }
        : { errors: [{ text: `vendor/modules.json has no code for ${path}` }] };
    });
  },
};

// The declaration of a source file: emitted just now for the package's own,
// vendored for the rest.
const declarations = (types: string): void => {
  const scratch = join(root, dir, '.tsc');
  mkdirSync(scratch, { recursive: true });
  const config = join(scratch, 'tsconfig.json');
  const paths = Object.fromEntries(
    Object.entries(modules).flatMap(([specifier, module]) =>
      module.types === null
        ? []
        : [[specifier, [join(root, VENDOR_TYPES, declarationFile(module.types))]]],
    ),
  );
  writeFileSync(
    config,
    JSON.stringify({
      extends: join(root, 'tsconfig.json'),
      compilerOptions: {
        declaration: true,
        emitDeclarationOnly: true,
        noEmit: false,
        rootDir: root,
        outDir: join(scratch, 'out'),
        paths,
      },
      files: [join(root, entry), join(root, VENDOR_TYPES, 'packages/types/src/declarations.d.ts')],
    }),
  );
  const tsc = spawnSync(
    join(root, 'node_modules/.bin/tsc'),
    ['-p', config, '--stableTypeOrdering'],
    {
      encoding: 'utf8',
    },
  );
  if (tsc.status !== 0) {
    throw new Error(`tsc failed to emit declarations:\n${tsc.stdout}${tsc.stderr}`);
  }

  const resolve = (source: string, specifier: string): string | null => {
    if (!isRelative(specifier)) {
      return modules[specifier]?.types ?? null;
    }
    const target = posix
      .join(posix.dirname(source), specifier)
      .replace(/(?:\.d)?\.(?:js|ts)$/, '.ts');
    return target.startsWith(VENDOR_TYPES) ? target.slice(VENDOR_TYPES.length) : target;
  };
  const seen = new Set<string>();
  const visit = (source: string): void => {
    if (seen.has(source)) {
      return;
    }
    seen.add(source);
    const file = declarationFile(source);
    const emitted = join(scratch, 'out', file);
    const text = readFileSync(
      existsSync(emitted) ? emitted : join(root, VENDOR_TYPES, file),
      'utf8',
    );
    const out = join(types, file);
    mkdirSync(dirname(out), { recursive: true });
    writeFileSync(
      out,
      rewriteSpecifiers(text, (specifier) => {
        const target = resolve(source, specifier);
        return target === null ? null : relativeSpecifier(source, target);
      }),
    );
    specifiersOf(text).forEach((specifier) => {
      const target = resolve(source, specifier);
      if (target !== null) {
        visit(target);
      }
    });
  };
  visit(entry);
  rmSync(scratch, { recursive: true, force: true });
};

if (bin === undefined) {
  const types = join(root, dir, 'types');
  rmSync(types, { recursive: true, force: true });
  await bundle({
    kind: 'library',
    entry: join(root, entry),
    outfile: join(root, dir, 'index.js'),
    plugins: [vendored],
  });
  declarations(types);
} else {
  await bundle({
    kind: 'application',
    entry: join(root, entry),
    outfile: join(root, dir, bin),
    plugins: [vendored],
  });
}
process.stdout.write(`built ${dir}\n`);
