import type {
  LearningProgramTrack,
  LessonPracticeStage,
  LessonQuickCheck,
  LessonQuickCheckType,
  StarterLevel,
} from "../../types/learning";
import { stripJsonCodeFences } from "../ai/geminiClient.ts";
import { evaluateAnswerMatch } from "../storage/learningStorage.ts";

export interface LearningProgramMeta {
  id: LearningProgramTrack;
  code: string;
  title: string;
  levelRange: string;
  description: string;
  levels: StarterLevel[];
}

export const LEARNING_PROGRAMS: readonly LearningProgramMeta[] = [
  {
    id: "basic_foundation",
    code: "Program 1",
    title: "Basic Foundation",
    levelRange: "Pre-A1 — A1",
    description:
      "Pondasi pelafalan, Parts of Speech (PANCA-VIP), Nominal vs Verbal Sentence, dan core tenses dasar ala Kampung Inggris Pare.",
    levels: ["Pre-A1", "A1"],
  },
  {
    id: "fluency_applied",
    code: "Program 2",
    title: "Fluency & Applied English",
    levelRange: "A2 — B1",
    description:
      "Komunikasi aktif, storytelling, workplace English, serta grammar terapan untuk percakapan lancar.",
    levels: ["A2", "B1"],
  },
  {
    id: "mastery_academic",
    code: "Program 3",
    title: "Mastery & Academic",
    levelRange: "B2 — C2",
    description:
      "Wacana akademik, argumentasi persuasif, presisi kosakata, dan struktur kalimat tingkat lanjut.",
    levels: ["B2", "C1", "C2"],
  },
];

export function getProgramForLevel(level: StarterLevel): LearningProgramMeta {
  return (
    LEARNING_PROGRAMS.find((program) => program.levels.includes(level)) ??
    LEARNING_PROGRAMS[0]
  );
}

export function getPracticeStageLabel(
  stage?: LessonPracticeStage,
  type?: LessonQuickCheckType
): string {
  if (stage === "production" || type === "fill_blank") {
    return "Tahap 2 • Produksi Kalimat";
  }
  if (stage === "error_spotting" || type === "error_correction") {
    return "Tahap 3 • Cek Kesalahan";
  }
  return "Tahap 1 • Pemahaman Konsep";
}

export function isLessonCheckAnswered(
  item: LessonQuickCheck,
  answer: number | string | undefined
): boolean {
  const checkType = item.type ?? "multiple_choice";
  if (checkType === "fill_blank") {
    return typeof answer === "string" && answer.trim().length > 0;
  }
  return typeof answer === "number" && Number.isInteger(answer) && answer >= 0;
}

export function evaluateLessonCheck(
  item: LessonQuickCheck,
  answer: number | string | undefined
): boolean {
  const checkType = item.type ?? "multiple_choice";
  if (checkType === "fill_blank") {
    if (typeof answer !== "string") return false;
    const cleaned = answer.trim().replace(/[.!?]+$/g, "");
    if (!cleaned) return false;
    return evaluateAnswerMatch(cleaned, item.acceptedAnswers ?? []);
  }
  return typeof answer === "number" && answer === item.correctIndex;
}

export interface LessonPracticeScoreSummary {
  answeredCount: number;
  correctCount: number;
  totalCount: number;
  percentage: number;
  passThresholdPct: number;
  allAnswered: boolean;
  passed: boolean;
}

export function calculateLessonPracticeScore(
  items: readonly LessonQuickCheck[],
  answers: Record<string, number | string>
): LessonPracticeScoreSummary {
  const totalCount = items.length;
  let answeredCount = 0;
  let correctCount = 0;

  for (const item of items) {
    const answer = answers[item.id];
    if (isLessonCheckAnswered(item, answer)) {
      answeredCount += 1;
      if (evaluateLessonCheck(item, answer)) {
        correctCount += 1;
      }
    }
  }

  const percentage =
    totalCount > 0 ? Math.round((correctCount / totalCount) * 100) : 100;
  const passThresholdPct = totalCount >= 4 ? 70 : 0;
  const allAnswered = totalCount > 0 ? answeredCount === totalCount : true;
  const passed =
    allAnswered && (passThresholdPct === 0 || percentage >= passThresholdPct);

  return {
    answeredCount,
    correctCount,
    totalCount,
    percentage,
    passThresholdPct,
    allAnswered,
    passed,
  };
}

function shuffleWithRandom<T>(
  items: readonly T[],
  randomFn: () => number = Math.random
): T[] {
  const copy = [...items];
  for (let i = copy.length - 1; i > 0; i -= 1) {
    const raw = randomFn();
    const bounded = Number.isFinite(raw)
      ? Math.min(0.999999999, Math.max(0, raw))
      : 0;
    const j = Math.floor(bounded * (i + 1));
    const tmp = copy[i];
    copy[i] = copy[j];
    copy[j] = tmp;
  }
  return copy;
}

function inferPracticeStage(item: LessonQuickCheck): LessonPracticeStage {
  if (item.stage) return item.stage;
  if (item.type === "fill_blank") return "production";
  if (item.type === "error_correction") return "error_spotting";
  return "concept";
}

function shuffleSingleCheckOptions(
  item: LessonQuickCheck,
  randomFn: () => number = Math.random
): LessonQuickCheck {
  const checkType = item.type ?? "multiple_choice";
  if (
    checkType === "fill_blank" ||
    !Array.isArray(item.options) ||
    item.options.length < 2 ||
    typeof item.correctIndex !== "number"
  ) {
    return { ...item };
  }

  const indexed = item.options.map((text, idx) => ({
    text,
    isCorrect: idx === item.correctIndex,
  }));
  const shuffled = shuffleWithRandom(indexed, randomFn);
  const newCorrectIndex = shuffled.findIndex((entry) => entry.isCorrect);

  return {
    ...item,
    options: shuffled.map((entry) => entry.text),
    correctIndex: newCorrectIndex >= 0 ? newCorrectIndex : 0,
  };
}

/**
 * Preserves Stage 1 -> Stage 2 -> Stage 3 ordering while shuffling item order
 * inside each stage and option order on multiple-choice/error-correction items.
 */
export function shuffleLessonQuickChecks(
  items: readonly LessonQuickCheck[],
  randomFn: () => number = Math.random
): LessonQuickCheck[] {
  const concept: LessonQuickCheck[] = [];
  const production: LessonQuickCheck[] = [];
  const errorSpotting: LessonQuickCheck[] = [];

  for (const item of items) {
    const stage = inferPracticeStage(item);
    if (stage === "production") {
      production.push(item);
    } else if (stage === "error_spotting") {
      errorSpotting.push(item);
    } else {
      concept.push(item);
    }
  }

  return [
    ...shuffleWithRandom(concept, randomFn),
    ...shuffleWithRandom(production, randomFn),
    ...shuffleWithRandom(errorSpotting, randomFn),
  ].map((item) => shuffleSingleCheckOptions(item, randomFn));
}

export interface ParsedGeminiLessonPracticeResult {
  questions: LessonQuickCheck[];
  aiCount: number;
  patchedCount: number;
}

const TARGET_CONCEPT_COUNT = 3;
const TARGET_PRODUCTION_COUNT = 3;
const TARGET_ERROR_COUNT = 2;
const MIN_VALID_AI_QUESTIONS = 4;

/**
 * Validates raw Gemini JSON output for an 8-question tiered lesson practice set
 * (3 concept MC + 3 production fill_blank + 2 error_spotting correction).
 * Auto-patches any missing slots from shuffled `fallbackItems`.
 */
export function parseGeminiLessonPracticeJson(
  rawText: string,
  options: {
    lessonId: string;
    fallbackItems?: readonly LessonQuickCheck[];
    randomFn?: () => number;
    batchTag?: string;
  }
): ParsedGeminiLessonPracticeResult | null {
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
  const safeLessonSlug = options.lessonId
    .toLowerCase()
    .replace(/[^a-z0-9-]+/g, "-")
    .slice(0, 32);

  const buckets: Record<LessonPracticeStage, LessonQuickCheck[]> = {
    concept: [],
    production: [],
    error_spotting: [],
  };
  const seenQuestions = new Set<string>();
  let aiIndex = 0;

  for (const rawItem of rawList) {
    if (!rawItem || typeof rawItem !== "object") continue;
    const obj = rawItem as Record<string, unknown>;

    const rawType = typeof obj.type === "string" ? obj.type.trim().toLowerCase() : "";
    const type: LessonQuickCheckType | null =
      rawType === "multiple_choice" ||
      rawType === "fill_blank" ||
      rawType === "error_correction"
        ? rawType
        : null;
    if (!type) continue;

    const rawStage = typeof obj.stage === "string" ? obj.stage.trim().toLowerCase() : "";
    const stage: LessonPracticeStage =
      rawStage === "production" || type === "fill_blank"
        ? "production"
        : rawStage === "error_spotting" || type === "error_correction"
        ? "error_spotting"
        : "concept";

    const cap =
      stage === "concept"
        ? TARGET_CONCEPT_COUNT
        : stage === "production"
        ? TARGET_PRODUCTION_COUNT
        : TARGET_ERROR_COUNT;
    if (buckets[stage].length >= cap) continue;

    const question =
      typeof obj.question === "string" ? obj.question.trim().slice(0, 360) : "";
    const explanation =
      typeof obj.explanation === "string"
        ? obj.explanation.trim().slice(0, 500)
        : "";
    if (question.length < 10 || explanation.length < 20) continue;

    const normPrompt = question.toLowerCase().replace(/\s+/g, " ");
    if (seenQuestions.has(normPrompt)) continue;

    if (type === "fill_blank") {
      if (!Array.isArray(obj.acceptedAnswers)) continue;
      const acceptedAnswers = obj.acceptedAnswers
        .filter((ans): ans is string => typeof ans === "string")
        .map((ans) => ans.trim().slice(0, 80))
        .filter(Boolean);
      const uniqueAnswers = Array.from(
        new Map(acceptedAnswers.map((a) => [a.toLowerCase(), a])).values()
      ).slice(0, 6);
      if (uniqueAnswers.length === 0) continue;

      const hint =
        typeof obj.hint === "string" && obj.hint.trim().length >= 4
          ? obj.hint.trim().slice(0, 180)
          : undefined;

      aiIndex += 1;
      seenQuestions.add(normPrompt);
      buckets[stage].push({
        id: `ai-qc-${safeLessonSlug}-${batchTag}-${aiIndex}`,
        type: "fill_blank",
        stage: "production",
        question,
        acceptedAnswers: uniqueAnswers,
        ...(hint ? { hint } : {}),
        explanation,
        isAi: true,
      });
      continue;
    }

    if (!Array.isArray(obj.options)) continue;
    const rawOptions = obj.options
      .filter((opt): opt is string => typeof opt === "string")
      .map((opt) => opt.trim().slice(0, 160))
      .filter(Boolean);
    const uniqueOptions = Array.from(
      new Map(rawOptions.map((o) => [o.toLowerCase(), o])).values()
    );
    if (uniqueOptions.length < 3 || uniqueOptions.length > 4) continue;

    const correctAnswer =
      typeof obj.correctAnswer === "string" ? obj.correctAnswer.trim() : "";
    let correctIndex = uniqueOptions.findIndex((o) => o === correctAnswer);
    if (correctIndex < 0 && correctAnswer) {
      correctIndex = uniqueOptions.findIndex(
        (o) => o.toLowerCase() === correctAnswer.toLowerCase()
      );
    }
    if (correctIndex < 0) continue;

    aiIndex += 1;
    seenQuestions.add(normPrompt);
    buckets[stage].push(
      shuffleSingleCheckOptions(
        {
          id: `ai-qc-${safeLessonSlug}-${batchTag}-${aiIndex}`,
          type,
          stage,
          question,
          options: uniqueOptions,
          correctIndex,
          explanation,
          isAi: true,
        },
        randomFn
      )
    );
  }

  const totalAiValid =
    buckets.concept.length +
    buckets.production.length +
    buckets.error_spotting.length;
  if (totalAiValid < MIN_VALID_AI_QUESTIONS) {
    return null;
  }

  const fallbackShuffled = options.fallbackItems
    ? shuffleLessonQuickChecks(options.fallbackItems, randomFn)
    : [];
  let patchedCount = 0;

  const fillStage = (stage: LessonPracticeStage, target: number) => {
    if (buckets[stage].length >= target) return;
    const candidates = fallbackShuffled.filter(
      (item) =>
        inferPracticeStage(item) === stage &&
        !seenQuestions.has(item.question.toLowerCase().replace(/\s+/g, " "))
    );
    for (const candidate of candidates) {
      if (buckets[stage].length >= target) break;
      buckets[stage].push(candidate);
      seenQuestions.add(candidate.question.toLowerCase().replace(/\s+/g, " "));
      patchedCount += 1;
    }
  };

  fillStage("concept", TARGET_CONCEPT_COUNT);
  fillStage("production", TARGET_PRODUCTION_COUNT);
  fillStage("error_spotting", TARGET_ERROR_COUNT);

  const questions = [
    ...buckets.concept.slice(0, TARGET_CONCEPT_COUNT),
    ...buckets.production.slice(0, TARGET_PRODUCTION_COUNT),
    ...buckets.error_spotting.slice(0, TARGET_ERROR_COUNT),
  ];

  return {
    questions,
    aiCount: totalAiValid,
    patchedCount,
  };
}
