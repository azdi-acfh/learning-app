import { describe, it } from "node:test";
import assert from "node:assert/strict";
import {
  buildLast7DaysConsistency,
  pickRecommendedFocusSkill,
} from "./momentumUtils.ts";
import type { ActivityEntry, SkillId } from "../../types/learning";
import type { SkillComputedStats } from "../storage/learningStorage";

describe("momentumUtils", () => {
  it("computes accurate 7-day consistency, active days, and consecutive streak", () => {
    const refDate = new Date(2026, 11, 9, 10, 0, 0); // 2026-12-09 (Wed)
    const activities: ActivityEntry[] = [
      {
        id: "a1",
        title: "Grammar",
        skill: "grammar",
        durationMinutes: 20,
        source: "quiz",
        dateKey: "2026-12-09",
        recordedAt: "2026-12-09T02:00:00.000Z",
      },
      {
        id: "a2",
        title: "Speaking",
        skill: "speaking",
        durationMinutes: 15,
        source: "daily_plan",
        dateKey: "2026-12-09",
        recordedAt: "2026-12-09T03:00:00.000Z",
      },
      {
        id: "a3",
        title: "Listening",
        skill: "listening",
        durationMinutes: 10,
        source: "daily_plan",
        dateKey: "2026-12-08",
        recordedAt: "2026-12-08T03:00:00.000Z",
      },
      {
        id: "a4",
        title: "Reading",
        skill: "reading",
        durationMinutes: 12,
        source: "lesson",
        dateKey: "2026-12-05",
        recordedAt: "2026-12-05T03:00:00.000Z",
      },
    ];

    const summary = buildLast7DaysConsistency(activities, 30, refDate);
    assert.equal(summary.days.length, 7);
    assert.equal(summary.days[6].dateKey, "2026-12-09");
    assert.equal(summary.days[6].isToday, true);
    assert.equal(summary.days[6].minutes, 35);
    assert.equal(summary.days[6].reachedTarget, true);
    assert.equal(summary.days[5].minutes, 10);
    assert.equal(summary.days[5].reachedTarget, false);
    assert.equal(summary.activeDaysCount, 3);
    assert.equal(summary.currentStreakDays, 2);
    assert.equal(summary.totalMinutes, 57);
  });

  it("recommends untouched priority skills with lowest total minutes first", () => {
    const empty: SkillComputedStats = {
      totalMinutes: 0,
      sessionsCount: 0,
      completedLessonsCount: 0,
      quizCount: 0,
    };
    const stats: Record<SkillId, SkillComputedStats> = {
      speaking: { ...empty, totalMinutes: 14 },
      writing: { ...empty, totalMinutes: 0 },
      listening: { ...empty, totalMinutes: 6 },
      vocabulary: { ...empty, totalMinutes: 0 },
      grammar: { ...empty, totalMinutes: 18 },
      reading: { ...empty, totalMinutes: 0 },
      pronunciation: { ...empty, totalMinutes: 0 },
    };

    const pick1 = pickRecommendedFocusSkill(stats, new Set<SkillId>(["grammar"]));
    assert.equal(pick1.skillId, "writing");
    assert.equal(pick1.isPriority, true);

    const pick2 = pickRecommendedFocusSkill(
      stats,
      new Set<SkillId>(["speaking", "writing", "listening"])
    );
    assert.equal(pick2.skillId, "vocabulary");
    assert.equal(pick2.isPriority, false);
  });
});
