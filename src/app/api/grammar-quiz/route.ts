import { NextRequest, NextResponse } from "next/server";
import { getGrammarTopicById } from "@/data/grammar/grammarTopics";
import { generateGeminiToeflQuestions } from "@/lib/grammar/geminiGrammarQuiz";

interface QuizRequestBody {
  mode?: "topic" | "toefl_simulation";
  topicId?: string;
  count?: number;
  excludePrompts?: unknown;
}

export async function POST(request: NextRequest) {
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
