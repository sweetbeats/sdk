import type { SweetBeatsPromiseClient } from '@sweet.beats/sdk';

// The contract names an operation by its group and method (`library.tracks`,
// `shows.remove`); the design names the commands a person types (`tracks list`,
// `shows delete`). Where the two differ, this table says so, and its targets are
// typed against the client, so renaming a method in the contract stops this file
// compiling rather than leaving a command that answers "no such operation".
// Everything the contract names is also reachable by its own spelling.

type ClientGroups = Omit<SweetBeatsPromiseClient, 'events' | 'paginate'>;

export type OperationRef = {
  [Group in keyof ClientGroups & string]: readonly [Group, keyof ClientGroups[Group] & string];
}[keyof ClientGroups & string];

export type Alias = {
  readonly words: readonly [string, string];
  readonly target: OperationRef;
};

export const aliases = [
  { words: ['tracks', 'list'], target: ['library', 'tracks'] },
  { words: ['tracks', 'get'], target: ['library', 'get'] },
  { words: ['tracks', 'create'], target: ['library', 'createTrack'] },
  { words: ['tracks', 'update'], target: ['library', 'updateTrack'] },
  { words: ['tracks', 'tag'], target: ['library', 'setTags'] },
  { words: ['tracks', 'delete'], target: ['library', 'removeTrack'] },
  { words: ['tracks', 'resegment'], target: ['library', 'resegment'] },
  { words: ['tracks', 'reject-match'], target: ['library', 'rejectMatch'] },
  { words: ['roles', 'delete'], target: ['roles', 'remove'] },
  { words: ['play-exports', 'delete'], target: ['playExports', 'remove'] },
  { words: ['shows', 'delete'], target: ['shows', 'remove'] },
  { words: ['schedule', 'delete'], target: ['schedule', 'remove'] },
  { words: ['views', 'delete'], target: ['views', 'remove'] },
  { words: ['webhooks', 'delete'], target: ['webhooks', 'remove'] },
] as const satisfies readonly Alias[];
