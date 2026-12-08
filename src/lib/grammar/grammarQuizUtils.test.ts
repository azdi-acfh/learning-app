import { describe, it } from "node:test";
import assert from "node:assert/strict";
import {
  buildQuizSession,
  findFirstUnansweredQuestion,
  parseErrorIdentificationPrompt,
  parseGeminiToeflQuestionsJson,
} from "./grammarQuizUtils.ts";
import type { GrammarExercise } from "../../types/learning";

describe("grammarQuizUtils", () => {
  it("parses TOEFL Written Expression inline [[A:...]] markers accurately", () => {
    const segments = parseErrorIdentificationPrompt(
      "These [[A:freshly baked]] apples [[B:taste]] [[C:very sweets]] [[D:after harvest]]."
    );

    const marked = segments.filter((s) => s.kind === "marked");
    assert.equal(marked.length, 4);
    assert.deepEqual(
      marked.map((m) => [m.label, m.text]),
      [
        ["A", "freshly baked"],
        ["B", "taste"],
        ["C", "very sweets"],
        ["D", "after harvest"],
      ]
    );
  });

  it("prioritizes unseen questions in buildQuizSession and preserves A-D order on error_identification", () => {
    const pool: GrammarExercise[] = Array.from({ length: 10 }, (_, idx) => ({
      id: `q-${idx + 1}`,
      type: idx < 6 ? "multiple_choice" : "error_identification",
      toeflPart: idx < 6 ? "structure" : "written_expression",
      prompt: `Prompt ${idx + 1}`,
      options: ["OptA", "OptB", "OptC", "OptD"],
      acceptedAnswers: ["OptB"],
      explanation: "Penjelasan",
    }));

    // Fixed RNG for deterministic test
    const fixedRng = () => 0.25;
    const firstSet = buildQuizSession(pool, 5, [], fixedRng);
    assert.equal(firstSet.length, 5);

    const firstIds = firstSet.map((q) => q.id);
    const secondSet = buildQuizSession(pool, 5, firstIds, fixedRng);
    assert.equal(secondSet.length, 5);

    // All 5 questions in secondSet must be unseen from firstSet!
    const overlap = secondSet.filter((q) => firstIds.includes(q.id));
    assert.equal(overlap.length, 0);

    // error_identification questions must keep exact option order A-D
    const errorItem = [...firstSet, ...secondSet].find(
      (q) => q.type === "error_identification"
    );
    assert.ok(errorItem);
    assert.deepEqual(errorItem.options, ["OptA", "OptB", "OptC", "OptD"]);
  });

  it("parses and validates Gemini TOEFL JSON output strictly", () => {
    const raw = JSON.stringify({
      questions: [
        {
          type: "multiple_choice",
          prompt: "The museum _______ a rare manuscript last month.",
          options: ["acquire", "acquired", "acquiring", "has acquire"],
          correctAnswer: "acquired",
          explanation: "Keterangan waktu 'last month' membutuhkan Simple Past (V2).",
        },
        {
          type: "error_identification",
          prompt:
            "Neither the manager [[A:nor]] the interns [[B:was]] [[C:informed about]] [[D:the schedule change]].",
          options: ["nor", "was", "informed about", "the schedule change"],
          correctAnswer: "B",
          correction: "were",
          explanation:
            "Pada struktur 'neither...nor', kata kerja mengikuti subjek terdekat ('the interns' = jamak), sehingga seharusnya 'were'.",
        },
        {
          // Invalid: only 2 options -> should be filtered out safely
          type: "multiple_choice",
          prompt: "Invalid question",
          options: ["a", "b"],
          correctAnswer: "a",
          explanation: "Invalid",
        },
      ],
    });

    const parsed = parseGeminiToeflQuestionsJson(
      raw,
      "simple-past",
      "Simple Past",
      "A1"
    );

    assert.equal(parsed.length, 2);
    assert.equal(parsed[0].toeflPart, "structure");
    assert.equal(parsed[0].source, "ai_gemini");
    assert.deepEqual(parsed[0].acceptedAnswers, ["acquired"]);

    assert.equal(parsed[1].type, "error_identification");
    assert.equal(parsed[1].toeflPart, "written_expression");
    assert.deepEqual(parsed[1].acceptedAnswers, ["was"]);
    assert.equal(parsed[1].correction, "were");
  });

  it("locates unanswered questions across paginated quiz pages accurately", () => {
    const exercises: GrammarExercise[] = Array.from({ length: 10 }, (_, idx) => ({
      id: `ex-${idx + 1}`,
      type: "multiple_choice",
      prompt: `Q${idx + 1}`,
      options: ["A", "B", "C", "D"],
      acceptedAnswers: ["A"],
      explanation: "Exp",
    }));

    // Missing item on page 1 (question 3)
    const answersMissingPage1: Record<string, string> = {
      "ex-1": "A",
      "ex-2": "B",
      "ex-4": "A",
      "ex-5": "A",
    };
    const miss1 = findFirstUnansweredQuestion(exercises, answersMissingPage1, 5);
    assert.deepEqual(miss1, {
      index: 2,
      questionId: "ex-3",
      questionNumber: 3,
      pageNumber: 1,
      missingCount: 6,
    });

    // All of page 1 filled, missing question 7 on page 2
    const answersMissingPage2: Record<string, string> = {
      "ex-1": "A",
      "ex-2": "A",
      "ex-3": "A",
      "ex-4": "A",
      "ex-5": "A",
      "ex-6": "A",
      "ex-8": "A",
      "ex-9": "A",
      "ex-10": "A",
    };
    const miss2 = findFirstUnansweredQuestion(exercises, answersMissingPage2, 5);
    assert.deepEqual(miss2, {
      index: 6,
      questionId: "ex-7",
      questionNumber: 7,
      pageNumber: 2,
      missingCount: 1,
    });

    // All 10 answered
    const allAnswered = Object.fromEntries(exercises.map((e) => [e.id, "A"]));
    assert.equal(findFirstUnansweredQuestion(exercises, allAnswered, 5), null);
  });
});
