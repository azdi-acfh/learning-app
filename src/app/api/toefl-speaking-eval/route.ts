import { NextRequest, NextResponse } from "next/server";
import { TOEFL_SPEAKING_PROMPTS } from "@/data/toefl/toeflSpeakingPrompts";
import {
  getClientIdentifier,
  sharedApiRateLimiter,
} from "@/lib/api/rateLimit";
import { evaluateToeflSpeakingWithGemini } from "@/lib/toefl/geminiToeflIbt";
import {
  countToeflWords,
  evaluateToeflSpeakingLocally,
} from "@/lib/toefl/toeflIbtUtils";

const RATE_LIMIT = { limit: 12, windowMs: 60_000 };

interface BodyShape {
  promptId?: unknown;
  transcript?: unknown;
  customPrompt?: unknown;
}

export const maxDuration = 30;

export async function POST(request: NextRequest) {
  const clientIp = getClientIdentifier(request.headers);
  const rateCheck = sharedApiRateLimiter.check(
    `toefl-speaking-eval:${clientIp}`,
    RATE_LIMIT
  );
  if (!rateCheck.allowed) {
    return NextResponse.json(
      { error: "Terlalu banyak permintaan evaluasi. Coba sebentar lagi." },
      {
        status: 429,
        headers: { "Retry-After": String(rateCheck.retryAfterSeconds) },
      }
    );
  }

  let body: BodyShape;
  try {
    body = (await request.json()) as BodyShape;
  } catch {
    return NextResponse.json(
      { error: "Format permintaan tidak valid." },
      { status: 400 }
    );
  }

  const promptId = typeof body.promptId === "string" ? body.promptId.trim() : "";
  const transcript =
    typeof body.transcript === "string" ? body.transcript.trim() : "";

  if (!transcript || transcript.length < 10 || transcript.length > 3000) {
    return NextResponse.json(
      {
        error:
          "Masukkan transkrip jawaban minimal 10 karakter sebelum dievaluasi.",
      },
      { status: 400 }
    );
  }

  const curatedPrompt = TOEFL_SPEAKING_PROMPTS.find(
    (item) => item.id === promptId
  );
  const rawCustom =
    body.customPrompt && typeof body.customPrompt === "object"
      ? (body.customPrompt as Record<string, unknown>)
      : null;
  const prompt =
    curatedPrompt ??
    (rawCustom && typeof rawCustom.promptQuestion === "string"
      ? {
          ...TOEFL_SPEAKING_PROMPTS[0],
          id: promptId || TOEFL_SPEAKING_PROMPTS[0].id,
          title:
            typeof rawCustom.title === "string" && rawCustom.title.trim()
              ? rawCustom.title.trim().slice(0, 120)
              : TOEFL_SPEAKING_PROMPTS[0].title,
          level: (rawCustom.level === "C1" ? "C1" : "B2") as "B2" | "C1",
          promptQuestion: rawCustom.promptQuestion.trim().slice(0, 600),
        }
      : TOEFL_SPEAKING_PROMPTS[0]);
  const wordCount = countToeflWords(transcript);

  const aiResult = await evaluateToeflSpeakingWithGemini({
    prompt,
    transcript,
    wordCount,
  });

  if (aiResult.evaluation) {
    return NextResponse.json({
      evaluation: aiResult.evaluation,
      aiConfigured: true,
      fallback: false,
    });
  }

  return NextResponse.json({
    evaluation: evaluateToeflSpeakingLocally(prompt, transcript),
    aiConfigured: aiResult.aiConfigured,
    fallback: true,
  });
}
