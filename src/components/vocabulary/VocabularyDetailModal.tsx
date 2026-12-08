"use client";

import * as React from "react";
import Link from "next/link";
import { ArrowRight, BookCheck, BookOpen, Volume2, X } from "lucide-react";
import type { VocabularyItem, VocabularyMasteryStatus } from "@/types/learning";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { speakEnglishPhrase } from "@/components/vocabulary/speechHelper";

export interface VocabularyDetailModalProps {
  item: VocabularyItem | null;
  status: VocabularyMasteryStatus;
  speechSupported: boolean;
  onClose: () => void;
  onChangeStatus: (wordId: string, status: VocabularyMasteryStatus) => void;
}

export function VocabularyDetailModal({
  item,
  status,
  speechSupported,
  onClose,
  onChangeStatus,
}: VocabularyDetailModalProps) {
  React.useEffect(() => {
    if (!item) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        onClose();
      }
    };

    document.addEventListener("keydown", handleKeyDown);
    return () => document.removeEventListener("keydown", handleKeyDown);
  }, [item, onClose]);

  if (!item) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="vocab-detail-title"
    >
      <div
        className="fixed inset-0 bg-navy-950/50 backdrop-blur-[2px]"
        onClick={onClose}
        aria-hidden="true"
      />

      <div className="relative z-10 w-full max-w-lg rounded-2xl border border-border bg-surface p-6 lp-shadow-md space-y-5">
        <div className="flex items-start justify-between gap-3">
          <div className="space-y-1.5">
            <div className="flex flex-wrap items-center gap-2">
              <Badge variant="navy">{item.level}</Badge>
              <Badge variant="accent">{item.category}</Badge>
              <Badge variant="neutral">{item.partOfSpeech}</Badge>
            </div>
            <h2
              id="vocab-detail-title"
              className="font-display text-2xl font-bold text-navy-900"
            >
              {item.word}
            </h2>
            <p className="text-xs text-ink-muted">
              Panduan baca:{" "}
              <span className="font-semibold text-navy-900">
                /{item.pronunciationHint}/
              </span>
            </p>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Tutup detail kata"
            className="inline-flex h-9 w-9 items-center justify-center rounded-xl text-ink-secondary hover:bg-surface-subtle hover:text-navy-900 cursor-pointer"
          >
            <X className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>

        <div className="rounded-xl border border-border bg-surface-subtle/60 p-4 space-y-1">
          <p className="text-xs font-semibold uppercase tracking-wider text-ink-muted">
            Arti Bahasa Indonesia
          </p>
          <p className="font-display text-lg font-bold text-navy-900">
            {item.indonesianMeaning}
          </p>
        </div>

        <div className="rounded-xl border border-border bg-surface p-4 space-y-2">
          <div className="flex items-center justify-between gap-2">
            <p className="text-xs font-semibold uppercase tracking-wider text-ink-muted">
              Contoh Kalimat
            </p>
            {speechSupported && (
              <Button
                type="button"
                size="sm"
                variant="outline"
                onClick={() => speakEnglishPhrase(item.exampleSentence)}
              >
                <Volume2 className="h-3.5 w-3.5" aria-hidden="true" />
                Putar Kalimat
              </Button>
            )}
          </div>
          <p className="font-display text-base font-semibold text-navy-900">
            {item.exampleSentence}
          </p>
          <p className="text-sm text-ink-secondary">{item.exampleTranslation}</p>
          {item.usageNote && (
            <p className="pt-1 text-xs font-medium text-accent-700">
              Catatan Penggunaan: {item.usageNote}
            </p>
          )}
        </div>

        {speechSupported && (
          <div className="flex items-center justify-between rounded-xl border border-info-border bg-info-bg/50 px-3.5 py-2.5 text-xs text-navy-900">
            <span>Audio menggunakan fitur suara bawaan browser.</span>
            <Button
              type="button"
              size="sm"
              variant="secondary"
              onClick={() => speakEnglishPhrase(item.word)}
            >
              <Volume2 className="h-3.5 w-3.5" aria-hidden="true" />
              Ucapkan Kata
            </Button>
          </div>
        )}

        {item.lessonId && (
          <div className="flex items-center justify-between rounded-xl border border-border bg-surface-subtle/40 px-4 py-3 text-xs">
            <span className="text-ink-secondary">
              Kata ini terhubung dengan materi di Learning Path.
            </span>
            <Link
              href={`/learning-path/${item.lessonId}`}
              onClick={onClose}
              className="inline-flex items-center gap-1 font-semibold text-accent-700 hover:text-accent-600"
            >
              Buka Lesson
              <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
            </Link>
          </div>
        )}

        <div className="flex flex-wrap items-center justify-between gap-2 border-t border-border pt-4">
          <Button
            type="button"
            size="sm"
            variant={status === "unseen" ? "secondary" : "ghost"}
            onClick={() => onChangeStatus(item.id, "unseen")}
          >
            Reset Status
          </Button>

          <div className="flex flex-wrap items-center gap-2">
            <Button
              type="button"
              size="sm"
              variant={status === "learning" ? "secondary" : "outline"}
              onClick={() => onChangeStatus(item.id, "learning")}
            >
              <BookOpen className="h-3.5 w-3.5" aria-hidden="true" />
              Tandai Dipelajari
            </Button>
            <Button
              type="button"
              size="sm"
              variant={status === "mastered" ? "accent" : "primary"}
              onClick={() => onChangeStatus(item.id, "mastered")}
            >
              <BookCheck className="h-3.5 w-3.5" aria-hidden="true" />
              Sudah Dikuasai
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
