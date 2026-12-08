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
  Lock,
  PlayCircle,
} from "lucide-react";
import { getSkillMetadata } from "@/data/curriculum";
import { STARTER_LESSONS, getLessonById } from "@/data/lessons/starterLessons";
import { useLearningProgress } from "@/hooks/useLearningProgress";
import { getLessonStatus } from "@/lib/storage/learningStorage";
import type { LessonItem } from "@/types/learning";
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

export interface LessonDetailClientProps {
  lesson: LessonItem;
}

export function LessonDetailClient({ lesson }: LessonDetailClientProps) {
  const { state, isHydrated, startLesson, completeLesson } =
    useLearningProgress();
  const [selectedAnswers, setSelectedAnswers] = React.useState<
    Record<string, number>
  >({});

  if (!isHydrated) {
    return (
      <div className="space-y-4" aria-busy="true" aria-label="Memuat materi">
        <div className="h-36 animate-pulse rounded-2xl bg-surface-subtle border border-border" />
        <div className="h-64 animate-pulse rounded-2xl bg-surface-subtle border border-border" />
      </div>
    );
  }

  const status = getLessonStatus(lesson, state);
  const skillMeta = getSkillMetadata(lesson.skill);
  const nextLesson = STARTER_LESSONS.find(
    (item) => item.order === lesson.order + 1
  );

  if (status === "locked") {
    const firstUnmetPrereqId = lesson.prerequisiteIds.find(
      (id) => !state.completedLessonIds.includes(id)
    );
    const prereqLesson = firstUnmetPrereqId
      ? getLessonById(firstUnmetPrereqId)
      : undefined;

    return (
      <Card variant="elevated">
        <CardHeader>
          <div className="flex items-center gap-2.5">
            <Lock className="h-5 w-5 text-warning" aria-hidden="true" />
            <CardTitle className="text-lg">Lesson Masih Terkunci</CardTitle>
          </div>
          <CardDescription>
            Selesaikan materi prasyarat terlebih dahulu agar Anda memahami
            konsep dasarnya secara bertahap.
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-3 text-sm text-ink-secondary">
          <p>
            Untuk membuka <strong>{lesson.title}</strong>, Anda perlu
            menyelesaikan:
          </p>
          {prereqLesson && (
            <div className="rounded-xl border border-border bg-surface-subtle p-4">
              <p className="font-display font-semibold text-navy-900">
                {prereqLesson.order}. {prereqLesson.title}
              </p>
              <p className="mt-1 text-xs text-ink-secondary">
                {prereqLesson.description}
              </p>
            </div>
          )}
        </CardContent>
        <CardFooter>
          <Link
            href="/learning-path"
            className="inline-flex h-10 items-center gap-2 rounded-xl border border-border-strong bg-surface px-4 text-sm font-medium text-navy-900 hover:bg-surface-subtle"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            Kembali ke Learning Path
          </Link>
          {prereqLesson && (
            <Link
              href={`/learning-path/${prereqLesson.id}`}
              className="inline-flex h-10 items-center gap-2 rounded-xl bg-navy-900 px-4 text-sm font-medium text-white hover:bg-navy-800"
            >
              Buka Prasyarat
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          )}
        </CardFooter>
      </Card>
    );
  }

  const allQuickChecksAnswered = lesson.quickChecks.every(
    (qc) => typeof selectedAnswers[qc.id] === "number"
  );

  const handleSelectOption = (questionId: string, optionIndex: number) => {
    if (status === "available") {
      startLesson(lesson.id);
    }
    setSelectedAnswers((prev) => ({ ...prev, [questionId]: optionIndex }));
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
            <Badge className="border-white/20 bg-white/10 text-white">
              Lesson {lesson.order}
            </Badge>
            <Badge className="border-indigo-300/30 bg-indigo-500/25 text-indigo-100">
              {lesson.level}
            </Badge>
            {skillMeta && (
              <Badge className="border-white/20 bg-white/10 text-white">
                {skillMeta.label}
              </Badge>
            )}
            <Badge className="border-white/20 bg-white/10 text-white">
              <Clock className="h-3.5 w-3.5" aria-hidden="true" />
              {lesson.estimatedMinutes} menit
            </Badge>
          </div>

          <h2 className="font-display text-2xl sm:text-3xl font-bold text-white">
            {lesson.title}
          </h2>

          <p className="text-sm sm:text-base text-slate-200 leading-relaxed">
            <strong>Tujuan Belajar:</strong> {lesson.learningObjective}
          </p>

          <div className="flex flex-wrap items-center gap-3 pt-1">
            {status === "available" && (
              <Button
                type="button"
                variant="accent"
                onClick={() => startLesson(lesson.id)}
              >
                <PlayCircle className="h-4 w-4" aria-hidden="true" />
                Tandai Sedang Dipelajari
              </Button>
            )}
            {status === "in_progress" && (
              <Badge className="border-indigo-300/40 bg-indigo-500/30 text-white">
                Status: Sedang Dipelajari
              </Badge>
            )}
            {status === "completed" && (
              <Badge className="border-emerald-300/40 bg-emerald-500/25 text-emerald-100">
                <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />
                Status: Sudah Selesai
              </Badge>
            )}
          </div>
        </CardContent>
      </Card>

      <div className="space-y-4">
        {lesson.sections.map((section) => (
          <Card key={section.title}>
            <CardHeader>
              <CardTitle className="text-lg">{section.title}</CardTitle>
              <CardDescription className="text-sm text-ink-secondary">
                {section.explanation}
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              {section.formula && (
                <div className="rounded-xl border border-accent-100 bg-accent-50 px-4 py-3 text-sm font-semibold text-navy-900">
                  Pola: {section.formula}
                </div>
              )}

              <div className="grid gap-2.5 sm:grid-cols-2">
                {section.examples.map((ex) => (
                  <div
                    key={ex.english}
                    className="rounded-xl border border-border bg-surface-subtle/50 p-3.5 space-y-1"
                  >
                    <p className="font-display text-sm font-semibold text-navy-900">
                      {ex.english}
                    </p>
                    <p className="text-xs text-ink-secondary">
                      {ex.indonesian}
                    </p>
                    {ex.note && (
                      <p className="text-[11px] text-accent-700 pt-0.5">
                        Catatan: {ex.note}
                      </p>
                    )}
                  </div>
                ))}
              </div>

              {section.commonMistake && (
                <div className="rounded-xl border border-warning-border bg-warning-bg/70 p-4 space-y-1.5 text-sm">
                  <p className="font-semibold text-navy-900">
                    Kesalahan Umum yang Perlu Dihindari
                  </p>
                  <p className="text-error text-xs">
                    Salah: <s>{section.commonMistake.wrong}</s>
                  </p>
                  <p className="text-success text-xs font-medium">
                    Benar: {section.commonMistake.correct}
                  </p>
                  <p className="text-xs text-ink-secondary leading-relaxed">
                    {section.commonMistake.reason}
                  </p>
                </div>
              )}
            </CardContent>
          </Card>
        ))}
      </div>

      {lesson.relatedVocabularyCategory && (
        <Card variant="subtle">
          <CardContent className="flex flex-col gap-3 p-5 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex items-start gap-3">
              <BookOpen
                className="mt-0.5 h-5 w-5 shrink-0 text-accent-600"
                aria-hidden="true"
              />
              <div>
                <p className="font-display text-sm font-semibold text-navy-900">
                  Latih Kosakata Terkait
                </p>
                <p className="text-xs text-ink-secondary">
                  Perkuat materi ini dengan flashcard kategori{" "}
                  <strong>{lesson.relatedVocabularyCategory}</strong>.
                </p>
              </div>
            </div>
            <Link
              href={`/vocabulary?category=${encodeURIComponent(
                lesson.relatedVocabularyCategory
              )}`}
              className="inline-flex h-9 shrink-0 items-center gap-1.5 rounded-xl border border-border-strong bg-surface px-3.5 text-xs font-semibold text-navy-900 hover:bg-surface-muted"
            >
              Buka Vocabulary
              <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
            </Link>
          </CardContent>
        </Card>
      )}

      <Card variant="elevated">
        <CardHeader>
          <CardTitle className="text-lg">Cek Pemahaman Singkat</CardTitle>
          <CardDescription>
            Pilih jawaban yang menurut Anda paling tepat untuk mendapatkan
            umpan balik langsung sebelum menyelesaikan lesson ini.
          </CardDescription>
        </CardHeader>

        <CardContent className="space-y-5">
          {lesson.quickChecks.map((qc, idx) => {
            const selected = selectedAnswers[qc.id];
            const hasAnswered = typeof selected === "number";
            const isCorrect = selected === qc.correctIndex;

            return (
              <div
                key={qc.id}
                className="rounded-xl border border-border bg-surface-subtle/40 p-4 space-y-3"
              >
                <p className="text-sm font-semibold text-navy-900">
                  {idx + 1}. {qc.question}
                </p>
                <div className="grid gap-2 sm:grid-cols-3">
                  {qc.options.map((opt, optIdx) => {
                    const isSelected = selected === optIdx;
                    const showCorrect =
                      hasAnswered && optIdx === qc.correctIndex;
                    const showWrong =
                      hasAnswered && isSelected && optIdx !== qc.correctIndex;

                    return (
                      <button
                        key={opt}
                        type="button"
                        onClick={() => handleSelectOption(qc.id, optIdx)}
                        className={cn(
                          "rounded-xl border px-3.5 py-2.5 text-left text-sm font-medium transition-colors cursor-pointer",
                          showCorrect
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

                {hasAnswered && (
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
                      <strong>{isCorrect ? "Tepat!" : "Perlu diperhatikan:"}</strong>{" "}
                      {qc.explanation}
                    </p>
                  </div>
                )}
              </div>
            );
          })}
        </CardContent>

        <CardFooter className="flex-wrap justify-between gap-3">
          {status === "completed" ? (
            <>
              <span className="inline-flex items-center gap-2 text-sm font-medium text-success">
                <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
                Lesson ini sudah tercatat selesai di progress Anda.
              </span>
              {nextLesson ? (
                <Link
                  href={`/learning-path/${nextLesson.id}`}
                  className="inline-flex h-10 items-center gap-2 rounded-xl bg-accent-600 px-4 text-sm font-medium text-white hover:bg-accent-700"
                >
                  Lanjut ke Lesson {nextLesson.order}
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              ) : (
                <Link
                  href="/learning-path"
                  className="inline-flex h-10 items-center gap-2 rounded-xl bg-navy-900 px-4 text-sm font-medium text-white hover:bg-navy-800"
                >
                  Kembali ke Learning Path
                </Link>
              )}
            </>
          ) : (
            <>
              <span className="text-xs text-ink-muted">
                {allQuickChecksAnswered
                  ? "Semua cek pemahaman sudah dijawab. Anda siap menyelesaikan lesson ini."
                  : "Jawab seluruh cek pemahaman di atas sebelum menandai lesson selesai."}
              </span>
              <Button
                type="button"
                variant="accent"
                disabled={!allQuickChecksAnswered}
                onClick={() => completeLesson(lesson)}
              >
                <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
                Tandai Lesson Selesai
              </Button>
            </>
          )}
        </CardFooter>
      </Card>
    </div>
  );
}
