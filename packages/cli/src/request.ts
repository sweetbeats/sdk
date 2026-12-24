import { FilterOp } from '@sweet.beats/console-api';
import { isNonNil, strongEntries, strongFromEntries } from '@sweet.beats/types';
import { Result, Schema } from 'effect';
import isEmpty from 'lodash/isEmpty.js';
import isNil from 'lodash/isNil.js';
import { isSet, textOf, textsOf, type Call } from './command.ts';
import type { Operation, PlainSchema } from './contract.ts';
import type { FlagSpec } from './flags.ts';
import { isRecord } from './render.ts';
import { UsageError, type Contribution } from './sugar.ts';

// A command line becomes the request the SDK's method takes, in three steps:
// the flags are read into the encoded form of the endpoint's schemas (text for a
// path or query field, JSON for a body), merged with what `--data` and the
// sugar flags contribute, and decoded through those schemas. A request the
// schemas refuse is refused here, with the schema's own message, before
// anything is sent.

export type BuiltRequest = {
  readonly request: Readonly<Record<string, unknown>>;
  // The fields a list was narrowed to, which choose its table's columns.
  readonly fields: readonly string[];
};

const decoded = (schema: PlainSchema, raw: unknown, label: string): unknown => {
  const result = Schema.decodeUnknownResult(schema)(raw);
  if (Result.isFailure(result)) {
    throw new UsageError(`${label}: ${result.failure.message}`);
  }
  return result.success;
};

const scalarOf = (spec: FlagSpec, text: string): unknown => {
  if (spec.nullable && text === 'null') {
    return null;
  }
  if (spec.kind !== 'number') {
    return text;
  }
  const value = Number(text);
  if (text.trim() === '' || !Number.isFinite(value)) {
    throw new UsageError(`--${spec.flag} takes a number, got "${text}"`);
  }
  return value;
};

// A list flag on a query is a comma list (`--fields title,artist`) or a
// repeated flag, the two spellings the station reads alike.
const rawOf = (spec: FlagSpec, call: Call, splitCommas: boolean): readonly [string, unknown][] => {
  if (spec.kind === 'boolean') {
    const value = call.values[spec.flag];
    return typeof value === 'boolean' ? [[spec.key, value]] : [];
  }
  const texts = textsOf(call, spec.flag);
  if (isEmpty(texts)) {
    return [];
  }
  if (spec.many) {
    return [
      [
        spec.key,
        texts
          .flatMap((text) => (splitCommas ? text.split(',') : [text]))
          .map((text) => scalarOf(spec, text)),
      ],
    ];
  }
  const [text] = texts;
  return isNil(text) ? [] : [[spec.key, scalarOf(spec, text)]];
};

const isFilterOp = (text: string): text is FilterOp => FilterOp.some((op) => op === text);

type Clause = { readonly field: string; readonly op: FilterOp; readonly value: string };

const clauseOf = (text: string, fields: readonly string[]): Clause => {
  const equals = text.indexOf('=');
  if (equals < 0) {
    throw new UsageError(`--where takes field=value or field.op=value, got "${text}"`);
  }
  const [field = '', op = 'eq', ...extra] = text.slice(0, equals).split('.');
  if (!fields.includes(field) || extra.length > 0) {
    throw new UsageError(
      `--where: "${field}" is not a field this list filters on (${fields.join(', ')})`,
    );
  }
  if (!isFilterOp(op)) {
    throw new UsageError(`--where: "${op}" is not an operator (${FilterOp.join(', ')})`);
  }
  return { field, op, value: text.slice(equals + 1) };
};

// `field=value` is the bare form the station reads as equality; any other
// operator, or several on one field (a range), is the struct.
const filterOf = (clauses: readonly Clause[]): string | undefined => {
  if (isEmpty(clauses)) {
    return undefined;
  }
  const fields = [...new Set(clauses.map((clause) => clause.field))];
  return JSON.stringify(
    strongFromEntries(
      fields.map((field) => {
        const own = clauses.filter((clause) => clause.field === field);
        const [only] = own;
        return [
          field,
          own.length === 1 && only?.op === 'eq'
            ? only.value
            : strongFromEntries(
                own.map((clause) => [
                  clause.op,
                  clause.op === 'in' ? clause.value.split(',') : clause.value,
                ]),
              ),
        ];
      }),
    ),
  );
};

const dataOf = async (
  call: Call,
  readText: (path: string) => Promise<string>,
): Promise<unknown> => {
  const given = textOf(call, 'data');
  if (isNil(given)) {
    return undefined;
  }
  const text = given.startsWith('@')
    ? await readText(given.slice(1)).catch((error: unknown) => {
        throw new UsageError(
          `--data could not read ${given.slice(1)}: ${error instanceof Error ? error.message : `${error}`}`,
        );
      })
    : given;
  try {
    return JSON.parse(text);
  } catch (error) {
    throw new UsageError(
      `--data is not valid JSON: ${error instanceof Error ? error.message : `${error}`}`,
    );
  }
};

const fieldsOfCall = (call: Call): readonly string[] =>
  textsOf(call, 'fields')
    .flatMap((text) => text.split(','))
    .filter((text) => text !== '');

export const buildRequest = async (
  op: Operation,
  call: Call,
  contributions: readonly Contribution[],
  readText: (path: string) => Promise<string>,
): Promise<BuiltRequest> => {
  if (call.positionals.length !== op.positionals.length) {
    throw new UsageError(
      `${op.group} ${op.name} takes ${op.positionals.map((name) => `<${name}>`).join(' ') || 'no arguments'}`,
    );
  }
  const params = isNil(op.paramsSchema)
    ? {}
    : {
        params: decoded(
          op.paramsSchema,
          strongFromEntries(op.positionals.map((name, index) => [name, call.positionals[index]])),
          'argument',
        ),
      };
  const clauses = [
    ...textsOf(call, 'where').map((text) => clauseOf(text, op.filterFields ?? [])),
    ...contributions.flatMap((contribution) =>
      strongEntries(contribution.filter ?? {}).map(([field, value]): Clause => ({
        field,
        op: 'eq',
        value,
      })),
    ),
  ];
  const filter = filterOf(clauses);
  const query = isNil(op.querySchema)
    ? {}
    : {
        query: decoded(
          op.querySchema,
          {
            ...strongFromEntries(op.query.flatMap((spec) => rawOf(spec, call, true))),
            ...(isNil(filter) ? {} : { filter }),
          },
          'option',
        ),
      };
  const data = await dataOf(call, readText);
  if (isNonNil(data) && isNil(op.payload)) {
    throw new UsageError(`${op.group} ${op.name} takes no body`);
  }
  const payload = (() => {
    if (isNil(op.payload)) {
      return {};
    }
    const fromFlags = strongFromEntries([
      ...op.payload.flags.flatMap((spec) => rawOf(spec, call, false)),
      ...contributions.flatMap((contribution) => strongEntries(contribution.payload ?? {})),
    ]);
    if (isNonNil(data) && !isRecord(data)) {
      if (isEmpty(fromFlags)) {
        return { payload: decoded(op.payload.schema, data, 'body') };
      }
      throw new UsageError('--data must be a JSON object when flags also set fields');
    }
    return {
      payload: decoded(
        op.payload.schema,
        { ...(isRecord(data) ? data : {}), ...fromFlags },
        'body',
      ),
    };
  })();
  // The client encodes an endpoint's headers whenever it declares some, and
  // refuses a request that leaves the object out.
  const headers = op.takesHeaders ? { headers: {} } : {};
  return { request: { ...params, ...query, ...headers, ...payload }, fields: fieldsOfCall(call) };
};

export const wantsAll = (call: Call): boolean => isSet(call, 'all');
