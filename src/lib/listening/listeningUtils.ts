import type {
  ListeningDictationItem,
  ListeningExercise,
  ListeningQuestion,
  ListeningTranscriptLine,
  ListeningVocabularyNote,
  StarterLevel,
  VocabularyItem,
} from "../../types/learning";
import {
  normalizeCefrLevel,
  stripJsonCodeFences,
} from "../ai/geminiClient.ts";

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

function cleanString(value: unknown, maxLength: number): string {
  if (typeof value !== "string") return "";
  return value.replace(/\s+/g, " ").trim().slice(0, maxLength);
}

export function normalizeDictationText(text: string): string {
  return text
    .toLowerCase()
    .replace(/[^a-z0-9'\s]/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

export function evaluateDictationAnswer(
  userInput: string,
  acceptedAnswers: readonly string[]
): boolean {
  const normalizedUser = normalizeDictationText(userInput);
  if (!normalizedUser) return false;
  return acceptedAnswers.some(
    (answer) => normalizeDictationText(answer) === normalizedUser
  );
}

export function evaluateDictationSet(
  items: readonly ListeningDictationItem[],
  answers: Record<string, string>
): {
  score: number;
  total: number;
  percentage: number;
  resultsById: Record<string, boolean>;
} {
  const resultsById: Record<string, boolean> = {};
  let score = 0;

  for (const item of items) {
    const isCorrect = evaluateDictationAnswer(
      answers[item.id] ?? "",
      item.acceptedAnswers
    );
    resultsById[item.id] = isCorrect;
    if (isCorrect) score += 1;
  }

  const total = items.length;
  const percentage = total > 0 ? Math.round((score / total) * 100) : 0;

  return { score, total, percentage, resultsById };
}

export interface DictationWordToken {
  expected: string;
  matched: boolean;
}

export interface FullSentenceDictationResult {
  accuracyPct: number;
  matchedWords: number;
  totalWords: number;
  isPassing: boolean;
  tokens: DictationWordToken[];
  extraWords: string[];
}

export function evaluateFullSentenceDictation(
  userInput: string,
  expectedSentence: string
): FullSentenceDictationResult {
  const displayTokens: { raw: string; normalized: string }[] = expectedSentence
    .trim()
    .split(/\s+/)
    .map((raw) => ({
      raw,
      normalized: normalizeDictationText(raw),
    }))
    .filter((entry) => entry.normalized.length > 0);

  const normalizedUserText = normalizeDictationText(userInput);
  const userWords = normalizedUserText ? normalizedUserText.split(" ") : [];

  const n = displayTokens.length;
  const m = userWords.length;

  // Classic 2D DP LCS alignment so skipping 1 word preserves trailing alignment
  const dp: number[][] = Array.from({ length: n + 1 }, () =>
    Array<number>(m + 1).fill(0)
  );

  for (let i = 1; i <= n; i += 1) {
    for (let j = 1; j <= m; j += 1) {
      if (displayTokens[i - 1].normalized === userWords[j - 1]) {
        dp[i][j] = dp[i - 1][j - 1] + 1;
      } else {
        dp[i][j] = Math.max(dp[i - 1][j], dp[i][j - 1]);
      }
    }
  }

  const matchedExpected = new Set<number>();
  const matchedUser = new Set<number>();
  let i = n;
  let j = m;
  while (i > 0 && j > 0) {
    if (displayTokens[i - 1].normalized === userWords[j - 1]) {
      matchedExpected.add(i - 1);
      matchedUser.add(j - 1);
      i -= 1;
      j -= 1;
    } else if (dp[i - 1][j] >= dp[i][j - 1]) {
      i -= 1;
    } else {
      j -= 1;
    }
  }

  const tokens: DictationWordToken[] = displayTokens.map((entry, idx) => ({
    expected: entry.raw,
    matched: matchedExpected.has(idx),
  }));

  const extraWords = userWords.filter((_, idx) => !matchedUser.has(idx));
  const matchedWords = matchedExpected.size;
  const totalWords = n;
  const accuracyPct =
    totalWords > 0 ? Math.round((matchedWords / totalWords) * 100) : 0;

  return {
    accuracyPct,
    matchedWords,
    totalWords,
    isPassing: accuracyPct >= 80,
    tokens,
    extraWords,
  };
}

export function evaluateFullDictationSet(
  lines: readonly { english: string }[],
  answers: Record<number, string>
): {
  averageAccuracyPct: number;
  passedCount: number;
  total: number;
  resultsByIndex: Record<number, FullSentenceDictationResult>;
} {
  const resultsByIndex: Record<number, FullSentenceDictationResult> = {};
  let sumPct = 0;
  let passedCount = 0;

  lines.forEach((line, idx) => {
    const result = evaluateFullSentenceDictation(
      answers[idx] ?? "",
      line.english
    );
    resultsByIndex[idx] = result;
    sumPct += result.accuracyPct;
    if (result.isPassing) passedCount += 1;
  });

  const total = lines.length;
  const averageAccuracyPct = total > 0 ? Math.round(sumPct / total) : 0;

  return { averageAccuracyPct, passedCount, total, resultsByIndex };
}

function parsePartOfSpeech(raw: unknown): VocabularyItem["partOfSpeech"] {
  if (typeof raw === "string") {
    const lower = raw.trim().toLowerCase() as VocabularyItem["partOfSpeech"];
    if (VALID_POS.has(lower)) return lower;
  }
  return "expression";
}

export function parseGeminiListeningExerciseJson(
  rawText: string,
  fallbackLevel: StarterLevel,
  idSeed?: string
): ListeningExercise | null {
  try {
    const cleaned = stripJsonCodeFences(rawText);
    const parsed = JSON.parse(cleaned) as Record<string, unknown>;
    if (!parsed || typeof parsed !== "object") return null;

    const title = cleanString(parsed.title, 100);
    const objective = cleanString(parsed.objective, 260);
    if (!title || !objective) return null;

    const transcript: ListeningTranscriptLine[] = [];
    if (Array.isArray(parsed.transcript)) {
      for (const item of parsed.transcript) {
        if (!item || typeof item !== "object") continue;
        const rec = item as Record<string, unknown>;
        const english = cleanString(rec.english, 320);
        const indonesian = cleanString(rec.indonesian, 320);
        if (!english || !indonesian) continue;
        const speaker = cleanString(rec.speaker, 40);
        transcript.push(
          speaker ? { speaker, english, indonesian } : { english, indonesian }
        );
        if (transcript.length >= 6) break;
      }
    }
    if (transcript.length < 2) return null;

    const questions: ListeningQuestion[] = [];
    if (Array.isArray(parsed.questions)) {
      parsed.questions.forEach((item, idx) => {
        if (questions.length >= 4 || !item || typeof item !== "object") return;
        const rec = item as Record<string, unknown>;
        const question = cleanString(rec.question, 220);
        const explanation = cleanString(rec.explanation, 260);
        const rawOptions = Array.isArray(rec.options)
          ? rec.options
              .map((opt) => cleanString(opt, 140))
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

        questions.push({
          id: `ai-lq-${idx + 1}`,
          question,
          options: rawOptions,
          correctIndex: rawCorrect,
          explanation,
        });
      });
    }
    if (questions.length < 2) return null;

    const dictationBlanks: ListeningDictationItem[] = [];
    if (Array.isArray(parsed.dictationBlanks)) {
      parsed.dictationBlanks.forEach((item, idx) => {
        if (dictationBlanks.length >= 3 || !item || typeof item !== "object") {
          return;
        }
        const rec = item as Record<string, unknown>;
        const rawLineIdx = Number(rec.lineIndex);
        const lineIndex =
          Number.isInteger(rawLineIdx) &&
          rawLineIdx >= 0 &&
          rawLineIdx < transcript.length
            ? rawLineIdx
            : 0;
        const sentenceWithBlank = cleanString(rec.sentenceWithBlank, 280);
        const explanation = cleanString(rec.explanation, 240);
        const hint = cleanString(rec.hint, 140);
        const acceptedAnswers = Array.isArray(rec.acceptedAnswers)
          ? rec.acceptedAnswers
              .map((ans) => cleanString(ans, 60))
              .filter(Boolean)
              .slice(0, 4)
          : [];

        if (
          !sentenceWithBlank ||
          !explanation ||
          acceptedAnswers.length === 0
        ) {
          return;
        }

        dictationBlanks.push({
          id: `ai-ld-${idx + 1}`,
          lineIndex,
          sentenceWithBlank,
          acceptedAnswers,
          ...(hint ? { hint } : {}),
          explanation,
        });
      });
    }

    const keyVocabulary: ListeningVocabularyNote[] = [];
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

        const example = cleanString(rec.example, 200);
        const exampleTranslation = cleanString(rec.exampleTranslation, 200);

        keyVocabulary.push({
          word,
          meaning,
          partOfSpeech: parsePartOfSpeech(rec.partOfSpeech),
          ...(example ? { example } : {}),
          ...(exampleTranslation ? { exampleTranslation } : {}),
        });
        if (keyVocabulary.length >= 4) break;
      }
    }

    const level = normalizeCefrLevel(parsed.level, fallbackLevel) as StarterLevel;
    const rawMinutes = Number(parsed.estimatedMinutes);
    const estimatedMinutes = Number.isFinite(rawMinutes)
      ? Math.max(5, Math.min(15, Math.round(rawMinutes)))
      : 7;
    const listeningTip = cleanString(parsed.listeningTip, 260);

    const id = idSeed
      ? `ai-listen-${idSeed}`
      : `ai-listen-${Date.now().toString(36)}-${Math.random()
          .toString(36)
          .slice(2, 7)}`;

    return {
      id,
      order: 0,
      title,
      level,
      estimatedMinutes,
      isAi: true,
      objective,
      ...(listeningTip ? { listeningTip } : {}),
      transcript,
      questions,
      ...(dictationBlanks.length > 0 ? { dictationBlanks } : {}),
      ...(keyVocabulary.length > 0 ? { keyVocabulary } : {}),
    };
  } catch {
    return null;
  }
}
