import assert from "node:assert/strict";
import { describe, it } from "node:test";
import {
  computeAttemptTimeoutMs,
  normalizeCefrLevel,
  stripJsonCodeFences,
} from "./geminiClient.ts";

describe("geminiClient helpers", () => {
  it("caps single-attempt timeout to remaining serverless request budget", () => {
    assert.equal(computeAttemptTimeoutMs(0, 14_000, 20_000), 14_000);
    assert.equal(computeAttemptTimeoutMs(11_000, 14_000, 20_000), 9_000);
    assert.equal(computeAttemptTimeoutMs(17_500, 14_000, 20_000), 2_500);
    assert.equal(computeAttemptTimeoutMs(18_000, 14_000, 20_000), null);
    assert.equal(computeAttemptTimeoutMs(25_000, 14_000, 20_000), null);
  });

  it("strips markdown json fences and normalizes CEFR levels safely", () => {
    assert.equal(
      stripJsonCodeFences("```json\n{\"ok\":true}\n```"),
      "{\"ok\":true}"
    );
    assert.equal(normalizeCefrLevel(" C1 ", "A2"), "C1");
    assert.equal(normalizeCefrLevel("invalid", "B1"), "B1");
  });
});
