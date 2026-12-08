"use client";

import * as React from "react";
import {
  AlertCircle,
  CheckCircle2,
  Clock,
  Eye,
  EyeOff,
  Headphones,
  Pause,
  Play,
  RotateCcw,
} from "lucide-react";
import { LISTENING_EXERCISES } from "@/data/listening/listeningExercises";
import { useLearningProgress } from "@/hooks/useLearningProgress";
import { getTopicQuizSummary } from "@/lib/storage/learningStorage";
import {
  isBrowserSpeechSupported,
  pauseSpeech,
  resumeSpeech,
  speakEnglishSequence,
  stopSpeech,
} from "@/components/vocabulary/speechHelper";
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

type PlaybackState = "idle" | "playing" | "paused";

export function ListeningLabClient() {
  const { state, isHydrated, recordQuizResult } = useLearningProgress();
  const [selectedId, setSelectedId] = React.useState(LISTENING_EXERCISES[0].id);
  const [playbackState, setPlaybackState] = React.useState<PlaybackState>("idle");
  const [playbackRate, setPlaybackRate] = React.useState<number>(0.9);
  const [activeLineIndex, setActiveLineIndex] = React.useState<number | null>(
    null
  );
  const [selectedAnswers, setSelectedAnswers] = React.useState<
    Record<string, number>
  >({});
  const [submitted, setSubmitted] = React.useState(false);
  const [showTranscript, setShowTranscript] = React.useState(false);
  const [validationError, setValidationError] = React.useState<string | null>(
    null
  );

  React.useEffect(() => {
    return () => {
      stopSpeech();
    };
  }, []);

  if (!isHydrated) {
    return (
      <div className="space-y-4" aria-busy="true" aria-label="Memuat Listening Lab">
        <div className="h-32 animate-pulse rounded-2xl bg-surface-subtle border border-border" />
        <div className="h-72 animate-pulse rounded-2xl bg-surface-subtle border border-border" />
      </div>
    );
  }

  const speechSupported = isBrowserSpeechSupported();
  const activeExercise =
    LISTENING_EXERCISES.find((ex) => ex.id === selectedId) ??
    LISTENING_EXERCISES[0];
  const summary = getTopicQuizSummary(state.quizAttempts, activeExercise.id);

  const handleSelectExercise = (id: string) => {
    stopSpeech();
    setSelectedId(id);
    setPlaybackState("idle");
    setActiveLineIndex(null);
    setSelectedAnswers({});
    setSubmitted(false);
    setShowTranscript(false);
    setValidationError(null);
  };

  const startPlayback = (rateOverride?: number) => {
    const rate = rateOverride ?? playbackRate;
    setPlaybackState("playing");
    speakEnglishSequence(
      activeExercise.transcript.map((line) => line.english),
      {
        rate,
        onLineStart: (idx) => setActiveLineIndex(idx),
        onEnd: () => {
          setPlaybackState("idle");
          setActiveLineIndex(null);
        },
      }
    );
  };

  const handlePlayPause = () => {
    if (playbackState === "idle") {
      startPlayback();
    } else if (playbackState === "playing") {
      pauseSpeech();
      setPlaybackState("paused");
    } else {
      resumeSpeech();
      setPlaybackState("playing");
    }
  };

  const handleReplay = () => {
    stopSpeech();
    startPlayback();
  };

  const handleSubmitQuiz = (event: React.FormEvent) => {
    event.preventDefault();
    const hasUnanswered = activeExercise.questions.some(
      (q) => typeof selectedAnswers[q.id] !== "number"
    );
    if (hasUnanswered) {
      setValidationError(
        "Jawab seluruh pertanyaan pemahaman terlebih dahulu sebelum memeriksa hasil."
      );
      return;
    }

    const score = activeExercise.questions.reduce(
      (total, q) => total + (selectedAnswers[q.id] === q.correctIndex ? 1 : 0),
      0
    );

    setValidationError(null);
    setSubmitted(true);
    setShowTranscript(true);
    recordQuizResult({
      lessonId: activeExercise.id,
      skill: "listening",
      title: `Listening: ${activeExercise.title}`,
      score,
      totalQuestions: activeExercise.questions.length,
      durationMinutes: activeExercise.estimatedMinutes,
      path: "/listening",
    });
  };

  const currentScore = submitted
    ? activeExercise.questions.reduce(
        (total, q) =>
          total + (selectedAnswers[q.id] === q.correctIndex ? 1 : 0),
        0
      )
    : 0;

  return (
    <div className="space-y-6">
      <Card variant="elevated">
        <CardHeader>
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <div className="space-y-1">
              <div className="flex items-center gap-2">
                <Headphones className="h-5 w-5 text-accent-600" aria-hidden="true" />
                <CardTitle className="text-xl">Listening Lab</CardTitle>
              </div>
              <CardDescription>
                Dengarkan audio dari level dasar hingga diskusi C2, jawab kuis
                pemahaman, lalu buka transkrip untuk mengevaluasi pendengaran.
              </CardDescription>
            </div>
            <Badge variant="navy">
              {LISTENING_EXERCISES.length} latihan audio
            </Badge>
          </div>
        </CardHeader>

        <CardContent>
          <div className="grid gap-2.5 sm:grid-cols-2 lg:grid-cols-5">
            {LISTENING_EXERCISES.map((ex) => {
              const isSelected = ex.id === activeExercise.id;
              const exSummary = getTopicQuizSummary(state.quizAttempts, ex.id);

              return (
                <button
                  key={ex.id}
                  type="button"
                  onClick={() => handleSelectExercise(ex.id)}
                  className={cn(
                    "rounded-xl border p-3 text-left transition-colors cursor-pointer space-y-1.5",
                    isSelected
                      ? "border-navy-900 bg-navy-900 text-white"
                      : "border-border bg-surface hover:bg-surface-subtle/60"
                  )}
                >
                  <div className="flex items-center justify-between gap-1.5">
                    <span
                      className={cn(
                        "rounded-full px-2 py-0.5 text-[10px] font-semibold",
                        isSelected
                          ? "bg-white/15 text-white"
                          : "bg-accent-50 text-accent-700"
                      )}
                    >
                      {ex.level}
                    </span>
                    {exSummary && (
                      <span
                        className={cn(
                          "text-[10px] font-semibold",
                          isSelected ? "text-emerald-200" : "text-success"
                        )}
                      >
                        {exSummary.bestScore}/{exSummary.totalQuestions}
                      </span>
                    )}
                  </div>
                  <p
                    className={cn(
                      "font-display text-xs font-semibold leading-snug",
                      isSelected ? "text-white" : "text-navy-900"
                    )}
                  >
                    {ex.order}. {ex.title}
                  </p>
                </button>
              );
            })}
          </div>
        </CardContent>
      </Card>

      <Card variant="navy">
        <CardContent className="p-6 sm:p-7 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex flex-wrap items-center gap-2">
              <Badge className="border-white/20 bg-white/10 text-white">
                {activeExercise.level}
              </Badge>
              <Badge className="border-white/20 bg-white/10 text-white">
                <Clock className="h-3.5 w-3.5" aria-hidden="true" />
                {activeExercise.estimatedMinutes} mnt
              </Badge>
              {summary && (
                <Badge className="border-emerald-300/40 bg-emerald-500/25 text-emerald-100">
                  Skor Terbaik: {summary.bestScore}/{summary.totalQuestions}
                </Badge>
              )}
            </div>

            <div className="flex items-center gap-1.5">
              <Button
                type="button"
                size="sm"
                variant={playbackRate === 0.75 ? "accent" : "secondary"}
                onClick={() => setPlaybackRate(0.75)}
              >
                0.75x Lambat
              </Button>
              <Button
                type="button"
                size="sm"
                variant={playbackRate === 0.9 ? "accent" : "secondary"}
                onClick={() => setPlaybackRate(0.9)}
              >
                Normal
              </Button>
            </div>
          </div>

          <div className="space-y-1">
            <h2 className="font-display text-xl sm:text-2xl font-bold text-white">
              {activeExercise.title}
            </h2>
            <p className="text-sm text-slate-200">{activeExercise.objective}</p>
          </div>

          {speechSupported ? (
            <div className="flex flex-wrap items-center gap-3 pt-1">
              <Button
                type="button"
                variant="accent"
                onClick={handlePlayPause}
              >
                {playbackState === "playing" ? (
                  <>
                    <Pause className="h-4 w-4" aria-hidden="true" />
                    Jeda Audio
                  </>
                ) : playbackState === "paused" ? (
                  <>
                    <Play className="h-4 w-4" aria-hidden="true" />
                    Lanjutkan
                  </>
                ) : (
                  <>
                    <Play className="h-4 w-4" aria-hidden="true" />
                    Putar Audio
                  </>
                )}
              </Button>

              <Button
                type="button"
                variant="secondary"
                onClick={handleReplay}
              >
                <RotateCcw className="h-4 w-4" aria-hidden="true" />
                Ulangi dari Awal
              </Button>

              {playbackState !== "idle" && activeLineIndex !== null && (
                <span className="text-xs text-indigo-100">
                  Memutar baris {activeLineIndex + 1} dari{" "}
                  {activeExercise.transcript.length}...
                </span>
              )}
            </div>
          ) : (
            <div className="rounded-xl border border-amber-300/40 bg-amber-500/20 p-3.5 text-xs text-amber-100">
              Browser Anda tidak mendukung fitur audio Web Speech API. Anda
              tetap dapat membuka transkrip di bawah untuk berlatih membaca
              dialog.
            </div>
          )}
        </CardContent>
      </Card>

      <Card variant="elevated">
        <CardHeader>
          <CardTitle className="text-lg">Pertanyaan Pemahaman Audio</CardTitle>
          <CardDescription>
            Cobalah jawab berdasarkan audio yang Anda dengar sebelum membuka
            transkrip lengkap.
          </CardDescription>
        </CardHeader>

        <form onSubmit={handleSubmitQuiz}>
          <CardContent className="space-y-5">
            {activeExercise.questions.map((q, idx) => {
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
                          onClick={() => {
                            setSelectedAnswers((prev) => ({
                              ...prev,
                              [q.id]: optIdx,
                            }));
                            if (validationError) setValidationError(null);
                          }}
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

            {validationError && (
              <div
                role="alert"
                className="flex items-center gap-2 rounded-xl border border-warning-border bg-warning-bg px-4 py-3 text-sm font-medium text-navy-900"
              >
                <AlertCircle className="h-4 w-4 shrink-0 text-warning" aria-hidden="true" />
                <span>{validationError}</span>
              </div>
            )}

            {submitted && (
              <div
                role="status"
                className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-success-border bg-success-bg/60 p-4"
              >
                <div>
                  <p className="font-display text-base font-bold text-navy-900">
                    Skor Listening: {currentScore} /{" "}
                    {activeExercise.questions.length}
                  </p>
                  <p className="text-xs text-ink-secondary">
                    Transkrip sekarang terbuka di bawah untuk membantu Anda
                    memeriksa setiap kalimat.
                  </p>
                </div>
                <Badge variant="success">
                  {Math.round(
                    (currentScore / activeExercise.questions.length) * 100
                  )}
                  %
                </Badge>
              </div>
            )}
          </CardContent>

          <CardFooter className="flex-wrap justify-between gap-3">
            <Button
              type="button"
              variant="outline"
              disabled={!submitted && speechSupported}
              onClick={() => setShowTranscript((prev) => !prev)}
            >
              {showTranscript ? (
                <>
                  <EyeOff className="h-4 w-4" aria-hidden="true" />
                  Sembunyikan Transkrip
                </>
              ) : (
                <>
                  <Eye className="h-4 w-4" aria-hidden="true" />
                  {submitted || !speechSupported
                    ? "Lihat Transkrip"
                    : "Transkrip Terbuka Setelah Menjawab"}
                </>
              )}
            </Button>

            {!submitted ? (
              <Button type="submit" variant="accent">
                Periksa & Buka Transkrip
              </Button>
            ) : (
              <Button
                type="button"
                variant="secondary"
                onClick={() => {
                  setSelectedAnswers({});
                  setSubmitted(false);
                  setShowTranscript(false);
                }}
              >
                <RotateCcw className="h-4 w-4" aria-hidden="true" />
                Ulangi Kuis
              </Button>
            )}
          </CardFooter>
        </form>
      </Card>

      {showTranscript && (
        <Card>
          <CardHeader>
            <CardTitle className="text-base">Transkrip Audio</CardTitle>
            <CardDescription>
              Putar ulang audio sambil membaca teks berikut untuk melatih
              pengenalan bunyi kata.
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-3">
            {activeExercise.transcript.map((line, idx) => (
              <div
                key={`${line.english}-${idx}`}
                className={cn(
                  "rounded-xl border p-3.5 space-y-1 transition-colors",
                  activeLineIndex === idx
                    ? "border-accent-600 bg-accent-50/60"
                    : "border-border bg-surface-subtle/40"
                )}
              >
                {line.speaker && (
                  <p className="text-[11px] font-bold uppercase tracking-wider text-accent-700">
                    {line.speaker}
                  </p>
                )}
                <p className="font-display text-sm font-semibold text-navy-900">
                  {line.english}
                </p>
                <p className="text-xs text-ink-secondary">{line.indonesian}</p>
              </div>
            ))}
          </CardContent>
        </Card>
      )}
    </div>
  );
}
