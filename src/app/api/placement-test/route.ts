import { NextRequest, NextResponse } from "next/server";
import {
  getClientIdentifier,
  sharedApiRateLimiter,
} from "@/lib/api/rateLimit";
import { generateGeminiPlacementSession } from "@/lib/learning/geminiPlacementTest";
import { buildPlacementSession } from "@/lib/learning/placementTestUtils";

const PLACEMENT_RATE_LIMIT = { limit: 8, windowMs: 60_000 };

interface PlacementRequestBody {
  excludePrompts?: unknown;
  seenQuestionIds?: unknown;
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
    `placement-test:${clientIp}`,
    PLACEMENT_RATE_LIMIT
  );

  let body: PlacementRequestBody = {};
  try {
    body = (await request.json()) as PlacementRequestBody;
  } catch {
    body = {};
  }

  const excludePrompts = sanitizeStringList(body.excludePrompts, 20, 180);
  const seenQuestionIds = sanitizeStringList(body.seenQuestionIds, 140, 64);

  if (!rateCheck.allowed) {
    const fallbackSession = buildPlacementSession({ seenQuestionIds });
    return NextResponse.json(
      {
        questions: fallbackSession.questions,
        source: "curated_fallback",
        aiCount: 0,
        patchedCount: fallbackSession.questions.length,
        aiConfigured: true,
        fallback: true,
        error:
          "Permintaan paket soal AI terlalu cepat. Menggunakan paket soal acak dari bank kurasi 140 soal.",
      },
      {
        status: 429,
        headers: { "Retry-After": String(rateCheck.retryAfterSeconds) },
      }
    );
  }

  const generated = await generateGeminiPlacementSession({
    excludePrompts,
    seenQuestionIds,
  });

  if (generated.questions.length === 0) {
    const fallbackSession = buildPlacementSession({ seenQuestionIds });
    return NextResponse.json({
      questions: fallbackSession.questions,
      source: "curated_fallback",
      aiCount: 0,
      patchedCount: fallbackSession.questions.length,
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
