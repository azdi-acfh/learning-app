import assert from "node:assert/strict";
import test from "node:test";
import {
  countWritingSentences,
  countWritingWords,
  evaluateWritingLocally,
  parseGeminiWritingFeedbackJson,
  parseGeminiWritingTaskJson,
  sanitizeCustomWritingTaskPayload,
} from "./writingFeedbackUtils.ts";

test("evaluateWritingLocally counts words/sentences, matches keywords, and catches Indonesian pitfalls", () => {
  const flawed = evaluateWritingLocally({
    text: "i am agree with that idea. Also, i very like morning routine",
    level: "A1",
    minWords: 20,
    targetKeywords: ["morning", "routine", "breakfast"],
  });

  assert.equal(flawed.wordCount, 12);
  assert.equal(flawed.sentenceCount, 2);
  assert.deepEqual(flawed.matchedKeywords, ["morning", "routine"]);
  assert.deepEqual(flawed.missingKeywords, ["breakfast"]);
  assert.ok(flawed.corrections.some((c) => c.suggested === "I agree"));
  assert.ok(flawed.corrections.some((c) => c.suggested === "I really like"));
  assert.ok(flawed.corrections.some((c) => c.suggested === "... I ..."));
  assert.ok(flawed.rubric.mechanics < 80);

  const polished = evaluateWritingLocally({
    text: "I usually wake up at six in the morning. First, I eat breakfast and plan my daily routine.",
    level: "A1",
    minWords: 15,
    targetKeywords: ["morning", "routine", "breakfast"],
  });

  assert.equal(polished.corrections.length, 0);
  assert.ok(polished.overallScore > flawed.overallScore);
});

test("countWritingWords and countWritingSentences handle empty and multi-sentence text", () => {
  assert.equal(countWritingWords("   "), 0);
  assert.equal(countWritingSentences("   "), 0);
  assert.equal(countWritingSentences("Hello world. How are you? Great!"), 3);
});

test("parseGeminiWritingFeedbackJson parses fenced JSON, clamps scores, and rejects invalid JSON", () => {
  const baseline = evaluateWritingLocally({
    text: "I enjoy practicing English every morning.",
    level: "A2",
    minWords: 15,
    targetKeywords: ["morning"],
  });

  const raw = [
    "```json",
    JSON.stringify({
      overallScore: 145,
      rubric: {
        taskAchievement: 82,
        grammarAccuracy: 90,
        vocabularyCohesion: 78,
        mechanics: 95,
      },
      coachSummary: "Kalimat sudah jelas dan mudah dipahami.",
      strengths: ["Struktur Simple Present tepat."],
      corrections: [
        {
          original: "practicing English",
          suggested: "practicing speaking English",
          reason: "Lebih spesifik menjelaskan keterampilan yang dilatih.",
        },
      ],
      polishedVersion: "I really enjoy practicing speaking English every morning.",
    }),
    "```",
  ].join("\n");

  const parsed = parseGeminiWritingFeedbackJson(raw, baseline);
  assert.ok(parsed);
  assert.equal(parsed.source, "ai_gemini");
  assert.equal(parsed.overallScore, 100);
  assert.equal(parsed.rubric.mechanics, 95);
  assert.equal(parsed.wordCount, baseline.wordCount);
  assert.equal(parsed.corrections.length, 1);

  assert.equal(parseGeminiWritingFeedbackJson("{bad", baseline), null);
});

test("parseGeminiWritingTaskJson builds valid AI writing task and rejects incomplete JSON", () => {
  const raw = JSON.stringify({
    title: "Email Izin Cuti Kerja",
    level: "B1",
    estimatedMinutes: 12,
    instruction: "Tulis email sopan kepada atasan untuk mengajukan cuti dua hari.",
    targetDescription: "Minimal 50 kata dengan alasan singkat dan rencana serah terima.",
    grammarFocus: "Polite Requests & Future Arrangement",
    structureSteps: [
      "Pembuka: Sebutkan tanggal cuti yang diajukan.",
      "Isi: Jelaskan siapa rekan yang membantu tugas sementara.",
    ],
    usefulPhrases: [
      { english: "I am writing to request leave...", indonesian: "Saya menulis untuk mengajukan cuti..." },
      { english: "Thank you for your consideration.", indonesian: "Terima kasih atas pertimbangan Anda." },
    ],
    targetKeywords: ["request", "leave", "handover"],
    minWords: 50,
    sampleAnswer: "Dear Sarah, I am writing to request two days of leave next week.",
    sampleTranslation: "Yth. Sarah, Saya menulis untuk mengajukan dua hari cuti minggu depan.",
    selfChecklist: ["Menyebutkan tanggal cuti.", "Menggunakan salam profesional."],
  });

  const task = parseGeminiWritingTaskJson(raw, "A2", "wtest");
  assert.ok(task);
  assert.equal(task.id, "ai-write-wtest");
  assert.equal(task.isAi, true);
  assert.equal(task.mode, "open_prompt");
  assert.equal(task.level, "B1");
  assert.equal(task.structureSteps?.length, 2);

  assert.equal(parseGeminiWritingTaskJson(JSON.stringify({ title: "Incomplete" }), "A1"), null);
});

test("sanitizeCustomWritingTaskPayload validates required fields", () => {
  assert.equal(sanitizeCustomWritingTaskPayload(null), null);
  assert.equal(sanitizeCustomWritingTaskPayload({ title: "Missing instruction" }), null);

  const sanitized = sanitizeCustomWritingTaskPayload({
    id: "ai-write-99",
    level: "B2",
    title: "Esai Kerja Remote",
    instruction: "Bandingkan kelebihan dan tantangan kerja remote.",
    minWords: 60,
    targetKeywords: ["remote", "flexibility"],
  });
  assert.ok(sanitized);
  assert.equal(sanitized.level, "B2");
  assert.equal(sanitized.minWords, 60);
});
