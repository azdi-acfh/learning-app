import { describe, it } from "node:test";
import assert from "node:assert/strict";
import {
  analyzeToeflListeningResult,
  getShortDialogueExchangeLines,
  parseGeminiToeflListeningJson,
} from "./toeflListeningUtils.ts";
import { computeToeflOverviewStats } from "./toeflReadingUtils.ts";
import type { QuizAttempt } from "../../types/learning";
import type { ToeflListeningQuestion } from "../../types/toefl";

describe("toeflListeningUtils", () => {
  it("computes accuracy and weakest listening question types accurately", () => {
    const questions: ToeflListeningQuestion[] = [
      {
        id: "lq1",
        type: "gist_purpose",
        prompt: "Why does the student visit?",
        options: ["A", "B", "C", "D"],
        correctIndex: 0,
        explanation: "Exp 1",
      },
      {
        id: "lq2",
        type: "function",
        prompt: "Why does the advisor mention rain?",
        options: ["A", "B", "C", "D"],
        correctIndex: 2,
        explanation: "Exp 2",
      },
      {
        id: "lq3",
        type: "detail",
        prompt: "What is allowed?",
        options: ["A", "B", "C", "D"],
        correctIndex: 1,
        explanation: "Exp 3",
      },
      {
        id: "lq4",
        type: "function",
        prompt: "Why does the student pause?",
        options: ["A", "B", "C", "D"],
        correctIndex: 3,
        explanation: "Exp 4",
      },
    ];

    const result = analyzeToeflListeningResult(questions, {
      lq1: 0,
      lq2: 1,
      lq3: 1,
      lq4: 3,
    });

    assert.equal(result.correctCount, 3);
    assert.equal(result.totalQuestions, 4);
    assert.equal(result.accuracyPct, 75);
    assert.equal(result.readiness.variant, "info");
    assert.equal(result.weakestTypes.length, 1);
    assert.equal(result.weakestTypes[0].type, "function");
    assert.equal(result.weakestTypes[0].accuracyPct, 50);
  });

  it("parses valid fenced Gemini TOEFL Listening JSON and rejects invalid payloads", () => {
    const validFenced = [
      "```json",
      JSON.stringify({
        title: "Rescheduling a Physics Midterm",
        format: "campus_conversation",
        contextLabel: "Campus Conversation · Kantor Departemen Fisika",
        level: "B2",
        answerTimeSeconds: 200,
        transcript: [
          {
            speaker: "Student",
            english: "Excuse me, I have two midterms scheduled at the exact same hour next Tuesday.",
            indonesian: "Permisi, saya punya dua ujian tengah semester di jam yang persis sama Selasa depan.",
          },
          {
            speaker: "Coordinator",
            english: "Let's check the department calendar and arrange an alternate room for you.",
            indonesian: "Mari cek kalender departemen dan aturkan ruang alternatif untuk Anda.",
          },
          {
            speaker: "Student",
            english: "Thank you! Should I ask my physics professor to sign a conflict form first?",
            indonesian: "Terima kasih! Apakah saya harus meminta dosen fisika menandatangani formulir bentrok dulu?",
          },
          {
            speaker: "Coordinator",
            english: "Yes, submit the signed form here by Friday afternoon so we can book a proctor.",
            indonesian: "Ya, kumpulkan formulir yang sudah ditandatangani ke sini sebelum Jumat sore agar kami bisa memesan pengawas.",
          },
        ],
        questions: [
          {
            type: "gist_purpose",
            prompt: "Why does the student visit the physics office?",
            options: ["Conflict exam", "Textbook order", "Lab locker", "Grade appeal"],
            correctIndex: 0,
            explanation: "Siswa mengalami jadwal dua ujian bentrok.",
          },
          {
            type: "detail",
            prompt: "When must the signed form be returned?",
            options: ["Tuesday morning", "Wednesday noon", "Friday afternoon", "Monday evening"],
            correctIndex: 2,
            explanation: "Koordinator menyebut sebelum Jumat sore.",
          },
          {
            type: "function",
            prompt: "Why does the coordinator mention booking a proctor?",
            options: [
              "To explain why Friday's deadline matters",
              "To refuse the student's request",
              "To hire the student as a proctor",
              "To cancel Tuesday's physics class",
            ],
            correctIndex: 0,
            explanation: "Mereka butuh waktu memesan pengawas ujian alternatif.",
          },
          {
            type: "inference",
            prompt: "What will the student likely do next?",
            options: [
              "Ask his physics professor to sign the conflict form",
              "Drop one of his courses immediately",
              "Take both exams at the same desk",
              "Wait until next semester to graduate",
            ],
            correctIndex: 0,
            explanation: "Koordinator mengonfirmasi ia harus meminta tanda tangan dosen dulu.",
          },
        ],
      }),
      "```",
    ].join("\n");

    const parsed = parseGeminiToeflListeningJson(validFenced, "toefl-listening-ai-1");
    assert.ok(parsed);
    assert.equal(parsed.id, "toefl-listening-ai-1");
    assert.equal(parsed.format, "campus_conversation");
    assert.equal(parsed.transcript.length, 4);
    assert.equal(parsed.questions.length, 4);
    assert.equal(parsed.isAi, true);

    assert.equal(parseGeminiToeflListeningJson("bad json"), null);
    assert.equal(
      parseGeminiToeflListeningJson(JSON.stringify({ title: "Incomplete" })),
      null
    );
  });

  it("tracks toefl-listening-* attempts in computeToeflOverviewStats for ITP and iBT", () => {
    const attempts: QuizAttempt[] = [
      {
        id: "l1",
        lessonId: "toefl-listening-library-archive",
        skill: "listening",
        score: 4,
        totalQuestions: 5,
        attemptedAt: "2026-12-10T14:00:00Z",
      },
    ];

    const itp = computeToeflOverviewStats(attempts, "itp");
    const ibt = computeToeflOverviewStats(attempts, "ibt");

    const itpListening = itp.find((s) => s.section === "listening");
    const ibtListening = ibt.find((s) => s.section === "listening");

    assert.equal(itpListening?.attempts, 1);
    assert.equal(itpListening?.bestPct, 80);
    assert.equal(ibtListening?.attempts, 1);
    assert.equal(ibtListening?.bestPct, 80);
  });

  it("slices short_dialogue transcript into per-exchange pairs cleanly", () => {
    const sampleSet = {
      format: "short_dialogue" as const,
      transcript: [
        { speaker: "Woman 1", english: "Line 1A", indonesian: "1A" },
        { speaker: "Man 1", english: "Line 1B", indonesian: "1B" },
        { speaker: "Man 2", english: "Line 2A", indonesian: "2A" },
        { speaker: "Woman 2", english: "Line 2B", indonesian: "2B" },
      ],
      questions: [
        {
          id: "q1",
          type: "inference" as const,
          prompt: "Q1",
          options: ["A", "B", "C", "D"],
          correctIndex: 0,
          explanation: "E1",
        },
        {
          id: "q2",
          type: "detail" as const,
          prompt: "Q2",
          options: ["A", "B", "C", "D"],
          correctIndex: 1,
          explanation: "E2",
        },
      ],
    };

    const first = getShortDialogueExchangeLines(sampleSet, 0);
    const second = getShortDialogueExchangeLines(sampleSet, 1);

    assert.deepEqual(
      first.map((l) => l.english),
      ["Line 1A", "Line 1B"]
    );
    assert.deepEqual(
      second.map((l) => l.english),
      ["Line 2A", "Line 2B"]
    );
  });
});
