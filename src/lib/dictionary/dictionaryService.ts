import {
  PRONUNCIATION_SOUND_PAIRS,
  PRONUNCIATION_WORD_FOCUS,
} from "@/data/pronunciation/pronunciationItems";
import { READING_PASSAGES } from "@/data/reading/readingPassages";
import { IDIOM_BANK } from "@/data/vocabulary/idiomBank";
import { STARTER_VOCABULARY } from "@/data/vocabulary/starterVocabulary";
import { WORD_BANK } from "@/data/vocabulary/wordBank";
import {
  cleanTranslationText,
  findBestLocalEnglishMatch,
  stripParentheticalLabel,
} from "@/lib/dictionary/dictionaryTextUtils";
import {
  fetchGeminiDictionaryLookup,
  isGeminiDictionaryConfigured,
} from "@/lib/dictionary/geminiDictionary";
import type {
  CefrLevel,
  DictionaryDefinitionEntry,
  DictionaryDirection,
  DictionaryLookupResult,
  VocabularyItem,
} from "@/types/learning";

const CACHE_TTL_MS = 1000 * 60 * 30;
const MAX_CACHE_ENTRIES = 300;
const FREE_DICT_OFFLINE_COOLDOWN_MS = 60_000;

interface CacheItem {
  value: DictionaryLookupResult;
  expiresAt: number;
}

const lookupCache = new Map<string, CacheItem>();
let freeDictCooldownUntil = 0;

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

export function mapRawPartOfSpeech(
  raw?: string
): VocabularyItem["partOfSpeech"] {
  const normalized = (raw ?? "").trim().toLowerCase();
  if (VALID_POS.has(normalized as VocabularyItem["partOfSpeech"])) {
    return normalized as VocabularyItem["partOfSpeech"];
  }
  if (normalized === "exclamation" || normalized === "interjection") {
    return "expression";
  }
  return "expression";
}

function normalizeText(value: string): string {
  return value.trim().replace(/\s+/g, " ").toLowerCase();
}

function matchesIndonesianMeaning(meaning: string, query: string): boolean {
  const q = normalizeText(query);
  if (!q) return false;
  if (normalizeText(meaning) === q) return true;

  const parts = meaning
    .toLowerCase()
    .split(/[\/,;()]+/)
    .map((part) => part.trim())
    .filter(Boolean);
  return parts.some((part) => part === q);
}

interface UnifiedLocalEntry {
  word: string;
  aliases?: string[];
  indonesianMeaning: string;
  partOfSpeech: VocabularyItem["partOfSpeech"];
  phonetic?: string;
  exampleSentence: string;
  exampleTranslation: string;
  level: CefrLevel;
  usageNote?: string;
  source: "curated" | "word_bank";
}

function buildUnifiedLocalIndex(): UnifiedLocalEntry[] {
  const entries: UnifiedLocalEntry[] = [];
  const seenWords = new Set<string>();

  const addIfNew = (entry: UnifiedLocalEntry) => {
    const key = normalizeText(entry.word);
    if (!key || seenWords.has(key)) return;
    seenWords.add(key);
    entries.push(entry);
  };

  // 1. Curated Vocabulary (Pre-A1..C2 + Idioms)
  for (const item of STARTER_VOCABULARY) {
    addIfNew({
      word: item.word,
      indonesianMeaning: item.indonesianMeaning,
      partOfSpeech: item.partOfSpeech,
      phonetic: item.pronunciationHint,
      exampleSentence: item.exampleSentence,
      exampleTranslation: item.exampleTranslation,
      level: item.level,
      usageNote: item.usageNote,
      source: "curated",
    });
  }

  // 1b. Curated English Idiom & Expression Bank (figurative meanings)
  for (const idiom of IDIOM_BANK) {
    addIfNew({
      word: idiom.word,
      aliases: idiom.aliases,
      indonesianMeaning: idiom.indonesianMeaning,
      partOfSpeech: "idiom",
      exampleSentence: idiom.exampleSentence,
      exampleTranslation: idiom.exampleTranslation,
      level: idiom.level,
      usageNote: idiom.usageNote,
      source: "curated",
    });
  }

  // 2. Curated Pronunciation Lab (Sound Pairs & Word Stress)
  for (const pair of PRONUNCIATION_SOUND_PAIRS) {
    for (const side of [pair.firstWord, pair.secondWord]) {
      addIfNew({
        word: side.word,
        indonesianMeaning: side.meaning,
        partOfSpeech: "expression",
        phonetic: side.phoneticHint,
        exampleSentence: side.example,
        exampleTranslation: side.meaning,
        level: pair.level,
        usageNote: pair.focusNote,
        source: "curated",
      });
    }
  }

  for (const focus of PRONUNCIATION_WORD_FOCUS) {
    const cleanWord = stripParentheticalLabel(focus.word);
    addIfNew({
      word: cleanWord,
      indonesianMeaning: focus.meaning,
      partOfSpeech: focus.word.includes("(verb)")
        ? "verb"
        : focus.word.includes("(noun)")
        ? "noun"
        : "expression",
      phonetic: focus.stressPattern,
      exampleSentence: cleanWord,
      exampleTranslation: focus.meaning,
      level: focus.level,
      usageNote: focus.tip,
      source: "curated",
    });
  }

  // 3. Curated Reading Corner Key Vocabulary
  for (const passage of READING_PASSAGES) {
    for (const vocab of passage.keyVocabulary) {
      if (vocab.word.includes("/")) continue;
      addIfNew({
        word: vocab.word,
        indonesianMeaning: vocab.meaning,
        partOfSpeech: "expression",
        exampleSentence: vocab.example ?? vocab.word,
        exampleTranslation: vocab.meaning,
        level: passage.level,
        source: "curated",
      });
    }
  }

  // 4. Local High-Frequency Word Bank
  for (const item of WORD_BANK) {
    addIfNew({
      word: item.word,
      indonesianMeaning: item.indonesianMeaning,
      partOfSpeech: item.partOfSpeech,
      exampleSentence: item.exampleSentence,
      exampleTranslation: item.exampleTranslation,
      level: item.level,
      source: "word_bank",
    });
  }

  return entries;
}

const UNIFIED_LOCAL_INDEX: UnifiedLocalEntry[] = buildUnifiedLocalIndex();

export function lookupLocalWordBank(
  query: string,
  direction: DictionaryDirection
): DictionaryLookupResult | null {
  const q = normalizeText(query);
  if (!q) return null;

  let hit: UnifiedLocalEntry | undefined;
  let correctedFrom: string | undefined;
  let notice: string | undefined;

  if (direction === "en-id") {
    const matched = findBestLocalEnglishMatch(query, UNIFIED_LOCAL_INDEX);
    if (matched) {
      hit = matched.entry;
      if (matched.matchType === "typo") {
        correctedFrom = query.trim();
        notice = `Ejaan "${query.trim()}" dikoreksi otomatis ke "${hit.word}".`;
      }
    }
  } else {
    hit = UNIFIED_LOCAL_INDEX.find((entry) =>
      matchesIndonesianMeaning(entry.indonesianMeaning, q)
    );
  }

  if (!hit) return null;

  return {
    query: query.trim(),
    direction,
    source: hit.source,
    word: hit.word,
    translation: hit.indonesianMeaning,
    phonetic: hit.phonetic,
    partOfSpeech: hit.partOfSpeech,
    definitions: [
      {
        partOfSpeech: hit.partOfSpeech,
        definition: hit.indonesianMeaning,
        example: hit.exampleSentence,
      },
    ],
    synonyms: [],
    exampleSentence: hit.exampleSentence,
    exampleTranslation: hit.exampleTranslation,
    suggestedLevel: hit.level,
    usageNote: hit.usageNote,
    notice,
    correctedFrom,
  };
}

interface FreeDictPayload {
  word?: string;
  phonetic?: string;
  phonetics?: { text?: string; audio?: string }[];
  meanings?: {
    partOfSpeech?: string;
    synonyms?: string[];
    definitions?: {
      definition?: string;
      example?: string;
      synonyms?: string[];
    }[];
  }[];
}

interface MyMemoryMatch {
  translation?: string;
  subject?: string | boolean;
  "created-by"?: string;
  quality?: number | string;
}

interface MyMemoryPayload {
  responseData?: {
    translatedText?: string;
  };
  matches?: MyMemoryMatch[];
}

async function fetchFreeDictionary(
  englishWord: string,
  timeoutMs: number = 5500
): Promise<{
  word: string;
  phonetic?: string;
  audioUrl?: string;
  partOfSpeech: VocabularyItem["partOfSpeech"];
  definitions: DictionaryDefinitionEntry[];
  synonyms: string[];
  exampleSentence?: string;
} | null> {
  const trimmed = englishWord.trim();
  if (!trimmed || trimmed.split(/\s+/).length > 2 || trimmed.length > 45) {
    return null;
  }

  if (Date.now() < freeDictCooldownUntil) {
    return null;
  }

  try {
    const res = await fetch(
      `https://api.dictionaryapi.dev/api/v2/entries/en/${encodeURIComponent(
        trimmed.toLowerCase()
      )}`,
      { signal: AbortSignal.timeout(timeoutMs) }
    );
    if (!res.ok) return null;
    freeDictCooldownUntil = 0;

    const data = (await res.json()) as FreeDictPayload[];
    if (!Array.isArray(data) || data.length === 0) return null;

    const entry = data[0];
    const phonetic =
      entry.phonetic ||
      entry.phonetics?.find((p) => typeof p.text === "string" && p.text)?.text;

    const rawAudio = entry.phonetics?.find(
      (p) => typeof p.audio === "string" && p.audio.length > 0
    )?.audio;
    const audioUrl = rawAudio?.startsWith("//")
      ? `https:${rawAudio}`
      : rawAudio;

    const definitions: DictionaryDefinitionEntry[] = [];
    const synonymSet = new Set<string>();
    let firstExample: string | undefined;
    let primaryPos: VocabularyItem["partOfSpeech"] = "expression";

    for (const meaning of entry.meanings ?? []) {
      const posLabel = meaning.partOfSpeech ?? "expression";
      if (definitions.length === 0 && meaning.partOfSpeech) {
        primaryPos = mapRawPartOfSpeech(meaning.partOfSpeech);
      }

      for (const syn of meaning.synonyms ?? []) {
        if (synonymSet.size < 6) synonymSet.add(syn);
      }

      for (const def of meaning.definitions ?? []) {
        if (def.definition && definitions.length < 4) {
          definitions.push({
            partOfSpeech: posLabel,
            definition: cleanTranslationText(def.definition),
            example: def.example ? cleanTranslationText(def.example) : undefined,
          });
        }
        if (!firstExample && def.example) {
          firstExample = cleanTranslationText(def.example);
        }
        for (const syn of def.synonyms ?? []) {
          if (synonymSet.size < 6) synonymSet.add(syn);
        }
      }
    }

    return {
      word: entry.word ?? trimmed,
      phonetic,
      audioUrl,
      partOfSpeech: primaryPos,
      definitions,
      synonyms: Array.from(synonymSet),
      exampleSentence: firstExample,
    };
  } catch {
    freeDictCooldownUntil = Date.now() + FREE_DICT_OFFLINE_COOLDOWN_MS;
    return null;
  }
}

async function fetchMyMemoryTranslation(
  text: string,
  direction: DictionaryDirection
): Promise<string | null> {
  const langPair = direction === "en-id" ? "en|id" : "id|en";
  try {
    const res = await fetch(
      `https://api.mymemory.translated.net/get?q=${encodeURIComponent(
        text
      )}&langpair=${encodeURIComponent(langPair)}`,
      { signal: AbortSignal.timeout(5000) }
    );
    if (!res.ok) return null;

    const data = (await res.json()) as MyMemoryPayload;
    const matches = Array.isArray(data.matches) ? data.matches : [];

    // Filter out noisy crowdsourced matches containing raw HTML entities
    const cleanMatches = matches.filter((m) => {
      const t = m.translation ?? "";
      return (
        t.trim().length > 0 &&
        !t.includes("&#") &&
        !t.toUpperCase().includes("MYMEMORY WARNING")
      );
    });

    const preferred =
      cleanMatches.find((m) => m["created-by"] === "MT!") ??
      cleanMatches.find((m) => m.subject === "All") ??
      cleanMatches[0];

    const rawCandidate =
      preferred?.translation ?? data.responseData?.translatedText ?? "";
    const cleaned = cleanTranslationText(rawCandidate);

    if (
      !cleaned ||
      cleaned.toUpperCase().includes("MYMEMORY WARNING") ||
      cleaned.toUpperCase().includes("INVALID LANGUAGE PAIR")
    ) {
      return null;
    }

    return cleaned;
  } catch {
    freeDictCooldownUntil = Date.now() + FREE_DICT_OFFLINE_COOLDOWN_MS;
    return null;
  }
}

function estimateLevel(word: string, defCount: number): CefrLevel {
  const clean = word.trim();
  if (clean.includes(" ")) return "B2";
  if (clean.length >= 11) return "C1";
  if (clean.length >= 8 || defCount >= 3) return "B2";
  return "B1";
}

export async function lookupHybridDictionary(
  rawQuery: string,
  direction: DictionaryDirection
): Promise<{ result: DictionaryLookupResult | null; error?: string }> {
  const query = rawQuery.trim().replace(/\s+/g, " ");
  if (!query) {
    return {
      result: null,
      error: "Masukkan kata atau frasa yang ingin dicari.",
    };
  }

  const cacheKey = `${direction}::${query.toLowerCase()}`;
  const now = Date.now();
  const cached = lookupCache.get(cacheKey);
  if (cached) {
    if (cached.expiresAt > now) {
      return { result: cached.value };
    }
    lookupCache.delete(cacheKey);
  }

  // Layer 1: Unified local lookup across Vocabulary, Idioms, Pronunciation, Reading, & Word Bank
  const localHit = lookupLocalWordBank(query, direction);
  if (localHit) {
    if (direction === "en-id" && localHit.word.split(" ").length <= 2) {
      // Use a tight timeout for optional phonetic/audio enrichment so offline local hits never stall UX
      const dictEnrich = await fetchFreeDictionary(localHit.word, 1800);

      const enriched: DictionaryLookupResult = {
        ...localHit,
        source: dictEnrich ? "hybrid" : localHit.source,
        phonetic: dictEnrich?.phonetic ?? localHit.phonetic,
        audioUrl: dictEnrich?.audioUrl,
        partOfSpeech:
          localHit.partOfSpeech !== "expression"
            ? localHit.partOfSpeech
            : dictEnrich?.partOfSpeech ?? localHit.partOfSpeech,
        synonyms: dictEnrich?.synonyms ?? [],
        definitions:
          dictEnrich && dictEnrich.definitions.length > 0
            ? [
                ...localHit.definitions,
                ...dictEnrich.definitions.slice(0, 2),
              ]
            : localHit.definitions,
      };
      saveCache(cacheKey, enriched);
      return { result: enriched };
    }

    saveCache(cacheKey, localHit);
    return { result: localHit };
  }

  // Layer 2: Optional Gemini API Free Tier (contextual idioms, rare phrases & full sentences)
  if (isGeminiDictionaryConfigured()) {
    const isShortEnglish =
      direction === "en-id" && query.split(" ").length <= 2;

    const [geminiData, dictEnrich] = await Promise.all([
      fetchGeminiDictionaryLookup(query, direction),
      isShortEnglish ? fetchFreeDictionary(query) : Promise.resolve(null),
    ]);

    if (geminiData) {
      const englishAudioDict =
        !dictEnrich &&
        direction === "id-en" &&
        geminiData.word.split(" ").length <= 2
          ? await fetchFreeDictionary(geminiData.word)
          : dictEnrich;

      const aiResult: DictionaryLookupResult = {
        query,
        direction,
        source: "ai_gemini",
        word: geminiData.word,
        translation: geminiData.translation,
        phonetic: englishAudioDict?.phonetic ?? geminiData.phonetic,
        partOfSpeech: geminiData.partOfSpeech,
        definitions: geminiData.definitions,
        synonyms:
          geminiData.synonyms.length > 0
            ? geminiData.synonyms
            : englishAudioDict?.synonyms ?? [],
        exampleSentence: geminiData.exampleSentence,
        exampleTranslation: geminiData.exampleTranslation,
        audioUrl: englishAudioDict?.audioUrl,
        suggestedLevel: geminiData.suggestedLevel,
        usageNote: geminiData.usageNote,
        correctedFrom: geminiData.correctedFrom,
        notice: geminiData.correctedFrom
          ? `Ejaan "${geminiData.correctedFrom}" dikoreksi otomatis ke "${geminiData.word}".`
          : undefined,
      };

      saveCache(cacheKey, aiResult);
      return { result: aiResult };
    }
  }

  // Layer 3: Always-available free fallback (Free Dictionary API + Sanitized MyMemory Translator)
  if (direction === "en-id") {
    const [dictData, translatedId] = await Promise.all([
      fetchFreeDictionary(query),
      fetchMyMemoryTranslation(query, "en-id"),
    ]);

    const finalTranslation =
      translatedId ?? dictData?.definitions[0]?.definition;

    if (!dictData && !finalTranslation) {
      return {
        result: null,
        error:
          "Kata tidak ditemukan di bank kata lokal maupun kamus online (atau koneksi internet sedang tidak tersedia).",
      };
    }

    const finalWord = dictData?.word ?? query;
    const exampleEn = dictData?.exampleSentence ?? finalWord;
    const resolvedTranslation = finalTranslation ?? query;
    const isMultiWordPhrase = query.split(" ").length >= 2;

    let notice: string | undefined;
    if (!translatedId) {
      notice =
        "Terjemahan Bahasa Indonesia otomatis belum tersedia; menampilkan definisi kamus bahasa Inggris.";
    } else if (isMultiWordPhrase) {
      notice = isGeminiDictionaryConfigured()
        ? "Kamus AI (Gemini) sedang tidak tersedia/mencapai batas sementara; menampilkan terjemahan cadangan (MyMemory) yang mungkin bersifat harfiah untuk idiom."
        : "Terjemahan frasa ini berasal dari mesin penerjemah cadangan gratis. Untuk idiom langka atau kalimat panjang yang lebih akurat, tambahkan GEMINI_API_KEY (Free Tier gratis) di .env.local.";
    }

    const result: DictionaryLookupResult = {
      query,
      direction,
      source: "online",
      word: finalWord,
      translation: resolvedTranslation,
      phonetic: dictData?.phonetic,
      partOfSpeech: dictData?.partOfSpeech ?? "expression",
      definitions: dictData?.definitions ?? [],
      synonyms: dictData?.synonyms ?? [],
      exampleSentence: exampleEn,
      exampleTranslation: resolvedTranslation,
      audioUrl: dictData?.audioUrl,
      suggestedLevel: estimateLevel(
        finalWord,
        dictData?.definitions.length ?? 0
      ),
      notice,
    };

    saveCache(cacheKey, result);
    return { result };
  }

  // direction === "id-en" (Layer 3 fallback)
  const translatedEn = await fetchMyMemoryTranslation(query, "id-en");

  if (!translatedEn) {
    return {
      result: null,
      error:
        "Tidak dapat menerjemahkan dari Bahasa Indonesia saat ini. Periksa ejaan kata atau koneksi internet Anda.",
    };
  }

  const primaryEnglishTerm = translatedEn.split("/")[0].trim();
  const dictData = await fetchFreeDictionary(primaryEnglishTerm);

  const result: DictionaryLookupResult = {
    query,
    direction,
    source: "online",
    word: dictData?.word ?? translatedEn,
    translation: query,
    phonetic: dictData?.phonetic,
    partOfSpeech: dictData?.partOfSpeech ?? "expression",
    definitions: dictData?.definitions ?? [],
    synonyms: dictData?.synonyms ?? [],
    exampleSentence: dictData?.exampleSentence ?? translatedEn,
    exampleTranslation: query,
    audioUrl: dictData?.audioUrl,
    suggestedLevel: estimateLevel(
      primaryEnglishTerm,
      dictData?.definitions.length ?? 0
    ),
  };

  saveCache(cacheKey, result);
  return { result };
}

function saveCache(key: string, value: DictionaryLookupResult): void {
  const now = Date.now();
  if (lookupCache.size >= MAX_CACHE_ENTRIES) {
    for (const [entryKey, entry] of lookupCache.entries()) {
      if (entry.expiresAt <= now) {
        lookupCache.delete(entryKey);
      }
    }
  }
  while (lookupCache.size >= MAX_CACHE_ENTRIES) {
    const oldestKey = lookupCache.keys().next().value;
    if (!oldestKey) break;
    lookupCache.delete(oldestKey);
  }
  lookupCache.set(key, {
    value,
    expiresAt: now + CACHE_TTL_MS,
  });
}
