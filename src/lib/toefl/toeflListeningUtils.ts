import { stripJsonCodeFences } from "../ai/geminiClient.ts";
import type {
  ToeflListeningFormat,
  ToeflListeningQuestion,
  ToeflListeningQuestionType,
  ToeflListeningSet,
  ToeflListeningTranscriptLine,
} from "../../types/toefl";

export const TOEFL_LISTENING_FORMAT_META: Record<
  ToeflListeningFormat,
  { label: string; shortLabel: string; trackHint: string }
> = {
  short_dialogue: {
    label: "Short Dialogues (ITP Part A)",
    shortLabel: "Short Dialogue",
    trackHint: "Percakapan 2 giliran bergaya TOEFL ITP Part A & idiom kampus.",
  },
  campus_conversation: {
    label: "Campus Conversation",
    shortLabel: "Campus Conversation",
    trackHint:
      "Dialog mahasiswa dengan staf/dosen tentang layanan kampus atau riset.",
  },
  academic_lecture: {
    label: "Academic Lecture",
    shortLabel: "Academic Lecture",
    trackHint:
      "Cuplikan kuliah akademik profesor (+ pertanyaan klarifikasi mahasiswa).",
  },
};

export const TOEFL_LISTENING_TYPE_META: Record<
  ToeflListeningQuestionType,
  { label: string; shortLabel: string; strategyTip: string }
> = {
  gist_purpose: {
    label: "Gist / Main Purpose",
    shortLabel: "Gist / Purpose",
    strategyTip:
      "Fokus pada 2–3 kalimat awal pembicara pertama saat menjelaskan tujuan kunjungan atau topik utama kuliah.",
  },
  detail: {
    label: "Specific Detail",
    shortLabel: "Detail",
    strategyTip:
      "Catat syarat, angka, pengecualian, atau aturan spesifik sambil mendengarkan—soal detail jarang menguji hafalan angka mentah tanpa konteks.",
  },
  inference: {
    label: "Inference & Next Action",
    shortLabel: "Inference",
    strategyTip:
      "Perhatikan implikasi logis dari jawaban kedua atau kesimpulan pembicaraan (termasuk apa yang kemungkinan dilakukan setelah dialog selesai).",
  },
  speaker_attitude: {
    label: "Speaker Attitude / Tone",
    shortLabel: "Attitude",
    strategyTip:
      "Amati kata penanda sikap (quite the opposite, no problem, unfortunately, nevertheless) yang mengungkap setuju, ragu, atau kecewa.",
  },
  function: {
    label: "Pragmatic Function",
    shortLabel: "Function",
    strategyTip:
      "Tanyakan pada diri sendiri MENGAPA pembicara menyebut contoh/kalimat tertentu (mengoreksi anggapan, memberi contoh, atau menegaskan aturan).",
  },
};

export interface ToeflListeningTypeBreakdown {
  type: ToeflListeningQuestionType;
  label: string;
  shortLabel: string;
  correct: number;
  total: number;
  accuracyPct: number;
  strategyTip: string;
}

export interface ToeflListeningReadiness {
  label: string;
  bandHint: string;
  advice: string;
  variant: "success" | "info" | "warning";
}

export interface ToeflListeningAnalysis {
  correctCount: number;
  totalQuestions: number;
  accuracyPct: number;
  typeBreakdown: ToeflListeningTypeBreakdown[];
  weakestTypes: ToeflListeningTypeBreakdown[];
  readiness: ToeflListeningReadiness;
}

export function getToeflListeningReadiness(
  accuracyPct: number
): ToeflListeningReadiness {
  if (accuracyPct >= 80) {
    return {
      label: "Sangat Tanggap (1x Putar Solid)",
      bandHint:
        "Estimasi latihan TOEFL Listening kuat (bukan skor resmi ETS)",
      advice:
        "Daya tangkap makna dalam sekali dengar sudah sangat baik. Pertahankan kebiasaan mencatat ide utama dan penanda kontras.",
      variant: "success",
    };
  }
  if (accuracyPct >= 60) {
    return {
      label: "Cukup Baik (Perkuat Inferensi Audio)",
      bandHint:
        "Estimasi latihan tingkat menengah TOEFL Listening (bukan skor resmi ETS)",
      advice:
        "Anda menangkap garis besar audio dengan baik. Tinjau transkrip pada soal yang keliru untuk mengenali idiom dan maksud tersirat pembicara.",
      variant: "info",
    };
  }
  return {
    label: "Perlu Latihan Note-Taking & Fokus 1x Putar",
    bandHint:
      "Estimasi latihan tahap awal TOEFL Listening (bukan skor resmi ETS)",
    advice:
      "Gunakan kotak catatan untuk menulis kata kunci pembicara (siapa, masalah, syarat) agar tidak kehilangan detail saat audio berjalan.",
      variant: "warning",
  };
}

export function analyzeToeflListeningResult(
  questions: readonly ToeflListeningQuestion[],
  selectedAnswers: Record<string, number>
): ToeflListeningAnalysis {
  const totalQuestions = questions.length;
  let correctCount = 0;

  const grouped = new Map<
    ToeflListeningQuestionType,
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

  const typeOrder: ToeflListeningQuestionType[] = [
    "gist_purpose",
    "detail",
    "function",
    "speaker_attitude",
    "inference",
  ];

  const typeBreakdown: ToeflListeningTypeBreakdown[] = [];
  for (const qType of typeOrder) {
    const stats = grouped.get(qType);
    if (!stats || stats.total === 0) continue;
    const meta = TOEFL_LISTENING_TYPE_META[qType];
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
    readiness: getToeflListeningReadiness(accuracyPct),
  };
}

function normalizeFormat(raw: unknown): ToeflListeningFormat {
  if (typeof raw === "string") {
    const cleaned = raw.trim().toLowerCase();
    if (cleaned === "short_dialogue") return "short_dialogue";
    if (cleaned === "academic_lecture") return "academic_lecture";
  }
  return "campus_conversation";
}

function normalizeQuestionType(raw: unknown): ToeflListeningQuestionType {
  if (typeof raw !== "string") return "detail";
  const cleaned = raw.trim().toLowerCase();
  if (cleaned === "gist_purpose" || cleaned.includes("gist") || cleaned.includes("purpose")) {
    return "gist_purpose";
  }
  if (cleaned === "inference" || cleaned.includes("infer")) {
    return "inference";
  }
  if (cleaned === "speaker_attitude" || cleaned.includes("attitude") || cleaned.includes("tone")) {
    return "speaker_attitude";
  }
  if (cleaned === "function" || cleaned.includes("func")) {
    return "function";
  }
  return "detail";
}

export function parseGeminiToeflListeningJson(
  rawText: string,
  fallbackId = "toefl-listening-ai"
): ToeflListeningSet | null {
  try {
    const cleaned = stripJsonCodeFences(rawText);
    const parsed = JSON.parse(cleaned) as Record<string, unknown>;
    if (!parsed || typeof parsed !== "object" || Array.isArray(parsed)) {
      return null;
    }

    const title = typeof parsed.title === "string" ? parsed.title.trim() : "";
    const contextLabel =
      typeof parsed.contextLabel === "string" ? parsed.contextLabel.trim() : "";
    if (!title || !contextLabel) return null;

    const format = normalizeFormat(parsed.format);
    const rawLevel =
      typeof parsed.level === "string" ? parsed.level.trim().toUpperCase() : "";
    const level: "B2" | "C1" = rawLevel === "C1" ? "C1" : "B2";

    const rawSeconds = Number(parsed.answerTimeSeconds);
    const answerTimeSeconds = Number.isFinite(rawSeconds)
      ? Math.min(300, Math.max(120, Math.round(rawSeconds)))
      : format === "academic_lecture"
      ? 240
      : format === "short_dialogue"
      ? 180
      : 210;

    const rawTranscript = Array.isArray(parsed.transcript)
      ? parsed.transcript
      : [];
    const transcript: ToeflListeningTranscriptLine[] = [];
    for (const item of rawTranscript) {
      if (!item || typeof item !== "object") continue;
      const line = item as Record<string, unknown>;
      const speaker =
        typeof line.speaker === "string" ? line.speaker.trim() : "";
      const english =
        typeof line.english === "string" ? line.english.trim() : "";
      const indonesian =
        typeof line.indonesian === "string" ? line.indonesian.trim() : "";
      if (!speaker || english.length < 6 || indonesian.length < 6) continue;
      transcript.push({ speaker, english, indonesian });
    }

    if (transcript.length < 4) return null;

    const rawQuestions = Array.isArray(parsed.questions)
      ? parsed.questions
      : [];
    const questions: ToeflListeningQuestion[] = [];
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

      questions.push({
        id: `${fallbackId}-q${idx + 1}`,
        type: normalizeQuestionType(q.type),
        prompt,
        options: uniqueOptions,
        correctIndex,
        explanation,
      });
    }

    if (questions.length < 4) return null;

    return {
      id: fallbackId,
      title,
      format,
      contextLabel,
      level,
      answerTimeSeconds,
      transcript,
      questions,
      isAi: true,
    };
  } catch {
    return null;
  }
}

export function getShortDialogueExchangeLines(
  set: Pick<ToeflListeningSet, "format" | "transcript" | "questions">,
  exchangeIndex: number
): ToeflListeningTranscriptLine[] {
  if (set.transcript.length === 0) return [];
  if (set.format !== "short_dialogue") return set.transcript;

  const totalExchanges = Math.max(1, set.questions.length);
  const safeIndex = Math.max(0, Math.min(exchangeIndex, totalExchanges - 1));
  const linesPerExchange = Math.max(
    1,
    Math.floor(set.transcript.length / totalExchanges)
  );
  const start = safeIndex * linesPerExchange;
  const end =
    safeIndex === totalExchanges - 1
      ? set.transcript.length
      : start + linesPerExchange;

  const slice = set.transcript.slice(start, end);
  return slice.length > 0 ? slice : set.transcript;
}
