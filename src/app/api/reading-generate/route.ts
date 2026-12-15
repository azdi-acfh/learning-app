import { NextRequest, NextResponse } from "next/server";
import { normalizeCefrLevel } from "@/lib/ai/geminiClient";
import {
  getClientIdentifier,
  sharedApiRateLimiter,
} from "@/lib/api/rateLimit";
import { generateGeminiReadingPassage } from "@/lib/reading/geminiReading";
import type { StarterLevel } from "@/types/learning";

const READING_GENERATE_RATE_LIMIT = { limit: 12, windowMs: 60_000 };

interface ReadingGenerateRequestBody {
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
    `reading-gen:${clientIp}`,
    READING_GENERATE_RATE_LIMIT
  );
  if (!rateCheck.allowed) {
    return NextResponse.json(
      {
        error:
          "Permintaan pembuatan bacaan terlalu cepat. Coba tunggu sebentar lagi.",
      },
      {
        status: 429,
        headers: { "Retry-After": String(rateCheck.retryAfterSeconds) },
      }
    );
  }

  let body: ReadingGenerateRequestBody;
  try {
    body = (await request.json()) as ReadingGenerateRequestBody;
  } catch {
    return NextResponse.json(
      { error: "Format permintaan tidak valid." },
      { status: 400 }
    );
  }

  const mode = typeof body.mode === "string" ? body.mode.trim() : "";
  if (mode !== "custom_topic" && mode !== "random_topic") {
    return NextResponse.json(
      { error: "Mode pembuatan bacaan tidak valid." },
      { status: 400 }
    );
  }

  const topic = typeof body.topic === "string" ? body.topic.trim() : "";
  if (mode === "custom_topic" && (topic.length < 2 || topic.length > 120)) {
    return NextResponse.json(
      {
        error:
          "Masukkan topik bacaan antara 2 sampai 120 karakter (misal: Sejarah kopi Indonesia atau AI di dunia kerja).",
      },
      { status: 400 }
    );
  }

  const level = normalizeCefrLevel(body.level, "A1") as StarterLevel;
  const excludeTitles = sanitizeStringArray(body.excludeTitles, 20, 120);

  const result = await generateGeminiReadingPassage({
    level,
    customTopic: mode === "custom_topic" ? topic : undefined,
    excludeTitles,
  });

  if (result.passage) {
    return NextResponse.json({
      passage: result.passage,
      aiConfigured: true,
      fallback: false,
    });
  }

  return NextResponse.json({
    passage: null,
    aiConfigured: result.aiConfigured,
    fallback: true,
    error: !result.aiConfigured
      ? "Generator bacaan kustom AI belum aktif karena GEMINI_API_KEY belum terkonfigurasi. Silakan pilih bacaan kurasi di bawah."
      : result.error ??
        "Layanan AI sedang sibuk saat menyusun bacaan baru. Coba lagi sebentar atau pilih bacaan kurasi yang tersedia.",
  });
}
