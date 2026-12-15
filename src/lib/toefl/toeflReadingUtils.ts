import { stripJsonCodeFences } from "../ai/geminiClient.ts";
import type { QuizAttempt } from "../../types/learning";
import type {
  ToeflReadingPassage,
  ToeflReadingQuestion,
  ToeflReadingQuestionType,
  ToeflSectionId,
  ToeflTrack,
} from "../../types/toefl";

export const TOEFL_READING_TYPE_META: Record<
  ToeflReadingQuestionType,
  { label: string; shortLabel: string; strategyTip: string }
> = {
  main_idea: {
    label: "Main Idea / Primary Purpose",
    shortLabel: "Main Idea",
    strategyTip:
      "Baca kalimat pertama tiap paragraf dan gabungkan benang merahnya — hindari opsi yang terlalu sempit atau hanya detail dari satu paragraf.",
  },
  detail: {
    label: "Factual Detail",
    shortLabel: "Detail",
    strategyTip:
      "Pindai kata kunci di paragraf rujukan lalu cocokkan parafrase maknanya; jawaban benar jarang menyalin kata per kata secara persis.",
  },
  vocab_in_context: {
    label: "Vocabulary in Context",
    shortLabel: "Vocab Context",
    strategyTip:
      "Uji setiap opsi dengan memasukkannya langsung ke dalam kalimat asal dan cek logika konteks sebelum/sesudahnya.",
  },
  inference: {
    label: "Inference & Implied Meaning",
    shortLabel: "Inference",
    strategyTip:
      "Tarik kesimpulan logis yang langsung ditopang fakta teks tanpa menambahkan asumsi luar atau klaim ekstrem (always/never).",
  },
  negative_factual: {
    label: "Negative Factual (EXCEPT / NOT)",
    shortLabel: "Negative / EXCEPT",
    strategyTip:
      "Eliminasi tiga opsi yang benar-benar tertulis di paragraf rujukan terlebih dahulu; opsi yang tersisa atau bertentangan adalah jawabannya.",
  },
  reference: {
    label: "Pronoun & Phrase Reference",
    shortLabel: "Reference",
    strategyTip:
      "Mundur satu atau dua kalimat sebelum kata ganti (it, they, its, this phrase) dan pastikan kecocokan tunggal/jamak serta maknanya.",
  },
};

export interface ToeflTypeAccuracyBreakdown {
  type: ToeflReadingQuestionType;
  label: string;
  shortLabel: string;
  correct: number;
  total: number;
  accuracyPct: number;
  strategyTip: string;
}

export interface ToeflReadingReadiness {
  label: string;
  bandHint: string;
  advice: string;
  variant: "success" | "info" | "warning";
}

export interface ToeflReadingAnalysis {
  correctCount: number;
  totalQuestions: number;
  accuracyPct: number;
  typeBreakdown: ToeflTypeAccuracyBreakdown[];
  weakestTypes: ToeflTypeAccuracyBreakdown[];
  readiness: ToeflReadingReadiness;
}

export function getToeflReadingReadiness(
  accuracyPct: number
): ToeflReadingReadiness {
  if (accuracyPct >= 83) {
    return {
      label: "Sangat Siap (Akademik Solid)",
      bandHint:
        "Estimasi latihan setara rentang TOEFL Reading kuat (bukan skor resmi ETS)",
      advice:
        "Pemahaman teks akademik dan akurasi inferensi Anda sudah mantap. Pertahankan ritme baca cepat di level C1.",
      variant: "success",
    };
  }
  if (accuracyPct >= 60) {
    return {
      label: "Cukup Baik (Perlu Presisi)",
      bandHint:
        "Estimasi latihan tingkat menengah TOEFL Reading (bukan skor resmi ETS)",
      advice:
        "Dasar pemahaman bacaan sudah terbentuk. Fokus tinjau tipe soal dengan akurasi terendah agar tidak terjebak distraktor ETS.",
      variant: "info",
    };
  }
  return {
    label: "Perlu Penguatan Strategi Reading",
    bandHint:
      "Estimasi latihan tahap awal TOEFL Reading (bukan skor resmi ETS)",
    advice:
      "Perkuat kosakata akademik dan latihan mencari bukti langsung per paragraf sebelum menekan target waktu lebih ketat.",
    variant: "warning",
  };
}

export function analyzeToeflReadingResult(
  questions: readonly ToeflReadingQuestion[],
  selectedAnswers: Record<string, number>
): ToeflReadingAnalysis {
  const totalQuestions = questions.length;
  let correctCount = 0;

  const grouped = new Map<
    ToeflReadingQuestionType,
    { correct: number; total: number }
  >();

  for (const question of questions) {
    const isCorrect = selectedAnswers[question.id] === question.correctIndex;
    if (isCorrect) correctCount += 1;

    const current = grouped.get(question.type) ?? { correct: 0, total: 0 };
    grouped.set(question.type, {
      correct: current.correct + (isCorrect ? 1 : 0),
      total: current.total + 1,
    });
  }

  const accuracyPct =
    totalQuestions > 0 ? Math.round((correctCount / totalQuestions) * 100) : 0;

  const typeOrder: ToeflReadingQuestionType[] = [
    "main_idea",
    "detail",
    "vocab_in_context",
    "reference",
    "negative_factual",
    "inference",
  ];

  const typeBreakdown: ToeflTypeAccuracyBreakdown[] = [];
  for (const qType of typeOrder) {
    const stats = grouped.get(qType);
    if (!stats || stats.total === 0) continue;
    const meta = TOEFL_READING_TYPE_META[qType];
    typeBreakdown.push({
      type: qType,
      label: meta.label,
      shortLabel: meta.shortLabel,
      correct: stats.correct,
      total: stats.total,
      accuracyPct: Math.round((stats.correct / stats.total) * 100),
      strategyTip: meta.strategyTip,
    });
  }

  const weakestTypes = typeBreakdown
    .filter((entry) => entry.accuracyPct < 100)
    .sort((a, b) => a.accuracyPct - b.accuracyPct);

  return {
    correctCount,
    totalQuestions,
    accuracyPct,
    typeBreakdown,
    weakestTypes,
    readiness: getToeflReadingReadiness(accuracyPct),
  };
}

function normalizeQuestionType(raw: unknown): ToeflReadingQuestionType {
  if (typeof raw !== "string") return "detail";
  const normalized = raw.trim().toLowerCase();
  if (normalized === "main_idea" || normalized.includes("main")) {
    return "main_idea";
  }
  if (normalized === "vocab_in_context" || normalized.includes("vocab")) {
    return "vocab_in_context";
  }
  if (normalized === "inference" || normalized.includes("infer")) {
    return "inference";
  }
  if (
    normalized === "negative_factual" ||
    normalized.includes("negative") ||
    normalized.includes("except")
  ) {
    return "negative_factual";
  }
  if (normalized === "reference" || normalized.includes("ref")) {
    return "reference";
  }
  return "detail";
}

export function parseGeminiToeflReadingJson(
  rawText: string,
  fallbackId = "toefl-reading-ai"
): ToeflReadingPassage | null {
  try {
    const cleaned = stripJsonCodeFences(rawText);
    const parsed = JSON.parse(cleaned) as Record<string, unknown>;
    if (!parsed || typeof parsed !== "object" || Array.isArray(parsed)) {
      return null;
    }

    const title = typeof parsed.title === "string" ? parsed.title.trim() : "";
    const academicField =
      typeof parsed.academicField === "string"
        ? parsed.academicField.trim()
        : "";
    if (!title || !academicField) return null;

    const rawLevel =
      typeof parsed.level === "string" ? parsed.level.trim().toUpperCase() : "";
    const level: "B2" | "C1" = rawLevel === "C1" ? "C1" : "B2";

    const rawMinutes = Number(parsed.recommendedMinutes);
    const recommendedMinutes = Number.isFinite(rawMinutes)
      ? Math.min(12, Math.max(6, Math.round(rawMinutes)))
      : level === "C1"
      ? 10
      : 8;

    const paragraphs = Array.isArray(parsed.paragraphs)
      ? parsed.paragraphs
          .map((item) => (typeof item === "string" ? item.trim() : ""))
          .filter((item) => item.length >= 40)
      : [];

    if (paragraphs.length < 3) return null;

    const rawQuestions = Array.isArray(parsed.questions)
      ? parsed.questions
      : [];
    const questions: ToeflReadingQuestion[] = [];

    for (let idx = 0; idx < rawQuestions.length; idx += 1) {
      const item = rawQuestions[idx];
      if (!item || typeof item !== "object") continue;
      const q = item as Record<string, unknown>;

      const prompt = typeof q.prompt === "string" ? q.prompt.trim() : "";
      const explanation =
        typeof q.explanation === "string" ? q.explanation.trim() : "";
      const options = Array.isArray(q.options)
        ? q.options
            .map((opt) => (typeof opt === "string" ? opt.trim() : ""))
            .filter(Boolean)
        : [];
      const uniqueOptions = Array.from(new Set(options));
      const correctIndex = Number(q.correctIndex);

      if (
        !prompt ||
        !explanation ||
        uniqueOptions.length !== 4 ||
        !Number.isInteger(correctIndex) ||
        correctIndex < 0 ||
        correctIndex > 3
      ) {
        continue;
      }

      const rawParagraphRef = Number(q.paragraphRef);
      const paragraphRef =
        Number.isInteger(rawParagraphRef) &&
        rawParagraphRef >= 1 &&
        rawParagraphRef <= paragraphs.length
          ? rawParagraphRef
          : undefined;

      questions.push({
        id: `${fallbackId}-q${idx + 1}`,
        type: normalizeQuestionType(q.type),
        prompt,
        options: uniqueOptions,
        correctIndex,
        explanation,
        ...(paragraphRef ? { paragraphRef } : {}),
      });
    }

    if (questions.length < 4) return null;

    return {
      id: fallbackId,
      title,
      academicField,
      level,
      recommendedMinutes,
      paragraphs,
      questions,
      isAi: true,
    };
  } catch {
    return null;
  }
}

export interface ToeflSectionOverviewStat {
  section: Exclude<ToeflSectionId, "overview">;
  attempts: number;
  bestPct: number | null;
  lastAttemptDate: string | null;
}

function summarizeMatchingAttempts(
  attempts: readonly QuizAttempt[],
  section: Exclude<ToeflSectionId, "overview">
): ToeflSectionOverviewStat {
  let count = 0;
  let bestPct: number | null = null;
  let lastAttemptDate: string | null = null;

  for (const attempt of attempts) {
    if (attempt.totalQuestions <= 0) continue;
    count += 1;
    const pct = Math.round((attempt.score / attempt.totalQuestions) * 100);
    if (bestPct === null || pct > bestPct) {
      bestPct = pct;
    }
    if (
      lastAttemptDate === null ||
      attempt.attemptedAt.localeCompare(lastAttemptDate) > 0
    ) {
      lastAttemptDate = attempt.attemptedAt;
    }
  }

  return {
    section,
    attempts: count,
    bestPct,
    lastAttemptDate,
  };
}

export function computeToeflOverviewStats(
  quizAttempts: readonly QuizAttempt[],
  track: ToeflTrack
): ToeflSectionOverviewStat[] {
  const reading = summarizeMatchingAttempts(
    quizAttempts.filter((a) => a.lessonId.startsWith("toefl-reading-")),
    "reading"
  );
  const structure = summarizeMatchingAttempts(
    quizAttempts.filter((a) => a.lessonId === "grammar-toefl-mini-simulation"),
    "structure"
  );
  const listening = summarizeMatchingAttempts(
    quizAttempts.filter((a) => a.lessonId.startsWith("toefl-listening-")),
    "listening"
  );
  const speaking = summarizeMatchingAttempts(
    quizAttempts.filter((a) => a.lessonId.startsWith("toefl-speaking-")),
    "speaking"
  );
  const writing = summarizeMatchingAttempts(
    quizAttempts.filter((a) => a.lessonId.startsWith("toefl-writing-")),
    "writing"
  );

  return track === "itp"
    ? [listening, structure, reading]
    : [reading, listening, speaking, writing];
}

export function extractTargetPhrasesForParagraph(
  questions: readonly ToeflReadingQuestion[],
  paragraphNumber: number
): string[] {
  const phrases: string[] = [];
  const seen = new Set<string>();

  for (const question of questions) {
    if (
      question.type !== "vocab_in_context" &&
      question.type !== "reference"
    ) {
      continue;
    }
    if (question.paragraphRef !== paragraphNumber) {
      continue;
    }

    const matches = question.prompt.matchAll(/"([^"]{2,60})"/g);
    for (const match of matches) {
      const phrase = match[1].trim();
      const lower = phrase.toLowerCase();
      if (!phrase || seen.has(lower)) continue;
      seen.add(lower);
      phrases.push(phrase);
    }
  }

  return phrases;
}

function escapeRegexLiteral(raw: string): string {
  return raw.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}

export function splitParagraphByHighlights(
  paragraph: string,
  phrases: readonly string[]
): Array<{ text: string; highlighted: boolean }> {
  const validPhrases = Array.from(
    new Set(phrases.map((p) => p.trim()).filter((p) => p.length >= 2))
  ).sort((a, b) => b.length - a.length);

  if (validPhrases.length === 0 || !paragraph) {
    return [{ text: paragraph, highlighted: false }];
  }

  const patternParts = validPhrases.map((phrase) => {
    const escaped = escapeRegexLiteral(phrase);
    const startsWithWord = /^[a-zA-Z0-9]/.test(phrase);
    const endsWithWord = /[a-zA-Z0-9]$/.test(phrase);
    return `${startsWithWord ? "\\b" : ""}${escaped}${
      endsWithWord ? "\\b" : ""
    }`;
  });

  const regex = new RegExp(`(${patternParts.join("|")})`, "gi");
  const segments: Array<{ text: string; highlighted: boolean }> = [];
  let lastIndex = 0;

  for (const match of paragraph.matchAll(regex)) {
    const matchIndex = match.index ?? -1;
    if (matchIndex < 0) continue;
    if (matchIndex > lastIndex) {
      segments.push({
        text: paragraph.slice(lastIndex, matchIndex),
        highlighted: false,
      });
    }
    segments.push({
      text: match[0],
      highlighted: true,
    });
    lastIndex = matchIndex + match[0].length;
  }

  if (lastIndex < paragraph.length) {
    segments.push({
      text: paragraph.slice(lastIndex),
      highlighted: false,
    });
  }

  return segments.length > 0
    ? segments
    : [{ text: paragraph, highlighted: false }];
}
