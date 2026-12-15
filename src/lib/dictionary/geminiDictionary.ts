import type {
  CefrLevel,
  DictionaryDefinitionEntry,
  DictionaryDirection,
  VocabularyItem,
} from "../../types/learning";
import {
  callGeminiJson,
  getGeminiApiKey,
  isGeminiConfigured,
  normalizeCefrLevel,
  stripJsonCodeFences,
} from "../ai/geminiClient.ts";
import { cleanTranslationText } from "./dictionaryTextUtils.ts";

export { getGeminiApiKey };
export const isGeminiDictionaryConfigured = isGeminiConfigured;

export interface GeminiDictionaryEntry {
  word: string;
  translation: string;
  partOfSpeech: VocabularyItem["partOfSpeech"];
  phonetic?: string;
  suggestedLevel: CefrLevel;
  definitions: DictionaryDefinitionEntry[];
  synonyms: string[];
  exampleSentence: string;
  exampleTranslation: string;
  usageNote?: string;
  correctedFrom?: string;
}

const VALID_POS = new Set<VocabularyItem["partOfSpeech"]>([
  "noun",
  "verb",
  "adjective",
  "adverb",
  "pronoun",
  "expression",
  "number",
  "idiom",
  "phrasal verb",
]);

function normalizePos(raw: unknown): VocabularyItem["partOfSpeech"] {
  if (typeof raw !== "string") return "expression";
  const norm = raw.trim().toLowerCase();
  if (VALID_POS.has(norm as VocabularyItem["partOfSpeech"])) {
    return norm as VocabularyItem["partOfSpeech"];
  }
  if (norm === "exclamation" || norm === "interjection" || norm === "phrase") {
    return "expression";
  }
  return "expression";
}

/**
 * Pure parser & validator for Gemini JSON dictionary responses.
 */
export function parseGeminiDictionaryJson(
  rawText: string,
  originalQuery: string,
  direction: DictionaryDirection
): GeminiDictionaryEntry | null {
  if (!rawText || !rawText.trim()) return null;

  let parsed: unknown;
  try {
    parsed = JSON.parse(stripJsonCodeFences(rawText));
  } catch {
    return null;
  }

  const unwrapped = Array.isArray(parsed) ? parsed[0] : parsed;
  if (!unwrapped || typeof unwrapped !== "object" || Array.isArray(unwrapped)) {
    return null;
  }

  const record = unwrapped as Record<string, unknown>;
  const word =
    typeof record.word === "string" ? cleanTranslationText(record.word) : "";
  const translation =
    typeof record.translation === "string"
      ? cleanTranslationText(record.translation)
      : "";

  if (!word || !translation) return null;

  const partOfSpeech = normalizePos(record.partOfSpeech);
  const suggestedLevel = normalizeCefrLevel(record.suggestedLevel, "B2");
  const phonetic =
    typeof record.phonetic === "string" && record.phonetic.trim().length > 0
      ? cleanTranslationText(record.phonetic)
      : undefined;

  const rawDefs = Array.isArray(record.definitions) ? record.definitions : [];
  const definitions: DictionaryDefinitionEntry[] = [];
  for (const item of rawDefs) {
    if (!item || typeof item !== "object") continue;
    const defObj = item as Record<string, unknown>;
    const defText =
      typeof defObj.definition === "string"
        ? cleanTranslationText(defObj.definition)
        : "";
    if (!defText) continue;
    const defPos =
      typeof defObj.partOfSpeech === "string" && defObj.partOfSpeech.trim()
        ? cleanTranslationText(defObj.partOfSpeech)
        : partOfSpeech;
    const defExample =
      typeof defObj.example === "string" && defObj.example.trim()
        ? cleanTranslationText(defObj.example)
        : undefined;
    definitions.push({
      partOfSpeech: defPos,
      definition: defText,
      example: defExample,
    });
    if (definitions.length >= 3) break;
  }

  if (definitions.length === 0) {
    definitions.push({
      partOfSpeech,
      definition: translation,
    });
  }

  const rawSynonyms = Array.isArray(record.synonyms) ? record.synonyms : [];
  const synonyms = rawSynonyms
    .filter((s): s is string => typeof s === "string")
    .map(cleanTranslationText)
    .filter((s) => s.length > 0 && s.toLowerCase() !== word.toLowerCase())
    .slice(0, 5);

  const exampleSentence =
    typeof record.exampleSentence === "string" &&
    record.exampleSentence.trim().length > 0
      ? cleanTranslationText(record.exampleSentence)
      : word;

  const exampleTranslation =
    typeof record.exampleTranslation === "string" &&
    record.exampleTranslation.trim().length > 0
      ? cleanTranslationText(record.exampleTranslation)
      : direction === "en-id"
      ? translation
      : originalQuery.trim();

  const usageNote =
    typeof record.usageNote === "string" && record.usageNote.trim().length > 0
      ? cleanTranslationText(record.usageNote)
      : undefined;

  let correctedFrom: string | undefined;
  if (
    typeof record.correctedFrom === "string" &&
    record.correctedFrom.trim().length > 0
  ) {
    const cleanedOriginal = cleanTranslationText(record.correctedFrom);
    if (cleanedOriginal.toLowerCase() !== word.toLowerCase()) {
      correctedFrom = cleanedOriginal;
    }
  }

  return {
    word,
    translation,
    partOfSpeech,
    phonetic,
    suggestedLevel,
    definitions,
    synonyms,
    exampleSentence,
    exampleTranslation,
    usageNote,
    correctedFrom,
  };
}

function buildGeminiPrompt(
  query: string,
  direction: DictionaryDirection
): string {
  if (direction === "en-id") {
    return [
      "You are an expert English-Indonesian dictionary and idiom translator for Indonesian learners.",
      `Translate and explain the English input: ${JSON.stringify(query)}.`,
      "CRITICAL RULES:",
      "- If the input is an idiom, slang, phrasal verb, proverb, or full sentence, translate its NATURAL FIGURATIVE meaning into Bahasa Indonesia. NEVER translate idioms word-by-word literally.",
      "- If the input has an obvious typo or homophone mistake (e.g. 'peace of cake' -> 'piece of cake', 'under the whether' -> 'under the weather'), set 'word' to the corrected English expression and set 'correctedFrom' to the original user input.",
      "- If there is no typo, omit 'correctedFrom' (or set it to empty string).",
      "- Keep 'translation' concise and natural in Bahasa Indonesia.",
      "- In 'usageNote', write 1 short helpful note in Bahasa Indonesia explaining context, nuance, or literal-vs-figurative meaning if it's an idiom.",
      "- Choose 'partOfSpeech' strictly from: noun, verb, adjective, adverb, pronoun, expression, number, idiom, phrasal verb.",
      "- Choose 'suggestedLevel' strictly from: Pre-A1, A1, A2, B1, B2, C1, C2.",
      "- Return valid JSON only matching the requested schema.",
    ].join("\n");
  }

  return [
    "You are an expert Indonesian-English dictionary and idiom translator for Indonesian learners.",
    `Translate the Bahasa Indonesia input into natural English: ${JSON.stringify(query)}.`,
    "CRITICAL RULES:",
    "- Put the best natural English translation (word, idiom, or sentence) in 'word'.",
    "- Put the original (or cleanly spelled) Bahasa Indonesia input in 'translation'.",
    "- For Indonesian idioms or sentences, give the natural English equivalent, NOT a stiff literal translation.",
    "- In 'usageNote', write 1 short helpful note in Bahasa Indonesia explaining nuance or when to use that English expression.",
    "- Choose 'partOfSpeech' strictly from: noun, verb, adjective, adverb, pronoun, expression, number, idiom, phrasal verb.",
    "- Choose 'suggestedLevel' strictly from: Pre-A1, A1, A2, B1, B2, C1, C2.",
    "- Return valid JSON only matching the requested schema.",
  ].join("\n");
}

const GEMINI_RESPONSE_SCHEMA = {
  type: "OBJECT",
  properties: {
    word: { type: "STRING" },
    translation: { type: "STRING" },
    partOfSpeech: { type: "STRING" },
    phonetic: { type: "STRING" },
    suggestedLevel: { type: "STRING" },
    definitions: {
      type: "ARRAY",
      items: {
        type: "OBJECT",
        properties: {
          partOfSpeech: { type: "STRING" },
          definition: { type: "STRING" },
          example: { type: "STRING" },
        },
        required: ["partOfSpeech", "definition"],
      },
    },
    synonyms: {
      type: "ARRAY",
      items: { type: "STRING" },
    },
    exampleSentence: { type: "STRING" },
    exampleTranslation: { type: "STRING" },
    usageNote: { type: "STRING" },
    correctedFrom: { type: "STRING" },
  },
  required: [
    "word",
    "translation",
    "partOfSpeech",
    "suggestedLevel",
    "definitions",
    "exampleSentence",
    "exampleTranslation",
  ],
};

/**
 * Calls Google Gemini REST API (Free Tier compatible) using server-side GEMINI_API_KEY.
 * Returns null cleanly whenever unconfigured, rate-limited, or unavailable so the caller
 * can fall back to Free Dictionary API + MyMemory without failing.
 */
export async function fetchGeminiDictionaryLookup(
  query: string,
  direction: DictionaryDirection
): Promise<GeminiDictionaryEntry | null> {
  const { data } = await callGeminiJson<GeminiDictionaryEntry>({
    prompt: buildGeminiPrompt(query, direction),
    responseSchema: GEMINI_RESPONSE_SCHEMA,
    temperature: 0.1,
    timeoutMs: 7500,
    parse: (text) => parseGeminiDictionaryJson(text, query, direction),
  });

  return data;
}
