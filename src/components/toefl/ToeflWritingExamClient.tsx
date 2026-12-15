"use client";

import * as React from "react";
import {
  AlertCircle,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  Clock,
  FileText,
  Lightbulb,
  List,
  Lock,
  MessageSquare,
  PenLine,
  Play,
  RotateCcw,
  Shuffle,
  Sparkles,
  Wand2,
  X,
} from "lucide-react";
import { TOEFL_WRITING_PROMPTS } from "@/data/toefl/toeflWritingPrompts";
import { useLearningProgress } from "@/hooks/useLearningProgress";
import { getTopicQuizSummary } from "@/lib/storage/learningStorage";
import {
  countToeflWords,
  evaluateToeflWritingLocally,
  getToeflBandReadinessMeta,
} from "@/lib/toefl/toeflIbtUtils";
import type {
  ToeflWritingEvaluation,
  ToeflWritingPrompt,
} from "@/types/toefl";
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

type WritingExamStage = "briefing" | "active" | "submitted";
type AcademicLevel = "B2" | "C1";

function formatTimer(totalSeconds: number): string {
  const safe = Math.max(0, totalSeconds);
  const mins = Math.floor(safe / 60);
  const secs = safe % 60;
  return `${String(mins).padStart(2, "0")}:${String(secs).padStart(2, "0")}`;
}

export function ToeflWritingExamClient() {
  const { state, isHydrated, recordQuizResult } = useLearningProgress();

  const [selectedLevel, setSelectedLevel] = React.useState<AcademicLevel>("B2");
  const [activePromptId, setActivePromptId] = React.useState<string | null>(
    null
  );
  const [customPrompts, setCustomPrompts] = React.useState<
    ToeflWritingPrompt[]
  >([]);
  const [showDrawer, setShowDrawer] = React.useState(false);

  const [customTopicInput, setCustomTopicInput] = React.useState("");
  const [isGenerating, setIsGenerating] = React.useState(false);
  const [generatingMode, setGeneratingMode] = React.useState<
    "random_topic" | "custom_topic" | null
  >(null);
  const [genNotice, setGenNotice] = React.useState<string | null>(null);

  const [examStage, setExamStage] =
    React.useState<WritingExamStage>("briefing");
  const [secondsLeft, setSecondsLeft] = React.useState(
    TOEFL_WRITING_PROMPTS[0].timeLimitSeconds
  );
  const [elapsedSeconds, setElapsedSeconds] = React.useState(0);
  const [timerExpired, setTimerExpired] = React.useState(false);
  const [confirmCancel, setConfirmCancel] = React.useState(false);

  const [essayText, setEssayText] = React.useState("");
  const [isEvaluating, setIsEvaluating] = React.useState(false);
  const [validationError, setValidationError] = React.useState<string | null>(
    null
  );
  const [evaluation, setEvaluation] =
    React.useState<ToeflWritingEvaluation | null>(null);
  const [showSubmittedEssay, setShowSubmittedEssay] = React.useState(false);
  const [showModelAnswer, setShowModelAnswer] = React.useState(false);

  const essayRef = React.useRef<string>("");
  const onTimeoutRef = React.useRef<() => void>(() => {});
  const examTopRef = React.useRef<HTMLDivElement>(null);

  const allPrompts = [...customPrompts, ...TOEFL_WRITING_PROMPTS];
  const levelMatches = allPrompts.filter((p) => p.level === selectedLevel);
  const activePrompt: ToeflWritingPrompt =
    (activePromptId
      ? allPrompts.find((p) => p.id === activePromptId)
      : undefined) ??
    levelMatches[0] ??
    allPrompts[0] ??
    TOEFL_WRITING_PROMPTS[0];

  const submitEssay = React.useCallback(
    async (
      timedOut: boolean,
      rawEssay: string,
      targetPrompt: ToeflWritingPrompt,
      remainingSecs: number
    ) => {
      const cleaned = rawEssay.trim();
      if (!timedOut && cleaned.length < 20) {
        setValidationError(
          "Tulis jawaban diskusi minimal 20 karakter sebelum dikumpulkan."
        );
        return;
      }

      const safeEssay =
        cleaned.length >= 20
          ? cleaned
          : "No substantial response submitted before the timer expired.";
      const usedSecs = timedOut
        ? targetPrompt.timeLimitSeconds
        : Math.max(1, targetPrompt.timeLimitSeconds - remainingSecs);

      setIsEvaluating(true);
      setValidationError(null);

      let result: ToeflWritingEvaluation;
      try {
        const res = await fetch("/api/toefl-writing-eval", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            promptId: targetPrompt.id,
            essay: safeEssay,
            ...(targetPrompt.isAi
              ? {
                  customPrompt: {
                    title: targetPrompt.title,
                    level: targetPrompt.level,
                    professorQuestion: targetPrompt.professorQuestion,
                    studentPosts: targetPrompt.studentPosts,
                  },
                }
              : {}),
          }),
        });
        const payload = (await res.json()) as {
          evaluation?: ToeflWritingEvaluation;
        };
        if (res.ok && payload.evaluation) {
          result = payload.evaluation;
        } else {
          result = evaluateToeflWritingLocally(targetPrompt, safeEssay);
        }
      } catch {
        result = evaluateToeflWritingLocally(targetPrompt, safeEssay);
      } finally {
        setIsEvaluating(false);
      }

      setElapsedSeconds(usedSecs);
      setTimerExpired(timedOut);
      setConfirmCancel(false);
      setEvaluation(result);
      setShowSubmittedEssay(false);
      setExamStage("submitted");

      const loggedMinutes = Math.max(1, Math.round(usedSecs / 60));
      recordQuizResult({
        lessonId: targetPrompt.id,
        skill: "writing",
        title: `TOEFL Writing: ${targetPrompt.title}`,
        score: Math.round(result.bandScore * 10),
        totalQuestions: 50,
        durationMinutes: loggedMinutes,
        path: "/toefl",
      });
    },
    [recordQuizResult]
  );

  React.useEffect(() => {
    essayRef.current = essayText;
  }, [essayText]);

  React.useEffect(() => {
    onTimeoutRef.current = () => {
      void submitEssay(true, essayRef.current, activePrompt, 0);
    };
  }, [submitEssay, activePrompt]);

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
        aria-label="Memuat TOEFL Writing iBT"
      >
        <div className="h-28 animate-pulse rounded-2xl border border-border bg-surface-subtle" />
        <div className="h-72 animate-pulse rounded-2xl border border-border bg-surface-subtle" />
      </div>
    );
  }

  const wordCount = countToeflWords(essayText);
  const bestSummary = getTopicQuizSummary(state.quizAttempts, activePrompt.id);
  const meetsWordTarget = wordCount >= activePrompt.minWords;
  const readinessMeta = evaluation
    ? getToeflBandReadinessMeta(evaluation.bandScore, 5)
    : null;

  const resetForPrompt = (prompt: ToeflWritingPrompt) => {
    setExamStage("briefing");
    setSecondsLeft(prompt.timeLimitSeconds);
    setElapsedSeconds(0);
    setTimerExpired(false);
    setConfirmCancel(false);
    setEssayText("");
    essayRef.current = "";
    setValidationError(null);
    setEvaluation(null);
    setShowSubmittedEssay(false);
    setShowModelAnswer(false);
  };

  const handleSelectLevel = (level: AcademicLevel) => {
    setSelectedLevel(level);
    setGenNotice(null);
    const match = allPrompts.find((p) => p.level === level) ?? allPrompts[0];
    if (match) {
      setActivePromptId(match.id);
      resetForPrompt(match);
    }
  };

  const handleSelectPrompt = (prompt: ToeflWritingPrompt) => {
    setSelectedLevel(prompt.level);
    setActivePromptId(prompt.id);
    resetForPrompt(prompt);
    setShowDrawer(false);
    setGenNotice(null);
  };

  const handleDeleteCustomPrompt = (id: string) => {
    const remaining = allPrompts.filter((p) => p.id !== id);
    const fallback =
      remaining.find((p) => p.level === selectedLevel) ??
      remaining[0] ??
      TOEFL_WRITING_PROMPTS[0];
    setCustomPrompts((prev) => prev.filter((p) => p.id !== id));
    if (activePrompt.id === id) {
      setActivePromptId(fallback.id);
      resetForPrompt(fallback);
    }
  };

  const cycleLocalFallback = (notice?: string): boolean => {
    const pool = allPrompts.filter((p) => p.level === selectedLevel);
    const sourcePool = pool.length > 1 ? pool : allPrompts;
    if (sourcePool.length <= 1) return false;
    const currentIdx = sourcePool.findIndex((p) => p.id === activePrompt.id);
    const nextItem = sourcePool[(currentIdx + 1) % sourcePool.length];
    setSelectedLevel(nextItem.level);
    setActivePromptId(nextItem.id);
    resetForPrompt(nextItem);
    if (notice) setGenNotice(notice);
    return true;
  };

  const handleGeneratePrompt = async (
    mode: "random_topic" | "custom_topic"
  ) => {
    const trimmed = customTopicInput.trim();
    if (mode === "custom_topic" && trimmed.length < 2) {
      setGenNotice(
        "Masukkan topik diskusi minimal 2 karakter (mis. Kerja empat hari atau Zona bebas mobil)."
      );
      return;
    }

    setIsGenerating(true);
    setGeneratingMode(mode);
    setGenNotice(null);

    try {
      const excludeTitles = allPrompts
        .filter((p) => p.level === selectedLevel)
        .map((p) => p.title);

      const res = await fetch("/api/toefl-ibt-generate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          skill: "writing",
          mode,
          level: selectedLevel,
          topic: mode === "custom_topic" ? trimmed : undefined,
          excludeTitles,
        }),
      });

      const payload = (await res.json()) as {
        prompt?: ToeflWritingPrompt | null;
        error?: string;
      };

      if (!res.ok || !payload.prompt) {
        if (mode === "random_topic") {
          const cycled = cycleLocalFallback(
            payload.error
              ? `${payload.error} Beralih ke topik diskusi kurasi berikutnya.`
              : "Menampilkan topik diskusi kurasi berikutnya."
          );
          if (cycled) return;
        }
        setGenNotice(
          payload.error ??
            "Generator AI belum tersedia. Pilih topik dari Daftar Topik Writing."
        );
        return;
      }

      const generated = payload.prompt;
      setCustomPrompts((prev) => [generated, ...prev]);
      setSelectedLevel(generated.level);
      setActivePromptId(generated.id);
      resetForPrompt(generated);
      setShowDrawer(false);
      if (mode === "custom_topic") {
        setCustomTopicInput("");
      }
      setGenNotice(
        `Topik Academic Discussion baru (${generated.courseName}) siap diujikan.`
      );
    } catch {
      if (mode === "random_topic") {
        const cycled = cycleLocalFallback(
          "Koneksi AI sedang sibuk — beralih ke topik diskusi kurasi berikutnya."
        );
        if (cycled) return;
      }
      setGenNotice(
        "Terjadi gangguan jaringan saat membuat topik baru. Coba lagi sebentar."
      );
    } finally {
      setIsGenerating(false);
      setGeneratingMode(null);
    }
  };

  const handleStartExam = () => {
    resetForPrompt(activePrompt);
    setShowDrawer(false);
    setExamStage("active");
    examTopRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <div className="space-y-5">
      {examStage !== "active" && (
        <Card variant="elevated">
          <CardHeader className="pb-3">
            <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
              <div className="space-y-0.5">
                <div className="flex items-center gap-2">
                  <PenLine
                    className="h-5 w-5 text-accent-600"
                    aria-hidden="true"
                  />
                  <CardTitle className="text-lg sm:text-xl">
                    TOEFL Writing iBT — Academic Discussion
                  </CardTitle>
                </div>
                <CardDescription>
                  Simulasi tugas menulis forum akademik 10 menit (target ≥100 kata)
                  tanpa kerangka contekan dan dinilai menggunakan rubrik skala
                  0.0–5.0.
                </CardDescription>
              </div>
              <div className="flex flex-wrap items-center gap-2 shrink-0">
                {bestSummary && (
                  <Badge variant="success">
                    Band Terbaik: {(bestSummary.bestScore / 10).toFixed(1)} / 5.0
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
                  Daftar Topik Writing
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
                Tingkat Diskusi:
              </span>
              {(["B2", "C1"] as AcademicLevel[]).map((level) => (
                <Button
                  key={level}
                  type="button"
                  size="sm"
                  variant={selectedLevel === level ? "primary" : "outline"}
                  onClick={() => handleSelectLevel(level)}
                >
                  {level === "B2"
                    ? "B2 · Kampus & Kerja"
                    : "C1 · Kebijakan & Metodologi"}
                </Button>
              ))}
            </div>

            <form
              onSubmit={(e) => {
                e.preventDefault();
                void handleGeneratePrompt("custom_topic");
              }}
              className="flex flex-col gap-2 rounded-xl border border-border bg-surface-subtle/50 p-3 sm:flex-row sm:items-center"
            >
              <Button
                type="button"
                size="sm"
                variant="primary"
                isLoading={isGenerating && generatingMode === "random_topic"}
                disabled={isGenerating}
                onClick={() => void handleGeneratePrompt("random_topic")}
                className="shrink-0"
              >
                <Shuffle className="h-3.5 w-3.5" aria-hidden="true" />
                Topik Baru ({selectedLevel})
              </Button>

              <Input
                value={customTopicInput}
                onChange={(e) => {
                  setCustomTopicInput(e.target.value);
                  if (genNotice) setGenNotice(null);
                }}
                maxLength={120}
                aria-label="Topik TOEFL Writing Academic Discussion bebas"
                placeholder="Atau tulis isu seminar (mis. Etika AI di riset, Energi terbarukan)..."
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
                Buat Topik
              </Button>
            </form>

            {genNotice && (
              <p role="status" className="text-xs font-medium text-accent-700">
                {genNotice}
              </p>
            )}

            {showDrawer && (
              <div className="rounded-xl border border-border bg-surface-subtle/45 p-3.5 space-y-2.5">
                <p className="text-xs font-semibold uppercase tracking-wider text-navy-900">
                  Pilih Prompt Academic Discussion
                </p>
                <div className="grid gap-2 sm:grid-cols-2">
                  {allPrompts.map((item) => {
                    const isSelected = item.id === activePrompt.id;
                    const itemSummary = getTopicQuizSummary(
                      state.quizAttempts,
                      item.id
                    );

                    return (
                      <div key={item.id} className="relative">
                        <button
                          type="button"
                          onClick={() => handleSelectPrompt(item)}
                          className={cn(
                            "w-full h-full rounded-xl border p-3 text-left transition-colors cursor-pointer space-y-1.5",
                            item.isAi && "pr-8",
                            isSelected
                              ? "border-navy-900 bg-navy-900 text-white"
                              : "border-border bg-surface hover:bg-surface-subtle"
                          )}
                        >
                          <div className="flex items-center justify-between gap-2">
                            <div className="flex items-center gap-1.5">
                              <span
                                className={cn(
                                  "rounded-full px-2 py-0.5 text-[10px] font-semibold",
                                  isSelected
                                    ? "bg-white/15 text-white"
                                    : "bg-accent-50 text-accent-700"
                                )}
                              >
                                {item.level} • {item.courseName}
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
                                ✓ {(itemSummary.bestScore / 10).toFixed(1)}/5.0
                              </span>
                            )}
                          </div>
                          <p
                            className={cn(
                              "font-display text-xs font-semibold",
                              isSelected ? "text-white" : "text-navy-900"
                            )}
                          >
                            {item.title}
                          </p>
                        </button>

                        {item.isAi && (
                          <button
                            type="button"
                            onClick={() => handleDeleteCustomPrompt(item.id)}
                            aria-label={`Hapus topik kustom ${item.title}`}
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
                <Badge variant="navy">{activePrompt.level}</Badge>
                <Badge variant="accent">{activePrompt.courseName}</Badge>
                {activePrompt.isAi && (
                  <Badge variant="info">
                    <Sparkles className="h-3 w-3" aria-hidden="true" />
                    Topik AI Sesi Ini
                  </Badge>
                )}
              </div>

              <div className="space-y-1.5">
                <h3 className="font-display text-xl sm:text-2xl font-bold text-navy-900">
                  {activePrompt.title}
                </h3>
                <p className="text-sm text-ink-secondary">
                  Baca pertanyaan profesor dan dua pendapat mahasiswa di forum,
                  lalu tuliskan kontribusi Anda minimal {activePrompt.minWords}{" "}
                  kata dalam 10 menit.
                </p>
              </div>

              <div className="grid gap-3 sm:grid-cols-3">
                <div className="rounded-xl border border-border bg-surface-subtle/50 p-3.5 space-y-1">
                  <div className="flex items-center gap-1.5 text-xs font-semibold text-navy-900">
                    <Clock
                      className="h-3.5 w-3.5 text-accent-600"
                      aria-hidden="true"
                    />
                    Timer 10 Menit
                  </div>
                  <p className="text-xs text-ink-secondary">
                    Sesuai durasi resmi TOEFL iBT Task 2; otomatis terkumpul saat
                    waktu habis.
                  </p>
                </div>

                <div className="rounded-xl border border-border bg-surface-subtle/50 p-3.5 space-y-1">
                  <div className="flex items-center gap-1.5 text-xs font-semibold text-navy-900">
                    <MessageSquare
                      className="h-3.5 w-3.5 text-accent-600"
                      aria-hidden="true"
                    />
                    Kontribusi Diskusi Kelas
                  </div>
                  <p className="text-xs text-ink-secondary">
                    Tanggapi ide salah satu mahasiswa lalu tambahkan sudut
                    pandang dan contoh baru.
                  </p>
                </div>

                <div className="rounded-xl border border-border bg-surface-subtle/50 p-3.5 space-y-1">
                  <div className="flex items-center gap-1.5 text-xs font-semibold text-navy-900">
                    <Lock
                      className="h-3.5 w-3.5 text-accent-600"
                      aria-hidden="true"
                    />
                    Tanpa Kerangka Contekan
                  </div>
                  <p className="text-xs text-ink-secondary">
                    Editor bersih tanpa template frasa; contoh jawaban Band 5
                    terbuka di layar hasil.
                  </p>
                </div>
              </div>

              <div className="flex justify-end pt-1">
                <Button type="button" size="md" onClick={handleStartExam}>
                  <Play className="h-4 w-4" aria-hidden="true" />
                  Mulai Ujian Writing (10 Menit)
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
                  Writing Exam Mode
                </Badge>
                <Badge variant={meetsWordTarget ? "success" : "neutral"}>
                  {wordCount} / min. {activePrompt.minWords} kata
                </Badge>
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
                      className="border-error-border bg-error-bg text-error"
                      onClick={() => resetForPrompt(activePrompt)}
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
              <Card variant="elevated" className="lg:col-span-5 h-fit">
                <CardHeader className="pb-3">
                  <Badge variant="accent" className="w-fit mb-1">
                    {activePrompt.courseName}
                  </Badge>
                  <CardTitle className="text-base">
                    Forum Diskusi Profesor &amp; Kelas
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-3.5">
                  <div className="rounded-xl border border-navy-900/15 bg-navy-900/5 p-3.5 space-y-1">
                    <span className="text-[11px] font-bold uppercase tracking-wider text-navy-900">
                      Professor
                    </span>
                    <p className="text-xs sm:text-sm text-navy-900 leading-relaxed">
                      {activePrompt.professorQuestion}
                    </p>
                  </div>

                  {activePrompt.studentPosts.map((post) => (
                    <div
                      key={post.studentName}
                      className="rounded-xl border border-border bg-surface-subtle/40 p-3.5 space-y-1"
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-xs font-bold text-navy-900">
                          {post.studentName}
                        </span>
                        <Badge variant="neutral">{post.stanceLabel}</Badge>
                      </div>
                      <p className="text-xs text-ink-secondary leading-relaxed">
                        {post.message}
                      </p>
                    </div>
                  ))}
                </CardContent>
              </Card>

              <Card variant="elevated" className="lg:col-span-7">
                <CardHeader className="pb-2">
                  <CardTitle className="text-base">
                    Tulis Kontribusi Diskusi Anda
                  </CardTitle>
                  <CardDescription className="text-xs">
                    Gunakan bahasa Inggris akademik yang runtut. Sasar minimal{" "}
                    {activePrompt.minWords} kata.
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <Textarea
                    value={essayText}
                    onChange={(e) => {
                      setEssayText(e.target.value);
                      essayRef.current = e.target.value;
                      if (validationError) setValidationError(null);
                    }}
                    rows={13}
                    placeholder="Tulis tanggapan Anda di sini (mis. While ... raises a valid concern, I agree with ... because ...)"
                    aria-label="Editor esai TOEFL Writing Academic Discussion"
                  />

                  {validationError && (
                    <div
                      role="alert"
                      className="flex items-center gap-2 rounded-xl border border-warning-border bg-warning-bg px-4 py-3 text-xs font-medium text-navy-900"
                    >
                      <AlertCircle
                        className="h-4 w-4 text-warning shrink-0"
                        aria-hidden="true"
                      />
                      {validationError}
                    </div>
                  )}

                  <Button
                    type="button"
                    size="md"
                    className="w-full"
                    isLoading={isEvaluating}
                    onClick={() =>
                      void submitEssay(
                        false,
                        essayText,
                        activePrompt,
                        secondsLeft
                      )
                    }
                  >
                    Kumpulkan &amp; Evaluasi (Rubrik 0–5)
                  </Button>
                </CardContent>
              </Card>
            </div>
          </div>
        )}

        {examStage === "submitted" && evaluation && readinessMeta && (
          <div className="space-y-5">
            <Card variant="elevated">
              <CardContent className="p-6 space-y-5">
                <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                  <div className="space-y-1.5">
                    <div className="flex flex-wrap items-center gap-2">
                      <Badge variant={readinessMeta.variant}>
                        {readinessMeta.label}
                      </Badge>
                      <Badge variant="neutral">
                        {evaluation.wordCount} kata
                      </Badge>
                      {timerExpired && (
                        <Badge variant="warning">
                          Waktu Habis (Auto-Submit)
                        </Badge>
                      )}
                      <Badge variant="neutral">
                        Waktu: {formatTimer(elapsedSeconds)}
                      </Badge>
                      <Badge variant="accent">
                        <Sparkles className="h-3 w-3" aria-hidden="true" />
                        {evaluation.source === "ai_gemini"
                          ? "Evaluasi AI Gemini"
                          : "Evaluasi Lokal"}
                      </Badge>
                    </div>
                    <h3 className="font-display text-2xl font-bold text-navy-900">
                      Skor Estimasi Writing: {evaluation.bandScore.toFixed(1)} /
                      5.0 ({evaluation.percentageScore}%)
                    </h3>
                    <p className="text-xs text-ink-muted">
                      Estimasi latihan berbasis rubrik Academic Discussion — bukan
                      skor resmi ETS.
                    </p>
                    <p className="text-sm text-ink-secondary leading-relaxed">
                      {evaluation.coachSummary}
                    </p>
                  </div>

                  <div className="flex flex-wrap items-center gap-2 shrink-0">
                    <Button
                      type="button"
                      size="sm"
                      variant="outline"
                      onClick={handleStartExam}
                    >
                      <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                      Tulis Ulang Prompt Ini
                    </Button>
                    <Button
                      type="button"
                      size="sm"
                      isLoading={
                        isGenerating && generatingMode === "random_topic"
                      }
                      onClick={() => void handleGeneratePrompt("random_topic")}
                    >
                      <Shuffle className="h-3.5 w-3.5" aria-hidden="true" />
                      Lanjut Topik Baru
                    </Button>
                  </div>
                </div>

                <div className="grid gap-3 sm:grid-cols-3">
                  {[
                    {
                      label: "Relevance & Contribution",
                      value: evaluation.rubric.relevanceAndContribution,
                    },
                    {
                      label: "Organization & Elaboration",
                      value: evaluation.rubric.organizationAndElaboration,
                    },
                    {
                      label: "Language & Vocabulary",
                      value: evaluation.rubric.languageAndVocabulary,
                    },
                  ].map((item) => (
                    <div
                      key={item.label}
                      className="rounded-xl border border-border bg-surface-subtle/35 p-3 space-y-2"
                    >
                      <div className="flex items-center justify-between text-xs">
                        <span className="font-semibold text-navy-900">
                          {item.label}
                        </span>
                        <span className="font-bold text-accent-700">
                          {item.value}%
                        </span>
                      </div>
                      <ProgressBar value={item.value} max={100} />
                    </div>
                  ))}
                </div>

                <div className="grid gap-4 md:grid-cols-2">
                  <div className="rounded-xl border border-success-border bg-success-bg/40 p-4 space-y-2">
                    <div className="flex items-center gap-1.5 text-xs font-semibold text-navy-900">
                      <CheckCircle2
                        className="h-4 w-4 text-success"
                        aria-hidden="true"
                      />
                      Kekuatan Jawaban
                    </div>
                    <ul className="space-y-1 text-xs text-ink-secondary list-disc pl-4">
                      {evaluation.strengths.map((s, idx) => (
                        <li key={idx}>{s}</li>
                      ))}
                    </ul>
                  </div>

                  <div className="rounded-xl border border-warning-border bg-warning-bg/40 p-4 space-y-2">
                    <div className="flex items-center gap-1.5 text-xs font-semibold text-navy-900">
                      <Lightbulb
                        className="h-4 w-4 text-warning"
                        aria-hidden="true"
                      />
                      Koreksi &amp; Peningkatan
                    </div>
                    {evaluation.corrections.length > 0 ? (
                      <ul className="space-y-2 text-xs text-ink-secondary">
                        {evaluation.corrections.map((c, idx) => (
                          <li key={idx} className="space-y-0.5">
                            <p>
                              <span className="line-through text-error">
                                {c.original}
                              </span>{" "}
                              →{" "}
                              <strong className="text-navy-900">
                                {c.suggested}
                              </strong>
                            </p>
                            <p className="text-[11px] text-ink-muted">
                              {c.reason}
                            </p>
                          </li>
                        ))}
                      </ul>
                    ) : (
                      <p className="text-xs text-ink-secondary">
                        Tidak ditemukan jebakan tata bahasa mendasar — lanjutkan
                        mempertajam variasi diksi akademik.
                      </p>
                    )}
                  </div>
                </div>

                {evaluation.polishedVersion && (
                  <div className="rounded-xl border border-accent-200 bg-accent-50/50 p-4 space-y-1.5">
                    <p className="text-xs font-semibold text-accent-700">
                      Versi Polesan Kalimat Anda
                    </p>
                    <p className="text-sm text-navy-900 leading-relaxed">
                      {evaluation.polishedVersion}
                    </p>
                  </div>
                )}
              </CardContent>
            </Card>

            <Card variant="elevated">
              <CardHeader className="pb-3">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex items-center gap-2">
                    <FileText
                      className="h-4 w-4 text-accent-600"
                      aria-hidden="true"
                    />
                    <CardTitle className="text-base">
                      Esai Asli Anda ({evaluation.wordCount} Kata)
                    </CardTitle>
                  </div>
                  <Button
                    type="button"
                    size="sm"
                    variant="outline"
                    aria-expanded={showSubmittedEssay}
                    onClick={() => setShowSubmittedEssay((prev) => !prev)}
                  >
                    {showSubmittedEssay
                      ? "Tutup Esai Asli"
                      : "Lihat Esai Asli Anda"}
                    {showSubmittedEssay ? (
                      <ChevronUp className="h-3.5 w-3.5" aria-hidden="true" />
                    ) : (
                      <ChevronDown className="h-3.5 w-3.5" aria-hidden="true" />
                    )}
                  </Button>
                </div>
              </CardHeader>
              {showSubmittedEssay && (
                <CardContent className="pt-0">
                  <p className="rounded-xl border border-border bg-surface-subtle/40 p-4 text-sm leading-relaxed text-navy-900 whitespace-pre-line">
                    {essayText}
                  </p>
                </CardContent>
              )}
            </Card>

            <Card variant="elevated">
              <CardHeader className="pb-3">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <CardTitle className="text-base">
                    Contoh Jawaban Model Band 5 (Academic Discussion)
                  </CardTitle>
                  <Button
                    type="button"
                    size="sm"
                    variant="outline"
                    aria-expanded={showModelAnswer}
                    onClick={() => setShowModelAnswer((prev) => !prev)}
                  >
                    {showModelAnswer ? "Tutup Contoh" : "Lihat Contoh Band 5"}
                  </Button>
                </div>
              </CardHeader>
              {showModelAnswer && (
                <CardContent className="space-y-3 pt-0">
                  <p className="text-sm leading-relaxed text-navy-900">
                    {activePrompt.modelResponse}
                  </p>
                  <p className="rounded-xl bg-surface-subtle/60 p-3 text-xs leading-relaxed text-ink-secondary">
                    <strong>Terjemahan:</strong> {activePrompt.modelTranslation}
                  </p>
                </CardContent>
              )}
            </Card>
          </div>
        )}
      </div>
    </div>
  );
}
