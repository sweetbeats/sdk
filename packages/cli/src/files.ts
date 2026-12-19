import { openAsBlob } from 'node:fs';
import { readdir, readFile, rename, writeFile } from 'node:fs/promises';
import { join } from 'node:path';
import { kindOf } from './audio.ts';
import { inspectBytes } from './inspect.ts';
import { MANIFEST_FILE } from './manifest.ts';
import type { FilePort } from './upload-command.ts';

// Every file under `folder`, as paths relative to it with `/` separators,
// sorted so a run is reproducible. Files that are not audio are not listed.
const walk = async (folder: string, relative = ''): Promise<string[]> => {
  const entries = await readdir(join(folder, relative), { withFileTypes: true });
  const nested = await Promise.all(
    entries.map(async (entry) => {
      const path = relative === '' ? entry.name : `${relative}/${entry.name}`;
      return entry.isDirectory() ? walk(folder, path) : entry.isFile() ? [path] : [];
    }),
  );
  return nested.flat();
};

export const nodeFiles: FilePort = {
  list: async (folder) =>
    (await walk(folder))
      .map((path) => ({ path, kind: kindOf(path) }))
      .filter((file) => file.kind !== 'other')
      .sort((a, b) => a.path.localeCompare(b.path)),
  // One file's bytes are held while it is inspected and dropped after, so the
  // memory in use is bounded by the concurrency, not by the folder.
  inspect: async (folder, path) => inspectBytes(path, await readFile(join(folder, path))),
  // File-backed: read as it is sent, with its length known up front.
  blob: (folder, path) => openAsBlob(join(folder, path)),
  readManifest: (folder) =>
    readFile(join(folder, MANIFEST_FILE), 'utf8').catch((error: unknown) => {
      if (error instanceof Error && 'code' in error && error.code === 'ENOENT') {
        return null;
      }
      throw error;
    }),
  // Written beside the final name and renamed over it, so an interrupted write
  // leaves the previous manifest rather than half of the next.
  writeManifest: async (folder, text) => {
    const target = join(folder, MANIFEST_FILE);
    const staging = `${target}.tmp`;
    await writeFile(staging, text);
    await rename(staging, target);
  },
};
