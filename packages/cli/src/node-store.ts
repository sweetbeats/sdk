import isNil from 'lodash/isNil.js';
import { chmod, mkdir, readFile, rename, rm, writeFile } from 'node:fs/promises';
import { homedir } from 'node:os';
import { dirname, join } from 'node:path';
import type { LockPort } from './lock.ts';
import type { StoreFile, StorePort } from './store.ts';

// `${XDG_CONFIG_HOME:-~/.config}/sweetbeats`. The directory is the owner's
// alone (0700) and so is each file (0600): `credentials.json` holds tokens, and
// a file that holds one is not made world-readable by its neighbour being
// harmless.
export const configDirectory = (env: Readonly<Record<string, string | undefined>>): string => {
  const base = env['XDG_CONFIG_HOME'];
  return join(isNil(base) || base === '' ? join(homedir(), '.config') : base, 'sweetbeats');
};

const DIRECTORY_MODE = 0o700;
const FILE_MODE = 0o600;

const missing = (error: unknown): boolean =>
  error instanceof Error && 'code' in error && error.code === 'ENOENT';

const exists = (error: unknown): boolean =>
  error instanceof Error && 'code' in error && error.code === 'EEXIST';

// Beside `credentials.json`, which is what it guards.
const LOCK_FILE = 'credentials.lock';

export const nodeStore = (directory: string): StorePort & { readonly lock: LockPort } => ({
  read: (file: StoreFile) =>
    readFile(join(directory, file), 'utf8').catch((error: unknown) => {
      if (missing(error)) {
        return null;
      }
      throw error;
    }),
  // Written beside the final name and renamed over it, so an interrupted write
  // leaves the previous file rather than half of the next. The mode is set on
  // the staging file before the rename, so the content is never readable more
  // widely than it will be kept.
  write: async (file, text) => {
    const target = join(directory, file);
    await mkdir(dirname(target), { recursive: true, mode: DIRECTORY_MODE });
    await chmod(directory, DIRECTORY_MODE);
    const staging = `${target}.tmp`;
    await writeFile(staging, text, { mode: FILE_MODE });
    await chmod(staging, FILE_MODE);
    await rename(staging, target);
  },
  describe: (file) => join(directory, file),
  lock: {
    owner: `pid ${process.pid}`,
    // `wx` fails when the file exists, and the kernel decides which of two
    // simultaneous creators that is.
    create: async (text) => {
      await mkdir(directory, { recursive: true, mode: DIRECTORY_MODE });
      return writeFile(join(directory, LOCK_FILE), text, { flag: 'wx', mode: FILE_MODE }).then(
        () => true,
        (error: unknown) => {
          if (exists(error)) {
            return false;
          }
          throw error;
        },
      );
    },
    read: () =>
      readFile(join(directory, LOCK_FILE), 'utf8').catch((error: unknown) => {
        if (missing(error)) {
          return null;
        }
        throw error;
      }),
    remove: () => rm(join(directory, LOCK_FILE), { force: true }),
  },
});
