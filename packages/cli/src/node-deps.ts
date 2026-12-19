import { now } from '@sweet.beats/types';
import isNil from 'lodash/isNil.js';
import { readFile } from 'node:fs/promises';
import type { Deps } from './command.ts';
import { nodeFiles } from './files.ts';
import { sleep } from './sleep.ts';
import { configDirectory, nodeStore } from './node-store.ts';
import { configStore, credentialStore } from './store.ts';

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
    fetch: undefined,
    signal,
    clock: now,
    sleep,
    events: undefined,
  };
};
