import isNil from 'lodash/isNil.js';
import type { showsFilterSchema, tokenMintInputSchema } from '@sweet.beats/console-api';
import type { OperationRef } from './aliases.ts';

// Flags that are not one field of a schema: a spelling a person would use for
// something the schema states more generally. Each names the operation it
// belongs to, typed against the client, and what it contributes is typed against
// the filter or payload field it fills.

export class UsageError extends Error {
  constructor(message: string) {
    super(message);
    this.name = 'UsageError';
  }
}

export type Contribution = {
  // `field` to the value it must equal.
  readonly filter?: Readonly<Record<string, string>>;
  readonly payload?: Readonly<Record<string, unknown>>;
};

type SugarContext = {
  // The member the credential belongs to, which a station only answers for a
  // member credential.
  readonly me: () => Promise<string>;
};

export type Sugar = {
  readonly operation: OperationRef;
  readonly flag: string;
  readonly label: string;
  readonly help: string;
  readonly apply: (values: readonly string[], context: SugarContext) => Promise<Contribution>;
};

const scopesOf = (values: readonly string[]): Record<string, string[]> =>
  values.reduce<Record<string, string[]>>((scopes, value) => {
    const [resource, verb, ...rest] = value.split(':');
    if (isNil(resource) || resource === '' || isNil(verb) || verb === '' || rest.length > 0) {
      throw new UsageError(`--scope takes resource:verb, like plays:view, got "${value}"`);
    }
    return { ...scopes, [resource]: [...(scopes[resource] ?? []), verb] };
  }, {});

export const sugars = [
  {
    operation: ['shows', 'list'],
    flag: 'host',
    label: '<member id|me>',
    help: "only the shows this member hosts (me is the credential's own member)",
    apply: async ([value], context) => ({
      filter: {
        hostId: value === 'me' ? await context.me() : (value ?? ''),
      } satisfies Partial<Record<keyof typeof showsFilterSchema.fields, string>>,
    }),
  },
  {
    operation: ['tokens', 'mint'],
    flag: 'scope',
    label: '<resource:verb>',
    help: 'a scope the token holds (repeatable), like plays:view',
    apply: async (values) => ({
      payload: { scopes: scopesOf(values) } satisfies Partial<
        Record<keyof typeof tokenMintInputSchema.fields, unknown>
      >,
    }),
  },
] as const satisfies readonly Sugar[];
