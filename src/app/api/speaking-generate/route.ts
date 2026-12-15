import { NextRequest, NextResponse } from "next/server";
import { normalizeCefrLevel } from "@/lib/ai/geminiClient";
import {
  getClientIdentifier,
  sharedApiRateLimiter,
} from "@/lib/api/rateLimit";
import {
  generateGeminiShadowingVariation,
  generateGeminiSpeakingPrompt,
} from "@/lib/speaking/geminiSpeakingGenerate";
import type { SpeakingExerciseType, StarterLevel } from "@/types/learning";

const SPEAKING_GENERATE_RATE_LIMIT = { limit: 12, windowMs: 60_000 };

const VALID_SPEAKING_TYPES = new Set<SpeakingExerciseType>([
  "repeat_after_listening",
  "read_aloud",
  "self_introduction",
  "answer_question",
  "guided_dialogue",
  "role_play",
]);

interface SpeakingGenerateRequestBody {
  mode?: unknown;
  level?: unknown;
  topic?: unknown;
  excludeTitles?: unknown;
  promptType?: unknown;
  title?: unknown;
  situation?: unknown;
  promptQuestion?: unknown;
  excludeSentences?: unknown;
}

function sanitizeStringArray(raw: unknown, maxItems: number, maxLen: number): string[] {
  if (!Array.isArray(raw)) return [];
  const result: string[] = [];
  for (const item of raw) {
    if (typeof item !== "string") continue;
    const trimmed = item.trim().slice(0, maxLen);
    if (!trimmed) continue;
    result.push(trimmed);
    if (result.length >= maxItems) break;
  }
  return result;
}

export const maxDuration = 30;

export async function POST(request: NextRequest) {
  const clientIp = getClientIdentifier(request.headers);
  const rateCheck = sharedApiRateLimiter.check(
    `speaking-gen:${clientIp}`,
    SPEAKING_GENERATE_RATE_LIMIT
  );
  if (!rateCheck.allowed) {
    return NextResponse.json(
      {
        error:
          "Permintaan pembuatan latihan speaking terlalu cepat. Coba tunggu sebentar lagi.",
      },
      {
        status: 429,
        headers: { "Retry-After": String(rateCheck.retryAfterSeconds) },
      }
    );
  }

  let body: SpeakingGenerateRequestBody;
  try {
    body = (await request.json()) as SpeakingGenerateRequestBody;
  } catch {
    return NextResponse.json(
      { error: "Format permintaan tidak valid." },
      { status: 400 }
    );
  }

  const mode = typeof body.mode === "string" ? body.mode.trim() : "";
  if (
    mode !== "custom_topic" &&
    mode !== "random_topic" &&
    mode !== "shadowing_variation"
  ) {
    return NextResponse.json(
      { error: "Mode pembuatan latihan speaking tidak valid." },
      { status: 400 }
    );
  }

  const level = normalizeCefrLevel(body.level, "A1") as StarterLevel;

  if (mode === "custom_topic" || mode === "random_topic") {
    const topic = typeof body.topic === "string" ? body.topic.trim() : "";
    if (mode === "custom_topic" && (topic.length < 2 || topic.length > 120)) {
      return NextResponse.json(
        {
          error:
            "Masukkan topik speaking antara 2 sampai 120 karakter (misal: Interview kerja atau Check-in hotel).",
        },
        { status: 400 }
      );
    }

    const excludeTitles = sanitizeStringArray(body.excludeTitles, 20, 120);
    const result = await generateGeminiSpeakingPrompt({
      level,
      customTopic: mode === "custom_topic" ? topic : undefined,
      excludeTitles,
    });

    if (result.prompt) {
      return NextResponse.json({
        prompt: result.prompt,
        aiConfigured: true,
        fallback: false,
      });
    }

    return NextResponse.json({
      prompt: null,
      aiConfigured: result.aiConfigured,
      fallback: true,
      error: !result.aiConfigured
        ? "Topik kustom AI belum aktif karena GEMINI_API_KEY belum terkonfigurasi. Silakan gunakan topik rekomendasi kurasi di bawah."
        : result.error ??
          "Layanan AI sedang sibuk saat menyusun topik baru. Coba lagi sebentar atau pilih topik kurasi yang tersedia.",
    });
  }

  // shadowing_variation
  const title = typeof body.title === "string" ? body.title.trim().slice(0, 120) : "";
  const situation =
    typeof body.situation === "string" ? body.situation.trim().slice(0, 320) : "";
  const promptQuestion =
    typeof body.promptQuestion === "string"
      ? body.promptQuestion.trim().slice(0, 320)
      : "";

  if (!title || !situation || !promptQuestion) {
    return NextResponse.json(
      {
        error:
          "Data topik tidak lengkap untuk membuat variasi kalimat shadowing baru.",
      },
      { status: 400 }
    );
  }

  const rawPromptType =
    typeof body.promptType === "string"
      ? (body.promptType.trim() as SpeakingExerciseType)
      : undefined;
  const promptType =
    rawPromptType && VALID_SPEAKING_TYPES.has(rawPromptType)
      ? rawPromptType
      : undefined;

  const excludeSentences = sanitizeStringArray(body.excludeSentences, 30, 300);
  const variationResult = await generateGeminiShadowingVariation({
    level,
    promptType,
    title,
    situation,
    promptQuestion,
    excludeSentences,
  });

  if (variationResult.variation) {
    return NextResponse.json({
      variation: variationResult.variation,
      aiConfigured: true,
      fallback: false,
    });
  }

  return NextResponse.json({
    variation: null,
    aiConfigured: variationResult.aiConfigured,
    fallback: true,
    error: !variationResult.aiConfigured
      ? "Variasi kalimat AI belum aktif karena GEMINI_API_KEY belum terkonfigurasi."
      : variationResult.error ??
        "Layanan AI sedang sibuk saat menyusun variasi kalimat baru. Silakan coba lagi sebentar.",
  });
}
