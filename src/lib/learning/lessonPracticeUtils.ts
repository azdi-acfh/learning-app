import type {
  LearningProgramTrack,
  LessonPracticeStage,
  LessonQuickCheck,
  LessonQuickCheckType,
  StarterLevel,
} from "../../types/learning";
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
