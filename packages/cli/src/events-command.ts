import isNil from 'lodash/isNil.js';
import { ConsoleEventName } from '@sweet.beats/db';
import { createClient, type SweetBeatsEvent } from '@sweet.beats/sdk';
import { Schema } from 'effect';
import isEmpty from 'lodash/isEmpty.js';
import {
  COMMON_HELP,
  COMMON_OPTIONS,
  contextFlagsOf,
  isSet,
  textsOf,
  type Command,
} from './command.ts';
import { resolveContext } from './context.ts';
import { renderFailure } from './failure.ts';

// `events tail`: the station's event feed, one line an event, until interrupted.

const isEventName = Schema.is(Schema.Literals(ConsoleEventName));

const NAME_WIDTH = Math.max(...ConsoleEventName.map((name) => name.length));
const SUMMARY_WIDTH = 100;

const summaryOf = (data: unknown): string => {
  const text = isNil(data) || isNil(data) ? '' : JSON.stringify(data);
  return text.length > SUMMARY_WIDTH ? `${text.slice(0, SUMMARY_WIDTH - 1)}…` : text;
};

export const eventLine = (event: Pick<SweetBeatsEvent, 'at' | 'name' | 'data'>): string =>
  `${event.at}  ${event.name.padEnd(NAME_WIDTH)}  ${summaryOf(event.data)}`.trimEnd();

export const eventsTailCommand: Command = {
  words: ['events', 'tail'],
  summary: "stream the station's events until interrupted",
  positionals: [],
  options: { ...COMMON_OPTIONS, types: { type: 'string', multiple: true } },
  passthrough: false,
  help: `usage: sweetbeats events tail [--types a,b] [options]

Prints each event as the station announces it: its time, its name and a short
summary of its data. With --json, one JSON object a line. Stops cleanly on
interrupt. A credential holds only the events its scopes admit, and --types
narrows them further.

  --types <names>    event names, comma separated or repeated
                     (${ConsoleEventName.join(', ')})
${COMMON_HELP}
`,
  run: async (call, deps) => {
    const json = isSet(call, 'json');
    const requested = textsOf(call, 'types')
      .flatMap((text) => text.split(','))
      .filter((text) => text !== '');
    const unknown = requested.filter((name) => !isEventName(name));
    if (!isEmpty(unknown)) {
      deps.out.stderr(
        `sweetbeats: ${unknown.join(', ')} ${unknown.length === 1 ? 'is' : 'are'} not an event name (${ConsoleEventName.join(', ')})`,
      );
      return 2;
    }
    const types = requested.filter(isEventName);
    const resolution = await resolveContext(
      contextFlagsOf(call),
      deps.env,
      deps.stores,
      deps.clock(),
    );
    if (resolution.kind === 'missing') {
      deps.out.stderr(`sweetbeats: ${resolution.message}`);
      return 2;
    }
    const { config, secrets } = resolution.resolved;
    const options = isEmpty(types) ? {} : { types };
    const feed =
      deps.events?.(config, options) ??
      createClient({ ...config, fetch: deps.fetch }).events(options);
    const stop = (): void => feed.close();
    if (deps.signal.aborted) {
      stop();
    }
    deps.signal.addEventListener('abort', stop, { once: true });
    try {
      for await (const event of feed) {
        deps.out.stdout(json ? JSON.stringify(event) : eventLine(event));
      }
      return 0;
    } catch (error) {
      // An interrupt that surfaces as an error is still the clean end.
      if (deps.signal.aborted) {
        return 0;
      }
      deps.out.stderr(renderFailure(error, { json, secrets }));
      return 1;
    } finally {
      deps.signal.removeEventListener('abort', stop);
    }
  },
};
