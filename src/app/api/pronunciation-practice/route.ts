import { NextRequest, NextResponse } from "next/server";
import {
  PRONUNCIATION_SOUND_PAIRS,
  PRONUNCIATION_WORD_FOCUS,
} from "@/data/pronunciation/pronunciationItems";
import {
  getClientIdentifier,
  sharedApiRateLimiter,
} from "@/lib/api/rateLimit";
import { generateGeminiPronunciationItems } from "@/lib/pronunciation/geminiPronunciation";

const PRONUNCIATION_RATE_LIMIT = { limit: 15, windowMs: 60_000 };

interface RequestBody {
  mode?: "sound_pairs" | "word_stress";
  excludeWords?: unknown;
}

export const maxDuration = 30;

export async function POST(request: NextRequest) {
  const clientIp = getClientIdentifier(request.headers);
  const rateCheck = sharedApiRateLimiter.check(
    `pronunciation:${clientIp}`,
    PRONUNCIATION_RATE_LIMIT
  );
  if (!rateCheck.allowed) {
    return NextResponse.json(
      {
        pairs: [],
        words: [],
        aiConfigured: true,
        fallback: true,
        error:
          "Permintaan generator pelafalan AI terlalu cepat. Coba lagi sebentar lagi.",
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

  const mode = body.mode === "word_stress" ? "word_stress" : "sound_pairs";
  const clientExcluded = Array.isArray(body.excludeWords)
    ? body.excludeWords.filter((w): w is string => typeof w === "string")
    : [];

  const localExcluded =
    mode === "sound_pairs"
      ? PRONUNCIATION_SOUND_PAIRS.flatMap((p) => [
          p.firstWord.word,
          p.secondWord.word,
        ])
      : PRONUNCIATION_WORD_FOCUS.map((w) => w.word);

  const combinedExclude = Array.from(
    new Set([...clientExcluded, ...localExcluded])
  ).slice(0, 120);

  const excludeSet = new Set(combinedExclude.map((w) => w.toLowerCase()));

  const generated = await generateGeminiPronunciationItems({
    mode,
    excludeWords: combinedExclude,
  });

  const filteredPairs = generated.pairs.filter(
    (p) =>
      !excludeSet.has(p.firstWord.word.toLowerCase()) &&
      !excludeSet.has(p.secondWord.word.toLowerCase())
  );
  const filteredWords = generated.words.filter(
    (w) => !excludeSet.has(w.word.toLowerCase())
  );

  const hasItems =
    mode === "sound_pairs"
      ? filteredPairs.length > 0
      : filteredWords.length > 0;

  return NextResponse.json({
    pairs: filteredPairs,
    words: filteredWords,
    aiConfigured: generated.aiConfigured,
    fallback: !hasItems,
    error: hasItems ? undefined : generated.error,
  });
}
