export type Id3Tags = {
  readonly title: string | null;
  readonly artist: string | null;
  readonly album: string | null;
  // The recording's ISRC as the tag wrote it (`TSRC`), unchecked here: the
  // caller decides what to do with one that is not an ISRC.
  readonly isrc: string | null;
  // The publisher frame (`TPUB`), which is where taggers put the label.
  readonly label: string | null;
  // The composer frame (`TCOM` / `TCM`), which feeds BMI/ASCAP writer credits.
  readonly composer: string | null;
};

const NO_TAGS = {
  title: null,
  artist: null,
  album: null,
  isrc: null,
  label: null,
  composer: null,
} as const satisfies Id3Tags;

const ID3V1_BYTES = 128;
const ID3V2_HEADER_BYTES = 10;

// The frame ids that carry each field, by tag version: v2.2 names are three
// characters, v2.3 and v2.4 four.
const FRAME_FIELD = {
  TT2: 'title',
  TIT2: 'title',
  TP1: 'artist',
  TPE1: 'artist',
  TAL: 'album',
  TALB: 'album',
  TRC: 'isrc',
  TSRC: 'isrc',
  TPB: 'label',
  TPUB: 'label',
  TCM: 'composer',
  TCOM: 'composer',
} as const satisfies Record<string, keyof Id3Tags>;

type FrameId = keyof typeof FRAME_FIELD;

const isFrameId = (id: string): id is FrameId => id in FRAME_FIELD;

const ascii = (bytes: Uint8Array, start: number, length: number): string =>
  String.fromCharCode(...bytes.subarray(start, start + length));

const synchsafe = (bytes: Uint8Array, offset: number): number =>
  ((bytes[offset] ?? 0) << 21) |
  ((bytes[offset + 1] ?? 0) << 14) |
  ((bytes[offset + 2] ?? 0) << 7) |
  (bytes[offset + 3] ?? 0);

const bigEndian = (bytes: Uint8Array, offset: number, width: number): number =>
  bytes.subarray(offset, offset + width).reduce((total, byte) => total * 256 + byte, 0);

// Text-frame encodings, by their first byte. UTF-16 with a byte-order mark
// (1) states its own order; encoding 2 is big-endian with none.
const decodeText = (data: Uint8Array): string | null => {
  const encoding = data[0] ?? 0;
  const body = data.subarray(1);
  const text = (() => {
    if (encoding === 1) {
      const littleEndian = body[0] === 0xff && body[1] === 0xfe;
      const withBom = littleEndian || (body[0] === 0xfe && body[1] === 0xff);
      return new TextDecoder(littleEndian ? 'utf-16le' : 'utf-16be').decode(
        withBom ? body.subarray(2) : body,
      );
    }
    if (encoding === 2) {
      return new TextDecoder('utf-16be').decode(body);
    }
    return new TextDecoder(encoding === 3 ? 'utf-8' : 'latin1').decode(body);
  })();
  // v2.4 separates several values with a NUL; the first is the one shown.
  const first = text.split('\u0000')[0]?.trim() ?? '';
  return first === '' ? null : first;
};

// Reverses the unsynchronisation flag: the writer inserted a zero after every
// 0xFF so the tag could not imitate an MPEG sync word.
const unsynchronise = (bytes: Uint8Array): Uint8Array => {
  return bytes.filter((byte, index) => !(byte === 0 && bytes[index - 1] === 0xff));
};

const readV2 = (bytes: Uint8Array): Id3Tags | null => {
  if (bytes.length < ID3V2_HEADER_BYTES || ascii(bytes, 0, 3) !== 'ID3') {
    return null;
  }
  const major = bytes[3] ?? 0;
  if (major < 2 || major > 4) {
    return null;
  }
  const flags = bytes[5] ?? 0;
  const tagEnd = Math.min(bytes.length, ID3V2_HEADER_BYTES + synchsafe(bytes, 6));
  const raw = bytes.subarray(ID3V2_HEADER_BYTES, tagEnd);
  const tag = (flags & 0x80) !== 0 ? unsynchronise(raw) : raw;
  const extended = major >= 3 && (flags & 0x40) !== 0;
  const start = extended ? (major === 4 ? synchsafe(tag, 0) : 4 + bigEndian(tag, 0, 4)) : 0;
  const idWidth = major === 2 ? 3 : 4;
  const headerWidth = major === 2 ? 6 : 10;

  const found: { -readonly [Field in keyof Id3Tags]: string | null } = { ...NO_TAGS };
  const walk = (offset: number): void => {
    if (offset + headerWidth > tag.length || (tag[offset] ?? 0) === 0) {
      return;
    }
    const id = ascii(tag, offset, idWidth);
    const size =
      major === 2
        ? bigEndian(tag, offset + 3, 3)
        : major === 4
          ? synchsafe(tag, offset + 4)
          : bigEndian(tag, offset + 4, 4);
    const dataStart = offset + headerWidth;
    if (size <= 0 || dataStart + size > tag.length) {
      return;
    }
    if (isFrameId(id)) {
      const field = FRAME_FIELD[id];
      found[field] ??= decodeText(tag.subarray(dataStart, dataStart + size));
    }
    walk(dataStart + size);
  };
  walk(start);
  return found;
};

const v1Field = (bytes: Uint8Array, start: number, length: number): string | null => {
  const text = new TextDecoder('latin1')
    .decode(bytes.subarray(start, start + length))
    .split('\u0000')[0]
    ?.trim();
  return text === undefined || text === '' ? null : text;
};

const readV1 = (bytes: Uint8Array): Id3Tags | null => {
  if (bytes.length < ID3V1_BYTES) {
    return null;
  }
  const tail = bytes.subarray(bytes.length - ID3V1_BYTES);
  if (ascii(tail, 0, 3) !== 'TAG') {
    return null;
  }
  return {
    title: v1Field(tail, 3, 30),
    artist: v1Field(tail, 33, 30),
    album: v1Field(tail, 63, 30),
    isrc: null,
    label: null,
    composer: null,
  };
};

// Title, artist, album, ISRC, label and composer from a file's own tags: ID3v2
// at the head, with ID3v1 at the tail filling whatever v2 left empty. Any of
// them may be null; a file with no tag reads as all of them null. ID3v1 has no
// ISRC, label or composer.
export const readId3 = (bytes: Uint8Array): Id3Tags => {
  const v2 = readV2(bytes);
  const v1 = readV1(bytes);
  return {
    title: v2?.title ?? v1?.title ?? null,
    artist: v2?.artist ?? v1?.artist ?? null,
    album: v2?.album ?? v1?.album ?? null,
    isrc: v2?.isrc ?? null,
    label: v2?.label ?? null,
    composer: v2?.composer ?? null,
  };
};
