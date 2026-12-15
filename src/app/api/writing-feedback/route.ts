import { NextRequest, NextResponse } from "next/server";
import { WRITING_TASKS } from "@/data/writing/writingTasks";
import {
  getClientIdentifier,
  sharedApiRateLimiter,
} from "@/lib/api/rateLimit";
import { generateGeminiWritingFeedback } from "@/lib/writing/geminiWriting";
import {
  evaluateWritingLocally,
  sanitizeCustomWritingTaskPayload,
} from "@/lib/writing/writingFeedbackUtils";

const WRITING_FEEDBACK_RATE_LIMIT = { limit: 15, windowMs: 60_000 };
const MAX_WRITING_LENGTH = 3000;

interface WritingFeedbackRequestBody {
  taskId?: unknown;
  text?: unknown;
  customTask?: unknown;
}

export const maxDuration = 30;

export async function POST(request: NextRequest) {
  const clientIp = getClientIdentifier(request.headers);
  const rateCheck = sharedApiRateLimiter.check(
    `writing-fb:${clientIp}`,
    WRITING_FEEDBACK_RATE_LIMIT
  );
  if (!rateCheck.allowed) {
    return NextResponse.json(
      {
        error:
          "Permintaan evaluasi writing terlalu cepat. Coba tunggu sebentar lagi.",
      },
      {
        status: 429,
        headers: { "Retry-After": String(rateCheck.retryAfterSeconds) },
      }
    );
  }

  let body: WritingFeedbackRequestBody;
  try {
    body = (await request.json()) as WritingFeedbackRequestBody;
  } catch {
    return NextResponse.json(
      { error: "Format permintaan tidak valid." },
      { status: 400 }
    );
  }

  const taskId = typeof body.taskId === "string" ? body.taskId.trim() : "";
  const validatedCustomTask =
    body.customTask !== undefined
      ? sanitizeCustomWritingTaskPayload(body.customTask)
      : null;

  const task =
    validatedCustomTask ?? WRITING_TASKS.find((item) => item.id === taskId);

  if (!task) {
    return NextResponse.json(
      { error: "Tugas writing tidak ditemukan." },
      { status: 404 }
    );
  }

  const rawText = typeof body.text === "string" ? body.text.trim() : "";
  if (rawText.length < 3) {
    return NextResponse.json(
      {
        error:
          "Tulis minimal beberapa kata di editor terlebih dahulu sebelum meminta evaluasi.",
      },
      { status: 400 }
    );
  }

  const text = rawText.slice(0, MAX_WRITING_LENGTH);
  const localBaseline = evaluateWritingLocally({
    text,
    level: task.level,
    minWords: task.minWords,
    targetKeywords: task.targetKeywords,
  });

  const aiResult = await generateGeminiWritingFeedback({
    task,
    text,
    localBaseline,
  });

  if (aiResult.feedback) {
    return NextResponse.json({
      feedback: aiResult.feedback,
      aiConfigured: true,
      fallback: false,
    });
  }

  return NextResponse.json({
    feedback: localBaseline,
    aiConfigured: aiResult.aiConfigured,
    fallback: true,
    notice: aiResult.aiConfigured
      ? aiResult.error ??
        "Layanan AI sedang sibuk, sehingga evaluasi menggunakan analisis lokal LingoPath."
      : "Menggunakan analisis lokal LingoPath (API AI opsional tidak dikonfigurasi).",
  });
}
