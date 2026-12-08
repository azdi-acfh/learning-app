"use client";

import * as React from "react";
import {
  BookmarkPlus,
  CheckCircle2,
  Globe,
  Info,
  Loader2,
  Sparkles,
  Volume2,
  X,
} from "lucide-react";
import type { DictionaryLookupResult } from "@/types/learning";
import { speakEnglishPhrase } from "@/components/vocabulary/speechHelper";
import { Badge, type BadgeVariant } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/Card";

export interface DictionaryLookupPanelProps {
  isLoading: boolean;
  error: string | null;
  result: DictionaryLookupResult | null;
  isAlreadySaved: boolean;
  speechSupported: boolean;
  onSaveToVocabulary: (result: DictionaryLookupResult) => void;
  onDismiss: () => void;
}

const SOURCE_META: Record<
  DictionaryLookupResult["source"],
  { label: string; variant: BadgeVariant }
> = {
  curated: { label: "Koleksi LingoPath", variant: "navy" },
  word_bank: { label: "Bank Kata Lokal (Offline)", variant: "success" },
  ai_gemini: { label: "Kamus AI (Gemini)", variant: "accent" },
  online: { label: "Kamus Online", variant: "info" },
  hybrid: { label: "Bank Kata + Kamus Online", variant: "info" },
};

export function DictionaryLookupPanel({
  isLoading,
  error,
  result,
  isAlreadySaved,
  speechSupported,
  onSaveToVocabulary,
  onDismiss,
}: DictionaryLookupPanelProps) {
  const handlePlayAudio = () => {
    if (!result) return;
    if (result.audioUrl) {
      try {
        const audio = new Audio(result.audioUrl);
        void audio.play().catch(() => {
          if (speechSupported) speakEnglishPhrase(result.word);
        });
        return;
      } catch {
        // Fallback to browser synthesis below.
      }
    }
    if (speechSupported) {
      speakEnglishPhrase(result.word);
    }
  };

  if (isLoading) {
    return (
      <Card variant="elevated">
        <CardContent className="flex items-center gap-3 p-5 text-sm text-ink-secondary">
          <Loader2 className="h-5 w-5 animate-spin text-accent-600" aria-hidden="true" />
          <span>Mencari di bank kata lokal dan kamus online...</span>
        </CardContent>
      </Card>
    );
  }

  if (error) {
    return (
      <Card className="border-warning-border bg-warning-bg/50">
        <CardContent className="flex items-center justify-between gap-3 p-4 text-sm text-navy-900">
          <span>{error}</span>
          <Button type="button" size="sm" variant="ghost" onClick={onDismiss}>
            <X className="h-4 w-4" aria-hidden="true" />
          </Button>
        </CardContent>
      </Card>
    );
  }

  if (!result) return null;

  const sourceMeta = SOURCE_META[result.source];
  const canSpeak = Boolean(result.audioUrl) || speechSupported;

  return (
    <Card variant="elevated" className="border-accent-500/40">
      <CardHeader className="pb-3">
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div className="space-y-1.5">
            <div className="flex flex-wrap items-center gap-2">
              <Badge variant={sourceMeta.variant} dot>
                {result.source === "ai_gemini" ? (
                  <Sparkles className="h-3 w-3" aria-hidden="true" />
                ) : (
                  <Globe className="h-3 w-3" aria-hidden="true" />
                )}
                {sourceMeta.label}
              </Badge>
              <Badge variant="navy">{result.suggestedLevel}</Badge>
              <Badge variant="neutral">{result.partOfSpeech}</Badge>
            </div>
            <div className="flex flex-wrap items-center gap-2.5 pt-1">
              <CardTitle className="text-2xl">{result.word}</CardTitle>
              {result.phonetic && (
                <span className="text-sm font-medium text-ink-muted">
                  {result.phonetic}
                </span>
              )}
              {canSpeak && (
                <Button
                  type="button"
                  size="sm"
                  variant="outline"
                  aria-label={`Dengarkan pelafalan ${result.word}`}
                  onClick={handlePlayAudio}
                >
                  <Volume2 className="h-4 w-4" aria-hidden="true" />
                  Putar Audio
                </Button>
              )}
            </div>
            <CardDescription className="text-base font-semibold text-navy-900">
              {result.direction === "en-id"
                ? `Arti Indonesia: ${result.translation}`
                : `Kata Asal (ID): ${result.translation}`}
            </CardDescription>
          </div>

          <div className="flex items-center gap-2">
            {isAlreadySaved ? (
              <Badge variant="success" dot>
                <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />
                Tersimpan di Kosakata
              </Badge>
            ) : (
              <Button
                type="button"
                size="sm"
                variant="accent"
                onClick={() => onSaveToVocabulary(result)}
              >
                <BookmarkPlus className="h-4 w-4" aria-hidden="true" />
                Simpan ke Flashcard
              </Button>
            )}
            <button
              type="button"
              onClick={onDismiss}
              aria-label="Tutup hasil kamus"
              className="inline-flex h-8 w-8 items-center justify-center rounded-lg text-ink-muted hover:bg-surface-subtle hover:text-navy-900 cursor-pointer"
            >
              <X className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
        </div>
      </CardHeader>

      <CardContent className="space-y-4 pt-2">
        {result.correctedFrom && (
          <div className="flex items-start gap-2 rounded-xl border border-accent-500/30 bg-accent-50/70 px-3.5 py-2.5 text-xs text-navy-900">
            <Sparkles
              className="mt-0.5 h-4 w-4 shrink-0 text-accent-600"
              aria-hidden="true"
            />
            <span>
              Maksud Anda <strong>&ldquo;{result.word}&rdquo;</strong>? Ejaan{" "}
              <span className="line-through text-ink-muted">
                {result.correctedFrom}
              </span>{" "}
              dikoreksi otomatis agar makna idiom/frasanya akurat.
            </span>
          </div>
        )}

        {result.bilingualMeanings && result.bilingualMeanings.length > 0 && (
          <div className="space-y-2">
            <p className="text-xs font-semibold uppercase tracking-wider text-ink-muted">
              Padanan Arti per Jenis Kata
            </p>
            <div className="grid gap-2 sm:grid-cols-2">
              {result.bilingualMeanings.map((group) => (
                <div
                  key={group.partOfSpeech}
                  className="rounded-xl border border-border bg-surface-subtle/50 p-3 text-sm space-y-1"
                >
                  <span className="inline-block rounded-md bg-accent-50 px-2 py-0.5 text-[11px] font-semibold text-accent-700">
                    {group.partOfSpeech}
                  </span>
                  <p className="text-navy-900 font-medium">
                    {group.terms.join(", ")}
                  </p>
                </div>
              ))}
            </div>
          </div>
        )}

        {result.definitions.length > 0 && (
          <div className="space-y-2">
            <p className="text-xs font-semibold uppercase tracking-wider text-ink-muted">
              Definisi & Makna
            </p>
            <ul className="space-y-2">
              {result.definitions.map((def, idx) => (
                <li
                  key={`${def.definition}-${idx}`}
                  className="rounded-xl border border-border bg-surface-subtle/50 p-3 text-sm"
                >
                  <span className="mr-2 rounded-md bg-navy-100 px-1.5 py-0.5 text-[11px] font-semibold text-navy-900">
                    {def.partOfSpeech}
                  </span>
                  <span className="text-navy-900">{def.definition}</span>
                  {def.example && (
                    <p className="mt-1 text-xs text-ink-secondary">
                      Contoh: &ldquo;{def.example}&rdquo;
                    </p>
                  )}
                </li>
              ))}
            </ul>
          </div>
        )}

        {result.synonyms.length > 0 && (
          <div className="flex flex-wrap items-center gap-1.5">
            <span className="text-xs font-semibold text-ink-muted mr-1">
              Sinonim:
            </span>
            {result.synonyms.map((syn) => (
              <Badge key={syn} variant="neutral">
                {syn}
              </Badge>
            ))}
          </div>
        )}

        {result.usageNote && (
          <div className="rounded-xl border border-accent-500/20 bg-surface-subtle/70 px-3.5 py-2.5 text-xs font-medium text-accent-700">
            Catatan: {result.usageNote}
          </div>
        )}

        {result.notice && !result.correctedFrom && (
          <div className="flex items-start gap-2 rounded-xl border border-border bg-surface-subtle/50 px-3.5 py-2.5 text-xs text-ink-secondary">
            <Info
              className="mt-0.5 h-3.5 w-3.5 shrink-0 text-ink-muted"
              aria-hidden="true"
            />
            <span>{result.notice}</span>
          </div>
        )}
      </CardContent>
    </Card>
  );
}
