import { NextRequest, NextResponse } from "next/server";
import {
  getClientIdentifier,
  sharedApiRateLimiter,
} from "@/lib/api/rateLimit";
import { generateGeminiToeflListeningSet } from "@/lib/toefl/geminiToeflListening";
import type { ToeflListeningFormat } from "@/types/toefl";

const TOEFL_LISTENING_RATE_LIMIT = { limit: 10, windowMs: 60_000 };

interface ToeflListeningRequestBody {
  mode?: unknown;
  format?: unknown;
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

function normalizeFormatInput(raw: unknown): ToeflListeningFormat {
  if (typeof raw === "string") {
    const cleaned = raw.trim().toLowerCase();
    if (cleaned === "short_dialogue") return "short_dialogue";
    if (cleaned === "academic_lecture") return "academic_lecture";
  }
  return "campus_conversation";
}

export const maxDuration = 30;

export async function POST(request: NextRequest) {
  const clientIp = getClientIdentifier(request.headers);
  const rateCheck = sharedApiRateLimiter.check(
    `toefl-listening:${clientIp}`,
    TOEFL_LISTENING_RATE_LIMIT
  );
  if (!rateCheck.allowed) {
    return NextResponse.json(
      {
        error:
          "Permintaan pembuatan paket TOEFL Listening terlalu cepat. Tunggu sebentar lalu coba lagi.",
      },
      {
        status: 429,
        headers: { "Retry-After": String(rateCheck.retryAfterSeconds) },
      }
    );
  }

  let body: ToeflListeningRequestBody;
  try {
    body = (await request.json()) as ToeflListeningRequestBody;
  } catch {
    return NextResponse.json(
      { error: "Format permintaan tidak valid." },
      { status: 400 }
    );
  }

  const mode = typeof body.mode === "string" ? body.mode.trim() : "";
  if (mode !== "custom_topic" && mode !== "random_topic") {
    return NextResponse.json(
      { error: "Mode pembuatan paket TOEFL Listening tidak valid." },
      { status: 400 }
    );
  }

  const topic = typeof body.topic === "string" ? body.topic.trim() : "";
  if (mode === "custom_topic" && (topic.length < 2 || topic.length > 120)) {
    return NextResponse.json(
      {
        error:
          "Masukkan topik audio antara 2 sampai 120 karakter (misal: Konsultasi beasiswa atau Kuliah geologi).",
      },
      { status: 400 }
    );
  }

  const format = normalizeFormatInput(body.format);
  const rawLevel =
    typeof body.level === "string" ? body.level.trim().toUpperCase() : "";
  const level: "B2" | "C1" = rawLevel === "C1" ? "C1" : "B2";
  const excludeTitles = sanitizeStringArray(body.excludeTitles, 20, 120);

  const result = await generateGeminiToeflListeningSet({
    format,
    level,
    customTopic: mode === "custom_topic" ? topic : undefined,
    excludeTitles,
  });

  if (result.exerciseSet) {
    return NextResponse.json({
      exerciseSet: result.exerciseSet,
      aiConfigured: true,
      fallback: false,
    });
  }

  return NextResponse.json(
    {
      exerciseSet: null,
      aiConfigured: result.aiConfigured,
      fallback: true,
      error:
        result.error ??
        "Generator AI belum tersedia. Silakan gunakan paket audio kurasi.",
    },
    { status: result.aiConfigured ? 503 : 200 }
  );
}
