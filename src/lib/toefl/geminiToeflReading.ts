import { callGeminiJson } from "@/lib/ai/geminiClient";
import { parseGeminiToeflReadingJson } from "@/lib/toefl/toeflReadingUtils";
import type { ToeflReadingPassage } from "@/types/toefl";

const TOEFL_READING_SCHEMA = {
  type: "OBJECT",
  properties: {
    title: { type: "STRING" },
    academicField: { type: "STRING" },
    level: { type: "STRING", enum: ["B2", "C1"] },
    recommendedMinutes: { type: "INTEGER" },
    paragraphs: {
      type: "ARRAY",
      items: { type: "STRING" },
    },
    questions: {
      type: "ARRAY",
      items: {
        type: "OBJECT",
        properties: {
          type: {
            type: "STRING",
            enum: [
              "main_idea",
              "detail",
              "vocab_in_context",
              "reference",
              "negative_factual",
              "inference",
            ],
          },
          paragraphRef: { type: "INTEGER" },
          prompt: { type: "STRING" },
          options: {
            type: "ARRAY",
            items: { type: "STRING" },
          },
          correctIndex: { type: "INTEGER" },
          explanation: { type: "STRING" },
        },
        required: [
          "type",
          "prompt",
          "options",
          "correctIndex",
          "explanation",
        ],
      },
    },
  },
  required: [
    "title",
    "academicField",
    "level",
    "recommendedMinutes",
    "paragraphs",
    "questions",
  ],
};

export interface GeminiToeflReadingResult {
  passage: ToeflReadingPassage | null;
  aiConfigured: boolean;
  error?: string;
}

export async function generateGeminiToeflReadingPassage(input: {
  level: "B2" | "C1";
  customTopic?: string;
  excludeTitles?: string[];
}): Promise<GeminiToeflReadingResult> {
  const customTopic = input.customTopic?.trim();
  const excluded = (input.excludeTitles ?? []).slice(0, 15);
  const recommendedMinutes = input.level === "C1" ? 10 : 8;

  const topicInstruction = customTopic
    ? `Buat 1 paket TOEFL Reading akademik tentang topik permintaan user: "${customTopic}".`
    : `Pilih 1 topik akademik berstandar TOEFL yang segar (misalnya ekologi, arsitektur kuno, neurosains, astronomi, ekonomi perilaku, sejarah sains, atau geologi) yang BERBEDA dari judul berikut: ${
        excluded.length > 0 ? excluded.join("; ") : "tidak ada"
      }.`;

  const prompt = [
    "Anda adalah penyusun soal TOEFL Reading profesional untuk pelajar Indonesia.",
    topicInstruction,
    `Target level CEFR: ${input.level} (gaya teks perkuliahan/jurnal pengantar akademik TOEFL).`,
    "Aturan wajib:",
    "1. title: judul bahasa Inggris yang akademis TANPA awalan nomor urut (mis. jangan pakai '1. ').",
    "2. academicField: bidang ilmu singkat dalam bahasa Inggris (mis. Environmental Science, Art History).",
    `3. recommendedMinutes: ${recommendedMinutes}.`,
    "4. paragraphs: tepat 4 paragraf akademik bahasa Inggris yang utuh dan padat (total sekitar 280-340 kata). Setiap paragraf memiliki argumen/fakta yang jelas.",
    "5. questions: tepat 6 soal pilihan ganda (4 opsi unik per soal, correctIndex 0-3) yang masing-masing mewakili 6 tipe ETS berbeda: main_idea, detail, vocab_in_context, reference, negative_factual, dan inference.",
    "6. Untuk vocab_in_context dan reference, pastikan kata/frasa yang dikutip benar-benar muncul persis di paragraf paragraphRef (1-4).",
    "7. explanation: tulis pembahasan dalam Bahasa Indonesia yang jelas, menjelaskan bukti di paragraf terkait serta alasan mengapa opsi lain merupakan jebakan.",
    "Kembalikan HANYA JSON sesuai schema.",
  ].join("\n");

  const uniqueId = `toefl-reading-ai-${Date.now().toString(36)}-${Math.random()
    .toString(36)
    .slice(2, 6)}`;

  const result = await callGeminiJson<ToeflReadingPassage>({
    prompt,
    responseSchema: TOEFL_READING_SCHEMA,
    temperature: 0.55,
    timeoutMs: 14_000,
    parse: (rawText) => parseGeminiToeflReadingJson(rawText, uniqueId),
  });

  if (!result.data) {
    return {
      passage: null,
      aiConfigured: result.aiConfigured,
      error: result.error ?? "Gagal menyusun paket TOEFL Reading dengan AI.",
    };
  }

  return {
    passage: result.data,
    aiConfigured: true,
  };
}
