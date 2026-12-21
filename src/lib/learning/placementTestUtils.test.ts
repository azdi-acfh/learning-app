import { describe, it } from "node:test";
import assert from "node:assert/strict";
import {
  createDefaultProgressState,
  recordSeenPlacementQuestions,
} from "../storage/learningStorage.ts";
import {
  PLACEMENT_CEFR_ORDER,
  PLACEMENT_TEST_QUESTIONS,
  buildCompletedSentenceParts,
  buildPlacementSession,
  evaluatePlacementTest,
  parseGeminiPlacementQuestionsJson,
  shuffleQuestionOptions,
} from "./placementTestUtils.ts";

describe("placementTestUtils", () => {
  it("provides 140 unique diagnostic questions covering 20 per CEFR level from Pre-A1 to C2", () => {
    assert.equal(PLACEMENT_TEST_QUESTIONS.length, 140);

    const uniqueIds = new Set(PLACEMENT_TEST_QUESTIONS.map((q) => q.id));
    assert.equal(uniqueIds.size, 140);

    for (const level of PLACEMENT_CEFR_ORDER) {
      const band = PLACEMENT_TEST_QUESTIONS.filter((q) => q.level === level);
      assert.equal(band.length, 20, `Expected 20 questions for ${level}`);
      for (const q of band) {
        assert.equal(q.options.length, 4);
        assert.equal(
          new Set(q.options.map((o) => o.toLowerCase().trim())).size,
          4,
          `Expected 4 distinct options on ${q.id}`
        );
        assert.ok(q.correctIndex >= 0 && q.correctIndex < q.options.length);
        assert.ok(q.prompt.trim().length >= 10);
        assert.ok(
          q.explanation.trim().length >= 45,
          `Expected detailed explanation (>=45 chars) on ${q.id}`
        );
        assert.ok(
          typeof q.keyRule === "string" && q.keyRule.trim().length >= 5,
          `Expected keyRule on ${q.id}`
        );
        assert.ok(
          typeof q.distractorNote === "string" &&
            q.distractorNote.trim().length >= 10,
          `Expected distractorNote on ${q.id}`
        );
        assert.ok(
          typeof q.translation === "string" && q.translation.trim().length >= 8,
          `Expected translation on ${q.id}`
        );

        const blankCount = q.prompt.split("___").length - 1;
        if (blankCount >= 2) {
          assert.ok(
            q.explanation.includes("Rumpang 1") &&
              q.explanation.includes("Rumpang 2"),
            `Expected explicit Rumpang 1 & Rumpang 2 explanation on ${q.id}`
          );
          const correctParts = q.options[q.correctIndex].split(" / ");
          assert.equal(
            correctParts.length,
            blankCount,
            `Expected ' / ' split parts to match blank count on ${q.id}`
          );
        }
      }
    }
  });

  it("interleaves single-blank and multi-blank answers cleanly for review display", () => {
    const single = buildCompletedSentenceParts(
      "My brother ___ to school every day.",
      "walks"
    );
    assert.deepEqual(single, [
      { text: "My brother ", isAnswer: false },
      { text: "walks", isAnswer: true },
      { text: " to school every day.", isAnswer: false },
    ]);

    const double = buildCompletedSentenceParts(
      "She turned ___ ___ immediately.",
      "it / down"
    );
    assert.deepEqual(double, [
      { text: "She turned ", isAnswer: false },
      { text: "it", isAnswer: true },
      { text: " ", isAnswer: false },
      { text: "down", isAnswer: true },
      { text: " immediately.", isAnswer: false },
    ]);
  });

  it("builds stratified 14-question sessions prioritizing unseen items and avoids back-to-back repeats", () => {
    const first = buildPlacementSession({
      seenQuestionIds: [],
      randomFn: () => 0.37,
    });
    assert.equal(first.questions.length, 14);
    assert.equal(first.exhaustedBank, false);
    for (let i = 0; i < PLACEMENT_CEFR_ORDER.length; i += 1) {
      const level = PLACEMENT_CEFR_ORDER[i];
      assert.equal(first.questions[i * 2].level, level);
      assert.equal(first.questions[i * 2 + 1].level, level);
    }

    const second = buildPlacementSession({
      seenQuestionIds: first.usedBankIds,
      randomFn: () => 0.61,
    });
    assert.equal(second.questions.length, 14);
    assert.equal(second.exhaustedBank, false);

    const firstIdSet = new Set(first.usedBankIds);
    const overlap = second.usedBankIds.filter((id) => firstIdSet.has(id));
    assert.equal(overlap.length, 0);
  });

  it("shuffles question options while preserving the exact correct answer text", () => {
    const sample = PLACEMENT_TEST_QUESTIONS[0];
    const expectedText = sample.options[sample.correctIndex];
    const shuffled = shuffleQuestionOptions(sample, () => 0.15);

    assert.equal(shuffled.options.length, 4);
    assert.equal(shuffled.options[shuffled.correctIndex], expectedText);
  });

  it("parses valid fenced Gemini placement JSON and auto-patches missing CEFR levels cleanly", () => {
    const partialAiJson = [
      "```json",
      JSON.stringify({
        questions: [
          {
            level: "Pre-A1",
            skillFocus: "To Be",
            prompt: "My new notebook ___ on the wooden desk.",
            options: ["am", "is", "are", "be"],
            correctAnswer: "is",
            explanation:
              "Subjek tunggal 'My new notebook' memakai bentuk to be 'is' untuk Simple Present Nominal.",
            keyRule: "he/she/it / benda tunggal + is",
            distractorNote: "'am' hanya untuk 'I', sedangkan 'are' untuk jamak.",
            translation: "Buku catatan baruku berada di atas meja kayu.",
          },
          {
            level: "Pre-A1",
            skillFocus: "Articles",
            prompt: "She brought ___ orange and a bottle of juice.",
            options: ["a", "an", "the", "some"],
            correctAnswer: "an",
            explanation: "'Orange' diawali bunyi vokal sehingga memakai 'an'.",
          },
          {
            level: "A1",
            skillFocus: "Simple Past",
            prompt: "They ___ the museum last Saturday morning.",
            options: ["visit", "visited", "visiting", "visits"],
            correctAnswer: "visited",
            explanation: "'Last Saturday' memakai V2 'visited'.",
          },
          {
            level: "B1",
            skillFocus: "Present Perfect",
            prompt: "We ___ in this neighborhood since 2020.",
            options: ["live", "lived", "have lived", "living"],
            correctAnswer: "have lived",
            explanation: "Penanda 'since 2020' memakai Present Perfect.",
          },
          {
            level: "B2",
            skillFocus: "Passive Voice",
            prompt: "The quarterly audit report ___ right now.",
            options: [
              "is reviewing",
              "is being reviewed",
              "reviewed",
              "has reviewed",
            ],
            correctAnswer: "is being reviewed",
            explanation: "Pasif sedang berlangsung memakai 'is being reviewed'.",
          },
          {
            level: "C1",
            skillFocus: "Negative Inversion",
            prompt: "Seldom ___ such detailed archival records.",
            options: [
              "have historians found",
              "historians have found",
              "did historians found",
              "found historians",
            ],
            correctAnswer: "have historians found",
            explanation: "'Seldom' di awal kalimat memicu inversi auxiliary.",
          },
        ],
      }),
      "```",
    ].join("\n");

    const parsed = parseGeminiPlacementQuestionsJson(partialAiJson, {
      randomFn: () => 0.25,
      batchTag: "test",
    });

    assert.ok(parsed !== null);
    assert.equal(parsed.questions.length, 14);
    assert.equal(parsed.aiCount, 6);
    assert.equal(parsed.patchedCount, 8);
    const aiNotebook = parsed.questions.find((q) =>
      q.prompt.includes("My new notebook")
    );
    assert.ok(aiNotebook);
    assert.equal(aiNotebook.keyRule, "he/she/it / benda tunggal + is");
    assert.equal(
      aiNotebook.distractorNote,
      "'am' hanya untuk 'I', sedangkan 'are' untuk jamak."
    );
    assert.equal(
      aiNotebook.translation,
      "Buku catatan baruku berada di atas meja kayu."
    );
    for (const level of PLACEMENT_CEFR_ORDER) {
      assert.equal(
        parsed.questions.filter((q) => q.level === level).length,
        2
      );
    }

    assert.equal(
      parseGeminiPlacementQuestionsJson("not valid json"),
      null
    );
  });

  it("persists bounded seen placement IDs in learningStorage without keeping AI IDs", () => {
    const initial = createDefaultProgressState("2026-01-01T00:00:00.000Z");
    const updated = recordSeenPlacementQuestions(initial, [
      "pt-pre-a1-1",
      "ai-pt-a1-ignored",
      "pt-a1-2",
    ]);

    assert.deepEqual(updated.seenPlacementQuestionIds, [
      "pt-pre-a1-1",
      "pt-a1-2",
    ]);
  });

  it("places learners objectively based on consecutive CEFR mastery", () => {
    const session = buildPlacementSession({ randomFn: () => 0.2 });

    // 0/14 -> Pre-A1
    const zeroResult = evaluatePlacementTest(session.questions, {});
    assert.equal(zeroResult.recommendedLevel, "Pre-A1");
    assert.equal(zeroResult.totalCorrect, 0);

    // Master Pre-A1 (2/2) + A1 (2/2), miss A2 (1/2) -> A2
    const answersA2: Record<string, number> = {};
    let pickedOneA2 = false;
    for (const q of session.questions) {
      if (q.level === "Pre-A1" || q.level === "A1") {
        answersA2[q.id] = q.correctIndex;
      } else if (q.level === "A2" && !pickedOneA2) {
        answersA2[q.id] = q.correctIndex;
        pickedOneA2 = true;
      } else {
        answersA2[q.id] = (q.correctIndex + 1) % 4;
      }
    }
    const a2Result = evaluatePlacementTest(session.questions, answersA2);
    assert.equal(a2Result.recommendedLevel, "A2");
    assert.equal(a2Result.totalCorrect, 5);

    // Master Pre-A1..B1, miss B2 -> B2
    const answersB2: Record<string, number> = {};
    for (const q of session.questions) {
      if (["Pre-A1", "A1", "A2", "B1"].includes(q.level)) {
        answersB2[q.id] = q.correctIndex;
      } else {
        answersB2[q.id] = (q.correctIndex + 1) % 4;
      }
    }
    const b2Result = evaluatePlacementTest(session.questions, answersB2);
    assert.equal(b2Result.recommendedLevel, "B2");

    // Perfect 14/14 -> C2
    const perfectAnswers: Record<string, number> = {};
    for (const q of session.questions) {
      perfectAnswers[q.id] = q.correctIndex;
    }
    const perfectResult = evaluatePlacementTest(
      session.questions,
      perfectAnswers
    );
    assert.equal(perfectResult.recommendedLevel, "C2");
    assert.equal(perfectResult.percentage, 100);
  });
});
