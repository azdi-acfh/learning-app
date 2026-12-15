import { describe, it } from "node:test";
import assert from "node:assert/strict";
import {
  analyzeToeflReadingResult,
  computeToeflOverviewStats,
  extractTargetPhrasesForParagraph,
  parseGeminiToeflReadingJson,
  splitParagraphByHighlights,
} from "./toeflReadingUtils.ts";
import type { QuizAttempt } from "../../types/learning";
import type { ToeflReadingQuestion } from "../../types/toefl";

describe("toeflReadingUtils", () => {
  it("computes overall accuracy and weakest ETS question types cleanly", () => {
    const questions: ToeflReadingQuestion[] = [
      {
        id: "q1",
        type: "main_idea",
        prompt: "Main idea?",
        options: ["A", "B", "C", "D"],
        correctIndex: 1,
        explanation: "Exp 1",
      },
      {
        id: "q2",
        type: "inference",
        prompt: "Infer?",
        options: ["A", "B", "C", "D"],
        correctIndex: 2,
        explanation: "Exp 2",
      },
      {
        id: "q3",
        type: "detail",
        prompt: "Detail?",
        options: ["A", "B", "C", "D"],
        correctIndex: 0,
        explanation: "Exp 3",
      },
      {
        id: "q4",
        type: "inference",
        prompt: "Infer 2?",
        options: ["A", "B", "C", "D"],
        correctIndex: 3,
        explanation: "Exp 4",
      },
    ];

    const result = analyzeToeflReadingResult(questions, {
      q1: 1,
      q2: 0,
      q3: 0,
      q4: 3,
    });

    assert.equal(result.correctCount, 3);
    assert.equal(result.totalQuestions, 4);
    assert.equal(result.accuracyPct, 75);
    assert.equal(result.readiness.variant, "info");
    assert.equal(result.weakestTypes.length, 1);
    assert.equal(result.weakestTypes[0].type, "inference");
    assert.equal(result.weakestTypes[0].accuracyPct, 50);
  });

  it("parses fenced Gemini TOEFL Reading JSON and rejects malformed payloads", () => {
    const validFenced = [
      "```json",
      JSON.stringify({
        title: "Glacial Rebound in Northern Basins",
        academicField: "Earth Science",
        level: "C1",
        recommendedMinutes: 10,
        paragraphs: [
          "Following the retreat of continental ice sheets, underlying crustal rock rises gradually in a process called post-glacial rebound.",
          "Satellite altimetry reveals that former ice centers continue ascending several millimeters annually even thousands of years later.",
          "This slow uplift alters coastal sea-level projections across Scandinavia and northern Canada over multi-century timescales.",
        ],
        questions: [
          {
            type: "main_idea",
            prompt: "What is the main focus of the passage?",
            options: ["Icebergs", "Post-glacial crustal rebound", "Tropical reefs", "Volcanic ash"],
            correctIndex: 1,
            explanation: "Paragraf menjelaskan kenaikan kerak bumi pascaglasial.",
          },
          {
            type: "detail",
            paragraphRef: 2,
            prompt: "What instrument measures ongoing uplift?",
            options: ["Sonar", "Satellite altimetry", "Barometers", "Ice cores"],
            correctIndex: 1,
            explanation: "Paragraf 2 menyebut satellite altimetry.",
          },
          {
            type: "vocab_in_context",
            paragraphRef: 1,
            prompt: 'The word "gradually" is closest in meaning to:',
            options: ["slowly", "suddenly", "noisily", "rarely"],
            correctIndex: 0,
            explanation: "Gradually bermakna secara perlahan.",
          },
          {
            type: "inference",
            paragraphRef: 3,
            prompt: "What can be inferred about Scandinavian coastlines?",
            options: [
              "Local sea-level trends differ from global averages due to rising land.",
              "Glaciers cover every harbor year-round.",
              "Earthquakes occur every afternoon.",
              "Rivers flow backward during winter.",
            ],
            correctIndex: 0,
            explanation: "Paragraf 3 menyebut uplift mengubah proyeksi permukaan laut pesisir.",
          },
        ],
      }),
      "```",
    ].join("\n");

    const parsed = parseGeminiToeflReadingJson(validFenced, "toefl-reading-ai-test");
    assert.ok(parsed);
    assert.equal(parsed.id, "toefl-reading-ai-test");
    assert.equal(parsed.level, "C1");
    assert.equal(parsed.questions.length, 4);
    assert.equal(parsed.isAi, true);

    assert.equal(parseGeminiToeflReadingJson("not valid json"), null);
    assert.equal(
      parseGeminiToeflReadingJson(JSON.stringify({ title: "Only title" })),
      null
    );
  });

  it("computes TOEFL ITP and iBT overview stats from real quiz attempts", () => {
    const attempts: QuizAttempt[] = [
      {
        id: "a1",
        lessonId: "toefl-reading-urban-heat",
        skill: "reading",
        score: 5,
        totalQuestions: 6,
        attemptedAt: "2026-12-10T10:00:00Z",
      },
      {
        id: "a2",
        lessonId: "grammar-toefl-mini-simulation",
        skill: "grammar",
        score: 8,
        totalQuestions: 10,
        attemptedAt: "2026-12-10T11:00:00Z",
      },
      {
        id: "a3",
        lessonId: "reading-other-non-toefl",
        skill: "reading",
        score: 4,
        totalQuestions: 4,
        attemptedAt: "2026-12-10T12:00:00Z",
      },
    ];

    const itp = computeToeflOverviewStats(attempts, "itp");
    assert.deepEqual(
      itp.map((s) => s.section),
      ["listening", "structure", "reading"]
    );
    assert.equal(itp[0].attempts, 0);
    assert.equal(itp[1].attempts, 1);
    assert.equal(itp[1].bestPct, 80);
    assert.equal(itp[2].attempts, 1);
    assert.equal(itp[2].bestPct, 83);

    const ibt = computeToeflOverviewStats(attempts, "ibt");
    assert.deepEqual(
      ibt.map((s) => s.section),
      ["reading", "listening", "speaking", "writing"]
    );
    assert.equal(ibt[0].bestPct, 83);
  });

  it("extracts target phrases and highlights whole-word matches safely", () => {
    const questions: ToeflReadingQuestion[] = [
      {
        id: "hq1",
        type: "vocab_in_context",
        paragraphRef: 2,
        prompt: 'The word "substantial" in paragraph 2 is closest in meaning to:',
        options: ["significant", "tiny", "slow", "rare"],
        correctIndex: 0,
        explanation: "Exp",
      },
      {
        id: "hq2",
        type: "reference",
        paragraphRef: 2,
        prompt: 'The word "its" in paragraph 2 refers to:',
        options: ["unit", "worm", "vent", "ocean"],
        correctIndex: 1,
        explanation: "Exp",
      },
      {
        id: "hq3",
        type: "detail",
        paragraphRef: 2,
        prompt: 'What does "ignore this detail" mean?',
        options: ["A", "B", "C", "D"],
        correctIndex: 0,
        explanation: "Exp",
      },
    ];

    const phrases = extractTargetPhrasesForParagraph(questions, 2);
    assert.deepEqual(phrases, ["substantial", "its"]);

    const segments = splitParagraphByHighlights(
      "Many units depend on its substantial heat.",
      phrases
    );
    const highlightedTexts = segments
      .filter((s) => s.highlighted)
      .map((s) => s.text);
    assert.deepEqual(highlightedTexts, ["its", "substantial"]);
  });
});
