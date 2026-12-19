import { isNonNil } from '@sweet.beats/types';
import isNil from 'lodash/isNil.js';
import { SchemaAST as AST, type Schema } from 'effect';

// A command-line flag, derived from one field of an endpoint's schema.
//
// The shape is read off the field's *encoded* side, which is what a person can
// type: a query or path field is always text there (a number or a date arrives
// as a string and the schema decodes it), and a payload field is JSON, so a
// number is a number. What the flag cannot say (an object, a union of objects, a
// record) has no flag and is reached through `--data`.

type ScalarKind = 'text' | 'number' | 'boolean';

export type FlagSpec = {
  readonly key: string;
  readonly flag: string;
  readonly kind: ScalarKind;
  // A repeatable flag (and, on a query, a comma list), for a field that is an
  // array of scalars.
  readonly many: boolean;
  readonly choices: readonly string[];
  readonly required: boolean;
  // `null` is an accepted value, spelled `null`.
  readonly nullable: boolean;
  // The word shown in help: `<number>`, `a|b|c`, `<text>`.
  readonly label: string;
};

export type Field = {
  readonly name: string;
  readonly type: AST.AST;
  readonly optional: boolean;
};

type Shape = {
  readonly kind: ScalarKind;
  readonly many: boolean;
  readonly choices: readonly string[];
  readonly nullable: boolean;
};

type Member =
  | { readonly tag: 'scalar'; readonly kind: ScalarKind; readonly choices: readonly string[] }
  | { readonly tag: 'array'; readonly kind: ScalarKind; readonly choices: readonly string[] }
  | { readonly tag: 'null' }
  | { readonly tag: 'undefined' };

// Past this many, the choices are listed under the option rather than in its name.
export const MAX_INLINE_CHOICES = 6;

export const kebabCase = (key: string): string =>
  key.replaceAll(/([a-z0-9])([A-Z])/g, '$1-$2').toLowerCase();

const literalMember = (literal: AST.Literal['literal']): Member | undefined =>
  typeof literal === 'string'
    ? { tag: 'scalar', kind: 'text', choices: [literal] }
    : typeof literal === 'number'
      ? { tag: 'scalar', kind: 'number', choices: [`${literal}`] }
      : typeof literal === 'boolean'
        ? { tag: 'scalar', kind: 'boolean', choices: [] }
        : undefined;

const membersOf = (ast: AST.AST): readonly (Member | undefined)[] => {
  switch (ast._tag) {
    case 'String':
      return [{ tag: 'scalar', kind: 'text', choices: [] }];
    case 'Number':
      return [{ tag: 'scalar', kind: 'number', choices: [] }];
    case 'Boolean':
      return [{ tag: 'scalar', kind: 'boolean', choices: [] }];
    case 'Literal':
      return [literalMember(ast.literal)];
    case 'Null':
      return [{ tag: 'null' }];
    case 'Undefined':
      return [{ tag: 'undefined' }];
    case 'Union':
      return ast.types.flatMap(membersOf);
    case 'Arrays': {
      // A variadic array, which is also a non-empty one (a leading element of the
      // same shape); a fixed tuple is not a list.
      const inner = ast.rest.length === 1 ? [...ast.elements, ...ast.rest].flatMap(membersOf) : [];
      const [first] = inner;
      // An array of scalars, however many members the element's union has: an
      // array of event names is a list of one choice among many.
      return first?.tag === 'scalar' &&
        inner.every((member) => member?.tag === 'scalar' && member.kind === first.kind)
        ? [{ tag: 'array', kind: first.kind, choices: mergeChoices(inner.filter(isScalarMember)) }]
        : [undefined];
    }
    default:
      return [undefined];
  }
};

const isScalarMember = (
  member: Member | undefined,
): member is Member & { readonly tag: 'scalar' } => member?.tag === 'scalar';

const isMember = (member: Member | undefined): member is Member => isNonNil(member);

const mergeChoices = (members: readonly (Member & { readonly choices: readonly string[] })[]) =>
  members.some((member) => member.choices.length === 0)
    ? []
    : [...new Set(members.flatMap((member) => member.choices))];

// The one scalar (or array of scalars) a field's encoded type reduces to, when
// it reduces to one: `string | null` is a nullable text, `"a" | "b"` is a
// choice, `string | string[]` is a list.
const shapeOf = (ast: AST.AST): Shape | undefined => {
  const members = membersOf(AST.toEncoded(ast));
  if (!members.every(isMember)) {
    return undefined;
  }
  const nullable = members.some((member) => member.tag === 'null');
  const values = members.flatMap((member) =>
    member.tag === 'scalar' || member.tag === 'array' ? [member] : [],
  );
  const [first] = values;
  if (isNil(first) || values.some((member) => member.kind !== first.kind)) {
    return undefined;
  }
  return {
    kind: first.kind,
    many: values.some((member) => member.tag === 'array'),
    choices: mergeChoices(values),
    nullable,
  };
};

const decodesToNumber = (type: AST.AST): boolean => {
  const decoded = AST.toType(type);
  const members = decoded._tag === 'Union' ? decoded.types : [decoded];
  return (
    members.some((member) => member._tag === 'Number') &&
    members.every((member) => member._tag === 'Number' || member._tag === 'Undefined')
  );
};

// The label comes from the decoded side too: a query's `limit` is text on the
// wire and a number once decoded, and `<number>` is what the person should see.
const labelOf = (shape: Shape, type: AST.AST): string =>
  shape.choices.length > 0 && shape.choices.length <= MAX_INLINE_CHOICES
    ? shape.choices.join('|')
    : shape.kind === 'text' && decodesToNumber(type)
      ? '<number>'
      : `<${shape.kind}>`;

// The fields of an object schema's encoded side. A schema that is not one
// object (a union of payload shapes) has none a flag could name.
export const fieldsOf = (schema: Schema.Top): readonly Field[] => {
  // The declared fields keep their decoded side, which a label reads; their
  // encoded side is taken per field.
  const ast = schema.ast._tag === 'Objects' ? schema.ast : AST.toEncoded(schema.ast);
  return ast._tag === 'Objects'
    ? ast.propertySignatures.flatMap((property) =>
        typeof property.name === 'string'
          ? [
              {
                name: property.name,
                type: property.type,
                optional:
                  AST.isOptional(property.type) ||
                  membersOf(AST.toEncoded(property.type)).some(
                    (member) => member?.tag === 'undefined',
                  ),
              },
            ]
          : [],
      )
    : [];
};

// A field's flag, or nothing when the field has no flat spelling.
export const flagOf = (field: Field): FlagSpec | undefined => {
  const shape = shapeOf(field.type);
  return isNil(shape)
    ? undefined
    : {
        key: field.name,
        flag: kebabCase(field.name),
        kind: shape.kind,
        many: shape.many,
        choices: shape.choices,
        required: !field.optional,
        nullable: shape.nullable,
        label: labelOf(shape, field.type),
      };
};
