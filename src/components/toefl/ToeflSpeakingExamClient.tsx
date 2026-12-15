"use client";

import * as React from "react";
import {
  AlertCircle,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  Clock,
  Lightbulb,
  List,
  Lock,
  Mic,
  Play,
  RotateCcw,
  Shuffle,
  Sparkles,
  Square,
  Volume2,
  Wand2,
  X,
} from "lucide-react";
import { TOEFL_SPEAKING_PROMPTS } from "@/data/toefl/toeflSpeakingPrompts";
import { useLearningProgress } from "@/hooks/useLearningProgress";
import { getTopicQuizSummary } from "@/lib/storage/learningStorage";
import {
  buildRecordedAudioBlob,
  createCompatibleAudioRecorder,
} from "@/lib/audio/mediaRecorderUtils";
import {
  countToeflWords,
  evaluateToeflSpeakingLocally,
  getToeflBandReadinessMeta,
} from "@/lib/toefl/toeflIbtUtils";
import {
  isBrowserSpeechSupported,
  speakEnglishPhrase,
  stopSpeech,
} from "@/components/vocabulary/speechHelper";
import type {
  ToeflSpeakingEvaluation,
  ToeflSpeakingPrompt,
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

type SpeakingExamStage = "briefing" | "prep" | "recording" | "submitted";
type AcademicLevel = "B2" | "C1";

interface BrowserSpeechRecognitionAlternative {
  transcript: string;
}

interface BrowserSpeechRecognitionResult {
  isFinal: boolean;
  length: number;
  0: BrowserSpeechRecognitionAlternative;
}

interface BrowserSpeechRecognitionEvent {
  resultIndex: number;
  results: ArrayLike<BrowserSpeechRecognitionResult>;
}

interface BrowserSpeechRecognition {
  lang: string;
  continuous: boolean;
  interimResults: boolean;
  onresult: ((event: BrowserSpeechRecognitionEvent) => void) | null;
  onerror: (() => void) | null;
  onend: (() => void) | null;
  start: () => void;
  stop: () => void;
}

type BrowserSpeechRecognitionConstructor = new () => BrowserSpeechRecognition;

function getSpeechRecognitionConstructor(): BrowserSpeechRecognitionConstructor | null {
  if (typeof window === "undefined") return null;
  const win = window as Window & {
    SpeechRecognition?: BrowserSpeechRecognitionConstructor;
    webkitSpeechRecognition?: BrowserSpeechRecognitionConstructor;
  };
  return win.SpeechRecognition ?? win.webkitSpeechRecognition ?? null;
}

function formatTimer(totalSeconds: number): string {
  const safe = Math.max(0, totalSeconds);
  const mins = Math.floor(safe / 60);
  const secs = safe % 60;
  return `${String(mins).padStart(2, "0")}:${String(secs).padStart(2, "0")}`;
}

export function ToeflSpeakingExamClient() {
  const { state, isHydrated, recordQuizResult } = useLearningProgress();

  const [selectedLevel, setSelectedLevel] = React.useState<AcademicLevel>("B2");
  const [activePromptId, setActivePromptId] = React.useState<string | null>(
    null
  );
  const [customPrompts, setCustomPrompts] = React.useState<
    ToeflSpeakingPrompt[]
  >([]);
  const [showDrawer, setShowDrawer] = React.useState(false);

  const [customTopicInput, setCustomTopicInput] = React.useState("");
  const [isGenerating, setIsGenerating] = React.useState(false);
  const [generatingMode, setGeneratingMode] = React.useState<
    "random_topic" | "custom_topic" | null
  >(null);
  const [genNotice, setGenNotice] = React.useState<string | null>(null);

  const [examStage, setExamStage] =
    React.useState<SpeakingExamStage>("briefing");
  const [secondsLeft, setSecondsLeft] = React.useState(
    TOEFL_SPEAKING_PROMPTS[0].prepSeconds
  );
  const [recordingEndedWaitingInput, setRecordingEndedWaitingInput] =
    React.useState(false);
  const [confirmCancel, setConfirmCancel] = React.useState(false);

  const [prepNotes, setPrepNotes] = React.useState("");
  const [transcriptText, setTranscriptText] = React.useState("");
  const [interimText, setInterimText] = React.useState("");
  const [isMicCapturing, setIsMicCapturing] = React.useState(false);
  const [recordedAudioUrl, setRecordedAudioUrl] = React.useState<string | null>(
    null
  );

  const [isEvaluating, setIsEvaluating] = React.useState(false);
  const [evalError, setEvalError] = React.useState<string | null>(null);
  const [evaluation, setEvaluation] =
    React.useState<ToeflSpeakingEvaluation | null>(null);
  const [showModelAnswer, setShowModelAnswer] = React.useState(false);
  const [isPlayingModel, setIsPlayingModel] = React.useState(false);

  const recognitionRef = React.useRef<BrowserSpeechRecognition | null>(null);
  const recorderRef = React.useRef<MediaRecorder | null>(null);
  const mediaStreamRef = React.useRef<MediaStream | null>(null);
  const chunksRef = React.useRef<BlobPart[]>([]);
  const transcriptRef = React.useRef<string>("");
  const onCountdownZeroRef = React.useRef<() => void>(() => {});
  const examTopRef = React.useRef<HTMLDivElement>(null);

  const allPrompts = [...customPrompts, ...TOEFL_SPEAKING_PROMPTS];
  const levelMatches = allPrompts.filter((p) => p.level === selectedLevel);
  const activePrompt: ToeflSpeakingPrompt =
    (activePromptId
      ? allPrompts.find((p) => p.id === activePromptId)
      : undefined) ??
    levelMatches[0] ??
    allPrompts[0] ??
    TOEFL_SPEAKING_PROMPTS[0];

  const stopLiveCapture = React.useCallback(() => {
    if (recognitionRef.current) {
      try {
        recognitionRef.current.stop();
      } catch {
        // Ignore stop errors
      }
      recognitionRef.current = null;
    }
    if (recorderRef.current && recorderRef.current.state !== "inactive") {
      try {
        recorderRef.current.stop();
      } catch {
        // Ignore stop errors
      }
    }
    if (mediaStreamRef.current) {
      for (const track of mediaStreamRef.current.getTracks()) {
        track.stop();
      }
      mediaStreamRef.current = null;
    }
    setIsMicCapturing(false);
    setInterimText("");
  }, []);

  const submitEvaluation = React.useCallback(
    async (rawTranscript: string, targetPrompt: ToeflSpeakingPrompt) => {
      const cleaned = rawTranscript.trim();
      if (cleaned.length < 10) {
        setEvalError(
          "Transkrip masih terlalu singkat (minimal 10 karakter). Lengkapi jawaban atau rekam ulang."
        );
        return;
      }

      setIsEvaluating(true);
      setEvalError(null);

      let result: ToeflSpeakingEvaluation;
      try {
        const res = await fetch("/api/toefl-speaking-eval", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            promptId: targetPrompt.id,
            transcript: cleaned,
            ...(targetPrompt.isAi
              ? {
                  customPrompt: {
                    title: targetPrompt.title,
                    level: targetPrompt.level,
                    promptQuestion: targetPrompt.promptQuestion,
                  },
                }
              : {}),
          }),
        });
        const payload = (await res.json()) as {
          evaluation?: ToeflSpeakingEvaluation;
        };
        if (res.ok && payload.evaluation) {
          result = payload.evaluation;
        } else {
          result = evaluateToeflSpeakingLocally(targetPrompt, cleaned);
        }
      } catch {
        result = evaluateToeflSpeakingLocally(targetPrompt, cleaned);
      } finally {
        setIsEvaluating(false);
      }

      setEvaluation(result);
      setExamStage("submitted");
      setConfirmCancel(false);

      recordQuizResult({
        lessonId: targetPrompt.id,
        skill: "speaking",
        title: `TOEFL Speaking: ${targetPrompt.title}`,
        score: Math.round(result.bandScore * 10),
        totalQuestions: 40,
        durationMinutes: 3,
        path: "/toefl",
      });
    },
    [recordQuizResult]
  );

  const beginRecordingPhase = React.useCallback(
    async (targetPrompt: ToeflSpeakingPrompt) => {
      stopSpeech();
      setExamStage("recording");
      setSecondsLeft(targetPrompt.speakSeconds);
      setRecordingEndedWaitingInput(false);
      setConfirmCancel(false);
      setEvalError(null);

      const SttCtor = getSpeechRecognitionConstructor();
      if (SttCtor) {
        try {
          const recognition = new SttCtor();
          recognition.lang = "en-US";
          recognition.continuous = true;
          recognition.interimResults = true;
          recognition.onresult = (event) => {
            let finalAddition = "";
            let interim = "";
            for (let i = event.resultIndex; i < event.results.length; i += 1) {
              const res = event.results[i];
              const chunk = res[0]?.transcript ?? "";
              if (res.isFinal) {
                finalAddition += `${chunk} `;
              } else {
                interim += chunk;
              }
            }
            if (finalAddition) {
              setTranscriptText((prev) => {
                const next = `${prev} ${finalAddition}`
                  .replace(/\s+/g, " ")
                  .trim();
                transcriptRef.current = next;
                return next;
              });
            }
            setInterimText(interim.trim());
          };
          recognition.onerror = () => {
            setIsMicCapturing(false);
          };
          recognition.onend = () => {
            setIsMicCapturing(false);
            setInterimText("");
          };
          recognition.start();
          recognitionRef.current = recognition;
          setIsMicCapturing(true);
        } catch {
          // Ignore STT errors; user can type/edit transcript manually
        }
      }

      if (
        typeof navigator !== "undefined" &&
        navigator.mediaDevices?.getUserMedia &&
        typeof MediaRecorder !== "undefined"
      ) {
        try {
          const stream = await navigator.mediaDevices.getUserMedia({
            audio: true,
          });
          mediaStreamRef.current = stream;
          const recorder = createCompatibleAudioRecorder(stream);
          chunksRef.current = [];
          recorder.ondataavailable = (ev) => {
            if (ev.data.size > 0) chunksRef.current.push(ev.data);
          };
          recorder.onstop = () => {
            if (chunksRef.current.length > 0) {
              const blob = buildRecordedAudioBlob(
                chunksRef.current,
                recorder.mimeType,
                chunksRef.current[0] instanceof Blob
                  ? chunksRef.current[0].type
                  : undefined
              );
              const url = URL.createObjectURL(blob);
              setRecordedAudioUrl(url);
            }
            for (const track of stream.getTracks()) {
              track.stop();
            }
            mediaStreamRef.current = null;
          };
          recorder.start();
          recorderRef.current = recorder;
        } catch {
          // Microphone denied or unavailable — transcript input remains usable
        }
      }
    },
    []
  );

  React.useEffect(() => {
    transcriptRef.current = transcriptText;
  }, [transcriptText]);

  React.useEffect(() => {
    onCountdownZeroRef.current = () => {
      if (examStage === "prep") {
        void beginRecordingPhase(activePrompt);
      } else if (examStage === "recording") {
        stopLiveCapture();
        const currentText = transcriptRef.current.trim();
        if (currentText.length >= 10) {
          void submitEvaluation(currentText, activePrompt);
        } else {
          setRecordingEndedWaitingInput(true);
        }
      }
    };
  }, [
    examStage,
    activePrompt,
    beginRecordingPhase,
    stopLiveCapture,
    submitEvaluation,
  ]);

  React.useEffect(() => {
    if (examStage !== "prep" && examStage !== "recording") return;
    if (examStage === "recording" && recordingEndedWaitingInput) return;

    const timerId = window.setInterval(() => {
      setSecondsLeft((prev) => {
        if (prev <= 1) {
          window.clearInterval(timerId);
          window.setTimeout(() => onCountdownZeroRef.current(), 0);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => window.clearInterval(timerId);
  }, [examStage, recordingEndedWaitingInput]);

  React.useEffect(() => {
    return () => {
      if (recordedAudioUrl) {
        URL.revokeObjectURL(recordedAudioUrl);
      }
    };
  }, [recordedAudioUrl]);

  React.useEffect(() => {
    return () => {
      stopSpeech();
      stopLiveCapture();
    };
  }, [stopLiveCapture]);

  if (!isHydrated) {
    return (
      <div
        className="space-y-4"
        aria-busy="true"
        aria-label="Memuat TOEFL Speaking iBT"
      >
        <div className="h-28 animate-pulse rounded-2xl border border-border bg-surface-subtle" />
        <div className="h-72 animate-pulse rounded-2xl border border-border bg-surface-subtle" />
      </div>
    );
  }

  const sttSupported = getSpeechRecognitionConstructor() !== null;
  const speechSupported = isBrowserSpeechSupported();
  const isExamRunning = examStage === "prep" || examStage === "recording";
  const bestSummary = getTopicQuizSummary(state.quizAttempts, activePrompt.id);
  const wordCount = countToeflWords(transcriptText);
  const readinessMeta = evaluation
    ? getToeflBandReadinessMeta(evaluation.bandScore, 4)
    : null;

  const resetForPrompt = (prompt: ToeflSpeakingPrompt) => {
    stopSpeech();
    stopLiveCapture();
    setExamStage("briefing");
    setSecondsLeft(prompt.prepSeconds);
    setRecordingEndedWaitingInput(false);
    setConfirmCancel(false);
    setPrepNotes("");
    setTranscriptText("");
    transcriptRef.current = "";
    setRecordedAudioUrl(null);
    setEvaluation(null);
    setEvalError(null);
    setShowModelAnswer(false);
    setIsPlayingModel(false);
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

  const handleSelectPrompt = (prompt: ToeflSpeakingPrompt) => {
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
      TOEFL_SPEAKING_PROMPTS[0];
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
        "Masukkan topik Speaking iBT minimal 2 karakter (mis. Kuliah hybrid atau Kerja remote)."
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
          skill: "speaking",
          mode,
          level: selectedLevel,
          topic: mode === "custom_topic" ? trimmed : undefined,
          excludeTitles,
        }),
      });

      const payload = (await res.json()) as {
        prompt?: ToeflSpeakingPrompt | null;
        error?: string;
      };

      if (!res.ok || !payload.prompt) {
        if (mode === "random_topic") {
          const cycled = cycleLocalFallback(
            payload.error
              ? `${payload.error} Beralih ke topik kurasi berikutnya.`
              : "Menampilkan topik kurasi berikutnya."
          );
          if (cycled) return;
        }
        setGenNotice(
          payload.error ??
            "Generator AI belum tersedia. Pilih topik dari Daftar Topik Speaking."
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
        `Topik TOEFL Speaking baru (${generated.category}) siap diujikan.`
      );
    } catch {
      if (mode === "random_topic") {
        const cycled = cycleLocalFallback(
          "Koneksi AI sedang sibuk — beralih ke topik kurasi berikutnya."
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
    setExamStage("prep");
    setSecondsLeft(activePrompt.prepSeconds);
    examTopRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  const handleStopMicOnly = () => {
    stopLiveCapture();
    const combined = `${transcriptText} ${interimText}`
      .replace(/\s+/g, " ")
      .trim();
    setTranscriptText(combined);
    transcriptRef.current = combined;
    setRecordingEndedWaitingInput(true);
  };

  const handleFinishSpeakingEarly = () => {
    stopLiveCapture();
    const combined = `${transcriptText} ${interimText}`
      .replace(/\s+/g, " ")
      .trim();
    setTranscriptText(combined);
    transcriptRef.current = combined;
    void submitEvaluation(combined, activePrompt);
  };

  const handleTogglePlayModel = () => {
    if (isPlayingModel) {
      stopSpeech();
      setIsPlayingModel(false);
      return;
    }
    setIsPlayingModel(true);
    speakEnglishPhrase(activePrompt.modelResponse, 0.92, {
      onEnd: () => setIsPlayingModel(false),
    });
  };

  return (
    <div className="space-y-5">
      {!isExamRunning && (
        <Card variant="elevated">
          <CardHeader className="pb-3">
            <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
              <div className="space-y-0.5">
                <div className="flex items-center gap-2">
                  <Mic className="h-5 w-5 text-accent-600" aria-hidden="true" />
                  <CardTitle className="text-lg sm:text-xl">
                    TOEFL Speaking iBT — Task 1 Independent
                  </CardTitle>
                </div>
                <CardDescription>
                  Simulasi persiapan 15 detik dan respons lisan 45 detik dengan
                  evaluasi rubrik skala 0.0–4.0 (Delivery, Language Use, Topic
                  Development).
                </CardDescription>
              </div>
              <div className="flex flex-wrap items-center gap-2 shrink-0">
                {bestSummary && (
                  <Badge variant="success">
                    Band Terbaik: {(bestSummary.bestScore / 10).toFixed(1)} / 4.0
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
                  Daftar Topik Speaking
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
                Tingkat Prompt:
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
                    ? "B2 · Opini Kampus"
                    : "C1 · Kebijakan & Abstrak"}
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
                aria-label="Topik TOEFL Speaking iBT bebas"
                placeholder="Atau tulis topik debat (mis. Kuliah hybrid, Pajak karbon)..."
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
                  Pilih Topik TOEFL Speaking iBT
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
                                {item.level} • {item.category}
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
                                ✓ {(itemSummary.bestScore / 10).toFixed(1)}/4.0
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
                <Badge variant="accent">{activePrompt.category}</Badge>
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
                  Pertanyaan akan tampil selama {activePrompt.prepSeconds} detik
                  persiapan, lalu Anda berbicara selama {activePrompt.speakSeconds}{" "}
                  detik. Contoh jawaban Band 4 terbuka setelah evaluasi selesai.
                </p>
              </div>

              {!sttSupported && (
                <div
                  role="status"
                  className="flex items-start gap-2.5 rounded-xl border border-warning-border bg-warning-bg/60 px-4 py-3 text-xs text-navy-900"
                >
                  <AlertCircle
                    className="h-4 w-4 text-warning shrink-0 mt-0.5"
                    aria-hidden="true"
                  />
                  <span>
                    Speech-to-Text otomatis tidak tersedia di browser ini. Anda
                    tetap dapat berlatih dengan timer 15s + 45s lalu menuliskan
                    transkrip jawaban Anda untuk dinilai rubrik TOEFL.
                  </span>
                </div>
              )}

              <div className="grid gap-3 sm:grid-cols-3">
                <div className="rounded-xl border border-border bg-surface-subtle/50 p-3.5 space-y-1">
                  <div className="flex items-center gap-1.5 text-xs font-semibold text-navy-900">
                    <Clock className="h-3.5 w-3.5 text-accent-600" aria-hidden="true" />
                    15 Detik Persiapan
                  </div>
                  <p className="text-xs text-ink-secondary">
                    Susun cepat 1 opini utama dan 2 alasan singkat di catatan.
                  </p>
                </div>

                <div className="rounded-xl border border-border bg-surface-subtle/50 p-3.5 space-y-1">
                  <div className="flex items-center gap-1.5 text-xs font-semibold text-navy-900">
                    <Mic className="h-3.5 w-3.5 text-accent-600" aria-hidden="true" />
                    45 Detik Berbicara
                  </div>
                  <p className="text-xs text-ink-secondary">
                    Target wajar ~65–110 kata dengan alasan dan contoh konkret.
                  </p>
                </div>

                <div className="rounded-xl border border-border bg-surface-subtle/50 p-3.5 space-y-1">
                  <div className="flex items-center gap-1.5 text-xs font-semibold text-navy-900">
                    <Lock className="h-3.5 w-3.5 text-accent-600" aria-hidden="true" />
                    Tanpa Contekan Model
                  </div>
                  <p className="text-xs text-ink-secondary">
                    Contoh jawaban Band 4 dan tips perbaikan muncul setelah Anda
                    selesai merekam/mengumpulkan respons.
                  </p>
                </div>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
                <p className="text-xs text-ink-muted">
                  Penilaian otomatis menganalisis struktur &amp; isi transkrip.
                </p>
                <Button type="button" size="md" onClick={handleStartExam}>
                  <Play className="h-4 w-4" aria-hidden="true" />
                  Mulai Ujian Speaking (15s + 45s)
                </Button>
              </div>
            </CardContent>
          </Card>
        )}

        {examStage === "prep" && (
          <Card variant="navy">
            <CardContent className="p-6 sm:p-7 space-y-5">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <Badge className="border-amber-300/40 bg-amber-500/25 text-amber-100">
                  <Clock className="h-3.5 w-3.5" aria-hidden="true" />
                  Tahap Persiapan (Preparation Time)
                </Badge>

                <div className="flex items-center gap-2">
                  <span
                    className="inline-flex items-center gap-1.5 rounded-xl border border-white/25 bg-white/10 px-3 py-1.5 font-mono text-sm font-bold text-white"
                    aria-live="polite"
                  >
                    {formatTimer(secondsLeft)}
                  </span>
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
                        className="text-white hover:bg-white/10"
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
                      Batalkan
                    </Button>
                  )}
                </div>
              </div>

              <div className="rounded-2xl border border-white/15 bg-white/10 p-5 space-y-2">
                <p className="text-[11px] font-semibold uppercase tracking-wider text-slate-300">
                  Prompt Soal
                </p>
                <p className="text-base sm:text-lg font-medium text-white leading-relaxed">
                  {activePrompt.promptQuestion}
                </p>
              </div>

              <div className="space-y-2">
                <label
                  htmlFor="toefl-speaking-prep-notes"
                  className="text-xs font-semibold text-slate-200"
                >
                  Catatan Poin Cepat (Opsional)
                </label>
                <Textarea
                  id="toefl-speaking-prep-notes"
                  value={prepNotes}
                  onChange={(e) => setPrepNotes(e.target.value)}
                  rows={3}
                  placeholder="Tulis kata kunci: Opini -> Alasan 1 -> Contoh -> Alasan 2..."
                  className="bg-white text-navy-900"
                />
              </div>

              <div className="flex justify-end">
                <Button
                  type="button"
                  variant="accent"
                  size="sm"
                  onClick={() => void beginRecordingPhase(activePrompt)}
                >
                  <Mic className="h-3.5 w-3.5" aria-hidden="true" />
                  Mulai Bicara Sekarang
                </Button>
              </div>
            </CardContent>
          </Card>
        )}

        {examStage === "recording" && (
          <Card variant="elevated">
            <CardContent className="p-6 space-y-5">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div className="flex flex-wrap items-center gap-2">
                  <Badge
                    variant={recordingEndedWaitingInput ? "warning" : "accent"}
                  >
                    <Mic className="h-3.5 w-3.5" aria-hidden="true" />
                    {recordingEndedWaitingInput
                      ? "Mikrofon Dijeda — Periksa Transkrip Lalu Evaluasi"
                      : isMicCapturing
                      ? "Merekam & Mentranskrip..."
                      : "Waktu Respons Aktif"}
                  </Badge>
                  <span className="text-xs text-ink-muted">
                    {wordCount} kata tercatat
                  </span>
                </div>

                <div className="flex items-center gap-2">
                  <span
                    className={cn(
                      "inline-flex items-center gap-1.5 rounded-xl border px-3 py-1.5 font-mono text-sm font-bold",
                      secondsLeft <= 10
                        ? "border-warning-border bg-warning-bg text-warning"
                        : "border-border bg-surface-subtle text-navy-900"
                    )}
                    aria-live="polite"
                  >
                    <Clock className="h-4 w-4" aria-hidden="true" />
                    {formatTimer(secondsLeft)}
                  </span>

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
                        Lanjut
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

              <div className="rounded-xl border border-border bg-surface-subtle/50 p-4 space-y-1.5">
                <p className="text-sm font-medium text-navy-900 leading-relaxed">
                  {activePrompt.promptQuestion}
                </p>
                {prepNotes.trim() && (
                  <p className="text-xs text-ink-secondary pt-1">
                    <strong>Catatan Anda:</strong> {prepNotes}
                  </p>
                )}
              </div>

              <div className="space-y-2">
                <label
                  htmlFor="toefl-speaking-transcript"
                  className="text-xs font-semibold text-navy-900"
                >
                  Transkrip Jawaban Anda{" "}
                  {interimText ? `(mendengar: "${interimText}")` : ""}
                </label>
                <Textarea
                  id="toefl-speaking-transcript"
                  value={transcriptText}
                  onChange={(e) => {
                    setTranscriptText(e.target.value);
                    transcriptRef.current = e.target.value;
                    if (evalError) setEvalError(null);
                  }}
                  rows={6}
                  placeholder="Bicara ke mikrofon (otomatis tertulis jika browser mendukung) atau perbaiki typo transkrip di sini sebelum evaluasi..."
                />
              </div>

              {recordedAudioUrl && (
                <div className="rounded-xl border border-border bg-surface-subtle/40 p-3 space-y-1">
                  <p className="text-[11px] font-semibold text-navy-900">
                    Pratinjau Rekaman Suara
                  </p>
                  <audio controls src={recordedAudioUrl} className="w-full" />
                </div>
              )}

              {evalError && (
                <p role="alert" className="text-xs font-medium text-warning">
                  {evalError}
                </p>
              )}

              <div className="flex flex-wrap items-center justify-end gap-2">
                {!recordingEndedWaitingInput && (
                  <Button
                    type="button"
                    size="sm"
                    variant="outline"
                    onClick={handleStopMicOnly}
                  >
                    <Square className="h-3.5 w-3.5" aria-hidden="true" />
                    Hentikan Mic &amp; Cek Transkrip
                  </Button>
                )}
                <Button
                  type="button"
                  size="md"
                  isLoading={isEvaluating}
                  onClick={handleFinishSpeakingEarly}
                >
                  <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
                  Selesai &amp; Evaluasi Respons (Rubrik 0–4)
                </Button>
              </div>
            </CardContent>
          </Card>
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
                      <Badge variant="accent">
                        <Sparkles className="h-3 w-3" aria-hidden="true" />
                        {evaluation.source === "ai_gemini"
                          ? "Evaluasi AI Gemini"
                          : "Evaluasi Lokal"}
                      </Badge>
                    </div>
                    <h3 className="font-display text-2xl font-bold text-navy-900">
                      Skor Estimasi Speaking: {evaluation.bandScore.toFixed(1)} /
                      4.0 ({evaluation.percentageScore}%)
                    </h3>
                    <p className="text-xs text-ink-muted">
                      Estimasi latihan berbasis struktur &amp; isi transkrip —
                      bukan skor resmi ETS.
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
                      Ulangi Prompt Ini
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

                {recordedAudioUrl && (
                  <div className="rounded-xl border border-border bg-surface-subtle/45 p-3.5 space-y-1.5">
                    <p className="text-xs font-semibold text-navy-900">
                      Putar Kembali Rekaman Suara Anda
                    </p>
                    <audio controls src={recordedAudioUrl} className="w-full" />
                  </div>
                )}

                <div className="grid gap-3 sm:grid-cols-3">
                  {[
                    {
                      label: "Delivery (Panjang & Alur)",
                      value: evaluation.rubric.delivery,
                    },
                    {
                      label: "Language Use",
                      value: evaluation.rubric.languageUse,
                    },
                    {
                      label: "Topic Development",
                      value: evaluation.rubric.topicDevelopment,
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
                      Kekuatan Utama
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
                      Saran Peningkatan
                    </div>
                    <ul className="space-y-1 text-xs text-ink-secondary list-disc pl-4">
                      {evaluation.improvements.map((imp, idx) => (
                        <li key={idx}>{imp}</li>
                      ))}
                    </ul>
                  </div>
                </div>

                {evaluation.upgradedAnswer && (
                  <div className="rounded-xl border border-accent-200 bg-accent-50/50 p-4 space-y-1.5">
                    <p className="text-xs font-semibold text-accent-700">
                      Versi Penyempurnaan Jawaban Anda
                    </p>
                    <p className="text-sm text-navy-900 leading-relaxed">
                      {evaluation.upgradedAnswer}
                    </p>
                  </div>
                )}
              </CardContent>
            </Card>

            <Card variant="elevated">
              <CardHeader className="pb-3">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <CardTitle className="text-base">
                    Contoh Jawaban Model Band 4 (~45 Detik)
                  </CardTitle>
                  <div className="flex items-center gap-2">
                    {speechSupported && (
                      <Button
                        type="button"
                        size="sm"
                        variant="outline"
                        onClick={handleTogglePlayModel}
                      >
                        <Volume2 className="h-3.5 w-3.5" aria-hidden="true" />
                        {isPlayingModel ? "Hentikan Audio" : "Dengar Model"}
                      </Button>
                    )}
                    <Button
                      type="button"
                      size="sm"
                      variant="outline"
                      aria-expanded={showModelAnswer}
                      onClick={() => setShowModelAnswer((prev) => !prev)}
                    >
                      {showModelAnswer ? "Tutup Contoh" : "Lihat Teks Model"}
                    </Button>
                  </div>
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
