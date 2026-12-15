import assert from "node:assert/strict";
import { describe, it } from "node:test";
import {
  buildRecordedAudioBlob,
  pickSupportedRecordingMimeType,
} from "./mediaRecorderUtils.ts";

describe("mediaRecorderUtils", () => {
  it("selects mp4 on iOS-like support and webm on Android/Desktop support", () => {
    assert.equal(
      pickSupportedRecordingMimeType((mime) => mime === "audio/mp4"),
      "audio/mp4"
    );
    assert.equal(
      pickSupportedRecordingMimeType((mime) => mime.startsWith("audio/webm")),
      "audio/webm;codecs=opus"
    );
    assert.equal(
      pickSupportedRecordingMimeType(() => false),
      undefined
    );
  });

  it("preserves actual recorder MIME type when building audio Blob", () => {
    const iosBlob = buildRecordedAudioBlob(["data"], "audio/mp4");
    assert.equal(iosBlob.type, "audio/mp4");

    const androidBlob = buildRecordedAudioBlob(
      ["data"],
      "",
      "audio/webm;codecs=opus"
    );
    assert.equal(androidBlob.type, "audio/webm;codecs=opus");

    const defaultBlob = buildRecordedAudioBlob(["data"], "");
    assert.equal(defaultBlob.type, "");
  });
});
