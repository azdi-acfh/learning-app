"use client";

import * as React from "react";
import {
  AlertCircle,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  Clock,
  Eye,
  Lightbulb,
  List,
  Mic,
  Play,
  RefreshCw,
  RotateCcw,
  Shuffle,
  Sparkles,
  Square,
  Volume2,
  Wand2,
  X,
} from "lucide-react";
import { CEFR_LEVELS } from "@/data/curriculum";
import { SPEAKING_PROMPTS } from "@/data/speaking/speakingPrompts";
import { useLearningProgress } from "@/hooks/useLearningProgress";
import { getSkillStatsMap } from "@/lib/storage/learningStorage";
import {
  buildRecordedAudioBlob,
  createCompatibleAudioRecorder,
} from "@/lib/audio/mediaRecorderUtils";
import type { SpeakingFeedbackResult } from "@/lib/speaking/speakingFeedbackUtils";
import type { ShadowingVariationResult } from "@/lib/speaking/speakingGenerateUtils";
import type { SpeakingPrompt, StarterLevel } from "@/types/learning";
import {
  isBrowserSpeechSupported,
  speakEnglishPhrase,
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
import { ExpandablePanel } from "@/components/ui/ExpandablePanel";
import { Input } from "@/components/ui/Input";
import { ModuleHeroCard } from "@/components/ui/ModuleHeroCard";
import { Textarea } from "@/components/ui/Textarea";
import { cn } from "@/lib/utils/cn";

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

interface BrowserSpeechRecognitionErrorEvent {
  error: string;
}

interface BrowserSpeechRecognition {
  lang: string;
  continuous: boolean;
  interimResults: boolean;
  onresult: ((event: BrowserSpeechRecognitionEvent) => void) | null;
  onerror: ((event: BrowserSpeechRecognitionErrorEvent) => void) | null;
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

const SPEED_OPTIONS = [
  { label: "0.75x (Pelan)", value: 0.75 },
  { label: "0.9x (Normal)", value: 0.9 },
  { label: "1.0x (Cepat)", value: 1.0 },
] as const;

export function SpeakingRoomClient() {
  const { state, isHydrated, logSkillPractice } = useLearningProgress();
  const [selectedLevel, setSelectedLevel] = React.useState<StarterLevel | null>(
    null
  );
  const [selectedId, setSelectedId] = React.useState<string | null>(null);
  const [showTopicDrawer, setShowTopicDrawer] = React.useState(false);
  const [speechRate, setSpeechRate] = React.useState<number>(0.9);
  const [shadowingPauseMode, setShadowingPauseMode] = React.useState(true);
  const [playingLineIdx, setPlayingLineIdx] = React.useState<number | null>(
    null
  );
  const [isPausingBetweenLines, setIsPausingBetweenLines] =
    React.useState(false);

  const [hasPracticed, setHasPracticed] = React.useState(false);
  const [showSample, setShowSample] = React.useState(false);
  const [sessionLogged, setSessionLogged] = React.useState(false);

  // Dynamic custom topics & shadowing variations (session-scoped, not persisted to localStorage)
  const [customPrompts, setCustomPrompts] = React.useState<SpeakingPrompt[]>(
    []
  );
  const [customTopicInput, setCustomTopicInput] = React.useState("");
  const [isGeneratingTopic, setIsGeneratingTopic] = React.useState(false);
  const [generatingTopicMode, setGeneratingTopicMode] = React.useState<
    "custom_topic" | "random_topic" | null
  >(null);
  const [topicGenError, setTopicGenError] = React.useState<string | null>(null);

  const [shadowingOverrides, setShadowingOverrides] = React.useState<
    Record<string, ShadowingVariationResult & { round: number }>
  >({});
  const [seenSentencesByPrompt, setSeenSentencesByPrompt] = React.useState<
    Record<string, string[]>
  >({});
  const [isRefreshingShadowing, setIsRefreshingShadowing] =
    React.useState(false);
  const [shadowingError, setShadowingError] = React.useState<string | null>(
    null
  );

  // Live spoken transcript + hybrid AI/local coaching state
  const [spokenTranscript, setSpokenTranscript] = React.useState("");
  const [interimTranscript, setInterimTranscript] = React.useState("");
  const [isListeningStt, setIsListeningStt] = React.useState(false);
  const [sttError, setSttError] = React.useState<string | null>(null);
  const recognitionRef = React.useRef<BrowserSpeechRecognition | null>(null);

  const [isEvaluating, setIsEvaluating] = React.useState(false);
  const [evalError, setEvalError] = React.useState<string | null>(null);
  const [evalNotice, setEvalNotice] = React.useState<string | null>(null);
  const [feedback, setFeedback] = React.useState<SpeakingFeedbackResult | null>(
    null
  );

  // Optional local microphone recording (stays in browser memory only)
  const [isRecording, setIsRecording] = React.useState(false);
  const [recordedAudioUrl, setRecordedAudioUrl] = React.useState<string | null>(
    null
  );
  const [micError, setMicError] = React.useState<string | null>(null);
  const recorderRef = React.useRef<MediaRecorder | null>(null);
  const chunksRef = React.useRef<BlobPart[]>([]);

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
      if (recorderRef.current && recorderRef.current.state !== "inactive") {
        recorderRef.current.stop();
      }
      if (recognitionRef.current) {
        try {
          recognitionRef.current.stop();
        } catch {
          // Ignore stop errors on unmount
        }
      }
    };
  }, []);

  if (!isHydrated) {
    return (
      <div className="space-y-4" aria-busy="true" aria-label="Memuat Speaking Room">
        <div className="h-32 animate-pulse rounded-2xl bg-surface-subtle border border-border" />
        <div className="h-72 animate-pulse rounded-2xl bg-surface-subtle border border-border" />
      </div>
    );
  }

  const speechSupported = isBrowserSpeechSupported();
  const sttConstructor = getSpeechRecognitionConstructor();
  const sttSupported = sttConstructor !== null;

  const activeLevel: StarterLevel =
    selectedLevel ?? state.profile.startingLevel;
  const allPrompts = [...customPrompts, ...SPEAKING_PROMPTS];

  const practicedTitles = new Set(
    state.activities
      .filter((entry) => entry.skill === "speaking")
      .map((entry) => entry.title)
  );
  const speakingSessionsCount = getSkillStatsMap(state).speaking.sessionsCount;

  const pickDefaultPromptForLevel = (level: StarterLevel): SpeakingPrompt => {
    const levelMatches = allPrompts.filter((item) => item.level === level);
    const unpracticedMatch = levelMatches.find(
      (item) => !practicedTitles.has(`Speaking: ${item.title}`)
    );
    return unpracticedMatch ?? levelMatches[0] ?? SPEAKING_PROMPTS[0];
  };

  const activePrompt =
    (selectedId
      ? allPrompts.find((item) => item.id === selectedId)
      : undefined) ?? pickDefaultPromptForLevel(activeLevel);

  const activeOverride = shadowingOverrides[activePrompt.id];
  const syncedPromptQuestion = activeOverride
    ? activeOverride.promptQuestion ??
      (activePrompt.type === "repeat_after_listening" ||
      activePrompt.type === "read_aloud"
        ? `Ucapkan rangkaian kalimat baru berikut dengan lantang: "${activeOverride.sampleAnswer}"`
        : activePrompt.promptQuestion)
    : activePrompt.promptQuestion;

  const effectivePrompt: SpeakingPrompt = activeOverride
    ? {
        ...activePrompt,
        shadowingLines: activeOverride.shadowingLines,
        promptQuestion: syncedPromptQuestion,
        sampleAnswer: activeOverride.sampleAnswer,
        sampleTranslation: activeOverride.sampleTranslation,
        keyTargetWords:
          activeOverride.keyTargetWords ?? activePrompt.keyTargetWords,
        pronunciationTip:
          activeOverride.pronunciationTip ?? activePrompt.pronunciationTip,
      }
    : activePrompt;

  const stopActiveAudioAndMic = () => {
    stopSpeech();
    setPlayingLineIdx(null);
    setIsPausingBetweenLines(false);

    if (recorderRef.current && recorderRef.current.state !== "inactive") {
      recorderRef.current.stop();
    }
    setIsRecording(false);

    if (recognitionRef.current) {
      try {
        recognitionRef.current.stop();
      } catch {
        // Ignore stop errors
      }
      recognitionRef.current = null;
    }
    setIsListeningStt(false);
    setInterimTranscript("");
  };

  const resetPromptInteractionState = () => {
    stopActiveAudioAndMic();
    if (recordedAudioUrl) {
      URL.revokeObjectURL(recordedAudioUrl);
      setRecordedAudioUrl(null);
    }
    setHasPracticed(false);
    setShowSample(false);
    setSessionLogged(false);
    setMicError(null);
    setSttError(null);
    setSpokenTranscript("");
    setEvalError(null);
    setEvalNotice(null);
    setFeedback(null);
    setShadowingError(null);
  };

  const cycleCuratedFallback = (noticeReason?: string) => {
    const levelPool = SPEAKING_PROMPTS.filter(
      (item) => item.level === activeLevel
    );
    const pool = levelPool.length > 1 ? levelPool : SPEAKING_PROMPTS;
    const currentIdx = pool.findIndex((item) => item.id === activePrompt.id);
    const nextItem = pool[(currentIdx + 1) % pool.length];
    resetPromptInteractionState();
    setSelectedId(nextItem.id);
    setTopicGenError(
      noticeReason ?? `Menampilkan topik kurasi berikutnya ("${nextItem.title}").`
    );
  };

  const handleSelectLevel = (level: StarterLevel) => {
    resetPromptInteractionState();
    setSelectedLevel(level);
    setTopicGenError(null);
    const nextPrompt = pickDefaultPromptForLevel(level);
    setSelectedId(nextPrompt.id);
  };

  const handleSelectPromptFromDrawer = (prompt: SpeakingPrompt) => {
    resetPromptInteractionState();
    setSelectedLevel(prompt.level);
    setSelectedId(prompt.id);
    setShowTopicDrawer(false);
    setTopicGenError(null);
  };

  const handleDeleteCustomPrompt = (id: string) => {
    const remainingPrompts = allPrompts.filter((item) => item.id !== id);
    const nextFallback =
      remainingPrompts.find((item) => item.level === activeLevel) ??
      remainingPrompts[0] ??
      SPEAKING_PROMPTS[0];

    setCustomPrompts((prev) => prev.filter((item) => item.id !== id));
    setShadowingOverrides((prev) => {
      const next = { ...prev };
      delete next[id];
      return next;
    });
    setSeenSentencesByPrompt((prev) => {
      const next = { ...prev };
      delete next[id];
      return next;
    });

    if (activePrompt.id === id) {
      resetPromptInteractionState();
      setSelectedId(nextFallback.id);
    }
  };

  const handleGenerateTopic = async (mode: "custom_topic" | "random_topic") => {
    const trimmedTopic = customTopicInput.trim();
    if (mode === "custom_topic" && trimmedTopic.length < 2) {
      setTopicGenError(
        "Tuliskan topik speaking minimal 2 karakter (misal: Wawancara kerja atau Memesan hotel)."
      );
      return;
    }

    setIsGeneratingTopic(true);
    setGeneratingTopicMode(mode);
    setTopicGenError(null);

    try {
      const excludeTitles = allPrompts
        .filter((item) => item.level === activeLevel)
        .map((item) => item.title);

      const response = await fetch("/api/speaking-generate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          mode,
          level: activeLevel,
          topic: mode === "custom_topic" ? trimmedTopic : undefined,
          excludeTitles,
        }),
      });

      const payload = (await response.json()) as {
        prompt?: SpeakingPrompt | null;
        error?: string;
      };

      if (!response.ok || !payload.prompt) {
        if (mode === "random_topic") {
          cycleCuratedFallback(
            payload.error
              ? `${payload.error} Menampilkan topik kurasi alternatif.`
              : undefined
          );
        } else {
          setTopicGenError(
            payload.error ??
              "Gagal membuat topik speaking baru. Coba lagi sebentar atau pilih topik di Daftar Topik."
          );
        }
        return;
      }

      const newPrompt = payload.prompt;
      setCustomPrompts((prev) => [newPrompt, ...prev]);
      resetPromptInteractionState();
      setSelectedId(newPrompt.id);
      if (mode === "custom_topic") {
        setCustomTopicInput("");
      }
    } catch {
      if (mode === "random_topic") {
        cycleCuratedFallback(
          "Koneksi AI sedang sibuk — beralih otomatis ke topik kurasi berikutnya."
        );
      } else {
        setTopicGenError(
          "Terjadi gangguan jaringan saat membuat topik baru. Periksa koneksi Anda lalu coba lagi."
        );
      }
    } finally {
      setIsGeneratingTopic(false);
      setGeneratingTopicMode(null);
    }
  };

  const handleRefreshShadowing = async (options?: {
    resetForNewRound?: boolean;
  }) => {
    const currentLines = (effectivePrompt.shadowingLines ?? []).map(
      (line) => line.english
    );
    const priorSeen = seenSentencesByPrompt[effectivePrompt.id] ?? [];
    const excludeSentences = Array.from(
      new Set([
        ...priorSeen,
        ...currentLines,
        effectivePrompt.sampleAnswer,
      ])
    ).filter(Boolean);

    setIsRefreshingShadowing(true);
    setShadowingError(null);

    try {
      const response = await fetch("/api/speaking-generate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          mode: "shadowing_variation",
          level: effectivePrompt.level,
          promptType: effectivePrompt.type,
          title: effectivePrompt.title,
          situation: effectivePrompt.situation,
          promptQuestion: effectivePrompt.promptQuestion,
          excludeSentences,
        }),
      });

      const payload = (await response.json()) as {
        variation?: ShadowingVariationResult | null;
        error?: string;
      };

      if (!response.ok || !payload.variation) {
        setShadowingError(
          payload.error ??
            "Gagal membuat variasi kalimat shadowing baru. Coba lagi sebentar."
        );
        return;
      }

      stopSpeech();
      setPlayingLineIdx(null);
      setIsPausingBetweenLines(false);

      setSeenSentencesByPrompt((prev) => ({
        ...prev,
        [effectivePrompt.id]: excludeSentences,
      }));
      setShadowingOverrides((prev) => ({
        ...prev,
        [effectivePrompt.id]: {
          ...payload.variation!,
          round: (prev[effectivePrompt.id]?.round ?? 1) + 1,
        },
      }));

      if (options?.resetForNewRound) {
        resetPromptInteractionState();
      }
    } catch {
      setShadowingError(
        "Terjadi gangguan jaringan saat meminta variasi kalimat baru. Coba lagi sebentar."
      );
    } finally {
      setIsRefreshingShadowing(false);
    }
  };

  const handleStopShadowingAudio = () => {
    stopSpeech();
    setPlayingLineIdx(null);
    setIsPausingBetweenLines(false);
  };

  const handlePlayShadowingSequence = () => {
    const lines = effectivePrompt.shadowingLines ?? [];
    if (lines.length === 0) {
      speakEnglishPhrase(effectivePrompt.sampleAnswer, speechRate);
      return;
    }
    setIsPausingBetweenLines(false);
    speakEnglishSequence(
      lines.map((line) => line.english),
      {
        rate: speechRate,
        pauseBetweenMs: shadowingPauseMode ? 2500 : 0,
        onLineStart: (idx) => {
          setIsPausingBetweenLines(false);
          setPlayingLineIdx(idx);
        },
        onPauseBetween: () => setIsPausingBetweenLines(true),
        onEnd: () => {
          setPlayingLineIdx(null);
          setIsPausingBetweenLines(false);
        },
      }
    );
  };

  const handleToggleSingleShadowingLine = (idx: number, text: string) => {
    if (playingLineIdx === idx && !isPausingBetweenLines) {
      handleStopShadowingAudio();
      return;
    }
    setIsPausingBetweenLines(false);
    speakEnglishPhrase(text, speechRate, {
      onStart: () => {
        setIsPausingBetweenLines(false);
        setPlayingLineIdx(idx);
      },
      onEnd: () => {
        setPlayingLineIdx(null);
        setIsPausingBetweenLines(false);
      },
    });
  };

  const handleToggleSpeechRecognition = () => {
    if (isListeningStt) {
      if (recognitionRef.current) {
        try {
          recognitionRef.current.stop();
        } catch {
          // Ignore stop errors
        }
        recognitionRef.current = null;
      }
      setIsListeningStt(false);
      setInterimTranscript("");
      return;
    }

    if (!sttConstructor) {
      setSttError(
        "Browser ini belum mendukung transkrip suara otomatis. Anda tetap bisa merekam audio lokal dan mengetik ucapan Anda di kolom transkrip."
      );
      return;
    }

    try {
      stopSpeech();
      setPlayingLineIdx(null);
      setIsPausingBetweenLines(false);
      if (recorderRef.current && recorderRef.current.state !== "inactive") {
        recorderRef.current.stop();
      }
      setIsRecording(false);
      setSttError(null);

      const recognition = new sttConstructor();
      recognition.lang = "en-US";
      recognition.continuous = true;
      recognition.interimResults = true;

      recognition.onresult = (event) => {
        let finalChunk = "";
        let interimChunk = "";

        for (let i = event.resultIndex; i < event.results.length; i += 1) {
          const result = event.results[i];
          const text = result[0]?.transcript ?? "";
          if (result.isFinal) {
            finalChunk += `${text} `;
          } else {
            interimChunk += text;
          }
        }

        if (finalChunk.trim()) {
          setSpokenTranscript((prev) =>
            prev.trim()
              ? `${prev.trim()} ${finalChunk.trim()}`
              : finalChunk.trim()
          );
          setHasPracticed(true);
        }
        setInterimTranscript(interimChunk.trim());
      };

      recognition.onerror = (event) => {
        if (event.error === "not-allowed") {
          setSttError(
            "Izin mikrofon ditolak oleh browser. Izinkan mikrofon atau ketik manual kalimat yang Anda ucapkan."
          );
        } else if (event.error !== "aborted") {
          setSttError(
            "Transkrip suara terhenti sementara. Anda dapat mencoba lagi atau mengedit teks secara manual."
          );
        }
        setIsListeningStt(false);
        setInterimTranscript("");
      };

      recognition.onend = () => {
        setIsListeningStt(false);
        setInterimTranscript("");
        recognitionRef.current = null;
      };

      recognitionRef.current = recognition;
      recognition.start();
      setIsListeningStt(true);
    } catch {
      setSttError(
        "Gagal memulai transkrip suara otomatis. Silakan rekam audio lokal atau ketik ucapan Anda."
      );
      setIsListeningStt(false);
    }
  };

  const handleStartRecording = async () => {
    if (
      typeof navigator === "undefined" ||
      !navigator.mediaDevices ||
      typeof navigator.mediaDevices.getUserMedia !== "function" ||
      typeof MediaRecorder === "undefined"
    ) {
      setMicError(
        "Browser atau perangkat ini tidak mendukung perekaman mikrofon. Anda tetap dapat berlatih shadowing dan mengetik jawaban di kolom transkrip untuk dievaluasi Speaking Coach."
      );
      return;
    }

    try {
      stopSpeech();
      setPlayingLineIdx(null);
      setIsPausingBetweenLines(false);
      if (recognitionRef.current) {
        try {
          recognitionRef.current.stop();
        } catch {
          // Ignore stop errors
        }
        recognitionRef.current = null;
      }
      setIsListeningStt(false);
      setInterimTranscript("");
      setMicError(null);
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      const recorder = createCompatibleAudioRecorder(stream);
      chunksRef.current = [];

      recorder.ondataavailable = (event) => {
        if (event.data.size > 0) {
          chunksRef.current.push(event.data);
        }
      };

      recorder.onstop = () => {
        const blob = buildRecordedAudioBlob(
          chunksRef.current,
          recorder.mimeType,
          chunksRef.current[0] instanceof Blob
            ? chunksRef.current[0].type
            : undefined
        );
        const url = URL.createObjectURL(blob);
        setRecordedAudioUrl(url);
        stream.getTracks().forEach((track) => track.stop());
        setHasPracticed(true);
      };

      recorderRef.current = recorder;
      recorder.start();
      setIsRecording(true);
    } catch {
      setMicError(
        "Izin mikrofon ditolak atau tidak tersedia. Anda tetap dapat melanjutkan latihan berbicara tanpa rekaman."
      );
    }
  };

  const handleStopRecording = () => {
    if (recorderRef.current && recorderRef.current.state !== "inactive") {
      recorderRef.current.stop();
    }
    setIsRecording(false);
  };

  const handleEvaluateSpeaking = async () => {
    const trimmed = spokenTranscript.trim();
    if (!trimmed) {
      setEvalError(
        "Ucapkan lewat Transkrip Suara atau ketik kalimat yang Anda ucapkan sebelum meminta evaluasi."
      );
      return;
    }

    setIsEvaluating(true);
    setEvalError(null);
    setEvalNotice(null);

    try {
      const requestBody: {
        promptId: string;
        transcript: string;
        customPrompt?: {
          id: string;
          level: StarterLevel;
          type: SpeakingPrompt["type"];
          typeLabel: string;
          title: string;
          situation: string;
          instruction: string;
          promptQuestion: string;
          sampleAnswer: string;
          sampleTranslation: string;
          keyTargetWords?: string[];
        };
      } = {
        promptId: effectivePrompt.id,
        transcript: trimmed,
      };

      if (effectivePrompt.isAi || Boolean(activeOverride)) {
        requestBody.customPrompt = {
          id: effectivePrompt.id,
          level: effectivePrompt.level,
          type: effectivePrompt.type,
          typeLabel: effectivePrompt.typeLabel,
          title: effectivePrompt.title,
          situation: effectivePrompt.situation,
          instruction: effectivePrompt.instruction,
          promptQuestion: effectivePrompt.promptQuestion,
          sampleAnswer: effectivePrompt.sampleAnswer,
          sampleTranslation: effectivePrompt.sampleTranslation,
          keyTargetWords: effectivePrompt.keyTargetWords,
        };
      }

      const response = await fetch("/api/speaking-feedback", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(requestBody),
      });

      const payload = (await response.json()) as {
        feedback?: SpeakingFeedbackResult;
        notice?: string;
        error?: string;
      };

      if (!response.ok || !payload.feedback) {
        setEvalError(
          payload.error ?? "Gagal mengevaluasi ucapan. Coba lagi sebentar lagi."
        );
        return;
      }

      setFeedback(payload.feedback);
      setEvalNotice(payload.notice ?? null);
      setHasPracticed(true);
    } catch {
      setEvalError(
        "Terjadi gangguan jaringan saat mengevaluasi ucapan. Periksa koneksi Anda lalu coba lagi."
      );
    } finally {
      setIsEvaluating(false);
    }
  };

  const handleRecordPracticeSession = () => {
    logSkillPractice({
      skill: "speaking",
      title: `Speaking: ${effectivePrompt.title}`,
      durationMinutes: effectivePrompt.estimatedMinutes,
      path: "/speaking",
    });
    setSessionLogged(true);
  };

  const normalizedTranscriptLower = spokenTranscript.toLowerCase();
  const shadowingLines = effectivePrompt.shadowingLines ?? [];

  return (
    <div className="space-y-6">
      <ModuleHeroCard
        compact
        badges={
          <>
            <Badge variant="indigo">
              <Mic className="h-3.5 w-3.5" aria-hidden="true" />
              Direct Studio
            </Badge>
            <Badge variant="glass">
              {speakingSessionsCount} sesi latihan
            </Badge>
            {customPrompts.length > 0 && (
              <Badge variant="glass">+{customPrompts.length} kustom</Badge>
            )}
          </>
        }
        title="Speaking Studio"
        description="Langsung berlatih Shadowing, Transkrip Suara & Evaluasi Coach sesuai level Anda, atau ganti ke topik bebas kapan saja."
        actions={
          <button
            type="button"
            aria-expanded={showTopicDrawer}
            onClick={() => setShowTopicDrawer((prev) => !prev)}
            className={cn(
              "inline-flex h-9 items-center gap-1.5 rounded-xl border px-3.5 text-xs font-semibold transition-colors cursor-pointer",
              showTopicDrawer
                ? "border-white bg-white text-navy-900"
                : "border-white/20 bg-white/10 text-white hover:bg-white/20"
            )}
          >
            <List className="h-3.5 w-3.5" aria-hidden="true" />
            Daftar Topik
            {showTopicDrawer ? (
              <ChevronUp className="h-3.5 w-3.5" aria-hidden="true" />
            ) : (
              <ChevronDown className="h-3.5 w-3.5" aria-hidden="true" />
            )}
          </button>
        }
        bodyClassName="space-y-3.5"
      >
        <div className="flex flex-wrap items-center gap-1.5">
          <span className="text-xs font-medium text-ink-muted mr-1">
            Level Latihan:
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
              {level === state.profile.startingLevel ? " (Saya)" : ""}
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
            isLoading={
              isGeneratingTopic && generatingTopicMode === "random_topic"
            }
            disabled={isGeneratingTopic}
            onClick={() => void handleGenerateTopic("random_topic")}
            className="shrink-0"
          >
            <Shuffle className="h-3.5 w-3.5" aria-hidden="true" />
            Ganti Topik Acak ({activeLevel})
          </Button>

          <Input
            value={customTopicInput}
            onChange={(e) => {
              setCustomTopicInput(e.target.value);
              if (topicGenError) setTopicGenError(null);
            }}
            maxLength={120}
            aria-label="Request topik speaking bebas"
            placeholder="Atau ketik topik bebas (mis. Wawancara kerja, check-in hotel, presentasi)..."
            disabled={isGeneratingTopic}
            className="flex-1"
          />

          <Button
            type="submit"
            size="sm"
            variant="accent"
            isLoading={
              isGeneratingTopic && generatingTopicMode === "custom_topic"
            }
            disabled={isGeneratingTopic || customTopicInput.trim().length < 2}
            className="shrink-0"
          >
            <Wand2 className="h-3.5 w-3.5" aria-hidden="true" />
            Buat Topik
          </Button>
        </form>

        {topicGenError && (
          <p role="status" className="text-xs font-medium text-ink-secondary">
            {topicGenError}
          </p>
        )}

        <ExpandablePanel isOpen={showTopicDrawer}>
          <div className="rounded-xl border border-border bg-surface-subtle/45 p-3.5 space-y-2.5">
            <div className="flex items-center justify-between">
              <p className="text-xs font-semibold uppercase tracking-wider text-navy-900">
                Pilih Cepat Topik
              </p>
              <span className="text-[11px] text-ink-muted">
                Klik kartu untuk langsung membuka latihan
              </span>
            </div>

            <div className="grid gap-2 sm:grid-cols-2 lg:grid-cols-3">
              {allPrompts.map((item) => {
                const isSelected = item.id === activePrompt.id;
                const isPracticed = practicedTitles.has(
                  `Speaking: ${item.title}`
                );

                return (
                  <div key={item.id} className="relative">
                    <button
                      type="button"
                      onClick={() => handleSelectPromptFromDrawer(item)}
                      className={cn(
                        "w-full h-full rounded-xl border p-2.5 text-left transition-colors cursor-pointer space-y-1",
                        item.isAi && "pr-8",
                        isSelected
                          ? "border-navy-900 bg-navy-900 text-white"
                          : "border-border bg-surface hover:bg-surface-subtle"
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
                        <span
                          className={cn(
                            "text-[10px] font-medium truncate",
                            isSelected ? "text-slate-200" : "text-ink-muted"
                          )}
                        >
                          {isPracticed ? "✓ Sudah dilatih" : item.typeLabel}
                        </span>
                      </div>
                      <p
                        className={cn(
                          "font-display text-xs font-semibold leading-snug line-clamp-1",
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
                          "absolute top-2 right-2 inline-flex h-5 w-5 items-center justify-center rounded transition-colors cursor-pointer",
                          isSelected
                            ? "text-white/80 hover:bg-white/15 hover:text-white"
                            : "text-ink-muted hover:bg-surface-muted hover:text-navy-900"
                        )}
                      >
                        <X className="h-3 w-3" aria-hidden="true" />
                      </button>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </ExpandablePanel>
      </ModuleHeroCard>

      <div className="grid gap-6 lg:grid-cols-3">
        <Card variant="elevated" className="lg:col-span-2">
          <CardHeader>
            <div className="flex flex-wrap items-center gap-2">
              <Badge variant="navy">{effectivePrompt.level}</Badge>
              <Badge variant="accent">{effectivePrompt.typeLabel}</Badge>
              {effectivePrompt.isAi && (
                <Badge variant="accent">
                  <Sparkles className="h-3 w-3" aria-hidden="true" />
                  AI Kustom
                </Badge>
              )}
              {activeOverride && (
                <Badge variant="neutral">
                  Variasi #{activeOverride.round}
                </Badge>
              )}
              <Badge variant="neutral">
                <Clock className="h-3 w-3" aria-hidden="true" />
                {effectivePrompt.estimatedMinutes} mnt
              </Badge>
            </div>
            <CardTitle className="text-lg pt-1">{effectivePrompt.title}</CardTitle>
            <CardDescription>{effectivePrompt.situation}</CardDescription>
          </CardHeader>

          <CardContent className="space-y-5">
            {/* Stage 1: Instructions, Prompt & Pronunciation Tip */}
            <div className="space-y-3">
              <div className="rounded-xl border border-border bg-surface-subtle/50 p-4 space-y-1.5">
                <p className="text-xs font-semibold uppercase tracking-wider text-ink-muted">
                  Tahap 1 • Instruksi &amp; Tips Pelafalan
                </p>
                <p className="text-sm leading-relaxed text-ink-secondary">
                  {effectivePrompt.instruction}
                </p>
              </div>

              {effectivePrompt.pronunciationTip && (
                <div className="rounded-xl border border-warning-border bg-warning-bg/60 p-3.5 flex items-start gap-2.5 text-xs text-navy-900">
                  <Lightbulb
                    className="mt-0.5 h-4 w-4 shrink-0 text-warning"
                    aria-hidden="true"
                  />
                  <p className="leading-relaxed">
                    <strong>Tips Artikulasi:</strong>{" "}
                    {effectivePrompt.pronunciationTip}
                  </p>
                </div>
              )}

              <div className="rounded-xl border border-accent-100 bg-accent-50/70 p-4 space-y-2">
                <p className="text-xs font-semibold uppercase tracking-wider text-accent-700">
                  Prompt Latihan Anda
                </p>
                <p className="font-display text-base font-bold text-navy-900">
                  {effectivePrompt.promptQuestion}
                </p>
              </div>
            </div>

            {/* Stage 1B: Interactive Shadowing Deck */}
            {shadowingLines.length > 0 && (
              <div className="rounded-xl border border-border bg-surface p-4 space-y-3">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div>
                    <div className="flex flex-wrap items-center gap-2">
                      <p className="text-sm font-semibold text-navy-900">
                        Shadowing Deck (Dengarkan &amp; Tirukan)
                      </p>
                      {activeOverride && (
                        <Badge variant="accent">
                          Variasi #{activeOverride.round}
                        </Badge>
                      )}
                    </div>
                    <p className="text-xs text-ink-muted">
                      Putar per baris atau berurutan dengan tempo nyaman sebelum
                      merekam jawaban Anda.
                    </p>
                  </div>

                  <div className="flex flex-wrap items-center gap-2">
                    <div
                      role="group"
                      aria-label="Kecepatan audio"
                      className="inline-flex rounded-lg border border-border bg-surface-subtle p-0.5 text-[11px]"
                    >
                      {SPEED_OPTIONS.map((opt) => (
                        <button
                          key={opt.value}
                          type="button"
                          onClick={() => setSpeechRate(opt.value)}
                          className={cn(
                            "rounded-md px-2 py-1 font-medium transition-colors cursor-pointer",
                            speechRate === opt.value
                              ? "bg-surface text-navy-900 lp-shadow-xs"
                              : "text-ink-muted hover:text-navy-900"
                          )}
                        >
                          {opt.label.split(" ")[0]}
                        </button>
                      ))}
                    </div>

                    {speechSupported && (
                      <>
                        <button
                          type="button"
                          aria-pressed={shadowingPauseMode}
                          onClick={() =>
                            setShadowingPauseMode((prev) => !prev)
                          }
                          title="Aktifkan jeda 2.5 detik antar baris agar ada waktu menirukan saat Putar Semua"
                          className={cn(
                            "rounded-lg border px-2.5 py-1.5 text-xs font-medium transition-colors cursor-pointer",
                            shadowingPauseMode
                              ? "border-accent-300 bg-accent-50 text-accent-700"
                              : "border-border bg-surface text-ink-muted hover:text-navy-900"
                          )}
                        >
                          {shadowingPauseMode
                            ? "✓ Jeda 2.5d"
                            : "Tanpa Jeda"}
                        </button>

                        {playingLineIdx !== null || isPausingBetweenLines ? (
                          <Button
                            type="button"
                            size="sm"
                            variant="danger"
                            onClick={handleStopShadowingAudio}
                          >
                            <Square className="h-3.5 w-3.5" aria-hidden="true" />
                            Hentikan
                          </Button>
                        ) : (
                          <Button
                            type="button"
                            size="sm"
                            variant="outline"
                            onClick={handlePlayShadowingSequence}
                          >
                            <Play className="h-3.5 w-3.5" aria-hidden="true" />
                            Putar Semua
                          </Button>
                        )}
                      </>
                    )}

                    <Button
                      type="button"
                      size="sm"
                      variant="outline"
                      isLoading={isRefreshingShadowing}
                      disabled={isRefreshingShadowing}
                      onClick={() => void handleRefreshShadowing()}
                    >
                      <RefreshCw className="h-3.5 w-3.5" aria-hidden="true" />
                      Variasi Kalimat Baru
                    </Button>
                  </div>
                </div>

                {isPausingBetweenLines && (
                  <p
                    role="status"
                    className="rounded-lg border border-accent-200 bg-accent-50/70 px-3 py-1.5 text-xs font-medium text-accent-700"
                  >
                    Jeda 2.5 detik — giliran Anda menirukan kalimat barusan...
                  </p>
                )}

                {shadowingError && (
                  <p role="alert" className="text-xs font-medium text-warning">
                    {shadowingError}
                  </p>
                )}

                <div className="space-y-2">
                  {shadowingLines.map((line, idx) => {
                    const isLinePlaying =
                      playingLineIdx === idx && !isPausingBetweenLines;
                    return (
                      <div
                        key={line.english}
                        className={cn(
                          "rounded-xl border p-3 flex items-start justify-between gap-3 transition-colors",
                          isLinePlaying
                            ? "border-accent-500 bg-accent-50/70"
                            : "border-border bg-surface-subtle/35"
                        )}
                      >
                        <div className="space-y-0.5 min-w-0">
                          <p className="font-display text-sm font-semibold text-navy-900">
                            {line.english}
                          </p>
                          <p className="text-xs text-ink-secondary">
                            {line.indonesian}
                          </p>
                          {line.focus && (
                            <p className="text-[11px] text-accent-700 pt-0.5">
                              Fokus: {line.focus}
                            </p>
                          )}
                        </div>
                        {speechSupported && (
                          <button
                            type="button"
                            onClick={() =>
                              handleToggleSingleShadowingLine(idx, line.english)
                            }
                            aria-label={
                              isLinePlaying
                                ? `Hentikan baris: ${line.english}`
                                : `Dengarkan baris: ${line.english}`
                            }
                            className={cn(
                              "inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border transition-colors cursor-pointer",
                              isLinePlaying
                                ? "border-error-border bg-error-bg text-error"
                                : "border-border bg-surface text-navy-900 hover:border-accent-300 hover:bg-accent-50"
                            )}
                          >
                            {isLinePlaying ? (
                              <Square className="h-3.5 w-3.5" aria-hidden="true" />
                            ) : (
                              <Volume2 className="h-4 w-4" aria-hidden="true" />
                            )}
                          </button>
                        )}
                      </div>
                    );
                  })}
                </div>
              </div>
            )}

            {/* Stage 2: Live Speech-to-Text + Local Audio Recording */}
            <div className="rounded-xl border border-border bg-surface p-4 space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div>
                  <p className="text-sm font-semibold text-navy-900">
                    Tahap 2 • Praktik Bicara (Transkrip Suara &amp; Rekam Lokal)
                  </p>
                  <p className="text-xs text-ink-muted">
                    Gunakan Transkrip Suara Otomatis (atau ketik manual) untuk
                    dievaluasi Coach, dan gunakan Rekam Audio Lokal jika ingin
                    mendengar ulang suara Anda.
                  </p>
                </div>

                <div className="flex flex-wrap items-center gap-2">
                  <Button
                    type="button"
                    size="sm"
                    variant={isListeningStt ? "danger" : "accent"}
                    onClick={handleToggleSpeechRecognition}
                  >
                    {isListeningStt ? (
                      <>
                        <Square className="h-3.5 w-3.5" aria-hidden="true" />
                        Hentikan Transkrip
                      </>
                    ) : (
                      <>
                        <Mic className="h-3.5 w-3.5" aria-hidden="true" />
                        {sttSupported
                          ? "Mulai Bicara (Transkrip AI)"
                          : "Cek Transkrip Suara"}
                      </>
                    )}
                  </Button>

                  {!isRecording ? (
                    <Button
                      type="button"
                      size="sm"
                      variant="outline"
                      onClick={handleStartRecording}
                    >
                      <Mic className="h-3.5 w-3.5" aria-hidden="true" />
                      Rekam Suara (Putar Ulang)
                    </Button>
                  ) : (
                    <Button
                      type="button"
                      size="sm"
                      variant="danger"
                      onClick={handleStopRecording}
                    >
                      <Square className="h-3.5 w-3.5" aria-hidden="true" />
                      Stop Rekaman
                    </Button>
                  )}
                </div>
              </div>

              {!sttSupported && (
                <p className="text-xs text-ink-muted rounded-lg bg-surface-subtle/60 px-3 py-2">
                  Browser ini tidak mendukung transkrip otomatis langsung. Anda
                  tetap bisa merekam suara lokal dan mengetik jawaban di kotak
                  bawah (di HP, bisa langsung memakai{" "}
                  <strong>ikon mikrofon dikte di keyboard</strong>) untuk
                  mendapatkan evaluasi Speaking Coach.
                </p>
              )}

              {sttError && (
                <p role="alert" className="text-xs font-medium text-warning">
                  {sttError}
                </p>
              )}

              {micError && (
                <p role="alert" className="text-xs font-medium text-warning">
                  {micError}
                </p>
              )}

              {isListeningStt && (
                <div
                  role="status"
                  className="rounded-lg border border-accent-200 bg-accent-50/70 px-3 py-2 text-xs text-accent-700"
                >
                  <strong>Mendengarkan (English)...</strong>{" "}
                  {interimTranscript
                    ? `"${interimTranscript}"`
                    : "Silakan berbicara dengan jelas ke mikrofon Anda."}
                </div>
              )}

              <div className="space-y-2">
                <label
                  htmlFor="speaking-transcript-input"
                  className="block text-xs font-medium text-ink-secondary"
                >
                  Transkrip Ucapan Anda (bisa diedit jika ada kata yang kurang
                  tepat ditangkap mikrofon):
                </label>
                <Textarea
                  id="speaking-transcript-input"
                  rows={3}
                  value={spokenTranscript}
                  onChange={(e) => {
                    setSpokenTranscript(e.target.value);
                    if (e.target.value.trim().length > 0) {
                      setHasPracticed(true);
                    }
                  }}
                  placeholder="Klik 'Mulai Transkrip Suara' lalu ucapkan jawaban bahasa Inggris Anda, atau ketik langsung di sini..."
                />
              </div>

              {effectivePrompt.keyTargetWords &&
                effectivePrompt.keyTargetWords.length > 0 && (
                  <div className="space-y-1.5">
                    <p className="text-[11px] font-medium text-ink-muted">
                      Target Frasa / Kata Kunci ({effectivePrompt.level}):
                    </p>
                    <div className="flex flex-wrap gap-1.5">
                      {effectivePrompt.keyTargetWords.map((word) => {
                        const matched = normalizedTranscriptLower.includes(
                          word.toLowerCase()
                        );
                        return (
                          <Badge
                            key={word}
                            variant={matched ? "success" : "neutral"}
                          >
                            {matched ? `✓ ${word}` : word}
                          </Badge>
                        );
                      })}
                    </div>
                  </div>
                )}

              {recordedAudioUrl && (
                <div className="pt-1 space-y-1">
                  <p className="text-xs font-medium text-success">
                    Rekaman lokal siap diputar ulang:
                  </p>
                  <audio controls src={recordedAudioUrl} className="w-full" />
                </div>
              )}
            </div>

            {/* Stage 3: Evaluation Controls & Sample Answer */}
            <div className="flex flex-wrap items-center gap-3">
              <Button
                type="button"
                variant="primary"
                isLoading={isEvaluating}
                disabled={!spokenTranscript.trim() || isEvaluating}
                onClick={handleEvaluateSpeaking}
              >
                <Sparkles className="h-4 w-4" aria-hidden="true" />
                Evaluasi Ucapan Saya
              </Button>

              {!hasPracticed && (
                <Button
                  type="button"
                  variant="outline"
                  onClick={() => setHasPracticed(true)}
                >
                  Saya Sudah Latihan Lisan
                </Button>
              )}

              <Button
                type="button"
                variant="outline"
                disabled={!hasPracticed && !showSample}
                onClick={() => setShowSample((prev) => !prev)}
              >
                <Eye className="h-4 w-4" aria-hidden="true" />
                {showSample
                  ? "Sembunyikan Contoh Jawaban"
                  : "Lihat Contoh Jawaban"}
              </Button>

              {spokenTranscript.trim() && (
                <Button
                  type="button"
                  variant="ghost"
                  size="sm"
                  onClick={() => {
                    setSpokenTranscript("");
                    setFeedback(null);
                    setEvalError(null);
                    setEvalNotice(null);
                  }}
                >
                  <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                  Bersihkan Transkrip
                </Button>
              )}
            </div>

            {evalError && (
              <div
                role="alert"
                className="flex items-start gap-2 rounded-xl border border-error-border bg-error-bg px-3.5 py-2.5 text-xs text-error"
              >
                <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
                <p>{evalError}</p>
              </div>
            )}

            {feedback && (
              <div
                role="status"
                className="lp-motion-enter rounded-xl border border-accent-200 bg-surface p-4 space-y-4"
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex flex-wrap items-center gap-2">
                    <Badge variant="accent">
                      <Sparkles className="h-3 w-3" aria-hidden="true" />
                      {feedback.source === "ai_gemini"
                        ? "AI Speaking Coach"
                        : "Evaluasi Lokal LingoPath"}
                    </Badge>
                    <Badge
                      variant={
                        feedback.overallScore >= 75 ? "success" : "warning"
                      }
                    >
                      Skor: {feedback.overallScore}/100
                    </Badge>
                    {feedback.similarityPct !== null && (
                      <Badge variant="neutral">
                        Kemiripan Kata: {feedback.similarityPct}%
                      </Badge>
                    )}
                  </div>
                  <span className="text-xs text-ink-muted tabular-nums">
                    {feedback.wordCount} kata
                  </span>
                </div>

                {evalNotice && (
                  <p className="text-[11px] text-ink-muted">{evalNotice}</p>
                )}

                <p className="text-sm leading-relaxed text-navy-900 font-medium">
                  {feedback.coachSummary}
                </p>

                {feedback.strengths.length > 0 && (
                  <div className="space-y-1.5">
                    <p className="text-xs font-semibold uppercase tracking-wider text-success">
                      Poin Kuat
                    </p>
                    <ul className="space-y-1 text-xs text-ink-secondary">
                      {feedback.strengths.map((point) => (
                        <li key={point} className="flex items-start gap-1.5">
                          <CheckCircle2
                            className="mt-0.5 h-3.5 w-3.5 shrink-0 text-success"
                            aria-hidden="true"
                          />
                          <span>{point}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}

                {feedback.improvements.length > 0 && (
                  <div className="space-y-2">
                    <p className="text-xs font-semibold uppercase tracking-wider text-warning">
                      Saran Perbaikan
                    </p>
                    <div className="space-y-2">
                      {feedback.improvements.map((imp) => (
                        <div
                          key={`${imp.original}-${imp.suggested}`}
                          className="rounded-lg border border-warning-border bg-warning-bg/50 p-3 space-y-1 text-xs"
                        >
                          <p className="text-error">
                            Terdengar: <s>{imp.original}</s>
                          </p>
                          <p className="font-semibold text-success">
                            Saran: {imp.suggested}
                          </p>
                          <p className="text-ink-secondary">{imp.reason}</p>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {feedback.naturalVersion && (
                  <div className="rounded-xl border border-info-border bg-info-bg/50 p-3.5 space-y-1.5">
                    <div className="flex items-center justify-between gap-2">
                      <p className="text-xs font-semibold uppercase tracking-wider text-navy-900">
                        Versi Natural untuk Shadowing Ulang
                      </p>
                      {speechSupported && (
                        <Button
                          type="button"
                          size="sm"
                          variant="outline"
                          onClick={() =>
                            speakEnglishPhrase(
                              feedback.naturalVersion!,
                              speechRate
                            )
                          }
                        >
                          <Volume2 className="h-3.5 w-3.5" aria-hidden="true" />
                          Dengarkan
                        </Button>
                      )}
                    </div>
                    <p className="font-display text-sm font-semibold text-navy-900">
                      {feedback.naturalVersion}
                    </p>
                  </div>
                )}
              </div>
            )}

            {showSample && (
              <div className="lp-motion-enter rounded-xl border border-info-border bg-info-bg/60 p-4 space-y-2">
                <div className="flex items-center justify-between gap-2">
                  <p className="text-xs font-semibold uppercase tracking-wider text-navy-900">
                    Contoh Jawaban Referensi
                  </p>
                  {speechSupported && (
                    <Button
                      type="button"
                      size="sm"
                      variant="outline"
                      onClick={() =>
                        speakEnglishPhrase(effectivePrompt.sampleAnswer, speechRate)
                      }
                    >
                      <Volume2 className="h-3.5 w-3.5" aria-hidden="true" />
                      Dengarkan Contoh
                    </Button>
                  )}
                </div>
                <p className="font-display text-sm font-semibold text-navy-900">
                  {effectivePrompt.sampleAnswer}
                </p>
                <p className="text-xs text-ink-secondary">
                  Arti: {effectivePrompt.sampleTranslation}
                </p>
              </div>
            )}

            {(hasPracticed || showSample || feedback) &&
              effectivePrompt.followUpQuestion && (
                <div className="rounded-xl border border-border bg-surface-subtle/50 p-3.5 space-y-1">
                  <p className="text-xs font-semibold uppercase tracking-wider text-accent-700">
                    Tantangan Lanjutan (Spontaneous Follow-Up)
                  </p>
                  <p className="text-xs leading-relaxed text-ink-secondary">
                    {effectivePrompt.followUpQuestion}
                  </p>
                </div>
              )}
          </CardContent>

          <CardFooter className="flex-wrap justify-between gap-3">
            <span className="text-xs text-ink-muted">
              Tahap 3 • Simpan durasi sesi setelah berlatih berbicara.
            </span>
            {sessionLogged ? (
              <div className="flex flex-wrap items-center gap-2">
                <Badge variant="success" dot>
                  Latihan (+{effectivePrompt.estimatedMinutes} mnt) tercatat
                </Badge>
                <Button
                  type="button"
                  size="sm"
                  variant="outline"
                  isLoading={isRefreshingShadowing}
                  disabled={isRefreshingShadowing}
                  onClick={() =>
                    void handleRefreshShadowing({ resetForNewRound: true })
                  }
                >
                  <RefreshCw className="h-3.5 w-3.5" aria-hidden="true" />
                  Variasi Kalimat Baru (Ronde Berikutnya)
                </Button>
              </div>
            ) : (
              <Button
                type="button"
                variant="accent"
                disabled={!hasPracticed}
                onClick={handleRecordPracticeSession}
              >
                <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
                Catat Latihan (+{effectivePrompt.estimatedMinutes} mnt)
              </Button>
            )}
          </CardFooter>
        </Card>

        <div className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Contoh Ungkapan Berguna</CardTitle>
              <CardDescription>
                Gunakan pola kalimat ini saat berlatih berbicara.
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-2.5">
              {effectivePrompt.usefulExpressions.map((expr) => (
                <div
                  key={expr.english}
                  className="rounded-xl border border-border bg-surface-subtle/50 p-3 space-y-1"
                >
                  <div className="flex items-start justify-between gap-2">
                    <p className="font-display text-sm font-semibold text-navy-900">
                      {expr.english}
                    </p>
                    {speechSupported && (
                      <button
                        type="button"
                        onClick={() =>
                          speakEnglishPhrase(expr.english, speechRate)
                        }
                        aria-label={`Putar ungkapan ${expr.english}`}
                        className="inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-lg border border-border bg-surface text-navy-900 hover:bg-surface-muted cursor-pointer"
                      >
                        <Volume2 className="h-3.5 w-3.5" aria-hidden="true" />
                      </button>
                    )}
                  </div>
                  <p className="text-xs text-ink-secondary">{expr.indonesian}</p>
                </div>
              ))}
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
