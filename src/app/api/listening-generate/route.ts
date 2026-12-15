import { NextRequest, NextResponse } from "next/server";
import { normalizeCefrLevel } from "@/lib/ai/geminiClient";
import {
  getClientIdentifier,
  sharedApiRateLimiter,
} from "@/lib/api/rateLimit";
import { generateGeminiListeningExercise } from "@/lib/listening/geminiListening";
import type { StarterLevel } from "@/types/learning";

const LISTENING_GENERATE_RATE_LIMIT = { limit: 12, windowMs: 60_000 };

interface ListeningGenerateRequestBody {
  mode?: unknown;
  level?: unknown;
  topic?: unknown;
  excludeTitles?: unknown;
}

function sanitizeStringArray(
  raw: unknown,
  maxItems: number,
  maxLen: number
): string[] {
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
    `listening-gen:${clientIp}`,
    LISTENING_GENERATE_RATE_LIMIT
  );
  if (!rateCheck.allowed) {
    return NextResponse.json(
      {
        error:
          "Permintaan pembuatan audio listening terlalu cepat. Coba tunggu sebentar lagi.",
      },
      {
        status: 429,
        headers: { "Retry-After": String(rateCheck.retryAfterSeconds) },
      }
    );
  }

  let body: ListeningGenerateRequestBody;
  try {
    body = (await request.json()) as ListeningGenerateRequestBody;
  } catch {
    return NextResponse.json(
      { error: "Format permintaan tidak valid." },
      { status: 400 }
    );
  }

  const mode = typeof body.mode === "string" ? body.mode.trim() : "";
  if (mode !== "custom_topic" && mode !== "random_topic") {
    return NextResponse.json(
      { error: "Mode pembuatan latihan listening tidak valid." },
      { status: 400 }
    );
  }

  const topic = typeof body.topic === "string" ? body.topic.trim() : "";
  if (mode === "custom_topic" && (topic.length < 2 || topic.length > 120)) {
    return NextResponse.json(
      {
        error:
          "Masukkan topik audio antara 2 sampai 120 karakter (misal: Pengumuman bandara atau Meeting tim).",
      },
      { status: 400 }
    );
  }

  const level = normalizeCefrLevel(body.level, "A1") as StarterLevel;
  const excludeTitles = sanitizeStringArray(body.excludeTitles, 20, 120);

  const result = await generateGeminiListeningExercise({
    level,
    customTopic: mode === "custom_topic" ? topic : undefined,
    excludeTitles,
  });

  if (result.exercise) {
    return NextResponse.json({
      exercise: result.exercise,
      aiConfigured: true,
      fallback: false,
    });
  }

  return NextResponse.json({
    exercise: null,
    aiConfigured: result.aiConfigured,
    fallback: true,
    error: !result.aiConfigured
      ? "Generator audio kustom AI belum aktif karena GEMINI_API_KEY belum terkonfigurasi. Silakan gunakan latihan kurasi di bawah."
      : result.error ??
        "Layanan AI sedang sibuk saat menyusun skenario audio baru. Coba lagi sebentar atau pilih latihan kurasi yang tersedia.",
  });
}
