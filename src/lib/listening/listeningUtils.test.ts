import assert from "node:assert/strict";
import test from "node:test";
import {
  evaluateDictationAnswer,
  evaluateDictationSet,
  evaluateFullDictationSet,
  evaluateFullSentenceDictation,
  normalizeDictationText,
  parseGeminiListeningExerciseJson,
} from "./listeningUtils.ts";

test("normalizeDictationText and evaluateDictationAnswer tolerate case and punctuation", () => {
  assert.equal(normalizeDictationText("  Fifteen!  "), "fifteen");
  assert.equal(evaluateDictationAnswer("FIFTEEN.", ["fifteen", "15"]), true);
  assert.equal(evaluateDictationAnswer("15", ["fifteen", "15"]), true);
  assert.equal(evaluateDictationAnswer("fifty", ["fifteen", "15"]), false);
  assert.equal(evaluateDictationAnswer("   ", ["fifteen"]), false);
});

test("evaluateDictationSet computes score, percentage, and per-id results", () => {
  const result = evaluateDictationSet(
    [
      {
        id: "d1",
        lineIndex: 0,
        sentenceWithBlank: "Go ___.",
        acceptedAnswers: ["straight"],
        explanation: "Lurus.",
      },
      {
        id: "d2",
        lineIndex: 1,
        sentenceWithBlank: "Turn ___.",
        acceptedAnswers: ["left"],
        explanation: "Kiri.",
      },
    ],
    { d1: "Straight!", d2: "right" }
  );

  assert.equal(result.score, 1);
  assert.equal(result.total, 2);
  assert.equal(result.percentage, 50);
  assert.deepEqual(result.resultsById, { d1: true, d2: false });
});

test("parseGeminiListeningExerciseJson parses valid fenced JSON and clamps bounds", () => {
  const raw = [
    "```json",
    JSON.stringify({
      title: "Pengumuman Gate Bandara",
      level: "B1",
      estimatedMinutes: 30,
      objective: "Menangkap nomor gate baru dan waktu boarding.",
      listeningTip: "Dengarkan angka gate dan kata 'boarding'.",
      transcript: [
        {
          speaker: "Staff",
          english: "Attention passengers for flight GA-204 to Singapore.",
          indonesian: "Perhatian penumpang penerbangan GA-204 menuju Singapura.",
        },
        {
          speaker: "Staff",
          english: "Boarding will begin at gate twelve in twenty minutes.",
          indonesian: "Boarding akan dimulai di gate dua belas dalam dua puluh menit.",
        },
      ],
      questions: [
        {
          question: "Ke mana tujuan penerbangan GA-204?",
          options: ["Jakarta", "Singapura", "Bangkok"],
          correctIndex: 1,
          explanation: "Disebutkan 'to Singapore'.",
        },
        {
          question: "Di gate mana penumpang harus boarding?",
          options: ["Gate 12", "Gate 20", "Gate 4"],
          correctIndex: 0,
          explanation: "Disebutkan 'at gate twelve'.",
        },
      ],
      dictationBlanks: [
        {
          lineIndex: 99,
          sentenceWithBlank: "Boarding will begin at ___ twelve in twenty minutes.",
          acceptedAnswers: ["gate"],
          hint: "Pintu keberangkatan.",
          explanation: "'Gate' berarti gerbang keberangkatan.",
        },
      ],
      keyVocabulary: [
        {
          word: "boarding",
          meaning: "proses naik ke pesawat",
          partOfSpeech: "noun",
          example: "Boarding begins in twenty minutes.",
          exampleTranslation: "Proses naik pesawat dimulai dalam dua puluh menit.",
        },
      ],
    }),
    "```",
  ].join("\n");

  const parsed = parseGeminiListeningExerciseJson(raw, "A2", "ltest");
  assert.ok(parsed);
  assert.equal(parsed.id, "ai-listen-ltest");
  assert.equal(parsed.isAi, true);
  assert.equal(parsed.level, "B1");
  assert.equal(parsed.estimatedMinutes, 15);
  assert.equal(parsed.dictationBlanks?.[0].lineIndex, 0);
  assert.equal(parsed.keyVocabulary?.[0].partOfSpeech, "noun");

  assert.equal(parseGeminiListeningExerciseJson("{bad json", "A1"), null);
});

test("evaluateFullSentenceDictation aligns LCS words accurately when middle words are skipped", () => {
  const exact = evaluateFullSentenceDictation(
    "good morning! i am sari, nice to meet you",
    "Good morning! I am Sari. Nice to meet you."
  );
  assert.equal(exact.accuracyPct, 100);
  assert.equal(exact.isPassing, true);
  assert.equal(exact.extraWords.length, 0);

  // User skips "bottle" and "of" -> trailing "water please" still align via LCS
  const skipped = evaluateFullSentenceDictation(
    "Two cups of hot tea and one water please.",
    "Two cups of hot tea and one bottle of water, please."
  );
  assert.equal(skipped.matchedWords, 9);
  assert.equal(skipped.totalWords, 11);
  assert.equal(skipped.accuracyPct, 82);
  assert.equal(skipped.isPassing, true);
  assert.equal(skipped.tokens[7].matched, false); // "bottle"
  assert.equal(skipped.tokens[8].matched, false); // "of"
  assert.equal(skipped.tokens[9].matched, true); // "water,"

  const empty = evaluateFullSentenceDictation("   ", "Hello world.");
  assert.equal(empty.accuracyPct, 0);
  assert.equal(empty.isPassing, false);
});

test("evaluateFullDictationSet computes average accuracy and passing count", () => {
  const set = evaluateFullDictationSet(
    [{ english: "Good morning Andi." }, { english: "Go straight and turn left." }],
    { 0: "Good morning Andi", 1: "Turn right" }
  );
  assert.equal(set.total, 2);
  assert.equal(set.passedCount, 1);
  assert.ok(set.averageAccuracyPct >= 50 && set.averageAccuracyPct < 80);
});
