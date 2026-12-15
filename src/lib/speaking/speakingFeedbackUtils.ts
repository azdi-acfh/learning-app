import type { SpeakingExerciseType, StarterLevel } from "../../types/learning";
import { stripJsonCodeFences } from "../ai/geminiClient.ts";

export interface SpeakingImprovementItem {
  original: string;
  suggested: string;
  reason: string;
}

export interface SpeakingFeedbackResult {
  source: "ai_gemini" | "local";
  overallScore: number;
  wordCount: number;
  matchedKeywords: string[];
  missingKeywords: string[];
  similarityPct: number | null;
  strengths: string[];
  improvements: SpeakingImprovementItem[];
  naturalVersion?: string;
  coachSummary: string;
}

function normalizeWords(text: string): string {
  return text
    .toLowerCase()
    .replace(/[^a-z0-9'\s-]/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

function tokenizeWords(text: string): string[] {
  const normalized = normalizeWords(text);
  return normalized ? normalized.split(" ") : [];
}

interface LocalPitfallRule {
  pattern: RegExp;
  getImprovement: (match: RegExpMatchArray) => SpeakingImprovementItem;
}

const INDONESIAN_SPEAKING_PITFALLS: readonly LocalPitfallRule[] = [
  {
    pattern: /\bi\s+(?:am|'m)\s+agree\b/i,
    getImprovement: (m) => ({
      original: m[0],
      suggested: "I agree",
      reason:
        "'Agree' adalah kata kerja (Verb), bukan kata sifat — jangan tambahkan 'am' di depannya.",
    }),
  },
  {
    pattern: /\bi\s+(?:am|'m)\s+disagree\b/i,
    getImprovement: (m) => ({
      original: m[0],
      suggested: "I disagree",
      reason:
        "'Disagree' adalah kata kerja aksi sehingga langsung digunakan setelah subjek tanpa 'am'.",
    }),
  },
  {
    pattern:
      /\b(i|he|she|they|we)\s+(?:have|has)\s+(\d+|twenty|thirty|forty|fifty|[a-z-]+)\s+years?\s+old\b/i,
    getImprovement: (m) => {
      const subj = m[1].toLowerCase();
      const be = subj === "i" ? "am" : subj === "he" || subj === "she" ? "is" : "are";
      return {
        original: m[0],
        suggested: `${m[1]} ${be} ${m[2]} years old`,
        reason:
          "Untuk menyatakan usia dalam bahasa Inggris, selalu gunakan 'to be' (am/is/are), bukan 'have/has'.",
      };
    },
  },
  {
    pattern: /\bi\s+(?:am|'m)\s+(go|work|study|live|eat|sleep|like)\b/i,
    getImprovement: (m) => ({
      original: m[0],
      suggested: `I ${m[1].toLowerCase()}`,
      reason:
        "Untuk kebiasaan atau fakta rutin dengan kata kerja aksi, langsung pakai V1 tanpa 'am'.",
    }),
  },
  {
    pattern: /\bdid\s+(you|he|she|they|we|i)\s+went\b/i,
    getImprovement: (m) => ({
      original: m[0],
      suggested: `did ${m[1]} go`,
      reason:
        "Setelah kata bantu lampau 'did', kata kerja wajib kembali ke V1 murni ('go', bukan 'went').",
    }),
  },
  {
    pattern: /\bmore\s+(better|faster|easier|cheaper|bigger)\b/i,
    getImprovement: (m) => ({
      original: m[0],
      suggested: m[1].toLowerCase(),
      reason:
        `Kata '${m[1]}' sudah bermakna 'lebih', sehingga tidak boleh didahului 'more'.`,
    }),
  },
  {
    pattern: /\bdespite\s+of\b/i,
    getImprovement: (m) => ({
      original: m[0],
      suggested: "despite",
      reason:
        "'Despite' tidak memakai kata 'of' (atau gunakan 'in spite of' secara lengkap).",
    }),
  },
  {
    pattern: /\b(he|she|it)\s+don't\b/i,
    getImprovement: (m) => ({
      original: m[0],
      suggested: `${m[1]} doesn't`,
      reason:
        "Subjek tunggal (he/she/it) memakai kata bantu negatif 'doesn't' dalam Simple Present.",
    }),
  },
];

export function evaluateSpeakingTranscriptLocally(input: {
  transcript: string;
  promptType: SpeakingExerciseType;
  sampleAnswer: string;
  keyTargetWords?: string[];
  level: StarterLevel;
}): SpeakingFeedbackResult {
  const cleanTranscript = input.transcript.trim();
  const words = tokenizeWords(cleanTranscript);
  const wordCount = words.length;
  const normalizedHaystack = normalizeWords(cleanTranscript);

  const targets = (input.keyTargetWords ?? []).filter(
    (item) => item.trim().length > 0
  );
  const matchedKeywords: string[] = [];
  const missingKeywords: string[] = [];

  for (const kw of targets) {
    const normalizedKw = normalizeWords(kw);
    if (normalizedKw && normalizedHaystack.includes(normalizedKw)) {
      matchedKeywords.push(kw);
    } else {
      missingKeywords.push(kw);
    }
  }

  let similarityPct: number | null = null;
  if (
    input.promptType === "repeat_after_listening" ||
    input.promptType === "read_aloud"
  ) {
    const targetTokens = Array.from(new Set(tokenizeWords(input.sampleAnswer)));
    const spokenSet = new Set(words);
    if (targetTokens.length > 0) {
      const matchedTokenCount = targetTokens.filter((token) =>
        spokenSet.has(token)
      ).length;
      similarityPct = Math.round((matchedTokenCount / targetTokens.length) * 100);
    } else {
      similarityPct = 0;
    }
  }

  const improvements: SpeakingImprovementItem[] = [];
  for (const rule of INDONESIAN_SPEAKING_PITFALLS) {
    const match = cleanTranscript.match(rule.pattern);
    if (match) {
      improvements.push(rule.getImprovement(match));
    }
  }

  const strengths: string[] = [];
  if (wordCount >= 12) {
    strengths.push(
      `Respons cukup lengkap (${wordCount} kata) untuk melatih kelancaran berbicara.`
    );
  } else if (wordCount >= 5) {
    strengths.push(
      `Anda sudah menjawab dengan kalimat utuh (${wordCount} kata).`
    );
  }

  if (matchedKeywords.length > 0) {
    strengths.push(
      `Berhasil menggunakan ${matchedKeywords.length} ungkapan/kata kunci target (${matchedKeywords.slice(0, 3).join(", ")}).`
    );
  }

  if (similarityPct !== null && similarityPct >= 80) {
    strengths.push(
      `Kesesuaian kata terhadap teks referensi tinggi (${similarityPct}%).`
    );
  }

  if (improvements.length === 0 && wordCount >= 5) {
    strengths.push(
      "Tidak terdeteksi jebakan tata bahasa dasar khas penutur Indonesia."
    );
  }

  if (missingKeywords.length > 0 && improvements.length === 0) {
    improvements.push({
      original: "Kosakata target",
      suggested: `Coba selipkan: ${missingKeywords.slice(0, 3).join(", ")}`,
      reason:
        "Memasukkan frasa kunci level " +
        input.level +
        " akan membuat ucapan Anda terdengar lebih natural dan terstruktur.",
    });
  }

  let score = 45;
  if (wordCount >= 5) score += 15;
  if (wordCount >= 12) score += 10;
  if (targets.length > 0) {
    score += Math.round((matchedKeywords.length / targets.length) * 25);
  } else {
    score += 15;
  }
  if (similarityPct !== null) {
    score = Math.round(score * 0.55 + similarityPct * 0.45);
  }
  score = Math.max(
    10,
    Math.min(100, score - improvements.filter((i) => i.original !== "Kosakata target").length * 10)
  );

  let coachSummary: string;
  if (wordCount < 4) {
    coachSummary =
      "Transkrip masih sangat singkat. Cobalah ucapkan kalimat lengkap (minimal subjek + kata kerja + keterangan) agar latihan speaking lebih efektif.";
  } else if (score >= 80) {
    coachSummary =
      "Bagus sekali! Struktur ucapan Anda sudah jelas dan sesuai dengan target level " +
      input.level +
      ". Coba ulangi satu kali lagi tanpa melihat contoh untuk melatih spontanitas.";
  } else {
    coachSummary =
      "Langkah yang solid! Anda sudah berani menyampaikan ide dalam bahasa Inggris. Perhatikan poin perbaikan di bawah dan dengarkan versi naturalnya sebagai bahan shadowing.";
  }

  return {
    source: "local",
    overallScore: score,
    wordCount,
    matchedKeywords,
    missingKeywords,
    similarityPct,
    strengths,
    improvements,
    naturalVersion: input.sampleAnswer,
    coachSummary,
  };
}

export function parseGeminiSpeakingFeedbackJson(
  rawText: string,
  localBaseline: SpeakingFeedbackResult
): SpeakingFeedbackResult | null {
  if (!rawText || !rawText.trim()) return null;

  let parsed: unknown;
  try {
    parsed = JSON.parse(stripJsonCodeFences(rawText));
  } catch {
    return null;
  }

  if (!parsed || typeof parsed !== "object" || Array.isArray(parsed)) {
    return null;
  }

  const record = parsed as Record<string, unknown>;
  const coachSummary =
    typeof record.coachSummary === "string" ? record.coachSummary.trim() : "";
  if (!coachSummary) return null;

  const rawScore =
    typeof record.overallScore === "number" && Number.isFinite(record.overallScore)
      ? Math.round(record.overallScore)
      : localBaseline.overallScore;
  const overallScore = Math.min(100, Math.max(0, rawScore));

  const strengths = Array.isArray(record.strengths)
    ? record.strengths
        .filter((item): item is string => typeof item === "string")
        .map((item) => item.trim())
        .filter(Boolean)
        .slice(0, 4)
    : localBaseline.strengths;

  const improvements: SpeakingImprovementItem[] = Array.isArray(record.improvements)
    ? record.improvements
        .filter(
          (item): item is Record<string, unknown> =>
            Boolean(item) && typeof item === "object" && !Array.isArray(item)
        )
        .map((item) => ({
          original:
            typeof item.original === "string" ? item.original.trim() : "",
          suggested:
            typeof item.suggested === "string" ? item.suggested.trim() : "",
          reason: typeof item.reason === "string" ? item.reason.trim() : "",
        }))
        .filter((item) => item.original && item.suggested && item.reason)
        .slice(0, 4)
    : localBaseline.improvements;

  const naturalVersion =
    typeof record.naturalVersion === "string" && record.naturalVersion.trim()
      ? record.naturalVersion.trim()
      : localBaseline.naturalVersion;

  return {
    source: "ai_gemini",
    overallScore,
    wordCount: localBaseline.wordCount,
    matchedKeywords: localBaseline.matchedKeywords,
    missingKeywords: localBaseline.missingKeywords,
    similarityPct: localBaseline.similarityPct,
    strengths: strengths.length > 0 ? strengths : localBaseline.strengths,
    improvements,
    naturalVersion,
    coachSummary,
  };
}
