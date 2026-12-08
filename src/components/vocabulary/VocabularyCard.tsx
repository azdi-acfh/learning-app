"use client";

import { BookCheck, BookOpen, Eye, Trash2, Volume2 } from "lucide-react";
import type { VocabularyItem, VocabularyMasteryStatus } from "@/types/learning";
import { Badge, type BadgeVariant } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { Card, CardContent } from "@/components/ui/Card";
import { speakEnglishPhrase } from "@/components/vocabulary/speechHelper";
import { cn } from "@/lib/utils/cn";

export interface VocabularyCardProps {
  item: VocabularyItem;
  status: VocabularyMasteryStatus;
  speechSupported: boolean;
  onOpenDetail: (item: VocabularyItem) => void;
  onChangeStatus: (wordId: string, status: VocabularyMasteryStatus) => void;
  onDeleteCustom?: (wordId: string) => void;
}

const STATUS_BADGE: Record<
  VocabularyMasteryStatus,
  { label: string; variant: BadgeVariant }
> = {
  unseen: { label: "Belum Dipelajari", variant: "neutral" },
  learning: { label: "Sedang Dipelajari", variant: "warning" },
  mastered: { label: "Sudah Dikuasai", variant: "success" },
};

export function VocabularyCard({
  item,
  status,
  speechSupported,
  onOpenDetail,
  onChangeStatus,
  onDeleteCustom,
}: VocabularyCardProps) {
  const statusMeta = STATUS_BADGE[status];

  return (
    <Card
      className={cn(
        "flex flex-col justify-between transition-colors",
        status === "mastered" && "border-success-border/80 bg-success-bg/15",
        status === "learning" && "border-warning-border/80"
      )}
    >
      <CardContent className="p-5 space-y-4">
        <div className="flex items-start justify-between gap-2">
          <div className="space-y-1 min-w-0">
            <div className="flex flex-wrap items-center gap-2">
              <h3 className="font-display text-lg font-bold text-navy-900">
                {item.word}
              </h3>
              <Badge variant="navy">{item.level}</Badge>
              <Badge variant="neutral">{item.partOfSpeech}</Badge>
            </div>
            <p className="text-xs text-ink-muted">
              Baca: <span className="font-medium">{item.pronunciationHint}</span>{" "}
              • {item.category}
            </p>
          </div>

          {speechSupported && (
            <button
              type="button"
              onClick={() => speakEnglishPhrase(item.word)}
              aria-label={`Dengarkan pelafalan ${item.word}`}
              className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-border bg-surface text-navy-900 hover:bg-surface-subtle cursor-pointer"
            >
              <Volume2 className="h-4 w-4" aria-hidden="true" />
            </button>
          )}
        </div>

        <div className="space-y-1.5">
          <p className="text-sm font-semibold text-navy-900">
            {item.indonesianMeaning}
          </p>
          <p className="text-xs leading-relaxed text-ink-secondary">
            &ldquo;{item.exampleSentence}&rdquo;
          </p>
        </div>

        <div className="flex items-center justify-between gap-2 pt-1">
          <Badge variant={statusMeta.variant} dot>
            {statusMeta.label}
          </Badge>
          {item.isCustom && onDeleteCustom && (
            <button
              type="button"
              onClick={() => onDeleteCustom(item.id)}
              aria-label={`Hapus ${item.word} dari kamus pribadi`}
              className="inline-flex h-7 w-7 items-center justify-center rounded-lg text-ink-muted hover:bg-error-bg hover:text-error cursor-pointer"
            >
              <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
            </button>
          )}
        </div>

        <div className="flex flex-wrap items-center gap-2 border-t border-border/70 pt-3">
          <Button
            type="button"
            size="sm"
            variant="outline"
            onClick={() => onOpenDetail(item)}
          >
            <Eye className="h-3.5 w-3.5" aria-hidden="true" />
            Detail
          </Button>
          <Button
            type="button"
            size="sm"
            variant={status === "learning" ? "secondary" : "ghost"}
            onClick={() =>
              onChangeStatus(
                item.id,
                status === "learning" ? "unseen" : "learning"
              )
            }
          >
            <BookOpen className="h-3.5 w-3.5" aria-hidden="true" />
            {status === "learning" ? "Batal Pelajari" : "Pelajari"}
          </Button>
          <Button
            type="button"
            size="sm"
            variant={status === "mastered" ? "accent" : "primary"}
            onClick={() =>
              onChangeStatus(
                item.id,
                status === "mastered" ? "learning" : "mastered"
              )
            }
          >
            <BookCheck className="h-3.5 w-3.5" aria-hidden="true" />
            {status === "mastered" ? "Dikuasai" : "Tandai Kuasai"}
          </Button>
        </div>
      </CardContent>
    </Card>
  );
}
