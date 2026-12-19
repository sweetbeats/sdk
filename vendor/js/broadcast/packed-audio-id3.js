// packages/broadcast/src/packed-audio-id3.ts
var TIMESTAMP_MODULUS = 1n << 33n;
var desynchsafe = (bytes, offset) => (bytes[offset] ?? 0) << 21 | (bytes[offset + 1] ?? 0) << 14 | (bytes[offset + 2] ?? 0) << 7 | (bytes[offset + 3] ?? 0);
var stripPackedAudioId3 = (bytes) => {
  if (bytes.length < 10 || bytes[0] !== 73 || // 'I'
  bytes[1] !== 68 || // 'D'
  bytes[2] !== 51) {
    return bytes;
  }
  const tagSize = 10 + desynchsafe(bytes, 6);
  return bytes.subarray(Math.min(tagSize, bytes.length));
};
export {
  stripPackedAudioId3
};
