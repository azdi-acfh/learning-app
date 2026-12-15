import type { StarterLevel, WritingTask } from "@/types/learning";
import { callGeminiJson } from "@/lib/ai/geminiClient";
import {
  parseGeminiWritingFeedbackJson,
  parseGeminiWritingTaskJson,
  type WritingFeedbackResult,
} from "@/lib/writing/writingFeedbackUtils";

const WRITING_FEEDBACK_SCHEMA = {
  type: "OBJECT",
  properties: {
    overallScore: { type: "INTEGER" },
    rubric: {
      type: "OBJECT",
      properties: {
        taskAchievement: { type: "INTEGER" },
        grammarAccuracy: { type: "INTEGER" },
        vocabularyCohesion: { type: "INTEGER" },
        mechanics: { type: "INTEGER" },
      },
      required: [
        "taskAchievement",
        "grammarAccuracy",
        "vocabularyCohesion",
        "mechanics",
      ],
    },
    coachSummary: { type: "STRING" },
    strengths: {
      type: "ARRAY",
      items: { type: "STRING" },
    },
    corrections: {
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
    polishedVersion: { type: "STRING" },
  },
  required: [
    "overallScore",
    "rubric",
    "coachSummary",
    "strengths",
    "corrections",
    "polishedVersion",
  ],
};

const WRITING_TASK_SCHEMA = {
  type: "OBJECT",
  properties: {
    title: { type: "STRING" },
    level: { type: "STRING" },
    estimatedMinutes: { type: "INTEGER" },
    instruction: { type: "STRING" },
    targetDescription: { type: "STRING" },
    grammarFocus: { type: "STRING" },
    structureSteps: {
      type: "ARRAY",
      items: { type: "STRING" },
    },
    usefulPhrases: {
      type: "ARRAY",
      items: {
        type: "OBJECT",
        properties: {
          english: { type: "STRING" },
          indonesian: { type: "STRING" },
        },
        required: ["english", "indonesian"],
      },
    },
    targetKeywords: {
      type: "ARRAY",
      items: { type: "STRING" },
    },
    minWords: { type: "INTEGER" },
    sampleAnswer: { type: "STRING" },
    sampleTranslation: { type: "STRING" },
    selfChecklist: {
      type: "ARRAY",
      items: { type: "STRING" },
    },
  },
  required: [
    "title",
    "level",
    "estimatedMinutes",
    "instruction",
    "targetDescription",
    "grammarFocus",
    "structureSteps",
    "usefulPhrases",
    "targetKeywords",
    "minWords",
    "sampleAnswer",
    "sampleTranslation",
    "selfChecklist",
  ],
};

export interface GeminiWritingFeedbackCallResult {
  feedback: WritingFeedbackResult | null;
  aiConfigured: boolean;
  error?: string;
}

export interface GeminiWritingTaskCallResult {
  task: WritingTask | null;
  aiConfigured: boolean;
  error?: string;
}

export async function generateGeminiWritingFeedback(input: {
  task: WritingTask;
  text: string;
  localBaseline: WritingFeedbackResult;
}): Promise<GeminiWritingFeedbackCallResult> {
  const aiPrompt = [
    "Anda adalah Writing Coach bahasa Inggris yang suportif dan teliti untuk pembelajar Indonesia.",
    `Level CEFR tugas: ${input.task.level}.`,
    `Judul tugas: ${input.task.title}`,
    `Instruksi: ${input.task.instruction}`,
    input.task.grammarFocus ? `Fokus grammar: ${input.task.grammarFocus}` : "",
    input.task.minWords ? `Target minimal kata: ${input.task.minWords} kata.` : "",
    input.task.targetKeywords?.length
      ? `Kata kunci target: ${input.task.targetKeywords.join(", ")}`
      : "",
    `Tulisan pembelajar (${input.localBaseline.wordCount} kata):\n"""\n${input.text}\n"""`,
    "",
    "Aturan evaluasi JSON:",
    "- Nilai 4 sub-skor rubric (0-100): taskAchievement (ketuntasan instruksi & panjang tulisan), grammarAccuracy (tata bahasa sesuai level), vocabularyCohesion (kosakata & kelancaran transisi), mechanics (huruf kapital, ejaan, tanda baca).",
    "- overallScore (0-100) konsisten dengan keempat sub-skor.",
    "- coachSummary: 1-2 kalimat ringkasan jujur dan memotivasi dalam Bahasa Indonesia.",
    "- strengths: maksimal 3 hal yang sudah bagus dalam Bahasa Indonesia.",
    "- corrections: maksimal 4 perbaikan spesifik (original = kutipan bagian yang kurang tepat, suggested = perbaikan bahasa Inggris yang benar, reason = penjelasan singkat dalam Bahasa Indonesia). Jika tidak ada kesalahan berarti, kembalikan array kosong atau 1 saran peningkatan gaya.",
    `- polishedVersion: 1 versi revisi lengkap berbahasa Inggris yang tetap setia pada ide asli pembelajar, terdengar alami, dan sesuai level ${input.task.level}.`,
  ]
    .filter(Boolean)
    .join("\n");

  const result = await callGeminiJson<WritingFeedbackResult>({
    prompt: aiPrompt,
    responseSchema: WRITING_FEEDBACK_SCHEMA,
    temperature: 0.25,
    timeoutMs: 14_000,
    parse: (rawText) =>
      parseGeminiWritingFeedbackJson(rawText, input.localBaseline),
  });

  return {
    feedback: result.data,
    aiConfigured: result.aiConfigured,
    error: result.error,
  };
}

export async function generateGeminiWritingTask(input: {
  level: StarterLevel;
  customTopic?: string;
  excludeTitles?: string[];
}): Promise<GeminiWritingTaskCallResult> {
  const customTopic = input.customTopic?.trim();
  const excluded = (input.excludeTitles ?? []).slice(0, 15);

  const topicPrompt = customTopic
    ? `Buat 1 tugas latihan menulis khusus topik permintaan user berikut: "${customTopic}".`
    : [
        `Buat 1 tugas latihan menulis baru yang realistis dan relevan untuk level CEFR ${input.level}.`,
        excluded.length > 0
          ? `Hindari judul/topik yang mirip dengan: ${excluded.join(" | ")}.`
          : "",
      ]
        .filter(Boolean)
        .join(" ");

  const aiPrompt = [
    "Anda adalah Kurator Writing Studio Bahasa Inggris untuk pembelajar Indonesia.",
    `Level CEFR wajib: ${input.level}.`,
    topicPrompt,
    "",
    "Aturan output JSON:",
    `- level wajib tepat "${input.level}".`,
    "- Bahasa penjelas untuk pembelajar (title, instruction, targetDescription, grammarFocus, structureSteps, usefulPhrases[].indonesian, sampleTranslation, selfChecklist) gunakan Bahasa Indonesia yang jelas.",
    `- Konten bahasa Inggris (usefulPhrases[].english, targetKeywords, sampleAnswer) harus alami dan tepat untuk level ${input.level}.`,
    "- structureSteps berisi 3 langkah kerangka menulis berurutan (Pembuka -> Isi -> Penutup).",
    "- usefulPhrases berisi 3 frasa siap pakai berbahasa Inggris beserta arti Indonesianya.",
    "- targetKeywords berisi 3-5 kata kunci target berbahasa Inggris.",
    "- minWords angka bulat sesuai level (Pre-A1: 15-20, A1: 25-35, A2: 40-50, B1: 55-70, B2: 70-85, C1/C2: 85-110).",
    "- estimatedMinutes angka bulat 8-16.",
    "- selfChecklist berisi 3 poin evaluasi mandiri dalam Bahasa Indonesia.",
  ].join("\n");

  const result = await callGeminiJson<WritingTask>({
    prompt: aiPrompt,
    responseSchema: WRITING_TASK_SCHEMA,
    temperature: 0.7,
    timeoutMs: 14_000,
    parse: (rawText) => parseGeminiWritingTaskJson(rawText, input.level),
  });

  return {
    task: result.data,
    aiConfigured: result.aiConfigured,
    error: result.error,
  };
}
