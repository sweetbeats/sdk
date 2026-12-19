#!/usr/bin/env node
import { runCli } from './cli.ts';
import { nodeDeps } from './node-deps.ts';

// `sweetbeats <group> <command> ...`. Everything a command does is in `cli.ts`
// and the commands it dispatches to; this only wires them to the process. The
// first interrupt asks the running command to stop, and a command that does not
// notice (an upload mid-file) is ended after a short grace; a second interrupt
// is the default and ends it at once.

const GRACE_MS = 2000;
const INTERRUPTED = 130;

const controller = new AbortController();
const cutOffs: NodeJS.Timeout[] = [];
process.once('SIGINT', () => {
  controller.abort();
  cutOffs.push(setTimeout(() => process.exit(INTERRUPTED), GRACE_MS).unref());
});

process.exitCode = await runCli(process.argv.slice(2), nodeDeps(controller.signal));
// Finished, so there is nothing left to cut short.
cutOffs.forEach(clearTimeout);
