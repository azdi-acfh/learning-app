"use client";

import * as React from "react";
import Link from "next/link";
import { ArrowRight, History, SpellCheck, Trash2 } from "lucide-react";
import { getSkillMetadata } from "@/data/curriculum";
import { getGrammarTopicById } from "@/data/grammar/grammarTopics";
import { getLessonById } from "@/data/lessons/starterLessons";
import { LISTENING_EXERCISES } from "@/data/listening/listeningExercises";
import { getReadingPassageById } from "@/data/reading/readingPassages";
import { TOEFL_LISTENING_SETS } from "@/data/toefl/toeflListeningSets";
import { TOEFL_READING_PASSAGES } from "@/data/toefl/toeflReadingPassages";
import { TOEFL_SPEAKING_PROMPTS } from "@/data/toefl/toeflSpeakingPrompts";
import { TOEFL_WRITING_PROMPTS } from "@/data/toefl/toeflWritingPrompts";
import { WRITING_TASKS } from "@/data/writing/writingTasks";
import {
  computeAnalyticsOverview,
  formatQuizTopicTitle,
} from "@/lib/progress/analyticsUtils";
import type { LearningProgressState } from "@/types/learning";
import { Badge } from "@/components/ui/Badge";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/Card";
import { cn } from "@/lib/utils/cn";

export interface DashboardRecentCardProps {
  state: LearningProgressState;
  todayKey: string;
  onUndoActivity: (activityId: string) => void;
}

type RecentMode = "quizzes" | "activities";

function formatShortDate(iso: string): string {
  try {
    return new Intl.DateTimeFormat("id-ID", {
      day: "numeric",
      month: "short",
      hour: "2-digit",
      minute: "2-digit",
    }).format(new Date(iso));
  } catch {
    return iso;
  }
}

function resolveQuizTitle(lessonId: string): string {
  const matchedTitle =
    getGrammarTopicById(lessonId)?.title ??
    getReadingPassageById(lessonId)?.title ??
    getLessonById(lessonId)?.title ??
    LISTENING_EXERCISES.find((item) => item.id === lessonId)?.title ??
    WRITING_TASKS.find((item) => item.id === lessonId)?.title ??
    TOEFL_READING_PASSAGES.find((item) => item.id === lessonId)?.title ??
    TOEFL_LISTENING_SETS.find((item) => item.id === lessonId)?.title ??
    TOEFL_SPEAKING_PROMPTS.find((item) => item.id === lessonId)?.title ??
    TOEFL_WRITING_PROMPTS.find((item) => item.id === lessonId)?.title;

  return formatQuizTopicTitle(lessonId, matchedTitle);
}

export function DashboardRecentCard({
  state,
  todayKey,
  onUndoActivity,
}: DashboardRecentCardProps) {
  const [mode, setMode] = React.useState<RecentMode>("quizzes");
  const [activityFilter, setActivityFilter] = React.useState<"all" | "today">(
    "all"
  );

  const overview = computeAnalyticsOverview(state);
  const recentQuizzes = state.quizAttempts.slice(0, 5);
  const filteredActivities =
    activityFilter === "today"
      ? state.activities.filter((entry) => entry.dateKey === todayKey)
      : state.activities;
  const recentActivities = filteredActivities.slice(0, 5);

  return (
    <Card className="h-full flex flex-col">
      <CardHeader className="pb-3 space-y-2.5">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            {mode === "quizzes" ? (
              <SpellCheck
                className="h-4 w-4 text-accent-600"
                aria-hidden="true"
              />
            ) : (
              <History
                className="h-4 w-4 text-accent-600"
                aria-hidden="true"
              />
            )}
            <CardTitle className="text-base sm:text-lg">
              {mode === "quizzes"
                ? "Riwayat Kuis & TOEFL"
                : "Log Aktivitas Terbaru"}
            </CardTitle>
          </div>

          <div
            role="group"
            aria-label="Pilih jenis riwayat"
            className="inline-flex items-center rounded-lg border border-border bg-surface-subtle p-0.5 text-[11px]"
          >
            <button
              type="button"
              onClick={() => setMode("quizzes")}
              aria-pressed={mode === "quizzes"}
              className={cn(
                "rounded-md px-2.5 py-1 font-medium transition-colors cursor-pointer",
                mode === "quizzes"
                  ? "bg-surface text-navy-900 lp-shadow-xs"
                  : "text-ink-muted hover:text-navy-900"
              )}
            >
              Kuis &amp; TOEFL ({state.quizAttempts.length})
            </button>
            <button
              type="button"
              onClick={() => setMode("activities")}
              aria-pressed={mode === "activities"}
              className={cn(
                "rounded-md px-2.5 py-1 font-medium transition-colors cursor-pointer",
                mode === "activities"
                  ? "bg-surface text-navy-900 lp-shadow-xs"
                  : "text-ink-muted hover:text-navy-900"
              )}
            >
              Aktivitas ({state.activities.length})
            </button>
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-2">
          <CardDescription className="text-xs">
            {mode === "quizzes"
              ? "Skor latihan modul & simulasi TOEFL terbaru."
              : "Catatan sesi harian, lesson, dan studio latihan."}
          </CardDescription>

          {mode === "activities" && (
            <div className="inline-flex items-center gap-1 text-[11px]">
              <button
                type="button"
                onClick={() => setActivityFilter("all")}
                className={cn(
                  "rounded px-1.5 py-0.5 font-medium cursor-pointer",
                  activityFilter === "all"
                    ? "bg-accent-50 text-accent-700"
                    : "text-ink-muted hover:text-navy-900"
                )}
              >
                Semua
              </button>
              <button
                type="button"
                onClick={() => setActivityFilter("today")}
                className={cn(
                  "rounded px-1.5 py-0.5 font-medium cursor-pointer",
                  activityFilter === "today"
                    ? "bg-accent-50 text-accent-700"
                    : "text-ink-muted hover:text-navy-900"
                )}
              >
                Hari Ini
              </button>
            </div>
          )}
        </div>
      </CardHeader>

      <CardContent className="flex-1 pt-1">
        {mode === "quizzes" ? (
          recentQuizzes.length === 0 ? (
            <div className="h-full min-h-[210px] flex flex-col items-center justify-center rounded-xl border border-dashed border-border-strong bg-surface-subtle/50 p-6 text-center space-y-2">
              <p className="font-display text-sm font-semibold text-navy-900">
                Belum ada riwayat kuis atau simulasi TOEFL
              </p>
              <p className="text-xs text-ink-secondary max-w-xs">
                Kerjakan kuis di Grammar, Reading, Listening, atau coba simulasi
                di TOEFL Center untuk melihat skor Anda.
              </p>
              <div className="flex flex-wrap items-center justify-center gap-3 pt-1">
                <Link
                  href="/grammar"
                  className="inline-flex items-center gap-1 text-xs font-semibold text-accent-700 hover:text-accent-600"
                >
                  Coba Kuis Grammar
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </Link>
                <Link
                  href="/toefl"
                  className="inline-flex items-center gap-1 text-xs font-semibold text-accent-700 hover:text-accent-600"
                >
                  TOEFL Center
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </Link>
              </div>
            </div>
          ) : (
            <ul className="divide-y divide-border/70 rounded-xl border border-border">
              {recentQuizzes.map((attempt) => {
                const skillMeta = getSkillMetadata(attempt.skill);
                const pct = Math.round(
                  (attempt.score / Math.max(1, attempt.totalQuestions)) * 100
                );

                return (
                  <li
                    key={attempt.id}
                    className="flex items-center justify-between gap-3 px-3.5 py-2.5 text-sm"
                  >
                    <div className="min-w-0 space-y-0.5">
                      <div className="flex items-center gap-2">
                        <Badge variant="navy">
                          {skillMeta?.label ?? attempt.skill}
                        </Badge>
                        <span className="font-medium text-navy-900 truncate text-xs sm:text-sm">
                          {resolveQuizTitle(attempt.lessonId)}
                        </span>
                      </div>
                      <p className="text-[11px] text-ink-muted">
                        {formatShortDate(attempt.attemptedAt)}
                      </p>
                    </div>
                    <Badge
                      variant={pct >= 70 ? "success" : "warning"}
                      className="shrink-0 tabular-nums"
                    >
                      {attempt.score}/{attempt.totalQuestions} ({pct}%)
                    </Badge>
                  </li>
                );
              })}
            </ul>
          )
        ) : recentActivities.length === 0 ? (
          <div className="h-full min-h-[210px] flex flex-col items-center justify-center rounded-xl border border-dashed border-border-strong bg-surface-subtle/50 p-6 text-center space-y-1.5">
            <p className="font-display text-sm font-semibold text-navy-900">
              {activityFilter === "today"
                ? "Belum ada aktivitas hari ini"
                : "Belum ada aktivitas tercatat"}
            </p>
            <p className="text-xs text-ink-secondary max-w-xs">
              Selesaikan latihan di modul mana pun dan progresnya akan tercatat
              otomatis di sini.
            </p>
          </div>
        ) : (
          <ul className="divide-y divide-border/70 rounded-xl border border-border">
            {recentActivities.map((entry) => {
              const skillMeta = getSkillMetadata(entry.skill);
              return (
                <li
                  key={entry.id}
                  className="flex items-center justify-between gap-3 px-3.5 py-2.5 text-xs"
                >
                  <div className="min-w-0 space-y-0.5">
                    <div className="flex items-center gap-2">
                      <Badge variant="neutral">
                        {skillMeta?.label ?? entry.skill}
                      </Badge>
                      <span className="font-medium text-navy-900 truncate">
                        {entry.title}
                      </span>
                    </div>
                    <p className="text-[11px] text-ink-muted">
                      {formatShortDate(entry.recordedAt)} •{" "}
                      {entry.durationMinutes} mnt
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => onUndoActivity(entry.id)}
                    aria-label={`Hapus catatan ${entry.title}`}
                    className="inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-lg text-ink-muted hover:bg-error-bg hover:text-error transition-colors cursor-pointer"
                  >
                    <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                  </button>
                </li>
              );
            })}
          </ul>
        )}
      </CardContent>

      <CardFooter className="mt-auto py-3 justify-between text-xs">
        <span className="text-ink-muted tabular-nums">
          {overview.totalMinutesAllTime} mnt total •{" "}
          {overview.writingDraftsCount} draft tulisan
        </span>
        <Link
          href={mode === "quizzes" ? "/toefl" : "/writing"}
          className="inline-flex items-center gap-1 font-semibold text-accent-700 hover:text-accent-600"
        >
          {mode === "quizzes" ? "Buka TOEFL Center" : "Buka Writing Studio"}
          <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
        </Link>
      </CardFooter>
    </Card>
  );
}
