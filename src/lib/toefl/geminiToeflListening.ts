import { callGeminiJson } from "@/lib/ai/geminiClient";
import { parseGeminiToeflListeningJson } from "@/lib/toefl/toeflListeningUtils";
import type { ToeflListeningFormat, ToeflListeningSet } from "@/types/toefl";

const TOEFL_LISTENING_SCHEMA = {
  type: "OBJECT",
  properties: {
    title: { type: "STRING" },
    format: {
      type: "STRING",
      enum: ["short_dialogue", "campus_conversation", "academic_lecture"],
    },
    contextLabel: { type: "STRING" },
    level: { type: "STRING", enum: ["B2", "C1"] },
    answerTimeSeconds: { type: "INTEGER" },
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
          type: {
            type: "STRING",
            enum: [
              "gist_purpose",
              "detail",
              "inference",
              "speaker_attitude",
              "function",
            ],
          },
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
    "format",
    "contextLabel",
    "level",
    "answerTimeSeconds",
    "transcript",
    "questions",
  ],
};

export interface GeminiToeflListeningResult {
  exerciseSet: ToeflListeningSet | null;
  aiConfigured: boolean;
  error?: string;
}

const FORMAT_GUIDANCE: Record<ToeflListeningFormat, string> = {
  short_dialogue:
    "short_dialogue (4 pertukaran singkat bergaya TOEFL ITP Part A = 8 baris transcript antara Woman (Exchange 1..4) dan Man (Exchange 1..4), mengandung idiom atau maksud tersirat alami, dan 4 soal).",
  campus_conversation:
    "campus_conversation (percakapan 6–8 giliran antara Student dengan Advisor/Librarian/Administrator tentang layanan kampus atau tugas riset, disertai 5 soal ETS).",
  academic_lecture:
    "academic_lecture (kuliah akademik 7–8 segmen oleh Professor plus 1 pertanyaan klarifikasi Student, disertai 5 soal ETS).",
};

export async function generateGeminiToeflListeningSet(input: {
  format: ToeflListeningFormat;
  level: "B2" | "C1";
  customTopic?: string;
  excludeTitles?: string[];
}): Promise<GeminiToeflListeningResult> {
  const customTopic = input.customTopic?.trim();
  const excluded = (input.excludeTitles ?? []).slice(0, 15);
  const answerTimeSeconds =
    input.format === "academic_lecture"
      ? 240
      : input.format === "short_dialogue"
      ? 180
      : 210;

  const topicInstruction = customTopic
    ? `Buat 1 paket TOEFL Listening tentang topik permintaan user: "${customTopic}".`
    : `Pilih 1 skenario TOEFL Listening yang segar dan realistis, BERBEDA dari judul berikut: ${
        excluded.length > 0 ? excluded.join("; ") : "tidak ada"
      }.`;

  const prompt = [
    "Anda adalah penyusun soal TOEFL Listening resmi untuk pembelajar Indonesia.",
    topicInstruction,
    `Format wajib: ${FORMAT_GUIDANCE[input.format]}`,
    `Level CEFR: ${input.level}.`,
    "Aturan wajib:",
    "1. title: judul bahasa Inggris TANPA awalan nomor urut (jangan pakai '1. ').",
    `2. format: "${input.format}", answerTimeSeconds: ${answerTimeSeconds}.`,
    "3. transcript: setiap objek memiliki speaker, english (natural untuk diucapkan TTS), dan indonesian (terjemahan akurat).",
    "4. questions: 4 atau 5 soal pilihan ganda (4 opsi unik bahasa Inggris, correctIndex 0-3) mencakup variasi tipe gist_purpose, detail, function, speaker_attitude, dan inference.",
    "5. explanation: tulis pembahasan dalam Bahasa Indonesia yang merujuk langsung ke ucapan pembicara dalam transkrip.",
    "Kembalikan HANYA JSON sesuai schema.",
  ].join("\n");

  const uniqueId = `toefl-listening-ai-${Date.now().toString(36)}-${Math.random()
    .toString(36)
    .slice(2, 6)}`;

  const result = await callGeminiJson<ToeflListeningSet>({
    prompt,
    responseSchema: TOEFL_LISTENING_SCHEMA,
    temperature: 0.6,
    timeoutMs: 14_000,
    parse: (rawText) => parseGeminiToeflListeningJson(rawText, uniqueId),
  });

  if (!result.data) {
    return {
      exerciseSet: null,
      aiConfigured: result.aiConfigured,
      error: result.error ?? "Gagal menyusun paket TOEFL Listening dengan AI.",
    };
  }

  return {
    exerciseSet: result.data,
    aiConfigured: true,
  };
}
