import type { SpeakingPrompt } from "@/types/learning";
import { callGeminiJson } from "@/lib/ai/geminiClient";
import {
  parseGeminiSpeakingFeedbackJson,
  type SpeakingFeedbackResult,
} from "@/lib/speaking/speakingFeedbackUtils";

export interface GeminiSpeakingFeedbackCallResult {
  feedback: SpeakingFeedbackResult | null;
  aiConfigured: boolean;
  error?: string;
}

const SPEAKING_FEEDBACK_SCHEMA = {
  type: "OBJECT",
  properties: {
    overallScore: { type: "INTEGER" },
    coachSummary: { type: "STRING" },
    strengths: {
      type: "ARRAY",
      items: { type: "STRING" },
    },
    improvements: {
      type: "ARRAY",
      items: {
        type: "OBJECT",
        properties: {
          original: { type: "STRING" },
          suggested: { type: "STRING" },
          reason: { type: "STRING" },
        },
        required: ["original", "suggested", "reason"],
      },
    },
    naturalVersion: { type: "STRING" },
  },
  required: ["overallScore", "coachSummary", "strengths", "improvements", "naturalVersion"],
};

export async function generateGeminiSpeakingFeedback(input: {
  prompt: SpeakingPrompt;
  transcript: string;
  localBaseline: SpeakingFeedbackResult;
}): Promise<GeminiSpeakingFeedbackCallResult> {
  const aiPrompt = [
    "Anda adalah Speaking Coach bahasa Inggris yang ramah dan suportif untuk pembelajar Indonesia.",
    `Level CEFR tugas: ${input.prompt.level} (${input.prompt.typeLabel}).`,
    `Situasi: ${input.prompt.situation}`,
    `Instruksi/Pertanyaan: ${input.prompt.promptQuestion}`,
    `Contoh referensi: ${input.prompt.sampleAnswer}`,
    input.prompt.keyTargetWords?.length
      ? `Kata kunci target: ${input.prompt.keyTargetWords.join(", ")}`
      : "",
    `Transkrip ucapan pembelajar: "${input.transcript}"`,
    "",
    "Berikan evaluasi jujur dalam JSON yang akurat:",
    "- overallScore: angka 0-100 sesuai kesesuaian konteks, tata bahasa, dan kejelasan kalimat untuk level " +
      input.prompt.level +
      ".",
    "- coachSummary: 1-2 kalimat evaluasi singkat dalam Bahasa Indonesia yang memotivasi dan spesifik.",
    "- strengths: maksimal 3 poin hal yang sudah bagus dalam Bahasa Indonesia.",
    "- improvements: maksimal 3 perbaikan nyata (original = frasa pembelajar yang perlu diperbaiki, suggested = perbaikan bahasa Inggris yang lebih tepat, reason = penjelasan singkat Bahasa Indonesia).",
    "- naturalVersion: 1 versi kalimat bahasa Inggris utuh yang terdengar alami sesuai maksud pembelajar (tetap ramah level " +
      input.prompt.level +
      ").",
  ]
    .filter(Boolean)
    .join("\n");

  const result = await callGeminiJson<SpeakingFeedbackResult>({
    prompt: aiPrompt,
    responseSchema: SPEAKING_FEEDBACK_SCHEMA,
    temperature: 0.3,
    timeoutMs: 12_000,
    parse: (rawText) =>
      parseGeminiSpeakingFeedbackJson(rawText, input.localBaseline),
  });

  return {
    feedback: result.data,
    aiConfigured: result.aiConfigured,
    error: result.error,
  };
}
