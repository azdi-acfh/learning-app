import { NextRequest, NextResponse } from "next/server";
import {
  getClientIdentifier,
  sharedApiRateLimiter,
} from "@/lib/api/rateLimit";
import { generateGeminiToeflReadingPassage } from "@/lib/toefl/geminiToeflReading";

const TOEFL_READING_RATE_LIMIT = { limit: 10, windowMs: 60_000 };

interface ToeflReadingRequestBody {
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
    `toefl-reading:${clientIp}`,
    TOEFL_READING_RATE_LIMIT
  );
  if (!rateCheck.allowed) {
    return NextResponse.json(
      {
        error:
          "Permintaan pembuatan paket TOEFL Reading terlalu cepat. Tunggu sebentar lalu coba lagi.",
      },
      {
        status: 429,
        headers: { "Retry-After": String(rateCheck.retryAfterSeconds) },
      }
    );
  }

  let body: ToeflReadingRequestBody;
  try {
    body = (await request.json()) as ToeflReadingRequestBody;
  } catch {
    return NextResponse.json(
      { error: "Format permintaan tidak valid." },
      { status: 400 }
    );
  }

  const mode = typeof body.mode === "string" ? body.mode.trim() : "";
  if (mode !== "custom_topic" && mode !== "random_topic") {
    return NextResponse.json(
      { error: "Mode pembuatan paket TOEFL Reading tidak valid." },
      { status: 400 }
    );
  }

  const topic = typeof body.topic === "string" ? body.topic.trim() : "";
  if (mode === "custom_topic" && (topic.length < 2 || topic.length > 120)) {
    return NextResponse.json(
      {
        error:
          "Masukkan topik akademik antara 2 sampai 120 karakter (misal: Geologi gunung api atau Ekonomi perilaku).",
      },
      { status: 400 }
    );
  }

  const rawLevel =
    typeof body.level === "string" ? body.level.trim().toUpperCase() : "";
  const level: "B2" | "C1" = rawLevel === "C1" ? "C1" : "B2";
  const excludeTitles = sanitizeStringArray(body.excludeTitles, 20, 120);

  const result = await generateGeminiToeflReadingPassage({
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

  return NextResponse.json(
    {
      passage: null,
      aiConfigured: result.aiConfigured,
      fallback: true,
      error:
        result.error ??
        "Generator AI belum tersedia. Silakan gunakan paket teks akademik kurasi.",
    },
    { status: result.aiConfigured ? 503 : 200 }
  );
}
