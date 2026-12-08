import { NextRequest, NextResponse } from "next/server";
import { lookupHybridDictionary } from "@/lib/dictionary/dictionaryService";
import { isGeminiDictionaryConfigured } from "@/lib/dictionary/geminiDictionary";
import type { DictionaryDirection } from "@/types/learning";

export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url);
  const q = searchParams.get("q") ?? "";
  const rawDir = searchParams.get("dir") ?? "en-id";
  const direction: DictionaryDirection = rawDir === "id-en" ? "id-en" : "en-id";

  const trimmed = q.trim();
  if (trimmed.length === 0) {
    return NextResponse.json(
      { error: "Masukkan kata atau frasa untuk dicari." },
      { status: 400 }
    );
  }

  if (trimmed.length > 300) {
    return NextResponse.json(
      { error: "Pencarian maksimal 300 karakter." },
      { status: 400 }
    );
  }

  const { result, error } = await lookupHybridDictionary(trimmed, direction);

  if (!result) {
    return NextResponse.json(
      { error: error ?? "Kata tidak ditemukan." },
      { status: 404 }
    );
  }

  return NextResponse.json({
    result,
    aiEnabled: isGeminiDictionaryConfigured(),
  });
}
