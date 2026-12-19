// Standard Webhooks (https://www.standardwebhooks.com/) signature scheme —
// WebCrypto only, so this runs unchanged in Workers, browsers and Node.
//
// Signed content is `${id}.${timestamp}.${body}`; the key is the base64
// decode of the secret with its `whsec_` prefix stripped; a signature value
// is `v1,` followed by the base64 HMAC-SHA256 of that content. Timestamps are
// unix seconds, matching the spec's `webhook-timestamp` header.

import { isNonNil, Secret, strongEntries } from '@sweet.beats/types';
import { Schema } from 'effect';

const decodeWebhookSecret = Schema.decodeUnknownSync(Secret('webhookSecret'));

const WHSEC_PREFIX = 'whsec_';
const SIGNATURE_SCHEME = 'v1';

const base64ToBytes = (value: string): Uint8Array<ArrayBuffer> => {
  const binary = atob(value);
  const bytes = new Uint8Array(binary.length);
  bytes.forEach((_, index) => {
    bytes[index] = binary.charCodeAt(index);
  });
  return bytes;
};

const bytesToBase64 = (bytes: Uint8Array<ArrayBufferLike>): string =>
  btoa(Array.from(bytes, (byte) => String.fromCharCode(byte)).join(''));

const secretToKeyBytes = (secret: Secret<'webhookSecret'>): Uint8Array<ArrayBuffer> =>
  base64ToBytes(secret.startsWith(WHSEC_PREFIX) ? secret.slice(WHSEC_PREFIX.length) : secret);

const importHmacKey = (secret: Secret<'webhookSecret'>): Promise<CryptoKey> =>
  crypto.subtle.importKey(
    'raw',
    secretToKeyBytes(secret),
    { name: 'HMAC', hash: 'SHA-256' },
    false,
    ['sign'],
  );

const signContent = async (secret: Secret<'webhookSecret'>, content: string): Promise<string> => {
  const key = await importHmacKey(secret);
  const signature = await crypto.subtle.sign('HMAC', key, new TextEncoder().encode(content));
  return bytesToBase64(new Uint8Array(signature));
};

export type SignedHeaders = {
  readonly 'webhook-id': string;
  readonly 'webhook-timestamp': string;
  readonly 'webhook-signature': string;
};

export const signWebhook = async (input: {
  readonly id: string;
  readonly timestamp: number;
  readonly body: string;
  readonly secrets: readonly Secret<'webhookSecret'>[];
}): Promise<SignedHeaders> => {
  const content = `${input.id}.${input.timestamp}.${input.body}`;
  const values = await Promise.all(
    input.secrets.map(
      async (secret) => `${SIGNATURE_SCHEME},${await signContent(secret, content)}`,
    ),
  );
  return {
    'webhook-id': input.id,
    'webhook-timestamp': String(input.timestamp),
    'webhook-signature': values.join(' '),
  };
};

const getHeader = (
  headers: Headers | Record<string, string | undefined>,
  name: string,
): string | undefined => {
  if (headers instanceof Headers) {
    return headers.get(name) ?? undefined;
  }
  const entry = strongEntries(headers).find(([key]) => key.toLowerCase() === name.toLowerCase());
  return entry?.[1];
};

// Fixed-time byte comparison. `crypto.subtle.timingSafeEqual` is not
// available in every runtime this package targets (browsers, current
// workerd), so the fallback below is the actual comparison path, not a rare
// edge case — it always runs the full length regardless of where bytes
// differ.
const timingSafeEqualBytes = (a: Uint8Array, b: Uint8Array): boolean => {
  if (a.length !== b.length) {
    return false;
  }
  const diff = a.reduce((accumulated, byte, index) => accumulated | (byte ^ (b[index] ?? 0)), 0);
  return diff === 0;
};

const parseSignatureValues = (header: string): readonly string[] =>
  header
    .split(' ')
    .filter((value) => value.startsWith(`${SIGNATURE_SCHEME},`))
    .map((value) => value.slice(SIGNATURE_SCHEME.length + 1));

const decodeBase64Safe = (value: string): Uint8Array | undefined => {
  try {
    return base64ToBytes(value);
  } catch {
    return undefined;
  }
};

export const verifyWebhook = async (
  headers: Headers | Record<string, string | undefined>,
  rawBody: string,
  secret: Secret<'webhookSecret'>,
  options?: { readonly toleranceSeconds?: number; readonly now?: number },
): Promise<boolean> => {
  try {
    const id = getHeader(headers, 'webhook-id');
    const timestampHeader = getHeader(headers, 'webhook-timestamp');
    const signatureHeader = getHeader(headers, 'webhook-signature');
    if (!isNonNil(id) || !isNonNil(timestampHeader) || !isNonNil(signatureHeader)) {
      return false;
    }

    const timestamp = Number(timestampHeader);
    if (!Number.isFinite(timestamp)) {
      return false;
    }

    const toleranceSeconds = options?.toleranceSeconds ?? 300;
    const now = options?.now ?? Date.now() / 1000;
    if (Math.abs(now - timestamp) > toleranceSeconds) {
      return false;
    }

    const content = `${id}.${timestampHeader}.${rawBody}`;
    const expectedBase64 = await signContent(secret, content);
    const expectedBytes = base64ToBytes(expectedBase64);

    return parseSignatureValues(signatureHeader).some((candidate) => {
      const candidateBytes = decodeBase64Safe(candidate);
      return isNonNil(candidateBytes) && timingSafeEqualBytes(candidateBytes, expectedBytes);
    });
  } catch {
    return false;
  }
};

export const generateSecret = (): Secret<'webhookSecret'> => {
  const bytes = new Uint8Array(32);
  crypto.getRandomValues(bytes);
  return decodeWebhookSecret(`${WHSEC_PREFIX}${bytesToBase64(bytes)}`);
};
