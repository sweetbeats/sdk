import { isNonNil } from '@sweet.beats/types';
import isNil from 'lodash/isNil.js';
import { parseArgs } from 'node:util';
import { buildCommands, findCommand } from './commands.ts';
import { type Call, type Command, type Deps, type OptionValue } from './command.ts';
import { groupHelp, topHelp, usageLine } from './help.ts';
import { refreshBeforeRun } from './oauth-refresh.ts';
import { StoreError } from './store.ts';

// Parse, find the command, dispatch. The command words come first (`shows get
// <id> --json`), so the table can be searched before the options are known: a
// command's options are what its own schema declares.

const leadingWords = (argv: readonly string[]): readonly string[] => {
  const end = argv.findIndex((word) => word.startsWith('-'));
  return end < 0 ? argv : argv.slice(0, end);
};

// `--sort -createdAt` and `--weekday-ordinal -1` are the natural spellings of a
// value that starts with a dash, and `parseArgs` refuses them as ambiguous. A
// string option followed by a single-dash word takes that word as its value; the
// one single-dash option there is, `-h`, is still the help flag.
const joinDashValues = (command: Command, rest: readonly string[]): readonly string[] =>
  rest.reduce<string[]>((joined, word, index) => {
    const before = rest[index - 1];
    const name = before?.startsWith('--') ? before.slice(2) : undefined;
    const spec = isNil(name) ? undefined : command.options[name];
    const takesValue = spec?.type === 'string' && isNonNil(before) && !before.includes('=');
    return takesValue && /^-[^-]/.test(word) && word !== '-h'
      ? [...joined.slice(0, -1), `${before}=${word}`]
      : [...joined, word];
  }, []);

const parse = (
  command: Command,
  rest: readonly string[],
):
  | {
      readonly kind: 'parsed';
      readonly values: Readonly<Record<string, OptionValue>>;
      readonly positionals: readonly string[];
    }
  | { readonly kind: 'refused'; readonly message: string } => {
  try {
    const { values, positionals } = parseArgs({
      args: [...joinDashValues(command, rest)],
      options: command.options,
      allowPositionals: true,
      // Strict, so a misspelt option stops the run instead of being dropped.
      strict: true,
      allowNegative: true,
    });
    return { kind: 'parsed', values, positionals };
  } catch (error) {
    return { kind: 'refused', message: error instanceof Error ? error.message : `${error}` };
  }
};

const arityProblem = (command: Command, count: number): string | undefined => {
  const required = command.positionals.filter((positional) => positional.required).length;
  return count < required || count > command.positionals.length
    ? `usage: ${usageLine(command.words, command)}`
    : undefined;
};

const dispatch = async (argv: readonly string[], deps: Deps): Promise<number> => {
  const commands = buildCommands();
  const words = leadingWords(argv);
  const asksForHelp = argv.some((word) => word === '--help' || word === '-h');
  const [first, second] = words;
  if (isNil(first) || first === 'help') {
    const text = topHelp(commands);
    if (asksForHelp || first === 'help') {
      deps.out.stdout(text.trimEnd());
      return 0;
    }
    deps.out.stderr(text.trimEnd());
    return 2;
  }
  const command = findCommand(commands, words);
  if (isNil(command)) {
    if (!commands.some((candidate) => candidate.words[0] === first)) {
      deps.out.stderr(
        `sweetbeats: unknown command: ${words.join(' ')}\n\n${topHelp(commands).trimEnd()}`,
      );
      return 2;
    }
    const text = groupHelp(first, commands).trimEnd();
    if (isNil(second)) {
      deps.out.stdout(text);
      return 0;
    }
    deps.out.stderr(`sweetbeats: unknown command: ${first} ${second}\n\n${text}`);
    return 2;
  }
  if (command.passthrough) {
    const call: Call = { argv, values: {}, positionals: [] };
    const refused = await refreshBeforeRun(command, call, deps);
    return refused ?? command.run(call, deps);
  }
  const parsed = parse(command, argv.slice(command.words.length));
  if (parsed.kind === 'refused') {
    deps.out.stderr(
      `sweetbeats: ${parsed.message}\nsweetbeats ${command.words.join(' ')} --help describes its options`,
    );
    return 2;
  }
  const call: Call = { argv, values: parsed.values, positionals: parsed.positionals };
  if (parsed.values['help'] === true) {
    deps.out.stdout(command.help.trimEnd());
    return 0;
  }
  const problem = arityProblem(command, parsed.positionals.length);
  if (isNonNil(problem)) {
    deps.out.stderr(`sweetbeats: ${problem}`);
    return 2;
  }
  const refused = await refreshBeforeRun(command, call, deps);
  return refused ?? command.run(call, deps);
};

export const runCli = async (argv: readonly string[], deps: Deps): Promise<number> => {
  try {
    return await dispatch(argv, deps);
  } catch (error) {
    // A store file that does not decode names itself and what is wrong with it;
    // anything else is unexpected, and is still a failed run rather than a crash.
    deps.out.stderr(
      error instanceof StoreError
        ? `sweetbeats: ${error.message}`
        : `sweetbeats: ${error instanceof Error ? error.message : `${error}`}`,
    );
    return 1;
  }
};
