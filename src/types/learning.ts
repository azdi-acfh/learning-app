export type CefrLevel =
  | "Pre-A1"
  | "A1"
  | "A2"
  | "B1"
  | "B2"
  | "C1"
  | "C2";

export type StarterLevel = CefrLevel;

export type SkillId =
  | "speaking"
  | "writing"
  | "listening"
  | "vocabulary"
  | "grammar"
  | "reading"
  | "pronunciation";

export type VocabularyMasteryStatus = "unseen" | "learning" | "mastered";

export type LessonStatus =
  | "locked"
  | "available"
  | "in_progress"
  | "completed";

export interface LearnerProfile {
  name: string;
  startingLevel: StarterLevel;
  dailyTargetMinutes: number;
  onboardingCompleted: boolean;
  createdAt: string;
  updatedAt: string;
}

export interface QuizAttempt {
  id: string;
  lessonId: string;
  skill: SkillId;
  score: number;
  totalQuestions: number;
  attemptedAt: string;
}

export interface WritingDraft {
  id: string;
  taskId: string;
  title: string;
  content: string;
  updatedAt: string;
}

export interface ActivityEntry {
  id: string;
  title: string;
  skill: SkillId;
  durationMinutes: number;
  source: "daily_plan" | "lesson" | "quiz" | "vocabulary" | "writing";
  planItemId?: string;
  dateKey: string; // Local YYYY-MM-DD
  recordedAt: string; // ISO timestamp
}

export interface ArchivedSkillTotals {
  totalMinutes: number;
  sessionsCount: number;
}

export interface LearningProgressState {
  version: number;
  profile: LearnerProfile;
  completedLessonIds: string[];
  inProgressLessonIds: string[];
  lastActiveLessonId?: string;
  lastVisitedPath: string;
  quizAttempts: QuizAttempt[];
  vocabularyStatus: Record<string, VocabularyMasteryStatus>;
  customVocabulary: VocabularyItem[];
  writingDrafts: WritingDraft[];
  activities: ActivityEntry[];
  archivedSkillTotals?: Partial<Record<SkillId, ArchivedSkillTotals>>;
  seenPlacementQuestionIds?: string[];
  lessonPracticeDrafts?: Record<string, LessonPracticeDraft>;
  activeMissionReturn?: LessonReturnContext;
}

export interface LessonReturnContext {
  lessonId: string;
  lessonOrder: number;
  lessonTitle: string;
  missionLabel?: string;
  createdAt: string;
}

export interface LessonPracticeDraft {
  lessonId: string;
  source: "curated" | "ai_gemini";
  questions?: LessonQuickCheck[];
  answers: Record<string, number | string>;
  draftInputs: Record<string, string>;
  updatedAt: string;
}

export interface PlacementQuestion {
  id: string;
  level: StarterLevel;
  skillFocus: string;
  prompt: string;
  options: string[];
  correctIndex: number;
  explanation: string;
  keyRule?: string;
  distractorNote?: string;
  translation?: string;
  isAi?: boolean;
}

export interface SkillMetadata {
  id: SkillId;
  label: string;
  priority: "primary" | "supporting";
  description: string;
  href: string;
}

export interface DailyPlanTemplateItem {
  id: string;
  title: string;
  skill: SkillId;
  defaultMinutes: number;
  description: string;
  href: string;
}

export type LearningProgramTrack =
  | "basic_foundation"
  | "fluency_applied"
  | "mastery_academic";

export type LessonQuickCheckType =
  | "multiple_choice"
  | "fill_blank"
  | "error_correction";

export type LessonPracticeStage =
  | "concept"
  | "production"
  | "error_spotting";

export interface LessonFormulaTable {
  positive: string;
  negative: string;
  interrogative: string;
  note?: string;
}

export interface LessonComparisonTable {
  title: string;
  columns: [string, string];
  rows: {
    left: string;
    right: string;
    note?: string;
  }[];
  note?: string;
}

export interface LessonPracticeMissionLink {
  label: string;
  href: string;
  description: string;
}

export interface LessonPracticeMission {
  title: string;
  instructions: string[];
  linkedModules: LessonPracticeMissionLink[];
}

export interface LessonExample {
  english: string;
  indonesian: string;
  note?: string;
}

export interface LessonSection {
  title: string;
  explanation: string;
  formula?: string;
  formulaTable?: LessonFormulaTable;
  comparisonTable?: LessonComparisonTable;
  examples: LessonExample[];
  commonMistake?: {
    wrong: string;
    correct: string;
    reason: string;
  };
}

export interface LessonQuickCheck {
  id: string;
  type?: LessonQuickCheckType;
  stage?: LessonPracticeStage;
  question: string;
  options?: string[];
  correctIndex?: number;
  acceptedAnswers?: string[];
  hint?: string;
  explanation: string;
  isAi?: boolean;
}

export interface LessonItem {
  id: string;
  order: number;
  title: string;
  level: StarterLevel;
  programTrack?: LearningProgramTrack;
  skill: SkillId;
  estimatedMinutes: number;
  description: string;
  learningObjective: string;
  prerequisiteIds: string[];
  sections: LessonSection[];
  keyTakeaways?: string[];
  quickChecks: LessonQuickCheck[];
  relatedVocabularyCategory?: VocabularyCategory;
  practiceMission?: LessonPracticeMission;
}

export type VocabularyCategory =
  | "Greetings & Polite Words"
  | "People & Pronouns"
  | "Numbers & Time"
  | "Daily Objects"
  | "Common Verbs"
  | "Basic Adjectives"
  | "Travel & Everyday Life"
  | "Work & Business"
  | "Phrasal Verbs"
  | "Idioms & Expressions"
  | "Academic & Formal"
  | "Advanced & Nuanced"
  | "Kamus Pribadi";

export interface VocabularyItem {
  id: string;
  word: string;
  partOfSpeech:
    | "noun"
    | "verb"
    | "adjective"
    | "adverb"
    | "pronoun"
    | "expression"
    | "number"
    | "idiom"
    | "phrasal verb";
  indonesianMeaning: string;
  pronunciationHint: string;
  exampleSentence: string;
  exampleTranslation: string;
  usageNote?: string;
  category: VocabularyCategory;
  level: CefrLevel;
  lessonId?: string;
  isCustom?: boolean;
}

export type GrammarExerciseType =
  | "multiple_choice"
  | "fill_blank"
  | "error_identification";

export type ToeflGrammarPart = "structure" | "written_expression";

export interface GrammarExercise {
  id: string;
  type: GrammarExerciseType;
  toeflPart?: ToeflGrammarPart;
  prompt: string;
  options?: string[];
  acceptedAnswers: string[];
  correction?: string;
  hint?: string;
  explanation: string;
  source?: "curated" | "ai_gemini";
  topicTitle?: string;
  topicLevel?: CefrLevel;
}

export interface GrammarTopic {
  id: string;
  order: number;
  title: string;
  level: StarterLevel;
  estimatedMinutes: number;
  summary: string;
  learningObjective: string;
  explanation: string;
  formula?: string;
  correctExamples: LessonExample[];
  commonMistake: {
    wrong: string;
    correct: string;
    reason: string;
  };
  exercises: GrammarExercise[];
}

export type ReadingQuestionSkillTag =
  | "Detail"
  | "Ide Utama"
  | "Kosakata Konteks"
  | "Inferensi";

export interface ReadingVocabularyNote {
  word: string;
  meaning: string;
  partOfSpeech?: VocabularyItem["partOfSpeech"];
  example?: string;
  exampleTranslation?: string;
}

export interface ReadingQuestion {
  id: string;
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
  skillTag?: ReadingQuestionSkillTag;
}

export interface ReadingPassage {
  id: string;
  order: number;
  title: string;
  category: string;
  level: StarterLevel;
  estimatedMinutes: number;
  isAi?: boolean;
  readingGoal: string;
  readingTip?: string;
  textParagraphs: string[];
  indonesianSummary: string;
  keyVocabulary: ReadingVocabularyNote[];
  questions: ReadingQuestion[];
}

export type WritingTaskMode = "guided_closed" | "open_prompt";

export interface WritingClosedItem {
  id: string;
  prompt: string;
  hint?: string;
  acceptedAnswers: string[];
  explanation: string;
}

export interface WritingTask {
  id: string;
  order: number;
  title: string;
  level: StarterLevel;
  mode: WritingTaskMode;
  estimatedMinutes: number;
  isAi?: boolean;
  instruction: string;
  targetDescription: string;
  grammarFocus?: string;
  structureSteps?: string[];
  usefulPhrases?: LessonExample[];
  targetKeywords?: string[];
  minWords?: number;
  closedItems?: WritingClosedItem[];
  sampleAnswer: string;
  sampleTranslation: string;
  selfChecklist: string[];
}

export interface ListeningTranscriptLine {
  speaker?: string;
  english: string;
  indonesian: string;
}

export interface ListeningQuestion {
  id: string;
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}

export interface ListeningDictationItem {
  id: string;
  lineIndex: number;
  sentenceWithBlank: string;
  acceptedAnswers: string[];
  hint?: string;
  explanation: string;
}

export interface ListeningVocabularyNote {
  word: string;
  meaning: string;
  partOfSpeech?: VocabularyItem["partOfSpeech"];
  example?: string;
  exampleTranslation?: string;
}

export interface ListeningExercise {
  id: string;
  order: number;
  title: string;
  level: StarterLevel;
  estimatedMinutes: number;
  isAi?: boolean;
  objective: string;
  listeningTip?: string;
  transcript: ListeningTranscriptLine[];
  questions: ListeningQuestion[];
  dictationBlanks?: ListeningDictationItem[];
  keyVocabulary?: ListeningVocabularyNote[];
}

export type SpeakingExerciseType =
  | "repeat_after_listening"
  | "read_aloud"
  | "self_introduction"
  | "answer_question"
  | "guided_dialogue"
  | "role_play";

export interface SpeakingShadowingLine {
  english: string;
  indonesian: string;
  focus?: string;
}

export interface SpeakingPrompt {
  id: string;
  order: number;
  type: SpeakingExerciseType;
  typeLabel: string;
  title: string;
  level: StarterLevel;
  estimatedMinutes: number;
  isAi?: boolean;
  situation: string;
  instruction: string;
  pronunciationTip?: string;
  keyTargetWords?: string[];
  usefulExpressions: LessonExample[];
  shadowingLines?: SpeakingShadowingLine[];
  promptQuestion: string;
  sampleAnswer: string;
  sampleTranslation: string;
  followUpQuestion?: string;
  selfChecklist: string[];
}

export interface PronunciationSoundPair {
  id: string;
  title: string;
  level: StarterLevel;
  focusNote: string;
  isAi?: boolean;
  firstWord: {
    word: string;
    phoneticHint: string;
    meaning: string;
    example: string;
  };
  secondWord: {
    word: string;
    phoneticHint: string;
    meaning: string;
    example: string;
  };
}

export interface PronunciationWordFocus {
  id: string;
  word: string;
  syllables: string;
  stressPattern: string;
  syllableCount: number;
  meaning: string;
  level: StarterLevel;
  tip: string;
  isAi?: boolean;
}

export type DictionaryDirection = "en-id" | "id-en";

export type DictionaryLookupSource =
  | "curated"
  | "word_bank"
  | "ai_gemini"
  | "online"
  | "hybrid";

export interface DictionaryDefinitionEntry {
  partOfSpeech: string;
  definition: string;
  example?: string;
}

export interface DictionaryBilingualGroup {
  partOfSpeech: string;
  terms: string[];
}

export interface DictionaryLookupResult {
  query: string;
  direction: DictionaryDirection;
  source: DictionaryLookupSource;
  word: string;
  translation: string;
  phonetic?: string;
  partOfSpeech: VocabularyItem["partOfSpeech"];
  bilingualMeanings?: DictionaryBilingualGroup[];
  definitions: DictionaryDefinitionEntry[];
  synonyms: string[];
  exampleSentence: string;
  exampleTranslation: string;
  audioUrl?: string;
  suggestedLevel: CefrLevel;
  usageNote?: string;
  notice?: string;
  correctedFrom?: string;
}
