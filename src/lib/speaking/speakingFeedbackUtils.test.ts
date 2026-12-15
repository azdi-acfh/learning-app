import { describe, it } from "node:test";
import assert from "node:assert/strict";
import {
  evaluateSpeakingTranscriptLocally,
  parseGeminiSpeakingFeedbackJson,
} from "./speakingFeedbackUtils.ts";

describe("speakingFeedbackUtils", () => {
  it("computes word recall similarity, keyword coverage, and detects Indonesian grammar pitfalls", () => {
    const repeatResult = evaluateSpeakingTranscriptLocally({
      transcript: "Hello! Good morning. How are you today? I am fine, thank you.",
      promptType: "repeat_after_listening",
      sampleAnswer:
        "Hello! Good morning. How are you today? I am fine, thank you.",
      keyTargetWords: ["hello", "good morning", "thank you"],
      level: "Pre-A1",
    });

    assert.equal(repeatResult.source, "local");
    assert.equal(repeatResult.similarityPct, 100);
    assert.deepEqual(repeatResult.matchedKeywords, [
      "hello",
      "good morning",
      "thank you",
    ]);
    assert.deepEqual(repeatResult.missingKeywords, []);
    assert.ok(repeatResult.overallScore >= 85);

    const pitfallResult = evaluateSpeakingTranscriptLocally({
      transcript: "I have 20 years old and I am agree with you.",
      promptType: "guided_dialogue",
      sampleAnswer: "I agree with your point.",
      keyTargetWords: ["agree", "perspective"],
      level: "B1",
    });

    assert.equal(pitfallResult.similarityPct, null);
    assert.ok(
      pitfallResult.improvements.some((i) => i.suggested === "I agree")
    );
    assert.ok(
      pitfallResult.improvements.some((i) =>
        i.suggested.includes("I am 20 years old")
      )
    );
    assert.deepEqual(pitfallResult.missingKeywords, ["perspective"]);
  });

  it("parses valid and fenced Gemini feedback JSON and rejects malformed payloads safely", () => {
    const baseline = evaluateSpeakingTranscriptLocally({
      transcript: "I usually wake up at six and drink tea.",
      promptType: "answer_question",
      sampleAnswer: "I usually wake up at six o'clock.",
      keyTargetWords: ["usually", "wake up"],
      level: "A1",
    });

    const fenced = [
      "```json",
      JSON.stringify({
        overallScore: 92,
        coachSummary: "Ucapan Anda sudah sangat jelas dan runtut.",
        strengths: ["Menggunakan 'usually' di posisi tepat."],
        improvements: [
          {
            original: "at six",
            suggested: "at six o'clock",
            reason: "Menambahkan 'o'clock' terdengar lebih lengkap.",
          },
        ],
        naturalVersion: "I usually wake up at six o'clock and drink tea.",
      }),
      "```",
    ].join("\n");

    const parsed = parseGeminiSpeakingFeedbackJson(fenced, baseline);
    assert.ok(parsed);
    assert.equal(parsed.source, "ai_gemini");
    assert.equal(parsed.overallScore, 92);
    assert.equal(parsed.wordCount, baseline.wordCount);
    assert.deepEqual(parsed.matchedKeywords, ["usually", "wake up"]);
    assert.equal(parsed.improvements.length, 1);

    assert.equal(parseGeminiSpeakingFeedbackJson("{bad json", baseline), null);
    assert.equal(
      parseGeminiSpeakingFeedbackJson(JSON.stringify({ overallScore: 80 }), baseline),
      null
    );
  });
});
