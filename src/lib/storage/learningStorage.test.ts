import { describe, it } from "node:test";
import assert from "node:assert/strict";
import {
  LEARNING_STORAGE_KEY,
  MAX_STORED_ACTIVITIES,
  applyOnboardingProfile,
  buildScaledDailyPlan,
  clearLearningProgress,
  clearLessonPracticeDraft,
  clearTodayActivities,
  completeLessonProgress,
  createDefaultProgressState,
  deleteCustomVocabulary,
  deleteWritingDraft,
  evaluateAnswerMatch,
  getLessonStatus,
  getNextRecommendedLesson,
  getSkillStatsMap,
  getTodayCompletedPlanItemIds,
  getTodayDateKey,
  getTodayMinutes,
  getTodayPlanItemCounts,
  getTodaySkillBreakdown,
  getTotalMinutesAllTime,
  getTopicQuizSummary,
  loadLearningProgress,
  recordDailyPlanActivity,
  recordQuizAttempt,
  recordSkillPractice,
  recordVocabularyPractice,
  removeActivityEntry,
  saveCustomVocabulary,
  saveLearningProgress,
  saveLessonPracticeDraft,
  saveWritingDraft,
  setActiveMissionReturn,
  setVocabularyMastery,
  startLessonProgress,
  undoLatestDailyPlanActivity,
  updateDailyTargetMinutes,
  updateLearnerProfile,
  updateStartingLevel,
  validateAndNormalizeState,
  type StorageLike,
} from "./learningStorage.ts";
import type { LessonItem } from "../../types/learning";

function createMemoryStorage(initial: Record<string, string> = {}): StorageLike {
  const store = new Map<string, string>(Object.entries(initial));
  return {
    getItem(key: string) {
      return store.get(key) ?? null;
    },
    setItem(key: string, value: string) {
      store.set(key, value);
    },
    removeItem(key: string) {
      store.delete(key);
    },
  };
}

describe("learningStorage", () => {
  it("returns default state when storage is empty", () => {
    const storage = createMemoryStorage();
    const result = loadLearningProgress(storage);

    assert.equal(result.hasStoredData, false);
    assert.equal(result.recoveredFromInvalidData, false);
    assert.equal(result.state.profile.onboardingCompleted, false);
    assert.equal(result.state.profile.startingLevel, "Pre-A1");
    assert.equal(result.state.profile.dailyTargetMinutes, 30);
    assert.deepEqual(result.state.inProgressLessonIds, []);
  });

  it("recovers safely when stored JSON is corrupted", () => {
    const storage = createMemoryStorage({
      [LEARNING_STORAGE_KEY]: "{not-valid-json",
    });
    const result = loadLearningProgress(storage);

    assert.equal(result.hasStoredData, false);
    assert.equal(result.recoveredFromInvalidData, true);
    assert.equal(result.state.profile.onboardingCompleted, false);
  });

  it("recovers safely when stored schema version is incompatible", () => {
    const storage = createMemoryStorage({
      [LEARNING_STORAGE_KEY]: JSON.stringify({
        version: 99,
        profile: { name: "Legacy" },
      }),
    });
    const result = loadLearningProgress(storage);

    assert.equal(result.hasStoredData, false);
    assert.equal(result.recoveredFromInvalidData, true);
    assert.equal(result.state.profile.name, "");
  });

  it("loads Sprint 2 stored state cleanly without inProgressLessonIds field", () => {
    const storage = createMemoryStorage({
      [LEARNING_STORAGE_KEY]: JSON.stringify({
        version: 1,
        profile: {
          name: "Sari",
          startingLevel: "Pre-A1",
          dailyTargetMinutes: 30,
          onboardingCompleted: true,
          createdAt: "2026-12-02T00:00:00.000Z",
          updatedAt: "2026-12-02T00:00:00.000Z",
        },
        completedLessonIds: ["lesson-1"],
        lastVisitedPath: "/dashboard",
        quizAttempts: [],
        vocabularyStatus: {},
        writingDrafts: [],
        activities: [],
      }),
    });

    const result = loadLearningProgress(storage);
    assert.equal(result.hasStoredData, true);
    assert.equal(result.recoveredFromInvalidData, false);
    assert.equal(result.state.profile.name, "Sari");
    assert.deepEqual(result.state.inProgressLessonIds, []);
  });

  it("persists onboarding, daily target updates, and activity logs across reload", () => {
    const storage = createMemoryStorage();
    let state = createDefaultProgressState("2026-12-02T00:00:00.000Z");

    state = applyOnboardingProfile(
      state,
      { name: "  Budi ", startingLevel: "Pre-A1", dailyTargetMinutes: 45 },
      "2026-12-02T01:00:00.000Z"
    );
    state = updateDailyTargetMinutes(state, 30, "2026-12-02T01:05:00.000Z");

    const now = new Date(2026, 11, 2, 10, 30, 0);
    const todayKey = getTodayDateKey(now);
    state = recordDailyPlanActivity(
      state,
      {
        id: "daily-vocab",
        title: "Vocabulary review",
        skill: "vocabulary",
        defaultMinutes: 5,
      },
      now
    );

    const saved = saveLearningProgress(state, storage);
    assert.equal(saved, true);

    const reloaded = loadLearningProgress(storage);
    assert.equal(reloaded.hasStoredData, true);
    assert.equal(reloaded.recoveredFromInvalidData, false);
    assert.equal(reloaded.state.profile.name, "Budi");
    assert.equal(reloaded.state.profile.onboardingCompleted, true);
    assert.equal(reloaded.state.profile.dailyTargetMinutes, 30);
    assert.equal(getTodayMinutes(reloaded.state, todayKey), 5);
    assert.equal(
      getTodayCompletedPlanItemIds(reloaded.state, todayKey).has("daily-vocab"),
      true
    );

    const stats = getSkillStatsMap(reloaded.state);
    assert.equal(stats.vocabulary.totalMinutes, 5);
    assert.equal(stats.vocabulary.sessionsCount, 1);
    assert.equal(stats.speaking.totalMinutes, 0);

    const removedId = reloaded.state.activities[0].id;
    const afterUndo = removeActivityEntry(reloaded.state, removedId);
    assert.equal(getTodayMinutes(afterUndo, todayKey), 0);

    const cleared = clearLearningProgress(storage);
    assert.equal(cleared.profile.onboardingCompleted, false);
    assert.equal(loadLearningProgress(storage).hasStoredData, false);
  });

  it("handles lesson status transitions and prerequisite unlocking", () => {
    const lesson1 = {
      id: "pre-a1-1",
      title: "Lesson 1",
      skill: "vocabulary" as const,
      estimatedMinutes: 10,
      prerequisiteIds: [],
    };
    const lesson2 = {
      id: "pre-a1-2",
      title: "Lesson 2",
      skill: "speaking" as const,
      estimatedMinutes: 12,
      prerequisiteIds: ["pre-a1-1"],
    };

    let state = createDefaultProgressState("2026-12-02T00:00:00.000Z");
    assert.equal(getLessonStatus(lesson1, state), "available");
    assert.equal(getLessonStatus(lesson2, state), "locked");

    state = startLessonProgress(state, lesson1.id);
    assert.equal(getLessonStatus(lesson1, state), "in_progress");
    assert.equal(state.lastActiveLessonId, lesson1.id);

    const now = new Date(2026, 11, 2, 14, 0, 0);
    state = completeLessonProgress(state, lesson1, now);
    assert.equal(getLessonStatus(lesson1, state), "completed");
    assert.equal(getLessonStatus(lesson2, state), "available");
    assert.equal(state.inProgressLessonIds.includes(lesson1.id), false);
    assert.equal(getTodayMinutes(state, getTodayDateKey(now)), 10);

    // Completing the same lesson again does not duplicate activity minutes
    state = completeLessonProgress(state, lesson1, now);
    assert.equal(getTodayMinutes(state, getTodayDateKey(now)), 10);
  });

  it("tracks vocabulary mastery status and practice sessions", () => {
    let state = createDefaultProgressState("2026-12-02T00:00:00.000Z");

    state = setVocabularyMastery(state, "vocab-hello", "learning");
    assert.equal(state.vocabularyStatus["vocab-hello"], "learning");

    state = setVocabularyMastery(state, "vocab-hello", "mastered");
    assert.equal(state.vocabularyStatus["vocab-hello"], "mastered");

    state = setVocabularyMastery(state, "vocab-hello", "unseen");
    assert.equal(state.vocabularyStatus["vocab-hello"], undefined);

    const now = new Date(2026, 11, 2, 14, 15, 0);
    state = recordVocabularyPractice(state, "Flashcard review (5 kata)", 5, now);
    assert.equal(getTodayMinutes(state, getTodayDateKey(now)), 5);
    assert.equal(getSkillStatsMap(state).vocabulary.sessionsCount, 1);
  });

  it("evaluates answers and records quiz attempts with best score summary", () => {
    assert.equal(evaluateAnswerMatch("  Welcome ", ["welcome"]), true);
    assert.equal(evaluateAnswerMatch("wrong", ["welcome"]), false);
    assert.equal(evaluateAnswerMatch("   ", ["welcome"]), false);

    let state = createDefaultProgressState("2026-12-02T00:00:00.000Z");
    const now = new Date(2026, 11, 4, 18, 0, 0);

    state = recordQuizAttempt(
      state,
      {
        lessonId: "to-be",
        skill: "grammar",
        title: "Kuis Grammar: To Be",
        score: 2,
        totalQuestions: 3,
        durationMinutes: 12,
        path: "/grammar/to-be",
      },
      now
    );

    state = recordQuizAttempt(
      state,
      {
        lessonId: "to-be",
        skill: "grammar",
        title: "Kuis Grammar: To Be",
        score: 3,
        totalQuestions: 3,
        durationMinutes: 10,
        path: "/grammar/to-be",
      },
      now
    );

    const summary = getTopicQuizSummary(state.quizAttempts, "to-be");
    assert.ok(summary);
    assert.equal(summary.attemptsCount, 2);
    assert.equal(summary.bestScore, 3);
    assert.equal(summary.bestScoreTotal, 3);
    assert.equal(summary.bestPercentage, 100);
    assert.equal(summary.latestScore, 3);
    assert.equal(summary.totalQuestions, 3);
    assert.equal(getSkillStatsMap(state).grammar.quizCount, 2);
    assert.equal(getTodayMinutes(state, getTodayDateKey(now)), 22);

    // Verify dynamic question counts (e.g. 9/10 -> 4/5) never produce impossible 9/5 fractions
    state = recordQuizAttempt(
      state,
      {
        lessonId: "basic-adjectives",
        skill: "grammar",
        title: "Kuis Grammar: Basic Adjectives",
        score: 9,
        totalQuestions: 10,
        durationMinutes: 10,
      },
      now
    );
    state = recordQuizAttempt(
      state,
      {
        lessonId: "basic-adjectives",
        skill: "grammar",
        title: "Kuis Grammar: Basic Adjectives",
        score: 4,
        totalQuestions: 5,
        durationMinutes: 5,
      },
      now
    );
    const mixedSummary = getTopicQuizSummary(
      state.quizAttempts,
      "basic-adjectives"
    );
    assert.ok(mixedSummary);
    assert.equal(mixedSummary.bestPercentage, 90);
    assert.equal(mixedSummary.bestScore, 9);
    assert.equal(mixedSummary.bestScoreTotal, 10);
    assert.equal(mixedSummary.latestScore, 4);
    assert.equal(mixedSummary.totalQuestions, 5);
  });

  it("saves, revises, and deletes writing drafts cleanly", () => {
    let state = createDefaultProgressState("2026-12-02T00:00:00.000Z");
    const now = new Date(2026, 11, 4, 19, 0, 0);

    state = saveWritingDraft(
      state,
      {
        taskId: "writing-3-simple-sentences",
        title: "3. Menulis Kalimat Sederhana",
        content: "My name is Adi. I live in Bandung.",
        logPractice: true,
        durationMinutes: 8,
      },
      now
    );

    assert.equal(state.writingDrafts.length, 1);
    assert.equal(getTodayMinutes(state, getTodayDateKey(now)), 8);

    const draftId = state.writingDrafts[0].id;
    state = saveWritingDraft(
      state,
      {
        id: draftId,
        taskId: "writing-3-simple-sentences",
        title: "3. Menulis Kalimat Sederhana",
        content: "My name is Adi. I live in Bandung. I like coffee.",
        logPractice: false,
      },
      now
    );

    assert.equal(state.writingDrafts.length, 1);
    assert.equal(
      state.writingDrafts[0].content,
      "My name is Adi. I live in Bandung. I like coffee."
    );
    assert.equal(getTodayMinutes(state, getTodayDateKey(now)), 8);

    state = deleteWritingDraft(state, draftId);
    assert.equal(state.writingDrafts.length, 0);
  });

  it("logs speaking/pronunciation practice and updates learner profile", () => {
    let state = createDefaultProgressState("2026-12-02T00:00:00.000Z");
    const now = new Date(2026, 11, 4, 19, 10, 0);

    state = updateLearnerProfile(state, {
      name: "  Dina  ",
      startingLevel: "C1",
      dailyTargetMinutes: 45,
    });
    assert.equal(state.profile.name, "Dina");
    assert.equal(state.profile.startingLevel, "C1");
    assert.equal(state.profile.dailyTargetMinutes, 45);

    state = recordSkillPractice(
      state,
      {
        skill: "speaking",
        title: "Speaking: Self-Introduction",
        durationMinutes: 7,
        path: "/speaking",
      },
      now
    );

    assert.equal(getSkillStatsMap(state).speaking.totalMinutes, 7);
    assert.equal(getSkillStatsMap(state).speaking.sessionsCount, 1);
  });

  it("saves, deduplicates, and deletes custom vocabulary items", () => {
    let state = createDefaultProgressState("2026-12-02T00:00:00.000Z");

    state = saveCustomVocabulary(state, {
      word: "serendipity",
      partOfSpeech: "noun",
      indonesianMeaning: "keberuntungan tak terduga",
      pronunciationHint: "/ˌsɛrənˈdɪpɪti/",
      exampleSentence: "Meeting my mentor was pure serendipity.",
      exampleTranslation: "Bertemu mentor saya adalah keberuntungan tak terduga.",
      level: "C1",
    });

    assert.equal(state.customVocabulary.length, 1);
    const savedId = state.customVocabulary[0].id;
    assert.equal(state.vocabularyStatus[savedId], "learning");

    // Saving the same word case-insensitively updates rather than duplicating
    state = saveCustomVocabulary(state, {
      word: "Serendipity",
      partOfSpeech: "noun",
      indonesianMeaning: "kebetulan yang menyenangkan",
      pronunciationHint: "/ˌsɛrənˈdɪpɪti/",
      exampleSentence: "Meeting my mentor was pure serendipity.",
      exampleTranslation: "Bertemu mentor saya adalah kebetulan yang menyenangkan.",
      level: "C1",
    });

    assert.equal(state.customVocabulary.length, 1);
    assert.equal(
      state.customVocabulary[0].indonesianMeaning,
      "kebetulan yang menyenangkan"
    );

    state = deleteCustomVocabulary(state, savedId);
    assert.equal(state.customVocabulary.length, 0);
    assert.equal(state.vocabularyStatus[savedId], undefined);
  });

  it("archives overflowed activity totals beyond 100 entries and computes completedLessonsCount", () => {
    let state = createDefaultProgressState("2026-12-02T00:00:00.000Z");
    const now = new Date(2026, 11, 5, 10, 0, 0);

    for (let i = 0; i < MAX_STORED_ACTIVITIES + 5; i += 1) {
      state = recordSkillPractice(
        state,
        {
          skill: "listening",
          title: `Listening #${i + 1}`,
          durationMinutes: 4,
        },
        now
      );
    }

    assert.equal(state.activities.length, MAX_STORED_ACTIVITIES);
    assert.equal(getTotalMinutesAllTime(state), (MAX_STORED_ACTIVITIES + 5) * 4);

    const normalized = validateAndNormalizeState(JSON.parse(JSON.stringify(state)));
    assert.equal(normalized.valid, true);
    assert.equal(
      getTotalMinutesAllTime(normalized.state),
      (MAX_STORED_ACTIVITIES + 5) * 4
    );

    state = completeLessonProgress(
      state,
      {
        id: "lesson-grammar-1",
        title: "To Be",
        skill: "grammar",
        estimatedMinutes: 10,
      },
      now
    );

    const stats = getSkillStatsMap(state, [
      { id: "lesson-grammar-1", skill: "grammar" },
      { id: "lesson-grammar-2", skill: "grammar" },
    ]);
    assert.equal(stats.listening.sessionsCount, MAX_STORED_ACTIVITIES + 5);
    assert.equal(stats.listening.totalMinutes, (MAX_STORED_ACTIVITIES + 5) * 4);
    assert.equal(stats.grammar.completedLessonsCount, 1);
  });

  it("counts and undoes latest daily plan entries safely for today only", () => {
    let state = createDefaultProgressState("2026-12-02T00:00:00.000Z");
    const yesterday = new Date(2026, 11, 7, 10, 0, 0);
    const today = new Date(2026, 11, 8, 9, 0, 0);
    const todayKey = getTodayDateKey(today);

    const vocabItem = {
      id: "daily-vocab",
      title: "Vocabulary review",
      skill: "vocabulary" as const,
      defaultMinutes: 5,
    };

    state = recordDailyPlanActivity(state, vocabItem, yesterday);
    state = recordDailyPlanActivity(state, vocabItem, today);
    state = recordDailyPlanActivity(state, vocabItem, today);

    assert.deepEqual(getTodayPlanItemCounts(state, todayKey), {
      "daily-vocab": 2,
    });
    assert.equal(getTodayMinutes(state, todayKey), 10);

    // First undo removes one of today's entries (2 -> 1)
    state = undoLatestDailyPlanActivity(state, "daily-vocab", todayKey);
    assert.deepEqual(getTodayPlanItemCounts(state, todayKey), {
      "daily-vocab": 1,
    });
    assert.equal(getTodayMinutes(state, todayKey), 5);

    // Second undo removes the remaining entry for today (1 -> 0)
    state = undoLatestDailyPlanActivity(state, "daily-vocab", todayKey);
    assert.deepEqual(getTodayPlanItemCounts(state, todayKey), {});
    assert.equal(getTodayMinutes(state, todayKey), 0);

    // Third undo is a no-op and keeps yesterday's entry intact
    state = undoLatestDailyPlanActivity(state, "daily-vocab", todayKey);
    assert.equal(state.activities.length, 1);
    assert.equal(state.activities[0].dateKey, getTodayDateKey(yesterday));
  });

  it("scales daily plan durations proportionally to match target minutes", () => {
    const baseTemplate = [
      { id: "daily-vocab", title: "Vocabulary", skill: "vocabulary" as const, defaultMinutes: 5, description: "", href: "/vocabulary" },
      { id: "daily-grammar", title: "Grammar", skill: "grammar" as const, defaultMinutes: 7, description: "", href: "/grammar" },
      { id: "daily-listening", title: "Listening", skill: "listening" as const, defaultMinutes: 6, description: "", href: "/listening" },
      { id: "daily-speaking", title: "Speaking", skill: "speaking" as const, defaultMinutes: 7, description: "", href: "/speaking" },
      { id: "daily-writing", title: "Writing", skill: "writing" as const, defaultMinutes: 5, description: "", href: "/writing" },
    ];

    for (const target of [15, 30, 45, 60]) {
      const scaled = buildScaledDailyPlan(baseTemplate, target);
      const sum = scaled.reduce((acc, item) => acc + item.defaultMinutes, 0);
      assert.equal(sum, target);
      assert.ok(scaled.every((item) => item.defaultMinutes >= 1));
    }

    assert.deepEqual(
      buildScaledDailyPlan(baseTemplate, 15).map((i) => i.defaultMinutes),
      [2, 4, 3, 4, 2]
    );
    assert.deepEqual(
      buildScaledDailyPlan(baseTemplate, 60).map((i) => i.defaultMinutes),
      [10, 14, 12, 14, 10]
    );
  });

  it("separates auto module minutes from manual daily_plan logs and keeps quiz logs safe on undo", () => {
    let state = createDefaultProgressState("2026-12-02T00:00:00.000Z");
    const today = new Date(2026, 11, 9, 9, 0, 0);
    const todayKey = getTodayDateKey(today);

    state = recordQuizAttempt(
      state,
      {
        lessonId: "alphabet-basic-expressions",
        skill: "grammar",
        title: "Kuis Grammar",
        score: 5,
        totalQuestions: 5,
        durationMinutes: 8,
      },
      today
    );

    const breakdownAfterQuiz = getTodaySkillBreakdown(state, todayKey);
    assert.equal(breakdownAfterQuiz.grammar.autoMinutes, 8);
    assert.equal(breakdownAfterQuiz.grammar.manualMinutes, 0);
    assert.equal(breakdownAfterQuiz.grammar.manualCount, 0);

    // Undo on daily-grammar must NOT delete the quiz activity
    state = undoLatestDailyPlanActivity(state, "daily-grammar", todayKey);
    assert.equal(state.activities.length, 1);
    assert.equal(getTodaySkillBreakdown(state, todayKey).grammar.autoMinutes, 8);

    // Add manual daily plan entry on top, then undo removes only manual
    state = recordDailyPlanActivity(
      state,
      { id: "daily-grammar", title: "Grammar", skill: "grammar", defaultMinutes: 4 },
      today
    );
    assert.equal(getTodaySkillBreakdown(state, todayKey).grammar.totalMinutes, 12);
    assert.equal(getTodaySkillBreakdown(state, todayKey).grammar.manualCount, 1);

    state = undoLatestDailyPlanActivity(state, "daily-grammar", todayKey);
    assert.equal(getTodaySkillBreakdown(state, todayKey).grammar.totalMinutes, 8);
    assert.equal(getTodaySkillBreakdown(state, todayKey).grammar.manualCount, 0);
    assert.equal(getTodaySkillBreakdown(state, todayKey).grammar.autoMinutes, 8);
  });

  it("clears only today's activities while keeping historical days and lessons", () => {
    let state = createDefaultProgressState("2026-12-01T00:00:00.000Z");
    const yesterday = new Date(2026, 11, 8, 18, 0, 0);
    const today = new Date(2026, 11, 9, 9, 0, 0);
    const todayKey = getTodayDateKey(today);

    state = recordDailyPlanActivity(
      state,
      { id: "daily-vocab", title: "Vocab", skill: "vocabulary", defaultMinutes: 5 },
      yesterday
    );
    state = recordDailyPlanActivity(
      state,
      { id: "daily-vocab", title: "Vocab", skill: "vocabulary", defaultMinutes: 5 },
      today
    );
    state = completeLessonProgress(
      state,
      {
        id: "pre-a1-alphabet-greetings",
        title: "Alphabet & Greetings",
        skill: "speaking",
        estimatedMinutes: 10,
      },
      yesterday
    );

    assert.equal(state.activities.length, 3);
    assert.equal(getTodayMinutes(state, todayKey), 5);

    const cleared = clearTodayActivities(state, todayKey);
    assert.equal(getTodayMinutes(cleared, todayKey), 0);
    assert.equal(cleared.activities.length, 2);
    assert.deepEqual(cleared.completedLessonIds, ["pre-a1-alphabet-greetings"]);
  });

  it("unlocks entry lessons for chosen CEFR level and recommends level-appropriate lessons", () => {
    const makeLesson = (
      id: string,
      order: number,
      level: LessonItem["level"],
      prerequisiteIds: string[]
    ): LessonItem => ({
      id,
      order,
      title: id,
      level,
      skill: "grammar",
      estimatedMinutes: 10,
      description: "",
      learningObjective: "",
      prerequisiteIds,
      sections: [],
      quickChecks: [],
    });

    const sampleLessons: LessonItem[] = [
      makeLesson("pre-a1-alphabet-greetings", 1, "Pre-A1", []),
      makeLesson("pre-a1-to-be", 4, "Pre-A1", ["pre-a1-alphabet-greetings"]),
      makeLesson("a1-nouns-articles-numbers", 5, "A1", ["pre-a1-to-be"]),
      makeLesson("a1-daily-routines", 6, "A1", ["a1-nouns-articles-numbers"]),
      makeLesson("b1-present-perfect", 9, "B1", []),
    ];

    let state = createDefaultProgressState("2026-12-09T00:00:00.000Z");

    // Pre-A1 user: A1 entry stays locked behind Pre-A1
    assert.equal(
      getLessonStatus(sampleLessons[2], state, sampleLessons),
      "locked"
    );
    assert.equal(
      getNextRecommendedLesson(sampleLessons, state)?.id,
      "pre-a1-alphabet-greetings"
    );

    // Switch to A1: A1 entry unlocks, same-level sequential stays locked
    state = updateStartingLevel(state, "A1");
    assert.equal(
      getLessonStatus(sampleLessons[2], state, sampleLessons),
      "available"
    );
    assert.equal(
      getLessonStatus(sampleLessons[3], state, sampleLessons),
      "locked"
    );
    assert.equal(
      getNextRecommendedLesson(sampleLessons, state)?.id,
      "a1-nouns-articles-numbers"
    );

    // Even if Pre-A1 lesson was opened, switching to B1 recommends B1
    state = startLessonProgress(state, "pre-a1-alphabet-greetings");
    state = updateStartingLevel(state, "B1");
    assert.equal(
      getNextRecommendedLesson(sampleLessons, state)?.id,
      "b1-present-perfect"
    );

    // Once B1 is completed, falls back cleanly to earlier unfinished lessons
    state = completeLessonProgress(state, sampleLessons[4]);
    assert.equal(
      getNextRecommendedLesson(sampleLessons, state)?.id,
      "pre-a1-alphabet-greetings"
    );
  });

  it("persists and clears lesson practice drafts and active mission return context", () => {
    let state = createDefaultProgressState("2026-12-22T00:00:00.000Z");

    state = saveLessonPracticeDraft(
      state,
      {
        lessonId: "pre-a1-alphabet-greetings",
        source: "ai_gemini",
        questions: [
          {
            id: "ai-qc-1",
            type: "multiple_choice",
            stage: "concept",
            question: "Which greeting fits at 8 PM?",
            options: ["Good evening", "Good night", "Good morning"],
            correctIndex: 0,
            explanation: "Good evening is used when arriving in the evening.",
            isAi: true,
          },
          {
            id: "ai-qc-2",
            type: "fill_blank",
            stage: "production",
            question: "How do you ___ your name?",
            acceptedAnswers: ["spell"],
            hint: "Means to say each letter.",
            explanation: "Use spell to ask for letters.",
            isAi: true,
          },
        ],
        answers: { "ai-qc-1": 0 },
        draftInputs: { "ai-qc-2": "spe" },
      },
      "2026-12-22T01:00:00.000Z"
    );

    state = setActiveMissionReturn(
      state,
      {
        lessonId: "pre-a1-alphabet-greetings",
        lessonOrder: 1,
        lessonTitle: "Alphabet Sounds, Spelling & Greetings",
        missionLabel: "Review Kosakata Sapaan",
      },
      "2026-12-22T01:01:00.000Z"
    );

    const normalized = validateAndNormalizeState(
      JSON.parse(JSON.stringify(state))
    );
    assert.equal(normalized.valid, true);
    const draft =
      normalized.state.lessonPracticeDrafts?.["pre-a1-alphabet-greetings"];
    assert.ok(draft);
    assert.equal(draft.source, "ai_gemini");
    assert.equal(draft.questions?.length, 2);
    assert.equal(draft.answers["ai-qc-1"], 0);
    assert.equal(draft.draftInputs["ai-qc-2"], "spe");
    assert.equal(
      normalized.state.activeMissionReturn?.lessonId,
      "pre-a1-alphabet-greetings"
    );
    assert.equal(
      normalized.state.activeMissionReturn?.missionLabel,
      "Review Kosakata Sapaan"
    );

    state = clearLessonPracticeDraft(state, "pre-a1-alphabet-greetings");
    state = setActiveMissionReturn(state, null);
    assert.equal(state.lessonPracticeDrafts, undefined);
    assert.equal(state.activeMissionReturn, undefined);
  });
});
