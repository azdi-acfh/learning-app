"use client";

import * as React from "react";
import Link from "next/link";
import {
  AlertCircle,
  ArrowLeft,
  ArrowRight,
  BookOpen,
  CheckCircle2,
  Clock,
  Eye,
  EyeOff,
  RotateCcw,
} from "lucide-react";
import { READING_PASSAGES } from "@/data/reading/readingPassages";
import { useLearningProgress } from "@/hooks/useLearningProgress";
import { getTopicQuizSummary } from "@/lib/storage/learningStorage";
import type { ReadingPassage } from "@/types/learning";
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

export interface ReadingDetailClientProps {
  passage: ReadingPassage;
}

export function ReadingDetailClient({ passage }: ReadingDetailClientProps) {
  const { state, isHydrated, recordQuizResult } = useLearningProgress();
  const [showSummary, setShowSummary] = React.useState(false);
  const [selectedAnswers, setSelectedAnswers] = React.useState<
    Record<string, number>
  >({});
  const [submitted, setSubmitted] = React.useState(false);
  const [validationMessage, setValidationMessage] = React.useState<
    string | null
  >(null);

  if (!isHydrated) {
    return (
      <div className="space-y-4" aria-busy="true" aria-label="Memuat bacaan">
        <div className="h-36 animate-pulse rounded-2xl bg-surface-subtle border border-border" />
        <div className="h-64 animate-pulse rounded-2xl bg-surface-subtle border border-border" />
      </div>
    );
  }

  const summary = getTopicQuizSummary(state.quizAttempts, passage.id);
  const nextPassage = READING_PASSAGES.find(
    (item) => item.order === passage.order + 1
  );

  const handleSelectOption = (questionId: string, optionIndex: number) => {
    if (submitted) return;
    setSelectedAnswers((prev) => ({ ...prev, [questionId]: optionIndex }));
    if (validationMessage) setValidationMessage(null);
  };

  const handleSubmit = (event: React.FormEvent) => {
    event.preventDefault();

    const hasUnanswered = passage.questions.some(
      (q) => typeof selectedAnswers[q.id] !== "number"
    );
    if (hasUnanswered) {
      setValidationMessage(
        "Jawab semua pertanyaan pemahaman terlebih dahulu sebelum memeriksa hasil."
      );
      return;
    }

    const score = passage.questions.reduce(
      (total, q) => total + (selectedAnswers[q.id] === q.correctIndex ? 1 : 0),
      0
    );

    setValidationMessage(null);
    setSubmitted(true);
    recordQuizResult({
      lessonId: passage.id,
      skill: "reading",
      title: `Reading: ${passage.title}`,
      score,
      totalQuestions: passage.questions.length,
      durationMinutes: passage.estimatedMinutes,
      path: `/reading/${passage.id}`,
    });
  };

  const handleReset = () => {
    setSelectedAnswers({});
    setSubmitted(false);
    setValidationMessage(null);
  };

  const currentScore = submitted
    ? passage.questions.reduce(
        (total, q) => total + (selectedAnswers[q.id] === q.correctIndex ? 1 : 0),
        0
      )
    : 0;

  return (
    <div className="space-y-6">
      <div>
        <Link
          href="/reading"
          className="inline-flex items-center gap-1.5 text-sm font-medium text-ink-secondary hover:text-navy-900"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          Kembali ke Reading Corner
        </Link>
      </div>

      <Card variant="navy">
        <CardContent className="p-6 sm:p-8 space-y-3">
          <div className="flex flex-wrap items-center gap-2">
            <Badge className="border-white/20 bg-white/10 text-white">
              {passage.category}
            </Badge>
            <Badge className="border-indigo-300/30 bg-indigo-500/25 text-indigo-100">
              {passage.level}
            </Badge>
            <Badge className="border-white/20 bg-white/10 text-white">
              <Clock className="h-3.5 w-3.5" aria-hidden="true" />
              {passage.estimatedMinutes} menit
            </Badge>
            {summary && (
              <Badge className="border-emerald-300/40 bg-emerald-500/25 text-emerald-100">
                Skor Terbaik: {summary.bestScore}/{summary.totalQuestions}
              </Badge>
            )}
          </div>

          <h2 className="font-display text-2xl sm:text-3xl font-bold text-white">
            {passage.title}
          </h2>
          <p className="text-sm sm:text-base text-slate-200 leading-relaxed">
            <strong>Tujuan Membaca:</strong> {passage.readingGoal}
          </p>
        </CardContent>
      </Card>

      <div className="grid gap-6 lg:grid-cols-3">
        <Card variant="elevated" className="lg:col-span-2">
          <CardHeader>
            <div className="flex flex-wrap items-center justify-between gap-2">
              <CardTitle className="text-lg">Teks Bacaan</CardTitle>
              <Button
                type="button"
                size="sm"
                variant="outline"
                onClick={() => setShowSummary((prev) => !prev)}
              >
                {showSummary ? (
                  <>
                    <EyeOff className="h-3.5 w-3.5" aria-hidden="true" />
                    Sembunyikan Ringkasan
                  </>
                ) : (
                  <>
                    <Eye className="h-3.5 w-3.5" aria-hidden="true" />
                    Lihat Ringkasan ID
                  </>
                )}
              </Button>
            </div>
            <CardDescription>
              Baca teks bahasa Inggris perlahan-lahan. Gunakan daftar kosakata
              di samping bila menemui kata baru.
            </CardDescription>
          </CardHeader>

          <CardContent className="space-y-4">
            <div className="rounded-2xl border border-border bg-surface-subtle/40 p-5 sm:p-6 space-y-4">
              {passage.textParagraphs.map((paragraph) => (
                <p
                  key={paragraph}
                  className="text-base sm:text-lg leading-relaxed text-navy-900 font-medium"
                >
                  {paragraph}
                </p>
              ))}
            </div>

            {showSummary && (
              <div className="rounded-xl border border-info-border bg-info-bg/60 p-4 text-sm text-navy-900">
                <p className="font-semibold mb-1">Ringkasan Bahasa Indonesia</p>
                <p className="leading-relaxed text-ink-secondary">
                  {passage.indonesianSummary}
                </p>
              </div>
            )}
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <div className="flex items-center gap-2">
              <BookOpen className="h-4 w-4 text-accent-600" aria-hidden="true" />
              <CardTitle>Kosakata Penting</CardTitle>
            </div>
            <CardDescription>
              Kata kunci untuk membantu memahami bacaan.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <ul className="space-y-2.5">
              {passage.keyVocabulary.map((vocab) => (
                <li
                  key={vocab.word}
                  className="rounded-xl border border-border bg-surface-subtle/50 p-3"
                >
                  <p className="font-display text-sm font-bold text-navy-900">
                    {vocab.word}
                  </p>
                  <p className="text-xs text-ink-secondary">{vocab.meaning}</p>
                </li>
              ))}
            </ul>
          </CardContent>
        </Card>
      </div>

      <Card variant="elevated">
        <CardHeader>
          <CardTitle className="text-lg">Pertanyaan Pemahaman</CardTitle>
          <CardDescription>
            Pilih jawaban yang tepat berdasarkan isi bacaan di atas.
          </CardDescription>
        </CardHeader>

        <form onSubmit={handleSubmit}>
          <CardContent className="space-y-5">
            {passage.questions.map((q, idx) => {
              const selected = selectedAnswers[q.id];
              const isCorrect = submitted && selected === q.correctIndex;

              return (
                <div
                  key={q.id}
                  className="rounded-xl border border-border bg-surface-subtle/40 p-4 space-y-3"
                >
                  <p className="text-sm font-semibold text-navy-900">
                    {idx + 1}. {q.question}
                  </p>

                  <div className="grid gap-2 sm:grid-cols-3">
                    {q.options.map((opt, optIdx) => {
                      const isSelected = selected === optIdx;
                      const showRight = submitted && optIdx === q.correctIndex;
                      const showWrong =
                        submitted && isSelected && optIdx !== q.correctIndex;

                      return (
                        <button
                          key={opt}
                          type="button"
                          disabled={submitted}
                          onClick={() => handleSelectOption(q.id, optIdx)}
                          className={cn(
                            "rounded-xl border px-3.5 py-2.5 text-left text-sm font-medium transition-colors cursor-pointer disabled:cursor-default",
                            showRight
                              ? "border-success bg-success-bg text-success"
                              : showWrong
                              ? "border-error bg-error-bg text-error"
                              : isSelected
                              ? "border-accent-600 bg-accent-50 text-accent-700"
                              : "border-border-strong bg-surface text-navy-900 hover:bg-surface-subtle"
                          )}
                        >
                          {opt}
                        </button>
                      );
                    })}
                  </div>

                  {submitted && (
                    <div
                      role="status"
                      className={cn(
                        "flex items-start gap-2 rounded-xl border px-3.5 py-2.5 text-xs leading-relaxed",
                        isCorrect
                          ? "border-success-border bg-success-bg/70 text-navy-900"
                          : "border-warning-border bg-warning-bg/70 text-navy-900"
                      )}
                    >
                      {isCorrect ? (
                        <CheckCircle2
                          className="mt-0.5 h-4 w-4 shrink-0 text-success"
                          aria-hidden="true"
                        />
                      ) : (
                        <AlertCircle
                          className="mt-0.5 h-4 w-4 shrink-0 text-warning"
                          aria-hidden="true"
                        />
                      )}
                      <p>
                        <strong>
                          {isCorrect
                            ? "Benar!"
                            : `Jawaban benar: "${q.options[q.correctIndex]}".`}
                        </strong>{" "}
                        {q.explanation}
                      </p>
                    </div>
                  )}
                </div>
              );
            })}

            {validationMessage && (
              <div
                role="alert"
                className="flex items-center gap-2 rounded-xl border border-warning-border bg-warning-bg px-4 py-3 text-sm font-medium text-navy-900"
              >
                <AlertCircle className="h-4 w-4 shrink-0 text-warning" aria-hidden="true" />
                <span>{validationMessage}</span>
              </div>
            )}

            {submitted && (
              <div
                role="status"
                className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-success-border bg-success-bg/60 p-4"
              >
                <div>
                  <p className="font-display text-base font-bold text-navy-900">
                    Skor Pemahaman: {currentScore} / {passage.questions.length}
                  </p>
                  <p className="text-xs text-ink-secondary">
                    Hasil bacaan sudah tercatat di riwayat progress Anda.
                  </p>
                </div>
                <Badge variant="success">
                  {Math.round((currentScore / passage.questions.length) * 100)}%
                </Badge>
              </div>
            )}
          </CardContent>

          <CardFooter className="flex-wrap justify-between gap-3">
            {!submitted ? (
              <>
                <span className="text-xs text-ink-muted">
                  Jawab seluruh pertanyaan di atas untuk melihat pembahasan.
                </span>
                <Button type="submit" variant="accent">
                  Periksa & Simpan Hasil
                </Button>
              </>
            ) : (
              <>
                <Button type="button" variant="outline" onClick={handleReset}>
                  <RotateCcw className="h-4 w-4" aria-hidden="true" />
                  Ulangi Kuis
                </Button>
                {nextPassage ? (
                  <Link
                    href={`/reading/${nextPassage.id}`}
                    className="inline-flex h-10 items-center gap-2 rounded-xl bg-navy-900 px-4 text-sm font-medium text-white hover:bg-navy-800"
                  >
                    Bacaan Berikutnya
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </Link>
                ) : (
                  <Link
                    href="/reading"
                    className="inline-flex h-10 items-center gap-2 rounded-xl bg-navy-900 px-4 text-sm font-medium text-white hover:bg-navy-800"
                  >
                    Kembali ke Reading Corner
                  </Link>
                )}
              </>
            )}
          </CardFooter>
        </form>
      </Card>
    </div>
  );
}
