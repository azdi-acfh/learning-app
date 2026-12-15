import { describe, it } from "node:test";
import assert from "node:assert/strict";
import {
  LEARNING_PROGRAMS,
  calculateLessonPracticeScore,
  evaluateLessonCheck,
  getPracticeStageLabel,
  getProgramForLevel,
  isLessonCheckAnswered,
} from "./lessonPracticeUtils.ts";
import type { LessonQuickCheck } from "../../types/learning";

describe("lessonPracticeUtils", () => {
  it("maps every CEFR level to the right Pare-style learning program", () => {
    assert.equal(LEARNING_PROGRAMS.length, 3);
    assert.equal(getProgramForLevel("Pre-A1").id, "basic_foundation");
    assert.equal(getProgramForLevel("A1").id, "basic_foundation");
    assert.equal(getProgramForLevel("A2").id, "fluency_applied");
    assert.equal(getProgramForLevel("B1").id, "fluency_applied");
    assert.equal(getProgramForLevel("B2").id, "mastery_academic");
    assert.equal(getProgramForLevel("C1").id, "mastery_academic");
    assert.equal(getProgramForLevel("C2").id, "mastery_academic");
  });

  it("evaluates multiple_choice, fill_blank, and error_correction drills accurately", () => {
    const mcItem: LessonQuickCheck = {
      id: "q1",
      type: "multiple_choice",
      stage: "concept",
      question: "Select to be",
      options: ["am", "is", "are"],
      correctIndex: 1,
      explanation: "She uses is.",
    };
    const fillItem: LessonQuickCheck = {
      id: "q2",
      type: "fill_blank",
      stage: "production",
      question: "She ___ happy.",
      acceptedAnswers: ["is not", "isn't"],
      explanation: "Use is not / isn't.",
    };
    const errorItem: LessonQuickCheck = {
      id: "q3",
      type: "error_correction",
      stage: "error_spotting",
      question: "Fix: I am go home.",
      options: ["I go home.", "I goes home.", "I going home."],
      correctIndex: 0,
      explanation: "Verbal sentence does not use am.",
    };

    assert.equal(evaluateLessonCheck(mcItem, 1), true);
    assert.equal(evaluateLessonCheck(mcItem, 0), false);
    assert.equal(evaluateLessonCheck(fillItem, "  ISN'T. "), true);
    assert.equal(evaluateLessonCheck(fillItem, "is not"), true);
    assert.equal(evaluateLessonCheck(fillItem, "are not"), false);
    assert.equal(isLessonCheckAnswered(fillItem, "   "), false);
    assert.equal(isLessonCheckAnswered(fillItem, "isn't"), true);
    assert.equal(evaluateLessonCheck(errorItem, 0), true);

    assert.equal(
      getPracticeStageLabel("concept", "multiple_choice"),
      "Tahap 1 • Pemahaman Konsep"
    );
    assert.equal(
      getPracticeStageLabel("production", "fill_blank"),
      "Tahap 2 • Produksi Kalimat"
    );
    assert.equal(
      getPracticeStageLabel("error_spotting", "error_correction"),
      "Tahap 3 • Cek Kesalahan"
    );
  });

  it("enforces 70% pass threshold on 8-question sets while keeping legacy 2-question sets compatible", () => {
    const eightItems: LessonQuickCheck[] = Array.from({ length: 8 }, (_, idx) => ({
      id: `item-${idx}`,
      question: `Q${idx + 1}`,
      options: ["A", "B"],
      correctIndex: 0,
      explanation: "A",
    }));

    // 5/8 = 63% -> fails 70% threshold
    const failingAnswers: Record<string, number> = {};
    for (let i = 0; i < 8; i += 1) {
      failingAnswers[`item-${i}`] = i < 5 ? 0 : 1;
    }
    const failSummary = calculateLessonPracticeScore(eightItems, failingAnswers);
    assert.equal(failSummary.allAnswered, true);
    assert.equal(failSummary.percentage, 63);
    assert.equal(failSummary.passThresholdPct, 70);
    assert.equal(failSummary.passed, false);

    // 6/8 = 75% -> passes 70% threshold
    const passingAnswers = { ...failingAnswers, "item-5": 0 };
    const passSummary = calculateLessonPracticeScore(eightItems, passingAnswers);
    assert.equal(passSummary.percentage, 75);
    assert.equal(passSummary.passed, true);

    // Legacy 2-question set: even 0/2 passes once all answered (threshold = 0)
    const legacyTwo = eightItems.slice(0, 2);
    const legacySummary = calculateLessonPracticeScore(legacyTwo, {
      "item-0": 1,
      "item-1": 1,
    });
    assert.equal(legacySummary.passThresholdPct, 0);
    assert.equal(legacySummary.passed, true);
  });
});
