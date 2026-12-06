/**
 * Portable Itty-Bitty URL Encoder & Decoder
 * Preserves 100% fragment compatibility with C:\itty-blog (#<encodedTitle>/<base64urlDeflate>)
 */

const zlib = require('zlib');
const fs = require('fs');
const path = require('path');

const MAX_RAW_BYTES = 32768;
const OPTIMAL_COMPRESSED_BYTES = 4000;

function toBase64Url(buffer) {
  return buffer
    .toString('base64')
    .replace(/\+/g, '-')
    .replace(/\//g, '_')
    .replace(/=+$/, '');
}

function fromBase64Url(base64url) {
  if (!base64url || typeof base64url !== 'string') {
    throw new Error('Empty or invalid base64url payload.');
  }
  const normalized = base64url.replace(/-/g, '+').replace(/_/g, '/');
  const pad = (4 - (normalized.length % 4)) % 4;
  return Buffer.from(normalized + '='.repeat(pad), 'base64');
}

function encodeMarkdown(markdown, title = '') {
  if (typeof markdown !== 'string' || markdown.trim().length === 0) {
    throw new Error('Markdown content must be a non-empty string.');
  }
  const rawSize = Buffer.byteLength(markdown, 'utf8');
  if (rawSize > MAX_RAW_BYTES) {
    throw new Error(
      `Markdown too large: ${rawSize} bytes (max ${MAX_RAW_BYTES} bytes).`
    );
  }

  const compressed = zlib.deflateSync(Buffer.from(markdown, 'utf8'), {
    level: zlib.constants.Z_BEST_COMPRESSION,
  });
  const compressedSize = compressed.length;
  const payload = toBase64Url(compressed);
  const titleEncoded = encodeURIComponent(String(title || 'Untitled').slice(0, 64));
  const hash = `${titleEncoded}/${payload}`;

  return {
    hash,
    url: `decoder.html#${hash}`,
    payload,
    rawSize,
    compressedSize,
    compressionRatio: ((1 - compressedSize / rawSize) * 100).toFixed(1),
    withinSocialLimit: compressedSize <= OPTIMAL_COMPRESSED_BYTES,
  };
}

function decodeHash(hashFragment) {
  const clean = String(hashFragment || '').replace(/^#/, '');
  if (!clean) {
    throw new Error('No hash fragment provided.');
  }
  const slashIdx = clean.indexOf('/');
  const title = slashIdx >= 0 ? decodeURIComponent(clean.slice(0, slashIdx)) : 'Untitled';
  const payload = slashIdx >= 0 ? clean.slice(slashIdx + 1) : clean;
  const bytes = fromBase64Url(payload);

  const attempts = [
    () => zlib.inflateSync(bytes).toString('utf8'),
    () => zlib.inflateRawSync(bytes).toString('utf8'),
    () => zlib.gunzipSync(bytes).toString('utf8'),
  ];

  for (const fn of attempts) {
    try {
      return { title, text: fn() };
    } catch {
      // try next algorithm
    }
  }
  throw new Error('Could not decompress payload using deflate, deflate-raw, or gzip.');
}

if (require.main === module) {
  const [filePath, titleArg] = process.argv.slice(2);
  if (!filePath) {
    console.error('Usage: node src/encoder.js <markdown-file> [title]');
    process.exit(1);
  }
  const markdown = fs.readFileSync(filePath, 'utf8');
  const title = titleArg || path.basename(filePath, '.md');
  const result = encodeMarkdown(markdown, title);
  console.log(JSON.stringify(result, null, 2));
}

module.exports = {
  MAX_RAW_BYTES,
  OPTIMAL_COMPRESSED_BYTES,
  encodeMarkdown,
  decodeHash,
  toBase64Url,
  fromBase64Url,
};
