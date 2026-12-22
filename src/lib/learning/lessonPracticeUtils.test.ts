import { describe, it } from "node:test";
import assert from "node:assert/strict";
import {
  LEARNING_PROGRAMS,
  calculateLessonPracticeScore,
  evaluateLessonCheck,
  getPracticeStageLabel,
  getProgramForLevel,
  isLessonCheckAnswered,
  parseGeminiLessonPracticeJson,
  shuffleLessonQuickChecks,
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

  it("shuffles questions inside each stage while keeping stage order and correct answer text intact", () => {
    const items: LessonQuickCheck[] = [
      {
        id: "c1",
        type: "multiple_choice",
        stage: "concept",
        question: "Concept 1",
        options: ["wrong A", "right C1", "wrong B"],
        correctIndex: 1,
        explanation: "Because right C1 is correct.",
      },
      {
        id: "c2",
        type: "multiple_choice",
        stage: "concept",
        question: "Concept 2",
        options: ["right C2", "wrong X", "wrong Y"],
        correctIndex: 0,
        explanation: "Because right C2 is correct.",
      },
      {
        id: "p1",
        type: "fill_blank",
        stage: "production",
        question: "Fill ___ here",
        acceptedAnswers: ["hello"],
        explanation: "Use hello here.",
      },
      {
        id: "e1",
        type: "error_correction",
        stage: "error_spotting",
        question: "Fix error",
        options: ["good sentence", "bad sentence", "worse sentence"],
        correctIndex: 0,
        explanation: "Good sentence is grammatical.",
      },
    ];

    const shuffled = shuffleLessonQuickChecks(items, () => 0.25);
    assert.equal(shuffled.length, 4);
    assert.equal(shuffled[0].stage, "concept");
    assert.equal(shuffled[1].stage, "concept");
    assert.equal(shuffled[2].stage, "production");
    assert.equal(shuffled[3].stage, "error_spotting");

    for (const q of shuffled) {
      if (q.type === "fill_blank") continue;
      const original = items.find((item) => item.id === q.id);
      assert.ok(original && original.options && q.options);
      assert.equal(
        q.options[q.correctIndex ?? 0],
        original.options[original.correctIndex ?? 0]
      );
    }
  });

  it("parses fenced Gemini lesson practice JSON and auto-patches missing stage slots", () => {
    const fallbackItems: LessonQuickCheck[] = [
      {
        id: "fb-c1",
        type: "multiple_choice",
        stage: "concept",
        question: "Fallback concept question 1",
        options: ["A", "B", "C"],
        correctIndex: 0,
        explanation: "Fallback concept explanation 1.",
      },
      {
        id: "fb-c2",
        type: "multiple_choice",
        stage: "concept",
        question: "Fallback concept question 2",
        options: ["D", "E", "F"],
        correctIndex: 1,
        explanation: "Fallback concept explanation 2.",
      },
      {
        id: "fb-c3",
        type: "multiple_choice",
        stage: "concept",
        question: "Fallback concept question 3",
        options: ["G", "H", "I"],
        correctIndex: 2,
        explanation: "Fallback concept explanation 3.",
      },
      {
        id: "fb-p1",
        type: "fill_blank",
        stage: "production",
        question: "Fallback fill 1 ___",
        acceptedAnswers: ["one"],
        explanation: "Fallback production explanation 1.",
      },
      {
        id: "fb-p2",
        type: "fill_blank",
        stage: "production",
        question: "Fallback fill 2 ___",
        acceptedAnswers: ["two"],
        explanation: "Fallback production explanation 2.",
      },
      {
        id: "fb-p3",
        type: "fill_blank",
        stage: "production",
        question: "Fallback fill 3 ___",
        acceptedAnswers: ["three"],
        explanation: "Fallback production explanation 3.",
      },
      {
        id: "fb-e1",
        type: "error_correction",
        stage: "error_spotting",
        question: "Fallback error question 1",
        options: ["Correct 1", "Wrong 1a", "Wrong 1b"],
        correctIndex: 0,
        explanation: "Fallback error explanation 1.",
      },
      {
        id: "fb-e2",
        type: "error_correction",
        stage: "error_spotting",
        question: "Fallback error question 2",
        options: ["Correct 2", "Wrong 2a", "Wrong 2b"],
        correctIndex: 0,
        explanation: "Fallback error explanation 2.",
      },
    ];

    const partialAiJson = [
      "```json",
      JSON.stringify({
        questions: [
          {
            type: "multiple_choice",
            stage: "concept",
            question: "Sapaan yang tepat pukul 19.30 malam adalah...",
            options: ["Good night", "Good evening", "Good afternoon"],
            correctAnswer: "Good evening",
            explanation:
              "'Good evening' digunakan saat baru bertemu pada malam hari.",
          },
          {
            type: "multiple_choice",
            stage: "concept",
            question: "Huruf 'E' dalam alfabet Inggris dibaca...",
            options: ["e", "i", "ei"],
            correctAnswer: "i",
            explanation: "Dalam alfabet Inggris, huruf E dibaca /iː/ ('i').",
          },
          {
            type: "fill_blank",
            stage: "production",
            question: "Lengkapi: How do you ___ your email address?",
            acceptedAnswers: ["spell"],
            hint: "Kata kerja untuk mengeja.",
            explanation: "Gunakan kata kerja 'spell' untuk menanyakan ejaan.",
          },
          {
            type: "error_correction",
            stage: "error_spotting",
            question: "Pilih kalimat yang benar untuk salam perpisahan tidur:",
            options: [
              "Good night, see you tomorrow!",
              "Good evening, I am going to sleep now!",
              "Good afternoon, sweet dreams!",
            ],
            correctAnswer: "Good night, see you tomorrow!",
            explanation:
              "'Good night' adalah salam perpisahan sebelum tidur di malam hari.",
          },
        ],
      }),
      "```",
    ].join("\n");

    const parsed = parseGeminiLessonPracticeJson(partialAiJson, {
      lessonId: "pre-a1-alphabet-greetings",
      fallbackItems,
      randomFn: () => 0.2,
      batchTag: "unit-test",
    });

    assert.ok(parsed !== null);
    assert.equal(parsed.questions.length, 8);
    assert.equal(parsed.aiCount, 4);
    assert.equal(parsed.patchedCount, 4);
    assert.equal(
      parsed.questions.filter((q) => q.stage === "concept").length,
      3
    );
    assert.equal(
      parsed.questions.filter((q) => q.stage === "production").length,
      3
    );
    assert.equal(
      parsed.questions.filter((q) => q.stage === "error_spotting").length,
      2
    );
    assert.equal(parsed.questions[0].isAi, true);

    assert.equal(
      parseGeminiLessonPracticeJson("not valid json", {
        lessonId: "pre-a1-alphabet-greetings",
        fallbackItems,
      }),
      null
    );
  });
});
