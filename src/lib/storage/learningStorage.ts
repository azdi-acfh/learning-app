import type {
  ActivityEntry,
  ArchivedSkillTotals,
  CefrLevel,
  DailyPlanTemplateItem,
  LearnerProfile,
  LearningProgressState,
  LessonItem,
  LessonPracticeDraft,
  LessonPracticeStage,
  LessonQuickCheck,
  LessonQuickCheckType,
  LessonReturnContext,
  LessonStatus,
  QuizAttempt,
  SkillId,
  VocabularyItem,
  VocabularyMasteryStatus,
  WritingDraft,
} from "../../types/learning";

export const LEARNING_STORAGE_KEY = "lingopath_learning_state_v1";
export const SYNC_OWNER_STORAGE_KEY = "lingopath_sync_owner_v1";
export const LEARNING_STORAGE_VERSION = 1;
export const DEFAULT_DAILY_MINUTES = 30;
export const MIN_DAILY_MINUTES = 5;
export const MAX_DAILY_MINUTES = 180;
export const MAX_STORED_ACTIVITIES = 100;
export const MAX_SEEN_PLACEMENT_IDS = 126;
export const MAX_LESSON_PRACTICE_DRAFTS = 25;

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

function normalizeSeenPlacementIds(rawIds: unknown): string[] | undefined {
  if (!Array.isArray(rawIds)) return undefined;
  const deduped: string[] = [];
  const seen = new Set<string>();
  for (const id of rawIds) {
    if (typeof id !== "string") continue;
    const trimmed = id.trim();
    if (!trimmed || trimmed.startsWith("ai-pt-") || seen.has(trimmed)) continue;
    seen.add(trimmed);
    deduped.push(trimmed);
  }
  if (deduped.length === 0) return undefined;
  return deduped.slice(-MAX_SEEN_PLACEMENT_IDS);
}

const VALID_LESSON_CHECK_TYPES: ReadonlySet<LessonQuickCheckType> = new Set([
  "multiple_choice",
  "fill_blank",
  "error_correction",
]);

const VALID_LESSON_PRACTICE_STAGES: ReadonlySet<LessonPracticeStage> = new Set([
  "concept",
  "production",
  "error_spotting",
]);

function normalizeLessonQuickChecks(
  rawList: unknown
): LessonQuickCheck[] | undefined {
  if (!Array.isArray(rawList) || rawList.length === 0) return undefined;

  const items: LessonQuickCheck[] = [];
  for (const item of rawList) {
    if (!isPlainRecord(item)) continue;
    if (
      typeof item.id !== "string" ||
      !item.id.trim() ||
      typeof item.question !== "string" ||
      !item.question.trim() ||
      typeof item.explanation !== "string" ||
      !item.explanation.trim()
    ) {
      continue;
    }

    const type: LessonQuickCheckType =
      typeof item.type === "string" &&
      VALID_LESSON_CHECK_TYPES.has(item.type as LessonQuickCheckType)
        ? (item.type as LessonQuickCheckType)
        : "multiple_choice";

    const stage: LessonPracticeStage | undefined =
      typeof item.stage === "string" &&
      VALID_LESSON_PRACTICE_STAGES.has(item.stage as LessonPracticeStage)
        ? (item.stage as LessonPracticeStage)
        : undefined;

    if (type === "fill_blank") {
      if (!Array.isArray(item.acceptedAnswers)) continue;
      const acceptedAnswers = item.acceptedAnswers
        .filter((ans): ans is string => typeof ans === "string")
        .map((ans) => ans.trim())
        .filter(Boolean)
        .slice(0, 8);
      if (acceptedAnswers.length === 0) continue;

      items.push({
        id: item.id.trim().slice(0, 80),
        type,
        ...(stage ? { stage } : {}),
        question: item.question.trim().slice(0, 400),
        acceptedAnswers,
        ...(typeof item.hint === "string" && item.hint.trim()
          ? { hint: item.hint.trim().slice(0, 220) }
          : {}),
        explanation: item.explanation.trim().slice(0, 600),
        ...(item.isAi === true ? { isAi: true } : {}),
      });
    } else {
      if (!Array.isArray(item.options)) continue;
      const options = item.options
        .filter((opt): opt is string => typeof opt === "string")
        .map((opt) => opt.trim())
        .filter(Boolean)
        .slice(0, 6);
      const correctIndex =
        typeof item.correctIndex === "number" &&
        Number.isInteger(item.correctIndex)
          ? item.correctIndex
          : -1;
      if (options.length < 2 || correctIndex < 0 || correctIndex >= options.length) {
        continue;
      }

      items.push({
        id: item.id.trim().slice(0, 80),
        type,
        ...(stage ? { stage } : {}),
        question: item.question.trim().slice(0, 400),
        options,
        correctIndex,
        explanation: item.explanation.trim().slice(0, 600),
        ...(item.isAi === true ? { isAi: true } : {}),
      });
    }

    if (items.length >= 16) break;
  }

  return items.length > 0 ? items : undefined;
}

function normalizeLessonPracticeDrafts(
  rawDrafts: unknown
): Record<string, LessonPracticeDraft> | undefined {
  if (!isPlainRecord(rawDrafts)) return undefined;

  const entries: [string, LessonPracticeDraft][] = [];
  for (const [key, value] of Object.entries(rawDrafts)) {
    if (!isPlainRecord(value)) continue;
    const lessonId =
      typeof value.lessonId === "string" && value.lessonId.trim()
        ? value.lessonId.trim()
        : key.trim();
    if (!lessonId || typeof value.updatedAt !== "string") continue;

    const source: LessonPracticeDraft["source"] =
      value.source === "ai_gemini" ? "ai_gemini" : "curated";

    const answers: Record<string, number | string> = {};
    if (isPlainRecord(value.answers)) {
      for (const [qId, ans] of Object.entries(value.answers)) {
        if (typeof ans === "number" && Number.isInteger(ans) && ans >= 0) {
          answers[qId] = ans;
        } else if (typeof ans === "string" && ans.trim().length > 0) {
          answers[qId] = ans.slice(0, 200);
        }
      }
    }

    const draftInputs: Record<string, string> = {};
    if (isPlainRecord(value.draftInputs)) {
      for (const [qId, val] of Object.entries(value.draftInputs)) {
        if (typeof val === "string" && val.length > 0) {
          draftInputs[qId] = val.slice(0, 200);
        }
      }
    }

    const questions = normalizeLessonQuickChecks(value.questions);

    entries.push([
      lessonId,
      {
        lessonId,
        source,
        ...(questions ? { questions } : {}),
        answers,
        draftInputs,
        updatedAt: value.updatedAt,
      },
    ]);
  }

  if (entries.length === 0) return undefined;

  entries.sort((a, b) => b[1].updatedAt.localeCompare(a[1].updatedAt));
  const bounded = entries.slice(0, MAX_LESSON_PRACTICE_DRAFTS);
  const result: Record<string, LessonPracticeDraft> = {};
  for (const [id, draft] of bounded) {
    result[id] = draft;
  }
  return result;
}

function normalizeActiveMissionReturn(
  raw: unknown
): LessonReturnContext | undefined {
  if (!isPlainRecord(raw)) return undefined;
  if (
    typeof raw.lessonId !== "string" ||
    !raw.lessonId.trim() ||
    typeof raw.lessonOrder !== "number" ||
    !Number.isFinite(raw.lessonOrder) ||
    raw.lessonOrder < 1 ||
    typeof raw.lessonTitle !== "string" ||
    !raw.lessonTitle.trim() ||
    typeof raw.createdAt !== "string" ||
    !raw.createdAt.trim()
  ) {
    return undefined;
  }

  return {
    lessonId: raw.lessonId.trim().slice(0, 120),
    lessonOrder: Math.round(raw.lessonOrder),
    lessonTitle: raw.lessonTitle.trim().slice(0, 180),
    ...(typeof raw.missionLabel === "string" && raw.missionLabel.trim()
      ? { missionLabel: raw.missionLabel.trim().slice(0, 120) }
      : {}),
    createdAt: raw.createdAt,
  };
}

function normalizeArchivedSkillTotals(
  rawTotals: unknown
): Partial<Record<SkillId, ArchivedSkillTotals>> | undefined {
  if (!isPlainRecord(rawTotals)) return undefined;

  const result: Partial<Record<SkillId, ArchivedSkillTotals>> = {};
  for (const [key, value] of Object.entries(rawTotals)) {
    const skill = normalizeSkill(key);
    if (!skill || !isPlainRecord(value)) continue;
    const totalMinutes =
      typeof value.totalMinutes === "number" &&
      Number.isFinite(value.totalMinutes) &&
      value.totalMinutes > 0
        ? Math.round(value.totalMinutes)
        : 0;
    const sessionsCount =
      typeof value.sessionsCount === "number" &&
      Number.isFinite(value.sessionsCount) &&
      value.sessionsCount > 0
        ? Math.round(value.sessionsCount)
        : 0;
    if (totalMinutes > 0 || sessionsCount > 0) {
      result[skill] = { totalMinutes, sessionsCount };
    }
  }

  return Object.keys(result).length > 0 ? result : undefined;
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

  const archivedSkillTotals = normalizeArchivedSkillTotals(
    raw.archivedSkillTotals
  );
  const seenPlacementQuestionIds = normalizeSeenPlacementIds(
    raw.seenPlacementQuestionIds
  );
  const lessonPracticeDrafts = normalizeLessonPracticeDrafts(
    raw.lessonPracticeDrafts
  );
  const activeMissionReturn = normalizeActiveMissionReturn(
    raw.activeMissionReturn
  );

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
      ...(archivedSkillTotals ? { archivedSkillTotals } : {}),
      ...(seenPlacementQuestionIds ? { seenPlacementQuestionIds } : {}),
      ...(lessonPracticeDrafts ? { lessonPracticeDrafts } : {}),
      ...(activeMissionReturn ? { activeMissionReturn } : {}),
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

export function updateStartingLevel(
  state: LearningProgressState,
  startingLevel: CefrLevel,
  nowIso: string = new Date().toISOString()
): LearningProgressState {
  if (!VALID_CEFR_LEVELS.has(startingLevel)) {
    return state;
  }

  return {
    ...state,
    profile: {
      ...state.profile,
      startingLevel,
      updatedAt: nowIso,
    },
  };
}

export function recordSeenPlacementQuestions(
  state: LearningProgressState,
  questionIds: readonly string[],
  nowIso: string = new Date().toISOString()
): LearningProgressState {
  const existing = state.seenPlacementQuestionIds ?? [];
  const merged = [...existing];
  const seenSet = new Set(existing);

  let changed = false;
  for (const rawId of questionIds) {
    const id = typeof rawId === "string" ? rawId.trim() : "";
    if (!id || id.startsWith("ai-pt-")) continue;
    if (seenSet.has(id)) {
      const idx = merged.indexOf(id);
      if (idx !== -1 && idx !== merged.length - 1) {
        merged.splice(idx, 1);
        merged.push(id);
        changed = true;
      }
      continue;
    }
    seenSet.add(id);
    merged.push(id);
    changed = true;
  }

  if (!changed) {
    return state;
  }

  return {
    ...state,
    profile: {
      ...state.profile,
      updatedAt: nowIso,
    },
    seenPlacementQuestionIds: merged.slice(-MAX_SEEN_PLACEMENT_IDS),
  };
}

export function clearTodayActivities(
  state: LearningProgressState,
  todayKey: string = getTodayDateKey(),
  nowIso: string = new Date().toISOString()
): LearningProgressState {
  const remainingActivities = state.activities.filter(
    (entry) => entry.dateKey !== todayKey
  );
  if (remainingActivities.length === state.activities.length) {
    return state;
  }

  return {
    ...state,
    profile: {
      ...state.profile,
      updatedAt: nowIso,
    },
    activities: remainingActivities,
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

function appendBoundedActivity(
  state: LearningProgressState,
  newEntry: ActivityEntry
): {
  activities: ActivityEntry[];
  archivedSkillTotals?: Partial<Record<SkillId, ArchivedSkillTotals>>;
} {
  const combined = [newEntry, ...state.activities];
  if (combined.length <= MAX_STORED_ACTIVITIES) {
    return {
      activities: combined,
      archivedSkillTotals: state.archivedSkillTotals,
    };
  }

  const kept = combined.slice(0, MAX_STORED_ACTIVITIES);
  const overflowed = combined.slice(MAX_STORED_ACTIVITIES);
  const nextArchived: Partial<Record<SkillId, ArchivedSkillTotals>> = {
    ...(state.archivedSkillTotals ?? {}),
  };

  for (const dropped of overflowed) {
    const prev = nextArchived[dropped.skill] ?? {
      totalMinutes: 0,
      sessionsCount: 0,
    };
    nextArchived[dropped.skill] = {
      totalMinutes: prev.totalMinutes + dropped.durationMinutes,
      sessionsCount: prev.sessionsCount + 1,
    };
  }

  return {
    activities: kept,
    archivedSkillTotals: nextArchived,
  };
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

  const { activities, archivedSkillTotals } = appendBoundedActivity(
    state,
    newEntry
  );

  return {
    ...state,
    profile: {
      ...state.profile,
      updatedAt: nowIso,
    },
    activities,
    ...(archivedSkillTotals ? { archivedSkillTotals } : {}),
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

export function undoLatestDailyPlanActivity(
  state: LearningProgressState,
  planItemId: string,
  todayKey: string = getTodayDateKey(),
  nowIso: string = new Date().toISOString()
): LearningProgressState {
  const latestEntry = state.activities.find(
    (entry) =>
      entry.dateKey === todayKey &&
      entry.source === "daily_plan" &&
      entry.planItemId === planItemId
  );
  if (!latestEntry) return state;
  return removeActivityEntry(state, latestEntry.id, nowIso);
}

export function getTodayMinutes(
  state: LearningProgressState,
  todayKey: string = getTodayDateKey()
): number {
  return state.activities
    .filter((entry) => entry.dateKey === todayKey)
    .reduce((sum, entry) => sum + entry.durationMinutes, 0);
}

export function getTodayPlanItemCounts(
  state: LearningProgressState,
  todayKey: string = getTodayDateKey()
): Record<string, number> {
  const counts: Record<string, number> = {};
  for (const entry of state.activities) {
    if (
      entry.dateKey === todayKey &&
      entry.source === "daily_plan" &&
      entry.planItemId
    ) {
      counts[entry.planItemId] = (counts[entry.planItemId] ?? 0) + 1;
    }
  }
  return counts;
}

export function getTodayCompletedPlanItemIds(
  state: LearningProgressState,
  todayKey: string = getTodayDateKey()
): Set<string> {
  return new Set(Object.keys(getTodayPlanItemCounts(state, todayKey)));
}

export interface TodaySkillBreakdown {
  totalMinutes: number;
  autoMinutes: number;
  manualMinutes: number;
  manualCount: number;
}

export function getTodaySkillBreakdown(
  state: LearningProgressState,
  todayKey: string = getTodayDateKey()
): Record<SkillId, TodaySkillBreakdown> {
  const map: Record<SkillId, TodaySkillBreakdown> = {
    speaking: { totalMinutes: 0, autoMinutes: 0, manualMinutes: 0, manualCount: 0 },
    writing: { totalMinutes: 0, autoMinutes: 0, manualMinutes: 0, manualCount: 0 },
    listening: { totalMinutes: 0, autoMinutes: 0, manualMinutes: 0, manualCount: 0 },
    vocabulary: { totalMinutes: 0, autoMinutes: 0, manualMinutes: 0, manualCount: 0 },
    grammar: { totalMinutes: 0, autoMinutes: 0, manualMinutes: 0, manualCount: 0 },
    reading: { totalMinutes: 0, autoMinutes: 0, manualMinutes: 0, manualCount: 0 },
    pronunciation: { totalMinutes: 0, autoMinutes: 0, manualMinutes: 0, manualCount: 0 },
  };

  for (const entry of state.activities) {
    if (entry.dateKey !== todayKey) continue;
    const target = map[entry.skill];
    target.totalMinutes += entry.durationMinutes;
    if (entry.source === "daily_plan") {
      target.manualMinutes += entry.durationMinutes;
      target.manualCount += 1;
    } else {
      target.autoMinutes += entry.durationMinutes;
    }
  }

  return map;
}

/**
 * Scales daily plan block durations proportionally using Largest Remainder
 * apportionment so the blocks always sum cleanly to `dailyTargetMinutes`.
 */
export function buildScaledDailyPlan(
  template: readonly DailyPlanTemplateItem[],
  dailyTargetMinutes: number
): DailyPlanTemplateItem[] {
  if (template.length === 0) return [];
  const safeTarget = Math.max(
    template.length,
    Math.round(clampDailyTargetMinutes(dailyTargetMinutes))
  );
  const baseTotal = template.reduce(
    (sum, item) => sum + Math.max(1, item.defaultMinutes),
    0
  );
  if (baseTotal === safeTarget) {
    return template.map((item) => ({ ...item }));
  }

  const allocations = template.map((item, index) => {
    const exact = (Math.max(1, item.defaultMinutes) / baseTotal) * safeTarget;
    const floored = Math.max(1, Math.floor(exact));
    return {
      index,
      base: item.defaultMinutes,
      minutes: floored,
      remainder: exact - floored,
    };
  });

  let remaining =
    safeTarget - allocations.reduce((sum, entry) => sum + entry.minutes, 0);

  if (remaining > 0) {
    const byRemainder = [...allocations].sort((a, b) => {
      if (Math.abs(b.remainder - a.remainder) > 1e-9) {
        return b.remainder - a.remainder;
      }
      if (b.base !== a.base) return b.base - a.base;
      return a.index - b.index;
    });
    for (let i = 0; i < remaining; i += 1) {
      byRemainder[i % byRemainder.length].minutes += 1;
    }
  } else if (remaining < 0) {
    const bySmallestRem = [...allocations].sort((a, b) => a.remainder - b.remainder);
    for (const entry of bySmallestRem) {
      if (remaining === 0) break;
      if (entry.minutes > 1) {
        entry.minutes -= 1;
        remaining += 1;
      }
    }
  }

  return template.map((item, idx) => ({
    ...item,
    defaultMinutes: allocations[idx].minutes,
  }));
}

export function getTotalMinutesAllTime(state: LearningProgressState): number {
  const recentMinutes = state.activities.reduce(
    (sum, entry) => sum + entry.durationMinutes,
    0
  );
  const archivedMinutes = Object.values(state.archivedSkillTotals ?? {}).reduce(
    (sum, item) => sum + (item?.totalMinutes ?? 0),
    0
  );
  return recentMinutes + archivedMinutes;
}

export function getSkillStatsMap(
  state: LearningProgressState,
  lessons: readonly Pick<LessonItem, "id" | "skill">[] = []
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

  if (state.archivedSkillTotals) {
    for (const [skillKey, archived] of Object.entries(
      state.archivedSkillTotals
    )) {
      const skill = normalizeSkill(skillKey);
      if (!skill || !archived) continue;
      map[skill].totalMinutes += archived.totalMinutes;
      map[skill].sessionsCount += archived.sessionsCount;
    }
  }

  for (const activity of state.activities) {
    const target = map[activity.skill];
    target.totalMinutes += activity.durationMinutes;
    target.sessionsCount += 1;
  }

  if (lessons.length > 0 && state.completedLessonIds.length > 0) {
    const completedSet = new Set(state.completedLessonIds);
    for (const lesson of lessons) {
      if (completedSet.has(lesson.id)) {
        map[lesson.skill].completedLessonsCount += 1;
      }
    }
  }

  for (const attempt of state.quizAttempts) {
    map[attempt.skill].quizCount += 1;
  }

  return map;
}

const CEFR_ORDER_RANK: Record<CefrLevel, number> = {
  "Pre-A1": 0,
  A1: 1,
  A2: 2,
  B1: 3,
  B2: 4,
  C1: 5,
  C2: 6,
};

export function getCefrRank(level: CefrLevel): number {
  return CEFR_ORDER_RANK[level] ?? 0;
}

function inferPrerequisiteLevel(
  prereqId: string,
  allLessons?: readonly Pick<LessonItem, "id" | "level">[]
): CefrLevel | undefined {
  if (allLessons) {
    const matched = allLessons.find((item) => item.id === prereqId);
    if (matched) return matched.level;
  }
  if (prereqId.startsWith("pre-a1-")) return "Pre-A1";
  if (prereqId.startsWith("a1-")) return "A1";
  if (prereqId.startsWith("a2-")) return "A2";
  if (prereqId.startsWith("b1-")) return "B1";
  if (prereqId.startsWith("b2-")) return "B2";
  if (prereqId.startsWith("c1-")) return "C1";
  if (prereqId.startsWith("c2-")) return "C2";
  return undefined;
}

export function getLessonStatus(
  lesson: Pick<LessonItem, "id" | "prerequisiteIds"> &
    Partial<Pick<LessonItem, "level">>,
  state: Pick<
    LearningProgressState,
    "completedLessonIds" | "inProgressLessonIds"
  > & {
    profile?: Pick<LearnerProfile, "startingLevel">;
  },
  allLessons?: readonly Pick<LessonItem, "id" | "level">[]
): LessonStatus {
  if (state.completedLessonIds.includes(lesson.id)) {
    return "completed";
  }

  const startingLevel = state.profile?.startingLevel;
  const lessonLevel = lesson.level;
  const canBypassLowerLevelPrereq =
    Boolean(startingLevel && lessonLevel) &&
    getCefrRank(lessonLevel!) <= getCefrRank(startingLevel!);

  const hasUnmetPrerequisite = lesson.prerequisiteIds.some((prereqId) => {
    if (state.completedLessonIds.includes(prereqId)) {
      return false;
    }
    if (canBypassLowerLevelPrereq && lessonLevel) {
      const prereqLevel = inferPrerequisiteLevel(prereqId, allLessons);
      if (prereqLevel && getCefrRank(prereqLevel) < getCefrRank(lessonLevel)) {
        return false;
      }
    }
    return true;
  });

  if (hasUnmetPrerequisite) {
    return "locked";
  }

  if (state.inProgressLessonIds.includes(lesson.id)) {
    return "in_progress";
  }

  return "available";
}

export function getNextRecommendedLesson(
  lessons: readonly LessonItem[],
  state: Pick<
    LearningProgressState,
    "completedLessonIds" | "inProgressLessonIds"
  > & {
    profile?: Pick<LearnerProfile, "startingLevel">;
  }
): LessonItem | undefined {
  const startingLevel = state.profile?.startingLevel;
  const startingRank = startingLevel ? getCefrRank(startingLevel) : 0;

  const statuses = lessons.map((lesson) => ({
    lesson,
    status: getLessonStatus(lesson, state, lessons),
    rank: getCefrRank(lesson.level),
  }));

  return (
    statuses.find(
      (entry) => entry.status === "in_progress" && entry.rank >= startingRank
    )?.lesson ??
    statuses.find(
      (entry) => entry.status === "available" && entry.rank === startingRank
    )?.lesson ??
    statuses.find(
      (entry) => entry.status === "available" && entry.rank > startingRank
    )?.lesson ??
    statuses.find((entry) => entry.status === "in_progress")?.lesson ??
    statuses.find((entry) => entry.status === "available")?.lesson
  );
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

  const activityResult = alreadyCompleted
    ? {
        activities: state.activities,
        archivedSkillTotals: state.archivedSkillTotals,
      }
    : appendBoundedActivity(state, {
        id: createActivityId(now),
        title: `Lesson: ${lesson.title}`,
        skill: lesson.skill,
        durationMinutes: Math.max(1, Math.round(lesson.estimatedMinutes)),
        source: "lesson",
        dateKey: getTodayDateKey(now),
        recordedAt: nowIso,
      });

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
    activities: activityResult.activities,
    ...(activityResult.archivedSkillTotals
      ? { archivedSkillTotals: activityResult.archivedSkillTotals }
      : {}),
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

  const { activities, archivedSkillTotals } = appendBoundedActivity(
    state,
    entry
  );

  return {
    ...state,
    lastVisitedPath: "/vocabulary",
    profile: {
      ...state.profile,
      updatedAt: nowIso,
    },
    activities,
    ...(archivedSkillTotals ? { archivedSkillTotals } : {}),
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

  const { activities, archivedSkillTotals } = appendBoundedActivity(
    state,
    entry
  );

  return {
    ...state,
    lastVisitedPath: input.path ?? state.lastVisitedPath,
    profile: {
      ...state.profile,
      updatedAt: nowIso,
    },
    quizAttempts: [attempt, ...state.quizAttempts].slice(0, 200),
    activities,
    ...(archivedSkillTotals ? { archivedSkillTotals } : {}),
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

  const activityResult = input.logPractice
    ? appendBoundedActivity(state, {
        id: createActivityId(now),
        title: `Writing: ${input.title}`,
        skill: "writing",
        durationMinutes: Math.max(1, Math.round(input.durationMinutes ?? 8)),
        source: "writing",
        dateKey: getTodayDateKey(now),
        recordedAt: nowIso,
      })
    : {
        activities: state.activities,
        archivedSkillTotals: state.archivedSkillTotals,
      };

  return {
    ...state,
    lastVisitedPath: "/writing",
    profile: {
      ...state.profile,
      updatedAt: nowIso,
    },
    writingDrafts,
    activities: activityResult.activities,
    ...(activityResult.archivedSkillTotals
      ? { archivedSkillTotals: activityResult.archivedSkillTotals }
      : {}),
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

  const { activities, archivedSkillTotals } = appendBoundedActivity(
    state,
    entry
  );

  return {
    ...state,
    lastVisitedPath: input.path ?? state.lastVisitedPath,
    profile: {
      ...state.profile,
      updatedAt: nowIso,
    },
    activities,
    ...(archivedSkillTotals ? { archivedSkillTotals } : {}),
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

export function getStoredSyncOwner(): string | null {
  if (!isBrowserStorageAvailable()) return null;
  try {
    const val = window.localStorage.getItem(SYNC_OWNER_STORAGE_KEY);
    return val && val.trim().length > 0 ? val.trim() : null;
  } catch {
    return null;
  }
}

export function setStoredSyncOwner(userId: string | null): void {
  if (!isBrowserStorageAvailable()) return;
  try {
    if (userId && userId.trim().length > 0) {
      window.localStorage.setItem(SYNC_OWNER_STORAGE_KEY, userId.trim());
    } else {
      window.localStorage.removeItem(SYNC_OWNER_STORAGE_KEY);
    }
  } catch {
    // Ignore storage write errors (e.g. private browsing quota)
  }
}

export function saveLessonPracticeDraft(
  state: LearningProgressState,
  draft: Omit<LessonPracticeDraft, "updatedAt">,
  nowIso: string = new Date().toISOString()
): LearningProgressState {
  const lessonId = draft.lessonId.trim();
  if (!lessonId) return state;

  const nextDrafts: Record<string, LessonPracticeDraft> = {
    ...(state.lessonPracticeDrafts ?? {}),
    [lessonId]: {
      ...draft,
      lessonId,
      updatedAt: nowIso,
    },
  };

  const sortedEntries = Object.entries(nextDrafts).sort((a, b) =>
    b[1].updatedAt.localeCompare(a[1].updatedAt)
  );
  const boundedDrafts: Record<string, LessonPracticeDraft> = {};
  for (const [id, entry] of sortedEntries.slice(0, MAX_LESSON_PRACTICE_DRAFTS)) {
    boundedDrafts[id] = entry;
  }

  return {
    ...state,
    lessonPracticeDrafts: boundedDrafts,
    profile: {
      ...state.profile,
      updatedAt: nowIso,
    },
  };
}

export function clearLessonPracticeDraft(
  state: LearningProgressState,
  lessonId: string,
  nowIso: string = new Date().toISOString()
): LearningProgressState {
  if (!state.lessonPracticeDrafts || !(lessonId in state.lessonPracticeDrafts)) {
    return state;
  }

  const nextDrafts = { ...state.lessonPracticeDrafts };
  delete nextDrafts[lessonId];
  const hasRemaining = Object.keys(nextDrafts).length > 0;

  const nextState: LearningProgressState = {
    ...state,
    profile: {
      ...state.profile,
      updatedAt: nowIso,
    },
  };
  if (hasRemaining) {
    nextState.lessonPracticeDrafts = nextDrafts;
  } else {
    delete nextState.lessonPracticeDrafts;
  }

  return nextState;
}

export function setActiveMissionReturn(
  state: LearningProgressState,
  context: Omit<LessonReturnContext, "createdAt"> | null,
  nowIso: string = new Date().toISOString()
): LearningProgressState {
  if (context === null) {
    if (!state.activeMissionReturn) return state;
    const nextState: LearningProgressState = {
      ...state,
      profile: {
        ...state.profile,
        updatedAt: nowIso,
      },
    };
    delete nextState.activeMissionReturn;
    return nextState;
  }

  return {
    ...state,
    activeMissionReturn: {
      lessonId: context.lessonId.trim(),
      lessonOrder: Math.max(1, Math.round(context.lessonOrder)),
      lessonTitle: context.lessonTitle.trim().slice(0, 180),
      ...(context.missionLabel?.trim()
        ? { missionLabel: context.missionLabel.trim().slice(0, 120) }
        : {}),
      createdAt: nowIso,
    },
    profile: {
      ...state.profile,
      updatedAt: nowIso,
    },
  };
}
