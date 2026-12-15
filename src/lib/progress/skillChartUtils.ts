import type { SkillId } from "../../types/learning";
import type { SkillComputedStats } from "../storage/learningStorage";

export const SKILL_SHORT_LABELS: Record<SkillId, string> = {
  speaking: "Speak",
  writing: "Write",
  listening: "Listen",
  vocabulary: "Vocab",
  grammar: "Gram",
  reading: "Read",
  pronunciation: "Pronun",
};

export interface SkillChartSummary {
  totalMinutes: number;
  totalSessions: number;
  activeSkillCount: number;
  topSkillId: SkillId | null;
}

/**
 * Computes a clean Y-axis ceiling rounded to multiples of 10,
 * always at least `referenceMinutes` so the target line remains visible.
 */
export function computeSkillChartScaleMax(
  minutesList: readonly number[],
  referenceMinutes: number = 30
): number {
  const safeRef = Math.max(10, Math.ceil(referenceMinutes / 10) * 10);
  const highest = minutesList.reduce(
    (max, val) => (Number.isFinite(val) && val > max ? val : max),
    0
  );
  if (highest <= safeRef) return safeRef;
  return Math.ceil(highest / 10) * 10;
}

/**
 * Summarizes real learner totals across all 7 skills.
 */
export function summarizeSkillChartStats(
  skillStats: Record<SkillId, SkillComputedStats>
): SkillChartSummary {
  let totalMinutes = 0;
  let totalSessions = 0;
  let activeSkillCount = 0;
  let topSkillId: SkillId | null = null;
  let topMinutes = 0;

  for (const [skillId, stats] of Object.entries(skillStats) as [
    SkillId,
    SkillComputedStats,
  ][]) {
    totalMinutes += stats.totalMinutes;
    totalSessions += stats.sessionsCount;
    if (
      stats.sessionsCount > 0 ||
      stats.quizCount > 0 ||
      stats.totalMinutes > 0
    ) {
      activeSkillCount += 1;
    }
    if (stats.totalMinutes > topMinutes) {
      topMinutes = stats.totalMinutes;
      topSkillId = skillId;
    }
  }

  return {
    totalMinutes,
    totalSessions,
    activeSkillCount,
    topSkillId,
  };
}
