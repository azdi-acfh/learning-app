import { PLACEMENT_QUESTION_BANK } from "../../data/learning/placementQuestionBank.ts";
import type { PlacementQuestion, StarterLevel } from "../../types/learning";
import { normalizeCefrLevel, stripJsonCodeFences } from "../ai/geminiClient.ts";

export type { PlacementQuestion };

export const PLACEMENT_CEFR_ORDER: readonly StarterLevel[] = [
  "Pre-A1",
  "A1",
  "A2",
  "B1",
  "B2",
  "C1",
  "C2",
];

export const PLACEMENT_TEST_QUESTIONS: readonly PlacementQuestion[] =
  PLACEMENT_QUESTION_BANK;

export const QUESTIONS_PER_PLACEMENT_LEVEL = 2;

export interface BuildPlacementSessionOptions {
  bank?: readonly PlacementQuestion[];
  seenQuestionIds?: readonly string[];
  perLevelCount?: number;
  shuffleOptions?: boolean;
  randomFn?: () => number;
}

export interface PlacementSessionResult {
  questions: PlacementQuestion[];
  usedBankIds: string[];
  exhaustedBank: boolean;
}

export function shuffleWithRandom<T>(
  items: readonly T[],
  randomFn: () => number = Math.random
): T[] {
  const copy = [...items];
  for (let i = copy.length - 1; i > 0; i -= 1) {
    const raw = randomFn();
    const bounded = Number.isFinite(raw) ? Math.min(0.999999999, Math.max(0, raw)) : 0;
    const j = Math.floor(bounded * (i + 1));
    const tmp = copy[i];
    copy[i] = copy[j];
    copy[j] = tmp;
  }
  return copy;
}

/**
 * Shuffles the 4 options of a placement question while preserving the true correctIndex.
 */
export function shuffleQuestionOptions(
  question: PlacementQuestion,
  randomFn: () => number = Math.random
): PlacementQuestion {
  const indexed = question.options.map((text, idx) => ({
    text,
    isCorrect: idx === question.correctIndex,
  }));
  const shuffled = shuffleWithRandom(indexed, randomFn);
  const newCorrectIndex = shuffled.findIndex((item) => item.isCorrect);

  return {
    ...question,
    options: shuffled.map((item) => item.text),
    correctIndex: newCorrectIndex >= 0 ? newCorrectIndex : 0,
  };
}

/**
 * Builds a balanced 14-question diagnostic session (2 per CEFR level Pre-A1..C2),
 * prioritizing unseen questions from the 140-question curated bank and shuffling A-D options.
 */
export function buildPlacementSession(
  options: BuildPlacementSessionOptions = {}
): PlacementSessionResult {
  const bank = options.bank ?? PLACEMENT_QUESTION_BANK;
  const seenSet = new Set(options.seenQuestionIds ?? []);
  const perLevel = Math.max(
    1,
    options.perLevelCount ?? QUESTIONS_PER_PLACEMENT_LEVEL
  );
  const shouldShuffleOptions = options.shuffleOptions ?? true;
  const randomFn = options.randomFn ?? Math.random;

  const selectedQuestions: PlacementQuestion[] = [];
  const usedBankIds: string[] = [];
  let exhaustedBank = false;

  for (const level of PLACEMENT_CEFR_ORDER) {
    const band = bank.filter((q) => q.level === level);
    const unseen = shuffleWithRandom(
      band.filter((q) => !seenSet.has(q.id)),
      randomFn
    );
    const seen = shuffleWithRandom(
      band.filter((q) => seenSet.has(q.id)),
      randomFn
    );

    const picks: PlacementQuestion[] = [...unseen.slice(0, perLevel)];
    if (picks.length < perLevel) {
      exhaustedBank = true;
      const needed = perLevel - picks.length;
      picks.push(...seen.slice(0, needed));
    }

    for (const q of picks) {
      usedBankIds.push(q.id);
      selectedQuestions.push(
        shouldShuffleOptions ? shuffleQuestionOptions(q, randomFn) : { ...q }
      );
    }
  }

  return {
    questions: selectedQuestions,
    usedBankIds,
    exhaustedBank,
  };
}

export interface CompletedSentencePart {
  text: string;
  isAnswer: boolean;
}

/**
 * Splits a prompt containing one or more `___` blanks and interleaves the
 * corresponding correct option parts (splitting `"part1 / part2"` on multi-blank items).
 */
export function buildCompletedSentenceParts(
  prompt: string,
  correctOption: string
): CompletedSentencePart[] {
  const segments = prompt.split("___");
  const blankCount = segments.length - 1;
  if (blankCount <= 0) {
    return [{ text: prompt, isAnswer: false }];
  }

  const splitAnswers =
    blankCount >= 2 && correctOption.includes(" / ")
      ? correctOption.split(" / ").map((part) => part.trim())
      : null;

  const parts: CompletedSentencePart[] = [];
  for (let i = 0; i < segments.length; i += 1) {
    if (segments[i].length > 0) {
      parts.push({ text: segments[i], isAnswer: false });
    }
    if (i < blankCount) {
      const answerText =
        splitAnswers && splitAnswers.length === blankCount
          ? splitAnswers[i]
          : correctOption;
      parts.push({ text: answerText, isAnswer: true });
    }
  }

  return parts;
}

export interface ParsedGeminiPlacementSession {
  questions: PlacementQuestion[];
  aiCount: number;
  patchedCount: number;
}

/**
 * Validates raw Gemini JSON output for a 14-question CEFR placement test.
 * Ensures each CEFR level has exact `perLevelCount` slots by auto-patching any
 * missing/malformed slots from the curated 140-question bank.
 */
export function parseGeminiPlacementQuestionsJson(
  rawText: string,
  options: {
    bank?: readonly PlacementQuestion[];
    seenQuestionIds?: readonly string[];
    randomFn?: () => number;
    batchTag?: string;
  } = {}
): ParsedGeminiPlacementSession | null {
  const cleaned = stripJsonCodeFences(rawText);
  let parsedJson: unknown;
  try {
    parsedJson = JSON.parse(cleaned);
  } catch {
    return null;
  }

  if (
    !parsedJson ||
    typeof parsedJson !== "object" ||
    !Array.isArray((parsedJson as { questions?: unknown }).questions)
  ) {
    return null;
  }

  const rawList = (parsedJson as { questions: unknown[] }).questions;
  const randomFn = options.randomFn ?? Math.random;
  const batchTag =
    options.batchTag ??
    `${Date.now().toString(36)}-${Math.floor(randomFn() * 10000).toString(36)}`;

  const byLevel = new Map<StarterLevel, PlacementQuestion[]>();
  for (const level of PLACEMENT_CEFR_ORDER) {
    byLevel.set(level, []);
  }

  const seenPrompts = new Set<string>();
  let totalValidAi = 0;

  for (let i = 0; i < rawList.length; i += 1) {
    const item = rawList[i];
    if (!item || typeof item !== "object") continue;
    const obj = item as Record<string, unknown>;

    const level = normalizeCefrLevel(obj.level, "Pre-A1");
    if (
      typeof obj.level !== "string" ||
      !PLACEMENT_CEFR_ORDER.includes(obj.level.trim() as StarterLevel)
    ) {
      continue;
    }

    const bucket = byLevel.get(level);
    if (!bucket || bucket.length >= QUESTIONS_PER_PLACEMENT_LEVEL) {
      continue;
    }

    const prompt = typeof obj.prompt === "string" ? obj.prompt.trim() : "";
    const skillFocus =
      typeof obj.skillFocus === "string" ? obj.skillFocus.trim() : "";
    const explanation =
      typeof obj.explanation === "string" ? obj.explanation.trim() : "";
    const rawKeyRule =
      typeof obj.keyRule === "string" ? obj.keyRule.trim().slice(0, 160) : "";
    const rawDistractorNote =
      typeof obj.distractorNote === "string"
        ? obj.distractorNote.trim().slice(0, 360)
        : "";
    const rawTranslation =
      typeof obj.translation === "string"
        ? obj.translation.trim().slice(0, 280)
        : "";

    if (
      prompt.length < 10 ||
      prompt.length > 320 ||
      skillFocus.length < 2 ||
      explanation.length < 10
    ) {
      continue;
    }

    const normalizedPromptKey = prompt.toLowerCase();
    if (seenPrompts.has(normalizedPromptKey)) continue;

    if (!Array.isArray(obj.options)) continue;
    const cleanOptions: string[] = [];
    const seenOptionKeys = new Set<string>();
    for (const opt of obj.options) {
      if (typeof opt !== "string") continue;
      const trimmedOpt = opt.trim();
      const optKey = trimmedOpt.toLowerCase();
      if (!trimmedOpt || seenOptionKeys.has(optKey)) continue;
      seenOptionKeys.add(optKey);
      cleanOptions.push(trimmedOpt);
    }

    if (cleanOptions.length !== 4) continue;

    let correctIndex = -1;
    if (
      typeof obj.correctIndex === "number" &&
      Number.isInteger(obj.correctIndex) &&
      obj.correctIndex >= 0 &&
      obj.correctIndex < 4
    ) {
      correctIndex = obj.correctIndex;
    } else if (typeof obj.correctAnswer === "string") {
      const answerKey = obj.correctAnswer.trim().toLowerCase();
      correctIndex = cleanOptions.findIndex(
        (opt) => opt.toLowerCase() === answerKey
      );
    }

    if (correctIndex < 0 || correctIndex > 3) continue;

    seenPrompts.add(normalizedPromptKey);
    totalValidAi += 1;

    const candidate: PlacementQuestion = {
      id: `ai-pt-${level.toLowerCase()}-${batchTag}-${bucket.length + 1}`,
      level,
      skillFocus: skillFocus.slice(0, 60),
      prompt,
      options: cleanOptions,
      correctIndex,
      explanation,
      ...(rawKeyRule ? { keyRule: rawKeyRule } : {}),
      ...(rawDistractorNote ? { distractorNote: rawDistractorNote } : {}),
      ...(rawTranslation ? { translation: rawTranslation } : {}),
      isAi: true,
    };

    bucket.push(shuffleQuestionOptions(candidate, randomFn));
  }

  // Require at least 6 valid AI questions overall; otherwise let caller fall back cleanly.
  if (totalValidAi < 6) {
    return null;
  }

  const fallbackPool = buildPlacementSession({
    bank: options.bank ?? PLACEMENT_QUESTION_BANK,
    seenQuestionIds: options.seenQuestionIds,
    perLevelCount: QUESTIONS_PER_PLACEMENT_LEVEL,
    shuffleOptions: true,
    randomFn,
  }).questions;

  const finalQuestions: PlacementQuestion[] = [];
  let aiCount = 0;
  let patchedCount = 0;

  for (const level of PLACEMENT_CEFR_ORDER) {
    const aiBucket = byLevel.get(level) ?? [];
    for (const aiQ of aiBucket) {
      finalQuestions.push(aiQ);
      aiCount += 1;
    }

    const missing = QUESTIONS_PER_PLACEMENT_LEVEL - aiBucket.length;
    if (missing > 0) {
      const patches = fallbackPool
        .filter((q) => q.level === level)
        .slice(0, missing);
      for (const patchQ of patches) {
        finalQuestions.push(patchQ);
        patchedCount += 1;
      }
    }
  }

  return {
    questions: finalQuestions,
    aiCount,
    patchedCount,
  };
}

export interface PlacementLevelScore {
  level: StarterLevel;
  correct: number;
  total: number;
  mastered: boolean;
}

export interface PlacementResult {
  recommendedLevel: StarterLevel;
  totalCorrect: number;
  totalQuestions: number;
  percentage: number;
  levelBreakdown: PlacementLevelScore[];
  summaryText: string;
}

export function evaluatePlacementTest(
  questions: readonly PlacementQuestion[],
  answers: Record<string, number>
): PlacementResult {
  let totalCorrect = 0;

  const levelBreakdown: PlacementLevelScore[] = PLACEMENT_CEFR_ORDER.map(
    (level) => {
      const bandQuestions = questions.filter((q) => q.level === level);
      const bandCorrect = bandQuestions.filter(
        (q) => answers[q.id] === q.correctIndex
      ).length;
      totalCorrect += bandCorrect;

      return {
        level,
        correct: bandCorrect,
        total: bandQuestions.length,
        mastered:
          bandQuestions.length > 0 && bandCorrect === bandQuestions.length,
      };
    }
  );

  let recommendedIndex = 0;
  for (let i = 0; i < levelBreakdown.length; i += 1) {
    if (levelBreakdown[i].mastered) {
      recommendedIndex = Math.min(i + 1, PLACEMENT_CEFR_ORDER.length - 1);
    } else {
      recommendedIndex = i;
      break;
    }
  }

  const recommendedLevel = PLACEMENT_CEFR_ORDER[recommendedIndex];
  const totalQuestions = questions.length;
  const percentage =
    totalQuestions > 0 ? Math.round((totalCorrect / totalQuestions) * 100) : 0;

  let summaryText: string;
  if (recommendedLevel === "Pre-A1") {
    summaryText =
      "Fondasi awal (Pre-A1) adalah titik mulai terbaik agar Anda menguasai bunyi huruf, kelas kata, dan Nominal Sentence tanpa celah.";
  } else if (recommendedLevel === "C2" && totalCorrect === totalQuestions) {
    summaryText =
      "Hasil diagnostik sempurna! Anda menguasai struktur dari dasar hingga wacana akademik lanjutan dan siap langsung mengasah presisi level C2.";
  } else {
    summaryText = `Anda telah menguasai level di bawah ${recommendedLevel} dengan baik. Level ${recommendedLevel} adalah titik paling efektif agar belajar terasa menantang namun tetap terstruktur.`;
  }

  return {
    recommendedLevel,
    totalCorrect,
    totalQuestions,
    percentage,
    levelBreakdown,
    summaryText,
  };
}
