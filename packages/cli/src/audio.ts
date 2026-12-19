import {
  detectFraming,
  FRAMING_CONTENT_TYPE,
  scanFrames,
  totalDurationMs,
} from '@sweet.beats/broadcast/audio-frames';
import { stripPackedAudioId3 } from '@sweet.beats/broadcast/packed-audio-id3';
import { MediaType } from '@sweet.beats/types';
import { Schema } from 'effect';
import { extname } from 'node:path';

// The station cuts a track into segments from MP3 or ADTS-AAC frames and calls
// it ready only once that cut exists (`workers/console/src/media/segment.ts`).
// Any other container uploads fine and then never reports ready, so the walk
// names these two and reports the rest as skipped rather than waiting on them.
const CUTTABLE = { '.mp3': 'mp3', '.aac': 'adts' } as const;

// Containers the console's picker also accepts and the station cannot cut.
const UNCUTTABLE = new Set(['.m4a', '.wav', '.flac', '.ogg', '.opus']);

export type FileKind = 'cuttable' | 'uncuttable' | 'other';

export const kindOf = (name: string): FileKind => {
  const extension = extname(name).toLowerCase();
  return extension in CUTTABLE ? 'cuttable' : UNCUTTABLE.has(extension) ? 'uncuttable' : 'other';
};

const decodeMediaType = Schema.decodeUnknownSync(MediaType);

export type Measured = { readonly contentType: MediaType; readonly durationMs: number };

// The duration is measured here because the station cannot: a Worker has no
// codecs, and `durationMs` is the term the rotation clock walks. The frames
// are summed rather than estimated from size and bitrate, so a VBR file is
// exact. Returns the reason on failure.
export const measure = (name: string, bytes: Uint8Array): Measured | string => {
  const extension = extname(name).toLowerCase();
  if (!(extension in CUTTABLE)) {
    return `${extension === '' ? 'a file with no extension' : extension} is not MP3 or AAC`;
  }
  const body = stripPackedAudioId3(bytes);
  const framing = detectFraming(body);
  if (framing === null) {
    return 'no MP3 or ADTS-AAC frames found in the file';
  }
  const { frames } = scanFrames(body, framing);
  const durationMs = Math.round(totalDurationMs(frames));
  return durationMs > 0
    ? { contentType: decodeMediaType(FRAMING_CONTENT_TYPE[framing]), durationMs }
    : 'the file holds no complete audio frame';
};
