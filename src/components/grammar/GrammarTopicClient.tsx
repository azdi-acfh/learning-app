"use client";

import * as React from "react";
import Link from "next/link";
import {
  AlertCircle,
  ArrowLeft,
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  Clock,
  Info,
  Loader2,
  RotateCcw,
  Shuffle,
  Sparkles,
} from "lucide-react";
import { GRAMMAR_TOPICS } from "@/data/grammar/grammarTopics";
import { useLearningProgress } from "@/hooks/useLearningProgress";
import {
  buildQuizSession,
  findFirstUnansweredQuestion,
} from "@/lib/grammar/grammarQuizUtils";
import {
  evaluateAnswerMatch,
  getTopicQuizSummary,
} from "@/lib/storage/learningStorage";
import type { GrammarExercise, GrammarTopic } from "@/types/learning";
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

export interface GrammarTopicClientProps {
  topic: GrammarTopic;
}

type QuizCountOption = 5 | 10;

export function GrammarTopicClient({ topic }: GrammarTopicClientProps) {
  const { state, isHydrated, recordQuizResult } = useLearningProgress();

  const [quizCount, setQuizCount] = React.useState<QuizCountOption>(5);
  const [currentPage, setCurrentPage] = React.useState(1);
  const [activeExercises, setActiveExercises] = React.useState<
    GrammarExercise[]
  >(() => topic.exercises.slice(0, Math.min(5, topic.exercises.length)));
  const [quizSourceMode, setQuizSourceMode] = React.useState<
    "local" | "ai_gemini"
  >("local");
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
  const quizSectionRef = React.useRef<HTMLDivElement>(null);

  const clearPendingScroll = React.useCallback(() => {
    setPendingScrollTarget(null);
  }, []);

  const {
    pagedItems: pagedExercises,
    safePage,
    totalPages,
  } = paginateItems(activeExercises, currentPage, QUIZ_PAGE_SIZE);

  usePendingQuizQuestionScroll(
    pendingScrollTarget,
    safePage,
    clearPendingScroll
  );

  if (!isHydrated) {
    return (
      <div className="space-y-4" aria-busy="true" aria-label="Memuat topik grammar">
        <div className="h-36 animate-pulse rounded-2xl bg-surface-subtle border border-border" />
        <div className="h-64 animate-pulse rounded-2xl bg-surface-subtle border border-border" />
      </div>
    );
  }

  const summary = getTopicQuizSummary(state.quizAttempts, topic.id);
  const nextTopic = GRAMMAR_TOPICS.find(
    (item) => item.order === topic.order + 1
  );

  const handleQuizPageChange = (nextPage: number) => {
    setCurrentPage(nextPage);
    setValidationMessage(null);
    setHighlightedMissingId(null);
    quizSectionRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  const startLocalShuffledSet = (
    targetCount: QuizCountOption,
    noticeText?: string
  ) => {
    const previousIds = activeExercises.map((ex) => ex.id);
    const nextSet = buildQuizSession(topic.exercises, targetCount, previousIds);
    setActiveExercises(nextSet);
    setQuizSourceMode("local");
    setCurrentPage(1);
    setAnswers({});
    setSubmitted(false);
    setValidationMessage(null);
    setHighlightedMissingId(null);
    setPendingScrollTarget(null);
    setStatusNotice(noticeText ?? null);
  };

  const handleChangeCount = (nextCount: QuizCountOption) => {
    if (nextCount === quizCount && quizSourceMode === "local") return;
    setQuizCount(nextCount);
    startLocalShuffledSet(
      nextCount,
      `Menampilkan ${Math.min(nextCount, topic.exercises.length)} soal acak dari bank kurasi lokal.`
    );
  };

  const handleGenerateAiQuiz = async () => {
    setAiLoading(true);
    setValidationMessage(null);
    setStatusNotice(null);

    try {
      const response = await fetch("/api/grammar-quiz", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          mode: "topic",
          topicId: topic.id,
          count: quizCount,
          excludePrompts: activeExercises.map((ex) => ex.prompt),
        }),
      });

      const data = (await response.json()) as {
        questions?: GrammarExercise[];
        fallback?: boolean;
        error?: string;
      };

      if (data.questions && data.questions.length > 0) {
        setActiveExercises(data.questions);
        setQuizSourceMode("ai_gemini");
        setCurrentPage(1);
        setAnswers({});
        setSubmitted(false);
        setHighlightedMissingId(null);
        setPendingScrollTarget(null);
        setStatusNotice(
          `Berhasil membuat ${data.questions.length} soal TOEFL baru dengan AI Gemini untuk topik "${topic.title}".`
        );
      } else {
        startLocalShuffledSet(
          quizCount,
          data.error ??
            "AI sedang tidak tersedia sementara; menampilkan set soal acak baru dari bank lokal."
        );
      }
    } catch {
      startLocalShuffledSet(
        quizCount,
        "Koneksi ke generator AI sedang terganggu; menampilkan set soal acak baru dari bank lokal."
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

  const handleSubmitQuiz = (event: React.FormEvent) => {
    event.preventDefault();

    const missing = findFirstUnansweredQuestion(
      activeExercises,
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

    const score = activeExercises.reduce((total, ex) => {
      const userAnswer = answers[ex.id] ?? "";
      return (
        total + (evaluateAnswerMatch(userAnswer, ex.acceptedAnswers) ? 1 : 0)
      );
    }, 0);

    setValidationMessage(null);
    setHighlightedMissingId(null);
    setPendingScrollTarget(null);
    setSubmitted(true);
    recordQuizResult({
      lessonId: topic.id,
      skill: "grammar",
      title: `Kuis Grammar${quizSourceMode === "ai_gemini" ? " (AI TOEFL)" : ""}: ${topic.title}`,
      score,
      totalQuestions: activeExercises.length,
      durationMinutes: quizCount === 10 ? Math.max(topic.estimatedMinutes, 10) : topic.estimatedMinutes,
      path: `/grammar/${topic.id}`,
    });
  };

  const handleResetSameSet = () => {
    setAnswers({});
    setCurrentPage(1);
    setSubmitted(false);
    setValidationMessage(null);
    setHighlightedMissingId(null);
    setPendingScrollTarget(null);
  };

  const currentScore = submitted
    ? activeExercises.reduce(
        (total, ex) =>
          total +
          (evaluateAnswerMatch(answers[ex.id] ?? "", ex.acceptedAnswers)
            ? 1
            : 0),
        0
      )
    : 0;

  return (
    <div className="space-y-6">
      <div>
        <Link
          href="/grammar"
          className="inline-flex items-center gap-1.5 text-sm font-medium text-ink-secondary hover:text-navy-900"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          Kembali ke Grammar Academy
        </Link>
      </div>

      <Card variant="navy">
        <CardContent className="p-6 sm:p-8 space-y-3">
          <div className="flex flex-wrap items-center gap-2">
            <Badge className="border-white/20 bg-white/10 text-white">
              Topik {topic.order} dari {GRAMMAR_TOPICS.length}
            </Badge>
            <Badge className="border-indigo-300/30 bg-indigo-500/25 text-indigo-100">
              {topic.level}
            </Badge>
            <Badge className="border-white/20 bg-white/10 text-white">
              <Clock className="h-3.5 w-3.5" aria-hidden="true" />
              {topic.estimatedMinutes} menit
            </Badge>
            <Badge className="border-white/20 bg-white/10 text-white">
              Bank Lokal: {topic.exercises.length} soal TOEFL
            </Badge>
            {summary && (
              <Badge className="border-emerald-300/40 bg-emerald-500/25 text-emerald-100">
                Skor Terbaik: {summary.bestPercentage}%
              </Badge>
            )}
          </div>

          <h2 className="font-display text-2xl sm:text-3xl font-bold text-white">
            {topic.title}
          </h2>
          <p className="text-sm sm:text-base text-slate-200 leading-relaxed">
            <strong>Tujuan Belajar:</strong> {topic.learningObjective}
          </p>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle className="text-lg">Penjelasan & Pola</CardTitle>
        </CardHeader>
        <CardContent className="space-y-5">
          <p className="text-sm sm:text-base leading-relaxed text-ink-secondary">
            {topic.explanation}
          </p>

          {topic.formula && (
            <div className="rounded-xl border border-accent-100 bg-accent-50 px-4 py-3 text-sm font-semibold text-navy-900">
              Rumus / Pola: {topic.formula}
            </div>
          )}

          <div className="space-y-2.5">
            <h3 className="font-display text-sm font-semibold text-navy-900">
              Contoh Kalimat Benar
            </h3>
            <div className="grid gap-3 sm:grid-cols-3">
              {topic.correctExamples.map((ex) => (
                <div
                  key={ex.english}
                  className="rounded-xl border border-border bg-surface-subtle/50 p-3.5 space-y-1"
                >
                  <p className="font-display text-sm font-semibold text-navy-900">
                    {ex.english}
                  </p>
                  <p className="text-xs text-ink-secondary">{ex.indonesian}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="rounded-xl border border-warning-border bg-warning-bg/70 p-4 space-y-1.5">
            <p className="text-sm font-semibold text-navy-900">
              Kesalahan Umum yang Sering Terjadi
            </p>
            <p className="text-xs text-error">
              Salah: <s>{topic.commonMistake.wrong}</s>
            </p>
            <p className="text-xs font-medium text-success">
              Benar: {topic.commonMistake.correct}
            </p>
            <p className="text-xs leading-relaxed text-ink-secondary">
              {topic.commonMistake.reason}
            </p>
          </div>
        </CardContent>
      </Card>

      <div ref={quizSectionRef} className="scroll-mt-20">
        <Card variant="elevated">
          <CardHeader className="space-y-4">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
            <div className="space-y-1">
              <CardTitle className="text-lg">
                Kuis Latihan Gaya TOEFL & Pembahasan
              </CardTitle>
              <CardDescription>
                Berlatih format <strong>Structure (A–D)</strong> dan{" "}
                <strong>Written Expression (Cari Kesalahan)</strong>. Pilih
                jumlah soal, acak set lokal, atau buat soal baru tanpa batas
                dengan AI.
              </CardDescription>
            </div>
            <Badge
              variant={quizSourceMode === "ai_gemini" ? "accent" : "navy"}
              className="shrink-0"
            >
              {quizSourceMode === "ai_gemini"
                ? `Mode AI TOEFL (${activeExercises.length} soal)`
                : `Bank Lokal (${activeExercises.length}/${topic.exercises.length} soal)`}
            </Badge>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-border bg-surface-subtle/60 p-3">
            <div className="flex items-center gap-2">
              <span className="text-xs font-semibold text-ink-muted">
                Jumlah Soal:
              </span>
              {([5, 10] as QuizCountOption[]).map((countOpt) => (
                <Button
                  key={countOpt}
                  type="button"
                  size="sm"
                  variant={quizCount === countOpt ? "primary" : "outline"}
                  disabled={aiLoading}
                  onClick={() => handleChangeCount(countOpt)}
                >
                  {countOpt} Soal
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
                  startLocalShuffledSet(
                    quizCount,
                    `Set acak baru (${Math.min(quizCount, topic.exercises.length)} soal) diambil dari bank kurasi lokal.`
                  )
                }
              >
                <Shuffle className="h-3.5 w-3.5" aria-hidden="true" />
                Acak Set Lokal
              </Button>
              <Button
                type="button"
                size="sm"
                variant="accent"
                disabled={aiLoading}
                onClick={() => void handleGenerateAiQuiz()}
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
                  ? "Membuat Soal AI..."
                  : `Buat ${quizCount} Soal TOEFL Baru (AI)`}
              </Button>
            </div>
          </div>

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

        <form onSubmit={handleSubmitQuiz} noValidate>
          <CardContent className="space-y-4">
            {!aiLoading && totalPages > 1 && (
              <GrammarQuizPaginationBar
                exercises={activeExercises}
                answers={answers}
                currentPage={safePage}
                totalPages={totalPages}
                submitted={submitted}
                onPageChange={handleQuizPageChange}
              />
            )}

            {aiLoading ? (
              <div className="flex items-center justify-center gap-3 rounded-2xl border border-border bg-surface-subtle/40 p-10 text-sm text-ink-secondary">
                <Loader2
                  className="h-5 w-5 animate-spin text-accent-600"
                  aria-hidden="true"
                />
                <span>
                  Menyusun {quizCount} soal baru bergaya TOEFL (Structure &
                  Written Expression) dengan Gemini AI...
                </span>
              </div>
            ) : (
              pagedExercises.map((ex, localIdx) => (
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
                className={cn(
                  "lp-motion-enter flex flex-wrap items-center justify-between gap-3 rounded-xl border p-4",
                  currentScore === activeExercises.length
                    ? "border-success-border bg-success-bg text-navy-900"
                    : "border-info-border bg-info-bg text-navy-900"
                )}
              >
                <div className="space-y-0.5">
                  <p className="font-display text-base font-bold">
                    Hasil Kuis: {currentScore} / {activeExercises.length} Benar
                  </p>
                  <p className="text-xs text-ink-secondary">
                    Skor dan aktivitas latihan telah disimpan ke progress Anda.
                  </p>
                </div>
                <Badge
                  variant={
                    currentScore === activeExercises.length
                      ? "success"
                      : "accent"
                  }
                >
                  {Math.round((currentScore / activeExercises.length) * 100)}%
                </Badge>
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
                      onClick={() => handleQuizPageChange(safePage - 1)}
                    >
                      <ChevronLeft className="h-4 w-4" aria-hidden="true" />
                      1–{QUIZ_PAGE_SIZE}
                    </Button>
                  ) : (
                    <span className="text-xs text-ink-muted">
                      {quizSourceMode === "ai_gemini"
                        ? "Mode AI TOEFL"
                        : "Bank Kurasi Lokal"}
                    </span>
                  )}
                </div>

                <QuizStepDots
                  totalPages={totalPages}
                  currentPage={safePage}
                  onPageChange={handleQuizPageChange}
                />

                <div>
                  {totalPages > 1 && safePage < totalPages ? (
                    <Button
                      type="button"
                      variant="accent"
                      disabled={aiLoading}
                      onClick={() => handleQuizPageChange(safePage + 1)}
                    >
                      Lanjut {safePage * QUIZ_PAGE_SIZE + 1}–
                      {Math.min((safePage + 1) * QUIZ_PAGE_SIZE, activeExercises.length)}
                      <ChevronRight className="h-4 w-4" aria-hidden="true" />
                    </Button>
                  ) : (
                    <Button type="submit" variant="accent" disabled={aiLoading}>
                      Periksa & Simpan Skor
                    </Button>
                  )}
                </div>
              </>
            ) : (
              <>
                <div className="flex flex-wrap items-center gap-2">
                  <Button
                    type="button"
                    variant="outline"
                    onClick={handleResetSameSet}
                  >
                    <RotateCcw className="h-4 w-4" aria-hidden="true" />
                    Ulangi Set Ini
                  </Button>
                  <Button
                    type="button"
                    variant="outline"
                    onClick={() =>
                      startLocalShuffledSet(
                        quizCount,
                        "Set soal acak baru siap dikerjakan."
                      )
                    }
                  >
                    <Shuffle className="h-4 w-4" aria-hidden="true" />
                    Set Lokal Baru
                  </Button>
                  <Button
                    type="button"
                    variant="accent"
                    disabled={aiLoading}
                    onClick={() => void handleGenerateAiQuiz()}
                  >
                    <Sparkles className="h-4 w-4" aria-hidden="true" />
                    Buat Soal AI Baru
                  </Button>
                </div>

                {nextTopic ? (
                  <Link
                    href={`/grammar/${nextTopic.id}`}
                    className="inline-flex h-10 items-center gap-2 rounded-xl bg-navy-900 px-4 text-sm font-medium text-white hover:bg-navy-800"
                  >
                    Topik Berikutnya: {nextTopic.order}. {nextTopic.title}
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </Link>
                ) : (
                  <Link
                    href="/grammar"
                    className="inline-flex h-10 items-center gap-2 rounded-xl bg-navy-900 px-4 text-sm font-medium text-white hover:bg-navy-800"
                  >
                    Kembali ke Daftar Topik
                  </Link>
                )}
              </>
            )}
          </CardFooter>
        </form>
        </Card>
      </div>
    </div>
  );
}
