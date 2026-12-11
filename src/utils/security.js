// src/utils/security.js
// Defensive URL & media sanitization helpers for data loaded from Firestore or external sources.

const SAFE_EXTERNAL_PROTOCOLS = new Set(["https:", "http:"]);
const YOUTUBE_ID_REGEX = /^[a-zA-Z0-9_-]{11}$/;

/**
 * Validates that an external link uses an explicit http(s) protocol.
 * Returns null for javascript:, data:, vbscript:, or malformed URLs.
 */
export const sanitizeExternalUrl = (url) => {
  if (typeof url !== "string") return null;
  const trimmed = url.trim();
  if (!trimmed) return null;

  try {
    const parsed = new URL(trimmed);
    if (!SAFE_EXTERNAL_PROTOCOLS.has(parsed.protocol)) {
      return null;
    }
    return parsed.toString();
  } catch {
    return null;
  }
};

/**
 * Validates an image/media asset URL (allows https/http or root-relative /path assets).
 * Blocks protocol-relative URLs (//evil.com) and unsafe schemes.
 */
export const sanitizeAssetUrl = (url, fallback = "") => {
  if (typeof url !== "string") return fallback;
  const trimmed = url.trim();
  if (!trimmed) return fallback;

  if (trimmed.startsWith("/") && !trimmed.startsWith("//")) {
    return trimmed;
  }

  return sanitizeExternalUrl(trimmed) || fallback;
};

/**
 * Extracts and strictly validates an 11-character YouTube video ID from a YouTube URL.
 */
export const extractYouTubeId = (url) => {
  if (typeof url !== "string") return "";
  const trimmed = url.trim();
  if (!trimmed) return "";

  const match = trimmed.match(
    /(?:youtu\.be\/|youtube(?:-nocookie)?\.com\/(?:embed\/|v\/|watch\?v=|shorts\/))([a-zA-Z0-9_-]{11})(?:[?&#/]|$)/
  );
  const candidate = match?.[1] || "";
  return YOUTUBE_ID_REGEX.test(candidate) ? candidate : "";
};
