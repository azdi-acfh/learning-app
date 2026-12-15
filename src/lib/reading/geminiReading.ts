import type { ReadingPassage, StarterLevel } from "@/types/learning";
import { callGeminiJson } from "@/lib/ai/geminiClient";
import { parseGeminiReadingPassageJson } from "@/lib/reading/readingUtils";

const READING_PASSAGE_SCHEMA = {
  type: "OBJECT",
  properties: {
    title: { type: "STRING" },
    category: { type: "STRING" },
    level: { type: "STRING" },
    estimatedMinutes: { type: "INTEGER" },
    readingGoal: { type: "STRING" },
    readingTip: { type: "STRING" },
    textParagraphs: {
      type: "ARRAY",
      items: { type: "STRING" },
    },
    indonesianSummary: { type: "STRING" },
    keyVocabulary: {
      type: "ARRAY",
      items: {
        type: "OBJECT",
        properties: {
          word: { type: "STRING" },
          meaning: { type: "STRING" },
          partOfSpeech: {
            type: "STRING",
            enum: [
              "noun",
              "verb",
              "adjective",
              "adverb",
              "pronoun",
              "expression",
              "number",
              "idiom",
              "phrasal verb",
            ],
          },
          example: { type: "STRING" },
          exampleTranslation: { type: "STRING" },
        },
        required: [
          "word",
          "meaning",
          "partOfSpeech",
          "example",
          "exampleTranslation",
        ],
      },
    },
    questions: {
      type: "ARRAY",
      items: {
        type: "OBJECT",
        properties: {
          skillTag: {
            type: "STRING",
            enum: ["Detail", "Ide Utama", "Kosakata Konteks", "Inferensi"],
          },
          question: { type: "STRING" },
          options: {
            type: "ARRAY",
            items: { type: "STRING" },
          },
          correctIndex: { type: "INTEGER" },
          explanation: { type: "STRING" },
        },
        required: [
          "skillTag",
          "question",
          "options",
          "correctIndex",
          "explanation",
        ],
      },
    },
  },
  required: [
    "title",
    "category",
    "level",
    "estimatedMinutes",
    "readingGoal",
    "readingTip",
    "textParagraphs",
    "indonesianSummary",
    "keyVocabulary",
    "questions",
  ],
};

export interface GeminiReadingCallResult {
  passage: ReadingPassage | null;
  aiConfigured: boolean;
  error?: string;
}

const LEVEL_LENGTH_GUIDANCE: Record<StarterLevel, string> = {
  "Pre-A1":
    "2-3 paragraf sangat pendek (total 50-75 kata bahasa Inggris), kalimat sederhana, serta 3 soal pemahaman.",
  A1: "3 paragraf pendek (total 90-120 kata bahasa Inggris), kosakata sehari-hari, serta 3 soal pemahaman.",
  A2: "3 paragraf utuh (total 140-170 kata bahasa Inggris), alur kronologis jelas, serta 3 soal pemahaman.",
  B1: "3-4 paragraf utuh (total 180-220 kata bahasa Inggris), ide & argumen terhubung jelas, serta 4 soal pemahaman.",
  B2: "4 paragraf penuh (total 220-265 kata bahasa Inggris), mengandung transisi kontras/sebab-akibat & idiom alami, serta 4 soal pemahaman.",
  C1: "4 paragraf analitis penuh (total 250-290 kata bahasa Inggris), diksi akademik presisi, serta 4 soal pemahaman.",
  C2: "4 paragraf mendalam & bernuansa (total 265-315 kata bahasa Inggris), retorika halus dan diksi C2 tepat konteks, serta 4 soal pemahaman.",
};

export async function generateGeminiReadingPassage(input: {
  level: StarterLevel;
  customTopic?: string;
  excludeTitles?: string[];
}): Promise<GeminiReadingCallResult> {
  const customTopic = input.customTopic?.trim();
  const excluded = (input.excludeTitles ?? []).slice(0, 15);
  const lengthRule = LEVEL_LENGTH_GUIDANCE[input.level];

  const topicPrompt = customTopic
    ? `Buat 1 bacaan bahasa Inggris lengkap beserta kuis untuk topik permintaan user: "${customTopic}".`
    : [
        `Buat 1 artikel bacaan bahasa Inggris bebas yang segar, menarik, dan informatif (bisa bertema sains populer, budaya, teknologi, sejarah, gaya hidup, atau dunia kerja) untuk level CEFR ${input.level}.`,
        excluded.length > 0
          ? `Hindari judul/topik yang mirip dengan: ${excluded.join(" | ")}.`
          : "",
      ]
        .filter(Boolean)
        .join(" ");

  const aiPrompt = [
    "Anda adalah Kurator Reading Corner Bahasa Inggris untuk pembelajar Indonesia.",
    `Level CEFR wajib: ${input.level}.`,
    topicPrompt,
    "",
    "Aturan penyusunan JSON:",
    `- level wajib tepat "${input.level}".`,
    "- Bahasa penjelas (category, readingGoal, readingTip, indonesianSummary, keyVocabulary[].meaning/exampleTranslation, questions[].question/options/explanation) menggunakan Bahasa Indonesia yang jelas dan alami.",
    `- Target panjang & jumlah soal wajib mengikuti standar level ${input.level}: ${lengthRule}`,
    "- title berbahasa Inggris singkat dan menarik sesuai bacaan.",
    "- keyVocabulary berisi 3-5 kata/frasa kunci yang benar-benar muncul dalam textParagraphs.",
    "- questions memiliki skillTag bervariasi antara 'Detail', 'Ide Utama', 'Kosakata Konteks', dan 'Inferensi', masing-masing tepat 3 opsi jawaban dengan correctIndex 0, 1, atau 2.",
    "- estimatedMinutes angka bulat 6-18.",
  ].join("\n");

  const result = await callGeminiJson<ReadingPassage>({
    prompt: aiPrompt,
    responseSchema: READING_PASSAGE_SCHEMA,
    temperature: 0.75,
    timeoutMs: 18_000,
    parse: (rawText) => parseGeminiReadingPassageJson(rawText, input.level),
  });

  return {
    passage: result.data,
    aiConfigured: result.aiConfigured,
    error: result.error,
  };
}
