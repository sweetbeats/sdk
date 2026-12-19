import type { Track } from '@sweet.beats/db';
import type { MediaType, Uuid } from '@sweet.beats/types';
import { isNonNil } from '@sweet.beats/types';
import { originOf, type SweetBeatsConfig } from './config.ts';

// The byte plane's address for a track's audio is the JSON resource's own
// address with `/audio` appended (`workers/console/src/media/upload.ts`).
const audioPath = (trackId: Uuid<Track>): string => `/api/v1/tracks/${trackId}/audio`;

// How much of a refusal's body is kept: enough to read the reason, not a page
// of HTML from a proxy in front of the station.
const REASON_CHARS = 300;

export class AudioUploadRefused extends Error {
  readonly status: number;

  constructor(status: number, reason: string) {
    super(`the station answered ${status}${reason === '' ? '' : `: ${reason}`}`);
    this.name = 'AudioUploadRefused';
    this.status = status;
  }
}

export type AudioUpload = {
  readonly trackId: Uuid<Track>;
  // A `Blob` states its own length, which the station requires (`411` without
  // it) because R2 refuses a stream whose size it does not know. A
  // file-backed `Blob` is read as it is sent, never held in memory whole.
  readonly body: Blob;
  readonly contentType: MediaType;
};

// Puts the bytes for a track the JSON API already registered. Idempotent: the
// object key derives from the track id, so a retry lands in the same place and
// a second upload replaces the audio and re-cuts it.
export const uploadTrackAudio = async (
  config: SweetBeatsConfig,
  upload: AudioUpload,
): Promise<void> => {
  const send = isNonNil(config.fetch) ? config.fetch : globalThis.fetch;
  const response = await send(new URL(audioPath(upload.trackId), originOf(config)), {
    method: 'PUT',
    headers: { authorization: `Bearer ${config.token}`, 'content-type': upload.contentType },
    body: upload.body,
  });
  if (response.ok) {
    await response.body?.cancel();
    return;
  }
  const reason = await response.text().catch(() => '');
  throw new AudioUploadRefused(response.status, reason.slice(0, REASON_CHARS));
};
