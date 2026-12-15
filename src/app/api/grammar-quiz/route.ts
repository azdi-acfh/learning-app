import { NextRequest, NextResponse } from "next/server";
import { getGrammarTopicById } from "@/data/grammar/grammarTopics";
import {
  getClientIdentifier,
  sharedApiRateLimiter,
} from "@/lib/api/rateLimit";
import { generateGeminiToeflQuestions } from "@/lib/grammar/geminiGrammarQuiz";

const GRAMMAR_QUIZ_RATE_LIMIT = { limit: 15, windowMs: 60_000 };

interface QuizRequestBody {
  mode?: "topic" | "toefl_simulation";
  topicId?: string;
  count?: number;
  excludePrompts?: unknown;
}

export const maxDuration = 30;

export async function POST(request: NextRequest) {
  const clientIp = getClientIdentifier(request.headers);
  const rateCheck = sharedApiRateLimiter.check(
    `grammar-quiz:${clientIp}`,
    GRAMMAR_QUIZ_RATE_LIMIT
  );
  if (!rateCheck.allowed) {
    return NextResponse.json(
      {
        questions: [],
        aiConfigured: true,
        fallback: true,
        error:
          "Permintaan generator soal AI terlalu cepat. Menggunakan bank soal lokal untuk sementara.",
      },
      {
        status: 429,
        headers: { "Retry-After": String(rateCheck.retryAfterSeconds) },
      }
    );
  }

  let body: QuizRequestBody;
  try {
    body = (await request.json()) as QuizRequestBody;
  } catch {
    return NextResponse.json(
      { error: "Format permintaan tidak valid." },
      { status: 400 }
    );
  }

  const mode = body.mode === "toefl_simulation" ? "toefl_simulation" : "topic";
  const count: 5 | 10 = body.count === 10 ? 10 : 5;
  const excludePrompts = Array.isArray(body.excludePrompts)
    ? body.excludePrompts
        .filter((item): item is string => typeof item === "string")
        .slice(0, 15)
    : [];

  let topic;
  if (mode === "topic") {
    const topicId = typeof body.topicId === "string" ? body.topicId.trim() : "";
    topic = getGrammarTopicById(topicId);
    if (!topic) {
      return NextResponse.json(
        { error: "Topik grammar tidak ditemukan." },
        { status: 404 }
      );
    }
  }

  const generated = await generateGeminiToeflQuestions({
    mode,
    count,
    topic,
    excludePrompts,
  });

  if (generated.questions.length === 0) {
    return NextResponse.json(
      {
        questions: [],
        aiConfigured: generated.aiConfigured,
        fallback: true,
        error:
          generated.error ??
          "Tidak dapat membuat soal AI saat ini. Silakan gunakan bank soal lokal.",
      },
      { status: 200 }
    );
  }

  return NextResponse.json({
    questions: generated.questions,
    aiConfigured: true,
    fallback: false,
  });
}
