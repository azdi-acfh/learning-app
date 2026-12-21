"use client";

import * as React from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  ArrowLeft,
  ArrowRight,
  Award,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  Compass,
  Info,
  Loader2,
  RotateCcw,
  Shuffle,
  Sparkles,
  Wand2,
} from "lucide-react";
import { STARTER_LESSONS } from "@/data/lessons/starterLessons";
import { useLearningProgress } from "@/hooks/useLearningProgress";
import { getProgramForLevel } from "@/lib/learning/lessonPracticeUtils";
import {
  PLACEMENT_TEST_QUESTIONS,
  buildCompletedSentenceParts,
  buildPlacementSession,
  evaluatePlacementTest,
  type PlacementQuestion,
} from "@/lib/learning/placementTestUtils";
import { getNextRecommendedLesson } from "@/lib/storage/learningStorage";
import type { StarterLevel } from "@/types/learning";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/Card";
import { ExpandablePanel } from "@/components/ui/ExpandablePanel";
import { ModuleHeroCard } from "@/components/ui/ModuleHeroCard";
import { ProgressBar } from "@/components/ui/ProgressBar";
import { cn } from "@/lib/utils/cn";

const OPTION_LETTERS = ["A", "B", "C", "D"] as const;

interface PlacementSessionPack {
  questions: PlacementQuestion[];
  source: "curated" | "ai_gemini";
  aiCount: number;
  patchedCount: number;
  usedBankIds: string[];
}

function extractBankIds(questions: readonly PlacementQuestion[]): string[] {
  return questions.filter((q) => !q.isAi).map((q) => q.id);
}

function createCuratedPack(seenIds: readonly string[]): PlacementSessionPack {
  const session = buildPlacementSession({ seenQuestionIds: seenIds });
  return {
    questions: session.questions,
    source: "curated",
    aiCount: 0,
    patchedCount: session.questions.length,
    usedBankIds: session.usedBankIds,
  };
}

export function PlacementTestClient() {
  const router = useRouter();
  const {
    state,
    isHydrated,
    completeOnboarding,
    setStartingLevel,
    logSkillPractice,
    recordPlacementSessionIds,
  } = useLearningProgress();

  if (!isHydrated) {
    return (
      <div
        className="space-y-4"
        aria-busy="true"
        aria-label="Memuat Tes Penempatan"
      >
        <div className="h-36 animate-pulse rounded-2xl bg-surface-subtle border border-border" />
        <div className="h-72 animate-pulse rounded-2xl bg-surface-subtle border border-border" />
      </div>
    );
  }

  return (
    <PlacementTestSession
      onboardingCompleted={state.profile.onboardingCompleted}
      learnerName={state.profile.name}
      dailyTargetMinutes={state.profile.dailyTargetMinutes}
      storedStartingLevel={state.profile.startingLevel}
      seenPlacementIds={state.seenPlacementQuestionIds ?? []}
      onCompleteOnboarding={completeOnboarding}
      onSetStartingLevel={setStartingLevel}
      onLogSkillPractice={logSkillPractice}
      onRecordSeenIds={recordPlacementSessionIds}
      onNavigateLearningPath={() => router.push("/learning-path")}
      stateForPreview={state}
    />
  );
}

interface PlacementTestSessionProps {
  onboardingCompleted: boolean;
  learnerName: string;
  dailyTargetMinutes: number;
  storedStartingLevel: StarterLevel;
  seenPlacementIds: readonly string[];
  stateForPreview: ReturnType<typeof useLearningProgress>["state"];
  onCompleteOnboarding: (input: {
    name: string;
    startingLevel: StarterLevel;
    dailyTargetMinutes: number;
  }) => void;
  onSetStartingLevel: (level: StarterLevel) => void;
  onLogSkillPractice: (input: {
    skill: "grammar";
    title: string;
    durationMinutes: number;
    path: string;
  }) => void;
  onRecordSeenIds: (ids: readonly string[]) => void;
  onNavigateLearningPath: () => void;
}

function PlacementTestSession({
  onboardingCompleted,
  learnerName,
  dailyTargetMinutes,
  seenPlacementIds,
  stateForPreview,
  onCompleteOnboarding,
  onSetStartingLevel,
  onLogSkillPractice,
  onRecordSeenIds,
  onNavigateLearningPath,
}: PlacementTestSessionProps) {
  const [sessionPack, setSessionPack] = React.useState<PlacementSessionPack>(
    () => createCuratedPack(seenPlacementIds)
  );
  const [currentIndex, setCurrentIndex] = React.useState(0);
  const [answers, setAnswers] = React.useState<Record<string, number>>({});
  const [submitted, setSubmitted] = React.useState(false);
  const [showReview, setShowReview] = React.useState(false);
  const [reviewFilter, setReviewFilter] = React.useState<"all" | "wrong">(
    "all"
  );
  const [confirmResetMode, setConfirmResetMode] = React.useState<
    "curated" | "ai" | null
  >(null);
  const [isGeneratingAi, setIsGeneratingAi] = React.useState(false);
  const [packNotice, setPackNotice] = React.useState<string | null>(null);

  const questions = sessionPack.questions;
  const totalQuestions = questions.length;
  const activeQuestion = questions[currentIndex] ?? questions[0];
  const answeredCount = questions.filter(
    (q) => typeof answers[q.id] === "number"
  ).length;
  const allAnswered = answeredCount === totalQuestions;

  const mergeWithCurrentSeen = (): string[] => {
    const combined = new Set<string>([
      ...seenPlacementIds,
      ...sessionPack.usedBankIds,
    ]);
    return Array.from(combined);
  };

  const resetInteractionForNewPack = (nextPack: PlacementSessionPack) => {
    setSessionPack(nextPack);
    setAnswers({});
    setCurrentIndex(0);
    setSubmitted(false);
    setShowReview(false);
    setReviewFilter("all");
    setConfirmResetMode(null);
  };

  const handleLoadCuratedPack = (skipConfirm = false) => {
    if (!submitted && answeredCount > 0 && !skipConfirm && confirmResetMode !== "curated") {
      setConfirmResetMode("curated");
      return;
    }

    onRecordSeenIds(sessionPack.usedBankIds);
    const nextPack = createCuratedPack(mergeWithCurrentSeen());
    resetInteractionForNewPack(nextPack);
    setPackNotice(
      `Paket 14 soal acak baru disiapkan dari bank ${PLACEMENT_TEST_QUESTIONS.length} soal terkurasi.`
    );
  };

  const handleGenerateAiPack = async (skipConfirm = false) => {
    if (!submitted && answeredCount > 0 && !skipConfirm && confirmResetMode !== "ai") {
      setConfirmResetMode("ai");
      return;
    }

    setConfirmResetMode(null);
    setIsGeneratingAi(true);
    setPackNotice(null);

    const combinedSeen = mergeWithCurrentSeen();
    const excludePrompts = questions.map((q) => q.prompt).slice(0, 14);

    try {
      const response = await fetch("/api/placement-test", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          excludePrompts,
          seenQuestionIds: combinedSeen,
        }),
      });

      const payload = (await response.json()) as {
        questions?: PlacementQuestion[];
        source?: "ai_gemini" | "curated_fallback";
        aiCount?: number;
        patchedCount?: number;
        fallback?: boolean;
        error?: string;
      };

      onRecordSeenIds(sessionPack.usedBankIds);

      if (
        Array.isArray(payload.questions) &&
        payload.questions.length === 14
      ) {
        const usedBankIds = extractBankIds(payload.questions);
        const aiCount = payload.aiCount ?? payload.questions.filter((q) => q.isAi).length;
        const patchedCount =
          payload.patchedCount ?? payload.questions.length - aiCount;
        const isAi = payload.source === "ai_gemini" && aiCount > 0;

        resetInteractionForNewPack({
          questions: payload.questions,
          source: isAi ? "ai_gemini" : "curated",
          aiCount,
          patchedCount,
          usedBankIds,
        });

        if (isAi) {
          setPackNotice(
            patchedCount > 0
              ? `Paket dinamis baru siap (${aiCount} soal AI Gemini + ${patchedCount} soal bank terkurasi).`
              : "Paket 14 soal dinamis baru berhasil dibuat oleh AI Gemini!"
          );
        } else {
          setPackNotice(
            payload.error ??
              "AI belum tersedia saat ini — langsung menyiapkan paket acak baru dari bank 140 soal."
          );
        }
        return;
      }

      const fallbackPack = createCuratedPack(combinedSeen);
      resetInteractionForNewPack(fallbackPack);
      setPackNotice(
        payload.error ??
          "Gagal memuat paket AI — beralih mulus ke paket acak bank 140 soal."
      );
    } catch {
      onRecordSeenIds(sessionPack.usedBankIds);
      const fallbackPack = createCuratedPack(combinedSeen);
      resetInteractionForNewPack(fallbackPack);
      setPackNotice(
        "Koneksi ke generator AI terganggu — langsung menyiapkan paket acak baru dari bank 140 soal."
      );
    } finally {
      setIsGeneratingAi(false);
    }
  };

  const handleSelectOption = (questionId: string, optionIndex: number) => {
    if (confirmResetMode) setConfirmResetMode(null);
    setAnswers((prev) => ({ ...prev, [questionId]: optionIndex }));
  };

  const handleSubmitTest = () => {
    if (!allAnswered) return;
    onRecordSeenIds(sessionPack.usedBankIds);
    setSubmitted(true);
  };

  if (submitted) {
    const result = evaluatePlacementTest(questions, answers);
    const recommendedProgram = getProgramForLevel(result.recommendedLevel);
    const previewState = {
      ...stateForPreview,
      profile: {
        ...stateForPreview.profile,
        startingLevel: result.recommendedLevel,
      },
    };
    const firstUnit = getNextRecommendedLesson(STARTER_LESSONS, previewState);

    const handleApplyAndStart = () => {
      if (!onboardingCompleted) {
        onCompleteOnboarding({
          name: learnerName,
          startingLevel: result.recommendedLevel,
          dailyTargetMinutes,
        });
      } else {
        onSetStartingLevel(result.recommendedLevel);
      }

      onLogSkillPractice({
        skill: "grammar",
        title: `Tes Penempatan CEFR (${result.recommendedLevel})`,
        durationMinutes: 5,
        path: "/placement-test",
      });

      onNavigateLearningPath();
    };

    return (
      <div className="space-y-6">
        <div>
          <Link
            href="/learning-path"
            className="inline-flex items-center gap-1.5 text-sm font-medium text-ink-secondary hover:text-navy-900"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            Kembali ke Learning Path
          </Link>
        </div>

        <Card variant="navy">
          <CardContent className="p-6 sm:p-8 space-y-4">
            <div className="flex flex-wrap items-center gap-2">
              <Badge variant="indigo">
                <Award className="h-3.5 w-3.5" aria-hidden="true" />
                Hasil Diagnostik CEFR
              </Badge>
              <Badge variant="glass">
                {recommendedProgram.code}: {recommendedProgram.title}
              </Badge>
              <Badge className="border-emerald-300/40 bg-emerald-500/25 text-emerald-100">
                Skor Total: {result.totalCorrect}/{result.totalQuestions} (
                {result.percentage}%)
              </Badge>
            </div>

            <div className="space-y-2">
              <p className="text-xs font-semibold uppercase tracking-wider text-indigo-200">
                Rekomendasi Titik Mulai Anda
              </p>
              <h2 className="font-display text-3xl sm:text-4xl font-bold !text-white">
                Level {result.recommendedLevel}
              </h2>
              <p className="text-sm sm:text-base text-slate-200 leading-relaxed max-w-2xl">
                {result.summaryText}
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3 pt-2">
              <Button
                type="button"
                variant="accent"
                size="lg"
                onClick={handleApplyAndStart}
              >
                <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
                Terapkan Level {result.recommendedLevel} &amp; Mulai Belajar
              </Button>
              <button
                type="button"
                disabled={isGeneratingAi}
                onClick={() => handleLoadCuratedPack(true)}
                className="inline-flex h-11 items-center gap-2 rounded-xl border border-white/25 bg-white/10 px-4 text-sm font-semibold text-white transition-all duration-150 hover:-translate-y-px hover:bg-white/20 active:scale-[0.98] disabled:opacity-50 cursor-pointer"
              >
                <RotateCcw className="h-4 w-4" aria-hidden="true" />
                Ulangi Tes (Soal Baru)
              </button>
              <button
                type="button"
                disabled={isGeneratingAi}
                onClick={() => void handleGenerateAiPack(true)}
                className="inline-flex h-11 items-center gap-2 rounded-xl border border-indigo-300/35 bg-indigo-500/25 px-4 text-sm font-semibold text-indigo-100 transition-all duration-150 hover:-translate-y-px hover:bg-indigo-500/35 active:scale-[0.98] disabled:opacity-50 cursor-pointer"
              >
                {isGeneratingAi ? (
                  <Loader2
                    className="h-4 w-4 animate-spin"
                    aria-hidden="true"
                  />
                ) : (
                  <Wand2 className="h-4 w-4" aria-hidden="true" />
                )}
                {isGeneratingAi ? "Membuat Soal AI..." : "Tes Ulang via AI"}
              </button>
            </div>
          </CardContent>
        </Card>

        {firstUnit && (
          <Card variant="elevated">
            <CardHeader>
              <div className="flex items-center gap-2">
                <Compass
                  className="h-4 w-4 text-accent-600"
                  aria-hidden="true"
                />
                <CardTitle className="text-base">
                  Unit Pertama yang Disarankan untuk Level{" "}
                  {result.recommendedLevel}
                </CardTitle>
              </div>
              <CardDescription>
                Setelah level diterapkan, Learning Path dan tombol Lanjut Belajar
                akan mengarahkan Anda langsung ke unit ini.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="rounded-xl border border-border bg-surface-subtle/40 p-4 flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
                <div className="space-y-1">
                  <div className="flex flex-wrap items-center gap-2">
                    <Badge variant="navy">{firstUnit.level}</Badge>
                    <span className="font-display text-sm font-bold text-navy-900">
                      Unit {firstUnit.order}. {firstUnit.title}
                    </span>
                  </div>
                  <p className="text-xs text-ink-secondary">
                    {firstUnit.description}
                  </p>
                </div>
                <Badge variant="accent" className="shrink-0">
                  Estimasi {firstUnit.estimatedMinutes} mnt
                </Badge>
              </div>
            </CardContent>
          </Card>
        )}

        <Card>
          <CardHeader>
            <CardTitle className="text-base">
              Peta Penguasaan Per Level (Pre-A1 — C2)
            </CardTitle>
            <CardDescription>
              Sistem menempatkan Anda di level pertama yang belum dikuasai penuh
              agar progres Anda mulus tanpa celah konsep.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
              {result.levelBreakdown.map((band) => {
                const isRecommended = band.level === result.recommendedLevel;

                return (
                  <div
                    key={band.level}
                    className={cn(
                      "rounded-xl border p-3.5 space-y-1.5",
                      isRecommended
                        ? "border-accent-500 bg-accent-50/60 ring-1 ring-accent-500/30"
                        : band.mastered
                        ? "border-success-border bg-success-bg/40"
                        : "border-border bg-surface-subtle/30"
                    )}
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-display text-sm font-bold text-navy-900">
                        {band.level}
                      </span>
                      <Badge
                        variant={
                          isRecommended
                            ? "accent"
                            : band.mastered
                            ? "success"
                            : "neutral"
                        }
                      >
                        {band.correct}/{band.total}
                      </Badge>
                    </div>
                    <p className="text-xs text-ink-secondary">
                      {isRecommended
                        ? "Titik mulai disarankan"
                        : band.mastered
                        ? "Dikuasai"
                        : band.correct > 0
                        ? "Perlu penguatan"
                        : "Belum dikuasai"}
                    </p>
                  </div>
                );
              })}
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-3">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div>
                <CardTitle className="text-base">
                  Pembahasan Lengkap ({totalQuestions} Soal)
                </CardTitle>
                <CardDescription>
                  Tinjau jawaban Anda dan pahami penjelasan tata bahasa &amp;
                  konteksnya.
                </CardDescription>
              </div>
              <Button
                type="button"
                variant="outline"
                size="sm"
                onClick={() => setShowReview((prev) => !prev)}
                aria-expanded={showReview}
              >
                {showReview ? (
                  <>
                    Tutup Pembahasan
                    <ChevronUp className="h-4 w-4" aria-hidden="true" />
                  </>
                ) : (
                  <>
                    Lihat Pembahasan
                    <ChevronDown className="h-4 w-4" aria-hidden="true" />
                  </>
                )}
              </Button>
            </div>
          </CardHeader>

          <ExpandablePanel isOpen={showReview}>
            <CardContent className="space-y-4 pt-1">
              {result.totalCorrect < result.totalQuestions && (
                <div
                  className="flex flex-wrap items-center gap-2"
                  role="tablist"
                  aria-label="Filter pembahasan soal"
                >
                  <button
                    type="button"
                    role="tab"
                    aria-selected={reviewFilter === "all"}
                    onClick={() => setReviewFilter("all")}
                    className={cn(
                      "rounded-full border px-3 py-1 text-xs font-semibold transition-colors cursor-pointer",
                      reviewFilter === "all"
                        ? "border-navy-900 bg-navy-900 text-white dark:border-accent-500 dark:bg-accent-600"
                        : "border-border bg-surface text-ink-secondary hover:bg-surface-subtle"
                    )}
                  >
                    Semua ({result.totalQuestions})
                  </button>
                  <button
                    type="button"
                    role="tab"
                    aria-selected={reviewFilter === "wrong"}
                    onClick={() => setReviewFilter("wrong")}
                    className={cn(
                      "rounded-full border px-3 py-1 text-xs font-semibold transition-colors cursor-pointer",
                      reviewFilter === "wrong"
                        ? "border-warning-border bg-warning-bg text-warning"
                        : "border-border bg-surface text-ink-secondary hover:bg-surface-subtle"
                    )}
                  >
                    Yang Salah Saja ({result.totalQuestions - result.totalCorrect})
                  </button>
                </div>
              )}

              <div className="space-y-3">
                {questions
                  .map((q, idx) => ({ q, idx }))
                  .filter(({ q }) =>
                    reviewFilter === "wrong"
                      ? answers[q.id] !== q.correctIndex
                      : true
                  )
                  .map(({ q, idx }) => {
                    const userAnswer = answers[q.id];
                    const isCorrect = userAnswer === q.correctIndex;
                    const correctOption = q.options[q.correctIndex] ?? "";
                    const completedParts = buildCompletedSentenceParts(
                      q.prompt,
                      correctOption
                    );

                    return (
                      <div
                        key={q.id}
                        className={cn(
                          "rounded-xl border p-4 space-y-3 text-xs",
                          isCorrect
                            ? "border-success-border bg-success-bg/35"
                            : "border-warning-border bg-warning-bg/35"
                        )}
                      >
                        <div className="flex flex-wrap items-center justify-between gap-2">
                          <div className="flex flex-wrap items-center gap-1.5">
                            <span className="font-semibold text-navy-900">
                              {idx + 1}. [{q.level}] {q.skillFocus}
                            </span>
                            {q.isAi && <Badge variant="accent">AI</Badge>}
                          </div>
                          <Badge variant={isCorrect ? "success" : "warning"}>
                            {isCorrect ? "Benar" : "Perlu Dipelajari"}
                          </Badge>
                        </div>

                        <div className="rounded-lg border border-border bg-surface/85 px-3.5 py-2.5 space-y-1">
                          <p className="text-[11px] font-semibold uppercase tracking-wide text-ink-muted">
                            Kalimat Lengkap Benar
                          </p>
                          <p className="text-sm font-medium text-navy-900 leading-relaxed">
                            {completedParts.map((part, partIdx) =>
                              part.isAnswer ? (
                                <span
                                  key={`${q.id}-p-${partIdx}`}
                                  className="rounded bg-success-bg px-1.5 py-0.5 font-bold text-success"
                                >
                                  {part.text}
                                </span>
                              ) : (
                                <React.Fragment key={`${q.id}-p-${partIdx}`}>
                                  {part.text}
                                </React.Fragment>
                              )
                            )}
                          </p>
                          {q.translation && (
                            <p className="text-xs italic text-ink-secondary">
                              {q.translation}
                            </p>
                          )}
                        </div>

                        <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-ink-secondary">
                          <span>
                            Jawaban Anda:{" "}
                            <strong
                              className={
                                isCorrect ? "text-success" : "text-warning"
                              }
                            >
                              {typeof userAnswer === "number"
                                ? q.options[userAnswer]
                                : "-"}
                            </strong>
                          </span>
                          <span>
                            Kunci:{" "}
                            <strong className="text-success">
                              {correctOption}
                            </strong>
                          </span>
                        </div>

                        <div className="space-y-1">
                          <p className="text-[11px] font-semibold uppercase tracking-wide text-ink-muted">
                            Pembahasan Mendalam
                          </p>
                          <p className="text-xs sm:text-[13px] text-navy-900 leading-relaxed">
                            {q.explanation}
                          </p>
                        </div>

                        {q.keyRule && (
                          <div className="rounded-lg border border-accent-500/20 bg-accent-50/50 px-3 py-2 text-xs text-navy-900">
                            <span className="font-semibold text-accent-700">
                              Aturan / Pola Inti:{" "}
                            </span>
                            <span>{q.keyRule}</span>
                          </div>
                        )}

                        {q.distractorNote && (
                          <div className="rounded-lg border border-border bg-surface-subtle/60 px-3 py-2 text-xs text-ink-secondary leading-relaxed">
                            <span className="font-semibold text-navy-900">
                              Kenapa Opsi Lain Keliru:{" "}
                            </span>
                            <span>{q.distractorNote}</span>
                          </div>
                        )}
                      </div>
                    );
                  })}
              </div>
            </CardContent>
          </ExpandablePanel>
        </Card>
      </div>
    );
  }

  const selectedOption = answers[activeQuestion.id];

  return (
    <div className="space-y-6">
      <div>
        <Link
          href={onboardingCompleted ? "/learning-path" : "/dashboard"}
          className="inline-flex items-center gap-1.5 text-sm font-medium text-ink-secondary hover:text-navy-900"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          Kembali
        </Link>
      </div>

      <ModuleHeroCard
        compact
        badges={
          <>
            <Badge variant="indigo">
              <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
              {sessionPack.source === "ai_gemini"
                ? `Paket Dinamis AI (${sessionPack.aiCount} AI${
                    sessionPack.patchedCount > 0
                      ? ` + ${sessionPack.patchedCount} Kurasi`
                      : ""
                  })`
                : `Paket Acak Kurasi (${PLACEMENT_TEST_QUESTIONS.length} Bank Soal)`}
            </Badge>
            <Badge variant="glass">
              {answeredCount} / {totalQuestions} terjawab
            </Badge>
          </>
        }
        title="Tes Penempatan Level CEFR (14 Soal)"
        description="Jawab soal bertahap dari Pre-A1 hingga C2 (~3 menit). Setiap sesi disusun acak agar akurat saat diulang atau dibuka di perangkat berbeda."
        actions={
          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              disabled={isGeneratingAi}
              onClick={() => handleLoadCuratedPack(false)}
              className="inline-flex h-9 items-center gap-1.5 rounded-xl border border-white/25 bg-white/10 px-3.5 text-xs font-semibold text-white transition-all duration-150 hover:-translate-y-px hover:bg-white/20 active:scale-[0.98] disabled:opacity-50 cursor-pointer"
            >
              <Shuffle className="h-3.5 w-3.5" aria-hidden="true" />
              {confirmResetMode === "curated"
                ? "Yakin Acak Ulang?"
                : "Acak Soal Baru"}
            </button>
            <button
              type="button"
              disabled={isGeneratingAi}
              onClick={() => void handleGenerateAiPack(false)}
              className="inline-flex h-9 items-center gap-1.5 rounded-xl bg-white px-3.5 text-xs font-semibold text-navy-900 transition-all duration-150 hover:-translate-y-px hover:bg-slate-100 active:scale-[0.98] disabled:opacity-50 lp-shadow-xs cursor-pointer"
            >
              {isGeneratingAi ? (
                <Loader2
                  className="h-3.5 w-3.5 animate-spin text-accent-600"
                  aria-hidden="true"
                />
              ) : (
                <Wand2 className="h-3.5 w-3.5 text-accent-600" aria-hidden="true" />
              )}
              {isGeneratingAi
                ? "Membuat Soal AI..."
                : confirmResetMode === "ai"
                ? "Yakin Ganti AI?"
                : "Buat Paket AI"}
            </button>
          </div>
        }
        bodyClassName="space-y-3"
      >
        {confirmResetMode && (
          <div
            role="alert"
            className="lp-motion-enter flex flex-wrap items-center justify-between gap-2 rounded-xl border border-warning-border bg-warning-bg px-3.5 py-2.5 text-xs text-navy-900"
          >
            <span>
              Anda sudah menjawab {answeredCount} soal. Klik tombol yang sama
              sekali lagi untuk mengganti paket soal baru, atau batalkan.
            </span>
            <Button
              type="button"
              size="sm"
              variant="ghost"
              onClick={() => setConfirmResetMode(null)}
            >
              Batal
            </Button>
          </div>
        )}

        {packNotice && (
          <div
            role="status"
            className="lp-motion-enter flex items-start gap-2 rounded-xl border border-accent-500/25 bg-accent-50/70 px-3.5 py-2.5 text-xs text-navy-900"
          >
            <Info
              className="mt-0.5 h-3.5 w-3.5 shrink-0 text-accent-600"
              aria-hidden="true"
            />
            <span>{packNotice}</span>
          </div>
        )}

        <ProgressBar
          label={`Soal ${currentIndex + 1} dari ${totalQuestions}`}
          value={answeredCount}
          max={totalQuestions}
          valueLabel={`Level ${activeQuestion.level} • ${activeQuestion.skillFocus}`}
          variant="accent"
          size="sm"
        />

        {/* Compact Question Stepper */}
        <div
          className="flex flex-wrap gap-1.5 pt-1"
          role="navigation"
          aria-label="Navigasi nomor soal"
        >
          {questions.map((q, idx) => {
            const isAnswered = typeof answers[q.id] === "number";
            const isCurrent = idx === currentIndex;
            return (
              <button
                key={q.id}
                type="button"
                onClick={() => setCurrentIndex(idx)}
                aria-label={`Buka soal ${idx + 1}`}
                aria-current={isCurrent ? "step" : undefined}
                className={cn(
                  "h-7 w-7 rounded-lg text-xs font-semibold transition-colors cursor-pointer tabular-nums",
                  isCurrent
                    ? "bg-navy-900 text-white dark:bg-accent-600"
                    : isAnswered
                    ? "bg-accent-100 text-accent-700 hover:bg-accent-200/70"
                    : "border border-border bg-surface text-ink-muted hover:bg-surface-subtle"
                )}
              >
                {idx + 1}
              </button>
            );
          })}
        </div>
      </ModuleHeroCard>

      <Card variant="elevated">
        <CardContent className="p-5 sm:p-6 space-y-4">
          <div className="rounded-xl border border-border bg-surface-subtle/40 p-5 space-y-4">
            <div className="flex flex-wrap items-center gap-2">
              <Badge variant="navy">{activeQuestion.level}</Badge>
              <Badge variant="neutral">{activeQuestion.skillFocus}</Badge>
              {activeQuestion.isAi && (
                <Badge variant="accent">
                  <Sparkles className="h-3 w-3" aria-hidden="true" />
                  AI
                </Badge>
              )}
            </div>

            <p className="font-display text-base sm:text-lg font-semibold text-navy-900 leading-relaxed">
              {currentIndex + 1}. {activeQuestion.prompt}
            </p>

            <div className="grid gap-2.5 sm:grid-cols-2">
              {activeQuestion.options.map((opt, optIdx) => {
                const isSelected = selectedOption === optIdx;
                return (
                  <button
                    key={opt}
                    type="button"
                    onClick={() => handleSelectOption(activeQuestion.id, optIdx)}
                    className={cn(
                      "flex items-center gap-3 rounded-xl border px-4 py-3 text-left text-sm font-medium transition-all duration-150 cursor-pointer active:scale-[0.99]",
                      isSelected
                        ? "border-accent-600 bg-accent-50 text-accent-700 ring-1 ring-accent-600/30"
                        : "border-border-strong bg-surface text-navy-900 hover:bg-surface-subtle hover:-translate-y-px"
                    )}
                  >
                    <span
                      className={cn(
                        "flex h-6 w-6 shrink-0 items-center justify-center rounded-md text-xs font-bold",
                        isSelected
                          ? "bg-accent-600 text-white"
                          : "bg-surface-subtle text-ink-secondary"
                      )}
                    >
                      {OPTION_LETTERS[optIdx]}
                    </span>
                    <span>{opt}</span>
                  </button>
                );
              })}
            </div>
          </div>
        </CardContent>

        <CardFooter className="flex-wrap justify-between gap-3">
          <Button
            type="button"
            variant="outline"
            disabled={currentIndex === 0}
            onClick={() => setCurrentIndex((prev) => Math.max(0, prev - 1))}
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            Sebelumnya
          </Button>

          <div className="flex flex-wrap items-center gap-2">
            {currentIndex < totalQuestions - 1 ? (
              <Button
                type="button"
                variant="primary"
                className="group"
                onClick={() =>
                  setCurrentIndex((prev) =>
                    Math.min(totalQuestions - 1, prev + 1)
                  )
                }
              >
                Berikutnya
                <ArrowRight
                  className="h-4 w-4 transition-transform duration-150 group-hover:translate-x-0.5"
                  aria-hidden="true"
                />
              </Button>
            ) : null}

            <Button
              type="button"
              variant="accent"
              disabled={!allAnswered}
              onClick={handleSubmitTest}
            >
              <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
              Lihat Hasil Penempatan
            </Button>
          </div>
        </CardFooter>
      </Card>
    </div>
  );
}
