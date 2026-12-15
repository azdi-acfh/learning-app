"use client";

import * as React from "react";
import Link from "next/link";
import {
  ArrowRight,
  Award,
  CheckCircle2,
  Clock,
  Grid2x2,
  Sparkles,
  SpellCheck,
} from "lucide-react";
import { motion } from "motion/react";
import { CEFR_LEVELS } from "@/data/curriculum";
import { GRAMMAR_TOPICS } from "@/data/grammar/grammarTopics";
import { useLearningProgress } from "@/hooks/useLearningProgress";
import { getTopicQuizSummary } from "@/lib/storage/learningStorage";
import { EASE_OUT_EXPO, SPRING_SNAPPY } from "@/lib/ui/motionPresets";
import type { StarterLevel } from "@/types/learning";
import { TensesMapPanel } from "@/components/grammar/TensesMapPanel";
import { isBrowserSpeechSupported } from "@/components/vocabulary/speechHelper";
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
type GrammarTab = "topics" | "tenses_map";
const PAGE_SIZE = 6;

export function GrammarCatalogClient() {
  const { state, isHydrated } = useLearningProgress();
  const [activeTab, setActiveTab] = React.useState<GrammarTab>("topics");
  const [levelFilter, setLevelFilter] = React.useState<LevelFilter>("ALL");
  const [currentPage, setCurrentPage] = React.useState(1);

  if (!isHydrated) {
    return (
      <div className="space-y-4" aria-busy="true" aria-label="Memuat Grammar Reference">
        <div className="h-32 animate-pulse rounded-2xl bg-surface-subtle border border-border" />
        <div className="grid gap-4 sm:grid-cols-2">
          <div className="h-44 animate-pulse rounded-2xl bg-surface-subtle border border-border" />
          <div className="h-44 animate-pulse rounded-2xl bg-surface-subtle border border-border" />
        </div>
      </div>
    );
  }

  const speechSupported = isBrowserSpeechSupported();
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
      <ModuleHeroCard
        badges={
          <>
            <Badge variant="indigo">
              <SpellCheck className="h-3.5 w-3.5" aria-hidden="true" />
              Grammar Reference &amp; Drill
            </Badge>
            <Badge variant="glass">
              {practicedTopicsCount} / {GRAMMAR_TOPICS.length} topik dilatih
            </Badge>
            <Badge variant="glass">{totalQuestionCount} soal latihan</Badge>
          </>
        }
        title={`Grammar Reference & TOEFL Lab (${GRAMMAR_TOPICS.length} Topik)`}
        description={
          <>
            Referensi cepat Peta 16 Tenses ala Kampung Inggris, bank latihan{" "}
            {totalQuestionCount} soal tata bahasa, dan Simulasi TOEFL Structure
            &amp; Written Expression.{" "}
            <Link
              href="/learning-path"
              className="font-semibold text-indigo-200 underline underline-offset-2 hover:text-white"
            >
              Ingin belajar urut dari dasar? Buka Learning Path →
            </Link>
          </>
        }
        bodyClassName="space-y-4"
      >
        <ProgressBar
          label="Kemajuan Lab Drill Grammar"
          value={practicedTopicsCount}
          max={GRAMMAR_TOPICS.length}
          valueLabel={`${practicedTopicsCount} / ${GRAMMAR_TOPICS.length} topik`}
          variant={
            practicedTopicsCount === GRAMMAR_TOPICS.length
              ? "success"
              : "accent"
          }
        />

        <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
          <div
            role="tablist"
            aria-label="Mode Referensi Grammar"
            className="relative inline-grid grid-cols-2 items-center rounded-xl border border-border bg-surface-subtle/60 p-1"
          >
            <button
              type="button"
              role="tab"
              id="grammar-tab-topics"
              aria-selected={activeTab === "topics"}
              aria-controls="grammar-panel-topics"
              onClick={() => setActiveTab("topics")}
              className={cn(
                "relative z-10 inline-flex items-center justify-center gap-2 rounded-lg px-3.5 py-2 text-xs sm:text-sm font-medium transition-colors duration-150 cursor-pointer whitespace-nowrap",
                activeTab === "topics"
                  ? "text-white"
                  : "text-ink-secondary hover:text-navy-900"
              )}
            >
              {activeTab === "topics" && (
                <motion.span
                  layoutId="grammar-catalog-tab-pill"
                  transition={SPRING_SNAPPY}
                  aria-hidden="true"
                  className="absolute inset-0 -z-10 rounded-lg bg-navy-900 lp-shadow-xs"
                />
              )}
              <SpellCheck className="h-4 w-4 shrink-0" aria-hidden="true" />
              Bank Topik &amp; Drill ({GRAMMAR_TOPICS.length})
            </button>

            <button
              type="button"
              role="tab"
              id="grammar-tab-tenses"
              aria-selected={activeTab === "tenses_map"}
              aria-controls="grammar-panel-tenses"
              onClick={() => setActiveTab("tenses_map")}
              className={cn(
                "relative z-10 inline-flex items-center justify-center gap-2 rounded-lg px-3.5 py-2 text-xs sm:text-sm font-medium transition-colors duration-150 cursor-pointer whitespace-nowrap",
                activeTab === "tenses_map"
                  ? "text-white"
                  : "text-ink-secondary hover:text-navy-900"
              )}
            >
              {activeTab === "tenses_map" && (
                <motion.span
                  layoutId="grammar-catalog-tab-pill"
                  transition={SPRING_SNAPPY}
                  aria-hidden="true"
                  className="absolute inset-0 -z-10 rounded-lg bg-navy-900 lp-shadow-xs"
                />
              )}
              <Grid2x2 className="h-4 w-4 shrink-0" aria-hidden="true" />
              Peta 16 Tenses
            </button>
          </div>
        </div>
      </ModuleHeroCard>

      {activeTab === "topics" ? (
        <motion.div
          key="topics"
          id="grammar-panel-topics"
          role="tabpanel"
          aria-labelledby="grammar-tab-topics"
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3, ease: EASE_OUT_EXPO }}
          className="space-y-6"
        >
          <Card variant="default" className="border-accent-500/25">
            <CardContent className="flex flex-col gap-4 p-5 sm:flex-row sm:items-center sm:justify-between">
              <div className="space-y-1.5">
                <div className="flex flex-wrap items-center gap-2">
                  <Badge variant="accent">
                    <Award className="h-3.5 w-3.5" aria-hidden="true" />
                    Gaya TOEFL ITP
                  </Badge>
                  <Badge variant="neutral">
                    <Sparkles className="h-3 w-3" aria-hidden="true" />
                    {totalQuestionCount} Bank Soal Lokal + Generator AI
                  </Badge>
                  {toeflSummary && (
                    <Badge variant="success" dot>
                      Terbaik: {toeflSummary.bestPercentage}%
                    </Badge>
                  )}
                </div>
                <h3 className="font-display text-lg font-bold text-navy-900">
                  Mini Simulasi TOEFL: Structure &amp; Written Expression
                </h3>
                <p className="text-xs sm:text-sm text-ink-secondary leading-relaxed">
                  Uji ketelitian grammar lintas topik (5 atau 10 soal) lengkap
                  dengan timer opsional, analisis Part A vs Part B, dan soal
                  baru dari AI.
                </p>
              </div>
              <Link
                href="/toefl?section=structure"
                className="group inline-flex h-10 shrink-0 items-center justify-center gap-2 rounded-xl bg-accent-600 px-4 text-sm font-semibold text-white transition-all duration-150 ease-out hover:-translate-y-px hover:bg-accent-700 hover:lp-shadow-sm active:scale-[0.98]"
              >
                Mulai Simulasi TOEFL
                <ArrowRight
                  className="h-4 w-4 transition-transform duration-150 group-hover:translate-x-0.5"
                  aria-hidden="true"
                />
              </Link>
            </CardContent>
          </Card>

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

          <div className="grid gap-4 md:grid-cols-2">
            {pagedTopics.map((topic) => {
              const summary = getTopicQuizSummary(state.quizAttempts, topic.id);

              return (
                <Card
                  key={topic.id}
                  interactive
                  className="flex flex-col justify-between"
                >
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
                        className="group inline-flex h-9 items-center gap-1.5 rounded-xl bg-navy-900 px-3.5 text-xs font-semibold text-white transition-all duration-150 ease-out hover:-translate-y-px hover:bg-navy-800 hover:lp-shadow-sm active:scale-[0.98]"
                      >
                        {summary ? "Pelajari & Ulangi" : "Buka Materi"}
                        <ArrowRight
                          className="h-3.5 w-3.5 transition-transform duration-150 group-hover:translate-x-0.5"
                          aria-hidden="true"
                        />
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
        </motion.div>
      ) : (
        <motion.div
          key="tenses_map"
          id="grammar-panel-tenses"
          role="tabpanel"
          aria-labelledby="grammar-tab-tenses"
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3, ease: EASE_OUT_EXPO }}
        >
          <TensesMapPanel speechSupported={speechSupported} />
        </motion.div>
      )}
    </div>
  );
}
