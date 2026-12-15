import type {
  SpeakingExerciseType,
  SpeakingPrompt,
  StarterLevel,
} from "@/types/learning";
import { callGeminiJson } from "@/lib/ai/geminiClient";
import {
  parseGeminiShadowingVariationJson,
  parseGeminiSpeakingPromptJson,
  type ShadowingVariationResult,
} from "@/lib/speaking/speakingGenerateUtils";

const SPEAKING_PROMPT_SCHEMA = {
  type: "OBJECT",
  properties: {
    title: { type: "STRING" },
    type: {
      type: "STRING",
      enum: [
        "repeat_after_listening",
        "read_aloud",
        "self_introduction",
        "answer_question",
        "guided_dialogue",
        "role_play",
      ],
    },
    typeLabel: { type: "STRING" },
    level: { type: "STRING" },
    estimatedMinutes: { type: "INTEGER" },
    situation: { type: "STRING" },
    instruction: { type: "STRING" },
    pronunciationTip: { type: "STRING" },
    keyTargetWords: {
      type: "ARRAY",
      items: { type: "STRING" },
    },
    usefulExpressions: {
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
    shadowingLines: {
      type: "ARRAY",
      items: {
        type: "OBJECT",
        properties: {
          english: { type: "STRING" },
          indonesian: { type: "STRING" },
          focus: { type: "STRING" },
        },
        required: ["english", "indonesian", "focus"],
      },
    },
    promptQuestion: { type: "STRING" },
    sampleAnswer: { type: "STRING" },
    sampleTranslation: { type: "STRING" },
    followUpQuestion: { type: "STRING" },
    selfChecklist: {
      type: "ARRAY",
      items: { type: "STRING" },
    },
  },
  required: [
    "title",
    "type",
    "typeLabel",
    "level",
    "estimatedMinutes",
    "situation",
    "instruction",
    "pronunciationTip",
    "keyTargetWords",
    "usefulExpressions",
    "shadowingLines",
    "promptQuestion",
    "sampleAnswer",
    "sampleTranslation",
    "followUpQuestion",
    "selfChecklist",
  ],
};

const SHADOWING_VARIATION_SCHEMA = {
  type: "OBJECT",
  properties: {
    shadowingLines: {
      type: "ARRAY",
      items: {
        type: "OBJECT",
        properties: {
          english: { type: "STRING" },
          indonesian: { type: "STRING" },
          focus: { type: "STRING" },
        },
        required: ["english", "indonesian", "focus"],
      },
    },
    promptQuestion: { type: "STRING" },
    sampleAnswer: { type: "STRING" },
    sampleTranslation: { type: "STRING" },
    keyTargetWords: {
      type: "ARRAY",
      items: { type: "STRING" },
    },
    pronunciationTip: { type: "STRING" },
  },
  required: [
    "shadowingLines",
    "promptQuestion",
    "sampleAnswer",
    "sampleTranslation",
    "keyTargetWords",
    "pronunciationTip",
  ],
};

export interface GeminiSpeakingPromptResult {
  prompt: SpeakingPrompt | null;
  aiConfigured: boolean;
  error?: string;
}

export interface GeminiShadowingVariationCallResult {
  variation: ShadowingVariationResult | null;
  aiConfigured: boolean;
  error?: string;
}

export async function generateGeminiSpeakingPrompt(input: {
  level: StarterLevel;
  customTopic?: string;
  excludeTitles?: string[];
}): Promise<GeminiSpeakingPromptResult> {
  const customTopic = input.customTopic?.trim();
  const excludedTitles = (input.excludeTitles ?? []).slice(0, 15);

  const topicInstruction = customTopic
    ? `Buat latihan speaking khusus untuk topik permintaan user berikut: "${customTopic}".`
    : [
        `Buat 1 skenario latihan speaking baru yang segar, realistis, dan relevan untuk level CEFR ${input.level}.`,
        excludedTitles.length > 0
          ? `Hindari judul/topik yang mirip dengan daftar ini: ${excludedTitles.join(" | ")}.`
          : "",
      ]
        .filter(Boolean)
        .join(" ");

  const aiPrompt = [
    "Anda adalah Kurator & Coach Speaking Bahasa Inggris untuk pembelajar Indonesia.",
    `Target level CEFR wajib: ${input.level}.`,
    topicInstruction,
    "",
    "Aturan penyusunan JSON:",
    `- level wajib tepat "${input.level}".`,
    "- Bahasa penjelas untuk pembelajar (title boleh dwibahasa/Indonesia jelas, typeLabel, situation, instruction, pronunciationTip, terjemahan indonesian, focus, sampleTranslation, selfChecklist) harus memakai Bahasa Indonesia yang natural dan mudah dipahami.",
    "- Konten target belajar bahasa Inggris (usefulExpressions[].english, shadowingLines[].english, sampleAnswer, followUpQuestion, keyTargetWords) harus memakai bahasa Inggris alami yang kosakata dan struktur kalimatnya akurat untuk level " +
      input.level +
      ".",
    "- shadowingLines berisi tepat 3-4 kalimat shadowing progresif yang enak ditirukan pembelajar.",
    "- usefulExpressions berisi 3 ungkapan berguna sesuai konteks.",
    "- keyTargetWords berisi 3-5 kata/frasa target penting berbahasa Inggris.",
    "- estimatedMinutes angka bulat 5-8.",
    "- selfChecklist berisi 3 poin evaluasi mandiri dalam Bahasa Indonesia.",
  ].join("\n");

  const result = await callGeminiJson<SpeakingPrompt>({
    prompt: aiPrompt,
    responseSchema: SPEAKING_PROMPT_SCHEMA,
    temperature: 0.7,
    timeoutMs: 14_000,
    parse: (rawText) => parseGeminiSpeakingPromptJson(rawText, input.level),
  });

  return {
    prompt: result.data,
    aiConfigured: result.aiConfigured,
    error: result.error,
  };
}

export async function generateGeminiShadowingVariation(input: {
  level: StarterLevel;
  promptType?: SpeakingExerciseType;
  title: string;
  situation: string;
  promptQuestion: string;
  excludeSentences: string[];
}): Promise<GeminiShadowingVariationCallResult> {
  const excluded = input.excludeSentences.slice(0, 24);
  const isQuoteBasedDrill =
    input.promptType === "repeat_after_listening" ||
    input.promptType === "read_aloud";

  const aiPrompt = [
    "Anda adalah Speaking Coach Bahasa Inggris untuk pembelajar Indonesia.",
    `Tugas: buat variasi kalimat shadowing BARU yang berbeda untuk latihan ulang topik yang sama.`,
    `Level CEFR: ${input.level}`,
    `Judul topik: ${input.title}`,
    `Situasi: ${input.situation}`,
    `Pertanyaan/Prompt sebelumnya: ${input.promptQuestion}`,
    excluded.length > 0
      ? `JANGAN mengulang atau menyalin kalimat yang sudah pernah dipakai berikut ini:\n- ${excluded.join(
          "\n- "
        )}`
      : "",
    "",
    "Aturan output JSON:",
    `- Buat 3-4 kalimat shadowingLines[].english BARU dengan sudut pandang, kosakata, atau skenario variasi baru yang tetap sesuai topik dan level ${input.level}.`,
    "- Sertakan terjemahan Bahasa Indonesia (indonesian) dan catatan fokus artikulasi/intonasi singkat (focus) dalam Bahasa Indonesia untuk setiap baris.",
    isQuoteBasedDrill
      ? "- promptQuestion: buat instruksi prompt baru dalam Bahasa Indonesia yang mengutip langsung rangkaian kalimat BARU (shadowingLines / sampleAnswer) agar konsisten dibaca lantang atau ditirukan user."
      : "- promptQuestion: perbarui pertanyaan/prompt latihan agar selaras dengan sudut pandang atau skenario variasi baru ini.",
    "- Buat 1 sampleAnswer (2-4 kalimat berbahasa Inggris natural dan berbeda dari kalimat sebelumnya) beserta sampleTranslation dalam Bahasa Indonesia.",
    "- Sertakan 3-5 keyTargetWords (Bahasa Inggris) yang relevan dengan variasi baru ini serta 1 pronunciationTip baru dalam Bahasa Indonesia.",
  ]
    .filter(Boolean)
    .join("\n");

  const result = await callGeminiJson<ShadowingVariationResult>({
    prompt: aiPrompt,
    responseSchema: SHADOWING_VARIATION_SCHEMA,
    temperature: 0.8,
    timeoutMs: 12_000,
    parse: (rawText) =>
      parseGeminiShadowingVariationJson(rawText, input.excludeSentences),
  });

  return {
    variation: result.data,
    aiConfigured: result.aiConfigured,
    error: result.error,
  };
}
