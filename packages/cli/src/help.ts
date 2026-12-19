import { isNonNil } from '@sweet.beats/types';
import isNil from 'lodash/isNil.js';
import { COMMON_HELP, type Command } from './command.ts';
import type { Operation } from './contract.ts';
import { MAX_INLINE_CHOICES, type FlagSpec } from './flags.ts';
import type { Sugar } from './sugar.ts';
import isEmpty from 'lodash/isEmpty.js';

// Help is written from the same walk the commands are: an operation's summary
// and description are the contract's own, its scopes are the scope catalogue's,
// and its options are its schemas' fields.

const WIDTH = 78;
const OPTION_COLUMN = 34;

const wrapTo = (text: string, width: number): string[] =>
  text
    .split(/\s+/)
    .filter((word) => word !== '')
    .reduce<string[]>((lines, word) => {
      const last = lines.at(-1);
      return isNonNil(last) && last.length + word.length + 1 <= width
        ? [...lines.slice(0, -1), `${last} ${word}`]
        : [...lines, word];
    }, []);

const wrap = (text: string, indent: string): string =>
  wrapTo(text, WIDTH - indent.length)
    .map((line) => `${indent}${line}`)
    .join('\n');

// An option on the left and what it means on the right, the note wrapped under
// itself; an option too long for the left column puts its note on the next line.
const optionLine = (left: string, note: string): string => {
  const [first = '', ...rest] = wrapTo(note, WIDTH - OPTION_COLUMN);
  const gutter = ''.padEnd(OPTION_COLUMN);
  const continued = rest.map((line) => `\n${gutter}${line}`).join('');
  return left.length + 4 <= OPTION_COLUMN
    ? `  ${left.padEnd(OPTION_COLUMN - 2)}${first}${continued}`.trimEnd()
    : `  ${left}\n${gutter}${first}${continued}`.trimEnd();
};

const flagLine = (spec: FlagSpec, query: boolean): string => {
  const left = spec.kind === 'boolean' ? `--[no-]${spec.flag}` : `--${spec.flag} ${spec.label}`;
  const notes = [
    spec.required ? 'required' : '',
    spec.many ? (query ? 'repeatable, or a comma list' : 'repeatable') : '',
    spec.nullable && spec.kind !== 'boolean' ? 'null clears it' : '',
    spec.choices.length > MAX_INLINE_CHOICES ? `one of: ${spec.choices.join(', ')}` : '',
  ].filter((note) => note !== '');
  return optionLine(left, notes.join('; '));
};

const scopeText = (scopes: Operation['scopes']): string =>
  isEmpty(scopes)
    ? 'no credential'
    : scopes.map((alternative) => alternative.join(' and ')).join(' or ');

export const usageLine = (
  words: readonly string[],
  command: Pick<Command, 'positionals'>,
): string =>
  [
    'sweetbeats',
    ...words,
    ...command.positionals.map((p) => (p.required ? `<${p.name}>` : `[${p.name}]`)),
    '[options]',
  ].join(' ');

export const operationHelp = (
  op: Operation,
  words: readonly string[],
  sugars: readonly Sugar[],
): string => {
  const sections = [
    `usage: ${usageLine(words, { positionals: op.positionals.map((name) => ({ name, required: true })) })}`,
    [op.summary, op.description === '' ? '' : wrap(op.description, '')]
      .filter((part) => part !== '')
      .join('\n\n'),
    `requires: ${scopeText(op.scopes)}\nrequest:  ${op.httpMethod} ${op.path}`,
    isEmpty(op.positionals)
      ? ''
      : `arguments:\n${op.positionals.map((name) => `  <${name}>`).join('\n')}`,
    (() => {
      const lines = [
        ...op.query.map((spec) => flagLine(spec, true)),
        ...(isNil(op.filterFields)
          ? []
          : [
              optionLine(
                '--where <field[.op]=value>',
                `filter (repeatable); fields: ${op.filterFields.join(', ')}; ops: eq ne gte lte in`,
              ),
            ]),
        ...sugars.map((sugar) => optionLine(`--${sugar.flag} ${sugar.label}`, sugar.help)),
        ...(op.payload?.flags.map((spec) => flagLine(spec, false)) ?? []),
        ...(isNil(op.payload)
          ? []
          : [
              optionLine(
                '--data <json|@file>',
                'the request body as JSON; flags override its fields',
              ),
            ]),
        ...(isNonNil(op.list)
          ? [optionLine('--all', 'follow every page instead of stopping after one')]
          : []),
      ];
      return isEmpty(lines) ? '' : `options:\n${lines.join('\n')}`;
    })(),
    isNil(op.payload) || isEmpty(op.payload.dataOnly)
      ? ''
      : `only --data can set: ${op.payload.dataOnly.join(', ')}`,
    isEmpty(op.collisions)
      ? ''
      : `only --data can set: ${op.collisions.join(', ')} (the flag name is taken)`,
    `common options:\n${COMMON_HELP}`,
  ];
  return `${sections.filter((section) => section !== '').join('\n\n')}\n`;
};

const groupOf = (command: Command): string => command.words[0] ?? '';

export const groupHelp = (group: string, commands: readonly Command[]): string => {
  const own = commands.filter((command) => groupOf(command) === group);
  const width = Math.max(...own.map((command) => command.words.join(' ').length));
  return `usage: sweetbeats ${group} <command> [options]\n\ncommands:\n${own
    .map((command) => `  ${command.words.join(' ').padEnd(width)}  ${command.summary}`)
    .join('\n')}\n\nsweetbeats ${group} <command> --help describes one.\n`;
};

export const topHelp = (commands: readonly Command[]): string => {
  const groups = [...new Set(commands.map(groupOf))].sort();
  const single = commands.filter((command) => command.words.length === 1);
  const width = Math.max(...commands.map((command) => command.words.join(' ').length));
  return `usage: sweetbeats <command> [options]
       sweetbeats <group> <command> [arguments] [options]

Operates a station through its API. Name the command first, then its arguments
and options.

commands:
${single.map((command) => `  ${command.words.join(' ').padEnd(width)}  ${command.summary}`).join('\n')}

groups (sweetbeats <group> lists the commands in one):
${wrap(groups.filter((group) => !single.some((command) => groupOf(command) === group)).join(', '), '  ')}

common options:
${COMMON_HELP}

Without --json, lists are tables and one row is a block of key and value lines.
With --json, stdout is the decoded response and nothing else. Exit status is 0 on
success, 1 when the request failed, 2 for a command line that could not be used,
and 130 when you interrupted a login with Ctrl-C.
`;
};
