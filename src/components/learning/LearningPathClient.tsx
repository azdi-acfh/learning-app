"use client";

import * as React from "react";
import Link from "next/link";
import { ArrowRight, Compass, Info, Sparkles } from "lucide-react";
import { CEFR_LEVELS } from "@/data/curriculum";
import { STARTER_LESSONS, getLessonById } from "@/data/lessons/starterLessons";
import { useLearningProgress } from "@/hooks/useLearningProgress";
import {
  LEARNING_PROGRAMS,
  getProgramForLevel,
} from "@/lib/learning/lessonPracticeUtils";
import {
  getLessonStatus,
  getNextRecommendedLesson,
} from "@/lib/storage/learningStorage";
import type { LearningProgramTrack, StarterLevel } from "@/types/learning";
import { LessonCard } from "@/components/learning/LessonCard";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { Card, CardContent } from "@/components/ui/Card";
import { ModuleHeroCard } from "@/components/ui/ModuleHeroCard";
import {
  PaginationBar,
  paginateItems,
} from "@/components/ui/PaginationBar";
import { ProgressBar } from "@/components/ui/ProgressBar";
import { cn } from "@/lib/utils/cn";

type LevelFilter = "ALL" | StarterLevel;
type ProgramFilter = "ALL" | LearningProgramTrack;
const PAGE_SIZE = 10;

export function LearningPathClient() {
  const { state, isHydrated } = useLearningProgress();
  const [programFilter, setProgramFilter] =
    React.useState<ProgramFilter>("ALL");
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

  const completedSet = new Set(state.completedLessonIds);
  const completedCount = state.completedLessonIds.length;
  const totalCount = STARTER_LESSONS.length;

  const nextRecommendedLesson = getNextRecommendedLesson(STARTER_LESSONS, state);

  const filteredLessons = STARTER_LESSONS.filter((lesson) => {
    const matchesProgram =
      programFilter === "ALL"
        ? true
        : getProgramForLevel(lesson.level).id === programFilter;
    const matchesLevel =
      levelFilter === "ALL" ? true : lesson.level === levelFilter;
    return matchesProgram && matchesLevel;
  });

  const {
    pagedItems: pagedLessons,
    safePage,
    totalPages,
    showingFrom,
    showingTo,
  } = paginateItems(filteredLessons, currentPage, PAGE_SIZE);

  return (
    <div className="space-y-6">
      <ModuleHeroCard
        badges={
          <>
            <Badge variant="indigo">
              <Compass className="h-3.5 w-3.5" aria-hidden="true" />
              Kurikulum Kampung Inggris
            </Badge>
            <Badge variant="glass">
              {completedCount} / {totalCount} unit selesai
            </Badge>
          </>
        }
        title="Kurikulum Terpadu Ala Kampung Inggris (Pre-A1 — C2)"
        description="Belajar bertahap dari bunyi huruf, kelas kata (PANCA-VIP), Nominal vs Verbal Sentence, hingga penguasaan tingkat lanjut dengan latihan bertingkat."
        actions={
          nextRecommendedLesson ? (
            <Link
              href={`/learning-path/${nextRecommendedLesson.id}`}
              className="group inline-flex h-10 shrink-0 items-center gap-2 rounded-xl bg-white px-4 text-sm font-semibold text-navy-900 transition-all duration-150 ease-out hover:-translate-y-px hover:bg-slate-100 active:scale-[0.98] lp-shadow-xs"
            >
              {getLessonStatus(nextRecommendedLesson, state) === "in_progress"
                ? "Lanjutkan:"
                : "Kerjakan Berikutnya:"}{" "}
              Unit {nextRecommendedLesson.order}
              <ArrowRight
                className="h-4 w-4 text-accent-600 transition-transform duration-150 group-hover:translate-x-0.5"
                aria-hidden="true"
              />
            </Link>
          ) : undefined
        }
        bodyClassName="space-y-5"
      >
        <ProgressBar
          label="Kemajuan Learning Path"
          value={completedCount}
          max={totalCount}
          valueLabel={`${completedCount} / ${totalCount} unit selesai`}
          variant={completedCount === totalCount ? "success" : "accent"}
        />

        {/* 3 Learning Program Track Cards */}
        <div className="grid gap-3 md:grid-cols-3">
          {LEARNING_PROGRAMS.map((program) => {
            const programLessons = STARTER_LESSONS.filter(
              (lesson) => getProgramForLevel(lesson.level).id === program.id
            );
            const programCompleted = programLessons.filter((lesson) =>
              completedSet.has(lesson.id)
            ).length;
            const isSelected = programFilter === program.id;

            return (
              <button
                key={program.id}
                type="button"
                onClick={() => {
                  setProgramFilter((prev) =>
                    prev === program.id ? "ALL" : program.id
                  );
                  setLevelFilter("ALL");
                  setCurrentPage(1);
                }}
                aria-pressed={isSelected}
                className={cn(
                  "rounded-xl border p-3.5 text-left transition-all duration-150 ease-out cursor-pointer space-y-1.5 hover:-translate-y-0.5 active:translate-y-0",
                  isSelected
                    ? "border-navy-900 bg-navy-900 text-white lp-shadow-xs"
                    : "border-border bg-surface-subtle/40 hover:border-border-strong hover:bg-surface-subtle hover:lp-shadow-xs"
                )}
              >
                <div className="flex items-center justify-between gap-2">
                  <span
                    className={cn(
                      "text-[11px] font-bold uppercase tracking-wider",
                      isSelected ? "text-indigo-200" : "text-accent-700"
                    )}
                  >
                    {program.code} • {program.levelRange}
                  </span>
                  <span
                    className={cn(
                      "rounded-full px-2 py-0.5 text-[11px] font-semibold tabular-nums",
                      isSelected
                        ? "bg-white/15 text-white"
                        : "bg-surface text-navy-900 border border-border"
                    )}
                  >
                    {programCompleted}/{programLessons.length}
                  </span>
                </div>
                <p
                  className={cn(
                    "font-display text-sm font-bold",
                    isSelected ? "text-white" : "text-navy-900"
                  )}
                >
                  {program.title}
                </p>
                <p
                  className={cn(
                    "text-xs leading-relaxed line-clamp-2",
                    isSelected ? "text-slate-200" : "text-ink-secondary"
                  )}
                >
                  {program.description}
                </p>
              </button>
            );
          })}
        </div>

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
                variant={
                  levelFilter === level &&
                  (level !== "ALL" || programFilter === "ALL")
                    ? "primary"
                    : "outline"
                }
                onClick={() => {
                  setProgramFilter("ALL");
                  setLevelFilter(level);
                  setCurrentPage(1);
                }}
              >
                {level === "ALL" ? "Semua Level" : level}
              </Button>
            ))}
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <Link
              href="/placement-test"
              className="inline-flex h-8 items-center gap-1.5 rounded-lg border border-accent-200 bg-accent-50 px-3 text-xs font-semibold text-accent-700 transition-colors hover:bg-accent-100"
            >
              <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
              Tes Penempatan
            </Link>
            <Button
              type="button"
              size="sm"
              variant={
                levelFilter === state.profile.startingLevel
                  ? "primary"
                  : "outline"
              }
              onClick={() => {
                setProgramFilter("ALL");
                setLevelFilter((prev) =>
                  prev === state.profile.startingLevel
                    ? "ALL"
                    : state.profile.startingLevel
                );
                setCurrentPage(1);
              }}
            >
              Fokus Level Saya ({state.profile.startingLevel})
            </Button>
          </div>
        </div>
      </ModuleHeroCard>

      <div className="space-y-3">
        {pagedLessons.map((lesson) => {
          const status = getLessonStatus(lesson, state, STARTER_LESSONS);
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
        itemLabel="unit"
        onPageChange={setCurrentPage}
      />

      <Card variant="subtle">
        <CardContent className="flex items-start gap-3 p-5 text-sm text-ink-secondary">
          <Info
            className="mt-0.5 h-4 w-4 shrink-0 text-info"
            aria-hidden="true"
          />
          <p className="leading-relaxed">
            <strong>Jalur Terbuka Per Tingkatan (Pre-A1 — C2):</strong> Unit
            pertama di setiap tingkat CEFR terbuka sesuai level awal Anda agar
            Anda bisa langsung belajar di level yang tepat, sementara unit
            lanjutan di tiap tingkat terbuka setelah prasyarat sebelumnya
            selesai.
          </p>
        </CardContent>
      </Card>
    </div>
  );
}
