import { NextRequest, NextResponse } from "next/server";
import { getLessonById } from "@/data/lessons/starterLessons";
import {
  getClientIdentifier,
  sharedApiRateLimiter,
} from "@/lib/api/rateLimit";
import { generateGeminiLessonPractice } from "@/lib/learning/geminiLessonPractice";
import { shuffleLessonQuickChecks } from "@/lib/learning/lessonPracticeUtils";

const LESSON_PRACTICE_RATE_LIMIT = { limit: 10, windowMs: 60_000 };

interface LessonPracticeRequestBody {
  lessonId?: unknown;
  excludeQuestions?: unknown;
}

export const maxDuration = 30;

function sanitizeStringList(
  raw: unknown,
  maxItems: number,
  maxLength: number
): string[] {
  if (!Array.isArray(raw)) return [];
  const cleaned: string[] = [];
  for (const item of raw) {
    if (typeof item !== "string") continue;
    const trimmed = item.trim().slice(0, maxLength);
    if (!trimmed) continue;
    cleaned.push(trimmed);
    if (cleaned.length >= maxItems) break;
  }
  return cleaned;
}

export async function POST(request: NextRequest) {
  const clientIp = getClientIdentifier(request.headers);
  const rateCheck = sharedApiRateLimiter.check(
    `lesson-practice:${clientIp}`,
    LESSON_PRACTICE_RATE_LIMIT
  );

  let body: LessonPracticeRequestBody = {};
  try {
    body = (await request.json()) as LessonPracticeRequestBody;
  } catch {
    body = {};
  }

  const lessonId =
    typeof body.lessonId === "string" ? body.lessonId.trim() : "";
  const lesson = lessonId ? getLessonById(lessonId) : undefined;

  if (!lesson) {
    return NextResponse.json(
      { error: "Unit Learning Path tidak ditemukan." },
      { status: 400 }
    );
  }

  const excludeQuestions = sanitizeStringList(body.excludeQuestions, 16, 200);

  if (!rateCheck.allowed) {
    const fallbackQuestions = shuffleLessonQuickChecks(lesson.quickChecks);
    return NextResponse.json(
      {
        questions: fallbackQuestions,
        source: "curated_fallback",
        aiCount: 0,
        patchedCount: fallbackQuestions.length,
        aiConfigured: true,
        fallback: true,
        error:
          "Permintaan soal baru AI terlalu cepat. Menggunakan soal kurasi dengan urutan & opsi yang diacak.",
      },
      {
        status: 429,
        headers: { "Retry-After": String(rateCheck.retryAfterSeconds) },
      }
    );
  }

  const generated = await generateGeminiLessonPractice({
    lesson,
    excludeQuestions,
  });

  if (generated.questions.length === 0) {
    const fallbackQuestions = shuffleLessonQuickChecks(lesson.quickChecks);
    return NextResponse.json({
      questions: fallbackQuestions,
      source: "curated_fallback",
      aiCount: 0,
      patchedCount: fallbackQuestions.length,
      aiConfigured: generated.aiConfigured,
      fallback: true,
      error: generated.error,
    });
  }

  return NextResponse.json({
    questions: generated.questions,
    source: "ai_gemini",
    aiCount: generated.aiCount,
    patchedCount: generated.patchedCount,
    aiConfigured: true,
    fallback: false,
  });
}
