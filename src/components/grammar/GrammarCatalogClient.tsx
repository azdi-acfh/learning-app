"use client";

import * as React from "react";
import Link from "next/link";
import {
  ArrowRight,
  Award,
  CheckCircle2,
  Clock,
  Sparkles,
  SpellCheck,
} from "lucide-react";
import { CEFR_LEVELS } from "@/data/curriculum";
import { GRAMMAR_TOPICS } from "@/data/grammar/grammarTopics";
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

export function GrammarCatalogClient() {
  const { state, isHydrated } = useLearningProgress();
  const [levelFilter, setLevelFilter] = React.useState<LevelFilter>("ALL");
  const [currentPage, setCurrentPage] = React.useState(1);

  if (!isHydrated) {
    return (
      <div className="space-y-4" aria-busy="true" aria-label="Memuat Grammar Academy">
        <div className="h-32 animate-pulse rounded-2xl bg-surface-subtle border border-border" />
        <div className="grid gap-4 sm:grid-cols-2">
          <div className="h-44 animate-pulse rounded-2xl bg-surface-subtle border border-border" />
          <div className="h-44 animate-pulse rounded-2xl bg-surface-subtle border border-border" />
        </div>
      </div>
    );
  }

  const practicedTopicsCount = GRAMMAR_TOPICS.filter((topic) =>
    Boolean(getTopicQuizSummary(state.quizAttempts, topic.id))
  ).length;
  const totalQuestionCount = GRAMMAR_TOPICS.reduce(
    (sum, topic) => sum + topic.exercises.length,
    0
  );
  const toeflSummary = getTopicQuizSummary(
    state.quizAttempts,
    "grammar-toefl-mini-simulation"
  );

  const filteredTopics = GRAMMAR_TOPICS.filter((topic) =>
    levelFilter === "ALL" ? true : topic.level === levelFilter
  );
  const {
    pagedItems: pagedTopics,
    safePage,
    totalPages,
    showingFrom,
    showingTo,
  } = paginateItems(filteredTopics, currentPage, PAGE_SIZE);

  return (
    <div className="space-y-6">
      <Card variant="elevated">
        <CardHeader>
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <div className="space-y-1">
              <div className="flex items-center gap-2">
                <SpellCheck className="h-5 w-5 text-accent-600" aria-hidden="true" />
                <CardTitle className="text-xl">
                  Grammar Academy ({GRAMMAR_TOPICS.length} Topik Pre-A1 — C2)
                </CardTitle>
              </div>
              <CardDescription>
                Penjelasan tata bahasa sederhana dalam Bahasa Indonesia, contoh
                kesalahan umum, dan kuis berpembahasan.
              </CardDescription>
            </div>
            <Badge variant="navy">
              {practicedTopicsCount} / {GRAMMAR_TOPICS.length} topik dilatih
            </Badge>
          </div>
        </CardHeader>

        <CardContent className="space-y-4">
          <ProgressBar
            label="Kemajuan Latihan Grammar"
            value={practicedTopicsCount}
            max={GRAMMAR_TOPICS.length}
            valueLabel={`${practicedTopicsCount} / ${GRAMMAR_TOPICS.length} topik`}
            variant={
              practicedTopicsCount === GRAMMAR_TOPICS.length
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

      <Card variant="navy">
        <CardContent className="flex flex-col gap-4 p-5 sm:flex-row sm:items-center sm:justify-between">
          <div className="space-y-1.5">
            <div className="flex flex-wrap items-center gap-2">
              <Badge className="border-indigo-300/30 bg-indigo-500/25 text-indigo-100">
                <Award className="h-3.5 w-3.5" aria-hidden="true" />
                Gaya TOEFL ITP
              </Badge>
              <Badge className="border-white/20 bg-white/10 text-white">
                <Sparkles className="h-3 w-3" aria-hidden="true" />
                {totalQuestionCount} Bank Soal Lokal + Generator AI
              </Badge>
              {toeflSummary && (
                <Badge className="border-emerald-300/40 bg-emerald-500/25 text-emerald-100">
                  Terbaik: {toeflSummary.bestPercentage}%
                </Badge>
              )}
            </div>
            <h3 className="font-display text-lg font-bold text-white">
              Mini Simulasi TOEFL: Structure &amp; Written Expression
            </h3>
            <p className="text-xs sm:text-sm text-slate-200 leading-relaxed">
              Uji ketelitian grammar lintas topik (5 atau 10 soal) lengkap
              dengan timer opsional, analisis Part A vs Part B, dan soal baru
              dari AI.
            </p>
          </div>
          <Link
            href="/grammar/toefl-simulation"
            className="inline-flex h-10 shrink-0 items-center justify-center gap-2 rounded-xl bg-accent-500 px-4 text-sm font-semibold text-white transition-colors hover:bg-accent-600"
          >
            Mulai Simulasi TOEFL
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </CardContent>
      </Card>

      <div className="grid gap-4 md:grid-cols-2">
        {pagedTopics.map((topic) => {
          const summary = getTopicQuizSummary(state.quizAttempts, topic.id);

          return (
            <Card key={topic.id} className="flex flex-col justify-between">
              <CardContent className="p-5 space-y-4">
                <div className="flex items-start justify-between gap-3">
                  <div className="flex items-start gap-3 min-w-0">
                    <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-navy-900 font-display text-xs font-bold text-white">
                      {topic.order}
                    </span>
                    <div className="space-y-1 min-w-0">
                      <h3 className="font-display text-base font-bold text-navy-900">
                        {topic.title}
                      </h3>
                      <div className="flex flex-wrap items-center gap-1.5">
                        <Badge variant="navy">{topic.level}</Badge>
                        <Badge variant="neutral">
                          <Clock className="h-3 w-3" aria-hidden="true" />
                          {topic.estimatedMinutes} mnt
                        </Badge>
                      </div>
                    </div>
                  </div>

                  {summary ? (
                    <Badge variant="success" dot className="shrink-0">
                      <CheckCircle2 className="h-3 w-3" aria-hidden="true" />
                      Terbaik: {summary.bestPercentage}%
                    </Badge>
                  ) : (
                    <Badge variant="neutral" className="shrink-0">
                      Belum dikerjakan
                    </Badge>
                  )}
                </div>

                <p className="text-sm leading-relaxed text-ink-secondary">
                  {topic.summary}
                </p>

                <div className="flex items-center justify-between border-t border-border/70 pt-3">
                  <span className="text-xs text-ink-muted">
                    Bank {topic.exercises.length} soal + AI
                    {summary ? ` • ${summary.attemptsCount}x percobaan` : ""}
                  </span>
                  <Link
                    href={`/grammar/${topic.id}`}
                    className="inline-flex h-9 items-center gap-1.5 rounded-xl bg-navy-900 px-3.5 text-xs font-semibold text-white transition-colors hover:bg-navy-800"
                  >
                    {summary ? "Pelajari & Ulangi" : "Buka Materi"}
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
        totalItems={filteredTopics.length}
        showingFrom={showingFrom}
        showingTo={showingTo}
        itemLabel="topik"
        onPageChange={setCurrentPage}
      />
    </div>
  );
}
