import { describe, it } from "node:test";
import assert from "node:assert/strict";
import {
  PLACEMENT_CEFR_ORDER,
  PLACEMENT_TEST_QUESTIONS,
  evaluatePlacementTest,
} from "./placementTestUtils.ts";

describe("placementTestUtils", () => {
  it("provides 14 unique diagnostic questions covering 2 per CEFR level from Pre-A1 to C2", () => {
    assert.equal(PLACEMENT_TEST_QUESTIONS.length, 14);

    const uniqueIds = new Set(PLACEMENT_TEST_QUESTIONS.map((q) => q.id));
    assert.equal(uniqueIds.size, 14);

    for (const level of PLACEMENT_CEFR_ORDER) {
      const band = PLACEMENT_TEST_QUESTIONS.filter((q) => q.level === level);
      assert.equal(band.length, 2, `Expected 2 questions for ${level}`);
      for (const q of band) {
        assert.equal(q.options.length, 4);
        assert.ok(q.correctIndex >= 0 && q.correctIndex < q.options.length);
      }
    }
  });

  it("places learners objectively based on consecutive CEFR mastery", () => {
    // 0/14 -> Pre-A1
    const zeroResult = evaluatePlacementTest(PLACEMENT_TEST_QUESTIONS, {});
    assert.equal(zeroResult.recommendedLevel, "Pre-A1");
    assert.equal(zeroResult.totalCorrect, 0);

    // Master Pre-A1 (2/2) + A1 (2/2), miss A2 (1/2) -> A2
    const answersA2: Record<string, number> = {};
    for (const q of PLACEMENT_TEST_QUESTIONS) {
      if (q.level === "Pre-A1" || q.level === "A1") {
        answersA2[q.id] = q.correctIndex;
      } else if (q.id === "pt-a2-1") {
        answersA2[q.id] = q.correctIndex;
      } else {
        answersA2[q.id] = (q.correctIndex + 1) % 4;
      }
    }
    const a2Result = evaluatePlacementTest(PLACEMENT_TEST_QUESTIONS, answersA2);
    assert.equal(a2Result.recommendedLevel, "A2");
    assert.equal(a2Result.totalCorrect, 5);

    // Master Pre-A1..B1, miss B2 -> B2
    const answersB2: Record<string, number> = {};
    for (const q of PLACEMENT_TEST_QUESTIONS) {
      if (["Pre-A1", "A1", "A2", "B1"].includes(q.level)) {
        answersB2[q.id] = q.correctIndex;
      } else {
        answersB2[q.id] = (q.correctIndex + 1) % 4;
      }
    }
    const b2Result = evaluatePlacementTest(PLACEMENT_TEST_QUESTIONS, answersB2);
    assert.equal(b2Result.recommendedLevel, "B2");

    // Perfect 14/14 -> C2
    const perfectAnswers: Record<string, number> = {};
    for (const q of PLACEMENT_TEST_QUESTIONS) {
      perfectAnswers[q.id] = q.correctIndex;
    }
    const perfectResult = evaluatePlacementTest(
      PLACEMENT_TEST_QUESTIONS,
      perfectAnswers
    );
    assert.equal(perfectResult.recommendedLevel, "C2");
    assert.equal(perfectResult.percentage, 100);
  });
});
