import { NextRequest, NextResponse } from "next/server";
import {
  getClientIdentifier,
  sharedApiRateLimiter,
} from "@/lib/api/rateLimit";
import {
  generateGeminiToeflSpeakingPrompt,
  generateGeminiToeflWritingPrompt,
} from "@/lib/toefl/geminiToeflIbt";

const RATE_LIMIT = { limit: 10, windowMs: 60_000 };

interface RequestBody {
  skill?: unknown;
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
    `toefl-ibt-gen:${clientIp}`,
    RATE_LIMIT
  );
  if (!rateCheck.allowed) {
    return NextResponse.json(
      {
        error:
          "Permintaan pembuatan topik terlalu cepat. Tunggu sebentar lalu coba lagi.",
      },
      {
        status: 429,
        headers: { "Retry-After": String(rateCheck.retryAfterSeconds) },
      }
    );
  }

  let body: RequestBody;
  try {
    body = (await request.json()) as RequestBody;
  } catch {
    return NextResponse.json(
      { error: "Format permintaan tidak valid." },
      { status: 400 }
    );
  }

  const skill = typeof body.skill === "string" ? body.skill.trim() : "";
  if (skill !== "speaking" && skill !== "writing") {
    return NextResponse.json(
      { error: "Jenis skill TOEFL iBT tidak valid." },
      { status: 400 }
    );
  }

  const mode = typeof body.mode === "string" ? body.mode.trim() : "";
  if (mode !== "custom_topic" && mode !== "random_topic") {
    return NextResponse.json(
      { error: "Mode pembuatan topik tidak valid." },
      { status: 400 }
    );
  }

  const topic = typeof body.topic === "string" ? body.topic.trim() : "";
  if (mode === "custom_topic" && (topic.length < 2 || topic.length > 120)) {
    return NextResponse.json(
      {
        error:
          "Masukkan topik antara 2 sampai 120 karakter (mis. Kuliah hybrid atau Kerja empat hari).",
      },
      { status: 400 }
    );
  }

  const rawLevel =
    typeof body.level === "string" ? body.level.trim().toUpperCase() : "";
  const level: "B2" | "C1" = rawLevel === "C1" ? "C1" : "B2";
  const excludeTitles = sanitizeStringArray(body.excludeTitles, 20, 120);

  if (skill === "speaking") {
    const res = await generateGeminiToeflSpeakingPrompt({
      level,
      customTopic: mode === "custom_topic" ? topic : undefined,
      excludeTitles,
    });
    if (res.prompt) {
      return NextResponse.json({
        prompt: res.prompt,
        aiConfigured: true,
        fallback: false,
      });
    }
    return NextResponse.json(
      {
        prompt: null,
        aiConfigured: res.aiConfigured,
        fallback: true,
        error:
          res.error ??
          "Generator AI belum tersedia. Silakan gunakan topik kurasi Speaking iBT.",
      },
      { status: res.aiConfigured ? 503 : 200 }
    );
  }

  const res = await generateGeminiToeflWritingPrompt({
    level,
    customTopic: mode === "custom_topic" ? topic : undefined,
    excludeTitles,
  });
  if (res.prompt) {
    return NextResponse.json({
      prompt: res.prompt,
      aiConfigured: true,
      fallback: false,
    });
  }
  return NextResponse.json(
    {
      prompt: null,
      aiConfigured: res.aiConfigured,
      fallback: true,
      error:
        res.error ??
        "Generator AI belum tersedia. Silakan gunakan topik kurasi Writing iBT.",
    },
    { status: res.aiConfigured ? 503 : 200 }
  );
}
