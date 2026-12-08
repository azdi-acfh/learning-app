import { describe, it } from "node:test";
import assert from "node:assert/strict";
import {
  LEARNING_STORAGE_KEY,
  applyOnboardingProfile,
  clearLearningProgress,
  completeLessonProgress,
  createDefaultProgressState,
  deleteCustomVocabulary,
  deleteWritingDraft,
  evaluateAnswerMatch,
  getLessonStatus,
  getSkillStatsMap,
  getTodayCompletedPlanItemIds,
  getTodayDateKey,
  getTodayMinutes,
  getTopicQuizSummary,
  loadLearningProgress,
  recordDailyPlanActivity,
  recordQuizAttempt,
  recordSkillPractice,
  recordVocabularyPractice,
  removeActivityEntry,
  saveCustomVocabulary,
  saveLearningProgress,
  saveWritingDraft,
  setVocabularyMastery,
  startLessonProgress,
  updateDailyTargetMinutes,
  updateLearnerProfile,
  type StorageLike,
} from "./learningStorage.ts";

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
});
