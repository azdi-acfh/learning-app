export type ToeflTrack = "itp" | "ibt";

export type ToeflSectionId =
  | "overview"
  | "reading"
  | "structure"
  | "listening"
  | "speaking"
  | "writing";

export type ToeflReadingQuestionType =
  | "main_idea"
  | "detail"
  | "vocab_in_context"
  | "inference"
  | "negative_factual"
  | "reference";

export interface ToeflReadingQuestion {
  id: string;
  type: ToeflReadingQuestionType;
  prompt: string;
  options: string[];
  correctIndex: number;
  explanation: string;
  paragraphRef?: number;
}

export interface ToeflReadingPassage {
  id: string;
  title: string;
  academicField: string;
  level: "B2" | "C1";
  recommendedMinutes: number;
  paragraphs: string[];
  questions: ToeflReadingQuestion[];
  isAi?: boolean;
}

export type ToeflListeningFormat =
  | "short_dialogue"
  | "campus_conversation"
  | "academic_lecture";

export type ToeflListeningQuestionType =
  | "gist_purpose"
  | "detail"
  | "inference"
  | "speaker_attitude"
  | "function";

export interface ToeflListeningTranscriptLine {
  speaker: string;
  english: string;
  indonesian: string;
}

export interface ToeflListeningQuestion {
  id: string;
  type: ToeflListeningQuestionType;
  prompt: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}

export interface ToeflListeningSet {
  id: string;
  title: string;
  format: ToeflListeningFormat;
  contextLabel: string;
  level: "B2" | "C1";
  answerTimeSeconds: number;
  transcript: ToeflListeningTranscriptLine[];
  questions: ToeflListeningQuestion[];
  isAi?: boolean;
}

export interface ToeflSpeakingPrompt {
  id: string;
  title: string;
  category: string;
  level: "B2" | "C1";
  promptQuestion: string;
  prepSeconds: number;
  speakSeconds: number;
  keyIdeasHint: string[];
  modelResponse: string;
  modelTranslation: string;
  isAi?: boolean;
}

export interface ToeflSpeakingEvaluation {
  source: "local" | "ai_gemini";
  bandScore: number;
  percentageScore: number;
  rubric: {
    delivery: number;
    languageUse: number;
    topicDevelopment: number;
  };
  wordCount: number;
  coachSummary: string;
  strengths: string[];
  improvements: string[];
  upgradedAnswer?: string;
}

export interface ToeflDiscussionPost {
  studentName: string;
  stanceLabel: string;
  message: string;
}

export interface ToeflWritingPrompt {
  id: string;
  title: string;
  courseName: string;
  level: "B2" | "C1";
  professorQuestion: string;
  studentPosts: [ToeflDiscussionPost, ToeflDiscussionPost];
  timeLimitSeconds: number;
  minWords: number;
  modelResponse: string;
  modelTranslation: string;
  isAi?: boolean;
}

export interface ToeflWritingEvaluation {
  source: "local" | "ai_gemini";
  bandScore: number;
  percentageScore: number;
  rubric: {
    relevanceAndContribution: number;
    organizationAndElaboration: number;
    languageAndVocabulary: number;
  };
  wordCount: number;
  coachSummary: string;
  strengths: string[];
  corrections: Array<{
    original: string;
    suggested: string;
    reason: string;
  }>;
  polishedVersion?: string;
}
