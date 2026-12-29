import type {
  ActivityEntry,
  ArchivedSkillTotals,
  LearningProgressState,
  LessonPracticeDraft,
  QuizAttempt,
  SkillId,
  VocabularyItem,
  VocabularyMasteryStatus,
  WritingDraft,
} from "../../types/learning";
import {
  MAX_LESSON_PRACTICE_DRAFTS,
  MAX_SEEN_PLACEMENT_IDS,
  MAX_STORED_ACTIVITIES,
} from "./learningStorage.ts";

const MAX_QUIZ_ATTEMPTS = 200;
const MAX_WRITING_DRAFTS = 50;
const MAX_CUSTOM_VOCAB = 300;

const VOCAB_RANK: Record<VocabularyMasteryStatus, number> = {
  unseen: 0,
  learning: 1,
  mastered: 2,
};

const ALL_SKILLS: readonly SkillId[] = [
  "speaking",
  "writing",
  "listening",
  "vocabulary",
  "grammar",
  "reading",
  "pronunciation",
];

/**
 * Returns true when a LearningProgressState contains real user progress
 * beyond a brand-new default guest state.
 */
export function hasMeaningfulProgress(state: LearningProgressState): boolean {
  if (state.profile.onboardingCompleted) return true;
  if (state.profile.name.trim().length > 0) return true;
  if (state.completedLessonIds.length > 0) return true;
  if (state.inProgressLessonIds.length > 0) return true;
  if (state.quizAttempts.length > 0) return true;
  if (Object.keys(state.vocabularyStatus).length > 0) return true;
  if (state.customVocabulary.length > 0) return true;
  if (state.writingDrafts.length > 0) return true;
  if (state.activities.length > 0) return true;
  if (
    state.archivedSkillTotals &&
    Object.keys(state.archivedSkillTotals).length > 0
  ) {
    return true;
  }
  if (
    state.lessonPracticeDrafts &&
    Object.values(state.lessonPracticeDrafts).some(
      (draft) =>
        Object.keys(draft.answers).length > 0 ||
        Object.keys(draft.draftInputs).length > 0
    )
  ) {
    return true;
  }
  return false;
}

function parseIsoMs(iso: string | undefined): number {
  if (!iso) return 0;
  const ms = Date.parse(iso);
  return Number.isFinite(ms) ? ms : 0;
}

function mergeVocabularyStatus(
  localMap: Record<string, VocabularyMasteryStatus>,
  remoteMap: Record<string, VocabularyMasteryStatus>
): Record<string, VocabularyMasteryStatus> {
  const merged: Record<string, VocabularyMasteryStatus> = { ...remoteMap };
  for (const [wordId, localStatus] of Object.entries(localMap)) {
    const existing = merged[wordId];
    if (!existing || VOCAB_RANK[localStatus] >= VOCAB_RANK[existing]) {
      merged[wordId] = localStatus;
    }
  }
  return merged;
}

function mergeQuizAttempts(
  localList: readonly QuizAttempt[],
  remoteList: readonly QuizAttempt[]
): QuizAttempt[] {
  const byId = new Map<string, QuizAttempt>();
  for (const item of remoteList) {
    byId.set(item.id, item);
  }
  for (const item of localList) {
    if (!byId.has(item.id)) {
      byId.set(item.id, item);
    }
  }
  return Array.from(byId.values())
    .sort((a, b) => parseIsoMs(b.attemptedAt) - parseIsoMs(a.attemptedAt))
    .slice(0, MAX_QUIZ_ATTEMPTS);
}

function mergeActivities(
  localList: readonly ActivityEntry[],
  remoteList: readonly ActivityEntry[]
): ActivityEntry[] {
  const byId = new Map<string, ActivityEntry>();
  for (const item of remoteList) {
    byId.set(item.id, item);
  }
  for (const item of localList) {
    if (!byId.has(item.id)) {
      byId.set(item.id, item);
    }
  }
  return Array.from(byId.values())
    .sort((a, b) => parseIsoMs(b.recordedAt) - parseIsoMs(a.recordedAt))
    .slice(0, MAX_STORED_ACTIVITIES);
}

function mergeWritingDrafts(
  localList: readonly WritingDraft[],
  remoteList: readonly WritingDraft[]
): WritingDraft[] {
  const byId = new Map<string, WritingDraft>();
  for (const item of remoteList) {
    byId.set(item.id, item);
  }
  for (const item of localList) {
    const existing = byId.get(item.id);
    if (!existing || parseIsoMs(item.updatedAt) >= parseIsoMs(existing.updatedAt)) {
      byId.set(item.id, item);
    }
  }
  return Array.from(byId.values())
    .sort((a, b) => parseIsoMs(b.updatedAt) - parseIsoMs(a.updatedAt))
    .slice(0, MAX_WRITING_DRAFTS);
}

function mergeCustomVocabulary(
  localList: readonly VocabularyItem[],
  remoteList: readonly VocabularyItem[]
): VocabularyItem[] {
  const byWord = new Map<string, VocabularyItem>();
  for (const item of remoteList) {
    byWord.set(item.word.trim().toLowerCase(), item);
  }
  for (const item of localList) {
    const key = item.word.trim().toLowerCase();
    if (!byWord.has(key)) {
      byWord.set(key, item);
    }
  }
  return Array.from(byWord.values()).slice(0, MAX_CUSTOM_VOCAB);
}

function mergeArchivedSkillTotals(
  localTotals?: Partial<Record<SkillId, ArchivedSkillTotals>>,
  remoteTotals?: Partial<Record<SkillId, ArchivedSkillTotals>>
): Partial<Record<SkillId, ArchivedSkillTotals>> | undefined {
  if (!localTotals && !remoteTotals) return undefined;

  const merged: Partial<Record<SkillId, ArchivedSkillTotals>> = {};
  for (const skill of ALL_SKILLS) {
    const a = localTotals?.[skill];
    const b = remoteTotals?.[skill];
    if (!a && !b) continue;
    const totalMinutes = Math.max(a?.totalMinutes ?? 0, b?.totalMinutes ?? 0);
    const sessionsCount = Math.max(a?.sessionsCount ?? 0, b?.sessionsCount ?? 0);
    if (totalMinutes > 0 || sessionsCount > 0) {
      merged[skill] = { totalMinutes, sessionsCount };
    }
  }

  return Object.keys(merged).length > 0 ? merged : undefined;
}

function mergeLessonPracticeDrafts(
  localMap?: Record<string, LessonPracticeDraft>,
  remoteMap?: Record<string, LessonPracticeDraft>
): Record<string, LessonPracticeDraft> | undefined {
  if (!localMap && !remoteMap) return undefined;

  const byLesson = new Map<string, LessonPracticeDraft>();
  for (const [id, draft] of Object.entries(remoteMap ?? {})) {
    byLesson.set(id, draft);
  }
  for (const [id, draft] of Object.entries(localMap ?? {})) {
    const existing = byLesson.get(id);
    if (
      !existing ||
      parseIsoMs(draft.updatedAt) >= parseIsoMs(existing.updatedAt)
    ) {
      byLesson.set(id, draft);
    }
  }

  if (byLesson.size === 0) return undefined;

  const sorted = Array.from(byLesson.entries())
    .sort((a, b) => parseIsoMs(b[1].updatedAt) - parseIsoMs(a[1].updatedAt))
    .slice(0, MAX_LESSON_PRACTICE_DRAFTS);

  const result: Record<string, LessonPracticeDraft> = {};
  for (const [id, draft] of sorted) {
    result[id] = draft;
  }
  return result;
}

/**
 * Deterministic, non-destructive merge between local device progress and
 * cloud-stored progress. Preserves completions, attempts, vocabulary mastery,
 * and keeps the newest profile/drafts when both devices have been active.
 */
export function mergeLearningProgress(
  localState: LearningProgressState,
  remoteState: LearningProgressState
): LearningProgressState {
  const localProfileMs = parseIsoMs(localState.profile.updatedAt);
  const remoteProfileMs = parseIsoMs(remoteState.profile.updatedAt);
  const preferLocalProfile = localProfileMs >= remoteProfileMs;
  const primaryProfile = preferLocalProfile
    ? localState.profile
    : remoteState.profile;
  const secondaryProfile = preferLocalProfile
    ? remoteState.profile
    : localState.profile;

  const completedSet = new Set<string>([
    ...remoteState.completedLessonIds,
    ...localState.completedLessonIds,
  ]);
  const inProgressSet = new Set<string>([
    ...remoteState.inProgressLessonIds,
    ...localState.inProgressLessonIds,
  ]);
  for (const completedId of completedSet) {
    inProgressSet.delete(completedId);
  }

  const seenPlacementSet = new Set<string>([
    ...(remoteState.seenPlacementQuestionIds ?? []),
    ...(localState.seenPlacementQuestionIds ?? []),
  ]);
  const seenPlacementQuestionIds = Array.from(seenPlacementSet).slice(
    -MAX_SEEN_PLACEMENT_IDS
  );

  const archivedSkillTotals = mergeArchivedSkillTotals(
    localState.archivedSkillTotals,
    remoteState.archivedSkillTotals
  );
  const lessonPracticeDrafts = mergeLessonPracticeDrafts(
    localState.lessonPracticeDrafts,
    remoteState.lessonPracticeDrafts
  );
  const activeMissionReturn =
    parseIsoMs(localState.activeMissionReturn?.createdAt) >=
    parseIsoMs(remoteState.activeMissionReturn?.createdAt)
      ? localState.activeMissionReturn ?? remoteState.activeMissionReturn
      : remoteState.activeMissionReturn ?? localState.activeMissionReturn;

  return {
    version: Math.max(localState.version, remoteState.version),
    profile: {
      ...primaryProfile,
      name:
        primaryProfile.name.trim().length > 0
          ? primaryProfile.name
          : secondaryProfile.name,
      onboardingCompleted:
        localState.profile.onboardingCompleted ||
        remoteState.profile.onboardingCompleted,
      createdAt:
        parseIsoMs(localState.profile.createdAt) <=
          parseIsoMs(remoteState.profile.createdAt) &&
        parseIsoMs(localState.profile.createdAt) > 0
          ? localState.profile.createdAt
          : remoteState.profile.createdAt,
      updatedAt: preferLocalProfile
        ? localState.profile.updatedAt
        : remoteState.profile.updatedAt,
    },
    completedLessonIds: Array.from(completedSet),
    inProgressLessonIds: Array.from(inProgressSet),
    lastActiveLessonId: preferLocalProfile
      ? localState.lastActiveLessonId ?? remoteState.lastActiveLessonId
      : remoteState.lastActiveLessonId ?? localState.lastActiveLessonId,
    lastVisitedPath: preferLocalProfile
      ? localState.lastVisitedPath || remoteState.lastVisitedPath
      : remoteState.lastVisitedPath || localState.lastVisitedPath,
    quizAttempts: mergeQuizAttempts(
      localState.quizAttempts,
      remoteState.quizAttempts
    ),
    vocabularyStatus: mergeVocabularyStatus(
      localState.vocabularyStatus,
      remoteState.vocabularyStatus
    ),
    customVocabulary: mergeCustomVocabulary(
      localState.customVocabulary,
      remoteState.customVocabulary
    ),
    writingDrafts: mergeWritingDrafts(
      localState.writingDrafts,
      remoteState.writingDrafts
    ),
    activities: mergeActivities(localState.activities, remoteState.activities),
    ...(archivedSkillTotals ? { archivedSkillTotals } : {}),
    ...(seenPlacementQuestionIds.length > 0 ? { seenPlacementQuestionIds } : {}),
    ...(lessonPracticeDrafts ? { lessonPracticeDrafts } : {}),
    ...(activeMissionReturn ? { activeMissionReturn } : {}),
  };
}

function stableSortValue(value: unknown): unknown {
  if (Array.isArray(value)) {
    return value.map(stableSortValue);
  }
  if (value && typeof value === "object") {
    const sorted: Record<string, unknown> = {};
    for (const key of Object.keys(value as Record<string, unknown>).sort()) {
      const entry = (value as Record<string, unknown>)[key];
      if (entry !== undefined) {
        sorted[key] = stableSortValue(entry);
      }
    }
    return sorted;
  }
  return value;
}

export function serializeProgressForSync(state: LearningProgressState): string {
  return JSON.stringify(stableSortValue(state));
}

export function areProgressStatesEqual(
  a: LearningProgressState,
  b: LearningProgressState
): boolean {
  return serializeProgressForSync(a) === serializeProgressForSync(b);
}
