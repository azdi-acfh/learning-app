"use client";

import * as React from "react";
import Link from "next/link";
import {
  AlertCircle,
  ArrowLeft,
  Award,
  ChevronLeft,
  ChevronRight,
  Clock,
  Info,
  Loader2,
  Pause,
  Play,
  RotateCcw,
  Shuffle,
  Sparkles,
} from "lucide-react";
import { GRAMMAR_TOPICS } from "@/data/grammar/grammarTopics";
import { useLearningProgress } from "@/hooks/useLearningProgress";
import {
  buildToeflMiniSimulation,
  findFirstUnansweredQuestion,
} from "@/lib/grammar/grammarQuizUtils";
import {
  evaluateAnswerMatch,
  getTopicQuizSummary,
} from "@/lib/storage/learningStorage";
import type { GrammarExercise } from "@/types/learning";
import {
  GrammarQuizPaginationBar,
  QUIZ_PAGE_SIZE,
  QuizStepDots,
} from "@/components/grammar/GrammarQuizPaginationBar";
import {
  GrammarQuizQuestionCard,
  type PendingScrollTarget,
  usePendingQuizQuestionScroll,
} from "@/components/grammar/GrammarQuizQuestionCard";
import { paginateItems } from "@/components/ui/PaginationBar";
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
import { cn } from "@/lib/utils/cn";

type SimCountOption = 5 | 10;

const SIMULATION_ID = "grammar-toefl-mini-simulation";

function buildDeterministicInitialSimulation(
  count: SimCountOption
): GrammarExercise[] {
  let seed = 42;
  const seededRng = () => {
    seed = (seed * 1664525 + 1013904223) % 4294967296;
    return seed / 4294967296;
  };
  return buildToeflMiniSimulation(GRAMMAR_TOPICS, count, [], seededRng);
}

function formatTimer(seconds: number): string {
  const m = Math.floor(seconds / 60);
  const s = seconds % 60;
  return `${String(m).padStart(2, "0")}:${String(s).padStart(2, "0")}`;
}

function getReadinessLabel(percent: number): {
  label: string;
  description: string;
  variant: "success" | "accent" | "warning";
} {
  if (percent >= 80) {
    return {
      label: "Sangat Siap (Target 550+)",
      description:
        "Ketelitian struktur dan identifikasi kesalahan grammar kamu sudah sangat kuat.",
      variant: "success",
    };
  }
  if (percent >= 60) {
    return {
      label: "Cukup Baik (Target 480–540)",
      description:
        "Dasar sudah solid—tinjau pembahasan soal yang keliru untuk menghindari jebakan TOEFL.",
      variant: "accent",
    };
  }
  return {
    label: "Perlu Penguatan Dasar",
    description:
      "Pelajari kembali topik yang masih keliru di Grammar Academy lalu coba simulasi ulang.",
    variant: "warning",
  };
}

export function ToeflSimulationClient({
  embedded = false,
}: {
  embedded?: boolean;
} = {}) {
  const { state, isHydrated, recordQuizResult } = useLearningProgress();

  const [quizCount, setQuizCount] = React.useState<SimCountOption>(10);
  const [currentPage, setCurrentPage] = React.useState(1);
  const [questions, setQuestions] = React.useState<GrammarExercise[]>(() =>
    buildDeterministicInitialSimulation(10)
  );
  const [sourceMode, setSourceMode] = React.useState<"local" | "ai_gemini">(
    "local"
  );
  const [answers, setAnswers] = React.useState<Record<string, string>>({});
  const [submitted, setSubmitted] = React.useState(false);
  const [validationMessage, setValidationMessage] = React.useState<
    string | null
  >(null);
  const [aiLoading, setAiLoading] = React.useState(false);
  const [statusNotice, setStatusNotice] = React.useState<string | null>(null);
  const [highlightedMissingId, setHighlightedMissingId] = React.useState<
    string | null
  >(null);
  const [pendingScrollTarget, setPendingScrollTarget] =
    React.useState<PendingScrollTarget | null>(null);
  const simCardRef = React.useRef<HTMLDivElement>(null);

  const clearPendingScroll = React.useCallback(() => {
    setPendingScrollTarget(null);
  }, []);

  const [timerRunning, setTimerRunning] = React.useState(false);
  const [timerExpired, setTimerExpired] = React.useState(false);
  const [secondsLeft, setSecondsLeft] = React.useState(480); // 8 minutes for 10 questions

  React.useEffect(() => {
    if (!timerRunning || submitted) return;
    const interval = window.setInterval(() => {
      setSecondsLeft((prev) => {
        if (prev <= 1) {
          setTimerRunning(false);
          setTimerExpired(true);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => window.clearInterval(interval);
  }, [timerRunning, submitted]);

  const {
    pagedItems: pagedQuestions,
    safePage,
    totalPages,
  } = paginateItems(questions, currentPage, QUIZ_PAGE_SIZE);

  usePendingQuizQuestionScroll(
    pendingScrollTarget,
    safePage,
    clearPendingScroll
  );

  if (!isHydrated) {
    return (
      <div className="space-y-4" aria-busy="true" aria-label="Memuat Simulasi TOEFL">
        <div className="h-36 animate-pulse rounded-2xl bg-surface-subtle border border-border" />
        <div className="h-64 animate-pulse rounded-2xl bg-surface-subtle border border-border" />
      </div>
    );
  }

  const totalBankCount = GRAMMAR_TOPICS.reduce(
    (sum, t) => sum + t.exercises.length,
    0
  );
  const summary = getTopicQuizSummary(state.quizAttempts, SIMULATION_ID);

  const handlePageChange = (nextPage: number) => {
    setCurrentPage(nextPage);
    setValidationMessage(null);
    setHighlightedMissingId(null);
    simCardRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  const resetTimerForCount = (count: SimCountOption) => {
    setTimerRunning(false);
    setTimerExpired(false);
    setSecondsLeft(count === 10 ? 480 : 240);
  };

  const startNewLocalSimulation = (
    count: SimCountOption,
    noticeText?: string
  ) => {
    const previousIds = questions.map((q) => q.id);
    const nextSet = buildToeflMiniSimulation(
      GRAMMAR_TOPICS,
      count,
      previousIds
    );
    setQuestions(nextSet);
    setSourceMode("local");
    setCurrentPage(1);
    setAnswers({});
    setSubmitted(false);
    setValidationMessage(null);
    setHighlightedMissingId(null);
    setPendingScrollTarget(null);
    setStatusNotice(noticeText ?? null);
    resetTimerForCount(count);
  };

  const handleSelectCount = (nextCount: SimCountOption) => {
    setQuizCount(nextCount);
    startNewLocalSimulation(
      nextCount,
      `Simulasi acak baru (${nextCount} soal campuran lintas topik) siap dikerjakan.`
    );
  };

  const handleGenerateAiSimulation = async () => {
    setAiLoading(true);
    setValidationMessage(null);
    setStatusNotice(null);

    try {
      const res = await fetch("/api/grammar-quiz", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          mode: "toefl_simulation",
          count: quizCount,
          excludePrompts: questions.map((q) => q.prompt),
        }),
      });

      const data = (await res.json()) as {
        questions?: GrammarExercise[];
        error?: string;
      };

      if (data.questions && data.questions.length > 0) {
        setQuestions(data.questions);
        setSourceMode("ai_gemini");
        setCurrentPage(1);
        setAnswers({});
        setSubmitted(false);
        setHighlightedMissingId(null);
        setPendingScrollTarget(null);
        resetTimerForCount(quizCount);
        setStatusNotice(
          `Berhasil membuat ${data.questions.length} soal simulasi TOEFL ITP baru dengan AI Gemini.`
        );
      } else {
        startNewLocalSimulation(
          quizCount,
          data.error ??
            `Generator AI sedang tidak tersedia; menggunakan simulasi acak dari bank ${totalBankCount} soal lokal.`
        );
      }
    } catch {
      startNewLocalSimulation(
        quizCount,
        "Koneksi ke generator AI sedang terganggu; menggunakan simulasi acak dari bank lokal."
      );
    } finally {
      setAiLoading(false);
    }
  };

  const handleAnswerChange = (exerciseId: string, value: string) => {
    if (submitted) return;
    setAnswers((prev) => ({ ...prev, [exerciseId]: value }));
    if (highlightedMissingId === exerciseId && value.trim().length > 0) {
      setHighlightedMissingId(null);
    }
    if (validationMessage) setValidationMessage(null);
  };

  const handleSubmit = (event: React.FormEvent) => {
    event.preventDefault();
    const missing = findFirstUnansweredQuestion(
      questions,
      answers,
      QUIZ_PAGE_SIZE
    );
    if (missing) {
      if (missing.pageNumber !== safePage) {
        setCurrentPage(missing.pageNumber);
      }
      setHighlightedMissingId(missing.questionId);
      setPendingScrollTarget({
        questionId: missing.questionId,
        nonce: Date.now(),
      });
      setValidationMessage(
        totalPages > 1
          ? `Soal nomor ${missing.questionNumber} (Halaman ${missing.pageNumber}) belum dijawab${missing.missingCount > 1 ? ` — masih ada ${missing.missingCount} soal yang terlewat` : ""}.`
          : `Soal nomor ${missing.questionNumber} belum dijawab${missing.missingCount > 1 ? ` — masih ada ${missing.missingCount} soal yang terlewat` : ""}.`
      );
      return;
    }

    const score = questions.reduce(
      (sum, ex) =>
        sum +
        (evaluateAnswerMatch(answers[ex.id] ?? "", ex.acceptedAnswers) ? 1 : 0),
      0
    );

    setTimerRunning(false);
    setTimerExpired(false);
    setValidationMessage(null);
    setHighlightedMissingId(null);
    setPendingScrollTarget(null);
    setSubmitted(true);
    recordQuizResult({
      lessonId: SIMULATION_ID,
      skill: "grammar",
      title: `Mini Simulasi TOEFL Grammar (${questions.length} Soal)`,
      score,
      totalQuestions: questions.length,
      durationMinutes: quizCount === 10 ? 8 : 4,
      path: embedded ? "/toefl" : "/grammar/toefl-simulation",
    });
  };

  const structureQuestions = questions.filter(
    (q) => q.type !== "error_identification"
  );
  const writtenQuestions = questions.filter(
    (q) => q.type === "error_identification"
  );

  const currentScore = submitted
    ? questions.reduce(
        (sum, ex) =>
          sum +
          (evaluateAnswerMatch(answers[ex.id] ?? "", ex.acceptedAnswers)
            ? 1
            : 0),
        0
      )
    : 0;
  const structureCorrect = submitted
    ? structureQuestions.reduce(
        (sum, ex) =>
          sum +
          (evaluateAnswerMatch(answers[ex.id] ?? "", ex.acceptedAnswers)
            ? 1
            : 0),
        0
      )
    : 0;
  const writtenCorrect = submitted
    ? writtenQuestions.reduce(
        (sum, ex) =>
          sum +
          (evaluateAnswerMatch(answers[ex.id] ?? "", ex.acceptedAnswers)
            ? 1
            : 0),
        0
      )
    : 0;

  const percentScore =
    questions.length > 0
      ? Math.round((currentScore / questions.length) * 100)
      : 0;
  const readiness = getReadinessLabel(percentScore);

  return (
    <div className="space-y-6">
      {!embedded && (
        <div>
          <Link
            href="/grammar"
            className="inline-flex items-center gap-1.5 text-sm font-medium text-ink-secondary hover:text-navy-900"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            Kembali ke Grammar Academy
          </Link>
        </div>
      )}

      <Card variant="navy">
        <CardContent className="p-6 sm:p-8 space-y-3">
          <div className="flex flex-wrap items-center gap-2">
            <Badge className="border-indigo-300/30 bg-indigo-500/25 text-indigo-100">
              <Award className="h-3.5 w-3.5" aria-hidden="true" />
              TOEFL ITP Section 2
            </Badge>
            <Badge className="border-white/20 bg-white/10 text-white">
              Bank Lokal: {totalBankCount} Soal Terkurasi
            </Badge>
            {summary && (
              <Badge className="border-emerald-300/40 bg-emerald-500/25 text-emerald-100">
                Skor Terbaik: {summary.bestPercentage}%
              </Badge>
            )}
          </div>

          <h2 className="font-display text-2xl sm:text-3xl font-bold text-white">
            Mini Simulasi TOEFL: Structure &amp; Written Expression
          </h2>
          <p className="text-sm sm:text-base text-slate-200 leading-relaxed">
            Latihan soal campuran lintas topik bergaya tes TOEFL ITP (Part A:
            melengkapi kalimat &amp; Part B: mencari bagian yang salah) lengkap
            dengan pembahasan rinci Bahasa Indonesia.
          </p>
        </CardContent>
      </Card>

      <div ref={simCardRef} className="scroll-mt-20">
        <Card variant="elevated">
          <CardHeader className="space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="space-y-1">
              <CardTitle className="text-lg">Pengaturan Simulasi</CardTitle>
              <CardDescription>
                Timer bersifat opsional — kamu bisa menyalakannya untuk melatih
                kecepatan seperti ujian asli.
              </CardDescription>
            </div>

            <div className="flex items-center gap-2 rounded-xl border border-border bg-surface-subtle px-3 py-2">
              <Clock className="h-4 w-4 text-accent-600" aria-hidden="true" />
              <span
                className={cn(
                  "font-mono text-sm font-bold",
                  (secondsLeft <= 60 && timerRunning) || timerExpired
                    ? "text-error"
                    : "text-navy-900"
                )}
              >
                {formatTimer(secondsLeft)}
                {timerExpired ? " • Habis" : ""}
              </span>
              <Button
                type="button"
                size="sm"
                variant="ghost"
                disabled={submitted || secondsLeft === 0}
                onClick={() => setTimerRunning((prev) => !prev)}
                aria-label={timerRunning ? "Jeda timer" : "Mulai timer"}
              >
                {timerRunning ? (
                  <Pause className="h-3.5 w-3.5" aria-hidden="true" />
                ) : (
                  <Play className="h-3.5 w-3.5" aria-hidden="true" />
                )}
                {timerRunning ? "Jeda" : "Mulai Timer"}
              </Button>
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-border bg-surface-subtle/60 p-3">
            <div className="flex items-center gap-2">
              <span className="text-xs font-semibold text-ink-muted">
                Paket Soal:
              </span>
              {([5, 10] as SimCountOption[]).map((opt) => (
                <Button
                  key={opt}
                  type="button"
                  size="sm"
                  variant={quizCount === opt ? "primary" : "outline"}
                  disabled={aiLoading}
                  onClick={() => handleSelectCount(opt)}
                >
                  {opt} Soal ({opt === 10 ? "8 mnt" : "4 mnt"})
                </Button>
              ))}
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <Button
                type="button"
                size="sm"
                variant="outline"
                disabled={aiLoading}
                onClick={() =>
                  startNewLocalSimulation(
                    quizCount,
                    `Paket acak baru (${quizCount} soal) diambil dari bank ${totalBankCount} soal lokal.`
                  )
                }
              >
                <Shuffle className="h-3.5 w-3.5" aria-hidden="true" />
                Acak Bank Lokal
              </Button>
              <Button
                type="button"
                size="sm"
                variant="accent"
                disabled={aiLoading}
                onClick={() => void handleGenerateAiSimulation()}
              >
                {aiLoading ? (
                  <Loader2
                    className="h-3.5 w-3.5 animate-spin"
                    aria-hidden="true"
                  />
                ) : (
                  <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
                )}
                {aiLoading
                  ? "Menyusun Simulasi AI..."
                  : `Buat Simulasi Baru (AI • ${quizCount} Soal)`}
              </Button>
            </div>
          </div>

          {timerExpired && !submitted && (
            <div
              role="status"
              className="flex items-start gap-2 rounded-xl border border-warning-border bg-warning-bg px-3.5 py-2.5 text-xs font-medium text-navy-900"
            >
              <AlertCircle
                className="mt-0.5 h-3.5 w-3.5 shrink-0 text-warning"
                aria-hidden="true"
              />
              <span>
                Waktu simulasi telah habis! Kamu tetap bisa melengkapi atau
                meninjau jawaban, lalu klik &ldquo;Periksa Hasil Simulasi&rdquo;.
              </span>
            </div>
          )}

          {statusNotice && (
            <div className="flex items-start gap-2 rounded-xl border border-accent-500/25 bg-accent-50/70 px-3.5 py-2.5 text-xs text-navy-900">
              <Info
                className="mt-0.5 h-3.5 w-3.5 shrink-0 text-accent-600"
                aria-hidden="true"
              />
              <span>{statusNotice}</span>
            </div>
          )}
        </CardHeader>

        <form onSubmit={handleSubmit} noValidate>
          <CardContent className="space-y-4">
            {!aiLoading && totalPages > 1 && (
              <GrammarQuizPaginationBar
                exercises={questions}
                answers={answers}
                currentPage={safePage}
                totalPages={totalPages}
                submitted={submitted}
                onPageChange={handlePageChange}
              />
            )}

            {aiLoading ? (
              <div className="flex items-center justify-center gap-3 rounded-2xl border border-border bg-surface-subtle/40 p-10 text-sm text-ink-secondary">
                <Loader2
                  className="h-5 w-5 animate-spin text-accent-600"
                  aria-hidden="true"
                />
                <span>
                  Membuat {quizCount} soal simulasi TOEFL ITP lintas topik dengan
                  Gemini AI...
                </span>
              </div>
            ) : (
              pagedQuestions.map((ex, localIdx) => (
                <GrammarQuizQuestionCard
                  key={ex.id}
                  exercise={ex}
                  index={(safePage - 1) * QUIZ_PAGE_SIZE + localIdx}
                  userAnswer={answers[ex.id] ?? ""}
                  submitted={submitted}
                  isHighlightedMissing={highlightedMissingId === ex.id}
                  onAnswerChange={handleAnswerChange}
                />
              ))
            )}

            {validationMessage && (
              <div
                role="alert"
                className="flex items-center gap-2 rounded-xl border border-warning-border bg-warning-bg px-4 py-3 text-sm font-medium text-navy-900"
              >
                <AlertCircle
                  className="h-4 w-4 shrink-0 text-warning"
                  aria-hidden="true"
                />
                <span>{validationMessage}</span>
              </div>
            )}

            {submitted && (
              <div
                role="status"
                className="rounded-2xl border border-accent-500/30 bg-accent-50/60 p-5 space-y-3"
              >
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div className="space-y-0.5">
                    <p className="font-display text-lg font-bold text-navy-900">
                      Skor Simulasi: {currentScore} / {questions.length} (
                      {percentScore}%)
                    </p>
                    <p className="text-xs text-ink-secondary">
                      {readiness.description}
                    </p>
                  </div>
                  <Badge variant={readiness.variant}>{readiness.label}</Badge>
                </div>

                <div className="grid gap-2 sm:grid-cols-2 pt-1 text-xs">
                  <div className="rounded-xl border border-border bg-surface px-3.5 py-2.5 flex items-center justify-between">
                    <span className="font-medium text-ink-secondary">
                      Part A • Structure
                    </span>
                    <span className="font-bold text-navy-900">
                      {structureCorrect} / {structureQuestions.length} benar
                    </span>
                  </div>
                  <div className="rounded-xl border border-border bg-surface px-3.5 py-2.5 flex items-center justify-between">
                    <span className="font-medium text-ink-secondary">
                      Part B • Written Expression
                    </span>
                    <span className="font-bold text-navy-900">
                      {writtenCorrect} / {writtenQuestions.length} benar
                    </span>
                  </div>
                </div>
              </div>
            )}
          </CardContent>

          <CardFooter className="flex-wrap justify-between gap-3">
            {!submitted ? (
              <>
                <div className="flex items-center gap-2.5">
                  {totalPages > 1 && safePage > 1 ? (
                    <Button
                      type="button"
                      size="sm"
                      variant="outline"
                      disabled={aiLoading}
                      onClick={() => handlePageChange(safePage - 1)}
                    >
                      <ChevronLeft className="h-4 w-4" aria-hidden="true" />
                      1–{QUIZ_PAGE_SIZE}
                    </Button>
                  ) : (
                    <span className="text-xs text-ink-muted">
                      {sourceMode === "ai_gemini"
                        ? "AI Gemini TOEFL"
                        : "Bank Lokal Terkurasi"}
                    </span>
                  )}
                </div>

                <QuizStepDots
                  totalPages={totalPages}
                  currentPage={safePage}
                  onPageChange={handlePageChange}
                />

                <div>
                  {totalPages > 1 && safePage < totalPages ? (
                    <Button
                      type="button"
                      variant="accent"
                      disabled={aiLoading}
                      onClick={() => handlePageChange(safePage + 1)}
                    >
                      Lanjut {safePage * QUIZ_PAGE_SIZE + 1}–
                      {Math.min((safePage + 1) * QUIZ_PAGE_SIZE, questions.length)}
                      <ChevronRight className="h-4 w-4" aria-hidden="true" />
                    </Button>
                  ) : (
                    <Button type="submit" variant="accent" disabled={aiLoading}>
                      Periksa Hasil Simulasi
                    </Button>
                  )}
                </div>
              </>
            ) : (
              <div className="flex flex-wrap items-center gap-2">
                <Button
                  type="button"
                  variant="outline"
                  onClick={() => {
                    setAnswers({});
                    setCurrentPage(1);
                    setSubmitted(false);
                    setHighlightedMissingId(null);
                    setPendingScrollTarget(null);
                    resetTimerForCount(quizCount);
                  }}
                >
                  <RotateCcw className="h-4 w-4" aria-hidden="true" />
                  Ulangi Set Ini
                </Button>
                <Button
                  type="button"
                  variant="outline"
                  onClick={() =>
                    startNewLocalSimulation(
                      quizCount,
                      "Paket simulasi acak baru siap dikerjakan."
                    )
                  }
                >
                  <Shuffle className="h-4 w-4" aria-hidden="true" />
                  Acak Simulasi Baru
                </Button>
                <Button
                  type="button"
                  variant="accent"
                  disabled={aiLoading}
                  onClick={() => void handleGenerateAiSimulation()}
                >
                  <Sparkles className="h-4 w-4" aria-hidden="true" />
                  Buat Simulasi AI Baru
                </Button>
              </div>
            )}
          </CardFooter>
        </form>
        </Card>
      </div>
    </div>
  );
}
