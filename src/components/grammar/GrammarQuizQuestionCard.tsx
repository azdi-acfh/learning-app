"use client";

import * as React from "react";
import { AlertCircle, CheckCircle2, Sparkles } from "lucide-react";
import { evaluateAnswerMatch } from "@/lib/storage/learningStorage";
import { parseErrorIdentificationPrompt } from "@/lib/grammar/grammarQuizUtils";
import type { GrammarExercise } from "@/types/learning";
import { Badge } from "@/components/ui/Badge";
import { Input } from "@/components/ui/Input";
import { cn } from "@/lib/utils/cn";

export function getQuizQuestionDomId(exerciseId: string): string {
  return `quiz-question-${exerciseId}`;
}

export interface PendingScrollTarget {
  questionId: string;
  nonce: number;
}

/**
 * Scrolls smoothly to the target question card once its page is rendered
 * and invokes `onDone` so repeated validation clicks re-trigger reliably.
 */
export function usePendingQuizQuestionScroll(
  target: PendingScrollTarget | null,
  currentPage: number,
  onDone: () => void
) {
  React.useEffect(() => {
    if (!target) return;
    const rafId = window.requestAnimationFrame(() => {
      const el = document.getElementById(
        getQuizQuestionDomId(target.questionId)
      );
      if (el) {
        el.scrollIntoView({ behavior: "smooth", block: "center" });
        const inputEl = el.querySelector<HTMLInputElement>("input");
        if (inputEl && !inputEl.disabled) {
          inputEl.focus({ preventScroll: true });
        }
        onDone();
      }
    });
    return () => window.cancelAnimationFrame(rafId);
  }, [target, currentPage, onDone]);
}

export interface GrammarQuizQuestionCardProps {
  exercise: GrammarExercise;
  index: number;
  userAnswer: string;
  submitted: boolean;
  isHighlightedMissing?: boolean;
  onAnswerChange: (exerciseId: string, value: string) => void;
}

const OPTION_LETTERS = ["A", "B", "C", "D"] as const;

const BLANK_SPLIT_REGEX = /(_{3,})/g;

function renderPromptWithBlanks(params: {
  prompt: string;
  exerciseId: string;
  userAnswer: string;
  submitted: boolean;
  isCorrect: boolean;
}) {
  const { prompt, exerciseId, userAnswer, submitted, isCorrect } = params;
  const parts = prompt.split(BLANK_SPLIT_REGEX);
  if (parts.length <= 1) {
    return prompt;
  }

  const hasAnswer = userAnswer.trim().length > 0;

  return parts.map((part, idx) => {
    if (!/^_{3,}$/.test(part)) {
      return <React.Fragment key={`${exerciseId}-txt-${idx}`}>{part}</React.Fragment>;
    }

    return (
      <span
        key={`${exerciseId}-blank-${idx}`}
        className={cn(
          "mx-1 inline-flex min-w-[4.75rem] items-baseline justify-center rounded-t-md border-b-[1.5px] px-2 pb-0.5 text-center transition-colors",
          submitted && isCorrect
            ? "border-success bg-success-bg/75 font-semibold text-success"
            : submitted && !isCorrect
            ? "border-error bg-error-bg/75 font-semibold text-error line-through decoration-error/60"
            : hasAnswer
            ? "border-accent-600 bg-accent-50/85 font-semibold text-accent-700"
            : "border-accent-500/55 bg-accent-50/35 text-ink-muted"
        )}
      >
        {hasAnswer ? userAnswer : "\u00A0"}
      </span>
    );
  });
}

export function GrammarQuizQuestionCard({
  exercise,
  index,
  userAnswer,
  submitted,
  isHighlightedMissing = false,
  onAnswerChange,
}: GrammarQuizQuestionCardProps) {
  const isCorrect =
    submitted && evaluateAnswerMatch(userAnswer, exercise.acceptedAnswers);

  const isErrorId = exercise.type === "error_identification";
  const isChoice =
    (exercise.type === "multiple_choice" || isErrorId) &&
    Boolean(exercise.options && exercise.options.length > 0);

  const parsedSegments = React.useMemo(
    () => (isErrorId ? parseErrorIdentificationPrompt(exercise.prompt) : null),
    [exercise.prompt, isErrorId]
  );

  const partLabel = isErrorId
    ? "Part B • Written Expression"
    : exercise.toeflPart === "structure" || (exercise.options?.length ?? 0) === 4
    ? "Part A • Structure"
    : "Latihan Dasar";

  return (
    <div
      id={getQuizQuestionDomId(exercise.id)}
      className={cn(
        "scroll-mt-24 rounded-2xl border p-4 sm:p-5 space-y-3.5 transition-all duration-200",
        isHighlightedMissing && !submitted
          ? "border-warning bg-warning-bg/35 ring-2 ring-warning/30"
          : "border-border bg-surface-subtle/40"
      )}
    >
      <div className="flex flex-wrap items-center gap-2">
        <span className="inline-flex h-6 min-w-6 items-center justify-center rounded-lg bg-navy-900 px-1.5 font-display text-xs font-bold text-white">
          {index + 1}
        </span>
        <Badge variant={isErrorId ? "warning" : "info"}>{partLabel}</Badge>
        {isHighlightedMissing && !submitted && (
          <Badge variant="warning" dot>
            Belum dijawab
          </Badge>
        )}
        {exercise.source === "ai_gemini" && (
          <Badge variant="accent">
            <Sparkles className="h-3 w-3" aria-hidden="true" />
            AI TOEFL
          </Badge>
        )}
        {exercise.topicTitle && (
          <Badge variant="neutral">
            {exercise.topicTitle}
            {exercise.topicLevel ? ` (${exercise.topicLevel})` : ""}
          </Badge>
        )}
      </div>

      {isErrorId && parsedSegments ? (
        <div className="space-y-2">
          <p className="text-xs font-medium text-ink-muted">
            Klik bagian bergaris bawah (<strong className="text-navy-900">A–D</strong>)
            atau pilih opsi di bawah yang secara tata bahasa{" "}
            <strong className="text-navy-900">SALAH</strong>:
          </p>
          <p className="text-[15px] sm:text-base font-medium leading-[2.35] text-navy-900">
            {parsedSegments.map((seg, segIdx) => {
              if (seg.kind !== "marked") {
                return (
                  <React.Fragment key={`${exercise.id}-seg-${segIdx}`}>
                    {seg.text}
                  </React.Fragment>
                );
              }

              const optIdx = seg.label
                ? OPTION_LETTERS.indexOf(seg.label)
                : -1;
              const mappedOpt =
                optIdx >= 0 && exercise.options?.[optIdx]
                  ? exercise.options[optIdx]
                  : seg.text;
              const isSegSelected = userAnswer === mappedOpt;
              const isSegAccepted = evaluateAnswerMatch(
                mappedOpt,
                exercise.acceptedAnswers
              );

              return (
                <button
                  key={`${exercise.id}-seg-${segIdx}`}
                  type="button"
                  disabled={submitted}
                  aria-pressed={isSegSelected}
                  onClick={() => onAnswerChange(exercise.id, mappedOpt)}
                  className={cn(
                    "group inline-flex flex-col items-center align-baseline rounded-md px-0.5 transition-colors cursor-pointer disabled:cursor-default focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-500/40",
                    !submitted &&
                      !isSegSelected &&
                      "hover:bg-accent-50/60",
                    !submitted && isSegSelected && "bg-accent-50/90 px-1",
                    submitted && isSegAccepted && "bg-success-bg/80 px-1",
                    submitted &&
                      isSegSelected &&
                      !isSegAccepted &&
                      "bg-error-bg/80 px-1"
                  )}
                >
                  <span
                    className={cn(
                      "border-b-[1.5px] pb-0.5 font-medium transition-colors leading-snug",
                      submitted && isSegAccepted
                        ? "border-success font-semibold text-success"
                        : submitted && isSegSelected && !isSegAccepted
                        ? "border-error font-semibold text-error line-through decoration-error/60"
                        : isSegSelected
                        ? "border-accent-600 font-semibold text-accent-700"
                        : "border-accent-500/55 text-navy-900 group-hover:border-accent-600"
                    )}
                  >
                    {seg.text}
                  </span>
                  <span
                    className={cn(
                      "mt-0.5 text-[10px] font-bold tracking-wider leading-none transition-colors",
                      submitted && isSegAccepted
                        ? "text-success"
                        : submitted && isSegSelected && !isSegAccepted
                        ? "text-error"
                        : isSegSelected
                        ? "text-accent-600"
                        : "text-ink-muted group-hover:text-accent-600"
                    )}
                  >
                    {seg.label}
                  </span>
                </button>
              );
            })}
          </p>
        </div>
      ) : (
        <p className="text-[15px] sm:text-base font-medium leading-relaxed text-navy-900">
          {renderPromptWithBlanks({
            prompt: exercise.prompt,
            exerciseId: exercise.id,
            userAnswer,
            submitted,
            isCorrect,
          })}
        </p>
      )}

      {isChoice && exercise.options ? (
        <div
          className={cn(
            "grid gap-2.5",
            exercise.options.length === 4 ? "sm:grid-cols-2" : "sm:grid-cols-3"
          )}
        >
          {exercise.options.map((opt, optIdx) => {
            const letter = OPTION_LETTERS[optIdx] ?? String(optIdx + 1);
            const isSelected = userAnswer === opt;
            const isAcceptedOpt = evaluateAnswerMatch(
              opt,
              exercise.acceptedAnswers
            );

            return (
              <button
                key={`${exercise.id}-opt-${optIdx}`}
                type="button"
                disabled={submitted}
                onClick={() => onAnswerChange(exercise.id, opt)}
                className={cn(
                  "flex items-center gap-2.5 rounded-xl border px-3.5 py-2.5 text-left text-sm font-medium transition-colors cursor-pointer disabled:cursor-default",
                  submitted && isAcceptedOpt
                    ? "border-success bg-success-bg text-success"
                    : submitted && isSelected && !isAcceptedOpt
                    ? "border-error bg-error-bg text-error"
                    : isSelected
                    ? "border-accent-600 bg-accent-50 text-accent-700"
                    : "border-border-strong bg-surface text-navy-900 hover:bg-surface-subtle"
                )}
              >
                <span
                  className={cn(
                    "flex h-6 w-6 shrink-0 items-center justify-center rounded-lg text-xs font-bold",
                    submitted && isAcceptedOpt
                      ? "bg-success text-white"
                      : submitted && isSelected && !isAcceptedOpt
                      ? "bg-error text-white"
                      : isSelected
                      ? "bg-accent-600 text-white"
                      : "bg-surface-subtle text-ink-secondary"
                  )}
                >
                  {letter}
                </span>
                <span className="leading-snug">{opt}</span>
              </button>
            );
          })}
        </div>
      ) : (
        <div className="space-y-1.5 max-w-md">
          <Input
            aria-label={`Jawaban soal ${index + 1}`}
            value={userAnswer}
            disabled={submitted}
            onChange={(e) => onAnswerChange(exercise.id, e.target.value)}
            placeholder="Ketik jawaban singkat Anda..."
            hasError={submitted && !isCorrect}
          />
          {exercise.hint && !submitted && (
            <p className="text-xs text-ink-muted">Petunjuk: {exercise.hint}</p>
          )}
        </div>
      )}

      {submitted && (
        <div
          role="status"
          className={cn(
            "flex items-start gap-2.5 rounded-xl border px-3.5 py-3 text-xs leading-relaxed",
            isCorrect
              ? "border-success-border bg-success-bg/70 text-navy-900"
              : "border-error-border bg-error-bg/70 text-navy-900"
          )}
        >
          {isCorrect ? (
            <CheckCircle2
              className="mt-0.5 h-4 w-4 shrink-0 text-success"
              aria-hidden="true"
            />
          ) : (
            <AlertCircle
              className="mt-0.5 h-4 w-4 shrink-0 text-error"
              aria-hidden="true"
            />
          )}
          <div className="space-y-1">
            <p>
              <strong>
                {isCorrect
                  ? "Benar!"
                  : isErrorId
                  ? `Belum tepat. Bagian yang salah adalah "${exercise.acceptedAnswers[0]}"`
                  : `Belum tepat. Jawaban benar: "${exercise.acceptedAnswers[0]}"`}
              </strong>
            </p>
            {exercise.correction && (
              <p className="font-semibold text-success">
                Perbaikan yang tepat: &ldquo;{exercise.correction}&rdquo;
              </p>
            )}
            <p className="text-ink-secondary">{exercise.explanation}</p>
          </div>
        </div>
      )}
    </div>
  );
}
