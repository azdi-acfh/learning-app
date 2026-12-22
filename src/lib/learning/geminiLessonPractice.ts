import type { LessonItem, LessonQuickCheck } from "../../types/learning";
import { callGeminiJson } from "../ai/geminiClient.ts";
import { parseGeminiLessonPracticeJson } from "./lessonPracticeUtils.ts";

const LESSON_PRACTICE_RESPONSE_SCHEMA = {
  type: "OBJECT",
  properties: {
    questions: {
      type: "ARRAY",
      items: {
        type: "OBJECT",
        properties: {
          type: { type: "STRING" },
          stage: { type: "STRING" },
          question: { type: "STRING" },
          options: {
            type: "ARRAY",
            items: { type: "STRING" },
          },
          correctAnswer: { type: "STRING" },
          acceptedAnswers: {
            type: "ARRAY",
            items: { type: "STRING" },
          },
          hint: { type: "STRING" },
          explanation: { type: "STRING" },
        },
        required: ["type", "stage", "question", "explanation"],
      },
    },
  },
  required: ["questions"],
};

export interface GeminiLessonPracticeResult {
  questions: LessonQuickCheck[];
  aiCount: number;
  patchedCount: number;
  aiConfigured: boolean;
  error?: string;
}

export async function generateGeminiLessonPractice(params: {
  lesson: LessonItem;
  excludeQuestions?: string[];
}): Promise<GeminiLessonPracticeResult> {
  const result = await callGeminiJson<{
    questions: LessonQuickCheck[];
    aiCount: number;
    patchedCount: number;
  }>({
    prompt: buildLessonPracticePrompt(params.lesson, params.excludeQuestions),
    responseSchema: LESSON_PRACTICE_RESPONSE_SCHEMA,
    temperature: 0.85,
    timeoutMs: 14_000,
    maxTotalMs: 20_000,
    parse: (rawText) =>
      parseGeminiLessonPracticeJson(rawText, {
        lessonId: params.lesson.id,
        fallbackItems: params.lesson.quickChecks,
      }),
  });

  if (!result.aiConfigured) {
    return {
      questions: [],
      aiCount: 0,
      patchedCount: 0,
      aiConfigured: false,
      error: result.error ?? "Layanan AI belum dikonfigurasi pada server.",
    };
  }

  if (!result.data) {
    return {
      questions: [],
      aiCount: 0,
      patchedCount: 0,
      aiConfigured: true,
      error:
        result.error ??
        "Server AI sedang sibuk sementara. Menggunakan soal kurasi dengan urutan & opsi yang diacak.",
    };
  }

  return {
    questions: result.data.questions,
    aiCount: result.data.aiCount,
    patchedCount: result.data.patchedCount,
    aiConfigured: true,
  };
}

function summarizeLessonSections(lesson: LessonItem): string {
  return lesson.sections
    .slice(0, 4)
    .map((sec, idx) => {
      const parts = [`Section ${idx + 1}: ${sec.title}`];
      if (sec.formula) parts.push(`Pattern: ${sec.formula}`);
      if (sec.formulaTable) {
        parts.push(
          `(+) ${sec.formulaTable.positive} | (-) ${sec.formulaTable.negative} | (?) ${sec.formulaTable.interrogative}`
        );
      }
      if (sec.commonMistake) {
        parts.push(
          `Common mistake to test: WRONG "${sec.commonMistake.wrong}" -> RIGHT "${sec.commonMistake.correct}"`
        );
      }
      return parts.join(" — ");
    })
    .join("\n");
}

function buildLessonPracticePrompt(
  lesson: LessonItem,
  excludeQuestions?: string[]
): string {
  const avoidBlock =
    excludeQuestions && excludeQuestions.length > 0
      ? `\nDO NOT repeat or closely paraphrase any of these previous questions:\n${excludeQuestions
          .slice(0, 16)
          .map((q) => `- ${q}`)
          .join("\n")}`
      : "";

  return [
    "You are a senior English curriculum designer creating fresh tiered practice drills for Indonesian learners (LingoPath Learning Path).",
    `Lesson Unit: ${lesson.order}. ${lesson.title} (CEFR Level: ${lesson.level})`,
    `Learning Objective: ${lesson.learningObjective}`,
    "Lesson Material Summary:",
    summarizeLessonSections(lesson),
    "",
    "Generate EXACTLY 8 fresh, unambiguous questions in this exact stage order:",
    "1. EXACTLY 3 items with stage='concept' and type='multiple_choice':",
    "   - Test core concept comprehension directly from the lesson.",
    "   - Provide 3 or 4 distinct `options` and `correctAnswer` matching the exact text of the single correct option.",
    "2. EXACTLY 3 items with stage='production' and type='fill_blank':",
    "   - Short sentence with ONE clear blank '___' expecting 1-2 words (clearly tell the learner word count if helpful).",
    "   - Provide `acceptedAnswers` array (1-3 valid variations, lowercase or natural casing) and a short Bahasa Indonesia `hint`.",
    "3. EXACTLY 2 items with stage='error_spotting' and type='error_correction':",
    "   - Present a typical Indonesian learner mistake and ask the learner to choose the grammatically correct sentence.",
    "   - Provide 3 or 4 distinct `options` and `correctAnswer` matching the exact text of the single correct option.",
    "",
    "QUALITY & LANGUAGE RULES:",
    "- Write question instructions, `hint`, and `explanation` in clear, beginner-friendly Bahasa Indonesia (keep English target sentences/answers natural and accurate for level " +
      lesson.level +
      ").",
    "- Each `explanation` must clearly explain WHY the answer is correct (at least 1-2 clear sentences).",
    "- Every item must be unambiguous with only one valid solution (except natural equivalent contractions listed in `acceptedAnswers`).",
    avoidBlock,
  ]
    .filter(Boolean)
    .join("\n");
}
