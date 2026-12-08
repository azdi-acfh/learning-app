"use client";

import * as React from "react";
import Link from "next/link";
import { ArrowRight, Compass, Info } from "lucide-react";
import { CEFR_LEVELS } from "@/data/curriculum";
import { STARTER_LESSONS, getLessonById } from "@/data/lessons/starterLessons";
import { useLearningProgress } from "@/hooks/useLearningProgress";
import { getLessonStatus } from "@/lib/storage/learningStorage";
import type { StarterLevel } from "@/types/learning";
import { LessonCard } from "@/components/learning/LessonCard";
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

export function LearningPathClient() {
  const { state, isHydrated } = useLearningProgress();
  const [levelFilter, setLevelFilter] = React.useState<LevelFilter>("ALL");
  const [currentPage, setCurrentPage] = React.useState(1);

  if (!isHydrated) {
    return (
      <div className="space-y-4" aria-busy="true" aria-label="Memuat Learning Path">
        <div className="h-32 animate-pulse rounded-2xl bg-surface-subtle border border-border" />
        <div className="h-28 animate-pulse rounded-2xl bg-surface-subtle border border-border" />
        <div className="h-28 animate-pulse rounded-2xl bg-surface-subtle border border-border" />
      </div>
    );
  }

  const completedCount = state.completedLessonIds.length;
  const totalCount = STARTER_LESSONS.length;

  const nextRecommendedLesson =
    STARTER_LESSONS.find(
      (lesson) => getLessonStatus(lesson, state) === "in_progress"
    ) ??
    STARTER_LESSONS.find(
      (lesson) => getLessonStatus(lesson, state) === "available"
    );

  const filteredLessons = STARTER_LESSONS.filter((lesson) =>
    levelFilter === "ALL" ? true : lesson.level === levelFilter
  );
  const {
    pagedItems: pagedLessons,
    safePage,
    totalPages,
    showingFrom,
    showingTo,
  } = paginateItems(filteredLessons, currentPage, PAGE_SIZE);

  return (
    <div className="space-y-6">
      <Card variant="elevated">
        <CardHeader>
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div className="space-y-1">
              <div className="flex flex-wrap items-center gap-2">
                <Compass className="h-5 w-5 text-accent-600" aria-hidden="true" />
                <CardTitle className="text-xl">
                  Jalur Belajar Lengkap (Pre-A1 — C2)
                </CardTitle>
              </div>
              <CardDescription>
                Ikuti urutan materi dari dasar. Setiap lesson yang selesai akan
                membuka materi berikutnya secara otomatis.
              </CardDescription>
            </div>

            {nextRecommendedLesson && (
              <Link
                href={`/learning-path/${nextRecommendedLesson.id}`}
                className="inline-flex h-10 shrink-0 items-center gap-2 rounded-xl bg-accent-600 px-4 text-sm font-medium text-white transition-colors hover:bg-accent-700"
              >
                {getLessonStatus(nextRecommendedLesson, state) === "in_progress"
                  ? "Lanjutkan:"
                  : "Kerjakan Berikutnya:"}{" "}
                Lesson {nextRecommendedLesson.order}
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            )}
          </div>
        </CardHeader>

        <CardContent className="space-y-4">
          <ProgressBar
            label="Kemajuan Learning Path"
            value={completedCount}
            max={totalCount}
            valueLabel={`${completedCount} / ${totalCount} lesson selesai`}
            variant={completedCount === totalCount ? "success" : "accent"}
          />

          <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
            <div className="flex flex-wrap items-center gap-2">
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

            <Badge variant="navy">
              Target Awal Anda: {state.profile.startingLevel}
            </Badge>
          </div>
        </CardContent>
      </Card>

      <div className="space-y-3">
        {pagedLessons.map((lesson) => {
          const status = getLessonStatus(lesson, state);
          const prerequisiteTitles = lesson.prerequisiteIds.map(
            (id) => getLessonById(id)?.title ?? id
          );

          return (
            <LessonCard
              key={lesson.id}
              lesson={lesson}
              status={status}
              prerequisiteTitles={prerequisiteTitles}
            />
          );
        })}
      </div>

      <PaginationBar
        currentPage={safePage}
        totalPages={totalPages}
        totalItems={filteredLessons.length}
        showingFrom={showingFrom}
        showingTo={showingTo}
        itemLabel="lesson"
        onPageChange={setCurrentPage}
      />

      <Card variant="subtle">
        <CardContent className="flex items-start gap-3 p-5 text-sm text-ink-secondary">
          <Info
            className="mt-0.5 h-4 w-4 shrink-0 text-info"
            aria-hidden="true"
          />
          <p className="leading-relaxed">
            <strong>Jalur Terbuka Per Tingkatan (Pre-A1 — C2):</strong> Lesson
            pertama di setiap tingkat CEFR terbuka langsung agar Anda bisa
            belajar sesuai kemampuan Anda, sementara lesson lanjutan di tiap
            tingkat terbuka setelah prasyarat sebelumnya selesai.
          </p>
        </CardContent>
      </Card>
    </div>
  );
}
