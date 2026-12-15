import { stripJsonCodeFences } from "../ai/geminiClient.ts";
import type { ToeflSectionOverviewStat } from "./toeflReadingUtils";
import type {
  ToeflDiscussionPost,
  ToeflSectionId,
  ToeflSpeakingEvaluation,
  ToeflSpeakingPrompt,
  ToeflTrack,
  ToeflWritingEvaluation,
  ToeflWritingPrompt,
} from "../../types/toefl";

const STANCE_MARKERS = [
  "in my opinion",
  "i think",
  "i believe",
  "i agree",
  "i disagree",
  "i support",
  "i prefer",
  "from my perspective",
  "personally",
];

const REASON_TRANSITIONS = [
  "first",
  "second",
  "because",
  "since",
  "for example",
  "for instance",
  "moreover",
  "however",
  "although",
  "while",
  "therefore",
  "thus",
  "as a result",
  "in contrast",
  "furthermore",
];

function cleanStr(raw: unknown, maxLen: number): string {
  if (typeof raw !== "string") return "";
  return raw.replace(/\s+/g, " ").trim().slice(0, maxLen);
}

function clampToRange(value: unknown, min: number, max: number, fallback: number): number {
  const num = Number(value);
  if (!Number.isFinite(num)) return fallback;
  return Math.min(max, Math.max(min, Math.round(num)));
}

function roundToHalfBand(raw: number, maxBand: number): number {
  const clamped = Math.min(maxBand, Math.max(0.5, raw));
  return Math.round(clamped * 2) / 2;
}

export function countToeflWords(text: string): number {
  const trimmed = text.trim();
  if (!trimmed) return 0;
  return trimmed.split(/\s+/).filter(Boolean).length;
}

export function evaluateToeflSpeakingLocally(
  prompt: Pick<ToeflSpeakingPrompt, "promptQuestion" | "title">,
  transcript: string
): ToeflSpeakingEvaluation {
  const cleaned = transcript.trim();
  const wordCount = countToeflWords(cleaned);
  const lower = cleaned.toLowerCase();

  const words = lower.match(/[a-z']+/g) ?? [];
  const uniqueRatio =
    words.length > 0 ? new Set(words).size / words.length : 0;

  const hasStance = STANCE_MARKERS.some((m) => lower.includes(m));
  const transitionHits = REASON_TRANSITIONS.filter((t) =>
    lower.includes(t)
  ).length;
  const hasExample =
    lower.includes("for example") ||
    lower.includes("for instance") ||
    lower.includes("when i") ||
    lower.includes("last semester") ||
    lower.includes("last year");

  const delivery =
    wordCount >= 85
      ? 85
      : wordCount >= 65
      ? 75
      : wordCount >= 45
      ? 62
      : wordCount >= 25
      ? 48
      : 30;

  const languageUse = Math.min(
    92,
    Math.round(
      36 +
        Math.min(28, uniqueRatio * 42) +
        Math.min(24, transitionHits * 8)
    )
  );

  const topicDevelopment = Math.min(
    95,
    Math.round(
      30 +
        (hasStance ? 22 : 0) +
        Math.min(24, transitionHits * 8) +
        (hasExample ? 16 : 0)
    )
  );

  const avgPct = (delivery + languageUse + topicDevelopment) / 3;
  const bandScore =
    wordCount < 10
      ? 0.5
      : roundToHalfBand((avgPct / 100) * 4, 4);
  const percentageScore = Math.round((bandScore / 4) * 100);

  const strengths: string[] = [];
  if (hasStance) {
    strengths.push("Posisi jawaban (setuju/pilih salah satu sisi) sudah disampaikan.");
  }
  if (transitionHits >= 2) {
    strengths.push("Menggunakan kata penghubung argumen (mis. first, because, however).");
  }
  if (hasExample) {
    strengths.push("Menyertakan ilustrasi atau contoh pendukung argumen.");
  }
  if (wordCount >= 65) {
    strengths.push(`Panjang respons (${wordCount} kata) memadai untuk jatah 45 detik.`);
  }
  if (strengths.length === 0) {
    strengths.push("Anda sudah berupaya merespons pertanyaan TOEFL dalam batas waktu.");
  }

  const improvements: string[] = [];
  if (wordCount < 65) {
    improvements.push(
      `Tambah elaborasi agar mendekati 70–100 kata dalam 45 detik (saat ini ${wordCount} kata).`
    );
  }
  if (!hasStance) {
    improvements.push(
      'Buka kalimat pertama dengan sikap tegas seperti "In my opinion..." atau "I firmly believe...".'
    );
  }
  if (!hasExample) {
    improvements.push(
      'Tambahkan 1 contoh spesifik setelah "For example..." agar Topic Development lebih kuat.'
    );
  }
  if (transitionHits < 2) {
    improvements.push(
      'Gunakan penanda alur ("First...", "Second...", "Therefore...") supaya struktur lisan mudah diikuti.'
    );
  }

  return {
    source: "local",
    bandScore,
    percentageScore,
    rubric: {
      delivery,
      languageUse,
      topicDevelopment,
    },
    wordCount,
    coachSummary: `Evaluasi struktur & kelengkapan transkrip untuk "${prompt.title}" (${wordCount} kata). Catatan: penilaian lokal mengukur struktur isi transkrip, bukan pelafalan fonem akustik.`,
    strengths,
    improvements:
      improvements.length > 0
        ? improvements
        : ["Pertahankan struktur 1 opini + 2 alasan + 1 contoh konkret di bawah 45 detik."],
  };
}

export function parseGeminiToeflSpeakingEvalJson(
  rawText: string,
  wordCount: number
): ToeflSpeakingEvaluation | null {
  try {
    const parsed = JSON.parse(stripJsonCodeFences(rawText)) as Record<
      string,
      unknown
    >;
    if (!parsed || typeof parsed !== "object" || Array.isArray(parsed)) {
      return null;
    }

    const rawRubric = (parsed.rubric ?? {}) as Record<string, unknown>;
    const delivery = clampToRange(rawRubric.delivery, 20, 100, 65);
    const languageUse = clampToRange(rawRubric.languageUse, 20, 100, 65);
    const topicDevelopment = clampToRange(
      rawRubric.topicDevelopment,
      20,
      100,
      65
    );

    const rawBand = Number(parsed.bandScore);
    const computedBand = Number.isFinite(rawBand)
      ? roundToHalfBand(rawBand, 4)
      : roundToHalfBand(((delivery + languageUse + topicDevelopment) / 300) * 4, 4);

    const coachSummary = cleanStr(parsed.coachSummary, 400);
    if (!coachSummary) return null;

    const strengths = Array.isArray(parsed.strengths)
      ? parsed.strengths.map((s) => cleanStr(s, 180)).filter(Boolean).slice(0, 4)
      : [];
    const improvements = Array.isArray(parsed.improvements)
      ? parsed.improvements
          .map((s) => cleanStr(s, 200))
          .filter(Boolean)
          .slice(0, 4)
      : [];
    const upgradedAnswer = cleanStr(parsed.upgradedAnswer, 900) || undefined;

    return {
      source: "ai_gemini",
      bandScore: computedBand,
      percentageScore: Math.round((computedBand / 4) * 100),
      rubric: {
        delivery,
        languageUse,
        topicDevelopment,
      },
      wordCount,
      coachSummary,
      strengths:
        strengths.length > 0
          ? strengths
          : ["Ide utama respons sudah relevan dengan pertanyaan."],
      improvements:
        improvements.length > 0
          ? improvements
          : ["Perkaya variasi kosakata akademik dan contoh konkret."],
      ...(upgradedAnswer ? { upgradedAnswer } : {}),
    };
  } catch {
    return null;
  }
}

export function evaluateToeflWritingLocally(
  prompt: ToeflWritingPrompt,
  essay: string
): ToeflWritingEvaluation {
  const cleaned = essay.trim();
  const wordCount = countToeflWords(cleaned);
  const lower = cleaned.toLowerCase();

  const studentNames = prompt.studentPosts.map((p) =>
    p.studentName.toLowerCase()
  );
  const engagesClassmate = studentNames.some((name) => lower.includes(name));
  const transitionHits = REASON_TRANSITIONS.filter((t) =>
    lower.includes(t)
  ).length;
  const sentences = cleaned
    .split(/[.!?]+/)
    .map((s) => s.trim())
    .filter((s) => s.length >= 4);
  const words = lower.match(/[a-z']+/g) ?? [];
  const uniqueRatio =
    words.length > 0 ? new Set(words).size / words.length : 0;

  const corrections: Array<{
    original: string;
    suggested: string;
    reason: string;
  }> = [];

  if (/\bi\s+am\s+agree\b/i.test(cleaned)) {
    corrections.push({
      original: "I am agree",
      suggested: "I agree",
      reason: '"Agree" adalah kata kerja (verb), tidak perlu "am" di depannya.',
    });
  }
  if (/\bdiscuss\s+about\b/i.test(cleaned)) {
    corrections.push({
      original: "discuss about",
      suggested: "discuss",
      reason: '"Discuss" bersifat transitif dan langsung diikuti objek tanpa "about".',
    });
  }
  if (/\bdepend\s+of\b/i.test(cleaned)) {
    corrections.push({
      original: "depend of",
      suggested: "depend on",
      reason: 'Pasangan preposisi yang baku dalam bahasa Inggris adalah "depend on".',
    });
  }
  if (/\s+i\s+/.test(cleaned) || /^i\s+/.test(cleaned)) {
    corrections.push({
      original: "i",
      suggested: "I",
      reason: 'Kata ganti orang pertama tunggal "I" selalu ditulis kapital.',
    });
  }

  const meetsMinWords = wordCount >= prompt.minWords;
  const relevanceAndContribution = Math.min(
    95,
    Math.round(
      34 +
        (meetsMinWords ? 30 : Math.round((wordCount / prompt.minWords) * 24)) +
        (engagesClassmate ? 22 : 6) +
        (STANCE_MARKERS.some((m) => lower.includes(m)) ? 8 : 0)
    )
  );

  const organizationAndElaboration = Math.min(
    94,
    Math.round(
      32 +
        Math.min(28, transitionHits * 7) +
        Math.min(24, sentences.length * 5)
    )
  );

  const languageAndVocabulary = Math.min(
    92,
    Math.max(
      28,
      Math.round(
        38 +
          Math.min(34, uniqueRatio * 48) -
          corrections.length * 6 +
          (sentences.length >= 4 ? 10 : 0)
      )
    )
  );

  const avgPct =
    (relevanceAndContribution +
      organizationAndElaboration +
      languageAndVocabulary) /
    3;
  const bandScore =
    wordCount < 20 ? 0.5 : roundToHalfBand((avgPct / 100) * 5, 5);
  const percentageScore = Math.round((bandScore / 5) * 100);

  const strengths: string[] = [];
  if (meetsMinWords) {
    strengths.push(
      `Memenuhi target panjang Academic Discussion (${wordCount} / min. ${prompt.minWords} kata).`
    );
  }
  if (engagesClassmate) {
    strengths.push(
      "Merujuk langsung kontribusi mahasiswa lain di forum diskusi — nilai tambah penting di rubrik TOEFL iBT."
    );
  }
  if (transitionHits >= 3) {
    strengths.push("Alur argumen terhubung rapi dengan transisi akademik.");
  }
  if (strengths.length === 0) {
    strengths.push("Opini awal sudah merespons topik diskusi profesor.");
  }

  if (corrections.length === 0 && !engagesClassmate) {
    corrections.push({
      original: "Belum menyebut argumen teman kelas",
      suggested: `While ${prompt.studentPosts[1].studentName} makes an interesting point, I believe...`,
      reason:
        "Di TOEFL Writing Academic Discussion, merespons salah satu komentar mahasiswa menambah skor Relevance & Contribution.",
    });
  }

  return {
    source: "local",
    bandScore,
    percentageScore,
    rubric: {
      relevanceAndContribution,
      organizationAndElaboration,
      languageAndVocabulary,
    },
    wordCount,
    coachSummary: `Penilaian lokal rubrik Academic Discussion (${wordCount} kata, target minimal ${prompt.minWords} kata).`,
    strengths,
    corrections,
  };
}

export function parseGeminiToeflWritingEvalJson(
  rawText: string,
  wordCount: number
): ToeflWritingEvaluation | null {
  try {
    const parsed = JSON.parse(stripJsonCodeFences(rawText)) as Record<
      string,
      unknown
    >;
    if (!parsed || typeof parsed !== "object" || Array.isArray(parsed)) {
      return null;
    }

    const rawRubric = (parsed.rubric ?? {}) as Record<string, unknown>;
    const relevanceAndContribution = clampToRange(
      rawRubric.relevanceAndContribution,
      20,
      100,
      68
    );
    const organizationAndElaboration = clampToRange(
      rawRubric.organizationAndElaboration,
      20,
      100,
      68
    );
    const languageAndVocabulary = clampToRange(
      rawRubric.languageAndVocabulary,
      20,
      100,
      68
    );

    const rawBand = Number(parsed.bandScore);
    const bandScore = Number.isFinite(rawBand)
      ? roundToHalfBand(rawBand, 5)
      : roundToHalfBand(
          ((relevanceAndContribution +
            organizationAndElaboration +
            languageAndVocabulary) /
            300) *
            5,
          5
        );

    const coachSummary = cleanStr(parsed.coachSummary, 420);
    if (!coachSummary) return null;

    const strengths = Array.isArray(parsed.strengths)
      ? parsed.strengths.map((s) => cleanStr(s, 180)).filter(Boolean).slice(0, 4)
      : [];

    const corrections: Array<{
      original: string;
      suggested: string;
      reason: string;
    }> = [];
    if (Array.isArray(parsed.corrections)) {
      for (const item of parsed.corrections) {
        if (!item || typeof item !== "object") continue;
        const c = item as Record<string, unknown>;
        const original = cleanStr(c.original, 160);
        const suggested = cleanStr(c.suggested, 200);
        const reason = cleanStr(c.reason, 220);
        if (original && suggested && reason) {
          corrections.push({ original, suggested, reason });
        }
        if (corrections.length >= 4) break;
      }
    }

    const polishedVersion = cleanStr(parsed.polishedVersion, 1400) || undefined;

    return {
      source: "ai_gemini",
      bandScore,
      percentageScore: Math.round((bandScore / 5) * 100),
      rubric: {
        relevanceAndContribution,
        organizationAndElaboration,
        languageAndVocabulary,
      },
      wordCount,
      coachSummary,
      strengths:
        strengths.length > 0
          ? strengths
          : ["Kontribusi diskusi sudah menjawab pertanyaan dosen dengan jelas."],
      corrections,
      ...(polishedVersion ? { polishedVersion } : {}),
    };
  } catch {
    return null;
  }
}

export interface ToeflTrackReadinessSummary {
  track: ToeflTrack;
  completedSections: number;
  totalSections: number;
  averageBestPct: number | null;
  readinessLabel: string;
  estimatedScoreBand: string;
  disclaimer: string;
  advice: string;
  recommendedSection: Exclude<ToeflSectionId, "overview">;
}

export function computeToeflTrackReadinessSummary(
  stats: readonly ToeflSectionOverviewStat[],
  track: ToeflTrack
): ToeflTrackReadinessSummary {
  const totalSections = stats.length;
  const attempted = stats.filter(
    (s) => s.attempts > 0 && s.bestPct !== null
  );
  const completedSections = attempted.length;
  const disclaimer =
    "Estimasi kesiapan latihan internal dari riwayat simulasi Anda — bukan skor resmi ETS.";

  const unattempted = stats.find((s) => s.attempts === 0);
  const lowestAttempted =
    attempted.length > 0
      ? [...attempted].sort(
          (a, b) => (a.bestPct ?? 0) - (b.bestPct ?? 0)
        )[0]
      : undefined;

  const recommendedSection: Exclude<ToeflSectionId, "overview"> =
    unattempted?.section ??
    lowestAttempted?.section ??
    (track === "itp" ? "listening" : "reading");

  if (completedSections === 0) {
    return {
      track,
      completedSections: 0,
      totalSections,
      averageBestPct: null,
      readinessLabel: "Belum Ada Simulasi Tercatat",
      estimatedScoreBand:
        "Selesaikan minimal 1 section Exam Mode untuk melihat estimasi kesiapan",
      disclaimer,
      advice: `Mulai dari section ${recommendedSection.toUpperCase()} untuk mendapatkan tolok ukur kemampuan awal Anda.`,
      recommendedSection,
    };
  }

  const averageBestPct = Math.round(
    attempted.reduce((sum, item) => sum + (item.bestPct ?? 0), 0) /
      attempted.length
  );

  let readinessLabel = "Fondasi Awal";
  let estimatedScoreBand =
    track === "itp"
      ? "Kisaran latihan dasar (setara rentang awal ITP)"
      : "Kisaran latihan dasar (setara rentang awal iBT)";
  let advice =
    "Perkuat ketepatan pemahaman konteks dan kosakata akademik sebelum mengejar kecepatan penuh.";

  if (averageBestPct >= 85) {
    readinessLabel = "Kuat & Siap Ujian";
    estimatedScoreBand =
      track === "itp"
        ? "Performa latihan tinggi (kompetitif untuk target ITP ≥ 550)"
        : "Performa latihan tinggi (kompetitif untuk target iBT kuat)";
    advice =
      completedSections < totalSections
        ? `Pertahankan konsistensi dan lengkapi sisa section (${recommendedSection}) agar gambaran kesiapan jalur ${track.toUpperCase()} utuh.`
        : "Semua section menunjukkan akurasi tinggi. Fokus tingkatkan presisi pada tipe soal yang tersisa.";
  } else if (averageBestPct >= 70) {
    readinessLabel = "Kompetitif (Menengah Atas)";
    estimatedScoreBand =
      track === "itp"
        ? "Performa latihan menengah atas (mendekati target ITP 500–540)"
        : "Performa latihan menengah atas (mendekati target iBT solid)";
    advice = `Tingkatkan skor pada section ${recommendedSection} untuk mendongkrak rata-rata jalur ${track.toUpperCase()} Anda.`;
  } else if (averageBestPct >= 50) {
    readinessLabel = "Menengah Berkembang";
    estimatedScoreBand =
      track === "itp"
        ? "Performa latihan menengah awal (butuh pemantapan ITP)"
        : "Performa latihan menengah awal (butuh pemantapan iBT)";
    advice = `Fokus evaluasi section ${recommendedSection} dan manfaatkan studio latihan harian untuk memperkuat dasar.`;
  }

  return {
    track,
    completedSections,
    totalSections,
    averageBestPct,
    readinessLabel,
    estimatedScoreBand,
    disclaimer,
    advice,
    recommendedSection,
  };
}

export function getToeflBandReadinessMeta(
  bandScore: number,
  maxBand: 4 | 5
): { label: string; variant: "success" | "info" | "warning" } {
  const pct = maxBand > 0 ? Math.round((bandScore / maxBand) * 100) : 0;
  if (pct >= 80) {
    return { label: "Kuat", variant: "success" };
  }
  if (pct >= 60) {
    return { label: "Kompetitif", variant: "info" };
  }
  return { label: "Perlu Penguatan", variant: "warning" };
}

function stripLeadingNumberPrefix(raw: string): string {
  return raw.replace(/^\d+\.\s*/, "").trim();
}

export function parseGeminiToeflSpeakingPromptJson(
  rawText: string,
  fallbackId = "toefl-speaking-ai"
): ToeflSpeakingPrompt | null {
  try {
    const parsed = JSON.parse(stripJsonCodeFences(rawText)) as Record<
      string,
      unknown
    >;
    if (!parsed || typeof parsed !== "object" || Array.isArray(parsed)) {
      return null;
    }

    const title = stripLeadingNumberPrefix(cleanStr(parsed.title, 120));
    const category = cleanStr(parsed.category, 60);
    const promptQuestion = cleanStr(parsed.promptQuestion, 600);
    const modelResponse = cleanStr(parsed.modelResponse, 1400);
    const modelTranslation = cleanStr(parsed.modelTranslation, 1400);

    if (
      !title ||
      !category ||
      promptQuestion.length < 25 ||
      modelResponse.length < 40 ||
      modelTranslation.length < 25
    ) {
      return null;
    }

    const rawLevel = cleanStr(parsed.level, 4).toUpperCase();
    const level: "B2" | "C1" = rawLevel === "C1" ? "C1" : "B2";

    const keyIdeasHint = Array.isArray(parsed.keyIdeasHint)
      ? parsed.keyIdeasHint
          .map((item) => cleanStr(item, 140))
          .filter(Boolean)
          .slice(0, 4)
      : [];

    return {
      id: fallbackId,
      title,
      category,
      level,
      promptQuestion,
      prepSeconds: 15,
      speakSeconds: 45,
      keyIdeasHint:
        keyIdeasHint.length >= 2
          ? keyIdeasHint
          : [
              "Nyatakan pilihan atau opini utama secara tegas",
              "Berikan 2 alasan pendukung dan 1 contoh singkat",
            ],
      modelResponse,
      modelTranslation,
      isAi: true,
    };
  } catch {
    return null;
  }
}

export function parseGeminiToeflWritingPromptJson(
  rawText: string,
  fallbackId = "toefl-writing-ai"
): ToeflWritingPrompt | null {
  try {
    const parsed = JSON.parse(stripJsonCodeFences(rawText)) as Record<
      string,
      unknown
    >;
    if (!parsed || typeof parsed !== "object" || Array.isArray(parsed)) {
      return null;
    }

    const title = stripLeadingNumberPrefix(cleanStr(parsed.title, 120));
    const courseName = cleanStr(parsed.courseName, 80);
    const professorQuestion = cleanStr(parsed.professorQuestion, 700);
    const modelResponse = cleanStr(parsed.modelResponse, 1800);
    const modelTranslation = cleanStr(parsed.modelTranslation, 1800);

    if (
      !title ||
      !courseName ||
      professorQuestion.length < 30 ||
      modelResponse.length < 60 ||
      modelTranslation.length < 30
    ) {
      return null;
    }

    const rawLevel = cleanStr(parsed.level, 4).toUpperCase();
    const level: "B2" | "C1" = rawLevel === "C1" ? "C1" : "B2";

    const rawPosts = Array.isArray(parsed.studentPosts)
      ? parsed.studentPosts
      : [];
    const studentPosts: ToeflDiscussionPost[] = [];
    for (const item of rawPosts) {
      if (!item || typeof item !== "object") continue;
      const post = item as Record<string, unknown>;
      const studentName = cleanStr(post.studentName, 40);
      const stanceLabel = cleanStr(post.stanceLabel, 50);
      const message = cleanStr(post.message, 420);
      if (studentName && stanceLabel && message.length >= 20) {
        studentPosts.push({ studentName, stanceLabel, message });
      }
      if (studentPosts.length >= 2) break;
    }

    if (studentPosts.length !== 2) return null;

    return {
      id: fallbackId,
      title,
      courseName,
      level,
      professorQuestion,
      studentPosts: [studentPosts[0], studentPosts[1]],
      timeLimitSeconds: 600,
      minWords: 100,
      modelResponse,
      modelTranslation,
      isAi: true,
    };
  } catch {
    return null;
  }
}
