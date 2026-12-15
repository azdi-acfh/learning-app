import type {
  LessonExample,
  SpeakingExerciseType,
  SpeakingPrompt,
  SpeakingShadowingLine,
  StarterLevel,
} from "../../types/learning";
import {
  normalizeCefrLevel,
  stripJsonCodeFences,
} from "../ai/geminiClient.ts";

export interface ShadowingVariationResult {
  shadowingLines: SpeakingShadowingLine[];
  promptQuestion?: string;
  sampleAnswer: string;
  sampleTranslation: string;
  keyTargetWords?: string[];
  pronunciationTip?: string;
}

const VALID_EXERCISE_TYPES = new Set<SpeakingExerciseType>([
  "repeat_after_listening",
  "read_aloud",
  "self_introduction",
  "answer_question",
  "guided_dialogue",
  "role_play",
]);

const DEFAULT_TYPE_LABELS: Record<SpeakingExerciseType, string> = {
  repeat_after_listening: "Dengar & Ulangi",
  read_aloud: "Baca Lantang",
  self_introduction: "Perkenalan & Profil",
  answer_question: "Jawab Spontan",
  guided_dialogue: "Dialog Terpandu",
  role_play: "Simulasi Situasi",
};

const DEFAULT_CHECKLIST = [
  "Saya sudah mengucapkan kalimat latihan dengan artikulasi yang jelas dan tempo wajar.",
  "Saya menggunakan kata kunci target sesuai konteks situasi yang diminta.",
  "Saya sudah mendengarkan audio contoh dan memperbaiki bagian yang masih ragu.",
];

export function normalizeSentenceKey(text: string): string {
  return text
    .toLowerCase()
    .replace(/[^\p{L}\p{N}\s]+/gu, " ")
    .replace(/\s+/g, " ")
    .trim();
}

function cleanString(value: unknown, maxLength: number): string {
  if (typeof value !== "string") return "";
  return value.replace(/\s+/g, " ").trim().slice(0, maxLength);
}

function parseExerciseType(raw: unknown): SpeakingExerciseType {
  if (typeof raw === "string") {
    const trimmed = raw.trim() as SpeakingExerciseType;
    if (VALID_EXERCISE_TYPES.has(trimmed)) {
      return trimmed;
    }
  }
  return "role_play";
}

function parseUniqueStringList(
  raw: unknown,
  maxItems: number,
  maxItemLength: number
): string[] {
  if (!Array.isArray(raw)) return [];
  const seen = new Set<string>();
  const result: string[] = [];

  for (const item of raw) {
    const text = cleanString(item, maxItemLength);
    if (!text) continue;
    const key = text.toLowerCase();
    if (seen.has(key)) continue;
    seen.add(key);
    result.push(text);
    if (result.length >= maxItems) break;
  }

  return result;
}

function parseShadowingLines(
  raw: unknown,
  excludeSet: ReadonlySet<string> = new Set()
): SpeakingShadowingLine[] {
  if (!Array.isArray(raw)) return [];
  const seen = new Set<string>();
  const lines: SpeakingShadowingLine[] = [];

  for (const item of raw) {
    if (!item || typeof item !== "object") continue;
    const record = item as Record<string, unknown>;
    const english = cleanString(record.english, 260);
    const indonesian = cleanString(record.indonesian, 260);
    if (!english || !indonesian) continue;

    const normalized = normalizeSentenceKey(english);
    if (!normalized || excludeSet.has(normalized) || seen.has(normalized)) {
      continue;
    }

    seen.add(normalized);
    const focus = cleanString(record.focus, 160);
    lines.push(focus ? { english, indonesian, focus } : { english, indonesian });

    if (lines.length >= 5) break;
  }

  return lines;
}

function parseUsefulExpressions(
  raw: unknown,
  fallbackFromShadowing: readonly SpeakingShadowingLine[]
): LessonExample[] {
  const expressions: LessonExample[] = [];
  const seen = new Set<string>();

  if (Array.isArray(raw)) {
    for (const item of raw) {
      if (!item || typeof item !== "object") continue;
      const record = item as Record<string, unknown>;
      const english = cleanString(record.english, 220);
      const indonesian = cleanString(record.indonesian, 220);
      if (!english || !indonesian) continue;
      const key = normalizeSentenceKey(english);
      if (!key || seen.has(key)) continue;
      seen.add(key);
      expressions.push({ english, indonesian });
      if (expressions.length >= 5) break;
    }
  }

  if (expressions.length < 2) {
    for (const line of fallbackFromShadowing.slice(0, 3)) {
      const key = normalizeSentenceKey(line.english);
      if (!key || seen.has(key)) continue;
      seen.add(key);
      expressions.push({
        english: line.english,
        indonesian: line.indonesian,
      });
    }
  }

  return expressions;
}

export function parseGeminiSpeakingPromptJson(
  rawText: string,
  fallbackLevel: StarterLevel,
  idSeed?: string
): SpeakingPrompt | null {
  try {
    const cleaned = stripJsonCodeFences(rawText);
    const parsed = JSON.parse(cleaned) as Record<string, unknown>;
    if (!parsed || typeof parsed !== "object") return null;

    const title = cleanString(parsed.title, 100);
    const situation = cleanString(parsed.situation, 280);
    const instruction = cleanString(parsed.instruction, 320);
    const promptQuestion = cleanString(parsed.promptQuestion, 280);
    const sampleAnswer = cleanString(parsed.sampleAnswer, 600);
    const sampleTranslation = cleanString(parsed.sampleTranslation, 600);

    if (
      !title ||
      !situation ||
      !instruction ||
      !promptQuestion ||
      !sampleAnswer ||
      !sampleTranslation
    ) {
      return null;
    }

    const shadowingLines = parseShadowingLines(parsed.shadowingLines);
    if (shadowingLines.length < 2) {
      return null;
    }

    const level = normalizeCefrLevel(parsed.level, fallbackLevel) as StarterLevel;
    const type = parseExerciseType(parsed.type);
    const typeLabel =
      cleanString(parsed.typeLabel, 40) || DEFAULT_TYPE_LABELS[type];

    const rawMinutes = Number(parsed.estimatedMinutes);
    const estimatedMinutes = Number.isFinite(rawMinutes)
      ? Math.max(4, Math.min(12, Math.round(rawMinutes)))
      : 6;

    const usefulExpressions = parseUsefulExpressions(
      parsed.usefulExpressions,
      shadowingLines
    );
    const keyTargetWords = parseUniqueStringList(parsed.keyTargetWords, 6, 48);
    const pronunciationTip = cleanString(parsed.pronunciationTip, 260);
    const followUpQuestion = cleanString(parsed.followUpQuestion, 240);
    const parsedChecklist = parseUniqueStringList(parsed.selfChecklist, 4, 160);
    const selfChecklist =
      parsedChecklist.length >= 2 ? parsedChecklist : [...DEFAULT_CHECKLIST];

    const generatedId = idSeed
      ? `ai-speak-${idSeed}`
      : `ai-speak-${Date.now().toString(36)}-${Math.random()
          .toString(36)
          .slice(2, 7)}`;

    return {
      id: generatedId,
      order: 0,
      type,
      typeLabel,
      title,
      level,
      estimatedMinutes,
      isAi: true,
      situation,
      instruction,
      ...(pronunciationTip ? { pronunciationTip } : {}),
      ...(keyTargetWords.length > 0 ? { keyTargetWords } : {}),
      usefulExpressions,
      shadowingLines,
      promptQuestion,
      sampleAnswer,
      sampleTranslation,
      ...(followUpQuestion ? { followUpQuestion } : {}),
      selfChecklist,
    };
  } catch {
    return null;
  }
}

export function parseGeminiShadowingVariationJson(
  rawText: string,
  excludeSentences: readonly string[] = []
): ShadowingVariationResult | null {
  try {
    const cleaned = stripJsonCodeFences(rawText);
    const parsed = JSON.parse(cleaned) as Record<string, unknown>;
    if (!parsed || typeof parsed !== "object") return null;

    const excludeSet = new Set(
      excludeSentences
        .map((sentence) => normalizeSentenceKey(sentence))
        .filter(Boolean)
    );

    const shadowingLines = parseShadowingLines(parsed.shadowingLines, excludeSet);
    if (shadowingLines.length < 2) {
      return null;
    }

    const sampleAnswer = cleanString(parsed.sampleAnswer, 600);
    const sampleTranslation = cleanString(parsed.sampleTranslation, 600);
    if (!sampleAnswer || !sampleTranslation) {
      return null;
    }

    const keyTargetWords = parseUniqueStringList(parsed.keyTargetWords, 6, 48);
    const pronunciationTip = cleanString(parsed.pronunciationTip, 260);
    const promptQuestion = cleanString(parsed.promptQuestion, 280);

    return {
      shadowingLines,
      ...(promptQuestion ? { promptQuestion } : {}),
      sampleAnswer,
      sampleTranslation,
      ...(keyTargetWords.length > 0 ? { keyTargetWords } : {}),
      ...(pronunciationTip ? { pronunciationTip } : {}),
    };
  } catch {
    return null;
  }
}

export function sanitizeCustomPromptPayload(raw: unknown): SpeakingPrompt | null {
  if (!raw || typeof raw !== "object") return null;
  const record = raw as Record<string, unknown>;

  const title = cleanString(record.title, 120);
  const situation = cleanString(record.situation, 320);
  const promptQuestion = cleanString(record.promptQuestion, 320);
  const sampleAnswer = cleanString(record.sampleAnswer, 700);

  if (!title || !situation || !promptQuestion || !sampleAnswer) {
    return null;
  }

  const id = cleanString(record.id, 80) || "custom-speaking-prompt";
  const level = normalizeCefrLevel(record.level, "A1") as StarterLevel;
  const type = parseExerciseType(record.type);
  const typeLabel =
    cleanString(record.typeLabel, 50) || DEFAULT_TYPE_LABELS[type];
  const instruction =
    cleanString(record.instruction, 320) ||
    "Ucapkan respons Anda dengan jelas sesuai konteks situasi di bawah ini.";
  const sampleTranslation = cleanString(record.sampleTranslation, 700);
  const keyTargetWords = parseUniqueStringList(record.keyTargetWords, 8, 50);

  return {
    id,
    order: 0,
    type,
    typeLabel,
    title,
    level,
    estimatedMinutes: 6,
    isAi: true,
    situation,
    instruction,
    ...(keyTargetWords.length > 0 ? { keyTargetWords } : {}),
    usefulExpressions: [],
    promptQuestion,
    sampleAnswer,
    sampleTranslation,
    selfChecklist: [...DEFAULT_CHECKLIST],
  };
}
