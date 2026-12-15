"use client";

import * as React from "react";
import {
  AlertCircle,
  ArrowRight,
  BookOpen,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  Clock,
  FileEdit,
  Headphones,
  Lightbulb,
  List,
  Lock,
  Play,
  RotateCcw,
  Shuffle,
  Sparkles,
  Square,
  Unlock,
  Volume2,
  Wand2,
  X,
} from "lucide-react";
import { TOEFL_LISTENING_SETS } from "@/data/toefl/toeflListeningSets";
import { useLearningProgress } from "@/hooks/useLearningProgress";
import { getTopicQuizSummary } from "@/lib/storage/learningStorage";
import {
  TOEFL_LISTENING_FORMAT_META,
  TOEFL_LISTENING_TYPE_META,
  analyzeToeflListeningResult,
  getShortDialogueExchangeLines,
} from "@/lib/toefl/toeflListeningUtils";
import {
  isBrowserSpeechSupported,
  speakEnglishPhrase,
  speakEnglishSequence,
  stopSpeech,
} from "@/components/vocabulary/speechHelper";
import type { ToeflListeningFormat, ToeflListeningSet } from "@/types/toefl";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/Card";
import { Input } from "@/components/ui/Input";
import { ProgressBar } from "@/components/ui/ProgressBar";
import { Textarea } from "@/components/ui/Textarea";
import { cn } from "@/lib/utils/cn";

type ListeningExamStage =
  | "briefing"
  | "playing_audio"
  | "answering"
  | "submitted";

const FORMAT_OPTIONS: ToeflListeningFormat[] = [
  "short_dialogue",
  "campus_conversation",
  "academic_lecture",
];

function formatTimer(totalSeconds: number): string {
  const safe = Math.max(0, totalSeconds);
  const mins = Math.floor(safe / 60);
  const secs = safe % 60;
  return `${String(mins).padStart(2, "0")}:${String(secs).padStart(2, "0")}`;
}

export function ToeflListeningExamClient() {
  const { state, isHydrated, recordQuizResult } = useLearningProgress();

  const [selectedFormat, setSelectedFormat] =
    React.useState<ToeflListeningFormat>("campus_conversation");
  const [activeSetId, setActiveSetId] = React.useState<string | null>(null);
  const [customSets, setCustomSets] = React.useState<ToeflListeningSet[]>([]);
  const [showDrawer, setShowDrawer] = React.useState(false);

  const [customTopicInput, setCustomTopicInput] = React.useState("");
  const [isGenerating, setIsGenerating] = React.useState(false);
  const [generatingMode, setGeneratingMode] = React.useState<
    "random_topic" | "custom_topic" | null
  >(null);
  const [genNotice, setGenNotice] = React.useState<string | null>(null);

  const [examStage, setExamStage] =
    React.useState<ListeningExamStage>("briefing");
  const [activeLineIndex, setActiveLineIndex] = React.useState<number>(0);
  const [noteText, setNoteText] = React.useState("");
  const [selectedAnswers, setSelectedAnswers] = React.useState<
    Record<string, number>
  >({});
  const [secondsLeft, setSecondsLeft] = React.useState<number>(
    TOEFL_LISTENING_SETS[0].answerTimeSeconds
  );
  const [elapsedSeconds, setElapsedSeconds] = React.useState<number>(0);
  const [timerExpired, setTimerExpired] = React.useState(false);
  const [validationError, setValidationError] = React.useState<string | null>(
    null
  );
  const [playingReviewIdx, setPlayingReviewIdx] = React.useState<number | null>(
    null
  );
  const [currentExchangeIdx, setCurrentExchangeIdx] = React.useState(0);
  const [confirmCancel, setConfirmCancel] = React.useState(false);

  const onTimeoutRef = React.useRef<() => void>(() => {});
  const examTopRef = React.useRef<HTMLDivElement>(null);

  const allSets = [...customSets, ...TOEFL_LISTENING_SETS];
  const formatMatches = allSets.filter((s) => s.format === selectedFormat);
  const activeSet =
    (activeSetId ? allSets.find((s) => s.id === activeSetId) : undefined) ??
    formatMatches[0] ??
    allSets[0] ??
    TOEFL_LISTENING_SETS[0];

  const finalizeExamSubmission = React.useCallback(
    (
      timedOut: boolean,
      setToGrade: ToeflListeningSet,
      currentAnswers: Record<string, number>,
      remainingSecs: number
    ) => {
      stopSpeech();
      const totalSecs = setToGrade.answerTimeSeconds;
      const usedSecs = timedOut
        ? totalSecs
        : Math.max(1, totalSecs - remainingSecs);
      const analysis = analyzeToeflListeningResult(
        setToGrade.questions,
        currentAnswers
      );

      setElapsedSeconds(usedSecs);
      setTimerExpired(timedOut);
      setValidationError(null);
      setConfirmCancel(false);
      setPlayingReviewIdx(null);
      setExamStage("submitted");

      const loggedMinutes = Math.max(2, Math.round((usedSecs + 90) / 60));
      recordQuizResult({
        lessonId: setToGrade.id,
        skill: "listening",
        title: `TOEFL Listening: ${setToGrade.title}`,
        score: analysis.correctCount,
        totalQuestions: analysis.totalQuestions,
        durationMinutes: loggedMinutes,
        path: "/toefl",
      });
    },
    [recordQuizResult]
  );

  React.useEffect(() => {
    onTimeoutRef.current = () => {
      finalizeExamSubmission(true, activeSet, selectedAnswers, 0);
    };
  }, [finalizeExamSubmission, activeSet, selectedAnswers]);

  React.useEffect(() => {
    if (examStage !== "answering") return;
    const timerId = window.setInterval(() => {
      setSecondsLeft((prev) => {
        if (prev <= 1) {
          window.clearInterval(timerId);
          window.setTimeout(() => onTimeoutRef.current(), 0);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => window.clearInterval(timerId);
  }, [examStage]);

  React.useEffect(() => {
    return () => {
      stopSpeech();
    };
  }, []);

  if (!isHydrated) {
    return (
      <div
        className="space-y-4"
        aria-busy="true"
        aria-label="Memuat TOEFL Listening Exam Mode"
      >
        <div className="h-28 animate-pulse rounded-2xl border border-border bg-surface-subtle" />
        <div className="h-72 animate-pulse rounded-2xl border border-border bg-surface-subtle" />
      </div>
    );
  }

  const speechSupported = isBrowserSpeechSupported();
  const isExamRunning =
    examStage === "playing_audio" || examStage === "answering";
  const bestSummary = getTopicQuizSummary(state.quizAttempts, activeSet.id);
  const answeredCount = activeSet.questions.filter(
    (q) => typeof selectedAnswers[q.id] === "number"
  ).length;
  const allAnswered = answeredCount === activeSet.questions.length;

  const resetForSet = (targetSet: ToeflListeningSet) => {
    stopSpeech();
    setExamStage("briefing");
    setActiveLineIndex(0);
    setCurrentExchangeIdx(0);
    setConfirmCancel(false);
    setNoteText("");
    setSelectedAnswers({});
    setSecondsLeft(targetSet.answerTimeSeconds);
    setElapsedSeconds(0);
    setTimerExpired(false);
    setValidationError(null);
    setPlayingReviewIdx(null);
  };

  const handleSelectFormat = (nextFormat: ToeflListeningFormat) => {
    setSelectedFormat(nextFormat);
    setGenNotice(null);
    const match = allSets.find((s) => s.format === nextFormat) ?? allSets[0];
    if (match) {
      setActiveSetId(match.id);
      resetForSet(match);
    }
  };

  const handleSelectFromDrawer = (targetSet: ToeflListeningSet) => {
    setSelectedFormat(targetSet.format);
    setActiveSetId(targetSet.id);
    resetForSet(targetSet);
    setShowDrawer(false);
    setGenNotice(null);
  };

  const cycleLocalFallback = (notice?: string): boolean => {
    const pool = allSets.filter((s) => s.format === selectedFormat);
    const sourcePool = pool.length > 1 ? pool : allSets;
    if (sourcePool.length <= 1) return false;
    const currentIdx = sourcePool.findIndex((s) => s.id === activeSet.id);
    const nextItem = sourcePool[(currentIdx + 1) % sourcePool.length];
    setSelectedFormat(nextItem.format);
    setActiveSetId(nextItem.id);
    resetForSet(nextItem);
    if (notice) setGenNotice(notice);
    return true;
  };

  const handleDeleteCustomSet = (id: string) => {
    const remaining = allSets.filter((s) => s.id !== id);
    const fallback =
      remaining.find((s) => s.format === selectedFormat) ??
      remaining[0] ??
      TOEFL_LISTENING_SETS[0];
    setCustomSets((prev) => prev.filter((s) => s.id !== id));
    if (activeSet.id === id) {
      setActiveSetId(fallback.id);
      resetForSet(fallback);
    }
  };

  const handleGenerateSet = async (mode: "random_topic" | "custom_topic") => {
    const trimmed = customTopicInput.trim();
    if (mode === "custom_topic" && trimmed.length < 2) {
      setGenNotice(
        "Masukkan topik audio minimal 2 karakter (mis. Konsultasi beasiswa atau Kuliah geologi)."
      );
      return;
    }

    setIsGenerating(true);
    setGeneratingMode(mode);
    setGenNotice(null);

    try {
      const excludeTitles = allSets
        .filter((s) => s.format === selectedFormat)
        .map((s) => s.title);

      const res = await fetch("/api/toefl-listening", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          mode,
          format: selectedFormat,
          level: state.profile.startingLevel === "C1" || state.profile.startingLevel === "C2" ? "C1" : "B2",
          topic: mode === "custom_topic" ? trimmed : undefined,
          excludeTitles,
        }),
      });

      const payload = (await res.json()) as {
        exerciseSet?: ToeflListeningSet | null;
        error?: string;
      };

      if (!res.ok || !payload.exerciseSet) {
        if (mode === "random_topic") {
          const cycled = cycleLocalFallback(
            payload.error
              ? `${payload.error} Beralih ke paket audio kurasi berikutnya.`
              : "Menampilkan paket audio kurasi berikutnya."
          );
          if (cycled) return;
        }
        setGenNotice(
          payload.error ??
            "Generator AI belum tersedia. Pilih paket audio kurasi dari Daftar Paket Audio."
        );
        return;
      }

      const generated = payload.exerciseSet;
      setCustomSets((prev) => [generated, ...prev]);
      setSelectedFormat(generated.format);
      setActiveSetId(generated.id);
      resetForSet(generated);
      setShowDrawer(false);
      if (mode === "custom_topic") {
        setCustomTopicInput("");
      }
      setGenNotice(
        `Paket TOEFL Listening baru (${TOEFL_LISTENING_FORMAT_META[generated.format].shortLabel}) siap diujikan.`
      );
    } catch {
      if (mode === "random_topic") {
        const cycled = cycleLocalFallback(
          "Koneksi AI sedang sibuk — beralih ke paket audio kurasi berikutnya."
        );
        if (cycled) return;
      }
      setGenNotice(
        "Terjadi gangguan jaringan saat membuat paket audio. Coba lagi sebentar."
      );
    } finally {
      setIsGenerating(false);
      setGeneratingMode(null);
    }
  };

  const playSegmentAt = (targetSet: ToeflListeningSet, exchangeIdx: number) => {
    stopSpeech();
    const segmentLines = getShortDialogueExchangeLines(targetSet, exchangeIdx);
    setActiveLineIndex(0);
    setConfirmCancel(false);
    setValidationError(null);
    setExamStage("playing_audio");

    speakEnglishSequence(
      segmentLines.map((line) => line.english),
      {
        rate: 0.95,
        pauseBetweenMs: 450,
        speakers: segmentLines.map((line) => line.speaker),
        onLineStart: (idx) => setActiveLineIndex(idx),
        onEnd: () => {
          setExamStage("answering");
        },
      }
    );
  };

  const handleStartListeningExam = () => {
    setSelectedAnswers({});
    setSecondsLeft(activeSet.answerTimeSeconds);
    setElapsedSeconds(0);
    setTimerExpired(false);
    setPlayingReviewIdx(null);
    setCurrentExchangeIdx(0);
    setShowDrawer(false);
    examTopRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
    playSegmentAt(activeSet, 0);
  };

  const handleNextShortExchange = () => {
    const activeQuestion = activeSet.questions[currentExchangeIdx];
    if (
      activeQuestion &&
      typeof selectedAnswers[activeQuestion.id] !== "number"
    ) {
      setValidationError(
        `Pilih satu jawaban untuk Soal ${
          currentExchangeIdx + 1
        } sebelum lanjut ke dialog berikutnya.`
      );
      return;
    }

    const nextIdx = currentExchangeIdx + 1;
    setCurrentExchangeIdx(nextIdx);
    playSegmentAt(activeSet, nextIdx);
  };

  const handleManualSubmit = () => {
    if (!allAnswered) {
      setValidationError(
        `Masih ada ${
          activeSet.questions.length - answeredCount
        } soal belum terjawab. Lengkapi semua pilihan sebelum mengumpulkan.`
      );
      return;
    }
    finalizeExamSubmission(false, activeSet, selectedAnswers, secondsLeft);
    examTopRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  const handlePlayReviewLine = (idx: number, text: string) => {
    if (playingReviewIdx === idx) {
      stopSpeech();
      setPlayingReviewIdx(null);
      return;
    }
    setPlayingReviewIdx(idx);
    speakEnglishPhrase(text, 0.9, {
      onEnd: () => setPlayingReviewIdx(null),
    });
  };

  const analysis =
    examStage === "submitted"
      ? analyzeToeflListeningResult(activeSet.questions, selectedAnswers)
      : null;

  const isShortDialogue = activeSet.format === "short_dialogue";
  const totalExchanges = isShortDialogue ? activeSet.questions.length : 1;
  const activeAudioLines = getShortDialogueExchangeLines(
    activeSet,
    currentExchangeIdx
  );
  const activeLine =
    activeAudioLines[activeLineIndex] ?? activeAudioLines[0] ?? activeSet.transcript[0];
  const audioProgressPct =
    activeAudioLines.length > 0
      ? Math.round(((activeLineIndex + 1) / activeAudioLines.length) * 100)
      : 0;

  return (
    <div className="space-y-5">
      {!isExamRunning && (
        <Card variant="elevated">
        <CardHeader className="pb-3">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <div className="space-y-0.5">
              <div className="flex items-center gap-2">
                <Headphones className="h-5 w-5 text-accent-600" aria-hidden="true" />
                <CardTitle className="text-lg sm:text-xl">
                  TOEFL Listening — 1x Play Exam Mode
                </CardTitle>
              </div>
              <CardDescription>
                Audio diputar tepat 1 kali tanpa pause atau pelambatan tempo,
                transkrip terkunci selama ujian, lengkap dengan papan catatan.
              </CardDescription>
            </div>
            <div className="flex flex-wrap items-center gap-2 shrink-0">
              {bestSummary && (
                <Badge variant="success">
                  Skor Terbaik Paket Ini: {bestSummary.bestPercentage}%
                </Badge>
              )}
              <Button
                type="button"
                size="sm"
                variant={showDrawer ? "primary" : "outline"}
                aria-expanded={showDrawer}
                disabled={isExamRunning}
                onClick={() => setShowDrawer((prev) => !prev)}
              >
                <List className="h-3.5 w-3.5" aria-hidden="true" />
                Daftar Paket Audio
                {showDrawer ? (
                  <ChevronUp className="h-3.5 w-3.5" aria-hidden="true" />
                ) : (
                  <ChevronDown className="h-3.5 w-3.5" aria-hidden="true" />
                )}
              </Button>
            </div>
          </div>
        </CardHeader>

        <CardContent className="space-y-3.5">
          <div className="flex flex-wrap items-center gap-2">
            <span className="text-xs font-medium text-ink-muted">Format:</span>
            {FORMAT_OPTIONS.map((fmt) => (
              <Button
                key={fmt}
                type="button"
                size="sm"
                variant={selectedFormat === fmt ? "primary" : "outline"}
                disabled={isExamRunning}
                onClick={() => handleSelectFormat(fmt)}
              >
                {TOEFL_LISTENING_FORMAT_META[fmt].shortLabel}
              </Button>
            ))}
          </div>

          <form
            onSubmit={(e) => {
              e.preventDefault();
              void handleGenerateSet("custom_topic");
            }}
            className="flex flex-col gap-2 rounded-xl border border-border bg-surface-subtle/50 p-3 sm:flex-row sm:items-center"
          >
            <Button
              type="button"
              size="sm"
              variant="primary"
              isLoading={isGenerating && generatingMode === "random_topic"}
              disabled={isGenerating || isExamRunning}
              onClick={() => void handleGenerateSet("random_topic")}
              className="shrink-0"
            >
              <Shuffle className="h-3.5 w-3.5" aria-hidden="true" />
              Paket Audio Baru ({TOEFL_LISTENING_FORMAT_META[selectedFormat].shortLabel})
            </Button>

            <Input
              value={customTopicInput}
              onChange={(e) => {
                setCustomTopicInput(e.target.value);
                if (genNotice) setGenNotice(null);
              }}
              maxLength={120}
              aria-label="Topik audio TOEFL bebas"
              placeholder="Atau tulis topik (mis. Konsultasi beasiswa, Kuliah geologi)..."
              disabled={isGenerating || isExamRunning}
              className="flex-1"
            />

            <Button
              type="submit"
              size="sm"
              variant="accent"
              isLoading={isGenerating && generatingMode === "custom_topic"}
              disabled={
                isGenerating ||
                isExamRunning ||
                customTopicInput.trim().length < 2
              }
              className="shrink-0"
            >
              <Wand2 className="h-3.5 w-3.5" aria-hidden="true" />
              Buat Paket
            </Button>
          </form>

          {genNotice && (
            <p role="status" className="text-xs font-medium text-accent-700">
              {genNotice}
            </p>
          )}

          {showDrawer && !isExamRunning && (
            <div className="rounded-xl border border-border bg-surface-subtle/45 p-3.5 space-y-2.5">
              <div className="flex items-center justify-between gap-2">
                <p className="text-xs font-semibold uppercase tracking-wider text-navy-900">
                  Pilih Paket TOEFL Listening
                </p>
                <span className="text-[11px] text-ink-muted">
                  Klik kartu untuk memuat skenario audio
                </span>
              </div>
              <div className="grid gap-2 sm:grid-cols-2 lg:grid-cols-3">
                {allSets.map((item) => {
                  const isSelected = item.id === activeSet.id;
                  const itemSummary = getTopicQuizSummary(
                    state.quizAttempts,
                    item.id
                  );

                  return (
                    <div key={item.id} className="relative">
                      <button
                        type="button"
                        onClick={() => handleSelectFromDrawer(item)}
                        className={cn(
                          "w-full h-full rounded-xl border p-3 text-left transition-colors cursor-pointer space-y-1.5",
                          item.isAi && "pr-8",
                          isSelected
                            ? "border-navy-900 bg-navy-900 text-white"
                            : "border-border bg-surface hover:bg-surface-subtle"
                        )}
                      >
                        <div className="flex items-center justify-between gap-1.5">
                          <div className="flex items-center gap-1.5">
                            <span
                              className={cn(
                                "rounded-full px-2 py-0.5 text-[10px] font-semibold",
                                isSelected
                                  ? "bg-white/15 text-white"
                                  : "bg-accent-50 text-accent-700"
                              )}
                            >
                              {item.level}
                            </span>
                            {item.isAi && (
                              <span
                                className={cn(
                                  "rounded-full px-1.5 py-0.5 text-[10px] font-semibold",
                                  isSelected
                                    ? "bg-accent-500/30 text-white"
                                    : "bg-navy-900/10 text-navy-900"
                                )}
                              >
                                AI
                              </span>
                            )}
                          </div>
                          {itemSummary && (
                            <span
                              className={cn(
                                "text-[10px] font-semibold",
                                isSelected ? "text-emerald-200" : "text-success"
                              )}
                            >
                              ✓ {itemSummary.bestScore}/{itemSummary.totalQuestions}
                            </span>
                          )}
                        </div>
                        <p
                          className={cn(
                            "font-display text-xs font-semibold leading-snug",
                            isSelected ? "text-white" : "text-navy-900"
                          )}
                        >
                          {item.title}
                        </p>
                        <p
                          className={cn(
                            "text-[11px]",
                            isSelected ? "text-slate-300" : "text-ink-muted"
                          )}
                        >
                          {TOEFL_LISTENING_FORMAT_META[item.format].shortLabel} •{" "}
                          {item.questions.length} soal
                        </p>
                      </button>

                      {item.isAi && (
                        <button
                          type="button"
                          onClick={() => handleDeleteCustomSet(item.id)}
                          aria-label={`Hapus paket audio ${item.title}`}
                          className={cn(
                            "absolute top-2.5 right-2.5 inline-flex h-5 w-5 items-center justify-center rounded transition-colors cursor-pointer",
                            isSelected
                              ? "text-white/80 hover:bg-white/15 hover:text-white"
                              : "text-ink-muted hover:bg-surface-muted hover:text-navy-900"
                          )}
                        >
                          <X className="h-3.5 w-3.5" aria-hidden="true" />
                        </button>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          )}
        </CardContent>
      </Card>
      )}

      <div ref={examTopRef} className="scroll-mt-20 space-y-5">
        {examStage === "briefing" && (
          <Card variant="elevated">
            <CardContent className="p-6 sm:p-7 space-y-5">
              <div className="flex flex-wrap items-center gap-2">
                <Badge variant="navy">{activeSet.level}</Badge>
                <Badge variant="accent">
                  {TOEFL_LISTENING_FORMAT_META[activeSet.format].label}
                </Badge>
                {activeSet.isAi && (
                  <Badge variant="info">
                    <Sparkles className="h-3 w-3" aria-hidden="true" />
                    Paket AI Sesi Ini
                  </Badge>
                )}
              </div>

              <div className="space-y-1.5">
                <h3 className="font-display text-xl sm:text-2xl font-bold text-navy-900">
                  {activeSet.title}
                </h3>
                <p className="text-sm text-ink-secondary">
                  {activeSet.contextLabel} — terdiri dari{" "}
                  {activeSet.transcript.length} segmen audio dan{" "}
                  {activeSet.questions.length} soal TOEFL Listening (waktu jawab{" "}
                  {formatTimer(activeSet.answerTimeSeconds)} setelah audio
                  selesai).
                </p>
              </div>

              {!speechSupported && (
                <div
                  role="alert"
                  className="flex items-start gap-2.5 rounded-xl border border-warning-border bg-warning-bg px-4 py-3 text-xs text-navy-900"
                >
                  <AlertCircle className="h-4 w-4 text-warning shrink-0 mt-0.5" aria-hidden="true" />
                  <span>
                    Browser Anda belum mendukung Web Speech Synthesis untuk
                    memutar suara otomatis. Gunakan Chrome/Edge terbaru agar
                    audio Exam Mode terdengar, atau latih dikte di Listening Lab.
                  </span>
                </div>
              )}

              <div className="grid gap-3 sm:grid-cols-3">
                <div className="rounded-xl border border-border bg-surface-subtle/50 p-3.5 space-y-1">
                  <div className="flex items-center gap-1.5 text-xs font-semibold text-navy-900">
                    <Lock className="h-3.5 w-3.5 text-accent-600" aria-hidden="true" />
                    Audio 1x Putar Saja
                  </div>
                  <p className="text-xs text-ink-secondary">
                    Tidak ada tombol pause, replay, atau perlambatan tempo — sama
                    seperti ruang ujian TOEFL resmi.
                  </p>
                </div>

                <div className="rounded-xl border border-border bg-surface-subtle/50 p-3.5 space-y-1">
                  <div className="flex items-center gap-1.5 text-xs font-semibold text-navy-900">
                    <FileEdit className="h-3.5 w-3.5 text-accent-600" aria-hidden="true" />
                    Papan Catatan Tersedia
                  </div>
                  <p className="text-xs text-ink-secondary">
                    Gunakan scratchpad untuk mencatat poin pembicara, syarat, dan
                    perubahan sikap saat audio berjalan.
                  </p>
                </div>

                <div className="rounded-xl border border-border bg-surface-subtle/50 p-3.5 space-y-1">
                  <div className="flex items-center gap-1.5 text-xs font-semibold text-navy-900">
                    <Clock className="h-3.5 w-3.5 text-accent-600" aria-hidden="true" />
                    Transkrip Terbuka di Akhir
                  </div>
                  <p className="text-xs text-ink-secondary">
                    Transkrip &amp; pemutar ulang per baris baru terbuka setelah
                    Anda mengumpulkan jawaban untuk bahan evaluasi.
                  </p>
                </div>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
                <p className="text-xs text-ink-muted">
                  Pastikan volume perangkat aktif sebelum memulai pemutaran.
                </p>
                <Button type="button" size="md" onClick={handleStartListeningExam}>
                  <Play className="h-4 w-4" aria-hidden="true" />
                  Mulai Putar Audio (1x Kesempatan)
                </Button>
              </div>
            </CardContent>
          </Card>
        )}

        {examStage === "playing_audio" && (
          <div className="grid gap-5 lg:grid-cols-12">
            <Card variant="navy" className="lg:col-span-7">
              <CardContent className="p-6 sm:p-7 space-y-5">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex flex-wrap items-center gap-2">
                    <Badge className="border-emerald-300/40 bg-emerald-500/25 text-emerald-100">
                      <Volume2 className="h-3.5 w-3.5" aria-hidden="true" />
                      Audio Sedang Diputar
                    </Badge>
                    <Badge className="border-white/20 bg-white/10 text-white">
                      <Lock className="h-3 w-3" aria-hidden="true" />
                      1x Putar — Replay Terkunci
                    </Badge>
                    {isShortDialogue && (
                      <Badge className="border-indigo-300/40 bg-indigo-500/25 text-indigo-100">
                        Dialog {currentExchangeIdx + 1} dari {totalExchanges}
                      </Badge>
                    )}
                  </div>
                  {confirmCancel ? (
                    <div className="inline-flex items-center gap-1.5">
                      <Button
                        type="button"
                        size="sm"
                        variant="outline"
                        className="border-error-border bg-error-bg text-error hover:bg-error-bg/80"
                        onClick={() => resetForSet(activeSet)}
                      >
                        Yakin Keluar?
                      </Button>
                      <Button
                        type="button"
                        size="sm"
                        variant="ghost"
                        className="text-slate-200 hover:bg-white/10 hover:text-white"
                        onClick={() => setConfirmCancel(false)}
                      >
                        Lanjut
                      </Button>
                    </div>
                  ) : (
                    <Button
                      type="button"
                      size="sm"
                      variant="ghost"
                      className="text-slate-200 hover:bg-white/10 hover:text-white"
                      onClick={() => setConfirmCancel(true)}
                    >
                      <Square className="h-3.5 w-3.5" aria-hidden="true" />
                      Batalkan Ujian
                    </Button>
                  )}
                </div>

                <div className="space-y-1.5">
                  <h3 className="font-display text-xl font-bold text-white">
                    {activeSet.title}
                  </h3>
                  <p className="text-xs text-slate-300">
                    {activeSet.contextLabel} • Transkrip disembunyikan hingga
                    ujian selesai.
                  </p>
                </div>

                <div className="rounded-2xl border border-white/15 bg-white/10 p-4 space-y-3">
                  <div className="flex items-center justify-between text-xs text-slate-200">
                    <span>
                      Pembicara aktif:{" "}
                      <strong className="text-white">{activeLine.speaker}</strong>
                    </span>
                    <span>
                      Segmen {activeLineIndex + 1} / {activeAudioLines.length}
                    </span>
                  </div>
                  <ProgressBar value={audioProgressPct} max={100} />
                  <p className="text-[11px] text-slate-300">
                    Dengarkan saksama lalu catat poin kunci di sebelah kanan.
                    Soal otomatis muncul begitu audio berakhir.
                  </p>
                </div>
              </CardContent>
            </Card>

            <Card variant="elevated" className="lg:col-span-5">
              <CardHeader className="pb-2">
                <div className="flex items-center gap-2">
                  <FileEdit className="h-4 w-4 text-accent-600" aria-hidden="true" />
                  <CardTitle className="text-base">
                    Catatan Mendengarkan (Note-Taking)
                  </CardTitle>
                </div>
                <CardDescription className="text-xs">
                  Tulis kata kunci siapa, tujuan, syarat, atau nada pembicara.
                  Catatan ini tetap tersedia saat menjawab soal.
                </CardDescription>
              </CardHeader>
              <CardContent>
                <Textarea
                  value={noteText}
                  onChange={(e) => setNoteText(e.target.value)}
                  rows={8}
                  placeholder="Contoh: Student mau pinjam rare atlases -> ditolak bawa pulang, boleh pakai laptop & foto tanpa flash..."
                  aria-label="Catatan mendengarkan TOEFL"
                />
              </CardContent>
            </Card>
          </div>
        )}

        {examStage === "answering" && (
          <div className="space-y-4">
            <div className="sticky top-16 z-20 flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-navy-900/15 bg-surface/95 px-4 py-3 backdrop-blur lp-shadow-sm">
              <div className="flex flex-wrap items-center gap-2">
                <Badge variant="navy">
                  <Lock className="h-3 w-3" aria-hidden="true" />
                  Audio Selesai (Replay Terkunci)
                </Badge>
                {isShortDialogue && (
                  <Badge variant="accent">
                    Dialog {currentExchangeIdx + 1} dari {totalExchanges}
                  </Badge>
                )}
                <span className="text-xs font-medium text-ink-secondary">
                  Terjawab: {answeredCount} / {activeSet.questions.length}
                </span>
              </div>

              <div className="flex items-center gap-2">
                <div
                  className={cn(
                    "inline-flex items-center gap-1.5 rounded-xl border px-3 py-1.5 font-mono text-sm font-bold",
                    secondsLeft <= 45
                      ? "border-warning-border bg-warning-bg text-warning"
                      : "border-border bg-surface-subtle text-navy-900"
                  )}
                  aria-live="polite"
                >
                  <Clock className="h-4 w-4" aria-hidden="true" />
                  {formatTimer(secondsLeft)}
                </div>
                {confirmCancel ? (
                  <div className="inline-flex items-center gap-1.5">
                    <Button
                      type="button"
                      size="sm"
                      variant="outline"
                      className="border-error-border bg-error-bg text-error hover:bg-error-bg/80"
                      onClick={() => resetForSet(activeSet)}
                    >
                      Yakin Keluar?
                    </Button>
                    <Button
                      type="button"
                      size="sm"
                      variant="ghost"
                      onClick={() => setConfirmCancel(false)}
                    >
                      Lanjut Ujian
                    </Button>
                  </div>
                ) : (
                  <Button
                    type="button"
                    size="sm"
                    variant="ghost"
                    onClick={() => setConfirmCancel(true)}
                  >
                    Batalkan
                  </Button>
                )}
              </div>
            </div>

            <div className="grid gap-5 lg:grid-cols-12">
              <Card variant="elevated" className="lg:col-span-4 h-fit">
                <CardHeader className="pb-2">
                  <div className="flex items-center gap-2">
                    <FileEdit className="h-4 w-4 text-accent-600" aria-hidden="true" />
                    <CardTitle className="text-base">
                      Catatan Mendengarkan Anda
                    </CardTitle>
                  </div>
                  <CardDescription className="text-xs">
                    Gunakan catatan yang Anda tulis saat audio diputar. Transkrip
                    tetap terkunci sampai jawaban dikumpulkan.
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <Textarea
                    value={noteText}
                    onChange={(e) => setNoteText(e.target.value)}
                    rows={10}
                    placeholder="Belum ada catatan selama audio diputar..."
                    aria-label="Catatan mendengarkan saat menjawab soal"
                  />
                </CardContent>
              </Card>

              <div className="lg:col-span-8 space-y-4">
                {(isShortDialogue
                  ? activeSet.questions.slice(
                      currentExchangeIdx,
                      currentExchangeIdx + 1
                    )
                  : activeSet.questions
                ).map((question, idx) => {
                  const qIdx = isShortDialogue ? currentExchangeIdx : idx;
                  const chosen = selectedAnswers[question.id];
                  return (
                    <Card key={question.id} variant="elevated">
                      <CardContent className="p-4 space-y-3">
                        <span className="text-xs font-bold text-navy-900">
                          Soal {qIdx + 1} dari {activeSet.questions.length}
                        </span>
                        <p className="text-sm font-medium text-navy-900 leading-snug">
                          {question.prompt}
                        </p>
                        <div className="space-y-2">
                          {question.options.map((option, optIdx) => {
                            const isChosen = chosen === optIdx;
                            const letter = String.fromCharCode(65 + optIdx);
                            return (
                              <button
                                key={optIdx}
                                type="button"
                                onClick={() => {
                                  setSelectedAnswers((prev) => ({
                                    ...prev,
                                    [question.id]: optIdx,
                                  }));
                                  if (validationError) setValidationError(null);
                                }}
                                className={cn(
                                  "w-full rounded-xl border px-3 py-2.5 text-left text-xs sm:text-sm transition-colors cursor-pointer flex items-start gap-2.5",
                                  isChosen
                                    ? "border-navy-900 bg-navy-900 text-white"
                                    : "border-border bg-surface text-navy-900 hover:bg-surface-subtle"
                                )}
                              >
                                <span
                                  className={cn(
                                    "inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full text-[11px] font-bold mt-0.5",
                                    isChosen
                                      ? "bg-white/20 text-white"
                                      : "bg-surface-subtle text-navy-900"
                                  )}
                                >
                                  {letter}
                                </span>
                                <span className="leading-snug">{option}</span>
                              </button>
                            );
                          })}
                        </div>
                      </CardContent>
                    </Card>
                  );
                })}

                {validationError && (
                  <div
                    role="alert"
                    className="flex items-center gap-2 rounded-xl border border-warning-border bg-warning-bg px-4 py-3 text-xs font-medium text-navy-900"
                  >
                    <AlertCircle className="h-4 w-4 text-warning shrink-0" aria-hidden="true" />
                    {validationError}
                  </div>
                )}

                {isShortDialogue &&
                currentExchangeIdx < activeSet.questions.length - 1 ? (
                  <Button
                    type="button"
                    size="md"
                    className="w-full"
                    onClick={handleNextShortExchange}
                  >
                    Lanjut ke Dialog {currentExchangeIdx + 2}
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </Button>
                ) : (
                  <Button
                    type="button"
                    size="md"
                    className="w-full"
                    onClick={handleManualSubmit}
                  >
                    Selesai &amp; Kumpulkan Jawaban ({answeredCount}/
                    {activeSet.questions.length})
                  </Button>
                )}
              </div>
            </div>
          </div>
        )}

        {examStage === "submitted" && analysis && (
          <div className="space-y-5">
            <Card variant="elevated">
              <CardContent className="p-6 space-y-5">
                <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                  <div className="space-y-1.5">
                    <div className="flex flex-wrap items-center gap-2">
                      <Badge variant={analysis.readiness.variant}>
                        {analysis.readiness.label}
                      </Badge>
                      {timerExpired && (
                        <Badge variant="warning">Waktu Habis (Auto-Submit)</Badge>
                      )}
                      <Badge variant="neutral">
                        Waktu Jawab: {formatTimer(elapsedSeconds)}
                      </Badge>
                    </div>
                    <h3 className="font-display text-2xl font-bold text-navy-900">
                      Skor Listening: {analysis.correctCount} /{" "}
                      {analysis.totalQuestions} ({analysis.accuracyPct}%)
                    </h3>
                    <p className="text-xs font-medium text-accent-700">
                      {analysis.readiness.bandHint}
                    </p>
                    <p className="text-sm text-ink-secondary">
                      {analysis.readiness.advice}
                    </p>
                  </div>

                  <div className="flex flex-wrap items-center gap-2 shrink-0">
                    <Button
                      type="button"
                      variant="outline"
                      size="sm"
                      onClick={handleStartListeningExam}
                    >
                      <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                      Ulangi Audio Ini
                    </Button>
                    <Button
                      type="button"
                      size="sm"
                      onClick={() => void handleGenerateSet("random_topic")}
                    >
                      <Shuffle className="h-3.5 w-3.5" aria-hidden="true" />
                      Lanjut Paket Baru
                    </Button>
                  </div>
                </div>

                <div className="space-y-3 rounded-xl border border-border bg-surface-subtle/40 p-4">
                  <p className="text-xs font-semibold uppercase tracking-wider text-navy-900">
                    Analisis Akurasi per Tipe Soal Listening TOEFL
                  </p>
                  <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
                    {analysis.typeBreakdown.map((item) => (
                      <div
                        key={item.type}
                        className="rounded-xl border border-border bg-surface p-3 space-y-2"
                      >
                        <div className="flex items-center justify-between gap-2 text-xs">
                          <span className="font-semibold text-navy-900">
                            {item.shortLabel}
                          </span>
                          <span
                            className={cn(
                              "font-bold",
                              item.accuracyPct === 100
                                ? "text-success"
                                : "text-warning"
                            )}
                          >
                            {item.correct}/{item.total} ({item.accuracyPct}%)
                          </span>
                        </div>
                        <ProgressBar value={item.accuracyPct} max={100} />
                      </div>
                    ))}
                  </div>

                  {analysis.weakestTypes.length > 0 && (
                    <div className="rounded-xl border border-warning-border bg-warning-bg/50 p-3.5 space-y-1.5">
                      <div className="flex items-center gap-1.5 text-xs font-semibold text-navy-900">
                        <Lightbulb className="h-3.5 w-3.5 text-warning" aria-hidden="true" />
                        Fokus Perbaikan ({analysis.weakestTypes[0].label})
                      </div>
                      <p className="text-xs text-ink-secondary leading-relaxed">
                        {analysis.weakestTypes[0].strategyTip}
                      </p>
                    </div>
                  )}
                </div>
              </CardContent>
            </Card>

            <Card variant="elevated">
              <CardHeader>
                <div className="flex items-center justify-between gap-2">
                  <div className="flex items-center gap-2">
                    <Unlock className="h-4 w-4 text-accent-600" aria-hidden="true" />
                    <CardTitle className="text-base">
                      Transkrip Lengkap &amp; Terjemahan (Kini Terbuka)
                    </CardTitle>
                  </div>
                  <Badge variant="neutral">Klik ikon speaker untuk ulang baris</Badge>
                </div>
              </CardHeader>
              <CardContent className="space-y-3">
                {activeSet.transcript.map((line, idx) => {
                  const isPlayingThis = playingReviewIdx === idx;
                  return (
                    <div
                      key={idx}
                      className={cn(
                        "rounded-xl border p-3.5 flex items-start justify-between gap-3 transition-colors",
                        isPlayingThis
                          ? "border-accent-500 bg-accent-50/50"
                          : "border-border bg-surface-subtle/35"
                      )}
                    >
                      <div className="space-y-1">
                        <span className="text-[11px] font-bold uppercase tracking-wider text-accent-700">
                          {line.speaker}
                        </span>
                        <p className="text-sm font-medium text-navy-900 leading-relaxed">
                          {line.english}
                        </p>
                        <p className="text-xs text-ink-secondary leading-relaxed">
                          {line.indonesian}
                        </p>
                      </div>
                      <button
                        type="button"
                        onClick={() => handlePlayReviewLine(idx, line.english)}
                        aria-label={
                          isPlayingThis
                            ? `Hentikan audio baris ${idx + 1}`
                            : `Putar ulang audio baris ${idx + 1}`
                        }
                        className={cn(
                          "inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border transition-colors cursor-pointer",
                          isPlayingThis
                            ? "border-error-border bg-error-bg text-error"
                            : "border-border bg-surface text-navy-900 hover:bg-surface-muted"
                        )}
                      >
                        {isPlayingThis ? (
                          <Square className="h-3.5 w-3.5" aria-hidden="true" />
                        ) : (
                          <Volume2 className="h-3.5 w-3.5" aria-hidden="true" />
                        )}
                      </button>
                    </div>
                  );
                })}
              </CardContent>
            </Card>

            <Card variant="elevated">
              <CardHeader>
                <div className="flex items-center gap-2">
                  <BookOpen className="h-4 w-4 text-accent-600" aria-hidden="true" />
                  <CardTitle className="text-base">
                    Pembahasan Lengkap Soal Listening
                  </CardTitle>
                </div>
              </CardHeader>
              <CardContent className="space-y-4">
                {activeSet.questions.map((question, qIdx) => {
                  const chosen = selectedAnswers[question.id];
                  const isCorrect = chosen === question.correctIndex;
                  const meta = TOEFL_LISTENING_TYPE_META[question.type];

                  return (
                    <div
                      key={question.id}
                      className={cn(
                        "rounded-xl border p-4 space-y-2.5",
                        isCorrect
                          ? "border-success-border bg-success-bg/35"
                          : "border-warning-border bg-warning-bg/35"
                      )}
                    >
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <div className="flex flex-wrap items-center gap-2">
                          <span className="text-xs font-bold text-navy-900">
                            Soal {qIdx + 1}
                          </span>
                          <Badge variant="neutral">{meta.label}</Badge>
                        </div>
                        <span
                          className={cn(
                            "inline-flex items-center gap-1 text-xs font-semibold",
                            isCorrect ? "text-success" : "text-warning"
                          )}
                        >
                          {isCorrect ? (
                            <>
                              <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />
                              Benar
                            </>
                          ) : (
                            <>
                              <AlertCircle className="h-3.5 w-3.5" aria-hidden="true" />
                              Keliru
                            </>
                          )}
                        </span>
                      </div>

                      <p className="text-sm font-medium text-navy-900">
                        {question.prompt}
                      </p>

                      <div className="text-xs space-y-1">
                        <p className="text-ink-secondary">
                          Jawaban Anda:{" "}
                          <span className="font-semibold text-navy-900">
                            {typeof chosen === "number"
                              ? `${String.fromCharCode(65 + chosen)}. ${
                                  question.options[chosen]
                                }`
                              : "Tidak dijawab"}
                          </span>
                        </p>
                        {!isCorrect && (
                          <p className="text-success font-medium">
                            Kunci Benar:{" "}
                            {String.fromCharCode(65 + question.correctIndex)}.{" "}
                            {question.options[question.correctIndex]}
                          </p>
                        )}
                      </div>

                      <p className="rounded-lg bg-surface/80 p-3 text-xs leading-relaxed text-ink-secondary">
                        {question.explanation}
                      </p>
                    </div>
                  );
                })}
              </CardContent>
            </Card>
          </div>
        )}
      </div>
    </div>
  );
}
