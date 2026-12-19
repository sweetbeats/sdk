import { Schema } from 'effect';
import { createHash } from 'node:crypto';

// A SHA-256 of a file's bytes, as lowercase hex.
export type ContentHash = string & { _contentHashBrand: 'ContentHash' };
export const ContentHash = Schema.String.pipe(
  Schema.refine((value: string): value is ContentHash => /^[0-9a-f]{64}$/.test(value)),
);

const decodeHash = Schema.decodeUnknownSync(ContentHash);

export const hashOf = (bytes: Uint8Array): ContentHash =>
  decodeHash(createHash('sha256').update(bytes).digest('hex'));
