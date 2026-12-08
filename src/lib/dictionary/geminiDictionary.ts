import type {
  CefrLevel,
  DictionaryDefinitionEntry,
  DictionaryDirection,
  VocabularyItem,
} from "../../types/learning";
import { cleanTranslationText } from "./dictionaryTextUtils.ts";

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

const VALID_CEFR = new Set<CefrLevel>([
  "Pre-A1",
  "A1",
  "A2",
  "B1",
  "B2",
  "C1",
  "C2",
]);

const DEFAULT_GEMINI_MODELS = [
  "gemini-flash-lite-latest",
  "gemini-3.1-flash-lite",
  "gemini-3-flash-preview",
  "gemini-flash-latest",
] as const;

let cachedWorkingModel: string | null = null;

export function getGeminiApiKey(): string | null {
  const raw = process.env.GEMINI_API_KEY?.trim();
  if (!raw || raw.toLowerCase().includes("your_gemini_api_key")) {
    return null;
  }
  return raw;
}

export function isGeminiDictionaryConfigured(): boolean {
  return getGeminiApiKey() !== null;
}

function getCandidateModels(): string[] {
  const custom = process.env.GEMINI_MODEL?.trim();
  const list: string[] = [];
  if (cachedWorkingModel) list.push(cachedWorkingModel);
  if (custom && !list.includes(custom)) list.push(custom);
  for (const model of DEFAULT_GEMINI_MODELS) {
    if (!list.includes(model)) list.push(model);
  }
  return list;
}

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

function normalizeCefr(raw: unknown): CefrLevel {
  if (typeof raw === "string") {
    const trimmed = raw.trim() as CefrLevel;
    if (VALID_CEFR.has(trimmed)) return trimmed;
  }
  return "B2";
}

function stripJsonCodeFences(raw: string): string {
  const trimmed = raw.trim();
  const fenced = trimmed.match(/^```(?:json)?\s*([\s\S]*?)\s*```$/i);
  return fenced ? fenced[1].trim() : trimmed;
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
  const suggestedLevel = normalizeCefr(record.suggestedLevel);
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

interface GeminiApiResponse {
  candidates?: {
    content?: {
      parts?: { text?: string }[];
    };
  }[];
}

/**
 * Calls Google Gemini REST API (Free Tier compatible) using server-side GEMINI_API_KEY.
 * Returns null cleanly whenever unconfigured, rate-limited, or unavailable so the caller
 * can fall back to Free Dictionary API + MyMemory without failing.
 */
export async function fetchGeminiDictionaryLookup(
  query: string,
  direction: DictionaryDirection
): Promise<GeminiDictionaryEntry | null> {
  const apiKey = getGeminiApiKey();
  if (!apiKey) return null;

  const models = getCandidateModels();
  const prompt = buildGeminiPrompt(query, direction);

  for (const model of models) {
    try {
      const res = await fetch(
        `https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(
          model
        )}:generateContent`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            "x-goog-api-key": apiKey,
          },
          body: JSON.stringify({
            contents: [{ parts: [{ text: prompt }] }],
            generationConfig: {
              temperature: 0.1,
              responseMimeType: "application/json",
              responseSchema: GEMINI_RESPONSE_SCHEMA,
            },
          }),
          signal: AbortSignal.timeout(7500),
        }
      );

      // If model isn't available or is temporarily overloaded/rate-limited, try next fallback model
      if (
        res.status === 404 ||
        res.status === 429 ||
        res.status === 500 ||
        res.status === 503
      ) {
        if (cachedWorkingModel === model) {
          cachedWorkingModel = null;
        }
        continue;
      }

      // Invalid key or bad request -> stop retrying Gemini and fall back to Layer 3
      if (!res.ok) {
        return null;
      }

      const data = (await res.json()) as GeminiApiResponse;
      const text =
        data.candidates?.[0]?.content?.parts
          ?.map((p) => p.text ?? "")
          .join("") ?? "";

      const parsed = parseGeminiDictionaryJson(text, query, direction);
      if (parsed) {
        cachedWorkingModel = model;
        return parsed;
      }

      continue;
    } catch {
      if (cachedWorkingModel === model) {
        cachedWorkingModel = null;
      }
      continue;
    }
  }

  return null;
}
