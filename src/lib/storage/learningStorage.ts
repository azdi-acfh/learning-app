import type {
  ActivityEntry,
  CefrLevel,
  DailyPlanTemplateItem,
  LearnerProfile,
  LearningProgressState,
  LessonItem,
  LessonStatus,
  QuizAttempt,
  SkillId,
  VocabularyItem,
  VocabularyMasteryStatus,
  WritingDraft,
} from "../../types/learning";

export const LEARNING_STORAGE_KEY = "lingopath_learning_state_v1";
export const LEARNING_STORAGE_VERSION = 1;
export const DEFAULT_DAILY_MINUTES = 30;
export const MIN_DAILY_MINUTES = 5;
export const MAX_DAILY_MINUTES = 180;

const VALID_CEFR_LEVELS: ReadonlySet<CefrLevel> = new Set<CefrLevel>([
  "Pre-A1",
  "A1",
  "A2",
  "B1",
  "B2",
  "C1",
  "C2",
]);

const VALID_SKILLS: ReadonlySet<SkillId> = new Set<SkillId>([
  "speaking",
  "writing",
  "listening",
  "vocabulary",
  "grammar",
  "reading",
  "pronunciation",
]);

const VALID_VOCAB_STATUS: ReadonlySet<VocabularyMasteryStatus> =
  new Set<VocabularyMasteryStatus>(["unseen", "learning", "mastered"]);

export interface StorageLike {
  getItem(key: string): string | null;
  setItem(key: string, value: string): void;
  removeItem(key: string): void;
}

export interface LoadLearningProgressResult {
  state: LearningProgressState;
  hasStoredData: boolean;
  recoveredFromInvalidData: boolean;
}

export interface SkillComputedStats {
  totalMinutes: number;
  sessionsCount: number;
  completedLessonsCount: number;
  quizCount: number;
}

export function isBrowserStorageAvailable(): boolean {
  try {
    return (
      typeof window !== "undefined" &&
      typeof window.localStorage !== "undefined"
    );
  } catch {
    return false;
  }
}

export function getTodayDateKey(date: Date = new Date()): string {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
}

export function clampDailyTargetMinutes(value: number): number {
  if (!Number.isFinite(value)) return DEFAULT_DAILY_MINUTES;
  const rounded = Math.round(value);
  return Math.min(Math.max(rounded, MIN_DAILY_MINUTES), MAX_DAILY_MINUTES);
}

export function createDefaultProgressState(
  nowIso: string = new Date().toISOString()
): LearningProgressState {
  return {
    version: LEARNING_STORAGE_VERSION,
    profile: {
      name: "",
      startingLevel: "Pre-A1",
      dailyTargetMinutes: DEFAULT_DAILY_MINUTES,
      onboardingCompleted: false,
      createdAt: nowIso,
      updatedAt: nowIso,
    },
    completedLessonIds: [],
    inProgressLessonIds: [],
    lastActiveLessonId: undefined,
    lastVisitedPath: "/dashboard",
    quizAttempts: [],
    vocabularyStatus: {},
    customVocabulary: [],
    writingDrafts: [],
    activities: [],
  };
}

function isPlainRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

function normalizeSkill(value: unknown): SkillId | null {
  if (typeof value === "string" && VALID_SKILLS.has(value as SkillId)) {
    return value as SkillId;
  }
  return null;
}

function normalizeProfile(
  rawProfile: unknown,
  fallbackNow: string
): LearnerProfile | null {
  if (!isPlainRecord(rawProfile)) return null;

  const startingLevel: CefrLevel =
    typeof rawProfile.startingLevel === "string" &&
    VALID_CEFR_LEVELS.has(rawProfile.startingLevel as CefrLevel)
      ? (rawProfile.startingLevel as CefrLevel)
      : "Pre-A1";

  const name =
    typeof rawProfile.name === "string"
      ? rawProfile.name.trim().slice(0, 50)
      : "";

  const dailyTargetMinutes =
    typeof rawProfile.dailyTargetMinutes === "number"
      ? clampDailyTargetMinutes(rawProfile.dailyTargetMinutes)
      : DEFAULT_DAILY_MINUTES;

  const onboardingCompleted =
    typeof rawProfile.onboardingCompleted === "boolean"
      ? rawProfile.onboardingCompleted
      : false;

  const createdAt =
    typeof rawProfile.createdAt === "string" && rawProfile.createdAt.length > 0
      ? rawProfile.createdAt
      : fallbackNow;

  const updatedAt =
    typeof rawProfile.updatedAt === "string" && rawProfile.updatedAt.length > 0
      ? rawProfile.updatedAt
      : fallbackNow;

  return {
    name,
    startingLevel,
    dailyTargetMinutes,
    onboardingCompleted,
    createdAt,
    updatedAt,
  };
}

function normalizeActivities(rawActivities: unknown): ActivityEntry[] {
  if (!Array.isArray(rawActivities)) return [];

  const validSources = new Set<ActivityEntry["source"]>([
    "daily_plan",
    "lesson",
    "quiz",
    "vocabulary",
    "writing",
  ]);

  const entries: ActivityEntry[] = [];
  for (const item of rawActivities) {
    if (!isPlainRecord(item)) continue;
    const skill = normalizeSkill(item.skill);
    if (
      typeof item.id !== "string" ||
      typeof item.title !== "string" ||
      !skill ||
      typeof item.durationMinutes !== "number" ||
      !Number.isFinite(item.durationMinutes) ||
      item.durationMinutes <= 0 ||
      typeof item.dateKey !== "string" ||
      typeof item.recordedAt !== "string"
    ) {
      continue;
    }

    const source =
      typeof item.source === "string" &&
      validSources.has(item.source as ActivityEntry["source"])
        ? (item.source as ActivityEntry["source"])
        : "daily_plan";

    entries.push({
      id: item.id,
      title: item.title,
      skill,
      durationMinutes: Math.round(item.durationMinutes),
      source,
      planItemId:
        typeof item.planItemId === "string" ? item.planItemId : undefined,
      dateKey: item.dateKey,
      recordedAt: item.recordedAt,
    });
  }

  return entries;
}

function normalizeQuizAttempts(rawAttempts: unknown): QuizAttempt[] {
  if (!Array.isArray(rawAttempts)) return [];

  const attempts: QuizAttempt[] = [];
  for (const item of rawAttempts) {
    if (!isPlainRecord(item)) continue;
    const skill = normalizeSkill(item.skill);
    if (
      typeof item.id !== "string" ||
      typeof item.lessonId !== "string" ||
      !skill ||
      typeof item.score !== "number" ||
      typeof item.totalQuestions !== "number" ||
      typeof item.attemptedAt !== "string"
    ) {
      continue;
    }
    attempts.push({
      id: item.id,
      lessonId: item.lessonId,
      skill,
      score: item.score,
      totalQuestions: item.totalQuestions,
      attemptedAt: item.attemptedAt,
    });
  }
  return attempts;
}

function normalizeWritingDrafts(rawDrafts: unknown): WritingDraft[] {
  if (!Array.isArray(rawDrafts)) return [];

  const drafts: WritingDraft[] = [];
  for (const item of rawDrafts) {
    if (!isPlainRecord(item)) continue;
    if (
      typeof item.id !== "string" ||
      typeof item.taskId !== "string" ||
      typeof item.title !== "string" ||
      typeof item.content !== "string" ||
      typeof item.updatedAt !== "string"
    ) {
      continue;
    }
    drafts.push({
      id: item.id,
      taskId: item.taskId,
      title: item.title,
      content: item.content,
      updatedAt: item.updatedAt,
    });
  }
  return drafts;
}

function normalizeVocabularyStatus(
  rawMap: unknown
): Record<string, VocabularyMasteryStatus> {
  if (!isPlainRecord(rawMap)) return {};

  const result: Record<string, VocabularyMasteryStatus> = {};
  for (const [key, value] of Object.entries(rawMap)) {
    if (
      typeof value === "string" &&
      VALID_VOCAB_STATUS.has(value as VocabularyMasteryStatus)
    ) {
      result[key] = value as VocabularyMasteryStatus;
    }
  }
  return result;
}

function normalizeCustomVocabulary(rawList: unknown): VocabularyItem[] {
  if (!Array.isArray(rawList)) return [];

  const validParts = new Set<VocabularyItem["partOfSpeech"]>([
    "noun",
    "verb",
    "adjective",
    "adverb",
    "pronoun",
    "expression",
    "number",
    "idiom",
    "phrasal verb",
  ]);

  const items: VocabularyItem[] = [];
  for (const item of rawList) {
    if (!isPlainRecord(item)) continue;
    if (
      typeof item.id !== "string" ||
      typeof item.word !== "string" ||
      typeof item.indonesianMeaning !== "string" ||
      item.word.trim().length === 0
    ) {
      continue;
    }

    const level: CefrLevel =
      typeof item.level === "string" &&
      VALID_CEFR_LEVELS.has(item.level as CefrLevel)
        ? (item.level as CefrLevel)
        : "B1";

    const partOfSpeech =
      typeof item.partOfSpeech === "string" &&
      validParts.has(item.partOfSpeech as VocabularyItem["partOfSpeech"])
        ? (item.partOfSpeech as VocabularyItem["partOfSpeech"])
        : "expression";

    items.push({
      id: item.id,
      word: item.word.trim(),
      partOfSpeech,
      indonesianMeaning: item.indonesianMeaning.trim(),
      pronunciationHint:
        typeof item.pronunciationHint === "string"
          ? item.pronunciationHint
          : "-",
      exampleSentence:
        typeof item.exampleSentence === "string"
          ? item.exampleSentence
          : item.word.trim(),
      exampleTranslation:
        typeof item.exampleTranslation === "string"
          ? item.exampleTranslation
          : item.indonesianMeaning.trim(),
      usageNote:
        typeof item.usageNote === "string" ? item.usageNote : undefined,
      category: "Kamus Pribadi",
      level,
      isCustom: true,
    });
  }
  return items;
}

export function validateAndNormalizeState(raw: unknown): {
  valid: boolean;
  state: LearningProgressState;
} {
  const fallback = createDefaultProgressState();

  if (!isPlainRecord(raw)) {
    return { valid: false, state: fallback };
  }

  if (raw.version !== LEARNING_STORAGE_VERSION) {
    return { valid: false, state: fallback };
  }

  const profile = normalizeProfile(raw.profile, fallback.profile.createdAt);
  if (!profile) {
    return { valid: false, state: fallback };
  }

  const completedLessonIds = Array.isArray(raw.completedLessonIds)
    ? raw.completedLessonIds.filter(
        (id): id is string => typeof id === "string" && id.length > 0
      )
    : [];

  const inProgressLessonIds = Array.isArray(raw.inProgressLessonIds)
    ? raw.inProgressLessonIds.filter(
        (id): id is string =>
          typeof id === "string" &&
          id.length > 0 &&
          !completedLessonIds.includes(id)
      )
    : [];

  const lastActiveLessonId =
    typeof raw.lastActiveLessonId === "string" &&
    raw.lastActiveLessonId.length > 0
      ? raw.lastActiveLessonId
      : undefined;

  const lastVisitedPath =
    typeof raw.lastVisitedPath === "string" &&
    raw.lastVisitedPath.startsWith("/")
      ? raw.lastVisitedPath
      : "/dashboard";

  return {
    valid: true,
    state: {
      version: LEARNING_STORAGE_VERSION,
      profile,
      completedLessonIds,
      inProgressLessonIds,
      lastActiveLessonId,
      lastVisitedPath,
      quizAttempts: normalizeQuizAttempts(raw.quizAttempts),
      vocabularyStatus: normalizeVocabularyStatus(raw.vocabularyStatus),
      customVocabulary: normalizeCustomVocabulary(raw.customVocabulary),
      writingDrafts: normalizeWritingDrafts(raw.writingDrafts),
      activities: normalizeActivities(raw.activities),
    },
  };
}

function resolveStorage(explicitStorage?: StorageLike): StorageLike | null {
  if (explicitStorage) return explicitStorage;
  if (!isBrowserStorageAvailable()) return null;
  return window.localStorage;
}

export function loadLearningProgress(
  explicitStorage?: StorageLike
): LoadLearningProgressResult {
  const storage = resolveStorage(explicitStorage);
  if (!storage) {
    return {
      state: createDefaultProgressState(),
      hasStoredData: false,
      recoveredFromInvalidData: false,
    };
  }

  try {
    const rawText = storage.getItem(LEARNING_STORAGE_KEY);
    if (!rawText) {
      return {
        state: createDefaultProgressState(),
        hasStoredData: false,
        recoveredFromInvalidData: false,
      };
    }

    const parsed: unknown = JSON.parse(rawText);
    const { valid, state } = validateAndNormalizeState(parsed);

    if (!valid) {
      return {
        state,
        hasStoredData: false,
        recoveredFromInvalidData: true,
      };
    }

    return {
      state,
      hasStoredData: true,
      recoveredFromInvalidData: false,
    };
  } catch {
    return {
      state: createDefaultProgressState(),
      hasStoredData: false,
      recoveredFromInvalidData: true,
    };
  }
}

export function saveLearningProgress(
  state: LearningProgressState,
  explicitStorage?: StorageLike
): boolean {
  const storage = resolveStorage(explicitStorage);
  if (!storage) return false;

  try {
    storage.setItem(LEARNING_STORAGE_KEY, JSON.stringify(state));
    return true;
  } catch {
    return false;
  }
}

export function clearLearningProgress(
  explicitStorage?: StorageLike
): LearningProgressState {
  const storage = resolveStorage(explicitStorage);
  if (storage) {
    try {
      storage.removeItem(LEARNING_STORAGE_KEY);
    } catch {
      // Ignore storage removal errors in restricted environments.
    }
  }
  return createDefaultProgressState();
}

export function applyOnboardingProfile(
  state: LearningProgressState,
  input: {
    name: string;
    startingLevel: CefrLevel;
    dailyTargetMinutes: number;
  },
  nowIso: string = new Date().toISOString()
): LearningProgressState {
  return {
    ...state,
    profile: {
      ...state.profile,
      name: input.name.trim().slice(0, 50),
      startingLevel: input.startingLevel,
      dailyTargetMinutes: clampDailyTargetMinutes(input.dailyTargetMinutes),
      onboardingCompleted: true,
      updatedAt: nowIso,
    },
  };
}

export function updateDailyTargetMinutes(
  state: LearningProgressState,
  minutes: number,
  nowIso: string = new Date().toISOString()
): LearningProgressState {
  return {
    ...state,
    profile: {
      ...state.profile,
      dailyTargetMinutes: clampDailyTargetMinutes(minutes),
      updatedAt: nowIso,
    },
  };
}

function createActivityId(now: Date): string {
  if (
    typeof crypto !== "undefined" &&
    typeof crypto.randomUUID === "function"
  ) {
    return crypto.randomUUID();
  }
  return `act-${now.getTime()}-${Math.random().toString(36).slice(2, 8)}`;
}

export function recordDailyPlanActivity(
  state: LearningProgressState,
  item: Pick<DailyPlanTemplateItem, "id" | "title" | "skill" | "defaultMinutes">,
  now: Date = new Date()
): LearningProgressState {
  const dateKey = getTodayDateKey(now);
  const nowIso = now.toISOString();

  const newEntry: ActivityEntry = {
    id: createActivityId(now),
    title: item.title,
    skill: item.skill,
    durationMinutes: Math.max(1, Math.round(item.defaultMinutes)),
    source: "daily_plan",
    planItemId: item.id,
    dateKey,
    recordedAt: nowIso,
  };

  return {
    ...state,
    profile: {
      ...state.profile,
      updatedAt: nowIso,
    },
    activities: [newEntry, ...state.activities].slice(0, 100),
  };
}

export function removeActivityEntry(
  state: LearningProgressState,
  activityId: string,
  nowIso: string = new Date().toISOString()
): LearningProgressState {
  return {
    ...state,
    profile: {
      ...state.profile,
      updatedAt: nowIso,
    },
    activities: state.activities.filter((entry) => entry.id !== activityId),
  };
}

export function getTodayMinutes(
  state: LearningProgressState,
  todayKey: string = getTodayDateKey()
): number {
  return state.activities
    .filter((entry) => entry.dateKey === todayKey)
    .reduce((sum, entry) => sum + entry.durationMinutes, 0);
}

export function getTodayCompletedPlanItemIds(
  state: LearningProgressState,
  todayKey: string = getTodayDateKey()
): Set<string> {
  const completed = new Set<string>();
  for (const entry of state.activities) {
    if (entry.dateKey === todayKey && entry.planItemId) {
      completed.add(entry.planItemId);
    }
  }
  return completed;
}

export function getSkillStatsMap(
  state: LearningProgressState
): Record<SkillId, SkillComputedStats> {
  const map: Record<SkillId, SkillComputedStats> = {
    speaking: { totalMinutes: 0, sessionsCount: 0, completedLessonsCount: 0, quizCount: 0 },
    writing: { totalMinutes: 0, sessionsCount: 0, completedLessonsCount: 0, quizCount: 0 },
    listening: { totalMinutes: 0, sessionsCount: 0, completedLessonsCount: 0, quizCount: 0 },
    vocabulary: { totalMinutes: 0, sessionsCount: 0, completedLessonsCount: 0, quizCount: 0 },
    grammar: { totalMinutes: 0, sessionsCount: 0, completedLessonsCount: 0, quizCount: 0 },
    reading: { totalMinutes: 0, sessionsCount: 0, completedLessonsCount: 0, quizCount: 0 },
    pronunciation: { totalMinutes: 0, sessionsCount: 0, completedLessonsCount: 0, quizCount: 0 },
  };

  for (const activity of state.activities) {
    const target = map[activity.skill];
    target.totalMinutes += activity.durationMinutes;
    target.sessionsCount += 1;
  }

  for (const attempt of state.quizAttempts) {
    map[attempt.skill].quizCount += 1;
  }

  return map;
}

export function getLessonStatus(
  lesson: Pick<LessonItem, "id" | "prerequisiteIds">,
  state: Pick<LearningProgressState, "completedLessonIds" | "inProgressLessonIds">
): LessonStatus {
  if (state.completedLessonIds.includes(lesson.id)) {
    return "completed";
  }

  const hasUnmetPrerequisite = lesson.prerequisiteIds.some(
    (prereqId) => !state.completedLessonIds.includes(prereqId)
  );
  if (hasUnmetPrerequisite) {
    return "locked";
  }

  if (state.inProgressLessonIds.includes(lesson.id)) {
    return "in_progress";
  }

  return "available";
}

export function startLessonProgress(
  state: LearningProgressState,
  lessonId: string,
  nowIso: string = new Date().toISOString()
): LearningProgressState {
  const isCompleted = state.completedLessonIds.includes(lessonId);
  const inProgressLessonIds =
    isCompleted || state.inProgressLessonIds.includes(lessonId)
      ? state.inProgressLessonIds
      : [...state.inProgressLessonIds, lessonId];

  return {
    ...state,
    inProgressLessonIds,
    lastActiveLessonId: lessonId,
    lastVisitedPath: `/learning-path/${lessonId}`,
    profile: {
      ...state.profile,
      updatedAt: nowIso,
    },
  };
}

export function completeLessonProgress(
  state: LearningProgressState,
  lesson: Pick<LessonItem, "id" | "title" | "skill" | "estimatedMinutes">,
  now: Date = new Date()
): LearningProgressState {
  const nowIso = now.toISOString();
  const alreadyCompleted = state.completedLessonIds.includes(lesson.id);

  const completedLessonIds = alreadyCompleted
    ? state.completedLessonIds
    : [...state.completedLessonIds, lesson.id];

  const inProgressLessonIds = state.inProgressLessonIds.filter(
    (id) => id !== lesson.id
  );

  const activities = alreadyCompleted
    ? state.activities
    : [
        {
          id: createActivityId(now),
          title: `Lesson: ${lesson.title}`,
          skill: lesson.skill,
          durationMinutes: Math.max(1, Math.round(lesson.estimatedMinutes)),
          source: "lesson" as const,
          dateKey: getTodayDateKey(now),
          recordedAt: nowIso,
        },
        ...state.activities,
      ].slice(0, 100);

  return {
    ...state,
    completedLessonIds,
    inProgressLessonIds,
    lastActiveLessonId:
      state.lastActiveLessonId === lesson.id
        ? undefined
        : state.lastActiveLessonId,
    lastVisitedPath: `/learning-path/${lesson.id}`,
    profile: {
      ...state.profile,
      updatedAt: nowIso,
    },
    activities,
  };
}

export function setVocabularyMastery(
  state: LearningProgressState,
  wordId: string,
  status: VocabularyMasteryStatus,
  nowIso: string = new Date().toISOString()
): LearningProgressState {
  const nextMap = { ...state.vocabularyStatus };
  if (status === "unseen") {
    delete nextMap[wordId];
  } else {
    nextMap[wordId] = status;
  }

  return {
    ...state,
    vocabularyStatus: nextMap,
    profile: {
      ...state.profile,
      updatedAt: nowIso,
    },
  };
}

export function recordVocabularyPractice(
  state: LearningProgressState,
  title: string,
  durationMinutes: number = 5,
  now: Date = new Date()
): LearningProgressState {
  const nowIso = now.toISOString();
  const entry: ActivityEntry = {
    id: createActivityId(now),
    title,
    skill: "vocabulary",
    durationMinutes: Math.max(1, Math.round(durationMinutes)),
    source: "vocabulary",
    dateKey: getTodayDateKey(now),
    recordedAt: nowIso,
  };

  return {
    ...state,
    lastVisitedPath: "/vocabulary",
    profile: {
      ...state.profile,
      updatedAt: nowIso,
    },
    activities: [entry, ...state.activities].slice(0, 100),
  };
}

export interface TopicQuizSummary {
  attemptsCount: number;
  bestScore: number;
  bestScoreTotal: number;
  bestPercentage: number;
  latestScore: number;
  totalQuestions: number;
}

export function evaluateAnswerMatch(
  userAnswer: string,
  acceptedAnswers: string[]
): boolean {
  const normalized = userAnswer.trim().replace(/\s+/g, " ").toLowerCase();
  if (!normalized) return false;

  return acceptedAnswers.some(
    (candidate) =>
      candidate.trim().replace(/\s+/g, " ").toLowerCase() === normalized
  );
}

export function recordQuizAttempt(
  state: LearningProgressState,
  input: {
    lessonId: string;
    skill: SkillId;
    title: string;
    score: number;
    totalQuestions: number;
    durationMinutes: number;
    path?: string;
  },
  now: Date = new Date()
): LearningProgressState {
  const nowIso = now.toISOString();
  const safeTotal = Math.max(1, Math.round(input.totalQuestions));
  const safeScore = Math.min(Math.max(0, Math.round(input.score)), safeTotal);

  const attempt: QuizAttempt = {
    id: createActivityId(now),
    lessonId: input.lessonId,
    skill: input.skill,
    score: safeScore,
    totalQuestions: safeTotal,
    attemptedAt: nowIso,
  };

  const entry: ActivityEntry = {
    id: createActivityId(now),
    title: `${input.title} (${safeScore}/${safeTotal})`,
    skill: input.skill,
    durationMinutes: Math.max(1, Math.round(input.durationMinutes)),
    source: "quiz",
    dateKey: getTodayDateKey(now),
    recordedAt: nowIso,
  };

  return {
    ...state,
    lastVisitedPath: input.path ?? state.lastVisitedPath,
    profile: {
      ...state.profile,
      updatedAt: nowIso,
    },
    quizAttempts: [attempt, ...state.quizAttempts].slice(0, 200),
    activities: [entry, ...state.activities].slice(0, 100),
  };
}

export function getTopicQuizSummary(
  quizAttempts: QuizAttempt[],
  topicId: string
): TopicQuizSummary | null {
  const matching = quizAttempts.filter(
    (attempt) => attempt.lessonId === topicId
  );
  if (matching.length === 0) return null;

  let bestAttempt = matching[0];
  let bestPercentage = Math.round(
    (bestAttempt.score / Math.max(1, bestAttempt.totalQuestions)) * 100
  );

  for (const attempt of matching) {
    const pct = Math.round(
      (attempt.score / Math.max(1, attempt.totalQuestions)) * 100
    );
    // Prefer higher percentage; break ties by larger question set, then raw score
    if (
      pct > bestPercentage ||
      (pct === bestPercentage &&
        (attempt.totalQuestions > bestAttempt.totalQuestions ||
          (attempt.totalQuestions === bestAttempt.totalQuestions &&
            attempt.score > bestAttempt.score)))
    ) {
      bestAttempt = attempt;
      bestPercentage = pct;
    }
  }

  return {
    attemptsCount: matching.length,
    bestScore: bestAttempt.score,
    bestScoreTotal: bestAttempt.totalQuestions,
    bestPercentage,
    latestScore: matching[0].score,
    totalQuestions: matching[0].totalQuestions,
  };
}

export function saveWritingDraft(
  state: LearningProgressState,
  input: {
    id?: string;
    taskId: string;
    title: string;
    content: string;
    logPractice?: boolean;
    durationMinutes?: number;
  },
  now: Date = new Date()
): LearningProgressState {
  const nowIso = now.toISOString();
  const trimmedContent = input.content.trim();
  const draftId = input.id ?? createActivityId(now);
  const existingIndex = state.writingDrafts.findIndex(
    (draft) => draft.id === draftId
  );

  const nextDraft: WritingDraft = {
    id: draftId,
    taskId: input.taskId,
    title: input.title,
    content: trimmedContent,
    updatedAt: nowIso,
  };

  const writingDrafts =
    existingIndex >= 0
      ? [
          nextDraft,
          ...state.writingDrafts.filter((draft) => draft.id !== draftId),
        ]
      : [nextDraft, ...state.writingDrafts].slice(0, 50);

  const activities = input.logPractice
    ? [
        {
          id: createActivityId(now),
          title: `Writing: ${input.title}`,
          skill: "writing" as const,
          durationMinutes: Math.max(1, Math.round(input.durationMinutes ?? 8)),
          source: "writing" as const,
          dateKey: getTodayDateKey(now),
          recordedAt: nowIso,
        },
        ...state.activities,
      ].slice(0, 100)
    : state.activities;

  return {
    ...state,
    lastVisitedPath: "/writing",
    profile: {
      ...state.profile,
      updatedAt: nowIso,
    },
    writingDrafts,
    activities,
  };
}

export function deleteWritingDraft(
  state: LearningProgressState,
  draftId: string,
  nowIso: string = new Date().toISOString()
): LearningProgressState {
  return {
    ...state,
    profile: {
      ...state.profile,
      updatedAt: nowIso,
    },
    writingDrafts: state.writingDrafts.filter((draft) => draft.id !== draftId),
  };
}

export function recordSkillPractice(
  state: LearningProgressState,
  input: {
    skill: SkillId;
    title: string;
    durationMinutes: number;
    path?: string;
  },
  now: Date = new Date()
): LearningProgressState {
  const nowIso = now.toISOString();
  const entry: ActivityEntry = {
    id: createActivityId(now),
    title: input.title,
    skill: input.skill,
    durationMinutes: Math.max(1, Math.round(input.durationMinutes)),
    source: "lesson",
    dateKey: getTodayDateKey(now),
    recordedAt: nowIso,
  };

  return {
    ...state,
    lastVisitedPath: input.path ?? state.lastVisitedPath,
    profile: {
      ...state.profile,
      updatedAt: nowIso,
    },
    activities: [entry, ...state.activities].slice(0, 100),
  };
}

export function updateLearnerProfile(
  state: LearningProgressState,
  input: {
    name: string;
    startingLevel: CefrLevel;
    dailyTargetMinutes: number;
  },
  nowIso: string = new Date().toISOString()
): LearningProgressState {
  return {
    ...state,
    profile: {
      ...state.profile,
      name: input.name.trim().slice(0, 50),
      startingLevel: input.startingLevel,
      dailyTargetMinutes: clampDailyTargetMinutes(input.dailyTargetMinutes),
      updatedAt: nowIso,
    },
  };
}

export function saveCustomVocabulary(
  state: LearningProgressState,
  input: Omit<VocabularyItem, "id" | "category" | "isCustom">,
  now: Date = new Date()
): LearningProgressState {
  const nowIso = now.toISOString();
  const normalizedWord = input.word.trim();
  if (!normalizedWord) return state;

  const existing = state.customVocabulary.find(
    (entry) => entry.word.toLowerCase() === normalizedWord.toLowerCase()
  );

  const id =
    existing?.id ??
    `custom-${normalizedWord
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/^-|-$/g, "")
      .slice(0, 32)}-${now.getTime().toString(36)}`;

  const nextItem: VocabularyItem = {
    ...input,
    id,
    word: normalizedWord,
    category: "Kamus Pribadi",
    isCustom: true,
  };

  const filtered = state.customVocabulary.filter((entry) => entry.id !== id);

  return {
    ...state,
    customVocabulary: [nextItem, ...filtered].slice(0, 300),
    vocabularyStatus: {
      ...state.vocabularyStatus,
      [id]: state.vocabularyStatus[id] ?? "learning",
    },
    profile: {
      ...state.profile,
      updatedAt: nowIso,
    },
  };
}

export function deleteCustomVocabulary(
  state: LearningProgressState,
  wordId: string,
  nowIso: string = new Date().toISOString()
): LearningProgressState {
  const nextStatus = { ...state.vocabularyStatus };
  delete nextStatus[wordId];

  return {
    ...state,
    customVocabulary: state.customVocabulary.filter(
      (entry) => entry.id !== wordId
    ),
    vocabularyStatus: nextStatus,
    profile: {
      ...state.profile,
      updatedAt: nowIso,
    },
  };
}
