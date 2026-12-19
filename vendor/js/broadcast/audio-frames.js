// packages/broadcast/src/audio-frames.ts
var MP3_BITRATES_V1 = [
  0,
  32,
  40,
  48,
  56,
  64,
  80,
  96,
  112,
  128,
  160,
  192,
  224,
  256,
  320,
  0
];
var MP3_BITRATES_V2 = [0, 8, 16, 24, 32, 40, 48, 56, 64, 80, 96, 112, 128, 144, 160, 0];
var MP3_SAMPLE_RATES = {
  // MPEG 2.5 / reserved / MPEG 2 / MPEG 1, indexed by the version bits.
  0: [11025, 12e3, 8e3, 0],
  1: [0, 0, 0, 0],
  2: [22050, 24e3, 16e3, 0],
  3: [44100, 48e3, 32e3, 0]
};
var ADTS_SAMPLE_RATES = [
  96e3,
  88200,
  64e3,
  48e3,
  44100,
  32e3,
  24e3,
  22050,
  16e3,
  12e3,
  11025,
  8e3,
  7350,
  0,
  0,
  0
];
var isMp3Sync = (b0, b1) => b0 === 255 && (b1 & 224) === 224 && (b1 >> 1 & 3) !== 0 && (b1 >> 3 & 3) !== 1;
var isAdtsSync = (b0, b1) => b0 === 255 && (b1 & 240) === 240 && (b1 >> 1 & 3) === 0;
var mp3Frame = (bytes, offset) => {
  const b1 = bytes[offset + 1] ?? 0;
  const b2 = bytes[offset + 2] ?? 0;
  const versionBits = b1 >> 3 & 3;
  const isVersion1 = versionBits === 3;
  const bitrate = (isVersion1 ? MP3_BITRATES_V1 : MP3_BITRATES_V2)[b2 >> 4 & 15] ?? 0;
  const sampleRate = MP3_SAMPLE_RATES[versionBits][b2 >> 2 & 3] ?? 0;
  if (bitrate === 0 || sampleRate === 0) {
    return null;
  }
  const padding = b2 >> 1 & 1;
  const samples = isVersion1 ? 1152 : 576;
  const length = Math.floor(samples / 8 * 1e3 * (bitrate / sampleRate)) + padding;
  return length <= 0 ? null : { offset, length, durationMs: samples / sampleRate * 1e3 };
};
var adtsFrame = (bytes, offset) => {
  const b2 = bytes[offset + 2] ?? 0;
  const b3 = bytes[offset + 3] ?? 0;
  const b4 = bytes[offset + 4] ?? 0;
  const b5 = bytes[offset + 5] ?? 0;
  const b6 = bytes[offset + 6] ?? 0;
  const sampleRate = ADTS_SAMPLE_RATES[b2 >> 2 & 15] ?? 0;
  const length = (b3 & 3) << 11 | b4 << 3 | b5 >> 5 & 7;
  if (sampleRate === 0 || length < 7) {
    return null;
  }
  const blocks = (b6 & 3) + 1;
  return { offset, length, durationMs: 1024 * blocks / sampleRate * 1e3 };
};
var HEADER_BYTES = { mp3: 4, adts: 7 };
var FRAME_READERS = { mp3: mp3Frame, adts: adtsFrame };
var confirmsFraming = (bytes, offset, framing) => {
  const frame = FRAME_READERS[framing](bytes, offset);
  if (frame === null) {
    return false;
  }
  const b0 = bytes[offset + frame.length] ?? 0;
  const b1 = bytes[offset + frame.length + 1] ?? 0;
  return framing === "adts" ? isAdtsSync(b0, b1) : isMp3Sync(b0, b1);
};
var detectFraming = (bytes, from = 0) => {
  for (let offset = from; offset < bytes.length - 1; offset += 1) {
    const b0 = bytes[offset] ?? 0;
    const b1 = bytes[offset + 1] ?? 0;
    if (isAdtsSync(b0, b1) && confirmsFraming(bytes, offset, "adts")) {
      return "adts";
    }
    if (isMp3Sync(b0, b1) && confirmsFraming(bytes, offset, "mp3")) {
      return "mp3";
    }
  }
  return null;
};
var scanFrames = (bytes, framing) => {
  const headerBytes = HEADER_BYTES[framing];
  const readFrame = FRAME_READERS[framing];
  const frames = [];
  let offset = 0;
  while (offset + headerBytes <= bytes.length) {
    const b0 = bytes[offset] ?? 0;
    const b1 = bytes[offset + 1] ?? 0;
    const synced = framing === "adts" ? isAdtsSync(b0, b1) : isMp3Sync(b0, b1);
    if (!synced) {
      offset += 1;
      continue;
    }
    const frame = readFrame(bytes, offset);
    if (frame === null) {
      offset += 1;
      continue;
    }
    if (offset + frame.length > bytes.length) {
      break;
    }
    frames.push(frame);
    offset += frame.length;
  }
  return { frames, consumed: offset };
};
var totalDurationMs = (frames) => frames.reduce((total, frame) => total + frame.durationMs, 0);
var FRAMING_CONTENT_TYPE = {
  mp3: "audio/mpeg",
  adts: "audio/aac"
};
export {
  FRAMING_CONTENT_TYPE,
  detectFraming,
  scanFrames,
  totalDurationMs
};
