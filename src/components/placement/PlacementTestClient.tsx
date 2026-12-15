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
  RotateCcw,
  Sparkles,
} from "lucide-react";
import { STARTER_LESSONS } from "@/data/lessons/starterLessons";
import { useLearningProgress } from "@/hooks/useLearningProgress";
import { getProgramForLevel } from "@/lib/learning/lessonPracticeUtils";
import {
  PLACEMENT_TEST_QUESTIONS,
  evaluatePlacementTest,
} from "@/lib/learning/placementTestUtils";
import { getNextRecommendedLesson } from "@/lib/storage/learningStorage";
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
import { ProgressBar } from "@/components/ui/ProgressBar";
import { cn } from "@/lib/utils/cn";

const OPTION_LETTERS = ["A", "B", "C", "D"] as const;

export function PlacementTestClient() {
  const router = useRouter();
  const {
    state,
    isHydrated,
    completeOnboarding,
    setStartingLevel,
    logSkillPractice,
  } = useLearningProgress();

  const [currentIndex, setCurrentIndex] = React.useState(0);
  const [answers, setAnswers] = React.useState<Record<string, number>>({});
  const [submitted, setSubmitted] = React.useState(false);
  const [showReview, setShowReview] = React.useState(false);

  if (!isHydrated) {
    return (
      <div className="space-y-4" aria-busy="true" aria-label="Memuat Tes Penempatan">
        <div className="h-32 animate-pulse rounded-2xl bg-surface-subtle border border-border" />
        <div className="h-72 animate-pulse rounded-2xl bg-surface-subtle border border-border" />
      </div>
    );
  }

  const totalQuestions = PLACEMENT_TEST_QUESTIONS.length;
  const activeQuestion = PLACEMENT_TEST_QUESTIONS[currentIndex];
  const answeredCount = PLACEMENT_TEST_QUESTIONS.filter(
    (q) => typeof answers[q.id] === "number"
  ).length;
  const allAnswered = answeredCount === totalQuestions;

  const handleSelectOption = (questionId: string, optionIndex: number) => {
    setAnswers((prev) => ({ ...prev, [questionId]: optionIndex }));
  };

  const handleSubmitTest = () => {
    if (!allAnswered) return;
    setSubmitted(true);
  };

  const handleRetake = () => {
    setAnswers({});
    setCurrentIndex(0);
    setSubmitted(false);
    setShowReview(false);
  };

  if (submitted) {
    const result = evaluatePlacementTest(PLACEMENT_TEST_QUESTIONS, answers);
    const recommendedProgram = getProgramForLevel(result.recommendedLevel);
    const previewState = {
      ...state,
      profile: {
        ...state.profile,
        startingLevel: result.recommendedLevel,
      },
    };
    const firstUnit = getNextRecommendedLesson(STARTER_LESSONS, previewState);

    const handleApplyAndStart = () => {
      if (!state.profile.onboardingCompleted) {
        completeOnboarding({
          name: state.profile.name,
          startingLevel: result.recommendedLevel,
          dailyTargetMinutes: state.profile.dailyTargetMinutes,
        });
      } else {
        setStartingLevel(result.recommendedLevel);
      }

      logSkillPractice({
        skill: "grammar",
        title: `Tes Penempatan CEFR (${result.recommendedLevel})`,
        durationMinutes: 5,
        path: "/placement-test",
      });

      router.push("/learning-path");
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
              <Badge className="border-indigo-300/35 bg-indigo-500/25 text-indigo-100">
                <Award className="h-3.5 w-3.5" aria-hidden="true" />
                Hasil Diagnostik CEFR
              </Badge>
              <Badge className="border-white/20 bg-white/10 text-white">
                {recommendedProgram.code}: {recommendedProgram.title}
              </Badge>
              <Badge className="border-emerald-300/40 bg-emerald-500/25 text-emerald-100">
                Skor Total: {result.totalCorrect}/{result.totalQuestions} ({result.percentage}%)
              </Badge>
            </div>

            <div className="space-y-2">
              <p className="text-xs font-semibold uppercase tracking-wider text-indigo-200">
                Rekomendasi Titik Mulai Anda
              </p>
              <h2 className="font-display text-3xl sm:text-4xl font-bold text-white">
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
              <Button
                type="button"
                variant="outline"
                size="lg"
                onClick={handleRetake}
                className="border-white/25 bg-white/10 text-white hover:bg-white/20"
              >
                <RotateCcw className="h-4 w-4" aria-hidden="true" />
                Ulangi Tes
              </Button>
            </div>
          </CardContent>
        </Card>

        {firstUnit && (
          <Card variant="elevated">
            <CardHeader>
              <div className="flex items-center gap-2">
                <Compass className="h-4 w-4 text-accent-600" aria-hidden="true" />
                <CardTitle className="text-base">
                  Unit Pertama yang Disarankan untuk Level {result.recommendedLevel}
                </CardTitle>
              </div>
              <CardDescription>
                Setelah level diterapkan, Learning Path dan tombol Continue Learning akan mengarahkan Anda langsung ke unit ini.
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
              Sistem menempatkan Anda di level pertama yang belum dikuasai penuh agar progres Anda mulus tanpa celah konsep.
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
                  Pembahasan Lengkap (14 Soal)
                </CardTitle>
                <CardDescription>
                  Tinjau jawaban Anda dan pahami penjelasan tata bahasanya.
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

          {showReview && (
            <CardContent className="space-y-3 pt-1">
              {PLACEMENT_TEST_QUESTIONS.map((q, idx) => {
                const userAnswer = answers[q.id];
                const isCorrect = userAnswer === q.correctIndex;

                return (
                  <div
                    key={q.id}
                    className={cn(
                      "rounded-xl border p-4 space-y-2 text-xs",
                      isCorrect
                        ? "border-success-border bg-success-bg/40"
                        : "border-warning-border bg-warning-bg/40"
                    )}
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="font-semibold text-navy-900">
                        {idx + 1}. [{q.level}] {q.skillFocus}
                      </span>
                      <Badge variant={isCorrect ? "success" : "warning"}>
                        {isCorrect ? "Benar" : "Perlu Dipelajari"}
                      </Badge>
                    </div>
                    <p className="text-sm font-medium text-navy-900">
                      {q.prompt}
                    </p>
                    <p className="text-ink-secondary">
                      Jawaban Anda:{" "}
                      <strong>
                        {typeof userAnswer === "number"
                          ? q.options[userAnswer]
                          : "-"}
                      </strong>{" "}
                      • Kunci:{" "}
                      <strong className="text-success">
                        {q.options[q.correctIndex]}
                      </strong>
                    </p>
                    <p className="text-ink-secondary leading-relaxed">
                      {q.explanation}
                    </p>
                  </div>
                );
              })}
            </CardContent>
          )}
        </Card>
      </div>
    );
  }

  const selectedOption = answers[activeQuestion.id];

  return (
    <div className="space-y-6">
      <div>
        <Link
          href={state.profile.onboardingCompleted ? "/learning-path" : "/dashboard"}
          className="inline-flex items-center gap-1.5 text-sm font-medium text-ink-secondary hover:text-navy-900"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          Kembali
        </Link>
      </div>

      <Card variant="elevated">
        <CardHeader className="space-y-3">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="space-y-1">
              <div className="flex items-center gap-2">
                <Sparkles className="h-5 w-5 text-accent-600" aria-hidden="true" />
                <CardTitle className="text-xl">
                  Tes Penempatan Level CEFR (14 Soal)
                </CardTitle>
              </div>
              <CardDescription>
                Jawab soal bertahap dari dasar hingga mahir (~3 menit) agar LingoPath menempatkan Anda di titik belajar paling efektif.
              </CardDescription>
            </div>
            <Badge variant="navy">
              {answeredCount} / {totalQuestions} terjawab
            </Badge>
          </div>

          <ProgressBar
            label={`Soal ${currentIndex + 1} dari ${totalQuestions}`}
            value={answeredCount}
            max={totalQuestions}
            valueLabel={`Level ${activeQuestion.level} • ${activeQuestion.skillFocus}`}
            variant="accent"
            size="sm"
          />

          {/* Compact Question Stepper */}
          <div className="flex flex-wrap gap-1.5 pt-1" role="navigation" aria-label="Navigasi nomor soal">
            {PLACEMENT_TEST_QUESTIONS.map((q, idx) => {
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
                      ? "bg-navy-900 text-white"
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
        </CardHeader>

        <CardContent className="space-y-4">
          <div className="rounded-xl border border-border bg-surface-subtle/40 p-5 space-y-4">
            <div className="flex flex-wrap items-center gap-2">
              <Badge variant="navy">{activeQuestion.level}</Badge>
              <Badge variant="neutral">{activeQuestion.skillFocus}</Badge>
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
                      "flex items-center gap-3 rounded-xl border px-4 py-3 text-left text-sm font-medium transition-all cursor-pointer",
                      isSelected
                        ? "border-accent-600 bg-accent-50 text-accent-700 ring-1 ring-accent-600/30"
                        : "border-border-strong bg-surface text-navy-900 hover:bg-surface-subtle"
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
                onClick={() =>
                  setCurrentIndex((prev) =>
                    Math.min(totalQuestions - 1, prev + 1)
                  )
                }
              >
                Berikutnya
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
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
