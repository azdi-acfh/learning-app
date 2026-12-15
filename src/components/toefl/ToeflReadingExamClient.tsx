"use client";

import * as React from "react";
import {
  AlertCircle,
  BookOpen,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  Clock,
  FileText,
  Lightbulb,
  List,
  Lock,
  Play,
  RotateCcw,
  Shuffle,
  Sparkles,
  Target,
  Wand2,
  X,
} from "lucide-react";
import { TOEFL_READING_PASSAGES } from "@/data/toefl/toeflReadingPassages";
import { useLearningProgress } from "@/hooks/useLearningProgress";
import { getTopicQuizSummary } from "@/lib/storage/learningStorage";
import {
  TOEFL_READING_TYPE_META,
  analyzeToeflReadingResult,
  extractTargetPhrasesForParagraph,
  splitParagraphByHighlights,
} from "@/lib/toefl/toeflReadingUtils";
import type { ToeflReadingPassage, ToeflReadingQuestion } from "@/types/toefl";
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
import { cn } from "@/lib/utils/cn";

type ExamStage = "briefing" | "active" | "submitted";
type AcademicLevel = "B2" | "C1";

function formatTimer(totalSeconds: number): string {
  const safe = Math.max(0, totalSeconds);
  const mins = Math.floor(safe / 60);
  const secs = safe % 60;
  return `${String(mins).padStart(2, "0")}:${String(secs).padStart(2, "0")}`;
}

function countWords(paragraphs: readonly string[]): number {
  return paragraphs
    .join(" ")
    .trim()
    .split(/\s+/)
    .filter(Boolean).length;
}

function renderHighlightedParagraph(
  paragraph: string,
  questions: readonly ToeflReadingQuestion[],
  paragraphNumber: number
): React.ReactNode {
  const phrases = extractTargetPhrasesForParagraph(questions, paragraphNumber);
  const segments = splitParagraphByHighlights(paragraph, phrases);
  return segments.map((segment, segIdx) =>
    segment.highlighted ? (
      <mark
        key={segIdx}
        className="rounded bg-amber-200/80 px-1 py-0.5 font-semibold text-navy-900"
      >
        {segment.text}
      </mark>
    ) : (
      <React.Fragment key={segIdx}>{segment.text}</React.Fragment>
    )
  );
}

export function ToeflReadingExamClient() {
  const { state, isHydrated, recordQuizResult } = useLearningProgress();

  const [selectedLevel, setSelectedLevel] = React.useState<AcademicLevel>("B2");
  const [activePassageId, setActivePassageId] = React.useState<string | null>(
    null
  );
  const [customPassages, setCustomPassages] = React.useState<
    ToeflReadingPassage[]
  >([]);
  const [showDrawer, setShowDrawer] = React.useState(false);

  const [customTopicInput, setCustomTopicInput] = React.useState("");
  const [isGenerating, setIsGenerating] = React.useState(false);
  const [generatingMode, setGeneratingMode] = React.useState<
    "random_topic" | "custom_topic" | null
  >(null);
  const [genNotice, setGenNotice] = React.useState<string | null>(null);

  const [examStage, setExamStage] = React.useState<ExamStage>("briefing");
  const [selectedAnswers, setSelectedAnswers] = React.useState<
    Record<string, number>
  >({});
  const [secondsLeft, setSecondsLeft] = React.useState<number>(
    TOEFL_READING_PASSAGES[0].recommendedMinutes * 60
  );
  const [elapsedSeconds, setElapsedSeconds] = React.useState<number>(0);
  const [timerExpired, setTimerExpired] = React.useState(false);
  const [validationError, setValidationError] = React.useState<string | null>(
    null
  );
  const [confirmCancel, setConfirmCancel] = React.useState(false);
  const [showReviewPassage, setShowReviewPassage] = React.useState(false);

  const onTimeoutRef = React.useRef<() => void>(() => {});
  const examTopRef = React.useRef<HTMLDivElement>(null);

  const allPassages = [...customPassages, ...TOEFL_READING_PASSAGES];
  const levelMatches = allPassages.filter((p) => p.level === selectedLevel);
  const activePassage =
    (activePassageId
      ? allPassages.find((p) => p.id === activePassageId)
      : undefined) ??
    levelMatches[0] ??
    allPassages[0] ??
    TOEFL_READING_PASSAGES[0];

  const finalizeExamSubmission = React.useCallback(
    (timedOut: boolean, passageToGrade: ToeflReadingPassage, currentAnswers: Record<string, number>, remainingSecs: number) => {
      const totalSeconds = passageToGrade.recommendedMinutes * 60;
      const usedSecs = timedOut
        ? totalSeconds
        : Math.max(1, totalSeconds - remainingSecs);
      const analysis = analyzeToeflReadingResult(
        passageToGrade.questions,
        currentAnswers
      );

      setElapsedSeconds(usedSecs);
      setTimerExpired(timedOut);
      setValidationError(null);
      setConfirmCancel(false);
      setShowReviewPassage(false);
      setExamStage("submitted");

      const loggedMinutes = Math.max(1, Math.round(usedSecs / 60));
      recordQuizResult({
        lessonId: passageToGrade.id,
        skill: "reading",
        title: `TOEFL Reading: ${passageToGrade.title}`,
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
      finalizeExamSubmission(true, activePassage, selectedAnswers, 0);
    };
  }, [finalizeExamSubmission, activePassage, selectedAnswers]);

  React.useEffect(() => {
    if (examStage !== "active") return;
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

  if (!isHydrated) {
    return (
      <div
        className="space-y-4"
        aria-busy="true"
        aria-label="Memuat TOEFL Reading Exam Mode"
      >
        <div className="h-28 animate-pulse rounded-2xl border border-border bg-surface-subtle" />
        <div className="h-72 animate-pulse rounded-2xl border border-border bg-surface-subtle" />
      </div>
    );
  }

  const bestSummary = getTopicQuizSummary(state.quizAttempts, activePassage.id);
  const totalWords = countWords(activePassage.paragraphs);
  const answeredCount = activePassage.questions.filter(
    (q) => typeof selectedAnswers[q.id] === "number"
  ).length;
  const allAnswered = answeredCount === activePassage.questions.length;

  const resetForPassage = (passage: ToeflReadingPassage) => {
    setExamStage("briefing");
    setSelectedAnswers({});
    setSecondsLeft(passage.recommendedMinutes * 60);
    setElapsedSeconds(0);
    setTimerExpired(false);
    setValidationError(null);
    setConfirmCancel(false);
    setShowReviewPassage(false);
  };

  const handleSelectLevel = (level: AcademicLevel) => {
    setSelectedLevel(level);
    setGenNotice(null);
    const match = allPassages.find((p) => p.level === level) ?? allPassages[0];
    if (match) {
      setActivePassageId(match.id);
      resetForPassage(match);
    }
  };

  const handleSelectFromDrawer = (passage: ToeflReadingPassage) => {
    setSelectedLevel(passage.level);
    setActivePassageId(passage.id);
    resetForPassage(passage);
    setShowDrawer(false);
    setGenNotice(null);
  };

  const cycleLocalFallback = (notice?: string): boolean => {
    const pool = allPassages.filter((p) => p.level === selectedLevel);
    const sourcePool = pool.length > 1 ? pool : allPassages;
    if (sourcePool.length <= 1) return false;
    const currentIdx = sourcePool.findIndex((p) => p.id === activePassage.id);
    const nextItem = sourcePool[(currentIdx + 1) % sourcePool.length];
    setSelectedLevel(nextItem.level);
    setActivePassageId(nextItem.id);
    resetForPassage(nextItem);
    if (notice) setGenNotice(notice);
    return true;
  };

  const handleDeleteCustomPassage = (id: string) => {
    const remaining = allPassages.filter((p) => p.id !== id);
    const fallback =
      remaining.find((p) => p.level === selectedLevel) ??
      remaining[0] ??
      TOEFL_READING_PASSAGES[0];
    setCustomPassages((prev) => prev.filter((p) => p.id !== id));
    if (activePassage.id === id) {
      setActivePassageId(fallback.id);
      resetForPassage(fallback);
    }
  };

  const handleGeneratePassage = async (
    mode: "random_topic" | "custom_topic"
  ) => {
    const trimmed = customTopicInput.trim();
    if (mode === "custom_topic" && trimmed.length < 2) {
      setGenNotice(
        "Masukkan topik akademik minimal 2 karakter (mis. Geologi gunung api atau Ekonomi perilaku)."
      );
      return;
    }

    setIsGenerating(true);
    setGeneratingMode(mode);
    setGenNotice(null);

    try {
      const excludeTitles = allPassages
        .filter((p) => p.level === selectedLevel)
        .map((p) => p.title);

      const res = await fetch("/api/toefl-reading", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          mode,
          level: selectedLevel,
          topic: mode === "custom_topic" ? trimmed : undefined,
          excludeTitles,
        }),
      });

      const payload = (await res.json()) as {
        passage?: ToeflReadingPassage | null;
        error?: string;
      };

      if (!res.ok || !payload.passage) {
        if (mode === "random_topic") {
          const cycled = cycleLocalFallback(
            payload.error
              ? `${payload.error} Beralih ke teks akademik kurasi berikutnya.`
              : "Menampilkan teks akademik kurasi berikutnya."
          );
          if (cycled) return;
        }
        setGenNotice(
          payload.error ??
            "Generator AI belum tersedia. Pilih teks akademik kurasi dari Daftar Teks Akademik."
        );
        return;
      }

      const generated = payload.passage;
      setCustomPassages((prev) => [generated, ...prev]);
      setSelectedLevel(generated.level);
      setActivePassageId(generated.id);
      resetForPassage(generated);
      setShowDrawer(false);
      if (mode === "custom_topic") {
        setCustomTopicInput("");
      }
      setGenNotice(
        `Paket TOEFL Reading baru (${generated.academicField}) siap diujikan.`
      );
    } catch {
      if (mode === "random_topic") {
        const cycled = cycleLocalFallback(
          "Koneksi AI sedang sibuk — beralih ke paket teks akademik berikutnya."
        );
        if (cycled) return;
      }
      setGenNotice(
        "Terjadi gangguan jaringan saat membuat paket akademik. Coba lagi sebentar."
      );
    } finally {
      setIsGenerating(false);
      setGeneratingMode(null);
    }
  };

  const handleStartExam = () => {
    setSelectedAnswers({});
    setSecondsLeft(activePassage.recommendedMinutes * 60);
    setElapsedSeconds(0);
    setTimerExpired(false);
    setValidationError(null);
    setConfirmCancel(false);
    setShowReviewPassage(false);
    setShowDrawer(false);
    setExamStage("active");
    examTopRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  const handleManualSubmit = () => {
    if (!allAnswered) {
      setValidationError(
        `Masih ada ${
          activePassage.questions.length - answeredCount
        } soal belum terjawab. Lengkapi semua pilihan sebelum mengumpulkan.`
      );
      return;
    }
    finalizeExamSubmission(false, activePassage, selectedAnswers, secondsLeft);
    examTopRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  const analysis =
    examStage === "submitted"
      ? analyzeToeflReadingResult(activePassage.questions, selectedAnswers)
      : null;

  return (
    <div className="space-y-5">
      {examStage !== "active" && (
        <Card variant="elevated">
        <CardHeader className="pb-3">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <div className="space-y-0.5">
              <div className="flex items-center gap-2">
                <FileText className="h-5 w-5 text-accent-600" aria-hidden="true" />
                <CardTitle className="text-lg sm:text-xl">
                  TOEFL Reading — Academic Exam Mode
                </CardTitle>
              </div>
              <CardDescription>
                Simulasi teks perkuliahan berstandar ETS dengan timer ketat, tanpa
                Kamus Instan selama ujian, dan analisis kelemahan per tipe soal.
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
                onClick={() => setShowDrawer((prev) => !prev)}
              >
                <List className="h-3.5 w-3.5" aria-hidden="true" />
                Daftar Teks Akademik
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
            <span className="text-xs font-medium text-ink-muted">
              Tingkat Teks:
            </span>
            {(["B2", "C1"] as AcademicLevel[]).map((level) => (
              <Button
                key={level}
                type="button"
                size="sm"
                variant={selectedLevel === level ? "primary" : "outline"}
                onClick={() => handleSelectLevel(level)}
              >
                {level === "B2" ? "B2 · Standar Akademik" : "C1 · Lanjutan Padat"}
              </Button>
            ))}
          </div>

          <form
            onSubmit={(e) => {
              e.preventDefault();
              void handleGeneratePassage("custom_topic");
            }}
            className="flex flex-col gap-2 rounded-xl border border-border bg-surface-subtle/50 p-3 sm:flex-row sm:items-center"
          >
            <Button
              type="button"
              size="sm"
              variant="primary"
              isLoading={isGenerating && generatingMode === "random_topic"}
              disabled={isGenerating}
              onClick={() => void handleGeneratePassage("random_topic")}
              className="shrink-0"
            >
              <Shuffle className="h-3.5 w-3.5" aria-hidden="true" />
              Paket Akademik Baru ({selectedLevel})
            </Button>

            <Input
              value={customTopicInput}
              onChange={(e) => {
                setCustomTopicInput(e.target.value);
                if (genNotice) setGenNotice(null);
              }}
              maxLength={120}
              aria-label="Topik teks akademik TOEFL bebas"
              placeholder="Atau tulis bidang/topik (mis. Astronomi exoplanet, Ekonomi perilaku)..."
              disabled={isGenerating}
              className="flex-1"
            />

            <Button
              type="submit"
              size="sm"
              variant="accent"
              isLoading={isGenerating && generatingMode === "custom_topic"}
              disabled={isGenerating || customTopicInput.trim().length < 2}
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

          {showDrawer && (
            <div className="rounded-xl border border-border bg-surface-subtle/45 p-3.5 space-y-2.5">
              <div className="flex items-center justify-between gap-2">
                <p className="text-xs font-semibold uppercase tracking-wider text-navy-900">
                  Pilih Paket Teks Akademik
                </p>
                <span className="text-[11px] text-ink-muted">
                  Klik kartu untuk memuat paket bacaan
                </span>
              </div>
              <div className="grid gap-2 sm:grid-cols-2 lg:grid-cols-3">
                {allPassages.map((item) => {
                  const isSelected = item.id === activePassage.id;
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
                          {item.academicField} • {item.recommendedMinutes} mnt
                        </p>
                      </button>

                      {item.isAi && (
                        <button
                          type="button"
                          onClick={() => handleDeleteCustomPassage(item.id)}
                          aria-label={`Hapus paket kustom ${item.title}`}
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
                <Badge variant="navy">{activePassage.level}</Badge>
                <Badge variant="accent">{activePassage.academicField}</Badge>
                {activePassage.isAi && (
                  <Badge variant="info">
                    <Sparkles className="h-3 w-3" aria-hidden="true" />
                    Paket AI Sesi Ini
                  </Badge>
                )}
              </div>

              <div className="space-y-1.5">
                <h3 className="font-display text-xl sm:text-2xl font-bold text-navy-900">
                  {activePassage.title}
                </h3>
                <p className="text-sm text-ink-secondary">
                  Paket ini berisi {activePassage.paragraphs.length} paragraf
                  akademik (~{totalWords} kata) dan{" "}
                  {activePassage.questions.length} soal bertipe TOEFL Reading resmi.
                </p>
              </div>

              <div className="grid gap-3 sm:grid-cols-3">
                <div className="rounded-xl border border-border bg-surface-subtle/50 p-3.5 space-y-1">
                  <div className="flex items-center gap-1.5 text-xs font-semibold text-navy-900">
                    <Clock className="h-3.5 w-3.5 text-accent-600" aria-hidden="true" />
                    Countdown Ketat
                  </div>
                  <p className="text-xs text-ink-secondary">
                    Durasi {activePassage.recommendedMinutes} menit. Jawaban
                    terkumpul otomatis saat waktu habis.
                  </p>
                </div>

                <div className="rounded-xl border border-border bg-surface-subtle/50 p-3.5 space-y-1">
                  <div className="flex items-center gap-1.5 text-xs font-semibold text-navy-900">
                    <Lock className="h-3.5 w-3.5 text-accent-600" aria-hidden="true" />
                    Kamus Instan Nonaktif
                  </div>
                  <p className="text-xs text-ink-secondary">
                    Tidak ada terjemahan klik-kata selama ujian berlangsung agar
                    Anda terbiasa menebak makna dari konteks.
                  </p>
                </div>

                <div className="rounded-xl border border-border bg-surface-subtle/50 p-3.5 space-y-1">
                  <div className="flex items-center gap-1.5 text-xs font-semibold text-navy-900">
                    <Target className="h-3.5 w-3.5 text-accent-600" aria-hidden="true" />
                    Diagnostik Tipe Soal ETS
                  </div>
                  <p className="text-xs text-ink-secondary">
                    Setelah submit, lihat akurasi per tipe (Main Idea, Inference,
                    EXCEPT, Reference, Vocab, Detail).
                  </p>
                </div>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
                <p className="text-xs text-ink-muted">
                  Siapkan fokus Anda — teks dan soal akan terbuka setelah tombol
                  di bawah ditekan.
                </p>
                <Button type="button" size="md" onClick={handleStartExam}>
                  <Play className="h-4 w-4" aria-hidden="true" />
                  Mulai Ujian Reading ({activePassage.recommendedMinutes} Menit)
                </Button>
              </div>
            </CardContent>
          </Card>
        )}

        {examStage === "active" && (
          <div className="space-y-4">
            <div className="sticky top-16 z-20 flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-navy-900/15 bg-surface/95 px-4 py-3 backdrop-blur lp-shadow-sm">
              <div className="flex flex-wrap items-center gap-2">
                <Badge variant="navy">
                  <Lock className="h-3 w-3" aria-hidden="true" />
                  Exam Mode Aktif (Kamus Nonaktif)
                </Badge>
                <span className="text-xs font-medium text-ink-secondary">
                  Terjawab: {answeredCount} / {activePassage.questions.length}
                </span>
              </div>

              <div className="flex items-center gap-2">
                <div
                  className={cn(
                    "inline-flex items-center gap-1.5 rounded-xl border px-3 py-1.5 font-mono text-sm font-bold",
                    secondsLeft <= 90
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
                      onClick={() => resetForPassage(activePassage)}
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
              <Card variant="elevated" className="lg:col-span-7">
                <CardHeader className="pb-3">
                  <div className="flex flex-wrap items-center gap-2 mb-1">
                    <Badge variant="neutral">{activePassage.level}</Badge>
                    <Badge variant="accent">{activePassage.academicField}</Badge>
                  </div>
                  <CardTitle className="text-lg sm:text-xl">
                    {activePassage.title}
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  {activePassage.paragraphs.map((paragraph, idx) => (
                    <div
                      key={idx}
                      className="rounded-xl border border-border/70 bg-surface-subtle/30 p-4 space-y-1.5"
                    >
                      <span className="inline-block rounded bg-navy-900/10 px-2 py-0.5 font-mono text-[11px] font-semibold text-navy-900">
                        Paragraf {idx + 1}
                      </span>
                      <p className="text-[15px] leading-relaxed text-navy-900 select-text">
                        {renderHighlightedParagraph(
                          paragraph,
                          activePassage.questions,
                          idx + 1
                        )}
                      </p>
                    </div>
                  ))}
                </CardContent>
              </Card>

              <div className="lg:col-span-5 space-y-4">
                {activePassage.questions.map((question, qIdx) => {
                  const chosen = selectedAnswers[question.id];
                  return (
                    <Card key={question.id} variant="elevated">
                      <CardContent className="p-4 space-y-3">
                        <div className="flex items-center justify-between gap-2">
                          <span className="text-xs font-bold text-navy-900">
                            Soal {qIdx + 1} dari {activePassage.questions.length}
                          </span>
                          {question.paragraphRef && (
                            <Badge variant="neutral">
                              Rujukan Paragraf {question.paragraphRef}
                            </Badge>
                          )}
                        </div>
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

                <Button
                  type="button"
                  size="md"
                  className="w-full"
                  onClick={handleManualSubmit}
                >
                  Selesai &amp; Kumpulkan Jawaban ({answeredCount}/
                  {activePassage.questions.length})
                </Button>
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
                        Waktu Terpakai: {formatTimer(elapsedSeconds)}
                      </Badge>
                    </div>
                    <h3 className="font-display text-2xl font-bold text-navy-900">
                      Skor Reading: {analysis.correctCount} /{" "}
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
                      onClick={handleStartExam}
                    >
                      <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                      Ulangi Paket Ini
                    </Button>
                    <Button
                      type="button"
                      size="sm"
                      onClick={() => void handleGeneratePassage("random_topic")}
                    >
                      <Shuffle className="h-3.5 w-3.5" aria-hidden="true" />
                      Lanjut Paket Baru
                    </Button>
                  </div>
                </div>

                <div className="space-y-3 rounded-xl border border-border bg-surface-subtle/40 p-4">
                  <p className="text-xs font-semibold uppercase tracking-wider text-navy-900">
                    Analisis Akurasi per Tipe Soal TOEFL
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
              <CardHeader className="pb-3">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex items-center gap-2">
                    <FileText className="h-4 w-4 text-accent-600" aria-hidden="true" />
                    <CardTitle className="text-base">
                      Teks Bacaan Akademik (Bahan Rujukan)
                    </CardTitle>
                  </div>
                  <Button
                    type="button"
                    size="sm"
                    variant="outline"
                    aria-expanded={showReviewPassage}
                    onClick={() => setShowReviewPassage((prev) => !prev)}
                  >
                    {showReviewPassage
                      ? "Tutup Teks Bacaan"
                      : "Lihat Kembali Teks Bacaan"}
                    {showReviewPassage ? (
                      <ChevronUp className="h-3.5 w-3.5" aria-hidden="true" />
                    ) : (
                      <ChevronDown className="h-3.5 w-3.5" aria-hidden="true" />
                    )}
                  </Button>
                </div>
              </CardHeader>
              {showReviewPassage && (
                <CardContent className="space-y-3 pt-0">
                  {activePassage.paragraphs.map((paragraph, idx) => (
                    <div
                      key={idx}
                      className="rounded-xl border border-border/70 bg-surface-subtle/30 p-3.5 space-y-1.5"
                    >
                      <span className="inline-block rounded bg-navy-900/10 px-2 py-0.5 font-mono text-[11px] font-semibold text-navy-900">
                        Paragraf {idx + 1}
                      </span>
                      <p className="text-sm leading-relaxed text-navy-900">
                        {renderHighlightedParagraph(
                          paragraph,
                          activePassage.questions,
                          idx + 1
                        )}
                      </p>
                    </div>
                  ))}
                </CardContent>
              )}
            </Card>

            <Card variant="elevated">
              <CardHeader>
                <div className="flex items-center gap-2">
                  <BookOpen className="h-4 w-4 text-accent-600" aria-hidden="true" />
                  <CardTitle className="text-base">
                    Pembahasan Lengkap &amp; Bukti Teks
                  </CardTitle>
                </div>
              </CardHeader>
              <CardContent className="space-y-4">
                {activePassage.questions.map((question, qIdx) => {
                  const chosen = selectedAnswers[question.id];
                  const isCorrect = chosen === question.correctIndex;
                  const meta = TOEFL_READING_TYPE_META[question.type];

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
                          {question.paragraphRef && (
                            <Badge variant="neutral">
                              Paragraf {question.paragraphRef}
                            </Badge>
                          )}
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
