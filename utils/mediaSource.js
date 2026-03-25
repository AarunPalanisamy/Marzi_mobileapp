const VIDEO_EXT = new Set(['mp4', 'm4v', 'webm', 'mov', 'mkv', 'm3u8']);
const IMAGE_EXT = new Set(['jpg', 'jpeg', 'png', 'gif', 'webp', 'avif', 'bmp', 'heic', 'svg']);

/**
 * Infer `video` | `image` from a remote URL path (query string stripped).
 * @param {string | undefined | null} uri
 * @returns {'video' | 'image' | null}
 */
export function inferMediaKindFromUri(uri) {
  if (!uri || typeof uri !== 'string') return null;
  const path = uri.split('?')[0] ?? '';
  const dot = path.lastIndexOf('.');
  if (dot === -1) return null;
  const ext = path.slice(dot + 1).toLowerCase();
  if (VIDEO_EXT.has(ext)) return 'video';
  if (IMAGE_EXT.has(ext)) return 'image';
  return null;
}

/**
 * @param {'image' | 'video' | 'auto'} mediaType
 * @param {string | undefined | null} uri
 */
export function resolveMediaKind(mediaType, uri) {
  if (mediaType === 'image' || mediaType === 'video') return mediaType;
  const inferred = inferMediaKindFromUri(uri);
  if (inferred) return inferred;
  return 'image';
}
