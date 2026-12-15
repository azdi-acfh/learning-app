import { describe, it } from "node:test";
import assert from "node:assert/strict";
import {
  computeSkillChartScaleMax,
  summarizeSkillChartStats,
} from "./skillChartUtils.ts";
import type { SkillId } from "../../types/learning";
import type { SkillComputedStats } from "../storage/learningStorage";

describe("skillChartUtils", () => {
  it("computes clean multiples of 10 for scale ceiling", () => {
    assert.equal(computeSkillChartScaleMax([0, 0, 18], 30), 30);
    assert.equal(computeSkillChartScaleMax([0, 31, 10], 30), 40);
    assert.equal(computeSkillChartScaleMax([0, 60], 60), 60);
    assert.equal(computeSkillChartScaleMax([64], 60), 70);
  });

  it("summarizes totals and active skill counts honestly", () => {
    const empty: SkillComputedStats = {
      totalMinutes: 0,
      sessionsCount: 0,
      completedLessonsCount: 0,
      quizCount: 0,
    };
    const map: Record<SkillId, SkillComputedStats> = {
      speaking: { ...empty },
      writing: { ...empty },
      listening: { ...empty },
      vocabulary: { ...empty },
      grammar: {
        totalMinutes: 18,
        sessionsCount: 2,
        completedLessonsCount: 1,
        quizCount: 2,
      },
      reading: { ...empty },
      pronunciation: { ...empty },
    };

    const summary = summarizeSkillChartStats(map);
    assert.equal(summary.totalMinutes, 18);
    assert.equal(summary.totalSessions, 2);
    assert.equal(summary.activeSkillCount, 1);
    assert.equal(summary.topSkillId, "grammar");
  });
});
