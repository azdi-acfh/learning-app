import type {
  ReadingPassage,
  ReadingQuestion,
  ReadingQuestionSkillTag,
  ReadingVocabularyNote,
  StarterLevel,
  VocabularyItem,
} from "../../types/learning";
import {
  normalizeCefrLevel,
  stripJsonCodeFences,
} from "../ai/geminiClient.ts";

export interface ParagraphWordToken {
  text: string;
  lookupWord: string;
  isKeyVocab: boolean;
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

const VALID_SKILL_TAGS = new Set<ReadingQuestionSkillTag>([
  "Detail",
  "Ide Utama",
  "Kosakata Konteks",
  "Inferensi",
]);

const HIGHLIGHT_STOP_WORDS = new Set([
  "a",
  "an",
  "the",
  "to",
  "of",
  "in",
  "on",
  "at",
  "by",
  "for",
  "is",
  "are",
  "and",
  "or",
  "you",
  "it",
  "my",
]);

function cleanString(value: unknown, maxLength: number): string {
  if (typeof value !== "string") return "";
  return value.replace(/\s+/g, " ").trim().slice(0, maxLength);
}

function parsePartOfSpeech(raw: unknown): VocabularyItem["partOfSpeech"] {
  if (typeof raw === "string") {
    const lower = raw.trim().toLowerCase() as VocabularyItem["partOfSpeech"];
    if (VALID_POS.has(lower)) return lower;
  }
  return "expression";
}

function parseSkillTag(raw: unknown): ReadingQuestionSkillTag | undefined {
  if (typeof raw === "string") {
    const trimmed = raw.trim() as ReadingQuestionSkillTag;
    if (VALID_SKILL_TAGS.has(trimmed)) return trimmed;
  }
  return undefined;
}

export function countReadingWords(paragraphs: readonly string[]): number {
  const joined = paragraphs.join(" ").trim();
  if (!joined) return 0;
  return joined.split(/\s+/).length;
}

export function extractLookupWord(rawToken: string): string {
  const cleaned = rawToken
    .replace(/^[^a-zA-Z]+/, "")
    .replace(/[^a-zA-Z]+$/, "")
    .toLowerCase();

  if (cleaned.length < 2 || !/[a-z]/.test(cleaned)) {
    return "";
  }

  return cleaned;
}

export function tokenizeParagraphForLookup(
  paragraph: string,
  keyVocabularyWords: readonly string[]
): ParagraphWordToken[] {
  const highlightWords = new Set<string>();
  for (const entry of keyVocabularyWords) {
    const parts = entry.split(/[\s/]+/);
    for (const part of parts) {
      const normalized = extractLookupWord(part);
      if (normalized && !HIGHLIGHT_STOP_WORDS.has(normalized)) {
        highlightWords.add(normalized);
      }
    }
  }

  return paragraph
    .split(/(\s+)/)
    .filter((segment) => segment.length > 0)
    .map((segment) => {
      if (/^\s+$/.test(segment)) {
        return { text: segment, lookupWord: "", isKeyVocab: false };
      }
      const lookupWord = extractLookupWord(segment);
      const isKeyVocab = Boolean(lookupWord && highlightWords.has(lookupWord));
      return { text: segment, lookupWord, isKeyVocab };
    });
}

export function parseGeminiReadingPassageJson(
  rawText: string,
  fallbackLevel: StarterLevel,
  idSeed?: string
): ReadingPassage | null {
  try {
    const cleaned = stripJsonCodeFences(rawText);
    const parsed = JSON.parse(cleaned) as Record<string, unknown>;
    if (!parsed || typeof parsed !== "object") return null;

    const title = cleanString(parsed.title, 110);
    const category = cleanString(parsed.category, 60) || "Bacaan Kustom AI";
    const readingGoal = cleanString(parsed.readingGoal, 240);
    const indonesianSummary = cleanString(parsed.indonesianSummary, 500);
    if (!title || !readingGoal || !indonesianSummary) return null;

    const textParagraphs = Array.isArray(parsed.textParagraphs)
      ? parsed.textParagraphs
          .map((p) => cleanString(p, 950))
          .filter((p) => p.length > 0)
          .slice(0, 5)
      : [];
    if (textParagraphs.length < 2) return null;

    const keyVocabulary: ReadingVocabularyNote[] = [];
    const seenVocab = new Set<string>();
    if (Array.isArray(parsed.keyVocabulary)) {
      for (const item of parsed.keyVocabulary) {
        if (!item || typeof item !== "object") continue;
        const rec = item as Record<string, unknown>;
        const word = cleanString(rec.word, 60);
        const meaning = cleanString(rec.meaning, 140);
        if (!word || !meaning) continue;
        const key = word.toLowerCase();
        if (seenVocab.has(key)) continue;
        seenVocab.add(key);

        const example = cleanString(rec.example, 220);
        const exampleTranslation = cleanString(rec.exampleTranslation, 220);
        keyVocabulary.push({
          word,
          meaning,
          partOfSpeech: parsePartOfSpeech(rec.partOfSpeech),
          ...(example ? { example } : {}),
          ...(exampleTranslation ? { exampleTranslation } : {}),
        });
        if (keyVocabulary.length >= 5) break;
      }
    }
    if (keyVocabulary.length < 2) return null;

    const questions: ReadingQuestion[] = [];
    if (Array.isArray(parsed.questions)) {
      parsed.questions.forEach((item, idx) => {
        if (questions.length >= 4 || !item || typeof item !== "object") return;
        const rec = item as Record<string, unknown>;
        const question = cleanString(rec.question, 220);
        const explanation = cleanString(rec.explanation, 280);
        const rawOptions = Array.isArray(rec.options)
          ? rec.options
              .map((opt) => cleanString(opt, 150))
              .filter(Boolean)
              .slice(0, 4)
          : [];
        const rawCorrect = Number(rec.correctIndex);

        if (
          !question ||
          !explanation ||
          rawOptions.length < 3 ||
          !Number.isInteger(rawCorrect) ||
          rawCorrect < 0 ||
          rawCorrect >= rawOptions.length
        ) {
          return;
        }

        const skillTag = parseSkillTag(rec.skillTag);
        questions.push({
          id: `ai-rq-${idx + 1}`,
          question,
          options: rawOptions,
          correctIndex: rawCorrect,
          explanation,
          ...(skillTag ? { skillTag } : {}),
        });
      });
    }
    if (questions.length < 2) return null;

    const level = normalizeCefrLevel(parsed.level, fallbackLevel) as StarterLevel;
    const rawMinutes = Number(parsed.estimatedMinutes);
    const estimatedMinutes = Number.isFinite(rawMinutes)
      ? Math.max(5, Math.min(20, Math.round(rawMinutes)))
      : 8;
    const readingTip = cleanString(parsed.readingTip, 260);

    const id = idSeed
      ? `ai-read-${idSeed}`
      : `ai-read-${Date.now().toString(36)}-${Math.random()
          .toString(36)
          .slice(2, 7)}`;

    return {
      id,
      order: 0,
      title,
      category,
      level,
      estimatedMinutes,
      isAi: true,
      readingGoal,
      ...(readingTip ? { readingTip } : {}),
      textParagraphs,
      indonesianSummary,
      keyVocabulary,
      questions,
    };
  } catch {
    return null;
  }
}
