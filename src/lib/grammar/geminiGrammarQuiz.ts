import type { CefrLevel, GrammarExercise, GrammarTopic } from "../../types/learning";
import { callGeminiJson } from "../ai/geminiClient.ts";
import { parseGeminiToeflQuestionsJson } from "./grammarQuizUtils.ts";

const QUIZ_RESPONSE_SCHEMA = {
  type: "OBJECT",
  properties: {
    questions: {
      type: "ARRAY",
      items: {
        type: "OBJECT",
        properties: {
          type: { type: "STRING" },
          prompt: { type: "STRING" },
          options: {
            type: "ARRAY",
            items: { type: "STRING" },
          },
          correctAnswer: { type: "STRING" },
          correction: { type: "STRING" },
          explanation: { type: "STRING" },
        },
        required: ["type", "prompt", "options", "correctAnswer", "explanation"],
      },
    },
  },
  required: ["questions"],
};

export async function generateGeminiToeflQuestions(params: {
  mode: "topic" | "toefl_simulation";
  count: 5 | 10;
  topic?: GrammarTopic;
  excludePrompts?: string[];
}): Promise<{
  questions: GrammarExercise[];
  aiConfigured: boolean;
  error?: string;
}> {
  const topicId = params.topic?.id ?? "toefl-sim";
  const topicTitle =
    params.mode === "topic" ? params.topic?.title : "Simulasi TOEFL ITP";
  const topicLevel: CefrLevel | undefined =
    params.mode === "topic" ? params.topic?.level : undefined;

  const result = await callGeminiJson<GrammarExercise[]>({
    prompt: buildToeflQuizPrompt(params),
    responseSchema: QUIZ_RESPONSE_SCHEMA,
    temperature: 0.7,
    timeoutMs: 14000,
    parse: (text) => {
      const parsed = parseGeminiToeflQuestionsJson(
        text,
        topicId,
        topicTitle,
        topicLevel
      );
      return parsed.length >= Math.min(3, params.count)
        ? parsed.slice(0, params.count)
        : null;
    },
  });

  if (!result.aiConfigured) {
    return {
      questions: [],
      aiConfigured: false,
      error: result.error ?? "GEMINI_API_KEY belum dikonfigurasi di .env.local.",
    };
  }

  if (!result.data) {
    return {
      questions: [],
      aiConfigured: true,
      error:
        result.error ??
        "Server AI sedang sibuk sementara. Menggunakan bank soal TOEFL lokal sebagai cadangan.",
    };
  }

  return {
    questions: result.data,
    aiConfigured: true,
  };
}

function buildToeflQuizPrompt(params: {
  mode: "topic" | "toefl_simulation";
  count: 5 | 10;
  topic?: GrammarTopic;
  excludePrompts?: string[];
}): string {
  const errorCount = params.count === 10 ? 4 : 2;
  const structureCount = params.count - errorCount;

  const avoidBlock =
    params.excludePrompts && params.excludePrompts.length > 0
      ? `DO NOT reuse or paraphrase these existing sentences:\n${params.excludePrompts
          .slice(0, 12)
          .map((p) => `- ${p}`)
          .join("\n")}`
      : "";

  const scopeInstruction =
    params.mode === "topic" && params.topic
      ? [
          `TARGET TOPIC: "${params.topic.title}" (CEFR Level: ${params.topic.level}).`,
          `FORMULA / RULE: ${params.topic.formula ?? params.topic.summary}`,
          params.topic.level === "Pre-A1" || params.topic.level === "A1"
            ? "Keep vocabulary accessible for beginners while strictly using authentic TOEFL-style 4-option structure and error identification formats."
            : "Use realistic academic/professional TOEFL ITP-style sentences with clever grammar distractors matching this topic and CEFR level.",
        ].join("\n")
      : [
          "MODE: Mixed TOEFL ITP Section 2 (Structure & Written Expression) Mini Simulation.",
          "Cover diverse classic TOEFL grammar traps across B1–C2: subject-verb agreement with prepositional phrases, verb tenses, passive voice, conditionals, relative clauses, parallel structure, comparisons, reduced participle clauses, negative inversion, word forms, and subjunctive.",
          "Use natural academic/formal English sentences like real TOEFL ITP exams.",
        ].join("\n");

  return [
    "You are an expert TOEFL ITP Structure & Written Expression test writer for Indonesian learners.",
    scopeInstruction,
    `Generate EXACTLY ${params.count} brand-new, unambiguous questions:`,
    `- First ${structureCount} questions MUST have type: "multiple_choice" (TOEFL Part A: Structure — sentence with a single blank "_______" and 4 distinct options).`,
    `- Last ${errorCount} questions MUST have type: "error_identification" (TOEFL Part B: Written Expression — ONE complete English sentence with EXACTLY four underlined segments marked inline using double-bracket syntax: [[A:phrase1]], [[B:phrase2]], [[C:phrase3]], [[D:phrase4]]).`,
    "CRITICAL FORMAT RULES:",
    "1. Every question MUST have EXACTLY 4 distinct strings in 'options'.",
    "2. For 'error_identification':",
    "   - Exactly ONE of the four marked segments contains a clear grammatical error; the other three MUST be 100% grammatically correct.",
    "   - 'options' MUST list the exact 4 marked texts in exact order [phrase1, phrase2, phrase3, phrase4] (WITHOUT the [[A:...]] brackets).",
    "   - 'correctAnswer' MUST equal the exact erroneous phrase string from 'options'.",
    "   - 'correction' MUST provide the concise corrected English phrasing.",
    "3. For 'multiple_choice':",
    "   - 'correctAnswer' MUST match one of the 4 strings in 'options' character-for-character.",
    "   - Only ONE option can make the sentence grammatically correct.",
    "4. 'explanation' MUST be written clearly and concisely in Bahasa Indonesia, explaining WHY the answer is right (and why the error is wrong for Part B).",
    avoidBlock,
    "Return valid JSON only matching the requested schema.",
  ]
    .filter(Boolean)
    .join("\n");
}
