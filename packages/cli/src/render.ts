import { isNonNil, strongKeys } from '@sweet.beats/types';
import isEmpty from 'lodash/isEmpty.js';
import isNil from 'lodash/isNil.js';

// How a result is shown: a table for rows, a key and value block for one row,
// JSON when asked. Every function returns text; the caller decides where it goes.

const MAX_COLUMNS = 6;
const MAX_CELL = 48;

export const isRecord = (value: unknown): value is Readonly<Record<string, unknown>> =>
  typeof value === 'object' && isNonNil(value) && !Array.isArray(value);

export const renderJson = (value: unknown): string => JSON.stringify(value ?? null, null, 2);

const isScalar = (value: unknown): boolean =>
  isNil(value) ||
  typeof value === 'string' ||
  typeof value === 'number' ||
  typeof value === 'boolean';

const oneLine = (text: string): string => text.replaceAll(/\s+/g, ' ');

const textOf = (value: unknown): string =>
  isNil(value)
    ? ''
    : typeof value === 'string'
      ? oneLine(value)
      : isScalar(value)
        ? `${value}`
        : JSON.stringify(value);

const cellOf = (value: unknown): string => {
  const text = textOf(value);
  return text.length > MAX_CELL ? `${text.slice(0, MAX_CELL - 1)}…` : text;
};

const valueAt = (row: unknown, column: string): unknown =>
  isRecord(row) ? row[column] : undefined;

export const renderTable = (columns: readonly string[], rows: readonly unknown[]): string => {
  const cells = rows.map((row) => columns.map((column) => cellOf(valueAt(row, column))));
  const widths = columns.map((column, index) =>
    Math.max(column.length, ...cells.map((line) => line[index]?.length ?? 0)),
  );
  const line = (parts: readonly string[]): string =>
    parts
      .map((part, index) => part.padEnd(widths[index] ?? 0))
      .join('  ')
      .trimEnd();
  return [line(columns), ...cells.map(line)].join('\n');
};

export const renderBlock = (record: Readonly<Record<string, unknown>>): string => {
  const keys = strongKeys(record);
  const width = Math.max(0, ...keys.map((key) => key.length));
  return keys.map((key) => `${`${key}:`.padEnd(width + 2)}${textOf(record[key])}`).join('\n');
};

// The columns of a table: the row's key first, then the resource's own scalar
// fields in its declared order. What `--fields` names is shown as named,
// whatever it holds.
export const columnsFor = (
  rows: readonly unknown[],
  options: {
    readonly key: string;
    readonly fields: readonly string[];
    readonly preferred: readonly string[] | undefined;
  },
): readonly string[] => {
  if (!isEmpty(options.fields)) {
    return [...new Set([options.key, ...options.fields])];
  }
  const [first] = rows;
  const candidates = options.preferred ?? (isRecord(first) ? strongKeys(first) : []);
  const present = candidates.filter(
    (column) =>
      rows.some((row) => !isNil(valueAt(row, column))) &&
      rows.every((row) => isScalar(valueAt(row, column))),
  );
  // An array answer that is not a resource's rows (the preflight issues) has
  // no key to lead with.
  const keyed = rows.some((row) => !isNil(valueAt(row, options.key))) ? [options.key] : [];
  return [...new Set([...keyed, ...present])].slice(0, MAX_COLUMNS);
};

export type Rows = { readonly rows: readonly unknown[]; readonly nextCursor: string | null };

// The rows a call answered: a page's `items`, or an array answer as it is.
export const rowsOf = (result: unknown): Rows | undefined =>
  Array.isArray(result)
    ? { rows: result, nextCursor: null }
    : isRecord(result) && Array.isArray(result['items'])
      ? {
          rows: result['items'],
          nextCursor: typeof result['nextCursor'] === 'string' ? result['nextCursor'] : null,
        }
      : undefined;
