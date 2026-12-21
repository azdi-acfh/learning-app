import type { PlacementQuestion } from "../../types/learning";
import { callGeminiJson } from "../ai/geminiClient.ts";
import {
  PLACEMENT_CEFR_ORDER,
  parseGeminiPlacementQuestionsJson,
} from "./placementTestUtils.ts";

const PLACEMENT_RESPONSE_SCHEMA = {
  type: "OBJECT",
  properties: {
    questions: {
      type: "ARRAY",
      items: {
        type: "OBJECT",
        properties: {
          level: { type: "STRING" },
          skillFocus: { type: "STRING" },
          prompt: { type: "STRING" },
          options: {
            type: "ARRAY",
            items: { type: "STRING" },
          },
          correctAnswer: { type: "STRING" },
          explanation: { type: "STRING" },
          keyRule: { type: "STRING" },
          distractorNote: { type: "STRING" },
          translation: { type: "STRING" },
        },
        required: [
          "level",
          "skillFocus",
          "prompt",
          "options",
          "correctAnswer",
          "explanation",
          "keyRule",
          "distractorNote",
          "translation",
        ],
      },
    },
  },
  required: ["questions"],
};

export interface GeminiPlacementResult {
  questions: PlacementQuestion[];
  aiCount: number;
  patchedCount: number;
  aiConfigured: boolean;
  error?: string;
}

export async function generateGeminiPlacementSession(params: {
  excludePrompts?: string[];
  seenQuestionIds?: string[];
}): Promise<GeminiPlacementResult> {
  const result = await callGeminiJson<{
    questions: PlacementQuestion[];
    aiCount: number;
    patchedCount: number;
  }>({
    prompt: buildPlacementPrompt(params.excludePrompts),
    responseSchema: PLACEMENT_RESPONSE_SCHEMA,
    temperature: 0.85,
    timeoutMs: 14_000,
    maxTotalMs: 20_000,
    parse: (rawText) =>
      parseGeminiPlacementQuestionsJson(rawText, {
        seenQuestionIds: params.seenQuestionIds,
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
        "Server AI sedang sibuk sementara. Menggunakan paket soal acak dari bank kurasi 140 soal.",
    };
  }

  return {
    questions: result.data.questions,
    aiCount: result.data.aiCount,
    patchedCount: result.data.patchedCount,
    aiConfigured: true,
  };
}

function buildPlacementPrompt(excludePrompts?: string[]): string {
  const avoidBlock =
    excludePrompts && excludePrompts.length > 0
      ? `\nDO NOT reuse or paraphrase any of these recent prompts:\n${excludePrompts
          .slice(0, 14)
          .map((p) => `- ${p}`)
          .join("\n")}`
      : "";

  return [
    "You are a senior English assessment designer for Indonesian learners (LingoPath CEFR Placement Diagnostic).",
    `Generate EXACTLY 14 fresh, unambiguous multiple-choice English placement questions: EXACTLY 2 questions for each of the 7 CEFR levels in order: ${PLACEMENT_CEFR_ORDER.join(", ")}.`,
    "CALIBRATION RULES PER LEVEL:",
    "- Pre-A1 (2 questions): basic 'to be', pronouns, singular/plural, simple articles a/an, basic daily adjectives/verbs.",
    "- A1 (2 questions): simple present vs continuous, simple past negative/irregular, basic prepositions, countable/uncountable.",
    "- A2 (2 questions): comparatives/superlatives, past continuous + simple past, present perfect ever/yet, first conditional, gerund/infinitive.",
    "- B1 (2 questions): present perfect since/for, second conditional, passive voice, reported speech, relative clauses, common collocations.",
    "- B2 (2 questions): continuous passive, modals of past deduction/regret, third conditional, despite vs although, formal connectors.",
    "- C1 (2 questions): negative inversion (Not only/Seldom/Little), mixed conditionals, participle clauses, academic hedging, cleft sentences.",
    "- C2 (2 questions): mandative subjunctive, nuanced formal inversion (No sooner/Had it not been), subtle academic lexical precision & idioms.",
    "STRICT OUTPUT REQUIREMENTS:",
    "- Prefer EXACTLY 1 clear blank '___' (or single sentence completion) per question and EXACTLY 4 distinct answer options.",
    "- If a question ever uses 2 blanks ('___ ... ___') with options formatted 'part1 / part2', `explanation` MUST explicitly explain BOTH 'Rumpang 1' and 'Rumpang 2' separately.",
    "- Only ONE option can be grammatically and contextually correct.",
    "- `correctAnswer` MUST match the exact text of the single correct option in `options`.",
    "- `skillFocus` should be a short English topic tag (2-4 words, e.g., 'Negative Inversion').",
    "- `explanation` MUST be written in clear, comprehensive Bahasa Indonesia (at least 2 sentences) explaining WHY the correct answer fits in grammar and context.",
    "- `keyRule` MUST be a concise formula or core rule in Bahasa Indonesia/English (e.g., 'Not only + auxiliary + S + V').",
    "- `distractorNote` MUST briefly explain in Bahasa Indonesia why the other tempting options are wrong.",
    "- `translation` MUST be the natural Bahasa Indonesia translation of the completed correct sentence.",
    avoidBlock,
  ]
    .filter(Boolean)
    .join("\n");
}
