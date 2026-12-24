import isNil from 'lodash/isNil.js';
import {
  clientLists,
  operationScopes,
  PublicApi,
  scopeSets,
  type ListedResource,
} from '@sweet.beats/console-api';
import { isNonNil, strongEntries } from '@sweet.beats/types';
import { Context, Schema, SchemaAST as AST } from 'effect';
import { OpenApi } from 'effect/unstable/httpapi';
import { fieldsOf, flagOf, type Field, type FlagSpec } from './flags.ts';

// The contract, read once into a table the CLI dispatches on.
//
// `PublicApi` is the same declaration the SDK's client is generated from, so a
// command exists for an endpoint exactly when the client has a method for it,
// and nothing here names an endpoint. A flag is derived from a field of the
// endpoint's own schema (`flags.ts`); a field with no flat spelling is reached
// through `--data`, which is decoded through the same schema.

// Flags every command takes, which a derived flag may not shadow.
const GLOBAL_FLAGS = [
  'station',
  'token',
  'origin',
  'json',
  'help',
  'data',
  'all',
  'where',
] as const;

type ListInfo = {
  readonly resource: ListedResource;
  // The columns a table shows by default: the resource's own scalar fields in
  // the order its schema declares them, the row's key first.
  readonly columns: readonly string[];
};

// A schema that decodes and encodes with no services, which is what every schema
// in the contract is: the SDK's client asks for none, so neither may a request
// built for it. The endpoint walk types them `Top` and cannot say so.
export type PlainSchema = Schema.Codec<unknown, unknown>;

const isPlain = (_schema: Schema.Top): _schema is PlainSchema => true;

type PayloadSpec = {
  readonly schema: PlainSchema;
  readonly flags: readonly FlagSpec[];
  // Fields with no flat spelling, which only `--data` can carry.
  readonly dataOnly: readonly string[];
};

export type Operation = {
  readonly group: string;
  readonly name: string;
  readonly httpMethod: string;
  readonly path: string;
  readonly summary: string;
  readonly description: string;
  // Alternatives, each a set of `resource:verb` scopes that all must be held.
  readonly scopes: readonly (readonly string[])[];
  // Path parameters in path order: the positional arguments.
  readonly positionals: readonly string[];
  readonly paramsSchema: PlainSchema | undefined;
  readonly query: readonly FlagSpec[];
  readonly querySchema: PlainSchema | undefined;
  // The filterable fields, when the query takes a filter (`--where`).
  readonly filterFields: readonly string[] | undefined;
  readonly payload: PayloadSpec | undefined;
  readonly list: ListInfo | undefined;
  // Whether the endpoint declares request headers, all of them optional.
  readonly takesHeaders: boolean;
  // Derived flags dropped because their name is taken, by a global flag or by
  // another flag of the same command. Their fields move to `--data`.
  readonly collisions: readonly string[];
};

const isScoped = (key: string): key is keyof typeof operationScopes =>
  Object.hasOwn(operationScopes, key);

const lists: Readonly<Record<string, Readonly<Record<string, ListedResource>>>> = clientLists;

const listResource = (group: string, name: string): ListedResource | undefined =>
  Object.hasOwn(lists, group) ? lists[group]?.[name] : undefined;

const isScalarType = (ast: AST.AST): boolean => {
  const encoded = AST.toEncoded(ast);
  return (
    encoded._tag === 'String' ||
    encoded._tag === 'Number' ||
    encoded._tag === 'Boolean' ||
    encoded._tag === 'Literal' ||
    (encoded._tag === 'Union' && encoded.types.every(isScalarType)) ||
    encoded._tag === 'Null'
  );
};

const columnsOf = (resource: ListedResource): readonly string[] => {
  const scalars = fieldsOf(resource.item)
    .filter((field) => isScalarType(field.type))
    .map((field) => field.name);
  return [resource.key, ...scalars.filter((name) => name !== resource.key)];
};

const payloadSchemaOf = (endpoint: {
  readonly payload: ReadonlyMap<
    string,
    { readonly schemas: readonly [Schema.Top, ...Schema.Top[]] }
  >;
}): PlainSchema | undefined => {
  const [first] = [...endpoint.payload.values()];
  if (isNil(first)) {
    return undefined;
  }
  const [only, ...others] = first.schemas;
  const schema = others.length === 0 ? only : Schema.Union([only, ...others]);
  return isPlain(schema) ? schema : undefined;
};

const withoutCollisions = (
  flags: readonly (FlagSpec | undefined)[],
  taken: ReadonlySet<string>,
): { readonly kept: readonly FlagSpec[]; readonly dropped: readonly string[] } => {
  const seen = new Set(taken);
  const kept: FlagSpec[] = [];
  const dropped: string[] = [];
  flags.forEach((flag) => {
    if (isNil(flag)) {
      return;
    }
    if (seen.has(flag.flag)) {
      dropped.push(flag.flag);
      return;
    }
    seen.add(flag.flag);
    kept.push(flag);
  });
  return { kept, dropped };
};

// The filter's own fields, read off the decoded side of the query's `filter`
// (a JSON string on the wire).
const filterFieldsOf = (fields: readonly Field[]): readonly string[] | undefined => {
  const filter = fields.find((field) => field.name === 'filter');
  if (isNil(filter)) {
    return undefined;
  }
  const type = AST.toType(filter.type);
  const members = type._tag === 'Union' ? type.types : [type];
  return members.flatMap((member) =>
    member._tag === 'Objects'
      ? member.propertySignatures.flatMap((property) =>
          typeof property.name === 'string' ? [property.name] : [],
        )
      : [],
  );
};

const operationOf = (
  group: string,
  name: string,
  endpoint: {
    readonly method: string;
    readonly path: string;
    readonly params: Schema.Top | undefined;
    readonly query: Schema.Top | undefined;
    readonly headers: Schema.Top | undefined;
    readonly payload: ReadonlyMap<
      string,
      { readonly schemas: readonly [Schema.Top, ...Schema.Top[]] }
    >;
    readonly annotations: Context.Context<never>;
  },
  sugarFlags: ReadonlySet<string>,
): Operation => {
  const key = `${group}.${name}`;
  const queryFields = isNil(endpoint.query) ? [] : fieldsOf(endpoint.query);
  const payloadSchema = payloadSchemaOf(endpoint);
  const payloadFields = isNil(payloadSchema) ? [] : fieldsOf(payloadSchema);
  const taken = new Set<string>([...GLOBAL_FLAGS, ...sugarFlags]);
  const query = withoutCollisions(
    queryFields.filter((field) => field.name !== 'filter').map(flagOf),
    taken,
  );
  const payloadFlags = withoutCollisions(
    payloadFields.map(flagOf),
    new Set([...taken, ...query.kept.map((flag) => flag.flag)]),
  );
  const resource = listResource(group, name);
  return {
    group,
    name,
    httpMethod: endpoint.method,
    path: endpoint.path,
    summary: Context.getOrUndefined(endpoint.annotations, OpenApi.Summary) ?? '',
    description: Context.getOrUndefined(endpoint.annotations, OpenApi.Description) ?? '',
    scopes: isScoped(key) ? scopeSets(operationScopes[key]) : [],
    positionals: [...endpoint.path.matchAll(/:(\w+)/g)].flatMap((match) => match[1] ?? []),
    paramsSchema:
      isNonNil(endpoint.params) && isPlain(endpoint.params) ? endpoint.params : undefined,
    query: query.kept,
    querySchema: isNonNil(endpoint.query) && isPlain(endpoint.query) ? endpoint.query : undefined,
    filterFields: filterFieldsOf(queryFields),
    payload: isNil(payloadSchema)
      ? undefined
      : {
          schema: payloadSchema,
          flags: payloadFlags.kept,
          dataOnly: payloadFields
            .filter((field) => flagOf(field) === undefined)
            .map((field) => field.name),
        },
    takesHeaders: isNonNil(endpoint.headers),
    list: isNil(resource) ? undefined : { resource, columns: columnsOf(resource) },
    collisions: [...query.dropped, ...payloadFlags.dropped],
  };
};

// Every operation the contract declares, in declaration order. `sugar` names
// the flags a command adds on top of the derived ones, so a derived flag of the
// same name is reported rather than silently shadowed.
export const walkContract = (
  sugar: (group: string, name: string) => ReadonlySet<string> = () => new Set(),
): readonly Operation[] =>
  strongEntries(PublicApi.groups).flatMap(([group, definition]) =>
    strongEntries(definition.endpoints).map(([name, endpoint]) =>
      operationOf(group, name, endpoint, sugar(group, name)),
    ),
  );
