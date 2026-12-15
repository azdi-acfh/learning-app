import { callGeminiJson } from "@/lib/ai/geminiClient";
import {
  parseGeminiToeflSpeakingEvalJson,
  parseGeminiToeflSpeakingPromptJson,
  parseGeminiToeflWritingEvalJson,
  parseGeminiToeflWritingPromptJson,
} from "@/lib/toefl/toeflIbtUtils";
import type {
  ToeflSpeakingEvaluation,
  ToeflSpeakingPrompt,
  ToeflWritingEvaluation,
  ToeflWritingPrompt,
} from "@/types/toefl";

const TOEFL_SPEAKING_EVAL_SCHEMA = {
  type: "OBJECT",
  properties: {
    bandScore: { type: "NUMBER" },
    rubric: {
      type: "OBJECT",
      properties: {
        delivery: { type: "INTEGER" },
        languageUse: { type: "INTEGER" },
        topicDevelopment: { type: "INTEGER" },
      },
      required: ["delivery", "languageUse", "topicDevelopment"],
    },
    coachSummary: { type: "STRING" },
    strengths: { type: "ARRAY", items: { type: "STRING" } },
    improvements: { type: "ARRAY", items: { type: "STRING" } },
    upgradedAnswer: { type: "STRING" },
  },
  required: [
    "bandScore",
    "rubric",
    "coachSummary",
    "strengths",
    "improvements",
  ],
};

const TOEFL_WRITING_EVAL_SCHEMA = {
  type: "OBJECT",
  properties: {
    bandScore: { type: "NUMBER" },
    rubric: {
      type: "OBJECT",
      properties: {
        relevanceAndContribution: { type: "INTEGER" },
        organizationAndElaboration: { type: "INTEGER" },
        languageAndVocabulary: { type: "INTEGER" },
      },
      required: [
        "relevanceAndContribution",
        "organizationAndElaboration",
        "languageAndVocabulary",
      ],
    },
    coachSummary: { type: "STRING" },
    strengths: { type: "ARRAY", items: { type: "STRING" } },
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
    "bandScore",
    "rubric",
    "coachSummary",
    "strengths",
    "corrections",
  ],
};

export async function evaluateToeflSpeakingWithGemini(input: {
  prompt: ToeflSpeakingPrompt;
  transcript: string;
  wordCount: number;
}): Promise<{ evaluation: ToeflSpeakingEvaluation | null; aiConfigured: boolean }> {
  const aiPrompt = [
    "Anda adalah penilai TOEFL iBT Speaking Task 1 (Independent) berbahasa Indonesia.",
    `Pertanyaan soal (${input.prompt.level}): ${input.prompt.promptQuestion}`,
    `Transkrip lisan pembelajar (${input.wordCount} kata): "${input.transcript}"`,
    "Nilai berdasarkan rubrik TOEFL iBT Speaking skala 0.0–4.0 (kelipatan 0.5) dan skor komponen 20–100 untuk delivery (kelancaran transkrip & panjang respons), languageUse (tata bahasa & kosakata), dan topicDevelopment (kejelasan opini, alasan, dan contoh).",
    "PENTING: Jujur bahwa Anda menilai dari transkrip teks (bukan fonem akustik langsung).",
    "Berikan coachSummary, strengths, improvements dalam Bahasa Indonesia yang membangun, serta upgradedAnswer bahasa Inggris natural berdurasi ~45 detik.",
    "Kembalikan HANYA JSON sesuai schema.",
  ].join("\n");

  const result = await callGeminiJson<ToeflSpeakingEvaluation>({
    prompt: aiPrompt,
    responseSchema: TOEFL_SPEAKING_EVAL_SCHEMA,
    temperature: 0.35,
    timeoutMs: 12_000,
    parse: (rawText) =>
      parseGeminiToeflSpeakingEvalJson(rawText, input.wordCount),
  });

  return {
    evaluation: result.data,
    aiConfigured: result.aiConfigured,
  };
}

export async function evaluateToeflWritingWithGemini(input: {
  prompt: ToeflWritingPrompt;
  essay: string;
  wordCount: number;
}): Promise<{ evaluation: ToeflWritingEvaluation | null; aiConfigured: boolean }> {
  const aiPrompt = [
    "Anda adalah penilai TOEFL iBT Writing Task 2 (Academic Discussion) berbahasa Indonesia.",
    `Pertanyaan Profesor (${input.prompt.level}): ${input.prompt.professorQuestion}`,
    `Post Mahasiswa 1 (${input.prompt.studentPosts[0].studentName}): ${input.prompt.studentPosts[0].message}`,
    `Post Mahasiswa 2 (${input.prompt.studentPosts[1].studentName}): ${input.prompt.studentPosts[1].message}`,
    `Jawaban esai pembelajar (${input.wordCount} kata, target minimal ${input.prompt.minWords} kata): "${input.essay}"`,
    "Nilai berdasarkan rubrik TOEFL iBT Writing skala 0.0–5.0 (kelipatan 0.5) dan komponen 20–100: relevanceAndContribution, organizationAndElaboration, languageAndVocabulary.",
    "Berikan coachSummary, strengths, dan corrections (maksimal 4 koreksi kalimat/grammar spesifik dengan reason Bahasa Indonesia), serta polishedVersion bahasa Inggris band 5.",
    "Kembalikan HANYA JSON sesuai schema.",
  ].join("\n");

  const result = await callGeminiJson<ToeflWritingEvaluation>({
    prompt: aiPrompt,
    responseSchema: TOEFL_WRITING_EVAL_SCHEMA,
    temperature: 0.35,
    timeoutMs: 14_000,
    parse: (rawText) =>
      parseGeminiToeflWritingEvalJson(rawText, input.wordCount),
  });

  return {
    evaluation: result.data,
    aiConfigured: result.aiConfigured,
  };
}

const TOEFL_SPEAKING_PROMPT_SCHEMA = {
  type: "OBJECT",
  properties: {
    title: { type: "STRING" },
    category: { type: "STRING" },
    level: { type: "STRING", enum: ["B2", "C1"] },
    promptQuestion: { type: "STRING" },
    keyIdeasHint: { type: "ARRAY", items: { type: "STRING" } },
    modelResponse: { type: "STRING" },
    modelTranslation: { type: "STRING" },
  },
  required: [
    "title",
    "category",
    "level",
    "promptQuestion",
    "keyIdeasHint",
    "modelResponse",
    "modelTranslation",
  ],
};

const TOEFL_WRITING_PROMPT_SCHEMA = {
  type: "OBJECT",
  properties: {
    title: { type: "STRING" },
    courseName: { type: "STRING" },
    level: { type: "STRING", enum: ["B2", "C1"] },
    professorQuestion: { type: "STRING" },
    studentPosts: {
      type: "ARRAY",
      items: {
        type: "OBJECT",
        properties: {
          studentName: { type: "STRING" },
          stanceLabel: { type: "STRING" },
          message: { type: "STRING" },
        },
        required: ["studentName", "stanceLabel", "message"],
      },
    },
    modelResponse: { type: "STRING" },
    modelTranslation: { type: "STRING" },
  },
  required: [
    "title",
    "courseName",
    "level",
    "professorQuestion",
    "studentPosts",
    "modelResponse",
    "modelTranslation",
  ],
};

export async function generateGeminiToeflSpeakingPrompt(input: {
  level: "B2" | "C1";
  customTopic?: string;
  excludeTitles?: string[];
}): Promise<{
  prompt: ToeflSpeakingPrompt | null;
  aiConfigured: boolean;
  error?: string;
}> {
  const customTopic = input.customTopic?.trim();
  const excluded = (input.excludeTitles ?? []).slice(0, 15);
  const topicRule = customTopic
    ? `Buat 1 soal TOEFL iBT Speaking Task 1 (Independent) tentang topik permintaan user: "${customTopic}".`
    : `Pilih 1 topik debat kampus/masyarakat bergaya TOEFL iBT Task 1 yang segar dan BERBEDA dari judul berikut: ${
        excluded.length > 0 ? excluded.join("; ") : "tidak ada"
      }.`;

  const prompt = [
    "Anda adalah penyusun soal TOEFL iBT Speaking Task 1 profesional.",
    topicRule,
    `Target level CEFR: ${input.level}.`,
    "Aturan wajib:",
    "1. title: judul singkat bahasa Inggris TANPA awalan nomor urut.",
    "2. category: kategori topik singkat bahasa Inggris (mis. Campus Life & Policy).",
    "3. promptQuestion: 2-3 kalimat pertanyaan opini/pilihan berbahasa Inggris bergaya ETS resmi.",
    "4. keyIdeasHint: 3 poin strategi singkat Bahasa Indonesia.",
    "5. modelResponse: jawaban contoh bahasa Inggris Band 4 (~95-115 kata, cocok untuk 45 detik).",
    "6. modelTranslation: terjemahan Bahasa Indonesia yang akurat.",
    "Kembalikan HANYA JSON sesuai schema.",
  ].join("\n");

  const uniqueId = `toefl-speaking-ai-${Date.now().toString(36)}-${Math.random()
    .toString(36)
    .slice(2, 6)}`;

  const result = await callGeminiJson<ToeflSpeakingPrompt>({
    prompt,
    responseSchema: TOEFL_SPEAKING_PROMPT_SCHEMA,
    temperature: 0.6,
    timeoutMs: 12_000,
    parse: (rawText) => parseGeminiToeflSpeakingPromptJson(rawText, uniqueId),
  });

  return {
    prompt: result.data,
    aiConfigured: result.aiConfigured,
    error: result.error,
  };
}

export async function generateGeminiToeflWritingPrompt(input: {
  level: "B2" | "C1";
  customTopic?: string;
  excludeTitles?: string[];
}): Promise<{
  prompt: ToeflWritingPrompt | null;
  aiConfigured: boolean;
  error?: string;
}> {
  const customTopic = input.customTopic?.trim();
  const excluded = (input.excludeTitles ?? []).slice(0, 15);
  const topicRule = customTopic
    ? `Buat 1 soal TOEFL iBT Writing Task 2 (Academic Discussion) tentang topik permintaan user: "${customTopic}".`
    : `Pilih 1 isu seminar akademik yang segar bergaya ETS Academic Discussion, BERBEDA dari judul berikut: ${
        excluded.length > 0 ? excluded.join("; ") : "tidak ada"
      }.`;

  const prompt = [
    "Anda adalah penyusun soal TOEFL iBT Writing Task 2 (Academic Discussion) profesional.",
    topicRule,
    `Target level CEFR: ${input.level}.`,
    "Aturan wajib:",
    "1. title: judul singkat bahasa Inggris TANPA awalan nomor urut.",
    "2. courseName: nama mata kuliah + '· Academic Discussion' (mis. Sociology · Academic Discussion).",
    "3. professorQuestion: pertanyaan seminar dosen bahasa Inggris (40-75 kata).",
    "4. studentPosts: tepat 2 posting mahasiswa (studentName unik, stanceLabel ringkas Bahasa Indonesia, message argumen bahasa Inggris 35-55 kata yang saling kontras).",
    "5. modelResponse: contoh esai Band 5 (~120-145 kata) yang merujuk argumen mahasiswa.",
    "6. modelTranslation: terjemahan Bahasa Indonesia akurat.",
    "Kembalikan HANYA JSON sesuai schema.",
  ].join("\n");

  const uniqueId = `toefl-writing-ai-${Date.now().toString(36)}-${Math.random()
    .toString(36)
    .slice(2, 6)}`;

  const result = await callGeminiJson<ToeflWritingPrompt>({
    prompt,
    responseSchema: TOEFL_WRITING_PROMPT_SCHEMA,
    temperature: 0.6,
    timeoutMs: 14_000,
    parse: (rawText) => parseGeminiToeflWritingPromptJson(rawText, uniqueId),
  });

  return {
    prompt: result.data,
    aiConfigured: result.aiConfigured,
    error: result.error,
  };
}
