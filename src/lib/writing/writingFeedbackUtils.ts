import type {
  LessonExample,
  StarterLevel,
  WritingTask,
} from "../../types/learning";
import {
  normalizeCefrLevel,
  stripJsonCodeFences,
} from "../ai/geminiClient.ts";

export interface WritingRubricScores {
  taskAchievement: number;
  grammarAccuracy: number;
  vocabularyCohesion: number;
  mechanics: number;
}

export interface WritingCorrectionItem {
  original: string;
  suggested: string;
  reason: string;
}

export interface WritingFeedbackResult {
  source: "local" | "ai_gemini";
  overallScore: number;
  rubric: WritingRubricScores;
  wordCount: number;
  sentenceCount: number;
  minWordsTarget: number | null;
  matchedKeywords: string[];
  missingKeywords: string[];
  coachSummary: string;
  strengths: string[];
  corrections: WritingCorrectionItem[];
  polishedVersion?: string;
}

const DEFAULT_WRITING_CHECKLIST = [
  "Saya sudah menjawab instruksi tugas dan menulis sesuai urutan kerangka.",
  "Saya sudah mengecek penggunaan huruf kapital, kata 'I', dan tanda baca akhir.",
  "Saya sudah menggunakan kata kunci target secara alami.",
];

function cleanString(value: unknown, maxLength: number): string {
  if (typeof value !== "string") return "";
  return value.replace(/\s+/g, " ").trim().slice(0, maxLength);
}

function cleanMultilineString(value: unknown, maxLength: number): string {
  if (typeof value !== "string") return "";
  return value.trim().slice(0, maxLength);
}

function clampScore(raw: unknown, fallback: number): number {
  const numeric = Number(raw);
  if (!Number.isFinite(numeric)) return fallback;
  return Math.max(0, Math.min(100, Math.round(numeric)));
}

function parseStringArray(
  raw: unknown,
  maxItems: number,
  maxItemLength: number
): string[] {
  if (!Array.isArray(raw)) return [];
  const seen = new Set<string>();
  const result: string[] = [];

  for (const item of raw) {
    const cleaned = cleanString(item, maxItemLength);
    if (!cleaned) continue;
    const key = cleaned.toLowerCase();
    if (seen.has(key)) continue;
    seen.add(key);
    result.push(cleaned);
    if (result.length >= maxItems) break;
  }

  return result;
}

export function countWritingWords(text: string): number {
  const trimmed = text.trim();
  if (!trimmed) return 0;
  return trimmed.split(/\s+/).length;
}

export function countWritingSentences(text: string): number {
  const trimmed = text.trim();
  if (!trimmed) return 0;
  const segments = trimmed
    .split(/[.!?]+(?:\s+|$)/)
    .map((part) => part.trim())
    .filter(Boolean);
  return Math.max(1, segments.length);
}

export function evaluateWritingLocally(input: {
  text: string;
  level: StarterLevel;
  minWords?: number;
  targetKeywords?: string[];
}): WritingFeedbackResult {
  const trimmed = input.text.trim();
  const wordCount = countWritingWords(trimmed);
  const sentenceCount = countWritingSentences(trimmed);
  const minWordsTarget =
    typeof input.minWords === "number" && input.minWords > 0
      ? input.minWords
      : null;

  const lowerText = trimmed.toLowerCase();
  const targetKeywords = input.targetKeywords ?? [];
  const matchedKeywords = targetKeywords.filter((kw) =>
    lowerText.includes(kw.toLowerCase())
  );
  const missingKeywords = targetKeywords.filter(
    (kw) => !lowerText.includes(kw.toLowerCase())
  );

  const corrections: WritingCorrectionItem[] = [];

  const pushCorrection = (
    original: string,
    suggested: string,
    reason: string
  ) => {
    if (corrections.length >= 4) return;
    if (
      corrections.some(
        (item) => item.original.toLowerCase() === original.toLowerCase()
      )
    ) {
      return;
    }
    corrections.push({ original, suggested, reason });
  };

  // Indonesian-learner grammar pitfall checks
  if (/\bi am agree\b/i.test(trimmed)) {
    pushCorrection(
      "I am agree",
      "I agree",
      "'Agree' adalah kata kerja (verb), sehingga dalam Simple Present tidak memakai 'am' sebelumnya."
    );
  }

  const veryVerbMatch = trimmed.match(/\bi very (like|love|enjoy|want)\b/i);
  if (veryVerbMatch) {
    const verb = veryVerbMatch[1].toLowerCase();
    pushCorrection(
      veryVerbMatch[0],
      `I really ${verb}`,
      "Untuk memperkuat kata kerja seperti 'like/love/enjoy/want', gunakan 'really' atau 'very much' di akhir kalimat."
    );
  }

  const amVerbMatch = trimmed.match(
    /\bi am (go|went|eat|drink|study|work|live|have|like)\b/i
  );
  if (amVerbMatch) {
    const verb = amVerbMatch[1].toLowerCase();
    pushCorrection(
      amVerbMatch[0],
      `I ${verb}`,
      "Dalam kalimat aktif Simple Present/Past, jangan menggabungkan 'am' dengan kata kerja bentuk dasar atau V2."
    );
  }

  const ageHaveMatch = trimmed.match(
    /\b(i|he|she|we|they)\s+(have|has)\s+(\d{1,2})\s+years old\b/i
  );
  if (ageHaveMatch) {
    const subj = ageHaveMatch[1].toLowerCase();
    const age = ageHaveMatch[3];
    const beVerb =
      subj === "i" ? "am" : subj === "he" || subj === "she" ? "is" : "are";
    pushCorrection(
      ageHaveMatch[0],
      `${subj === "i" ? "I" : subj} ${beVerb} ${age} years old`,
      "Dalam bahasa Inggris, usia dinyatakan dengan 'to be' (am/is/are), bukan 'have/has'."
    );
  }

  const doubleComparative = trimmed.match(
    /\bmore\s+(better|faster|easier|bigger|smaller|nicer|harder)\b/i
  );
  if (doubleComparative) {
    pushCorrection(
      doubleComparative[0],
      doubleComparative[1].toLowerCase(),
      `Kata '${doubleComparative[1].toLowerCase()}' sudah bermakna 'lebih ...', jadi tidak perlu diawali 'more'.`
    );
  }

  // Mechanics checks
  let mechanicDeductions = 0;
  if (/\bi\b/.test(trimmed)) {
    mechanicDeductions += 12;
    pushCorrection(
      "... i ...",
      "... I ...",
      "Kata ganti orang pertama 'I' dalam bahasa Inggris selalu ditulis dengan huruf kapital."
    );
  }

  if (trimmed.length > 0 && /^[a-z]/.test(trimmed)) {
    mechanicDeductions += 10;
    pushCorrection(
      trimmed.slice(0, Math.min(24, trimmed.length)),
      trimmed.charAt(0).toUpperCase() + trimmed.slice(1, Math.min(24, trimmed.length)),
      "Awali kalimat pertama Anda dengan huruf kapital."
    );
  }

  if (trimmed.length > 0 && !/[.!?]$/.test(trimmed)) {
    mechanicDeductions += 10;
    pushCorrection(
      trimmed.slice(Math.max(0, trimmed.length - 20)),
      `${trimmed.slice(Math.max(0, trimmed.length - 20))}.`,
      "Akhiri paragraf atau kalimat terakhir Anda dengan tanda titik (.), tanda tanya (?), atau seru (!)."
    );
  }

  const duplicateWordMatch = trimmed.match(/\b([a-z]{2,})\s+\1\b/i);
  if (duplicateWordMatch) {
    mechanicDeductions += 8;
    pushCorrection(
      duplicateWordMatch[0],
      duplicateWordMatch[1],
      "Ada kata yang tertulis dua kali berturut-turut; hapus pengulangan yang tidak perlu."
    );
  }

  // Honest rubric calculations
  const wordRatio = minWordsTarget
    ? Math.min(1, wordCount / minWordsTarget)
    : Math.min(1, wordCount / 20);
  const keywordRatio =
    targetKeywords.length > 0
      ? matchedKeywords.length / targetKeywords.length
      : 0.7;

  const taskAchievement = clampScore(
    45 + wordRatio * 38 + keywordRatio * 17,
    55
  );

  const grammarPenaltyCount = corrections.filter(
    (c) =>
      !c.reason.includes("huruf kapital") &&
      !c.reason.includes("tanda titik") &&
      !c.reason.includes("dua kali")
  ).length;
  const grammarAccuracy = clampScore(
    (wordCount >= 6 ? 84 : 68) - grammarPenaltyCount * 12,
    72
  );

  const uniqueWordCount = new Set(
    lowerText.split(/\s+/).map((w) => w.replace(/[^a-z']/g, "")).filter(Boolean)
  ).size;
  const lexicalBonus = wordCount > 0 ? Math.min(20, (uniqueWordCount / wordCount) * 24) : 0;
  const cohesionBonus = sentenceCount >= 2 ? 12 : 4;
  const vocabularyCohesion = clampScore(
    52 + lexicalBonus + keywordRatio * 16 + cohesionBonus,
    65
  );

  const mechanics = clampScore(
    (wordCount >= 4 ? 92 : 76) - mechanicDeductions,
    80
  );

  const overallScore = clampScore(
    taskAchievement * 0.3 +
      grammarAccuracy * 0.3 +
      vocabularyCohesion * 0.2 +
      mechanics * 0.2,
    65
  );

  const strengths: string[] = [];
  if (minWordsTarget && wordCount >= minWordsTarget) {
    strengths.push(
      `Panjang tulisan sudah memenuhi target (${wordCount}/${minWordsTarget} kata).`
    );
  } else if (wordCount >= 10) {
    strengths.push(`Sudah berhasil menuangkan ide dalam ${wordCount} kata dan ${sentenceCount} kalimat.`);
  }
  if (matchedKeywords.length > 0) {
    strengths.push(
      `Berhasil menggunakan kata kunci target: ${matchedKeywords.join(", ")}.`
    );
  }
  if (mechanicDeductions === 0 && trimmed.length > 0) {
    strengths.push(
      "Penulisan huruf kapital awal, kata 'I', dan tanda baca akhir sudah rapi."
    );
  }
  if (strengths.length === 0 && trimmed.length > 0) {
    strengths.push("Sudah berani menulis kalimat bahasa Inggris secara mandiri.");
  }

  let coachSummary = `Tulisan level ${input.level} Anda berjumlah ${wordCount} kata. `;
  if (corrections.length === 0 && (!minWordsTarget || wordCount >= minWordsTarget)) {
    coachSummary +=
      "Struktur dasar dan mekanik penulisan sudah terlihat rapi; coba cek kembali alur antar kalimat atau variasi kosakata agar makin natural.";
  } else if (minWordsTarget && wordCount < minWordsTarget) {
    coachSummary += `Tambahkan sekitar ${
      minWordsTarget - wordCount
    } kata lagi agar target tugas tercapai sambil memperbaiki catatan di bawah.`;
  } else {
    coachSummary +=
      "Periksa koreksi struktur dan mekanik di bawah lalu revisi langsung di editor.";
  }

  return {
    source: "local",
    overallScore,
    rubric: {
      taskAchievement,
      grammarAccuracy,
      vocabularyCohesion,
      mechanics,
    },
    wordCount,
    sentenceCount,
    minWordsTarget,
    matchedKeywords,
    missingKeywords,
    coachSummary,
    strengths: strengths.slice(0, 3),
    corrections,
  };
}

export function parseGeminiWritingFeedbackJson(
  rawText: string,
  localBaseline: WritingFeedbackResult
): WritingFeedbackResult | null {
  try {
    const cleaned = stripJsonCodeFences(rawText);
    const parsed = JSON.parse(cleaned) as Record<string, unknown>;
    if (!parsed || typeof parsed !== "object") return null;

    const coachSummary = cleanString(parsed.coachSummary, 380);
    if (!coachSummary) return null;

    const rubricObj =
      parsed.rubric && typeof parsed.rubric === "object"
        ? (parsed.rubric as Record<string, unknown>)
        : {};

    const rubric: WritingRubricScores = {
      taskAchievement: clampScore(
        rubricObj.taskAchievement,
        localBaseline.rubric.taskAchievement
      ),
      grammarAccuracy: clampScore(
        rubricObj.grammarAccuracy,
        localBaseline.rubric.grammarAccuracy
      ),
      vocabularyCohesion: clampScore(
        rubricObj.vocabularyCohesion,
        localBaseline.rubric.vocabularyCohesion
      ),
      mechanics: clampScore(
        rubricObj.mechanics,
        localBaseline.rubric.mechanics
      ),
    };

    const overallScore = clampScore(
      parsed.overallScore,
      Math.round(
        (rubric.taskAchievement +
          rubric.grammarAccuracy +
          rubric.vocabularyCohesion +
          rubric.mechanics) /
          4
      )
    );

    const strengths = parseStringArray(parsed.strengths, 3, 200);
    const corrections: WritingCorrectionItem[] = [];
    if (Array.isArray(parsed.corrections)) {
      for (const item of parsed.corrections) {
        if (!item || typeof item !== "object") continue;
        const rec = item as Record<string, unknown>;
        const original = cleanString(rec.original, 180);
        const suggested = cleanString(rec.suggested, 180);
        const reason = cleanString(rec.reason, 220);
        if (!original || !suggested || !reason) continue;
        corrections.push({ original, suggested, reason });
        if (corrections.length >= 4) break;
      }
    }

    const polishedVersion = cleanMultilineString(parsed.polishedVersion, 1200);

    return {
      source: "ai_gemini",
      overallScore,
      rubric,
      wordCount: localBaseline.wordCount,
      sentenceCount: localBaseline.sentenceCount,
      minWordsTarget: localBaseline.minWordsTarget,
      matchedKeywords: localBaseline.matchedKeywords,
      missingKeywords: localBaseline.missingKeywords,
      coachSummary,
      strengths: strengths.length > 0 ? strengths : localBaseline.strengths,
      corrections,
      ...(polishedVersion ? { polishedVersion } : {}),
    };
  } catch {
    return null;
  }
}

export function parseGeminiWritingTaskJson(
  rawText: string,
  fallbackLevel: StarterLevel,
  idSeed?: string
): WritingTask | null {
  try {
    const cleaned = stripJsonCodeFences(rawText);
    const parsed = JSON.parse(cleaned) as Record<string, unknown>;
    if (!parsed || typeof parsed !== "object") return null;

    const title = cleanString(parsed.title, 100);
    const instruction = cleanString(parsed.instruction, 340);
    const targetDescription = cleanString(parsed.targetDescription, 200);
    const sampleAnswer = cleanMultilineString(parsed.sampleAnswer, 1000);
    const sampleTranslation = cleanMultilineString(parsed.sampleTranslation, 1000);

    if (
      !title ||
      !instruction ||
      !targetDescription ||
      !sampleAnswer ||
      !sampleTranslation
    ) {
      return null;
    }

    const structureSteps = parseStringArray(parsed.structureSteps, 5, 180);
    if (structureSteps.length < 2) return null;

    const usefulPhrases: LessonExample[] = [];
    const seenPhrase = new Set<string>();
    if (Array.isArray(parsed.usefulPhrases)) {
      for (const item of parsed.usefulPhrases) {
        if (!item || typeof item !== "object") continue;
        const rec = item as Record<string, unknown>;
        const english = cleanString(rec.english, 160);
        const indonesian = cleanString(rec.indonesian, 160);
        if (!english || !indonesian) continue;
        const key = english.toLowerCase();
        if (seenPhrase.has(key)) continue;
        seenPhrase.add(key);
        usefulPhrases.push({ english, indonesian });
        if (usefulPhrases.length >= 4) break;
      }
    }
    if (usefulPhrases.length < 2) return null;

    const level = normalizeCefrLevel(parsed.level, fallbackLevel) as StarterLevel;
    const rawMinutes = Number(parsed.estimatedMinutes);
    const estimatedMinutes = Number.isFinite(rawMinutes)
      ? Math.max(6, Math.min(20, Math.round(rawMinutes)))
      : 10;

    const rawMinWords = Number(parsed.minWords);
    const minWords = Number.isFinite(rawMinWords)
      ? Math.max(15, Math.min(150, Math.round(rawMinWords)))
      : 35;

    const grammarFocus = cleanString(parsed.grammarFocus, 140);
    const targetKeywords = parseStringArray(parsed.targetKeywords, 6, 40);
    const parsedChecklist = parseStringArray(parsed.selfChecklist, 4, 160);
    const selfChecklist =
      parsedChecklist.length >= 2
        ? parsedChecklist
        : [...DEFAULT_WRITING_CHECKLIST];

    const id = idSeed
      ? `ai-write-${idSeed}`
      : `ai-write-${Date.now().toString(36)}-${Math.random()
          .toString(36)
          .slice(2, 7)}`;

    return {
      id,
      order: 0,
      title,
      level,
      mode: "open_prompt",
      estimatedMinutes,
      isAi: true,
      instruction,
      targetDescription,
      ...(grammarFocus ? { grammarFocus } : {}),
      structureSteps,
      usefulPhrases,
      ...(targetKeywords.length > 0 ? { targetKeywords } : {}),
      minWords,
      sampleAnswer,
      sampleTranslation,
      selfChecklist,
    };
  } catch {
    return null;
  }
}

export function sanitizeCustomWritingTaskPayload(
  raw: unknown
): WritingTask | null {
  if (!raw || typeof raw !== "object") return null;
  const rec = raw as Record<string, unknown>;

  const title = cleanString(rec.title, 120);
  const instruction = cleanString(rec.instruction, 360);
  if (!title || !instruction) return null;

  const id = cleanString(rec.id, 80) || "custom-writing-task";
  const level = normalizeCefrLevel(rec.level, "A1") as StarterLevel;
  const targetDescription =
    cleanString(rec.targetDescription, 200) ||
    "Tulisan terstruktur sesuai instruksi dan level CEFR.";
  const rawMinWords = Number(rec.minWords);
  const minWords =
    Number.isFinite(rawMinWords) && rawMinWords > 0
      ? Math.max(5, Math.min(200, Math.round(rawMinWords)))
      : undefined;
  const targetKeywords = parseStringArray(rec.targetKeywords, 8, 45);
  const sampleAnswer = cleanMultilineString(rec.sampleAnswer, 1200);
  const sampleTranslation = cleanMultilineString(rec.sampleTranslation, 1200);
  const grammarFocus = cleanString(rec.grammarFocus, 140);

  return {
    id,
    order: 0,
    title,
    level,
    mode: "open_prompt",
    estimatedMinutes: 10,
    isAi: true,
    instruction,
    targetDescription,
    ...(grammarFocus ? { grammarFocus } : {}),
    ...(targetKeywords.length > 0 ? { targetKeywords } : {}),
    ...(minWords ? { minWords } : {}),
    sampleAnswer,
    sampleTranslation,
    selfChecklist: [...DEFAULT_WRITING_CHECKLIST],
  };
}
