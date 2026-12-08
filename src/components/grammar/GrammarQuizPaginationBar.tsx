"use client";

import type { GrammarExercise } from "@/types/learning";
import { cn } from "@/lib/utils/cn";

export const QUIZ_PAGE_SIZE = 5;

export interface GrammarQuizPaginationBarProps {
  exercises: readonly GrammarExercise[];
  answers: Readonly<Record<string, string>>;
  currentPage: number;
  totalPages: number;
  pageSize?: number;
  submitted: boolean;
  onPageChange: (nextPage: number) => void;
}

/**
 * Sleek single-row segmented control with micro-progress indicator for
 * multi-page quizzes (e.g. 10-question mode split into pages 1-5 and 6-10).
 */
export function GrammarQuizPaginationBar({
  exercises,
  answers,
  currentPage,
  totalPages,
  pageSize = QUIZ_PAGE_SIZE,
  submitted,
  onPageChange,
}: GrammarQuizPaginationBarProps) {
  if (totalPages <= 1) return null;

  const totalAnsweredCount = exercises.filter(
    (ex) => (answers[ex.id] ?? "").trim().length > 0
  ).length;
  const progressPercent = Math.round(
    (totalAnsweredCount / Math.max(1, exercises.length)) * 100
  );

  return (
    <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-border/80 bg-surface/90 px-4 py-2.5 shadow-xs backdrop-blur-sm">
      <div className="flex min-w-[180px] flex-1 items-center gap-3">
        <div
          className="h-1.5 flex-1 max-w-[160px] overflow-hidden rounded-full bg-surface-subtle"
          aria-hidden="true"
        >
          <div
            className="h-full rounded-full bg-gradient-to-r from-navy-900 via-accent-500 to-accent-600 transition-all duration-300"
            style={{ width: `${submitted ? 100 : progressPercent}%` }}
          />
        </div>
        <span className="text-xs font-medium text-ink-secondary tabular-nums">
          {submitted ? (
            <>
              Pembahasan{" "}
              <strong className="text-navy-900">
                Hal. {currentPage}/{totalPages}
              </strong>
            </>
          ) : (
            <>
              <strong className="text-navy-900">{totalAnsweredCount}</strong>/
              {exercises.length} terjawab
            </>
          )}
        </span>
      </div>

      <div
        role="tablist"
        aria-label="Pilih rentang soal"
        className="inline-flex items-center gap-1 rounded-xl border border-border/80 bg-surface-subtle/90 p-1"
      >
        {Array.from({ length: totalPages }, (_, idx) => {
          const pageNum = idx + 1;
          const start = idx * pageSize + 1;
          const end = Math.min((idx + 1) * pageSize, exercises.length);
          const pageDone = exercises
            .slice(start - 1, end)
            .every((ex) => (answers[ex.id] ?? "").trim().length > 0);
          const isActive = pageNum === currentPage;

          return (
            <button
              key={pageNum}
              type="button"
              role="tab"
              aria-selected={isActive}
              onClick={() => onPageChange(pageNum)}
              className={cn(
                "inline-flex h-7 items-center gap-1.5 rounded-lg px-3 text-xs font-semibold transition-all duration-200 cursor-pointer tabular-nums",
                isActive
                  ? "bg-gradient-to-r from-navy-900 to-accent-700 text-white shadow-sm"
                  : "text-ink-secondary hover:bg-surface hover:text-navy-900"
              )}
            >
              <span>
                {start}–{end}
              </span>
              {!submitted && pageDone && (
                <span
                  aria-label="Halaman lengkap"
                  className={cn(
                    "h-1.5 w-1.5 rounded-full",
                    isActive
                      ? "bg-emerald-300 shadow-[0_0_6px_rgba(110,231,183,0.9)]"
                      : "bg-success"
                  )}
                />
              )}
            </button>
          );
        })}
      </div>
    </div>
  );
}

export interface QuizStepDotsProps {
  totalPages: number;
  currentPage: number;
  onPageChange: (nextPage: number) => void;
}

/**
 * Minimal morphing step indicator for multi-page quiz footers.
 */
export function QuizStepDots({
  totalPages,
  currentPage,
  onPageChange,
}: QuizStepDotsProps) {
  if (totalPages <= 1) return null;

  return (
    <div
      className="flex items-center gap-1.5"
      aria-label={`Halaman ${currentPage} dari ${totalPages}`}
    >
      {Array.from({ length: totalPages }, (_, idx) => {
        const pageNum = idx + 1;
        const isActive = pageNum === currentPage;
        return (
          <button
            key={pageNum}
            type="button"
            onClick={() => onPageChange(pageNum)}
            aria-label={`Ke halaman ${pageNum}`}
            className={cn(
              "h-1.5 rounded-full transition-all duration-300 cursor-pointer",
              isActive
                ? "w-6 bg-gradient-to-r from-navy-900 to-accent-600"
                : "w-2 bg-border-strong hover:bg-ink-muted"
            )}
          />
        );
      })}
    </div>
  );
}
