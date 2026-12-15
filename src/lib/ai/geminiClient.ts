import type { CefrLevel } from "../../types/learning";

export const DEFAULT_GEMINI_MODELS = [
  "gemini-flash-lite-latest",
  "gemini-3.1-flash-lite",
  "gemini-3-flash-preview",
  "gemini-flash-latest",
] as const;

const VALID_CEFR = new Set<CefrLevel>([
  "Pre-A1",
  "A1",
  "A2",
  "B1",
  "B2",
  "C1",
  "C2",
]);

let cachedWorkingModel: string | null = null;

export function getGeminiApiKey(): string | null {
  const raw = process.env.GEMINI_API_KEY?.trim();
  if (!raw || raw.toLowerCase().includes("your_gemini_api_key")) {
    return null;
  }
  return raw;
}

export function isGeminiConfigured(): boolean {
  return getGeminiApiKey() !== null;
}

export function getCandidateGeminiModels(): string[] {
  const custom = process.env.GEMINI_MODEL?.trim();
  const list: string[] = [];
  if (cachedWorkingModel) list.push(cachedWorkingModel);
  if (custom && !list.includes(custom)) list.push(custom);
  for (const model of DEFAULT_GEMINI_MODELS) {
    if (!list.includes(model)) list.push(model);
  }
  return list;
}

export function stripJsonCodeFences(raw: string): string {
  const trimmed = raw.trim();
  const fenced = trimmed.match(/^```(?:json)?\s*([\s\S]*?)\s*```$/i);
  return fenced ? fenced[1].trim() : trimmed;
}

export function normalizeCefrLevel(
  raw: unknown,
  fallback: CefrLevel = "B2"
): CefrLevel {
  if (typeof raw === "string") {
    const trimmed = raw.trim() as CefrLevel;
    if (VALID_CEFR.has(trimmed)) return trimmed;
  }
  return fallback;
}

interface GeminiApiResponse {
  candidates?: {
    content?: {
      parts?: { text?: string }[];
    };
  }[];
}

export interface GeminiJsonCallOptions<T> {
  prompt: string;
  responseSchema: Record<string, unknown>;
  temperature?: number;
  timeoutMs?: number;
  maxTotalMs?: number;
  parse: (rawText: string) => T | null;
}

export const DEFAULT_MAX_TOTAL_GEMINI_MS = 20_000;
const MIN_GEMINI_ATTEMPT_MS = 2500;

/**
 * Computes the timeout (in ms) for a single Gemini model attempt within an overall
 * serverless request budget. Returns `null` when insufficient time remains.
 */
export function computeAttemptTimeoutMs(
  elapsedMs: number,
  perAttemptTimeoutMs: number,
  maxTotalMs: number = DEFAULT_MAX_TOTAL_GEMINI_MS
): number | null {
  const safeElapsed = Math.max(0, elapsedMs);
  const safeBudget = Math.max(MIN_GEMINI_ATTEMPT_MS, maxTotalMs);
  const remainingMs = safeBudget - safeElapsed;
  if (remainingMs < MIN_GEMINI_ATTEMPT_MS) {
    return null;
  }
  return Math.max(MIN_GEMINI_ATTEMPT_MS, Math.min(perAttemptTimeoutMs, remainingMs));
}

export interface GeminiJsonCallResult<T> {
  data: T | null;
  aiConfigured: boolean;
  error?: string;
}

/**
 * Calls Google Gemini REST API across candidate fallback models using server-side GEMINI_API_KEY.
 * Returns `{ data: null }` cleanly on missing key, rate limits, timeouts, or invalid responses.
 */
export async function callGeminiJson<T>(
  options: GeminiJsonCallOptions<T>
): Promise<GeminiJsonCallResult<T>> {
  const apiKey = getGeminiApiKey();
  if (!apiKey) {
    return {
      data: null,
      aiConfigured: false,
      error: "Layanan AI belum dikonfigurasi pada server.",
    };
  }

  const models = getCandidateGeminiModels();
  const temperature = options.temperature ?? 0.2;
  const perAttemptTimeoutMs = options.timeoutMs ?? 10000;
  const maxTotalMs = options.maxTotalMs ?? DEFAULT_MAX_TOTAL_GEMINI_MS;
  const startedAt = Date.now();

  for (const model of models) {
    const attemptTimeoutMs = computeAttemptTimeoutMs(
      Date.now() - startedAt,
      perAttemptTimeoutMs,
      maxTotalMs
    );
    if (attemptTimeoutMs === null) {
      break;
    }

    try {
      const res = await fetch(
        `https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(
          model
        )}:generateContent`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            "x-goog-api-key": apiKey,
          },
          body: JSON.stringify({
            contents: [{ parts: [{ text: options.prompt }] }],
            generationConfig: {
              temperature,
              responseMimeType: "application/json",
              responseSchema: options.responseSchema,
            },
          }),
          signal: AbortSignal.timeout(attemptTimeoutMs),
        }
      );

      if (
        res.status === 404 ||
        res.status === 429 ||
        res.status === 500 ||
        res.status === 503
      ) {
        if (cachedWorkingModel === model) {
          cachedWorkingModel = null;
        }
        continue;
      }

      if (!res.ok) {
        return {
          data: null,
          aiConfigured: true,
          error: "Gagal menghubungi Gemini API saat ini.",
        };
      }

      const payload = (await res.json()) as GeminiApiResponse;
      const text =
        payload.candidates?.[0]?.content?.parts
          ?.map((p) => p.text ?? "")
          .join("") ?? "";

      const parsed = options.parse(text);
      if (parsed !== null) {
        cachedWorkingModel = model;
        return {
          data: parsed,
          aiConfigured: true,
        };
      }

      continue;
    } catch {
      if (cachedWorkingModel === model) {
        cachedWorkingModel = null;
      }
      continue;
    }
  }

  return {
    data: null,
    aiConfigured: true,
  };
}
