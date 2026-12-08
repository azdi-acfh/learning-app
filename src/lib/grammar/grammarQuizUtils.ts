import type {
  CefrLevel,
  GrammarExercise,
  GrammarTopic,
  ToeflGrammarPart,
} from "../../types/learning";
import { cleanTranslationText } from "../dictionary/dictionaryTextUtils.ts";

export interface PromptSegment {
  kind: "text" | "marked";
  label?: "A" | "B" | "C" | "D";
  text: string;
}

/**
 * Parses TOEFL Written Expression prompts using `[[A:phrase]]` inline markers
 * into structured text and underlined segments for clean UI rendering.
 */
export function parseErrorIdentificationPrompt(
  prompt: string
): PromptSegment[] {
  const regex = /\[\[([A-D]):([^\]]+)\]\]/g;
  const segments: PromptSegment[] = [];
  let lastIndex = 0;

  let match: RegExpExecArray | null = regex.exec(prompt);
  while (match !== null) {
    if (match.index > lastIndex) {
      segments.push({
        kind: "text",
        text: prompt.slice(lastIndex, match.index),
      });
    }
    segments.push({
      kind: "marked",
      label: match[1] as "A" | "B" | "C" | "D",
      text: match[2],
    });
    lastIndex = match.index + match[0].length;
    match = regex.exec(prompt);
  }

  if (lastIndex < prompt.length) {
    segments.push({
      kind: "text",
      text: prompt.slice(lastIndex),
    });
  }

  return segments.length > 0 ? segments : [{ kind: "text", text: prompt }];
}

export function shuffleArray<T>(
  items: readonly T[],
  rng: () => number = Math.random
): T[] {
  const copy = [...items];
  for (let i = copy.length - 1; i > 0; i -= 1) {
    const j = Math.floor(rng() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

/**
 * Builds a fresh quiz session of 5 or 10 questions from a topic's pool,
 * prioritizing unseen questions when the user requests a new set and shuffling
 * multiple-choice option order (while preserving A-D alignment on error_identification).
 */
export function buildQuizSession(
  pool: readonly GrammarExercise[],
  count: 5 | 10,
  previousIds: readonly string[] = [],
  rng: () => number = Math.random
): GrammarExercise[] {
  if (pool.length === 0) return [];
  const targetCount = Math.min(count, pool.length);
  const prevSet = new Set(previousIds);

  const unseen = shuffleArray(
    pool.filter((ex) => !prevSet.has(ex.id)),
    rng
  );
  const seen = shuffleArray(
    pool.filter((ex) => prevSet.has(ex.id)),
    rng
  );

  const selected = [...unseen, ...seen].slice(0, targetCount);

  return selected.map((ex) => {
    if (ex.type === "multiple_choice" && ex.options && ex.options.length > 1) {
      return {
        ...ex,
        options: shuffleArray(ex.options, rng),
      };
    }
    return ex;
  });
}

/**
 * Builds a balanced cross-topic TOEFL ITP mini simulation (approx 60% Structure,
 * 40% Written Expression), drawing across A2-C2 topics first for authentic TOEFL feel.
 */
export function buildToeflMiniSimulation(
  topics: readonly GrammarTopic[],
  count: 5 | 10 = 10,
  previousIds: readonly string[] = [],
  rng: () => number = Math.random
): GrammarExercise[] {
  const toeflReadyTopics = topics.filter(
    (t) => t.level !== "Pre-A1"
  );
  const sourceTopics = toeflReadyTopics.length > 0 ? toeflReadyTopics : topics;

  const structurePool: GrammarExercise[] = [];
  const errorPool: GrammarExercise[] = [];

  for (const topic of sourceTopics) {
    for (const ex of topic.exercises) {
      if (!ex.options || ex.options.length < 4) continue;
      const tagged: GrammarExercise = {
        ...ex,
        topicTitle: topic.title,
        topicLevel: topic.level,
      };
      if (ex.type === "error_identification" || ex.toeflPart === "written_expression") {
        errorPool.push(tagged);
      } else {
        structurePool.push(tagged);
      }
    }
  }

  const desiredErrorCount = count === 10 ? 4 : 2;
  const desiredStructureCount = count - desiredErrorCount;

  const pickedStructure = buildQuizSession(
    structurePool,
    Math.min(desiredStructureCount, structurePool.length) as 5 | 10,
    previousIds,
    rng
  ).slice(0, desiredStructureCount);

  const pickedError = buildQuizSession(
    errorPool,
    Math.min(desiredErrorCount, errorPool.length) as 5 | 10,
    previousIds,
    rng
  ).slice(0, desiredErrorCount);

  // Present Part A (Structure) first, followed by Part B (Written Expression), just like real TOEFL ITP!
  return [...pickedStructure, ...pickedError];
}

function stripJsonCodeFences(raw: string): string {
  const trimmed = raw.trim();
  const fenced = trimmed.match(/^```(?:json)?\s*([\s\S]*?)\s*```$/i);
  return fenced ? fenced[1].trim() : trimmed;
}

const LETTER_TO_INDEX: Record<string, number> = {
  A: 0,
  B: 1,
  C: 2,
  D: 3,
};

/**
 * Pure parser and strict validator for Gemini-generated TOEFL grammar questions.
 */
export function parseGeminiToeflQuestionsJson(
  rawText: string,
  topicId: string,
  topicTitle?: string,
  topicLevel?: CefrLevel
): GrammarExercise[] {
  if (!rawText || !rawText.trim()) return [];

  let parsed: unknown;
  try {
    parsed = JSON.parse(stripJsonCodeFences(rawText));
  } catch {
    return [];
  }

  let rawItems: unknown[] = [];
  if (Array.isArray(parsed)) {
    rawItems = parsed;
  } else if (
    parsed &&
    typeof parsed === "object" &&
    Array.isArray((parsed as Record<string, unknown>).questions)
  ) {
    rawItems = (parsed as Record<string, unknown>).questions as unknown[];
  } else {
    return [];
  }

  const results: GrammarExercise[] = [];
  const timestamp = Date.now();

  for (let i = 0; i < rawItems.length; i += 1) {
    const item = rawItems[i];
    if (!item || typeof item !== "object" || Array.isArray(item)) continue;

    const record = item as Record<string, unknown>;
    const prompt =
      typeof record.prompt === "string"
        ? cleanTranslationText(record.prompt)
        : "";
    const explanation =
      typeof record.explanation === "string"
        ? cleanTranslationText(record.explanation)
        : "";

    const rawOptions = Array.isArray(record.options) ? record.options : [];
    const options = rawOptions
      .filter((opt): opt is string => typeof opt === "string")
      .map(cleanTranslationText)
      .filter((opt) => opt.length > 0);

    // Require exactly 4 distinct options for TOEFL A/B/C/D integrity
    const uniqueOptions = Array.from(new Set(options));
    if (!prompt || !explanation || uniqueOptions.length !== 4) {
      continue;
    }

    // Resolve correct answer cleanly from either exact option string or A/B/C/D letter
    const rawAnswer =
      typeof record.correctAnswer === "string"
        ? cleanTranslationText(record.correctAnswer)
        : typeof record.answer === "string"
        ? cleanTranslationText(record.answer)
        : "";

    let resolvedAnswer = uniqueOptions.find(
      (opt) => opt.toLowerCase() === rawAnswer.toLowerCase()
    );

    if (!resolvedAnswer) {
      const letterMatch = rawAnswer.toUpperCase().match(/^\(?([A-D])\)?$/);
      if (letterMatch) {
        resolvedAnswer = uniqueOptions[LETTER_TO_INDEX[letterMatch[1]]];
      }
    }

    if (!resolvedAnswer) continue;

    const rawType =
      typeof record.type === "string" ? record.type.trim().toLowerCase() : "";
    const hasAllErrorMarkers =
      /\[\[A:[^\]]+\]\]/.test(prompt) &&
      /\[\[B:[^\]]+\]\]/.test(prompt) &&
      /\[\[C:[^\]]+\]\]/.test(prompt) &&
      /\[\[D:[^\]]+\]\]/.test(prompt);

    const isErrorId =
      rawType === "error_identification" && hasAllErrorMarkers;

    const toeflPart: ToeflGrammarPart = isErrorId
      ? "written_expression"
      : "structure";

    const correction =
      typeof record.correction === "string" && record.correction.trim().length > 0
        ? cleanTranslationText(record.correction)
        : undefined;

    results.push({
      id: `ai-${topicId}-${timestamp}-${i + 1}`,
      type: isErrorId ? "error_identification" : "multiple_choice",
      toeflPart,
      prompt,
      options: uniqueOptions,
      acceptedAnswers: [resolvedAnswer],
      correction,
      explanation,
      source: "ai_gemini",
      topicTitle,
      topicLevel,
    });
  }

  return results;
}

export interface UnansweredQuestionInfo {
  index: number;
  questionId: string;
  questionNumber: number;
  pageNumber: number;
  missingCount: number;
}

/**
 * Finds the first unanswered exercise and its target 1-based page number
 * so paginated quizzes can jump straight to incomplete questions on submit.
 */
export function findFirstUnansweredQuestion(
  exercises: readonly GrammarExercise[],
  answers: Readonly<Record<string, string>>,
  pageSize: number = 5
): UnansweredQuestionInfo | null {
  const safePageSize = Math.max(1, pageSize);
  let firstMissingIdx = -1;
  let missingCount = 0;

  for (let i = 0; i < exercises.length; i += 1) {
    const val = (answers[exercises[i].id] ?? "").trim();
    if (val.length === 0) {
      if (firstMissingIdx === -1) firstMissingIdx = i;
      missingCount += 1;
    }
  }

  if (firstMissingIdx === -1) return null;

  return {
    index: firstMissingIdx,
    questionId: exercises[firstMissingIdx].id,
    questionNumber: firstMissingIdx + 1,
    pageNumber: Math.floor(firstMissingIdx / safePageSize) + 1,
    missingCount,
  };
}
