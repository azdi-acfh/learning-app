import { NextRequest, NextResponse } from "next/server";
import { SPEAKING_PROMPTS } from "@/data/speaking/speakingPrompts";
import {
  getClientIdentifier,
  sharedApiRateLimiter,
} from "@/lib/api/rateLimit";
import { generateGeminiSpeakingFeedback } from "@/lib/speaking/geminiSpeakingFeedback";
import { evaluateSpeakingTranscriptLocally } from "@/lib/speaking/speakingFeedbackUtils";
import { sanitizeCustomPromptPayload } from "@/lib/speaking/speakingGenerateUtils";

const SPEAKING_RATE_LIMIT = { limit: 15, windowMs: 60_000 };
const MAX_TRANSCRIPT_LENGTH = 1500;

interface SpeakingFeedbackRequestBody {
  promptId?: unknown;
  transcript?: unknown;
  customPrompt?: unknown;
}

export const maxDuration = 30;

export async function POST(request: NextRequest) {
  const clientIp = getClientIdentifier(request.headers);
  const rateCheck = sharedApiRateLimiter.check(
    `speaking:${clientIp}`,
    SPEAKING_RATE_LIMIT
  );
  if (!rateCheck.allowed) {
    return NextResponse.json(
      {
        error:
          "Permintaan evaluasi speaking terlalu cepat. Coba tunggu sebentar lagi.",
      },
      {
        status: 429,
        headers: { "Retry-After": String(rateCheck.retryAfterSeconds) },
      }
    );
  }

  let body: SpeakingFeedbackRequestBody;
  try {
    body = (await request.json()) as SpeakingFeedbackRequestBody;
  } catch {
    return NextResponse.json(
      { error: "Format permintaan tidak valid." },
      { status: 400 }
    );
  }

  const promptId = typeof body.promptId === "string" ? body.promptId.trim() : "";
  const validatedCustomPrompt =
    body.customPrompt !== undefined
      ? sanitizeCustomPromptPayload(body.customPrompt)
      : null;
  const prompt =
    validatedCustomPrompt ??
    SPEAKING_PROMPTS.find((item) => item.id === promptId);
  if (!prompt) {
    return NextResponse.json(
      { error: "Prompt latihan speaking tidak ditemukan." },
      { status: 404 }
    );
  }

  const rawTranscript =
    typeof body.transcript === "string" ? body.transcript.trim() : "";
  if (!rawTranscript) {
    return NextResponse.json(
      {
        error:
          "Masukkan atau rekam transkrip ucapan Anda terlebih dahulu sebelum meminta evaluasi.",
      },
      { status: 400 }
    );
  }

  const transcript = rawTranscript.slice(0, MAX_TRANSCRIPT_LENGTH);
  const localBaseline = evaluateSpeakingTranscriptLocally({
    transcript,
    promptType: prompt.type,
    sampleAnswer: prompt.sampleAnswer,
    keyTargetWords: prompt.keyTargetWords,
    level: prompt.level,
  });

  const aiResult = await generateGeminiSpeakingFeedback({
    prompt,
    transcript,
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
