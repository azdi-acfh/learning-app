import type { ActivityEntry, SkillId } from "../../types/learning";
import {
  getTodayDateKey,
  type SkillComputedStats,
} from "../storage/learningStorage.ts";

export const ID_WEEKDAYS = [
  "Min",
  "Sen",
  "Sel",
  "Rab",
  "Kam",
  "Jum",
  "Sab",
] as const;

export const PRIORITY_SKILL_IDS: readonly SkillId[] = [
  "speaking",
  "writing",
  "listening",
];

export const SUPPORTING_SKILL_IDS: readonly SkillId[] = [
  "vocabulary",
  "grammar",
  "reading",
  "pronunciation",
];

export interface DailyConsistencyDay {
  dateKey: string;
  dayLabel: string;
  minutes: number;
  isToday: boolean;
  reachedTarget: boolean;
}

export interface Last7DaysConsistencySummary {
  days: DailyConsistencyDay[];
  activeDaysCount: number;
  currentStreakDays: number;
  totalMinutes: number;
}

export interface RecommendedFocusSkill {
  skillId: SkillId;
  isPriority: boolean;
  totalMinutes: number;
  reason: string;
}

/**
 * Builds an honest 7-day local consistency calendar ending on `referenceDate`,
 * derived strictly from real logged `ActivityEntry` items.
 */
export function buildLast7DaysConsistency(
  activities: readonly ActivityEntry[],
  dailyTargetMinutes: number,
  referenceDate: Date = new Date()
): Last7DaysConsistencySummary {
  const safeTarget = Math.max(1, Math.round(dailyTargetMinutes));
  const minutesByDate = new Map<string, number>();

  for (const entry of activities) {
    minutesByDate.set(
      entry.dateKey,
      (minutesByDate.get(entry.dateKey) ?? 0) + entry.durationMinutes
    );
  }

  const days: DailyConsistencyDay[] = [];
  let activeDaysCount = 0;
  let totalMinutes = 0;

  for (let offset = 6; offset >= 0; offset -= 1) {
    const d = new Date(
      referenceDate.getFullYear(),
      referenceDate.getMonth(),
      referenceDate.getDate() - offset
    );
    const dateKey = getTodayDateKey(d);
    const minutes = minutesByDate.get(dateKey) ?? 0;
    if (minutes > 0) activeDaysCount += 1;
    totalMinutes += minutes;

    days.push({
      dateKey,
      dayLabel: ID_WEEKDAYS[d.getDay()],
      minutes,
      isToday: offset === 0,
      reachedTarget: minutes >= safeTarget,
    });
  }

  // Count consecutive active days ending today (from full activity history)
  let currentStreakDays = 0;
  for (let offset = 0; offset < 365; offset += 1) {
    const d = new Date(
      referenceDate.getFullYear(),
      referenceDate.getMonth(),
      referenceDate.getDate() - offset
    );
    const key = getTodayDateKey(d);
    if ((minutesByDate.get(key) ?? 0) > 0) {
      currentStreakDays += 1;
    } else {
      break;
    }
  }

  return {
    days,
    activeDaysCount,
    currentStreakDays,
    totalMinutes,
  };
}

/**
 * Picks the single most impactful next skill to practice today,
 * prioritizing untouched primary skills (Speaking, Writing, Listening) first.
 */
export function pickRecommendedFocusSkill(
  skillStats: Record<SkillId, SkillComputedStats>,
  todayActiveSkills: ReadonlySet<SkillId>
): RecommendedFocusSkill {
  const pickLowest = (candidates: readonly SkillId[]): SkillId => {
    return candidates.reduce((best, id) =>
      skillStats[id].totalMinutes < skillStats[best].totalMinutes ? id : best
    );
  };

  const untouchedPriority = PRIORITY_SKILL_IDS.filter(
    (id) => !todayActiveSkills.has(id)
  );
  if (untouchedPriority.length > 0) {
    const skillId = pickLowest(untouchedPriority);
    const mins = skillStats[skillId].totalMinutes;
    return {
      skillId,
      isPriority: true,
      totalMinutes: mins,
      reason:
        mins === 0
          ? "Termasuk 3 skill prioritas utama dan belum pernah dilatih — cocok untuk sesi singkat hari ini."
          : "Termasuk skill prioritas utama yang belum dilatih hari ini agar kemampuan aktif tetap seimbang.",
    };
  }

  const untouchedSupporting = SUPPORTING_SKILL_IDS.filter(
    (id) => !todayActiveSkills.has(id)
  );
  if (untouchedSupporting.length > 0) {
    const skillId = pickLowest(untouchedSupporting);
    const mins = skillStats[skillId].totalMinutes;
    return {
      skillId,
      isPriority: false,
      totalMinutes: mins,
      reason:
        mins === 0
          ? "Ketiga skill prioritas sudah dilatih hari ini! Perkuat fondasi dengan sesi singkat ini."
          : "Lengkapi keseimbangan belajar hari ini dengan melatih fondasi bahasa berikut.",
    };
  }

  const allSkills = [...PRIORITY_SKILL_IDS, ...SUPPORTING_SKILL_IDS];
  const skillId = pickLowest(allSkills);
  const mins = skillStats[skillId].totalMinutes;
  return {
    skillId,
    isPriority: PRIORITY_SKILL_IDS.includes(skillId),
    totalMinutes: mins,
    reason:
      "Semua 7 skill sudah tersentuh hari ini! Anda bisa menambah penguatan di skill dengan durasi terkecil.",
  };
}
