import { NextRequest, NextResponse } from "next/server";
import { TOEFL_WRITING_PROMPTS } from "@/data/toefl/toeflWritingPrompts";
import {
  getClientIdentifier,
  sharedApiRateLimiter,
} from "@/lib/api/rateLimit";
import { evaluateToeflWritingWithGemini } from "@/lib/toefl/geminiToeflIbt";
import {
  countToeflWords,
  evaluateToeflWritingLocally,
} from "@/lib/toefl/toeflIbtUtils";

const RATE_LIMIT = { limit: 12, windowMs: 60_000 };

interface BodyShape {
  promptId?: unknown;
  essay?: unknown;
  customPrompt?: unknown;
}

export const maxDuration = 30;

export async function POST(request: NextRequest) {
  const clientIp = getClientIdentifier(request.headers);
  const rateCheck = sharedApiRateLimiter.check(
    `toefl-writing-eval:${clientIp}`,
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
  const essay = typeof body.essay === "string" ? body.essay.trim() : "";

  if (!essay || essay.length < 20 || essay.length > 5000) {
    return NextResponse.json(
      {
        error:
          "Tuliskan jawaban minimal 20 karakter sebelum dikumpulkan untuk evaluasi.",
      },
      { status: 400 }
    );
  }

  const curatedPrompt = TOEFL_WRITING_PROMPTS.find(
    (item) => item.id === promptId
  );
  const rawCustom =
    body.customPrompt && typeof body.customPrompt === "object"
      ? (body.customPrompt as Record<string, unknown>)
      : null;
  const prompt =
    curatedPrompt ??
    (rawCustom &&
    typeof rawCustom.professorQuestion === "string" &&
    Array.isArray(rawCustom.studentPosts) &&
    rawCustom.studentPosts.length === 2
      ? {
          ...TOEFL_WRITING_PROMPTS[0],
          id: promptId || TOEFL_WRITING_PROMPTS[0].id,
          title:
            typeof rawCustom.title === "string" && rawCustom.title.trim()
              ? rawCustom.title.trim().slice(0, 120)
              : TOEFL_WRITING_PROMPTS[0].title,
          level: (rawCustom.level === "C1" ? "C1" : "B2") as "B2" | "C1",
          professorQuestion: rawCustom.professorQuestion.trim().slice(0, 700),
          studentPosts: [
            {
              studentName:
                typeof rawCustom.studentPosts[0]?.studentName === "string"
                  ? rawCustom.studentPosts[0].studentName.trim().slice(0, 40)
                  : "Student A",
              stanceLabel:
                typeof rawCustom.studentPosts[0]?.stanceLabel === "string"
                  ? rawCustom.studentPosts[0].stanceLabel.trim().slice(0, 50)
                  : "Pro",
              message:
                typeof rawCustom.studentPosts[0]?.message === "string"
                  ? rawCustom.studentPosts[0].message.trim().slice(0, 420)
                  : "",
            },
            {
              studentName:
                typeof rawCustom.studentPosts[1]?.studentName === "string"
                  ? rawCustom.studentPosts[1].studentName.trim().slice(0, 40)
                  : "Student B",
              stanceLabel:
                typeof rawCustom.studentPosts[1]?.stanceLabel === "string"
                  ? rawCustom.studentPosts[1].stanceLabel.trim().slice(0, 50)
                  : "Contra",
              message:
                typeof rawCustom.studentPosts[1]?.message === "string"
                  ? rawCustom.studentPosts[1].message.trim().slice(0, 420)
                  : "",
            },
          ] as [
            (typeof TOEFL_WRITING_PROMPTS)[0]["studentPosts"][0],
            (typeof TOEFL_WRITING_PROMPTS)[0]["studentPosts"][1],
          ],
        }
      : TOEFL_WRITING_PROMPTS[0]);
  const wordCount = countToeflWords(essay);

  const aiResult = await evaluateToeflWritingWithGemini({
    prompt,
    essay,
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
    evaluation: evaluateToeflWritingLocally(prompt, essay),
    aiConfigured: aiResult.aiConfigured,
    fallback: true,
  });
}
