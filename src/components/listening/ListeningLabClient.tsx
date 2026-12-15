"use client";

import * as React from "react";
import {
  AlertCircle,
  BookmarkCheck,
  BookmarkPlus,
  BookOpen,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  Clock,
  Eye,
  EyeOff,
  Headphones,
  Languages,
  Lightbulb,
  List,
  Pause,
  Play,
  RotateCcw,
  Shuffle,
  Sparkles,
  Square,
  Volume2,
  Wand2,
  X,
} from "lucide-react";
import { CEFR_LEVELS } from "@/data/curriculum";
import { LISTENING_EXERCISES } from "@/data/listening/listeningExercises";
import { useLearningProgress } from "@/hooks/useLearningProgress";
import {
  evaluateDictationSet,
  evaluateFullDictationSet,
} from "@/lib/listening/listeningUtils";
import {
  getSkillStatsMap,
  getTopicQuizSummary,
} from "@/lib/storage/learningStorage";
import type {
  ListeningExercise,
  ListeningVocabularyNote,
  StarterLevel,
} from "@/types/learning";
import {
  isBrowserSpeechSupported,
  pauseSpeech,
  resumeSpeech,
  speakEnglishPhrase,
  speakEnglishSequence,
  stopSpeech,
} from "@/components/vocabulary/speechHelper";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { ExpandablePanel } from "@/components/ui/ExpandablePanel";
import { ModuleHeroCard } from "@/components/ui/ModuleHeroCard";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/Card";
import { Input } from "@/components/ui/Input";
import { ProgressBar } from "@/components/ui/ProgressBar";
import { Textarea } from "@/components/ui/Textarea";
import { cn } from "@/lib/utils/cn";

type PlaybackState = "idle" | "playing" | "paused";
type PracticeTab = "quiz" | "dictation";
type DictationMode = "full_sentence" | "fill_blank";

const TEMPO_OPTIONS = [
  { label: "0.75x Pelan", value: 0.75 },
  { label: "0.9x Normal", value: 0.9 },
  { label: "1.1x Cepat", value: 1.1 },
] as const;

export function ListeningLabClient() {
  const {
    state,
    isHydrated,
    recordQuizResult,
    logSkillPractice,
    addCustomVocabulary,
  } = useLearningProgress();

  const [selectedLevel, setSelectedLevel] = React.useState<StarterLevel | null>(
    null
  );
  const [selectedId, setSelectedId] = React.useState<string | null>(null);
  const [showExerciseDrawer, setShowExerciseDrawer] = React.useState(false);

  // Custom AI scenarios (session-only)
  const [customExercises, setCustomExercises] = React.useState<
    ListeningExercise[]
  >([]);
  const [customTopicInput, setCustomTopicInput] = React.useState("");
  const [isGeneratingTopic, setIsGeneratingTopic] = React.useState(false);
  const [generatingMode, setGeneratingMode] = React.useState<
    "custom_topic" | "random_topic" | null
  >(null);
  const [topicGenError, setTopicGenError] = React.useState<string | null>(null);

  // Audio player state
  const [playbackState, setPlaybackState] = React.useState<PlaybackState>("idle");
  const [playbackRate, setPlaybackRate] = React.useState<number>(0.9);
  const [activeLineIndex, setActiveLineIndex] = React.useState<number | null>(
    null
  );
  const [playingSingleKey, setPlayingSingleKey] = React.useState<string | null>(
    null
  );

  // Practice tabs: Comprehension Quiz + Micro-Listening Dictation
  const [activeTab, setActiveTab] = React.useState<PracticeTab>("quiz");
  const [selectedAnswers, setSelectedAnswers] = React.useState<
    Record<string, number>
  >({});
  const [submitted, setSubmitted] = React.useState(false);
  const [validationError, setValidationError] = React.useState<string | null>(
    null
  );

  const [dictationAnswers, setDictationAnswers] = React.useState<
    Record<string, string>
  >({});
  const [dictationSubmitted, setDictationSubmitted] = React.useState(false);
  const [dictationError, setDictationError] = React.useState<string | null>(
    null
  );
  const [dictationMode, setDictationMode] =
    React.useState<DictationMode>("full_sentence");
  const [fullDictationAnswers, setFullDictationAnswers] = React.useState<
    Record<number, string>
  >({});
  const [fullDictationSubmitted, setFullDictationSubmitted] =
    React.useState(false);
  const [fullDictationError, setFullDictationError] = React.useState<
    string | null
  >(null);
  const [dictationLogged, setDictationLogged] = React.useState(false);

  // Transcript & anti-spoiler vocab preview controls
  const [showTranscript, setShowTranscript] = React.useState(false);
  const [showTranslation, setShowTranslation] = React.useState(false);
  const [vocabPreviewOpen, setVocabPreviewOpen] = React.useState(false);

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
  const activeLevel: StarterLevel =
    selectedLevel ?? state.profile.startingLevel;
  const allExercises = [...customExercises, ...LISTENING_EXERCISES];
  const pickDefaultExerciseForLevel = (
    level: StarterLevel,
    exercises: ListeningExercise[]
  ): ListeningExercise =>
    exercises.find((ex) => ex.level === level) ??
    exercises[0] ??
    LISTENING_EXERCISES[0];

  const activeExercise =
    (selectedId
      ? allExercises.find((ex) => ex.id === selectedId)
      : undefined) ?? pickDefaultExerciseForLevel(activeLevel, allExercises);

  const summary = getTopicQuizSummary(state.quizAttempts, activeExercise.id);

  const listeningSessionsCount = getSkillStatsMap(state).listening.sessionsCount;

  const savedCustomWordsLower = new Set(
    state.customVocabulary.map((item) => item.word.toLowerCase())
  );

  const resetExerciseInteractionState = () => {
    stopSpeech();
    setPlaybackState("idle");
    setActiveLineIndex(null);
    setPlayingSingleKey(null);
    setSelectedAnswers({});
    setSubmitted(false);
    setValidationError(null);
    setDictationAnswers({});
    setDictationSubmitted(false);
    setDictationError(null);
    setFullDictationAnswers({});
    setFullDictationSubmitted(false);
    setFullDictationError(null);
    setDictationLogged(false);
    setShowTranscript(false);
    setShowTranslation(false);
    setVocabPreviewOpen(false);
  };

  const handleSelectExerciseFromDrawer = (exercise: ListeningExercise) => {
    resetExerciseInteractionState();
    setSelectedLevel(exercise.level);
    setSelectedId(exercise.id);
    setShowExerciseDrawer(false);
  };

  const handleSelectLevel = (nextLevel: StarterLevel) => {
    resetExerciseInteractionState();
    setSelectedLevel(nextLevel);
    const nextMatch = pickDefaultExerciseForLevel(nextLevel, allExercises);
    setSelectedId(nextMatch.id);
  };

  const cycleCuratedFallback = (targetLevel: StarterLevel): boolean => {
    const sameLevelExercises = allExercises.filter(
      (ex) => ex.level === targetLevel
    );
    if (sameLevelExercises.length <= 1) return false;
    const currentIdx = sameLevelExercises.findIndex(
      (ex) => ex.id === activeExercise.id
    );
    const nextExercise =
      sameLevelExercises[(currentIdx + 1) % sameLevelExercises.length];
    resetExerciseInteractionState();
    setSelectedId(nextExercise.id);
    return true;
  };

  const handleDeleteCustomExercise = (id: string) => {
    const remaining = allExercises.filter((ex) => ex.id !== id);
    const remainingForLevel = remaining.filter(
      (ex) => ex.level === activeLevel
    );
    const fallback =
      remainingForLevel[0] ?? remaining[0] ?? LISTENING_EXERCISES[0];

    setCustomExercises((prev) => prev.filter((ex) => ex.id !== id));
    if (activeExercise.id === id) {
      resetExerciseInteractionState();
      setSelectedId(fallback.id);
    }
  };

  const handleGenerateTopic = async (mode: "custom_topic" | "random_topic") => {
    const trimmed = customTopicInput.trim();
    if (mode === "custom_topic" && trimmed.length < 2) {
      setTopicGenError(
        "Tuliskan topik audio minimal 2 karakter (misal: Pengumuman bandara atau Meeting tim)."
      );
      return;
    }

    setIsGeneratingTopic(true);
    setGeneratingMode(mode);
    setTopicGenError(null);

    try {
      const excludeTitles = allExercises
        .filter((ex) => ex.level === activeLevel)
        .map((ex) => ex.title);

      const response = await fetch("/api/listening-generate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          mode,
          level: activeLevel,
          topic: mode === "custom_topic" ? trimmed : undefined,
          excludeTitles,
        }),
      });

      const payload = (await response.json()) as {
        exercise?: ListeningExercise | null;
        error?: string;
      };

      if (!response.ok || !payload.exercise) {
        if (mode === "random_topic" && cycleCuratedFallback(activeLevel)) {
          return;
        }
        setTopicGenError(
          payload.error ??
            "Gagal membuat latihan audio baru. Coba lagi sebentar atau pilih dari Daftar Audio."
        );
        return;
      }

      const newExercise = payload.exercise;
      setCustomExercises((prev) => [newExercise, ...prev]);
      setSelectedLevel(newExercise.level);
      resetExerciseInteractionState();
      setSelectedId(newExercise.id);
      if (mode === "custom_topic") {
        setCustomTopicInput("");
      }
    } catch {
      if (mode === "random_topic" && cycleCuratedFallback(activeLevel)) {
        return;
      }
      setTopicGenError(
        "Terjadi gangguan jaringan saat membuat skenario audio baru. Periksa koneksi Anda lalu coba lagi."
      );
    } finally {
      setIsGeneratingTopic(false);
      setGeneratingMode(null);
    }
  };

  const startPlayback = (rateOverride?: number) => {
    const rate = rateOverride ?? playbackRate;
    setPlayingSingleKey(null);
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

  const handleStopAudio = () => {
    stopSpeech();
    setPlaybackState("idle");
    setActiveLineIndex(null);
    setPlayingSingleKey(null);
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

  const handleSelectTempo = (nextRate: number) => {
    setPlaybackRate(nextRate);
    if (playbackState === "playing") {
      stopSpeech();
      startPlayback(nextRate);
    } else if (playbackState === "paused") {
      stopSpeech();
      setPlaybackState("idle");
      setActiveLineIndex(null);
    }
  };

  const handleSwitchPracticeTab = (nextTab: PracticeTab) => {
    setActiveTab(nextTab);
    if (
      nextTab === "dictation" &&
      ((dictationMode === "full_sentence" && !fullDictationSubmitted) ||
        (dictationMode === "fill_blank" && !dictationSubmitted))
    ) {
      setShowTranscript(false);
    }
  };

  const handleToggleSinglePhrase = (key: string, englishText: string) => {
    if (playingSingleKey === key) {
      handleStopAudio();
      return;
    }

    setPlaybackState("idle");
    setActiveLineIndex(null);
    speakEnglishPhrase(englishText, playbackRate, {
      onStart: () => setPlayingSingleKey(key),
      onEnd: () => setPlayingSingleKey(null),
    });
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

  const dictationBlanks = activeExercise.dictationBlanks ?? [];
  const fullDictationLines = activeExercise.transcript.slice(0, 4);

  const handleSubmitFullDictation = (event: React.FormEvent) => {
    event.preventDefault();
    if (fullDictationLines.length === 0) return;

    const hasEmpty = fullDictationLines.some(
      (_, idx) => (fullDictationAnswers[idx] ?? "").trim().length === 0
    );
    if (hasEmpty) {
      setFullDictationError(
        "Ketik kalimat yang Anda dengar pada semua kotak sebelum memeriksa hasil dikte."
      );
      return;
    }

    setFullDictationError(null);
    setFullDictationSubmitted(true);
    setShowTranscript(true);

    if (!dictationLogged) {
      logSkillPractice({
        skill: "listening",
        title: `Listening Dikte: ${activeExercise.title}`,
        durationMinutes: Math.max(
          4,
          Math.round(activeExercise.estimatedMinutes * 0.6)
        ),
        path: "/listening",
      });
      setDictationLogged(true);
    }
  };

  const handleSubmitDictation = (event: React.FormEvent) => {
    event.preventDefault();
    if (dictationBlanks.length === 0) return;

    const hasEmpty = dictationBlanks.some(
      (item) => (dictationAnswers[item.id] ?? "").trim().length === 0
    );
    if (hasEmpty) {
      setDictationError(
        "Isi semua bagian rumpang sebelum memeriksa hasil dikte."
      );
      return;
    }

    setDictationError(null);
    setDictationSubmitted(true);
    setShowTranscript(true);

    if (!dictationLogged) {
      logSkillPractice({
        skill: "listening",
        title: `Listening Dikte: ${activeExercise.title}`,
        durationMinutes: Math.max(
          4,
          Math.round(activeExercise.estimatedMinutes * 0.6)
        ),
        path: "/listening",
      });
      setDictationLogged(true);
    }
  };

  const handleSaveVocabNote = (note: ListeningVocabularyNote) => {
    if (savedCustomWordsLower.has(note.word.toLowerCase())) return;
    addCustomVocabulary({
      word: note.word,
      partOfSpeech: note.partOfSpeech ?? "expression",
      indonesianMeaning: note.meaning,
      pronunciationHint: "Latih pelafalan dari audio Listening Lab",
      exampleSentence: note.example ?? note.word,
      exampleTranslation:
        note.exampleTranslation ??
        `Contoh penggunaan kata '${note.word}' dari audio latihan.`,
      usageNote: `Disimpan dari Listening: ${activeExercise.title}`,
      level: activeExercise.level,
    });
  };

  const currentScore = submitted
    ? activeExercise.questions.reduce(
        (total, q) =>
          total + (selectedAnswers[q.id] === q.correctIndex ? 1 : 0),
        0
      )
    : 0;

  const dictationEval = dictationSubmitted
    ? evaluateDictationSet(dictationBlanks, dictationAnswers)
    : null;

  const fullDictationEval = fullDictationSubmitted
    ? evaluateFullDictationSet(fullDictationLines, fullDictationAnswers)
    : null;

  const isPracticeCompleted =
    submitted || dictationSubmitted || fullDictationSubmitted;
  const transcriptUnlocked = isPracticeCompleted || !speechSupported;
  const canShowVocab =
    isPracticeCompleted || vocabPreviewOpen || !speechSupported;

  const audioProgressPct =
    playbackState !== "idle" &&
    activeLineIndex !== null &&
    activeExercise.transcript.length > 0
      ? Math.round(
          ((activeLineIndex + 1) / activeExercise.transcript.length) * 100
        )
      : 0;

  const keyVocabulary = activeExercise.keyVocabulary ?? [];

  return (
    <div className="space-y-6">
      <ModuleHeroCard
        compact
        badges={
          <>
            <Badge variant="indigo">
              <Headphones className="h-3.5 w-3.5" aria-hidden="true" />
              Direct Studio
            </Badge>
            <Badge variant="glass">
              {listeningSessionsCount} sesi latihan
            </Badge>
            {customExercises.length > 0 && (
              <Badge variant="glass">
                +{customExercises.length} audio kustom
              </Badge>
            )}
          </>
        }
        title="Listening Lab"
        description="Langsung dengarkan audio sesuai level CEFR Anda, kerjakan kuis atau dikte kalimat utuh, lalu simpan kosakata kunci."
        actions={
          <button
            type="button"
            aria-expanded={showExerciseDrawer}
            onClick={() => setShowExerciseDrawer((prev) => !prev)}
            className={cn(
              "inline-flex h-9 items-center gap-1.5 rounded-xl border px-3.5 text-xs font-semibold transition-colors cursor-pointer",
              showExerciseDrawer
                ? "border-white bg-white text-navy-900"
                : "border-white/20 bg-white/10 text-white hover:bg-white/20"
            )}
          >
            <List className="h-3.5 w-3.5" aria-hidden="true" />
            Daftar Audio
            {showExerciseDrawer ? (
              <ChevronUp className="h-3.5 w-3.5" aria-hidden="true" />
            ) : (
              <ChevronDown className="h-3.5 w-3.5" aria-hidden="true" />
            )}
          </button>
        }
        bodyClassName="space-y-4"
      >
        <div className="flex flex-wrap items-center gap-2">
          <span className="text-xs font-medium text-ink-muted">
            Level Aktif:
          </span>
          {CEFR_LEVELS.map((level) => (
            <Button
              key={level}
              type="button"
              size="sm"
              variant={activeLevel === level ? "primary" : "outline"}
              onClick={() => handleSelectLevel(level)}
            >
              {level}
              {state.profile.startingLevel === level ? " (Saya)" : ""}
            </Button>
          ))}
        </div>

        <form
          onSubmit={(e) => {
            e.preventDefault();
            void handleGenerateTopic("custom_topic");
          }}
          className="flex flex-col gap-2 sm:flex-row sm:items-center rounded-xl border border-border bg-surface-subtle/50 p-3"
        >
          <Button
            type="button"
            size="sm"
            variant="primary"
            isLoading={isGeneratingTopic && generatingMode === "random_topic"}
            disabled={isGeneratingTopic}
            onClick={() => void handleGenerateTopic("random_topic")}
            className="shrink-0"
          >
            <Shuffle className="h-3.5 w-3.5" aria-hidden="true" />
            Ganti Audio Acak ({activeLevel})
          </Button>

          <Input
            value={customTopicInput}
            onChange={(e) => {
              setCustomTopicInput(e.target.value);
              if (topicGenError) setTopicGenError(null);
            }}
            maxLength={120}
            aria-label="Request topik audio listening kustom"
            placeholder="Atau ketik skenario bebas (mis. Pengumuman bandara, meeting tim)..."
            disabled={isGeneratingTopic}
            className="flex-1"
          />

          <Button
            type="submit"
            size="sm"
            variant="accent"
            isLoading={isGeneratingTopic && generatingMode === "custom_topic"}
            disabled={
              isGeneratingTopic || customTopicInput.trim().length < 2
            }
            className="shrink-0"
          >
            <Wand2 className="h-3.5 w-3.5" aria-hidden="true" />
            Buat Audio
          </Button>
        </form>

        {topicGenError && (
          <p role="alert" className="text-xs font-medium text-warning">
            {topicGenError}
          </p>
        )}

        <ExpandablePanel isOpen={showExerciseDrawer}>
          <div className="rounded-xl border border-border bg-surface-subtle/40 p-3.5 space-y-2.5">
            <div className="flex items-center justify-between gap-2">
              <p className="text-xs font-semibold text-navy-900">
                Pilih Latihan Audio
              </p>
              <span className="text-[11px] text-ink-muted">
                Klik kartu untuk langsung memutar dan berlatih audio tersebut
              </span>
            </div>
            <div className="grid gap-2.5 sm:grid-cols-2 lg:grid-cols-5">
              {allExercises.map((ex) => {
                const isSelected = ex.id === activeExercise.id;
                const exSummary = getTopicQuizSummary(
                  state.quizAttempts,
                  ex.id
                );

                return (
                  <div key={ex.id} className="relative">
                    <button
                      type="button"
                      onClick={() => handleSelectExerciseFromDrawer(ex)}
                      className={cn(
                        "w-full h-full rounded-xl border p-3 text-left transition-colors cursor-pointer space-y-1.5",
                        ex.isAi && "pr-8",
                        isSelected
                          ? "border-navy-900 bg-navy-900 text-white"
                          : "border-border bg-surface hover:bg-surface-subtle/60"
                      )}
                    >
                      <div className="flex items-center justify-between gap-1.5">
                        <div className="flex items-center gap-1">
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
                          {ex.isAi && (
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
                        {ex.title}
                      </p>
                    </button>

                    {ex.isAi && (
                      <button
                        type="button"
                        onClick={() => handleDeleteCustomExercise(ex.id)}
                        aria-label={`Hapus audio kustom ${ex.title}`}
                        className={cn(
                          "absolute top-2 right-2 inline-flex h-6 w-6 items-center justify-center rounded-md transition-colors cursor-pointer",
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
        </ExpandablePanel>
      </ModuleHeroCard>

      <Card variant="navy">
        <CardContent className="p-6 sm:p-7 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex flex-wrap items-center gap-2">
              <Badge className="border-white/20 bg-white/10 text-white">
                {activeExercise.level}
              </Badge>
              {activeExercise.isAi && (
                <Badge className="border-accent-300/40 bg-accent-500/25 text-white">
                  <Sparkles className="h-3 w-3" aria-hidden="true" />
                  AI Kustom
                </Badge>
              )}
              <Badge className="border-white/20 bg-white/10 text-white">
                <Clock className="h-3.5 w-3.5" aria-hidden="true" />
                {activeExercise.estimatedMinutes} mnt
              </Badge>
              {summary && (
                <Badge className="border-emerald-300/40 bg-emerald-500/25 text-emerald-100">
                  Skor Kuis Terbaik: {summary.bestScore}/{summary.totalQuestions}
                </Badge>
              )}
            </div>

            <div className="flex flex-wrap items-center gap-1.5">
              {TEMPO_OPTIONS.map((opt) => (
                <Button
                  key={opt.value}
                  type="button"
                  size="sm"
                  variant={playbackRate === opt.value ? "accent" : "secondary"}
                  onClick={() => handleSelectTempo(opt.value)}
                >
                  {opt.label}
                </Button>
              ))}
            </div>
          </div>

          <div className="space-y-1.5">
            <h2 className="font-display text-xl sm:text-2xl font-bold text-white">
              {activeExercise.title}
            </h2>
            <p className="text-sm text-slate-200">{activeExercise.objective}</p>
          </div>

          {activeExercise.listeningTip && (
            <div className="rounded-xl border border-white/15 bg-white/10 px-3.5 py-2.5 flex items-start gap-2.5 text-xs text-slate-100">
              <Lightbulb
                className="mt-0.5 h-4 w-4 shrink-0 text-amber-300"
                aria-hidden="true"
              />
              <p className="leading-relaxed">
                <strong>Tips Fokus Mendengar:</strong>{" "}
                {activeExercise.listeningTip}
              </p>
            </div>
          )}

          {speechSupported ? (
            <div className="space-y-3 pt-1">
              <div className="flex flex-wrap items-center gap-2.5">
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

                {playbackState !== "idle" && (
                  <Button
                    type="button"
                    variant="danger"
                    onClick={handleStopAudio}
                  >
                    <Square className="h-4 w-4" aria-hidden="true" />
                    Hentikan
                  </Button>
                )}

                <Button
                  type="button"
                  variant="secondary"
                  onClick={handleReplay}
                >
                  <RotateCcw className="h-4 w-4" aria-hidden="true" />
                  Ulangi dari Awal
                </Button>

                {playbackState !== "idle" && activeLineIndex !== null && (
                  <span className="text-xs text-indigo-100 tabular-nums">
                    Baris {activeLineIndex + 1} /{" "}
                    {activeExercise.transcript.length}
                    {playbackState === "paused" ? " (Dijeda)" : "..."}
                  </span>
                )}
              </div>

              {playbackState !== "idle" && activeLineIndex !== null && (
                <ProgressBar
                  value={audioProgressPct}
                  size="sm"
                  variant="accent"
                />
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
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <CardTitle className="text-lg">
                Latihan Pemahaman &amp; Dikte Audio
              </CardTitle>
              <CardDescription>
                Uji pemahaman makna secara umum lalu latih ketelitian menangkap
                kata lewat Latihan Dikte.
              </CardDescription>
            </div>

            <div
              role="tablist"
              aria-label="Mode latihan listening"
              className="inline-flex rounded-xl border border-border bg-surface-subtle p-1 shrink-0"
            >
              <button
                type="button"
                role="tab"
                aria-selected={activeTab === "quiz"}
                onClick={() => handleSwitchPracticeTab("quiz")}
                className={cn(
                  "rounded-lg px-3 py-1.5 text-xs font-semibold transition-colors cursor-pointer",
                  activeTab === "quiz"
                    ? "bg-navy-900 text-white lp-shadow-xs"
                    : "text-ink-muted hover:text-navy-900"
                )}
              >
                Kuis Pemahaman ({activeExercise.questions.length})
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={activeTab === "dictation"}
                onClick={() => handleSwitchPracticeTab("dictation")}
                className={cn(
                  "rounded-lg px-3 py-1.5 text-xs font-semibold transition-colors cursor-pointer",
                  activeTab === "dictation"
                    ? "bg-navy-900 text-white lp-shadow-xs"
                    : "text-ink-muted hover:text-navy-900"
                )}
              >
                Latihan Dikte
              </button>
            </div>
          </div>
        </CardHeader>

        {activeTab === "quiz" ? (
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
                  className="lp-motion-enter flex flex-wrap items-center justify-between gap-3 rounded-xl border border-success-border bg-success-bg/60 p-4"
                >
                  <div>
                    <p className="font-display text-base font-bold text-navy-900">
                      Skor Kuis Pemahaman: {currentScore} /{" "}
                      {activeExercise.questions.length}
                    </p>
                    <p className="text-xs text-ink-secondary">
                      Transkrip sekarang terbuka di bawah, atau coba tantangan
                      Latihan Dikte untuk melatih detail kata.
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
              {transcriptUnlocked ? (
                <Button
                  type="button"
                  variant="outline"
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
                      Lihat Transkrip
                    </>
                  )}
                </Button>
              ) : (
                <span className="text-xs text-ink-muted">
                  Transkrip &amp; kosakata kunci terbuka otomatis setelah Anda
                  memeriksa jawaban.
                </span>
              )}

              {!submitted ? (
                <Button type="submit" variant="accent">
                  Periksa &amp; Buka Transkrip
                </Button>
              ) : (
                <div className="flex flex-wrap items-center gap-2">
                  {!dictationSubmitted && !fullDictationSubmitted && (
                    <Button
                      type="button"
                      variant="outline"
                      onClick={() => handleSwitchPracticeTab("dictation")}
                    >
                      Lanjut ke Latihan Dikte
                    </Button>
                  )}
                  <Button
                    type="button"
                    variant="secondary"
                    onClick={() => {
                      setSelectedAnswers({});
                      setSubmitted(false);
                    }}
                  >
                    <RotateCcw className="h-4 w-4" aria-hidden="true" />
                    Ulangi Kuis
                  </Button>
                </div>
              )}
            </CardFooter>
          </form>
        ) : (
          <div className="space-y-4">
            <div className="px-6 pt-1 flex flex-wrap items-center justify-between gap-2">
              <div
                role="group"
                aria-label="Mode latihan dikte"
                className="inline-flex rounded-lg border border-border bg-surface-subtle p-0.5 text-xs"
              >
                <button
                  type="button"
                  onClick={() => setDictationMode("full_sentence")}
                  className={cn(
                    "rounded-md px-2.5 py-1 font-semibold transition-colors cursor-pointer",
                    dictationMode === "full_sentence"
                      ? "bg-surface text-navy-900 lp-shadow-xs"
                      : "text-ink-muted hover:text-navy-900"
                  )}
                >
                  Kalimat Utuh (Tanpa Teks)
                </button>
                <button
                  type="button"
                  onClick={() => setDictationMode("fill_blank")}
                  className={cn(
                    "rounded-md px-2.5 py-1 font-semibold transition-colors cursor-pointer",
                    dictationMode === "fill_blank"
                      ? "bg-surface text-navy-900 lp-shadow-xs"
                      : "text-ink-muted hover:text-navy-900"
                  )}
                >
                  Rumpang (Terpandu)
                </button>
              </div>
              <span className="text-[11px] text-ink-muted">
                {dictationMode === "full_sentence"
                  ? "Dengarkan lalu ketik seluruh kalimat tanpa bantuan teks"
                  : "Isi satu kata kunci yang hilang dari tiap baris audio"}
              </span>
            </div>

            {dictationMode === "full_sentence" ? (
              <form onSubmit={handleSubmitFullDictation}>
                <CardContent className="space-y-4">
                  {fullDictationLines.map((line, idx) => {
                    const singleKey = `full-dict-${idx}`;
                    const isPlayingThisLine = playingSingleKey === singleKey;
                    const expectedWordCount = line.english
                      .trim()
                      .split(/\s+/).length;
                    const userVal = fullDictationAnswers[idx] ?? "";
                    const lineResult = fullDictationEval?.resultsByIndex[idx];

                    return (
                      <div
                        key={`full-dict-${idx}-${line.english}`}
                        className="rounded-xl border border-border bg-surface-subtle/40 p-4 space-y-3"
                      >
                        <div className="flex flex-wrap items-center justify-between gap-2">
                          <div className="flex flex-wrap items-center gap-2">
                            <p className="text-xs font-semibold uppercase tracking-wider text-navy-900">
                              Kalimat {idx + 1}
                              {line.speaker ? ` • ${line.speaker}` : ""}
                            </p>
                            <Badge variant="neutral">
                              {expectedWordCount} kata
                            </Badge>
                            {lineResult && (
                              <Badge
                                variant={
                                  lineResult.isPassing ? "success" : "warning"
                                }
                              >
                                {lineResult.accuracyPct}% akurat (
                                {lineResult.matchedWords}/
                                {lineResult.totalWords})
                              </Badge>
                            )}
                          </div>

                          {speechSupported && (
                            <Button
                              type="button"
                              size="sm"
                              variant={
                                isPlayingThisLine ? "danger" : "outline"
                              }
                              onClick={() =>
                                handleToggleSinglePhrase(
                                  singleKey,
                                  line.english
                                )
                              }
                            >
                              {isPlayingThisLine ? (
                                <>
                                  <Square
                                    className="h-3.5 w-3.5"
                                    aria-hidden="true"
                                  />
                                  Stop Kalimat
                                </>
                              ) : (
                                <>
                                  <Volume2
                                    className="h-3.5 w-3.5"
                                    aria-hidden="true"
                                  />
                                  Putar Kalimat
                                </>
                              )}
                            </Button>
                          )}
                        </div>

                        <Textarea
                          rows={2}
                          value={userVal}
                          disabled={fullDictationSubmitted}
                          onChange={(e) => {
                            setFullDictationAnswers((prev) => ({
                              ...prev,
                              [idx]: e.target.value,
                            }));
                            if (fullDictationError) setFullDictationError(null);
                          }}
                          aria-label={`Ketik kalimat utuh nomor ${idx + 1}`}
                          placeholder="Dengarkan audio kalimat ini lalu ketik persis seperti yang Anda dengar..."
                          hasError={Boolean(lineResult && !lineResult.isPassing)}
                        />

                        {lineResult && (
                          <div
                            role="status"
                            className={cn(
                              "rounded-xl border px-3.5 py-3 space-y-1.5 text-xs",
                              lineResult.isPassing
                                ? "border-success-border bg-success-bg/70 text-navy-900"
                                : "border-warning-border bg-warning-bg/70 text-navy-900"
                            )}
                          >
                            <p className="text-[11px] font-semibold uppercase tracking-wider text-ink-muted">
                              Perbandingan Kata (Hijau = tepat, Merah = terlewat/salah eja):
                            </p>
                            <p className="font-display text-sm leading-relaxed">
                              {lineResult.tokens.map((tok, tokIdx) => (
                                <span key={`${tok.expected}-${tokIdx}`}>
                                  <span
                                    className={cn(
                                      tok.matched
                                        ? "font-semibold text-success"
                                        : "font-semibold text-error underline decoration-dotted underline-offset-4"
                                    )}
                                  >
                                    {tok.expected}
                                  </span>
                                  {tokIdx < lineResult.tokens.length - 1
                                    ? " "
                                    : ""}
                                </span>
                              ))}
                            </p>
                            <p className="text-ink-secondary">
                              Arti: {line.indonesian}
                            </p>
                          </div>
                        )}
                      </div>
                    );
                  })}

                  {fullDictationError && (
                    <div
                      role="alert"
                      className="flex items-center gap-2 rounded-xl border border-warning-border bg-warning-bg px-4 py-3 text-sm font-medium text-navy-900"
                    >
                      <AlertCircle
                        className="h-4 w-4 shrink-0 text-warning"
                        aria-hidden="true"
                      />
                      <span>{fullDictationError}</span>
                    </div>
                  )}

                  {fullDictationEval && (
                    <div
                      role="status"
                      className="lp-motion-enter flex flex-wrap items-center justify-between gap-3 rounded-xl border border-success-border bg-success-bg/60 p-4"
                    >
                      <div>
                        <p className="font-display text-base font-bold text-navy-900">
                          Rata-rata Akurasi Dikte:{" "}
                          {fullDictationEval.averageAccuracyPct}% •{" "}
                          {fullDictationEval.passedCount} /{" "}
                          {fullDictationEval.total} kalimat tuntas
                        </p>
                        <p className="text-xs text-ink-secondary">
                          Sesi latihan dikte sudah dicatat dan transkrip telah
                          dibuka di bawah.
                        </p>
                      </div>
                      <Badge
                        variant={
                          fullDictationEval.averageAccuracyPct >= 80
                            ? "success"
                            : "warning"
                        }
                      >
                        {fullDictationEval.averageAccuracyPct}%
                      </Badge>
                    </div>
                  )}
                </CardContent>

                <CardFooter className="flex-wrap justify-between gap-3">
                  {transcriptUnlocked ? (
                    <Button
                      type="button"
                      variant="outline"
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
                          Lihat Transkrip
                        </>
                      )}
                    </Button>
                  ) : (
                    <span className="text-xs text-ink-muted">
                      Transkrip &amp; kosakata kunci terbuka otomatis setelah
                      Anda memeriksa dikte.
                    </span>
                  )}

                  {!fullDictationSubmitted ? (
                    <Button type="submit" variant="accent">
                      Periksa Dikte Kalimat
                    </Button>
                  ) : (
                    <Button
                      type="button"
                      variant="secondary"
                      onClick={() => {
                        setFullDictationAnswers({});
                        setFullDictationSubmitted(false);
                      }}
                    >
                      <RotateCcw className="h-4 w-4" aria-hidden="true" />
                      Ulangi Dikte Utuh
                    </Button>
                  )}
                </CardFooter>
              </form>
            ) : (
              <form onSubmit={handleSubmitDictation}>
                <CardContent className="space-y-4">
                  {dictationBlanks.length === 0 ? (
                    <div className="rounded-xl border border-dashed border-border-strong bg-surface-subtle/50 p-5 text-center text-xs text-ink-secondary">
                      Belum ada soal dikte rumpang untuk latihan ini. Gunakan
                      mode Kalimat Utuh di atas.
                    </div>
                  ) : (
                    dictationBlanks.map((item, idx) => {
                      const targetLine =
                        activeExercise.transcript[item.lineIndex]?.english ??
                        "";
                      const singleKey = `dict-${item.id}`;
                      const isPlayingThisLine = playingSingleKey === singleKey;
                      const userVal = dictationAnswers[item.id] ?? "";
                      const isCorrect =
                        dictationSubmitted &&
                        Boolean(dictationEval?.resultsById[item.id]);

                      return (
                        <div
                          key={item.id}
                          className="rounded-xl border border-border bg-surface-subtle/40 p-4 space-y-3"
                        >
                          <div className="flex flex-wrap items-start justify-between gap-2">
                            <div className="space-y-1">
                              <p className="text-xs font-semibold uppercase tracking-wider text-ink-muted">
                                Soal Dikte {idx + 1}
                              </p>
                              <p className="font-display text-sm font-semibold text-navy-900">
                                {item.sentenceWithBlank}
                              </p>
                            </div>

                            {speechSupported && targetLine && (
                              <Button
                                type="button"
                                size="sm"
                                variant={
                                  isPlayingThisLine ? "danger" : "outline"
                                }
                                onClick={() =>
                                  handleToggleSinglePhrase(
                                    singleKey,
                                    targetLine
                                  )
                                }
                              >
                                {isPlayingThisLine ? (
                                  <>
                                    <Square
                                      className="h-3.5 w-3.5"
                                      aria-hidden="true"
                                    />
                                    Stop Baris
                                  </>
                                ) : (
                                  <>
                                    <Volume2
                                      className="h-3.5 w-3.5"
                                      aria-hidden="true"
                                    />
                                    Putar Baris Ini
                                  </>
                                )}
                              </Button>
                            )}
                          </div>

                          <div className="space-y-1.5">
                            <Input
                              value={userVal}
                              disabled={dictationSubmitted}
                              onChange={(e) => {
                                setDictationAnswers((prev) => ({
                                  ...prev,
                                  [item.id]: e.target.value,
                                }));
                                if (dictationError) setDictationError(null);
                              }}
                              aria-label={`Jawaban dikte soal ${idx + 1}`}
                              placeholder="Ketik kata yang Anda dengar..."
                              hasError={dictationSubmitted && !isCorrect}
                            />
                            {!dictationSubmitted && item.hint && (
                              <p className="text-[11px] text-ink-muted">
                                Petunjuk: {item.hint}
                              </p>
                            )}
                          </div>

                          {dictationSubmitted && (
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
                                    ? "Tepat!"
                                    : `Kata yang tepat: "${item.acceptedAnswers[0]}".`}
                                </strong>{" "}
                                {item.explanation}
                              </p>
                            </div>
                          )}
                        </div>
                      );
                    })
                  )}

                  {dictationError && (
                    <div
                      role="alert"
                      className="flex items-center gap-2 rounded-xl border border-warning-border bg-warning-bg px-4 py-3 text-sm font-medium text-navy-900"
                    >
                      <AlertCircle
                        className="h-4 w-4 shrink-0 text-warning"
                        aria-hidden="true"
                      />
                      <span>{dictationError}</span>
                    </div>
                  )}

                  {dictationEval && (
                    <div
                      role="status"
                      className="lp-motion-enter flex flex-wrap items-center justify-between gap-3 rounded-xl border border-success-border bg-success-bg/60 p-4"
                    >
                      <div>
                        <p className="font-display text-base font-bold text-navy-900">
                          Skor Dikte Rumpang: {dictationEval.score} /{" "}
                          {dictationEval.total}
                        </p>
                        <p className="text-xs text-ink-secondary">
                          Sesi latihan dikte sudah dicatat dan transkrip telah
                          dibuka di bawah.
                        </p>
                      </div>
                      <Badge variant="success">{dictationEval.percentage}%</Badge>
                    </div>
                  )}
                </CardContent>

                {dictationBlanks.length > 0 && (
                  <CardFooter className="flex-wrap justify-between gap-3">
                    {transcriptUnlocked ? (
                      <Button
                        type="button"
                        variant="outline"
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
                            Lihat Transkrip
                          </>
                        )}
                      </Button>
                    ) : (
                      <span className="text-xs text-ink-muted">
                        Transkrip &amp; kosakata kunci terbuka otomatis setelah
                        Anda memeriksa dikte.
                      </span>
                    )}

                    {!dictationSubmitted ? (
                      <Button type="submit" variant="accent">
                        Periksa Dikte
                      </Button>
                    ) : (
                      <Button
                        type="button"
                        variant="secondary"
                        onClick={() => {
                          setDictationAnswers({});
                          setDictationSubmitted(false);
                        }}
                      >
                        <RotateCcw className="h-4 w-4" aria-hidden="true" />
                        Ulangi Dikte
                      </Button>
                    )}
                  </CardFooter>
                )}
              </form>
            )}
          </div>
        )}
      </Card>

      {showTranscript && (
        <Card>
          <CardHeader>
            <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <CardTitle className="text-base">
                  Transkrip Audio Interaktif
                </CardTitle>
                <CardDescription>
                  Putar per baris kalimat sambil membaca teks bahasa Inggris
                  terlebih dahulu, lalu buka terjemahan bila perlu.
                </CardDescription>
              </div>
              <Button
                type="button"
                size="sm"
                variant="outline"
                onClick={() => setShowTranslation((prev) => !prev)}
              >
                <Languages className="h-3.5 w-3.5" aria-hidden="true" />
                {showTranslation
                  ? "Sembunyikan Terjemahan"
                  : "Tampilkan Terjemahan"}
              </Button>
            </div>
          </CardHeader>
          <CardContent className="space-y-3">
            {activeExercise.transcript.map((line, idx) => {
              const lineKey = `transcript-${idx}`;
              const isPlayingLine =
                activeLineIndex === idx || playingSingleKey === lineKey;

              return (
                <div
                  key={`${line.english}-${idx}`}
                  className={cn(
                    "rounded-xl border p-3.5 flex items-start justify-between gap-3 transition-colors",
                    isPlayingLine
                      ? "border-accent-600 bg-accent-50/60"
                      : "border-border bg-surface-subtle/40"
                  )}
                >
                  <div className="space-y-1 min-w-0">
                    {line.speaker && (
                      <p className="text-[11px] font-bold uppercase tracking-wider text-accent-700">
                        {line.speaker}
                      </p>
                    )}
                    <p className="font-display text-sm font-semibold text-navy-900">
                      {line.english}
                    </p>
                    {showTranslation && (
                      <p className="text-xs text-ink-secondary">
                        {line.indonesian}
                      </p>
                    )}
                  </div>

                  {speechSupported && (
                    <button
                      type="button"
                      onClick={() =>
                        handleToggleSinglePhrase(lineKey, line.english)
                      }
                      aria-label={
                        playingSingleKey === lineKey
                          ? `Hentikan baris ${idx + 1}`
                          : `Putar ulang baris ${idx + 1}`
                      }
                      className={cn(
                        "inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border transition-colors cursor-pointer",
                        playingSingleKey === lineKey
                          ? "border-error-border bg-error-bg text-error"
                          : "border-border bg-surface text-navy-900 hover:border-accent-300 hover:bg-accent-50"
                      )}
                    >
                      {playingSingleKey === lineKey ? (
                        <Square className="h-3.5 w-3.5" aria-hidden="true" />
                      ) : (
                        <Volume2 className="h-4 w-4" aria-hidden="true" />
                      )}
                    </button>
                  )}
                </div>
              );
            })}
          </CardContent>
        </Card>
      )}

      {keyVocabulary.length > 0 &&
        (!canShowVocab ? (
          <Card>
            <CardContent className="p-4 sm:p-5 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
              <div className="flex items-start gap-2.5">
                <BookOpen
                  className="mt-0.5 h-4 w-4 shrink-0 text-accent-600"
                  aria-hidden="true"
                />
                <div className="space-y-0.5">
                  <p className="text-sm font-semibold text-navy-900">
                    Kosakata &amp; Ekspresi Kunci ({keyVocabulary.length} item)
                  </p>
                  <p className="text-xs text-ink-muted">
                    Disembunyikan sementara agar tidak membocorkan jawaban Kuis
                    atau Dikte. Terbuka otomatis setelah Anda memeriksa jawaban.
                  </p>
                </div>
              </div>
              <Button
                type="button"
                size="sm"
                variant="outline"
                className="shrink-0"
                onClick={() => setVocabPreviewOpen(true)}
              >
                <Eye className="h-3.5 w-3.5" aria-hidden="true" />
                Intip Kosakata (Pratinjau)
              </Button>
            </CardContent>
          </Card>
        ) : (
          <Card>
            <CardHeader>
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center gap-2">
                  <BookOpen
                    className="h-4 w-4 text-accent-600"
                    aria-hidden="true"
                  />
                  <CardTitle className="text-base">
                    Kosakata &amp; Ekspresi Kunci dari Audio
                  </CardTitle>
                </div>
                {vocabPreviewOpen && !isPracticeCompleted && speechSupported && (
                  <Button
                    type="button"
                    size="sm"
                    variant="ghost"
                    onClick={() => setVocabPreviewOpen(false)}
                  >
                    <EyeOff className="h-3.5 w-3.5" aria-hidden="true" />
                    Tutup Pratinjau
                  </Button>
                )}
              </div>
              <CardDescription>
                Simpan kata atau idiom baru dari audio ini langsung ke Kamus
                Pribadi (/vocabulary) untuk diulas kapan saja.
              </CardDescription>
            </CardHeader>
            <CardContent className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {keyVocabulary.map((note, idx) => {
                const vocabKey = `vocab-${idx}`;
                const isSaved = savedCustomWordsLower.has(
                  note.word.toLowerCase()
                );
                const isPlayingVocab = playingSingleKey === vocabKey;

                return (
                  <div
                    key={note.word}
                    className="rounded-xl border border-border bg-surface-subtle/40 p-3.5 flex flex-col justify-between gap-3"
                  >
                    <div className="space-y-1.5">
                      <div className="flex items-start justify-between gap-2">
                        <div className="min-w-0">
                          <p className="font-display text-sm font-bold text-navy-900">
                            {note.word}
                          </p>
                          {note.partOfSpeech && (
                            <span className="text-[10px] font-medium uppercase tracking-wider text-ink-muted">
                              {note.partOfSpeech}
                            </span>
                          )}
                        </div>
                        {speechSupported && (
                          <button
                            type="button"
                            onClick={() =>
                              handleToggleSinglePhrase(vocabKey, note.word)
                            }
                            aria-label={`Putar pengucapan ${note.word}`}
                            className={cn(
                              "inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-lg border transition-colors cursor-pointer",
                              isPlayingVocab
                                ? "border-error-border bg-error-bg text-error"
                                : "border-border bg-surface text-navy-900 hover:bg-surface-muted"
                            )}
                          >
                            {isPlayingVocab ? (
                              <Square className="h-3 w-3" aria-hidden="true" />
                            ) : (
                              <Volume2 className="h-3.5 w-3.5" aria-hidden="true" />
                            )}
                          </button>
                        )}
                      </div>

                      <p className="text-xs font-medium text-ink-secondary">
                        {note.meaning}
                      </p>
                      {note.example && (
                        <p className="text-[11px] italic text-ink-muted leading-relaxed">
                          &ldquo;{note.example}&rdquo;
                        </p>
                      )}
                    </div>

                    <Button
                      type="button"
                      size="sm"
                      fullWidth
                      variant={isSaved ? "outline" : "accent"}
                      disabled={isSaved}
                      onClick={() => handleSaveVocabNote(note)}
                    >
                      {isSaved ? (
                        <>
                          <BookmarkCheck
                            className="h-3.5 w-3.5 text-success"
                            aria-hidden="true"
                          />
                          Tersimpan di Vocabulary
                        </>
                      ) : (
                        <>
                          <BookmarkPlus className="h-3.5 w-3.5" aria-hidden="true" />
                          Simpan ke Vocabulary
                        </>
                      )}
                    </Button>
                  </div>
                );
              })}
            </CardContent>
          </Card>
        ))}
    </div>
  );
}
