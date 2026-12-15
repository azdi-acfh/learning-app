import type {
  PronunciationSoundPair,
  PronunciationWordFocus,
} from "../../types/learning";
import {
  callGeminiJson,
  normalizeCefrLevel,
  stripJsonCodeFences,
} from "../ai/geminiClient.ts";
import { cleanTranslationText } from "../dictionary/dictionaryTextUtils.ts";

function parseWordSide(raw: unknown): {
  word: string;
  phoneticHint: string;
  meaning: string;
  example: string;
} | null {
  if (!raw || typeof raw !== "object" || Array.isArray(raw)) return null;
  const r = raw as Record<string, unknown>;
  const word = typeof r.word === "string" ? cleanTranslationText(r.word) : "";
  const phoneticHint =
    typeof r.phoneticHint === "string"
      ? cleanTranslationText(r.phoneticHint)
      : "";
  const meaning =
    typeof r.meaning === "string" ? cleanTranslationText(r.meaning) : "";
  const example =
    typeof r.example === "string" ? cleanTranslationText(r.example) : "";

  if (!word || !phoneticHint || !meaning || !example) return null;
  return { word, phoneticHint, meaning, example };
}

/**
 * Pure parser and validator for Gemini-generated minimal/confusable sound pairs.
 */
export function parseGeminiSoundPairsJson(
  rawText: string
): PronunciationSoundPair[] {
  if (!rawText || !rawText.trim()) return [];

  let parsed: unknown;
  try {
    parsed = JSON.parse(stripJsonCodeFences(rawText));
  } catch {
    return [];
  }

  let items: unknown[] = [];
  if (Array.isArray(parsed)) {
    items = parsed;
  } else if (
    parsed &&
    typeof parsed === "object" &&
    Array.isArray((parsed as Record<string, unknown>).pairs)
  ) {
    items = (parsed as Record<string, unknown>).pairs as unknown[];
  } else {
    return [];
  }

  const timestamp = Date.now();
  const results: PronunciationSoundPair[] = [];

  for (let i = 0; i < items.length; i += 1) {
    const item = items[i];
    if (!item || typeof item !== "object" || Array.isArray(item)) continue;
    const rec = item as Record<string, unknown>;

    const title =
      typeof rec.title === "string" ? cleanTranslationText(rec.title) : "";
    const focusNote =
      typeof rec.focusNote === "string"
        ? cleanTranslationText(rec.focusNote)
        : "";
    const firstWord = parseWordSide(rec.firstWord);
    const secondWord = parseWordSide(rec.secondWord);

    if (!title || !focusNote || !firstWord || !secondWord) continue;
    if (firstWord.word.toLowerCase() === secondWord.word.toLowerCase()) continue;

    results.push({
      id: `ai-pair-${timestamp}-${i + 1}`,
      title,
      level: normalizeCefrLevel(rec.level, "B1"),
      focusNote,
      isAi: true,
      firstWord,
      secondWord,
    });
  }

  return results;
}

/**
 * Pure parser and validator for Gemini-generated syllable & word-stress entries.
 */
export function parseGeminiWordFocusJson(
  rawText: string
): PronunciationWordFocus[] {
  if (!rawText || !rawText.trim()) return [];

  let parsed: unknown;
  try {
    parsed = JSON.parse(stripJsonCodeFences(rawText));
  } catch {
    return [];
  }

  let items: unknown[] = [];
  if (Array.isArray(parsed)) {
    items = parsed;
  } else if (
    parsed &&
    typeof parsed === "object" &&
    Array.isArray((parsed as Record<string, unknown>).words)
  ) {
    items = (parsed as Record<string, unknown>).words as unknown[];
  } else {
    return [];
  }

  const timestamp = Date.now();
  const results: PronunciationWordFocus[] = [];

  for (let i = 0; i < items.length; i += 1) {
    const item = items[i];
    if (!item || typeof item !== "object" || Array.isArray(item)) continue;
    const rec = item as Record<string, unknown>;

    const word =
      typeof rec.word === "string" ? cleanTranslationText(rec.word) : "";
    const syllables =
      typeof rec.syllables === "string"
        ? cleanTranslationText(rec.syllables)
        : "";
    const stressPattern =
      typeof rec.stressPattern === "string"
        ? cleanTranslationText(rec.stressPattern)
        : "";
    const meaning =
      typeof rec.meaning === "string" ? cleanTranslationText(rec.meaning) : "";
    const tip =
      typeof rec.tip === "string" ? cleanTranslationText(rec.tip) : "";
    const rawCount =
      typeof rec.syllableCount === "number"
        ? Math.round(rec.syllableCount)
        : syllables.split("•").filter(Boolean).length;

    if (!word || !syllables || !stressPattern || !meaning || !tip) continue;

    results.push({
      id: `ai-stress-${timestamp}-${i + 1}`,
      word,
      syllables,
      stressPattern,
      syllableCount: Math.max(1, Math.min(8, rawCount || 1)),
      meaning,
      level: normalizeCefrLevel(rec.level, "B1"),
      tip,
      isAi: true,
    });
  }

  return results;
}

const SOUND_PAIRS_SCHEMA = {
  type: "OBJECT",
  properties: {
    pairs: {
      type: "ARRAY",
      items: {
        type: "OBJECT",
        properties: {
          title: { type: "STRING" },
          level: { type: "STRING" },
          focusNote: { type: "STRING" },
          firstWord: {
            type: "OBJECT",
            properties: {
              word: { type: "STRING" },
              phoneticHint: { type: "STRING" },
              meaning: { type: "STRING" },
              example: { type: "STRING" },
            },
            required: ["word", "phoneticHint", "meaning", "example"],
          },
          secondWord: {
            type: "OBJECT",
            properties: {
              word: { type: "STRING" },
              phoneticHint: { type: "STRING" },
              meaning: { type: "STRING" },
              example: { type: "STRING" },
            },
            required: ["word", "phoneticHint", "meaning", "example"],
          },
        },
        required: ["title", "level", "focusNote", "firstWord", "secondWord"],
      },
    },
  },
  required: ["pairs"],
};

const WORD_FOCUS_SCHEMA = {
  type: "OBJECT",
  properties: {
    words: {
      type: "ARRAY",
      items: {
        type: "OBJECT",
        properties: {
          word: { type: "STRING" },
          syllables: { type: "STRING" },
          stressPattern: { type: "STRING" },
          syllableCount: { type: "INTEGER" },
          meaning: { type: "STRING" },
          level: { type: "STRING" },
          tip: { type: "STRING" },
        },
        required: [
          "word",
          "syllables",
          "stressPattern",
          "syllableCount",
          "meaning",
          "level",
          "tip",
        ],
      },
    },
  },
  required: ["words"],
};

export async function generateGeminiPronunciationItems(params: {
  mode: "sound_pairs" | "word_stress";
  excludeWords?: string[];
}): Promise<{
  pairs: PronunciationSoundPair[];
  words: PronunciationWordFocus[];
  aiConfigured: boolean;
  error?: string;
}> {
  const excludeList = (params.excludeWords ?? []).slice(0, 120).join(", ");
  const prompt =
    params.mode === "sound_pairs"
      ? [
          "You are an English phonetics coach for Indonesian learners.",
          "Generate 4 brand-new English sound pairs (minimal pairs, near-homophones, silent-letter contrasts, or confusable pairs) that Indonesian speakers frequently mix up.",
          excludeList
            ? `DO NOT include any of these already-existing words: ${excludeList}`
            : "",
          "RULES:",
          "- 'title': short Indonesian heading with IPA/sound clue, e.g. \"Vokal /ʌ/ vs /ɒ/: 'luck' vs 'lock'\".",
          "- 'focusNote': 1 clear sentence in Bahasa Indonesia explaining the lip/tongue/voice contrast.",
          "- 'phoneticHint': IPA + easy Indonesian spelling cue, e.g. \"/lʌk/ (lak)\".",
          "- 'meaning': concise Bahasa Indonesia meaning.",
          "- 'example': short natural English sentence using that exact word.",
          "- 'level': strictly one of Pre-A1, A1, A2, B1, B2, C1, C2.",
          "Return valid JSON only.",
        ]
          .filter(Boolean)
          .join("\n")
      : [
          "You are an English phonetics coach for Indonesian learners.",
          "Generate 6 brand-new English words with tricky syllable counts, silent syllables, or important word stress patterns (such as -tion/-ity/-ic shifts, noun-vs-verb shifts, or commonly mispronounced everyday words).",
          excludeList
            ? `DO NOT include any of these already-existing words: ${excludeList}`
            : "",
          "RULES:",
          "- 'syllables': use middot separator ' • ', e.g. \"com • mu • ni • ca • tion\".",
          "- 'stressPattern': put the primary stressed syllable in ALL CAPS with hyphens, e.g. \"com-mu-ni-CA-tion\".",
          "- 'syllableCount': accurate integer count of spoken syllables (NOT spelling syllables for words like 'business' = 2).",
          "- 'meaning': concise Bahasa Indonesia meaning.",
          "- 'tip': 1 practical pronunciation tip in Bahasa Indonesia.",
          "- 'level': strictly one of Pre-A1, A1, A2, B1, B2, C1, C2.",
          "Return valid JSON only.",
        ]
          .filter(Boolean)
          .join("\n");

  const schema =
    params.mode === "sound_pairs" ? SOUND_PAIRS_SCHEMA : WORD_FOCUS_SCHEMA;

  if (params.mode === "sound_pairs") {
    const result = await callGeminiJson<PronunciationSoundPair[]>({
      prompt,
      responseSchema: schema,
      temperature: 0.8,
      timeoutMs: 13000,
      parse: (text) => {
        const pairs = parseGeminiSoundPairsJson(text);
        return pairs.length > 0 ? pairs.slice(0, 4) : null;
      },
    });

    if (!result.aiConfigured) {
      return {
        pairs: [],
        words: [],
        aiConfigured: false,
        error: result.error ?? "GEMINI_API_KEY belum dikonfigurasi di .env.local.",
      };
    }

    if (!result.data) {
      return {
        pairs: [],
        words: [],
        aiConfigured: true,
        error:
          result.error ??
          "Server AI sedang sibuk sementara. Coba klik lagi beberapa saat.",
      };
    }

    return { pairs: result.data, words: [], aiConfigured: true };
  }

  const result = await callGeminiJson<PronunciationWordFocus[]>({
    prompt,
    responseSchema: schema,
    temperature: 0.8,
    timeoutMs: 13000,
    parse: (text) => {
      const words = parseGeminiWordFocusJson(text);
      return words.length > 0 ? words.slice(0, 6) : null;
    },
  });

  if (!result.aiConfigured) {
    return {
      pairs: [],
      words: [],
      aiConfigured: false,
      error: result.error ?? "GEMINI_API_KEY belum dikonfigurasi di .env.local.",
    };
  }

  if (!result.data) {
    return {
      pairs: [],
      words: [],
      aiConfigured: true,
      error:
        result.error ??
        "Server AI sedang sibuk sementara. Coba klik lagi beberapa saat.",
    };
  }

  return { pairs: [], words: result.data, aiConfigured: true };
}
