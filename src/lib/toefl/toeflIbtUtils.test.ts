import { describe, it } from "node:test";
import assert from "node:assert/strict";
import {
  computeToeflTrackReadinessSummary,
  evaluateToeflSpeakingLocally,
  evaluateToeflWritingLocally,
  getToeflBandReadinessMeta,
  parseGeminiToeflSpeakingEvalJson,
  parseGeminiToeflSpeakingPromptJson,
  parseGeminiToeflWritingEvalJson,
  parseGeminiToeflWritingPromptJson,
} from "./toeflIbtUtils.ts";
import type { ToeflSectionOverviewStat } from "./toeflReadingUtils";
import type { ToeflWritingPrompt } from "../../types/toefl";

describe("toeflIbtUtils", () => {
  it("evaluates TOEFL iBT Speaking locally with honest band scoring", () => {
    const prompt = {
      title: "Studying in Groups vs. Independently",
      promptQuestion: "Which approach do you think is more effective?",
    };

    const strongTranscript =
      "In my opinion, studying alone is more effective for major exams. First, working independently helps me focus on weak chapters because I control my pace. For example, last semester I reviewed difficult statistics problems without distractions. Moreover, solo study lets me test my genuine memory. Therefore, studying independently builds stronger confidence.";

    const strong = evaluateToeflSpeakingLocally(prompt, strongTranscript);
    const short = evaluateToeflSpeakingLocally(prompt, "Study alone is good.");

    assert.equal(strong.source, "local");
    assert.ok(strong.bandScore >= 3 && strong.bandScore <= 4);
    assert.ok(strong.bandScore > short.bandScore);
  });

  it("parses fenced Gemini Speaking and Writing evaluations and rejects invalid JSON", () => {
    const speakingJson = [
      "```json",
      JSON.stringify({
        bandScore: 3.5,
        rubric: { delivery: 85, languageUse: 82, topicDevelopment: 88 },
        coachSummary: "Struktur respons jelas dan alasan mendukung.",
        strengths: ["Opini langsung di awal."],
        improvements: ["Tambahkan 1 contoh lebih rinci."],
        upgradedAnswer: "In my opinion...",
      }),
      "```",
    ].join("\n");

    const parsedSpeaking = parseGeminiToeflSpeakingEvalJson(speakingJson, 74);
    assert.ok(parsedSpeaking);
    assert.equal(parsedSpeaking.source, "ai_gemini");
    assert.equal(parsedSpeaking.bandScore, 3.5);
    assert.equal(parseGeminiToeflSpeakingEvalJson("bad json", 10), null);

    const writingJson = JSON.stringify({
      bandScore: 4.5,
      rubric: {
        relevanceAndContribution: 90,
        organizationAndElaboration: 88,
        languageAndVocabulary: 86,
      },
      coachSummary: "Argumen menanggapi rekan diskusi dengan tepat.",
      strengths: ["Menyebut argumen Nadia."],
      corrections: [
        {
          original: "staffs",
          suggested: "staff members",
          reason: "Kata staff bersifat kolektif.",
        },
      ],
    });

    const parsedWriting = parseGeminiToeflWritingEvalJson(writingJson, 128);
    assert.ok(parsedWriting);
    assert.equal(parsedWriting.source, "ai_gemini");
    assert.equal(parsedWriting.bandScore, 4.5);
    assert.equal(parsedWriting.corrections.length, 1);
  });

  it("evaluates TOEFL Academic Discussion locally and catches common Indonesian pitfalls", () => {
    const prompt: ToeflWritingPrompt = {
      id: "w-test",
      title: "Four-Day Workweek",
      courseName: "Org Behavior",
      level: "B2",
      professorQuestion: "Does a four-day workweek improve productivity?",
      studentPosts: [
        {
          studentName: "Daniel",
          stanceLabel: "Pro",
          message: "Shorter weeks reduce burnout.",
        },
        {
          studentName: "Nadia",
          stanceLabel: "Contra",
          message: "Service sectors need coverage.",
        },
      ],
      timeLimitSeconds: 600,
      minWords: 100,
      modelResponse: "Model",
      modelTranslation: "Terjemahan",
    };

    const essay =
      "I am agree with Daniel that a four-day workweek improves productivity, although Nadia raises an important concern. First, teams cut redundant meetings because workdays are tighter. Moreover, hospitals can rotate Monday-Thursday and Tuesday-Friday shifts instead of closing completely. Therefore, staff retention rises while service coverage remains stable. For example, administrative units gain focus without tiring employees across unnecessary status calls.";

    const evalRes = evaluateToeflWritingLocally(prompt, essay);
    assert.equal(evalRes.source, "local");
    assert.ok(evalRes.bandScore >= 3);
    assert.ok(
      evalRes.corrections.some((c) => c.original.toLowerCase().includes("agree"))
    );
  });

  it("computes honest track readiness summary for ITP and iBT", () => {
    const itpStats: ToeflSectionOverviewStat[] = [
      { section: "listening", attempts: 1, bestPct: 80, lastAttemptDate: "2026-12-10" },
      { section: "structure", attempts: 1, bestPct: 90, lastAttemptDate: "2026-12-10" },
      { section: "reading", attempts: 0, bestPct: null, lastAttemptDate: null },
    ];

    const summary = computeToeflTrackReadinessSummary(itpStats, "itp");
    assert.equal(summary.completedSections, 2);
    assert.equal(summary.totalSections, 3);
    assert.equal(summary.averageBestPct, 85);
    assert.equal(summary.readinessLabel, "Kuat & Siap Ujian");
    assert.equal(summary.recommendedSection, "reading");
  });

  it("parses AI speaking & writing iBT prompts and maps band readiness labels cleanly", () => {
    assert.deepEqual(getToeflBandReadinessMeta(3.5, 4), {
      label: "Kuat",
      variant: "success",
    });
    assert.deepEqual(getToeflBandReadinessMeta(3, 5), {
      label: "Kompetitif",
      variant: "info",
    });
    assert.deepEqual(getToeflBandReadinessMeta(2, 5), {
      label: "Perlu Penguatan",
      variant: "warning",
    });

    const speakingPromptJson = JSON.stringify({
      title: "1. Flexible Exam Schedules for Working Students",
      category: "Higher Education",
      level: "B2",
      promptQuestion:
        "Do you think universities should offer evening exam options for students with part-time jobs?",
      keyIdeasHint: ["Nyatakan pendapat", "Beri 2 alasan"],
      modelResponse:
        "In my opinion, offering evening exam options greatly helps working undergraduates stay enrolled without harming academic fairness.",
      modelTranslation:
        "Menurut saya, menyediakan jadwal ujian malam sangat membantu mahasiswa yang bekerja paruh waktu.",
    });

    const sp = parseGeminiToeflSpeakingPromptJson(speakingPromptJson, "sp-ai-1");
    assert.ok(sp);
    assert.equal(sp.title, "Flexible Exam Schedules for Working Students");
    assert.equal(sp.isAi, true);
    assert.equal(sp.prepSeconds, 15);
    assert.equal(sp.speakSeconds, 45);

    const writingPromptJson = JSON.stringify({
      title: "Public Libraries as Digital Coworking Hubs",
      courseName: "Urban Policy · Academic Discussion",
      level: "C1",
      professorQuestion:
        "Should public libraries convert quiet reading rooms into collaborative coworking spaces?",
      studentPosts: [
        {
          studentName: "Alya",
          stanceLabel: "Mendukung Coworking",
          message:
            "Converting underused shelves into coworking tables attracts remote workers and students.",
        },
        {
          studentName: "Bima",
          stanceLabel: "Pertahankan Ruang Tenang",
          message:
            "Many residents have noisy homes and depend on libraries as quiet study sanctuaries.",
        },
      ],
      modelResponse:
        "While Alya highlights modern remote-work needs, I agree with Bima that preserving quiet study zones remains essential.",
      modelTranslation:
        "Meskipun Alya menyoroti kebutuhan kerja jarak jauh, saya sependapat dengan Bima bahwa ruang tenang tetap penting.",
    });

    const wp = parseGeminiToeflWritingPromptJson(writingPromptJson, "wp-ai-1");
    assert.ok(wp);
    assert.equal(wp.level, "C1");
    assert.equal(wp.studentPosts.length, 2);
    assert.equal(wp.minWords, 100);
    assert.equal(parseGeminiToeflWritingPromptJson("{}"), null);
  });
});
