import isNil from 'lodash/isNil.js';
import { aliases } from './aliases.ts';
import type { Command } from './command.ts';
import { contractCommand } from './contract-command.ts';
import { kebabCase } from './flags.ts';
import { walkContract, type Operation } from './contract.ts';
import { eventsTailCommand } from './events-command.ts';
import { playExportsDownloadCommand } from './play-exports-download.ts';
import { playsExportCommand } from './plays-export.ts';
import { reportsExportCommand } from './royalty-export.ts';
import { loginCommand, logoutCommand, useCommand, whoamiCommand } from './session-commands.ts';
import { sugars, type Sugar } from './sugar.ts';
import { tracksUploadCommand } from './upload-bridge.ts';

// The command table: one command for each operation of the contract, under the
// contract's own spelling, one more for each alias, and the commands that are
// not operations of the API.

const sugarsOf = (group: string, name: string): readonly Sugar[] =>
  sugars.filter((sugar) => sugar.operation[0] === group && sugar.operation[1] === name);

const sugarFlagsOf = (group: string, name: string): ReadonlySet<string> =>
  new Set(sugarsOf(group, name).map((sugar) => sugar.flag));

const builtins = [
  useCommand,
  loginCommand,
  logoutCommand,
  whoamiCommand,
  eventsTailCommand,
  playsExportCommand,
  playExportsDownloadCommand,
  reportsExportCommand,
  tracksUploadCommand,
] as const satisfies readonly Command[];

const derived = (op: Operation): Command =>
  contractCommand(op, [kebabCase(op.group), kebabCase(op.name)], sugarsOf(op.group, op.name));

const aliased = (operations: readonly Operation[]): readonly Command[] =>
  aliases.flatMap((alias) => {
    const op = operations.find(
      (candidate) => candidate.group === alias.target[0] && candidate.name === alias.target[1],
    );
    return isNil(op) ? [] : [contractCommand(op, alias.words, sugarsOf(op.group, op.name))];
  });

const operations = (): readonly Operation[] => walkContract(sugarFlagsOf);

export const buildCommands = (): readonly Command[] => {
  const ops = operations();
  return [...builtins, ...ops.map(derived), ...aliased(ops)];
};

// A command by the words it is named with. The first match wins, which puts a
// command written by hand ahead of one derived under the same words.
export const findCommand = (
  commands: readonly Command[],
  words: readonly string[],
): Command | undefined =>
  commands.find(
    (command) =>
      command.words.length <= words.length &&
      command.words.every((word, index) => word === words[index]),
  );
