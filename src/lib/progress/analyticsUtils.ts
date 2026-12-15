import type { LearningProgressState } from "../../types/learning";
import { getTotalMinutesAllTime } from "../storage/learningStorage.ts";

export interface AnalyticsOverview {
  totalMinutesAllTime: number;
  totalQuizzes: number;
  averageQuizPct: number | null;
  activeDaysAllTime: number;
  writingDraftsCount: number;
}

const UPPERCASE_TOKENS = new Set([
  "toefl",
  "cefr",
  "a1",
  "a2",
  "b1",
  "b2",
  "c1",
  "c2",
]);

/**
 * Resolves a human-friendly topic label for stored quiz attempts,
 * preferring an explicitly looked-up title and otherwise formatting the slug cleanly.
 */
export function formatQuizTopicTitle(
  lessonId: string,
  resolvedTitle?: string
): string {
  if (resolvedTitle && resolvedTitle.trim().length > 0) {
    return resolvedTitle.trim();
  }

  const trimmed = lessonId.trim();
  if (!trimmed) return "Latihan Kuis";

  if (trimmed === "toefl-simulation") {
    return "Simulasi TOEFL";
  }

  const words = trimmed
    .split(/[-_]+/)
    .filter(Boolean)
    .map((token) => {
      const lower = token.toLowerCase();
      if (lower === "pre") return "Pre";
      if (UPPERCASE_TOKENS.has(lower)) return lower.toUpperCase();
      return lower.charAt(0).toUpperCase() + lower.slice(1);
    });

  return words.join(" ").replace(/\bPre A1\b/g, "Pre-A1");
}

/**
 * Computes non-duplicated all-time evaluation metrics for Dashboard Analytics tab.
 */
export function computeAnalyticsOverview(
  state: LearningProgressState
): AnalyticsOverview {
  const totalMinutesAllTime = getTotalMinutesAllTime(state);
  const totalQuizzes = state.quizAttempts.length;

  const averageQuizPct =
    totalQuizzes > 0
      ? Math.round(
          state.quizAttempts.reduce(
            (sum, attempt) =>
              sum + (attempt.score / Math.max(1, attempt.totalQuestions)) * 100,
            0
          ) / totalQuizzes
        )
      : null;

  const activeDaysAllTime = new Set(
    state.activities.map((entry) => entry.dateKey)
  ).size;

  return {
    totalMinutesAllTime,
    totalQuizzes,
    averageQuizPct,
    activeDaysAllTime,
    writingDraftsCount: state.writingDrafts.length,
  };
}
