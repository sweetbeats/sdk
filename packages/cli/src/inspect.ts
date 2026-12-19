import { Isrc, type MediaType } from '@sweet.beats/types';
import { Option, Schema } from 'effect';
import { basename, extname } from 'node:path';
import { measure } from './audio.ts';
import { hashOf, type ContentHash } from './hash.ts';
import { readId3 } from './id3.ts';

export type Inspection = {
  readonly sha256: ContentHash;
  readonly bytes: number;
  readonly title: string;
  readonly artist: string | null;
  readonly album: string | null;
  readonly isrc: Isrc | null;
  readonly label: string | null;
  readonly composer: string | null;
  // Things worth telling the person that did not stop the file: an ISRC tag
  // that is not an ISRC, which is left off the track.
  readonly warnings: readonly string[];
  readonly contentType: MediaType;
  readonly durationMs: number;
};

const decodeIsrc = Schema.decodeUnknownOption(Isrc);

// Everything the plan needs from one file's bytes. The title falls back to the
// file name without its extension, so a file with no tags is still named.
// Throws with the reason when the duration cannot be measured, because a track
// cannot be registered without one.
export const inspectBytes = (name: string, bytes: Uint8Array): Inspection => {
  const measured = measure(name, bytes);
  if (typeof measured === 'string') {
    throw new Error(measured);
  }
  const tags = readId3(bytes);
  const isrc = tags.isrc === null ? Option.none() : decodeIsrc(tags.isrc);
  return {
    sha256: hashOf(bytes),
    bytes: bytes.length,
    title: tags.title ?? basename(name, extname(name)).trim(),
    artist: tags.artist,
    album: tags.album,
    isrc: Option.getOrNull(isrc),
    label: tags.label,
    composer: tags.composer,
    warnings:
      tags.isrc !== null && Option.isNone(isrc)
        ? [`ignored the ISRC tag ${JSON.stringify(tags.isrc)}: it is not an ISRC`]
        : [],
    contentType: measured.contentType,
    durationMs: measured.durationMs,
  };
};
