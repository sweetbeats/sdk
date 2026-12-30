import { now } from '@sweet.beats/types';
import isNil from 'lodash/isNil.js';
import { readFile, rename, rm, writeFile } from 'node:fs/promises';
import type { Deps } from './command.ts';
import { nodeFiles } from './files.ts';
import { sleep } from './sleep.ts';
import { configDirectory, nodeStore } from './node-store.ts';
import { configStore, credentialStore } from './store.ts';

// Written beside the final name and renamed over it, so a download that breaks
// leaves no file that looks whole.
const saveFile: Deps['saveFile'] = async (path, bytes) => {
  const staging = `${path}.part`;
  try {
    await writeFile(staging, bytes);
    await rename(staging, path);
  } catch (error) {
    await rm(staging, { force: true });
    throw error;
  }
};

export const nodeDeps = (signal: AbortSignal): Deps => {
  const store = nodeStore(configDirectory(process.env));
  return {
    out: {
      stdout: (line) => process.stdout.write(`${line}\n`),
      stderr: (line) => process.stderr.write(`${line}\n`),
      write: (chunk) =>
        new Promise((resolve, reject) => {
          process.stdout.write(chunk, (error) => (isNil(error) ? resolve() : reject(error)));
        }),
    },
    env: process.env,
    stores: { config: configStore(store), credentials: credentialStore(store) },
    files: nodeFiles,
    readText: (path) => readFile(path, 'utf8'),
    saveFile,
    fetch: undefined,
    signal,
    clock: now,
    sleep,
    events: undefined,
  };
};
