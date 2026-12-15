import { describe, it } from "node:test";
import assert from "node:assert/strict";
import {
  computeAnalyticsOverview,
  formatQuizTopicTitle,
} from "./analyticsUtils.ts";
import {
  createDefaultProgressState,
  recordDailyPlanActivity,
  recordQuizAttempt,
  saveWritingDraft,
} from "../storage/learningStorage.ts";

describe("analyticsUtils", () => {
  it("formats quiz topic titles cleanly with resolved titles and fallback slugs", () => {
    assert.equal(
      formatQuizTopicTitle("pre-a1-to-be", "Simple Present: To Be"),
      "Simple Present: To Be"
    );
    assert.equal(
      formatQuizTopicTitle("toefl-simulation"),
      "Simulasi TOEFL"
    );
    assert.equal(
      formatQuizTopicTitle("a1-nouns-articles-numbers"),
      "A1 Nouns Articles Numbers"
    );
    assert.equal(
      formatQuizTopicTitle("pre-a1-pronouns"),
      "Pre-A1 Pronouns"
    );
  });

  it("computes non-duplicated all-time analytics metrics accurately", () => {
    let state = createDefaultProgressState("2026-12-01T00:00:00.000Z");
    const emptyOverview = computeAnalyticsOverview(state);
    assert.equal(emptyOverview.totalMinutesAllTime, 0);
    assert.equal(emptyOverview.totalQuizzes, 0);
    assert.equal(emptyOverview.averageQuizPct, null);
    assert.equal(emptyOverview.activeDaysAllTime, 0);
    assert.equal(emptyOverview.writingDraftsCount, 0);

    const day1 = new Date(2026, 11, 8, 9, 0, 0);
    const day2 = new Date(2026, 11, 9, 10, 0, 0);

    state = recordDailyPlanActivity(
      state,
      { id: "daily-vocab", title: "Vocab", skill: "vocabulary", defaultMinutes: 5 },
      day1
    );
    state = recordQuizAttempt(
      state,
      {
        lessonId: "toefl-simulation",
        skill: "grammar",
        title: "Simulasi TOEFL",
        score: 4,
        totalQuestions: 5,
        durationMinutes: 10,
      },
      day2
    );
    state = recordQuizAttempt(
      state,
      {
        lessonId: "reading-1",
        skill: "reading",
        title: "Reading",
        score: 3,
        totalQuestions: 5,
        durationMinutes: 8,
      },
      day2
    );
    state = saveWritingDraft(
      state,
      {
        taskId: "writing-1",
        title: "Daily Routine",
        content: "I wake up at 6 AM every morning.",
      },
      day2
    );

    const overview = computeAnalyticsOverview(state);
    assert.equal(overview.totalMinutesAllTime, 23);
    assert.equal(overview.totalQuizzes, 2);
    assert.equal(overview.averageQuizPct, 70);
    assert.equal(overview.activeDaysAllTime, 2);
    assert.equal(overview.writingDraftsCount, 1);
  });
});
