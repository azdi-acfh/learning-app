import type { ListeningExercise, StarterLevel } from "@/types/learning";
import { callGeminiJson } from "@/lib/ai/geminiClient";
import { parseGeminiListeningExerciseJson } from "@/lib/listening/listeningUtils";

const LISTENING_EXERCISE_SCHEMA = {
  type: "OBJECT",
  properties: {
    title: { type: "STRING" },
    level: { type: "STRING" },
    estimatedMinutes: { type: "INTEGER" },
    objective: { type: "STRING" },
    listeningTip: { type: "STRING" },
    transcript: {
      type: "ARRAY",
      items: {
        type: "OBJECT",
        properties: {
          speaker: { type: "STRING" },
          english: { type: "STRING" },
          indonesian: { type: "STRING" },
        },
        required: ["speaker", "english", "indonesian"],
      },
    },
    questions: {
      type: "ARRAY",
      items: {
        type: "OBJECT",
        properties: {
          question: { type: "STRING" },
          options: {
            type: "ARRAY",
            items: { type: "STRING" },
          },
          correctIndex: { type: "INTEGER" },
          explanation: { type: "STRING" },
        },
        required: ["question", "options", "correctIndex", "explanation"],
      },
    },
    dictationBlanks: {
      type: "ARRAY",
      items: {
        type: "OBJECT",
        properties: {
          lineIndex: { type: "INTEGER" },
          sentenceWithBlank: { type: "STRING" },
          acceptedAnswers: {
            type: "ARRAY",
            items: { type: "STRING" },
          },
          hint: { type: "STRING" },
          explanation: { type: "STRING" },
        },
        required: [
          "lineIndex",
          "sentenceWithBlank",
          "acceptedAnswers",
          "hint",
          "explanation",
        ],
      },
    },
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
  },
  required: [
    "title",
    "level",
    "estimatedMinutes",
    "objective",
    "listeningTip",
    "transcript",
    "questions",
    "dictationBlanks",
    "keyVocabulary",
  ],
};

export interface GeminiListeningCallResult {
  exercise: ListeningExercise | null;
  aiConfigured: boolean;
  error?: string;
}

export async function generateGeminiListeningExercise(input: {
  level: StarterLevel;
  customTopic?: string;
  excludeTitles?: string[];
}): Promise<GeminiListeningCallResult> {
  const customTopic = input.customTopic?.trim();
  const excluded = (input.excludeTitles ?? []).slice(0, 15);

  const topicPrompt = customTopic
    ? `Buat 1 latihan audio listening lengkap untuk topik permintaan user: "${customTopic}".`
    : [
        `Buat 1 latihan audio listening baru yang realistis dan segar untuk level CEFR ${input.level}.`,
        excluded.length > 0
          ? `Hindari judul/topik yang mirip dengan: ${excluded.join(" | ")}.`
          : "",
      ]
        .filter(Boolean)
        .join(" ");

  const aiPrompt = [
    "Anda adalah Kurator Listening Lab Bahasa Inggris untuk pembelajar Indonesia.",
    `Level CEFR wajib: ${input.level}.`,
    topicPrompt,
    "",
    "Aturan penyusunan JSON:",
    `- level wajib tepat "${input.level}".`,
    "- Bahasa penjelas (title, objective, listeningTip, transcript[].indonesian, questions[].question/options/explanation, dictationBlanks[].hint/explanation, keyVocabulary[].meaning/exampleTranslation) menggunakan Bahasa Indonesia yang jelas.",
    `- transcript berisi 3-5 baris dialog atau monolog pendek berbahasa Inggris natural sesuai level ${input.level}, dengan panjang ideal 7-14 kata per baris agar nyaman untuk dikte kalimat utuh.`,
    "- questions berisi 3 soal pilihan ganda pemahaman isi audio, masing-masing tepat 3 opsi jawaban dengan correctIndex 0, 1, atau 2.",
    "- dictationBlanks berisi 2-3 soal dikte rumpang: lineIndex menunjuk ke indeks baris transcript (0..transcript.length-1), sentenceWithBlank menyalin kalimat transcript tersebut dengan tepat 1 kata kunci diganti '___', acceptedAnswers berisi kata yang hilang tersebut.",
    "- keyVocabulary berisi 2-3 kata/ekspresi penting yang muncul di transcript beserta arti Indonesia dan contoh kalimat.",
    "- estimatedMinutes angka bulat 6-12.",
  ].join("\n");

  const result = await callGeminiJson<ListeningExercise>({
    prompt: aiPrompt,
    responseSchema: LISTENING_EXERCISE_SCHEMA,
    temperature: 0.7,
    timeoutMs: 14_000,
    parse: (rawText) => parseGeminiListeningExerciseJson(rawText, input.level),
  });

  return {
    exercise: result.data,
    aiConfigured: result.aiConfigured,
    error: result.error,
  };
}
