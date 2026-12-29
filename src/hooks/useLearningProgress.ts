"use client";

import * as React from "react";
import { STARTER_LESSONS } from "@/data/lessons/starterLessons";
import type {
  DailyPlanTemplateItem,
  LearningProgressState,
  LessonItem,
  LessonPracticeDraft,
  LessonReturnContext,
  SkillId,
  StarterLevel,
  VocabularyItem,
  VocabularyMasteryStatus,
} from "@/types/learning";
import {
  LEARNING_STORAGE_KEY,
  applyOnboardingProfile,
  clearLearningProgress,
  clearLessonPracticeDraft,
  clearTodayActivities,
  completeLessonProgress,
  createDefaultProgressState,
  deleteCustomVocabulary,
  deleteWritingDraft,
  getSkillStatsMap,
  getTodayCompletedPlanItemIds,
  getTodayDateKey,
  getTodayMinutes,
  getTodayPlanItemCounts,
  getTodaySkillBreakdown,
  isBrowserStorageAvailable,
  loadLearningProgress,
  recordDailyPlanActivity,
  recordQuizAttempt,
  recordSeenPlacementQuestions,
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
  type LoadLearningProgressResult,
} from "@/lib/storage/learningStorage";

const SERVER_SNAPSHOT: LoadLearningProgressResult = {
  state: createDefaultProgressState("1970-01-01T00:00:00.000Z"),
  hasStoredData: false,
  recoveredFromInvalidData: false,
};

let cachedRawValue: string | null | undefined = undefined;
let cachedSnapshot: LoadLearningProgressResult = SERVER_SNAPSHOT;
const listeners = new Set<() => void>();

function notifyListeners(): void {
  cachedRawValue = undefined;
  for (const listener of listeners) {
    listener();
  }
}

function subscribeToStore(listener: () => void): () => void {
  listeners.add(listener);

  const handleStorageEvent = (event: StorageEvent) => {
    if (event.key === null || event.key === LEARNING_STORAGE_KEY) {
      notifyListeners();
    }
  };

  if (typeof window !== "undefined") {
    window.addEventListener("storage", handleStorageEvent);
  }

  return () => {
    listeners.delete(listener);
    if (typeof window !== "undefined") {
      window.removeEventListener("storage", handleStorageEvent);
    }
  };
}

function getClientSnapshot(): LoadLearningProgressResult {
  if (!isBrowserStorageAvailable()) {
    return SERVER_SNAPSHOT;
  }

  let currentRaw: string | null = null;
  try {
    currentRaw = window.localStorage.getItem(LEARNING_STORAGE_KEY);
  } catch {
    currentRaw = null;
  }

  if (cachedRawValue !== undefined && currentRaw === cachedRawValue) {
    return cachedSnapshot;
  }

  cachedRawValue = currentRaw;
  cachedSnapshot = loadLearningProgress();
  return cachedSnapshot;
}

function getServerSnapshot(): LoadLearningProgressResult {
  return SERVER_SNAPSHOT;
}

const emptySubscribe = () => () => {};

export function useLearningProgress() {
  const isHydrated = React.useSyncExternalStore(
    emptySubscribe,
    () => true,
    () => false
  );

  const snapshot = React.useSyncExternalStore(
    subscribeToStore,
    getClientSnapshot,
    getServerSnapshot
  );

  const [storageError, setStorageError] = React.useState<string | null>(null);

  const persist = React.useCallback((nextState: LearningProgressState) => {
    const saved = saveLearningProgress(nextState);
    if (!saved) {
      setStorageError(
        "Perubahan tidak dapat disimpan ke localStorage browser. Periksa pengaturan privasi atau kapasitas penyimpanan browser Anda."
      );
      return;
    }

    setStorageError(null);
    notifyListeners();
  }, []);

  const completeOnboarding = React.useCallback(
    (input: {
      name: string;
      startingLevel: StarterLevel;
      dailyTargetMinutes: number;
    }) => {
      const current = getClientSnapshot().state;
      const next = applyOnboardingProfile(current, input);
      persist(next);
    },
    [persist]
  );

  const setDailyTarget = React.useCallback(
    (minutes: number) => {
      const current = getClientSnapshot().state;
      const next = updateDailyTargetMinutes(current, minutes);
      persist(next);
    },
    [persist]
  );

  const setStartingLevel = React.useCallback(
    (level: StarterLevel) => {
      const current = getClientSnapshot().state;
      const next = updateStartingLevel(current, level);
      persist(next);
    },
    [persist]
  );

  const recordPlacementSessionIds = React.useCallback(
    (questionIds: readonly string[]) => {
      const current = getClientSnapshot().state;
      const next = recordSeenPlacementQuestions(current, questionIds);
      if (next !== current) {
        persist(next);
      }
    },
    [persist]
  );

  const logDailyPlanStep = React.useCallback(
    (item: DailyPlanTemplateItem) => {
      const current = getClientSnapshot().state;
      const next = recordDailyPlanActivity(current, item);
      persist(next);
    },
    [persist]
  );

  const undoDailyPlanStep = React.useCallback(
    (planItemId: string) => {
      const current = getClientSnapshot().state;
      const next = undoLatestDailyPlanActivity(
        current,
        planItemId,
        getTodayDateKey()
      );
      persist(next);
    },
    [persist]
  );

  const startLesson = React.useCallback(
    (lessonId: string) => {
      const current = getClientSnapshot().state;
      const next = startLessonProgress(current, lessonId);
      persist(next);
    },
    [persist]
  );

  const upsertLessonPracticeDraft = React.useCallback(
    (draft: Omit<LessonPracticeDraft, "updatedAt">) => {
      const current = getClientSnapshot().state;
      const next = saveLessonPracticeDraft(current, draft);
      persist(next);
    },
    [persist]
  );

  const resetLessonPracticeDraft = React.useCallback(
    (lessonId: string) => {
      const current = getClientSnapshot().state;
      const next = clearLessonPracticeDraft(current, lessonId);
      if (next !== current) {
        persist(next);
      }
    },
    [persist]
  );

  const setMissionReturn = React.useCallback(
    (context: Omit<LessonReturnContext, "createdAt">) => {
      const current = getClientSnapshot().state;
      const next = setActiveMissionReturn(current, context);
      persist(next);
    },
    [persist]
  );

  const clearMissionReturn = React.useCallback(() => {
    const current = getClientSnapshot().state;
    const next = setActiveMissionReturn(current, null);
    if (next !== current) {
      persist(next);
    }
  }, [persist]);

  const completeLesson = React.useCallback(
    (lesson: Pick<LessonItem, "id" | "title" | "skill" | "estimatedMinutes">) => {
      const current = getClientSnapshot().state;
      const next = completeLessonProgress(current, lesson);
      persist(next);
    },
    [persist]
  );

  const setVocabularyStatus = React.useCallback(
    (wordId: string, status: VocabularyMasteryStatus) => {
      const current = getClientSnapshot().state;
      const next = setVocabularyMastery(current, wordId, status);
      persist(next);
    },
    [persist]
  );

  const logVocabularyPractice = React.useCallback(
    (title: string, durationMinutes: number = 5) => {
      const current = getClientSnapshot().state;
      const next = recordVocabularyPractice(current, title, durationMinutes);
      persist(next);
    },
    [persist]
  );

  const recordQuizResult = React.useCallback(
    (input: {
      lessonId: string;
      skill: SkillId;
      title: string;
      score: number;
      totalQuestions: number;
      durationMinutes: number;
      path?: string;
    }) => {
      const current = getClientSnapshot().state;
      const next = recordQuizAttempt(current, input);
      persist(next);
    },
    [persist]
  );

  const upsertWritingDraft = React.useCallback(
    (input: {
      id?: string;
      taskId: string;
      title: string;
      content: string;
      logPractice?: boolean;
      durationMinutes?: number;
    }) => {
      const current = getClientSnapshot().state;
      const next = saveWritingDraft(current, input);
      persist(next);
    },
    [persist]
  );

  const removeWritingDraft = React.useCallback(
    (draftId: string) => {
      const current = getClientSnapshot().state;
      const next = deleteWritingDraft(current, draftId);
      persist(next);
    },
    [persist]
  );

  const logSkillPractice = React.useCallback(
    (input: {
      skill: SkillId;
      title: string;
      durationMinutes: number;
      path?: string;
    }) => {
      const current = getClientSnapshot().state;
      const next = recordSkillPractice(current, input);
      persist(next);
    },
    [persist]
  );

  const updateProfile = React.useCallback(
    (input: {
      name: string;
      startingLevel: StarterLevel;
      dailyTargetMinutes: number;
    }) => {
      const current = getClientSnapshot().state;
      const next = updateLearnerProfile(current, input);
      persist(next);
    },
    [persist]
  );

  const addCustomVocabulary = React.useCallback(
    (input: Omit<VocabularyItem, "id" | "category" | "isCustom">) => {
      const current = getClientSnapshot().state;
      const next = saveCustomVocabulary(current, input);
      persist(next);
    },
    [persist]
  );

  const removeCustomVocabulary = React.useCallback(
    (wordId: string) => {
      const current = getClientSnapshot().state;
      const next = deleteCustomVocabulary(current, wordId);
      persist(next);
    },
    [persist]
  );

  const undoActivity = React.useCallback(
    (activityId: string) => {
      const current = getClientSnapshot().state;
      const next = removeActivityEntry(current, activityId);
      persist(next);
    },
    [persist]
  );

  const resetTodayProgress = React.useCallback(() => {
    const current = getClientSnapshot().state;
    const next = clearTodayActivities(current, getTodayDateKey());
    persist(next);
  }, [persist]);

  const resetProgress = React.useCallback(() => {
    clearLearningProgress();
    setStorageError(null);
    notifyListeners();
  }, []);

  const replaceProgressState = React.useCallback(
    (nextState: LearningProgressState) => {
      persist(nextState);
    },
    [persist]
  );

  const { state, recoveredFromInvalidData } = snapshot;
  const todayKey = isHydrated ? getTodayDateKey() : "1970-01-01";
  const todayMinutes = getTodayMinutes(state, todayKey);
  const todayCompletedPlanIds = getTodayCompletedPlanItemIds(state, todayKey);
  const todayPlanItemCounts = getTodayPlanItemCounts(state, todayKey);
  const todaySkillBreakdown = getTodaySkillBreakdown(state, todayKey);
  const skillStats = getSkillStatsMap(state, STARTER_LESSONS);

  const vocabValues = Object.values(state.vocabularyStatus);
  const masteredVocabCount = vocabValues.filter(
    (status) => status === "mastered"
  ).length;
  const learningVocabCount = vocabValues.filter(
    (status) => status === "learning"
  ).length;

  return {
    state,
    isHydrated,
    recoveredFromInvalidData,
    storageError,
    todayKey,
    todayMinutes,
    todayCompletedPlanIds,
    todayPlanItemCounts,
    todaySkillBreakdown,
    skillStats,
    masteredVocabCount,
    learningVocabCount,
    completeOnboarding,
    setDailyTarget,
    setStartingLevel,
    recordPlacementSessionIds,
    logDailyPlanStep,
    undoDailyPlanStep,
    startLesson,
    completeLesson,
    upsertLessonPracticeDraft,
    resetLessonPracticeDraft,
    setMissionReturn,
    clearMissionReturn,
    setVocabularyStatus,
    logVocabularyPractice,
    recordQuizResult,
    upsertWritingDraft,
    removeWritingDraft,
    logSkillPractice,
    updateProfile,
    addCustomVocabulary,
    removeCustomVocabulary,
    undoActivity,
    resetTodayProgress,
    resetProgress,
    replaceProgressState,
  };
}
