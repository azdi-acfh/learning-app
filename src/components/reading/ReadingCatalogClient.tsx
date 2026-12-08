"use client";

import * as React from "react";
import Link from "next/link";
import { ArrowRight, CheckCircle2, Clock, FileText } from "lucide-react";
import { CEFR_LEVELS } from "@/data/curriculum";
import { READING_PASSAGES } from "@/data/reading/readingPassages";
import { useLearningProgress } from "@/hooks/useLearningProgress";
import { getTopicQuizSummary } from "@/lib/storage/learningStorage";
import type { StarterLevel } from "@/types/learning";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/Card";
import {
  PaginationBar,
  paginateItems,
} from "@/components/ui/PaginationBar";
import { ProgressBar } from "@/components/ui/ProgressBar";

type LevelFilter = "ALL" | StarterLevel;
const PAGE_SIZE = 6;

export function ReadingCatalogClient() {
  const { state, isHydrated } = useLearningProgress();
  const [levelFilter, setLevelFilter] = React.useState<LevelFilter>("ALL");
  const [currentPage, setCurrentPage] = React.useState(1);

  if (!isHydrated) {
    return (
      <div className="space-y-4" aria-busy="true" aria-label="Memuat Reading Corner">
        <div className="h-32 animate-pulse rounded-2xl bg-surface-subtle border border-border" />
        <div className="grid gap-4 sm:grid-cols-2">
          <div className="h-44 animate-pulse rounded-2xl bg-surface-subtle border border-border" />
          <div className="h-44 animate-pulse rounded-2xl bg-surface-subtle border border-border" />
        </div>
      </div>
    );
  }

  const completedReadingsCount = READING_PASSAGES.filter((passage) =>
    Boolean(getTopicQuizSummary(state.quizAttempts, passage.id))
  ).length;

  const filteredPassages = READING_PASSAGES.filter((passage) =>
    levelFilter === "ALL" ? true : passage.level === levelFilter
  );
  const {
    pagedItems: pagedPassages,
    safePage,
    totalPages,
    showingFrom,
    showingTo,
  } = paginateItems(filteredPassages, currentPage, PAGE_SIZE);

  return (
    <div className="space-y-6">
      <Card variant="elevated">
        <CardHeader>
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <div className="space-y-1">
              <div className="flex items-center gap-2">
                <FileText className="h-5 w-5 text-accent-600" aria-hidden="true" />
                <CardTitle className="text-xl">
                  Reading Corner (Bacaan Pendek)
                </CardTitle>
              </div>
              <CardDescription>
                Bacaan bertahap sesuai level dilengkapi kosakata penting dan
                pertanyaan pemahaman beserta pembahasannya.
              </CardDescription>
            </div>
            <Badge variant="navy">
              {completedReadingsCount} / {READING_PASSAGES.length} bacaan
              dilatih
            </Badge>
          </div>
        </CardHeader>

        <CardContent className="space-y-4">
          <ProgressBar
            label="Kemajuan Reading Corner"
            value={completedReadingsCount}
            max={READING_PASSAGES.length}
            valueLabel={`${completedReadingsCount} / ${READING_PASSAGES.length} bacaan`}
            variant={
              completedReadingsCount === READING_PASSAGES.length
                ? "success"
                : "accent"
            }
          />

          <div className="flex flex-wrap items-center gap-2 pt-1">
            <span className="text-xs font-medium text-ink-muted">
              Filter Level:
            </span>
            {(["ALL", ...CEFR_LEVELS] as LevelFilter[]).map((level) => (
              <Button
                key={level}
                type="button"
                size="sm"
                variant={levelFilter === level ? "primary" : "outline"}
                onClick={() => {
                  setLevelFilter(level);
                  setCurrentPage(1);
                }}
              >
                {level === "ALL" ? "Semua Level" : level}
              </Button>
            ))}
          </div>
        </CardContent>
      </Card>

      <div className="grid gap-4 md:grid-cols-2">
        {pagedPassages.map((passage) => {
          const summary = getTopicQuizSummary(state.quizAttempts, passage.id);

          return (
            <Card key={passage.id} className="flex flex-col justify-between">
              <CardContent className="p-5 space-y-4">
                <div className="flex items-start justify-between gap-3">
                  <div className="space-y-1 min-w-0">
                    <div className="flex flex-wrap items-center gap-1.5">
                      <Badge variant="navy">{passage.level}</Badge>
                      <Badge variant="accent">{passage.category}</Badge>
                      <Badge variant="neutral">
                        <Clock className="h-3 w-3" aria-hidden="true" />
                        {passage.estimatedMinutes} mnt
                      </Badge>
                    </div>
                    <h3 className="font-display text-base font-bold text-navy-900 pt-1">
                      {passage.order}. {passage.title}
                    </h3>
                  </div>

                  {summary ? (
                    <Badge variant="success" dot className="shrink-0">
                      <CheckCircle2 className="h-3 w-3" aria-hidden="true" />
                      {summary.bestScore}/{summary.totalQuestions}
                    </Badge>
                  ) : (
                    <Badge variant="neutral" className="shrink-0">
                      Belum dibaca
                    </Badge>
                  )}
                </div>

                <p className="text-sm leading-relaxed text-ink-secondary">
                  {passage.readingGoal}
                </p>

                <div className="flex items-center justify-between border-t border-border/70 pt-3">
                  <span className="text-xs text-ink-muted">
                    {passage.keyVocabulary.length} kosakata penting •{" "}
                    {passage.questions.length} soal
                  </span>
                  <Link
                    href={`/reading/${passage.id}`}
                    className="inline-flex h-9 items-center gap-1.5 rounded-xl bg-navy-900 px-3.5 text-xs font-semibold text-white transition-colors hover:bg-navy-800"
                  >
                    {summary ? "Baca Ulang" : "Mulai Baca"}
                    <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </Link>
                </div>
              </CardContent>
            </Card>
          );
        })}
      </div>

      <PaginationBar
        currentPage={safePage}
        totalPages={totalPages}
        totalItems={filteredPassages.length}
        showingFrom={showingFrom}
        showingTo={showingTo}
        itemLabel="bacaan"
        onPageChange={setCurrentPage}
      />
    </div>
  );
}
