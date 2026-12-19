import isNil from 'lodash/isNil.js';
import { createClient, type CursorRequest, type SweetBeatsPromiseClient } from '@sweet.beats/sdk';
import type { ListedResource, PromisedListMethod } from '@sweet.beats/console-api';
import { isNonNil, strongFromEntries } from '@sweet.beats/types';
import isEmpty from 'lodash/isEmpty.js';
import {
  COMMON_OPTIONS,
  contextFlagsOf,
  isSet,
  textsOf,
  type Call,
  type Command,
  type Deps,
  type OptionSpec,
} from './command.ts';
import { resolveContext } from './context.ts';
import type { Operation } from './contract.ts';
import { renderFailure } from './failure.ts';
import { operationHelp } from './help.ts';
import { buildRequest, wantsAll } from './request.ts';
import { columnsFor, isRecord, renderBlock, renderJson, renderTable, rowsOf } from './render.ts';
import { UsageError, type Contribution, type Sugar } from './sugar.ts';

// Runs one operation of the contract: resolve who is asking, build the request
// from the flags, call the SDK's method for it, and show the answer.

type Method = (request: Readonly<Record<string, unknown>>) => Promise<unknown>;

const isMethod = (value: unknown): value is Method => typeof value === 'function';

// The SDK's client is a tree of groups of methods. Reading a method off it by
// the names the contract gave is the one dynamic step, so it is checked: a name
// the client does not have is a missing method, not a call on `undefined`.
const methodOf = (
  client: SweetBeatsPromiseClient,
  group: string,
  name: string,
): Method | undefined => {
  const node: unknown = Object.hasOwn(client, group) ? Reflect.get(client, group) : undefined;
  const method: unknown = isRecord(node) && Object.hasOwn(node, name) ? node[name] : undefined;
  return isMethod(method) ? method : undefined;
};

const isList = (value: Method): value is PromisedListMethod<ListedResource, CursorRequest> =>
  isRecord(Reflect.get(value, 'resource'));

const isCursorRequest = (request: Readonly<Record<string, unknown>>): request is CursorRequest =>
  isNil(request['query']) || isRecord(request['query']);

const call = async (
  client: SweetBeatsPromiseClient,
  op: Operation,
  request: Readonly<Record<string, unknown>>,
  all: boolean,
): Promise<unknown> => {
  const method = methodOf(client, op.group, op.name);
  if (isNil(method)) {
    throw new Error(`the SDK client has no ${op.group}.${op.name}`);
  }
  return all && isList(method) && isCursorRequest(request)
    ? Array.fromAsync(client.paginate(method, request))
    : method(request);
};

const present = (result: unknown, op: Operation, fields: readonly string[], deps: Deps): void => {
  const listed = rowsOf(result);
  if (isNonNil(listed)) {
    if (isEmpty(listed.rows)) {
      deps.out.stderr('no rows');
      return;
    }
    deps.out.stdout(
      renderTable(
        columnsFor(listed.rows, {
          key: op.list?.resource.key ?? 'id',
          fields,
          preferred: op.list?.columns,
        }),
        listed.rows,
      ),
    );
    if (isNonNil(listed.nextCursor)) {
      deps.out.stderr(
        `more rows exist: pass --cursor ${listed.nextCursor} for the next page, or --all for every page`,
      );
    }
    return;
  }
  if (isRecord(result)) {
    deps.out.stdout(renderBlock(result));
    return;
  }
  if (isNonNil(result) && isNonNil(result)) {
    deps.out.stdout(`${result}`);
  }
};

const sugarContributions = async (
  sugars: readonly Sugar[],
  invocation: Call,
  client: SweetBeatsPromiseClient,
): Promise<readonly Contribution[]> =>
  Promise.all(
    sugars.flatMap((sugar) => {
      const values = textsOf(invocation, sugar.flag);
      return isEmpty(values)
        ? []
        : [
            sugar.apply(values, {
              me: async () => {
                const viewer = await client.viewer.me();
                if (isNil(viewer.memberId) || isNil(viewer.memberId)) {
                  throw new UsageError(
                    `--${sugar.flag} me needs a credential that belongs to a member`,
                  );
                }
                return viewer.memberId;
              },
            }),
          ];
    }),
  );

const optionsOf = (
  op: Operation,
  sugars: readonly Sugar[],
): Readonly<Record<string, OptionSpec>> => ({
  ...COMMON_OPTIONS,
  ...strongFromEntries(
    [...op.query, ...(op.payload?.flags ?? [])].map((spec): [string, OptionSpec] => [
      spec.flag,
      spec.kind === 'boolean'
        ? { type: 'boolean' }
        : spec.many
          ? { type: 'string', multiple: true }
          : { type: 'string' },
    ]),
  ),
  ...strongFromEntries(
    sugars.map((sugar): [string, OptionSpec] => [sugar.flag, { type: 'string', multiple: true }]),
  ),
  ...(isNil(op.filterFields) ? {} : { where: { type: 'string', multiple: true } }),
  ...(isNil(op.payload) ? {} : { data: { type: 'string' } }),
  ...(isNil(op.list) ? {} : { all: { type: 'boolean' } }),
});

export const contractCommand = (
  op: Operation,
  words: readonly [string, string],
  sugars: readonly Sugar[],
): Command => ({
  words,
  summary: op.summary,
  positionals: op.positionals.map((name) => ({ name, required: true })),
  options: optionsOf(op, sugars),
  help: operationHelp(op, words, sugars),
  passthrough: false,
  run: async (invocation, deps) => {
    const json = isSet(invocation, 'json');
    const resolution = await resolveContext(
      contextFlagsOf(invocation),
      deps.env,
      deps.stores,
      deps.clock(),
    );
    if (resolution.kind === 'missing') {
      deps.out.stderr(`sweetbeats: ${resolution.message}`);
      return 2;
    }
    const { config, secrets } = resolution.resolved;
    const client = createClient({ ...config, fetch: deps.fetch });
    try {
      const built = await buildRequest(
        op,
        invocation,
        await sugarContributions(sugars, invocation, client),
        deps.readText,
      );
      const result = await call(client, op, built.request, wantsAll(invocation));
      if (json) {
        deps.out.stdout(renderJson(result));
      } else {
        present(result, op, built.fields, deps);
      }
      return 0;
    } catch (error) {
      if (error instanceof UsageError) {
        deps.out.stderr(`sweetbeats: ${error.message}`);
        return 2;
      }
      deps.out.stderr(renderFailure(error, { json, secrets }));
      return 1;
    }
  },
});
