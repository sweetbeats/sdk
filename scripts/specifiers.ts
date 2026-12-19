import { posix } from 'node:path';

// Module specifiers in emitted declarations, and where they have to point for a
// consumer outside the workspace.
//
// tsc writes a workspace import as the bare `@sweet.beats/<pkg>[/<subpath>]`
// and a sibling as `./x.ts`. Neither resolves from an installed package: there
// is no `@sweet.beats/<pkg>` beside it, and `./x.ts` names a file that is not
// shipped. Each is rewritten to a relative `./x.js`, the one spelling that
// resolves to `x.d.ts` under both `moduleResolution: bundler` and `node16` /
// `nodenext` (the latter refuses an extensionless or `.ts` relative path).
//
// This directory is copied into the public mirror and runs there, so nothing in
// it may import a workspace package.

// `packages/x/src/a.ts` is declared in `packages/x/src/a.d.ts`.
export const declarationFile = (sourceFile: string): string =>
  sourceFile.replace(/\.(?:ts|tsx|mts|cts)$/, '.d.ts');

// The specifier a declaration at `fromFile` writes for the declaration of
// `toSource`. Both are repo-relative; `toSource` is the `.ts` file.
export const relativeSpecifier = (fromFile: string, toSource: string): string => {
  const relative = posix
    .relative(posix.dirname(fromFile), toSource)
    .replace(/\.(?:ts|tsx)$/, '.js');
  return relative.startsWith('.') ? relative : `./${relative}`;
};

// Every module specifier a declaration file names: `from '…'`, a bare
// `import '…'`, and the `import('…')` of a type expression. The lookbehind
// leaves out a string literal that is one of those words: in a union of field
// names, `"from" | "to"` is not an import.
const SPECIFIER = /(?<!["'])(\bfrom\s*|\bimport\s*\(\s*|\bimport\s+)(["'])([^"']+)\2/g;

export const specifiersOf = (source: string): readonly string[] =>
  [...source.matchAll(SPECIFIER)].flatMap((match) => (match[3] === undefined ? [] : [match[3]]));

export const rewriteSpecifiers = (
  source: string,
  rewrite: (specifier: string) => string | null,
): string =>
  source.replace(SPECIFIER, (whole, lead: string, quote: string, specifier: string) => {
    const next = rewrite(specifier);
    return next === null ? whole : `${lead}${quote}${next}${quote}`;
  });

export const isRelative = (specifier: string): boolean => specifier.startsWith('.');

// What a published declaration may import from outside the artefact.
export const isAllowedExternal = (specifier: string): boolean =>
  specifier === 'effect' || specifier.startsWith('effect/');
