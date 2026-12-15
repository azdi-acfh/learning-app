const PREFERRED_RECORDING_MIME_TYPES = [
  "audio/mp4;codecs=mp4a.40.2",
  "audio/mp4",
  "audio/webm;codecs=opus",
  "audio/webm",
] as const;

/**
 * Picks the first supported MediaRecorder audio MIME type for the active browser
 * (preferring `audio/mp4` on iOS Safari/WebKit and `audio/webm` on Chromium/Android).
 */
export function pickSupportedRecordingMimeType(
  isTypeSupported?: (mimeType: string) => boolean
): string | undefined {
  const checker =
    isTypeSupported ??
    (typeof MediaRecorder !== "undefined" &&
    typeof MediaRecorder.isTypeSupported === "function"
      ? (mime: string) => MediaRecorder.isTypeSupported(mime)
      : undefined);

  if (!checker) return undefined;

  for (const candidate of PREFERRED_RECORDING_MIME_TYPES) {
    try {
      if (checker(candidate)) {
        return candidate;
      }
    } catch {
      // Ignore probe errors across restricted browser builds
    }
  }

  return undefined;
}

/**
 * Instantiates MediaRecorder using a browser-compatible MIME option when available,
 * falling back cleanly to browser defaults if constrained.
 */
export function createCompatibleAudioRecorder(stream: MediaStream): MediaRecorder {
  const mimeType = pickSupportedRecordingMimeType();
  if (mimeType) {
    try {
      return new MediaRecorder(stream, { mimeType });
    } catch {
      // Fall back to browser default container if constructor rejects option
    }
  }
  return new MediaRecorder(stream);
}

/**
 * Creates a playable audio Blob using the recorder's real container MIME type
 * (avoiding hardcoded `audio/webm` which fails playback on iOS Safari).
 */
export function buildRecordedAudioBlob(
  chunks: BlobPart[],
  recorderMimeType?: string,
  fallbackChunkType?: string
): Blob {
  const normalizedRecorder = recorderMimeType?.trim();
  if (normalizedRecorder) {
    return new Blob(chunks, { type: normalizedRecorder });
  }

  const normalizedChunk = fallbackChunkType?.trim();
  if (normalizedChunk) {
    return new Blob(chunks, { type: normalizedChunk });
  }

  return new Blob(chunks);
}
