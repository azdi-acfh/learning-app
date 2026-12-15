"use client";

import * as React from "react";
import {
  AlertCircle,
  BookOpen,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  Clock,
  Eye,
  FileEdit,
  List,
  ListChecks,
  PenLine,
  Plus,
  RotateCcw,
  Save,
  Shuffle,
  Sparkles,
  Trash2,
  Wand2,
  X,
} from "lucide-react";
import { CEFR_LEVELS } from "@/data/curriculum";
import { WRITING_TASKS } from "@/data/writing/writingTasks";
import { useLearningProgress } from "@/hooks/useLearningProgress";
import {
  evaluateAnswerMatch,
  getSkillStatsMap,
} from "@/lib/storage/learningStorage";
import {
  countWritingWords,
  type WritingFeedbackResult,
} from "@/lib/writing/writingFeedbackUtils";
import type { StarterLevel, WritingDraft, WritingTask } from "@/types/learning";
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
import { FormField } from "@/components/ui/FormField";
import { Input } from "@/components/ui/Input";
import { ModuleHeroCard } from "@/components/ui/ModuleHeroCard";
import { ProgressBar } from "@/components/ui/ProgressBar";
import { Textarea } from "@/components/ui/Textarea";
import { cn } from "@/lib/utils/cn";

function createDraftId(): string {
  return `draft-${Date.now().toString(36)}-${Math.random()
    .toString(36)
    .slice(2, 7)}`;
}

function formatDraftDate(isoString: string): string {
  try {
    return new Intl.DateTimeFormat("id-ID", {
      day: "numeric",
      month: "short",
      hour: "2-digit",
      minute: "2-digit",
    }).format(new Date(isoString));
  } catch {
    return isoString;
  }
}

export function WritingStudioClient() {
  const {
    state,
    isHydrated,
    recordQuizResult,
    upsertWritingDraft,
    removeWritingDraft,
  } = useLearningProgress();

  const [selectedLevel, setSelectedLevel] = React.useState<StarterLevel | null>(
    null
  );
  const [selectedTaskId, setSelectedTaskId] = React.useState<string | null>(
    null
  );
  const [showTaskDrawer, setShowTaskDrawer] = React.useState(false);

  // Session-only custom AI tasks (saved drafts persist in localStorage; generated prompts stay in session)
  const [customTasks, setCustomTasks] = React.useState<WritingTask[]>([]);
  const [customTopicInput, setCustomTopicInput] = React.useState("");
  const [isGeneratingTopic, setIsGeneratingTopic] = React.useState(false);
  const [generatingMode, setGeneratingMode] = React.useState<
    "custom_topic" | "random_topic" | null
  >(null);
  const [topicGenError, setTopicGenError] = React.useState<string | null>(null);

  const [closedAnswers, setClosedAnswers] = React.useState<
    Record<string, string>
  >({});
  const [closedChecked, setClosedChecked] = React.useState(false);
  const [closedError, setClosedError] = React.useState<string | null>(null);

  const [draftText, setDraftText] = React.useState("");
  const [editingDraftId, setEditingDraftId] = React.useState<string | undefined>(
    undefined
  );
  const [sessionLogged, setSessionLogged] = React.useState(false);
  const [previousDraftBeforeApply, setPreviousDraftBeforeApply] =
    React.useState<string | null>(null);
  const editorRef = React.useRef<HTMLTextAreaElement | null>(null);
  const [showSample, setShowSample] = React.useState(false);
  const [draftFeedback, setDraftFeedback] = React.useState<string | null>(null);
  const [draftError, setDraftError] = React.useState<string | null>(null);

  // Hybrid Writing Coach evaluation state
  const [isEvaluating, setIsEvaluating] = React.useState(false);
  const [evalError, setEvalError] = React.useState<string | null>(null);
  const [evalNotice, setEvalNotice] = React.useState<string | null>(null);
  const [coachFeedback, setCoachFeedback] =
    React.useState<WritingFeedbackResult | null>(null);

  if (!isHydrated) {
    return (
      <div className="space-y-4" aria-busy="true" aria-label="Memuat Writing Studio">
        <div className="h-32 animate-pulse rounded-2xl bg-surface-subtle border border-border" />
        <div className="h-72 animate-pulse rounded-2xl bg-surface-subtle border border-border" />
      </div>
    );
  }

  const activeLevel: StarterLevel =
    selectedLevel ?? state.profile.startingLevel;
  const allTasks = [...customTasks, ...WRITING_TASKS];
  const pickDefaultTaskForLevel = (
    level: StarterLevel,
    tasks: WritingTask[]
  ): WritingTask =>
    tasks.find((task) => task.level === level) ?? tasks[0] ?? WRITING_TASKS[0];

  const activeTask =
    (selectedTaskId
      ? allTasks.find((task) => task.id === selectedTaskId)
      : undefined) ?? pickDefaultTaskForLevel(activeLevel, allTasks);

  const practicedWritingTitles = new Set(
    state.activities
      .filter((entry) => entry.skill === "writing")
      .map((entry) => entry.title)
  );
  const draftedTaskIds = new Set(state.writingDrafts.map((d) => d.taskId));
  const writingSessionsCount = getSkillStatsMap(state).writing.sessionsCount;

  const resetTaskInteractionState = () => {
    setClosedAnswers({});
    setClosedChecked(false);
    setClosedError(null);
    setDraftText("");
    setEditingDraftId(undefined);
    setSessionLogged(false);
    setPreviousDraftBeforeApply(null);
    setShowSample(false);
    setDraftFeedback(null);
    setDraftError(null);
    setEvalError(null);
    setEvalNotice(null);
    setCoachFeedback(null);
  };

  const handleSelectTaskFromDrawer = (task: WritingTask) => {
    resetTaskInteractionState();
    setSelectedLevel(task.level);
    setSelectedTaskId(task.id);
    setShowTaskDrawer(false);
  };

  const handleSelectLevel = (nextLevel: StarterLevel) => {
    resetTaskInteractionState();
    setSelectedLevel(nextLevel);
    const nextMatch = pickDefaultTaskForLevel(nextLevel, allTasks);
    setSelectedTaskId(nextMatch.id);
  };

  const cycleCuratedFallback = (targetLevel: StarterLevel): boolean => {
    const sameLevelTasks = allTasks.filter((t) => t.level === targetLevel);
    if (sameLevelTasks.length <= 1) return false;
    const currentIdx = sameLevelTasks.findIndex((t) => t.id === activeTask.id);
    const nextTask =
      sameLevelTasks[(currentIdx + 1) % sameLevelTasks.length];
    resetTaskInteractionState();
    setSelectedTaskId(nextTask.id);
    return true;
  };

  const handleDeleteCustomTask = (id: string) => {
    const remaining = allTasks.filter((task) => task.id !== id);
    const remainingForLevel = remaining.filter(
      (task) => task.level === activeLevel
    );
    const fallbackTask =
      remainingForLevel[0] ?? remaining[0] ?? WRITING_TASKS[0];

    setCustomTasks((prev) => prev.filter((task) => task.id !== id));
    if (activeTask.id === id) {
      resetTaskInteractionState();
      setSelectedTaskId(fallbackTask.id);
    }
  };

  const handleGenerateTopic = async (mode: "custom_topic" | "random_topic") => {
    const trimmed = customTopicInput.trim();
    if (mode === "custom_topic" && trimmed.length < 2) {
      setTopicGenError(
        "Tuliskan topik menulis minimal 2 karakter (misal: Email lamaran kerja atau Esai kerja remote)."
      );
      return;
    }

    setIsGeneratingTopic(true);
    setGeneratingMode(mode);
    setTopicGenError(null);

    try {
      const excludeTitles = allTasks
        .filter((task) => task.level === activeLevel)
        .map((task) => task.title);

      const response = await fetch("/api/writing-generate", {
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
        task?: WritingTask | null;
        error?: string;
      };

      if (!response.ok || !payload.task) {
        if (mode === "random_topic" && cycleCuratedFallback(activeLevel)) {
          return;
        }
        setTopicGenError(
          payload.error ??
            "Gagal membuat tugas menulis baru. Coba lagi sebentar atau pilih dari Daftar Tugas."
        );
        return;
      }

      const newTask = payload.task;
      setCustomTasks((prev) => [newTask, ...prev]);
      setSelectedLevel(newTask.level);
      resetTaskInteractionState();
      setSelectedTaskId(newTask.id);
      if (mode === "custom_topic") {
        setCustomTopicInput("");
      }
    } catch {
      if (mode === "random_topic" && cycleCuratedFallback(activeLevel)) {
        return;
      }
      setTopicGenError(
        "Terjadi gangguan jaringan saat membuat tugas menulis baru. Periksa koneksi Anda lalu coba lagi."
      );
    } finally {
      setIsGeneratingTopic(false);
      setGeneratingMode(null);
    }
  };

  const wordCount = countWritingWords(draftText);
  const lowerDraftText = draftText.toLowerCase();

  const handleInsertPhrase = (phrase: string) => {
    const cleanPhrase = phrase.replace(/\.\.\.$/, "").trim();
    const textarea = editorRef.current;

    if (
      textarea &&
      typeof textarea.selectionStart === "number" &&
      typeof textarea.selectionEnd === "number"
    ) {
      const start = textarea.selectionStart;
      const end = textarea.selectionEnd;
      const before = draftText.slice(0, start);
      const after = draftText.slice(end);
      const needsLeadingSpace = before.length > 0 && !/[\s\n]$/.test(before);
      const needsTrailingSpace = after.length > 0 && !/^[\s\n,.!?]/.test(after);
      const inserted = `${needsLeadingSpace ? " " : ""}${cleanPhrase}${
        needsTrailingSpace ? " " : ""
      }`;
      const nextText = `${before}${inserted}${after}`;
      const nextCursor = before.length + inserted.length;

      setDraftText(nextText);
      requestAnimationFrame(() => {
        textarea.focus();
        textarea.setSelectionRange(nextCursor, nextCursor);
      });
    } else {
      setDraftText((prev) => {
        const trimmedPrev = prev.trimEnd();
        if (!trimmedPrev) return cleanPhrase;
        const endsWithNewline = prev.endsWith("\n");
        return endsWithNewline
          ? `${prev}${cleanPhrase}`
          : `${trimmedPrev} ${cleanPhrase}`;
      });
    }

    if (draftError) setDraftError(null);
    if (draftFeedback) setDraftFeedback(null);
  };

  const handleCheckClosed = (event: React.FormEvent) => {
    event.preventDefault();
    const items = activeTask.closedItems ?? [];

    const hasEmpty = items.some(
      (item) => (closedAnswers[item.id] ?? "").trim().length === 0
    );
    if (hasEmpty) {
      setClosedError(
        "Lengkapi semua kolom latihan sebelum memeriksa jawaban."
      );
      return;
    }

    const score = items.reduce(
      (total, item) =>
        total +
        (evaluateAnswerMatch(
          closedAnswers[item.id] ?? "",
          item.acceptedAnswers
        )
          ? 1
          : 0),
      0
    );

    setClosedError(null);
    setClosedChecked(true);
    setShowSample(true);
    recordQuizResult({
      lessonId: activeTask.id,
      skill: "writing",
      title: `Writing: ${activeTask.title}`,
      score,
      totalQuestions: items.length,
      durationMinutes: activeTask.estimatedMinutes,
      path: "/writing",
    });
  };

  const handleEvaluateWriting = async () => {
    const trimmed = draftText.trim();
    if (trimmed.length < 3) {
      setEvalError(
        "Tulis minimal beberapa kata di editor terlebih dahulu sebelum meminta evaluasi Coach."
      );
      return;
    }

    setIsEvaluating(true);
    setEvalError(null);
    setEvalNotice(null);

    try {
      const requestBody: {
        taskId: string;
        text: string;
        customTask?: {
          id: string;
          level: StarterLevel;
          title: string;
          instruction: string;
          targetDescription: string;
          grammarFocus?: string;
          minWords?: number;
          targetKeywords?: string[];
          sampleAnswer: string;
          sampleTranslation: string;
        };
      } = {
        taskId: activeTask.id,
        text: trimmed,
      };

      if (activeTask.isAi) {
        requestBody.customTask = {
          id: activeTask.id,
          level: activeTask.level,
          title: activeTask.title,
          instruction: activeTask.instruction,
          targetDescription: activeTask.targetDescription,
          grammarFocus: activeTask.grammarFocus,
          minWords: activeTask.minWords,
          targetKeywords: activeTask.targetKeywords,
          sampleAnswer: activeTask.sampleAnswer,
          sampleTranslation: activeTask.sampleTranslation,
        };
      }

      const response = await fetch("/api/writing-feedback", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(requestBody),
      });

      const payload = (await response.json()) as {
        feedback?: WritingFeedbackResult;
        notice?: string;
        error?: string;
      };

      if (!response.ok || !payload.feedback) {
        setEvalError(
          payload.error ?? "Gagal mengevaluasi tulisan. Coba lagi sebentar lagi."
        );
        return;
      }

      setCoachFeedback(payload.feedback);
      setEvalNotice(payload.notice ?? null);
    } catch {
      setEvalError(
        "Terjadi gangguan jaringan saat mengevaluasi tulisan. Periksa koneksi Anda lalu coba lagi."
      );
    } finally {
      setIsEvaluating(false);
    }
  };

  const handleSaveDraft = (logPractice: boolean) => {
    if (draftText.trim().length < 5) {
      setDraftError(
        "Tulis minimal beberapa kata terlebih dahulu sebelum menyimpan draft."
      );
      setDraftFeedback(null);
      return;
    }

    const wasEditing = Boolean(editingDraftId);
    const targetDraftId = editingDraftId ?? createDraftId();
    const shouldLogNow = logPractice && !sessionLogged;

    setDraftError(null);
    upsertWritingDraft({
      id: targetDraftId,
      taskId: activeTask.id,
      title: activeTask.title,
      content: draftText,
      logPractice: shouldLogNow,
      durationMinutes: activeTask.estimatedMinutes,
    });
    setEditingDraftId(targetDraftId);
    if (shouldLogNow) {
      setSessionLogged(true);
    }

    setDraftFeedback(
      shouldLogNow
        ? "Draft berhasil disimpan dan sesi latihan tercatat ke progress hari ini."
        : wasEditing
        ? "Revisi draft berhasil diperbarui."
        : "Draft tulisan berhasil disimpan."
    );
  };

  const handleLoadDraftForRevision = (draft: WritingDraft) => {
    const existingTask = allTasks.find((t) => t.id === draft.taskId);
    if (!existingTask) {
      const stubTask: WritingTask = {
        id: draft.taskId,
        order: 0,
        title: draft.title,
        level: activeLevel,
        mode: "open_prompt",
        estimatedMinutes: 10,
        isAi: true,
        instruction:
          "Lanjutkan revisi draft tulisan Anda sesuai topik tersimpan ini, lalu minta evaluasi Writing Coach bila perlu.",
        targetDescription: "Revisi draft tulisan tersimpan dari sesi sebelumnya.",
        sampleAnswer: "",
        sampleTranslation: "",
        selfChecklist: [
          "Saya sudah memeriksa kejelasan pesan dan alur kalimat.",
          "Saya sudah memastikan huruf kapital dan tanda baca tepat.",
        ],
      };
      setCustomTasks((prev) => [stubTask, ...prev]);
      setSelectedLevel(stubTask.level);
    } else {
      setSelectedLevel(existingTask.level);
    }

    setSelectedTaskId(draft.taskId);
    setDraftText(draft.content);
    setEditingDraftId(draft.id);
    setSessionLogged(false);
    setPreviousDraftBeforeApply(null);
    setClosedChecked(false);
    setShowSample(false);
    setCoachFeedback(null);
    setEvalError(null);
    setEvalNotice(null);
    setDraftFeedback(
      "Draft dimuat ke editor. Anda dapat merevisi, meminta evaluasi Coach, lalu menyimpan kembali."
    );
    setDraftError(null);
  };

  const closedItems = activeTask.closedItems ?? [];
  const closedScore = closedChecked
    ? closedItems.reduce(
        (total, item) =>
          total +
          (evaluateAnswerMatch(
            closedAnswers[item.id] ?? "",
            item.acceptedAnswers
          )
            ? 1
            : 0),
        0
      )
    : 0;

  const wordProgressPercent = activeTask.minWords
    ? Math.min(100, Math.round((wordCount / activeTask.minWords) * 100))
    : 0;
  const wordTargetReached =
    typeof activeTask.minWords === "number" && wordCount >= activeTask.minWords;

  return (
    <div className="space-y-6">
      <ModuleHeroCard
        compact
        badges={
          <>
            <Badge variant="indigo">
              <PenLine className="h-3.5 w-3.5" aria-hidden="true" />
              Direct Studio
            </Badge>
            <Badge variant="glass">
              {writingSessionsCount} sesi latihan
            </Badge>
            <Badge variant="glass">
              {state.writingDrafts.length} draft tersimpan
            </Badge>
            {customTasks.length > 0 && (
              <Badge variant="glass">+{customTasks.length} topik kustom</Badge>
            )}
          </>
        }
        title="Writing Studio (Pre-A1 — C2)"
        description="Langsung berlatih menulis terstruktur sesuai level CEFR Anda — lengkapi kerangka, minta evaluasi Coach, atau buat topik bebas."
        actions={
          <button
            type="button"
            aria-expanded={showTaskDrawer}
            onClick={() => setShowTaskDrawer((prev) => !prev)}
            className={cn(
              "inline-flex h-9 items-center gap-1.5 rounded-xl border px-3.5 text-xs font-semibold transition-colors cursor-pointer",
              showTaskDrawer
                ? "border-white bg-white text-navy-900"
                : "border-white/20 bg-white/10 text-white hover:bg-white/20"
            )}
          >
            <List className="h-3.5 w-3.5" aria-hidden="true" />
            Daftar Tugas
            {showTaskDrawer ? (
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
            Ganti Topik Acak ({activeLevel})
          </Button>

          <Input
            value={customTopicInput}
            onChange={(e) => {
              setCustomTopicInput(e.target.value);
              if (topicGenError) setTopicGenError(null);
            }}
            maxLength={120}
            aria-label="Request topik menulis kustom"
            placeholder="Atau ketik topik bebas (mis. Email lamaran kerja, esai kerja remote)..."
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
            Buat Topik
          </Button>
        </form>

        {topicGenError && (
          <p role="alert" className="text-xs font-medium text-warning">
            {topicGenError}
          </p>
        )}

        <ExpandablePanel isOpen={showTaskDrawer}>
          <div className="rounded-xl border border-border bg-surface-subtle/40 p-3.5 space-y-2.5">
            <div className="flex items-center justify-between gap-2">
              <p className="text-xs font-semibold text-navy-900">
                Pilih Tugas Menulis
              </p>
              <span className="text-[11px] text-ink-muted">
                Klik kartu untuk langsung memuat latihan menulis
              </span>
            </div>
            <div className="grid gap-2.5 sm:grid-cols-2 lg:grid-cols-3">
              {allTasks.map((task) => {
                const isSelected = task.id === activeTask.id;
                const isPracticed =
                  practicedWritingTitles.has(`Writing: ${task.title}`) ||
                  draftedTaskIds.has(task.id);

                return (
                  <div key={task.id} className="relative">
                    <button
                      type="button"
                      onClick={() => handleSelectTaskFromDrawer(task)}
                      className={cn(
                        "w-full h-full rounded-xl border p-3.5 text-left transition-colors cursor-pointer space-y-1.5",
                        task.isAi && "pr-9",
                        isSelected
                          ? "border-navy-900 bg-navy-900 text-white lp-shadow-xs"
                          : "border-border bg-surface hover:bg-surface-subtle/60"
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
                            {task.level}
                          </span>
                          {task.isAi && (
                            <span
                              className={cn(
                                "rounded-full px-2 py-0.5 text-[10px] font-semibold",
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
                          {isPracticed
                            ? "✓ Sudah dikerjakan"
                            : task.mode === "guided_closed"
                            ? "Kunci Jawaban"
                            : "Writing Studio"}
                        </span>
                      </div>
                      <p
                        className={cn(
                          "font-display text-sm font-semibold",
                          isSelected ? "text-white" : "text-navy-900"
                        )}
                      >
                        {task.title}
                      </p>
                    </button>

                    {task.isAi && (
                      <button
                        type="button"
                        onClick={() => handleDeleteCustomTask(task.id)}
                        aria-label={`Hapus tugas kustom ${task.title}`}
                        className={cn(
                          "absolute top-2.5 right-2.5 inline-flex h-6 w-6 items-center justify-center rounded-md transition-colors cursor-pointer",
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

      <div className="grid gap-6 lg:grid-cols-3">
        <Card variant="elevated" className="lg:col-span-2">
          <CardHeader>
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="space-y-1">
                <div className="flex flex-wrap items-center gap-2">
                  <Badge variant="navy">{activeTask.level}</Badge>
                  <Badge variant="accent">
                    {activeTask.mode === "guided_closed"
                      ? "Kunci Jawaban"
                      : "Writing Studio"}
                  </Badge>
                  {activeTask.isAi && (
                    <Badge variant="accent">
                      <Sparkles className="h-3 w-3" aria-hidden="true" />
                      AI Kustom
                    </Badge>
                  )}
                  <Badge variant="neutral">
                    <Clock className="h-3 w-3" aria-hidden="true" />
                    {activeTask.estimatedMinutes} mnt
                  </Badge>
                </div>
                <CardTitle className="text-lg pt-1">
                  {activeTask.title}
                </CardTitle>
              </div>
            </div>
            <CardDescription className="text-sm leading-relaxed">
              {activeTask.instruction}
            </CardDescription>
            <div className="flex flex-wrap items-center gap-x-4 gap-y-1 pt-1 text-xs">
              <span className="font-medium text-accent-700">
                Target: {activeTask.targetDescription}
              </span>
              {activeTask.grammarFocus && (
                <span className="inline-flex items-center gap-1 text-ink-secondary">
                  <BookOpen className="h-3.5 w-3.5 text-navy-700" aria-hidden="true" />
                  <strong>Fokus Grammar:</strong> {activeTask.grammarFocus}
                </span>
              )}
            </div>
          </CardHeader>

          {activeTask.mode === "guided_closed" ? (
            <form onSubmit={handleCheckClosed} noValidate>
              <CardContent className="space-y-4">
                {activeTask.structureSteps &&
                  activeTask.structureSteps.length > 0 && (
                    <div className="rounded-xl border border-border bg-surface-subtle/50 p-3.5 space-y-1.5">
                      <p className="text-xs font-semibold uppercase tracking-wider text-ink-muted">
                        Panduan Singkat
                      </p>
                      <ol className="list-decimal list-inside space-y-1 text-xs text-ink-secondary">
                        {activeTask.structureSteps.map((step) => (
                          <li key={step}>{step}</li>
                        ))}
                      </ol>
                    </div>
                  )}

                {closedItems.map((item, idx) => {
                  const value = closedAnswers[item.id] ?? "";
                  const isCorrect =
                    closedChecked &&
                    evaluateAnswerMatch(value, item.acceptedAnswers);

                  return (
                    <div
                      key={item.id}
                      className="rounded-xl border border-border bg-surface-subtle/40 p-4 space-y-2.5"
                    >
                      <FormField
                        id={`closed-${item.id}`}
                        label={`${idx + 1}. ${item.prompt}`}
                        hint={!closedChecked ? item.hint : undefined}
                      >
                        <Input
                          id={`closed-${item.id}`}
                          value={value}
                          disabled={closedChecked}
                          onChange={(e) => {
                            setClosedAnswers((prev) => ({
                              ...prev,
                              [item.id]: e.target.value,
                            }));
                            if (closedError) setClosedError(null);
                          }}
                          placeholder="Ketik jawaban Anda..."
                          hasError={closedChecked && !isCorrect}
                        />
                      </FormField>

                      {closedChecked && (
                        <div
                          role="status"
                          className={cn(
                            "flex items-start gap-2 rounded-xl border px-3 py-2 text-xs",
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
                          <div>
                            <p className="font-semibold">
                              {isCorrect
                                ? "Tepat!"
                                : `Belum tepat. Contoh benar: "${item.acceptedAnswers[0]}"`}
                            </p>
                            <p className="text-ink-secondary">
                              {item.explanation}
                            </p>
                          </div>
                        </div>
                      )}
                    </div>
                  );
                })}

                {closedError && (
                  <div
                    role="alert"
                    className="flex items-center gap-2 rounded-xl border border-warning-border bg-warning-bg px-4 py-3 text-sm font-medium text-navy-900"
                  >
                    <AlertCircle className="h-4 w-4 shrink-0 text-warning" aria-hidden="true" />
                    <span>{closedError}</span>
                  </div>
                )}

                {closedChecked && (
                  <div
                    role="status"
                    className="rounded-xl border border-success-border bg-success-bg/60 p-4 text-sm text-navy-900"
                  >
                    <strong>
                      Skor Latihan: {closedScore} / {closedItems.length} Benar
                    </strong>{" "}
                    — Hasil latihan telah dicatat ke riwayat belajar Anda.
                  </div>
                )}
              </CardContent>

              <CardFooter className="flex-wrap justify-between gap-2">
                {!closedChecked ? (
                  <>
                    <span className="text-xs text-ink-muted">
                      Cek jawaban untuk melihat pembahasan.
                    </span>
                    <Button type="submit" variant="accent">
                      Periksa Jawaban
                    </Button>
                  </>
                ) : (
                  <Button
                    type="button"
                    variant="outline"
                    onClick={() => {
                      setClosedAnswers({});
                      setClosedChecked(false);
                      setShowSample(false);
                    }}
                  >
                    <RotateCcw className="h-4 w-4" aria-hidden="true" />
                    Ulangi Latihan
                  </Button>
                )}
              </CardFooter>
            </form>
          ) : (
            <>
              <CardContent className="space-y-5">
                {/* Stage 1: Writing Scaffolding (Outline + Insertable Useful Phrases) */}
                {((activeTask.structureSteps &&
                  activeTask.structureSteps.length > 0) ||
                  (activeTask.usefulPhrases &&
                    activeTask.usefulPhrases.length > 0)) && (
                  <div className="rounded-xl border border-border bg-surface-subtle/45 p-4 space-y-4">
                    <div className="flex items-center gap-2">
                      <ListChecks
                        className="h-4 w-4 text-accent-600"
                        aria-hidden="true"
                      />
                      <p className="text-xs font-semibold uppercase tracking-wider text-navy-900">
                        Tahap 1 • Kerangka &amp; Frasa Siap Pakai
                      </p>
                    </div>

                    {activeTask.structureSteps &&
                      activeTask.structureSteps.length > 0 && (
                        <div className="space-y-1.5">
                          <p className="text-xs font-semibold text-ink-secondary">
                            Urutan Paragraf yang Disarankan:
                          </p>
                          <ol className="list-decimal list-inside space-y-1 text-xs leading-relaxed text-ink-secondary">
                            {activeTask.structureSteps.map((step) => (
                              <li key={step}>{step}</li>
                            ))}
                          </ol>
                        </div>
                      )}

                    {activeTask.usefulPhrases &&
                      activeTask.usefulPhrases.length > 0 && (
                        <div className="space-y-2">
                          <p className="text-xs font-semibold text-ink-secondary">
                            Frasa Pancingan (klik + Sisipkan untuk memakai):
                          </p>
                          <div className="grid gap-2 sm:grid-cols-2">
                            {activeTask.usefulPhrases.map((phrase) => (
                              <div
                                key={phrase.english}
                                className="rounded-xl border border-border bg-surface p-2.5 flex items-start justify-between gap-2"
                              >
                                <div className="min-w-0">
                                  <p className="font-display text-xs font-semibold text-navy-900">
                                    {phrase.english}
                                  </p>
                                  <p className="text-[11px] text-ink-muted">
                                    {phrase.indonesian}
                                  </p>
                                </div>
                                <button
                                  type="button"
                                  onClick={() =>
                                    handleInsertPhrase(phrase.english)
                                  }
                                  className="inline-flex shrink-0 items-center gap-1 rounded-lg border border-accent-200 bg-accent-50 px-2 py-1 text-[11px] font-semibold text-accent-700 hover:bg-accent-100 cursor-pointer"
                                >
                                  <Plus className="h-3 w-3" aria-hidden="true" />
                                  Sisipkan
                                </button>
                              </div>
                            ))}
                          </div>
                        </div>
                      )}
                  </div>
                )}

                {/* Stage 2: Editor + Word Target Bar + Live Target Keywords */}
                <div className="space-y-3">
                  <FormField
                    id="open-writing-editor"
                    label={
                      editingDraftId
                        ? "Tahap 2 • Editor Tulisan (Mode Revisi Draft)"
                        : "Tahap 2 • Editor Tulisan Bahasa Inggris"
                    }
                    hint={
                      activeTask.minWords
                        ? undefined
                        : `Jumlah kata saat ini: ${wordCount} kata.`
                    }
                    error={draftError ?? undefined}
                  >
                    <Textarea
                      ref={editorRef}
                      id="open-writing-editor"
                      rows={7}
                      value={draftText}
                      onChange={(e) => {
                        setDraftText(e.target.value);
                        if (draftError) setDraftError(null);
                        if (draftFeedback) setDraftFeedback(null);
                      }}
                      placeholder="Mulai tulis kalimat atau paragraf bahasa Inggris Anda di sini..."
                      hasError={Boolean(draftError)}
                    />
                  </FormField>

                  {activeTask.minWords && (
                    <div className="space-y-1.5">
                      <div className="flex items-center justify-between text-[11px]">
                        <span className="text-ink-muted">
                          Progres target panjang tulisan
                        </span>
                        <span
                          className={cn(
                            "font-semibold tabular-nums",
                            wordTargetReached ? "text-success" : "text-navy-900"
                          )}
                        >
                          {wordCount} / {activeTask.minWords} kata{" "}
                          {wordTargetReached ? "✓ Tercapai" : ""}
                        </span>
                      </div>
                      <ProgressBar
                        value={wordProgressPercent}
                        size="sm"
                        variant={wordTargetReached ? "success" : "accent"}
                      />
                    </div>
                  )}

                  {activeTask.targetKeywords &&
                    activeTask.targetKeywords.length > 0 && (
                      <div className="space-y-1.5">
                        <p className="text-[11px] font-medium text-ink-muted">
                          Kata Kunci Target ({activeTask.level}):
                        </p>
                        <div className="flex flex-wrap gap-1.5">
                          {activeTask.targetKeywords.map((kw) => {
                            const matched = lowerDraftText.includes(
                              kw.toLowerCase()
                            );
                            return (
                              <Badge
                                key={kw}
                                variant={matched ? "success" : "neutral"}
                              >
                                {matched ? `✓ ${kw}` : kw}
                              </Badge>
                            );
                          })}
                        </div>
                      </div>
                    )}
                </div>

                {/* Stage 3: Evaluate & Sample Reference Controls */}
                <div className="flex flex-wrap items-center gap-3">
                  <Button
                    type="button"
                    variant="primary"
                    isLoading={isEvaluating}
                    disabled={draftText.trim().length < 3 || isEvaluating}
                    onClick={() => void handleEvaluateWriting()}
                  >
                    <Sparkles className="h-4 w-4" aria-hidden="true" />
                    {coachFeedback ? "Evaluasi Ulang" : "Evaluasi Tulisan Saya"}
                  </Button>

                  {activeTask.sampleAnswer.trim().length > 0 && (
                    <Button
                      type="button"
                      variant="outline"
                      disabled={!showSample && wordCount < 3}
                      onClick={() => setShowSample((prev) => !prev)}
                    >
                      <Eye className="h-4 w-4" aria-hidden="true" />
                      {showSample
                        ? "Sembunyikan Contoh Jawaban"
                        : "Lihat Contoh Jawaban"}
                    </Button>
                  )}
                </div>

                {!showSample &&
                  wordCount < 3 &&
                  activeTask.sampleAnswer.trim().length > 0 && (
                    <p className="text-xs text-ink-muted">
                      Tulis minimal 3 kata terlebih dahulu untuk membuka contoh
                      jawaban referensi atau meminta evaluasi Coach.
                    </p>
                  )}

                {evalError && (
                  <div
                    role="alert"
                    className="flex items-start gap-2 rounded-xl border border-error-border bg-error-bg px-3.5 py-2.5 text-xs text-error"
                  >
                    <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
                    <p>{evalError}</p>
                  </div>
                )}

                {coachFeedback && (
                  <div
                    role="status"
                    className="lp-motion-enter rounded-xl border border-accent-200 bg-surface p-4 space-y-4"
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <div className="flex flex-wrap items-center gap-2">
                        <Badge variant="accent">
                          <Sparkles className="h-3 w-3" aria-hidden="true" />
                          {coachFeedback.source === "ai_gemini"
                            ? "AI Writing Coach"
                            : "Evaluasi Lokal LingoPath"}
                        </Badge>
                        <Badge
                          variant={
                            coachFeedback.overallScore >= 75
                              ? "success"
                              : "warning"
                          }
                        >
                          Skor: {coachFeedback.overallScore}/100
                        </Badge>
                      </div>
                      <span className="text-xs text-ink-muted tabular-nums">
                        {coachFeedback.wordCount} kata •{" "}
                        {coachFeedback.sentenceCount} kalimat
                      </span>
                    </div>

                    {evalNotice && (
                      <p className="text-[11px] text-ink-muted">{evalNotice}</p>
                    )}

                    <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
                      {[
                        {
                          label: "Kesesuaian Tugas",
                          score: coachFeedback.rubric.taskAchievement,
                        },
                        {
                          label: "Tata Bahasa",
                          score: coachFeedback.rubric.grammarAccuracy,
                        },
                        {
                          label: "Kosakata & Alur",
                          score: coachFeedback.rubric.vocabularyCohesion,
                        },
                        {
                          label: "Ejaan & Tanda Baca",
                          score: coachFeedback.rubric.mechanics,
                        },
                      ].map((metric) => (
                        <div
                          key={metric.label}
                          className="rounded-lg border border-border bg-surface-subtle/50 p-2.5 space-y-1"
                        >
                          <p className="text-[11px] text-ink-muted">
                            {metric.label}
                          </p>
                          <p className="font-display text-sm font-bold text-navy-900 tabular-nums">
                            {metric.score}
                            <span className="text-[11px] font-normal text-ink-muted">
                              /100
                            </span>
                          </p>
                        </div>
                      ))}
                    </div>

                    <p className="text-sm leading-relaxed text-navy-900 font-medium">
                      {coachFeedback.coachSummary}
                    </p>

                    {coachFeedback.strengths.length > 0 && (
                      <div className="space-y-1.5">
                        <p className="text-xs font-semibold uppercase tracking-wider text-success">
                          Poin Kuat
                        </p>
                        <ul className="space-y-1 text-xs text-ink-secondary">
                          {coachFeedback.strengths.map((point) => (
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

                    {coachFeedback.corrections.length > 0 && (
                      <div className="space-y-2">
                        <p className="text-xs font-semibold uppercase tracking-wider text-warning">
                          Koreksi &amp; Saran Perbaikan
                        </p>
                        <div className="space-y-2">
                          {coachFeedback.corrections.map((corr) => (
                            <div
                              key={`${corr.original}-${corr.suggested}`}
                              className="rounded-lg border border-warning-border bg-warning-bg/50 p-3 space-y-1 text-xs"
                            >
                              <p className="text-error">
                                Tertulis: <s>{corr.original}</s>
                              </p>
                              <p className="font-semibold text-success">
                                Perbaikan: {corr.suggested}
                              </p>
                              <p className="text-ink-secondary">
                                {corr.reason}
                              </p>
                            </div>
                          ))}
                        </div>
                      </div>
                    )}

                    {coachFeedback.polishedVersion && (
                      <div className="rounded-xl border border-info-border bg-info-bg/50 p-3.5 space-y-2">
                        <div className="flex flex-wrap items-center justify-between gap-2">
                          <p className="text-xs font-semibold uppercase tracking-wider text-navy-900">
                            Versi Revisi Natural ({activeTask.level})
                          </p>
                          <div className="flex flex-wrap items-center gap-2">
                            {previousDraftBeforeApply !== null && (
                              <Button
                                type="button"
                                size="sm"
                                variant="ghost"
                                onClick={() => {
                                  setDraftText(previousDraftBeforeApply);
                                  setPreviousDraftBeforeApply(null);
                                  setDraftFeedback(
                                    "Tulisan asli Anda telah dikembalikan ke editor."
                                  );
                                }}
                              >
                                <RotateCcw
                                  className="h-3.5 w-3.5"
                                  aria-hidden="true"
                                />
                                Kembalikan Tulisan Asli
                              </Button>
                            )}
                            <Button
                              type="button"
                              size="sm"
                              variant="outline"
                              onClick={() => {
                                setPreviousDraftBeforeApply(draftText);
                                setDraftText(coachFeedback.polishedVersion!);
                                setDraftFeedback(
                                  "Versi revisi natural dimasukkan ke editor. Anda bisa menyempurnakannya lagi atau klik 'Kembalikan Tulisan Asli'."
                                );
                              }}
                            >
                              Terapkan ke Editor
                            </Button>
                          </div>
                        </div>
                        <p className="whitespace-pre-line font-display text-sm font-semibold text-navy-900">
                          {coachFeedback.polishedVersion}
                        </p>
                      </div>
                    )}
                  </div>
                )}

                {showSample && activeTask.sampleAnswer.trim().length > 0 && (
                  <div className="lp-motion-enter rounded-xl border border-info-border bg-info-bg/60 p-4 space-y-1.5 text-sm">
                    <p className="font-semibold text-navy-900">
                      Contoh Jawaban Referensi
                    </p>
                    <p className="whitespace-pre-line font-medium text-navy-900">
                      {activeTask.sampleAnswer}
                    </p>
                    {activeTask.sampleTranslation && (
                      <p className="text-xs text-ink-secondary">
                        Arti: {activeTask.sampleTranslation}
                      </p>
                    )}
                  </div>
                )}

                {draftFeedback && (
                  <div
                    role="status"
                    className="lp-motion-enter flex flex-wrap items-center justify-between gap-2 rounded-xl border border-success-border bg-success-bg px-4 py-3 text-sm font-medium text-success"
                  >
                    <div className="flex items-center gap-2">
                      <CheckCircle2 className="h-4 w-4 shrink-0" aria-hidden="true" />
                      <span>{draftFeedback}</span>
                    </div>
                    {previousDraftBeforeApply !== null && (
                      <Button
                        type="button"
                        size="sm"
                        variant="outline"
                        onClick={() => {
                          setDraftText(previousDraftBeforeApply);
                          setPreviousDraftBeforeApply(null);
                          setDraftFeedback(
                            "Tulisan asli Anda telah dikembalikan ke editor."
                          );
                        }}
                      >
                        <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                        Kembalikan Tulisan Asli
                      </Button>
                    )}
                  </div>
                )}
              </CardContent>

              <CardFooter className="flex-wrap justify-between gap-2">
                <Button
                  type="button"
                  variant="ghost"
                  onClick={() => {
                    setDraftText("");
                    setEditingDraftId(undefined);
                    setSessionLogged(false);
                    setPreviousDraftBeforeApply(null);
                    setDraftFeedback(null);
                    setDraftError(null);
                    setCoachFeedback(null);
                    setEvalError(null);
                    setEvalNotice(null);
                  }}
                >
                  Draft Baru
                </Button>

                <div className="flex flex-wrap items-center gap-2">
                  <Button
                    type="button"
                    variant="outline"
                    onClick={() => handleSaveDraft(false)}
                  >
                    <Save className="h-4 w-4" aria-hidden="true" />
                    {editingDraftId ? "Simpan Revisi" : "Simpan Draft"}
                  </Button>
                  {sessionLogged ? (
                    <Badge variant="success" dot>
                      Latihan (+{activeTask.estimatedMinutes} mnt) tercatat
                    </Badge>
                  ) : (
                    <Button
                      type="button"
                      variant="accent"
                      onClick={() => handleSaveDraft(true)}
                    >
                      <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
                      Simpan &amp; Catat Latihan (+{activeTask.estimatedMinutes} mnt)
                    </Button>
                  )}
                </div>
              </CardFooter>
            </>
          )}
        </Card>

        <Card>
          <CardHeader>
            <div className="flex items-center gap-2">
              <FileEdit className="h-4 w-4 text-navy-900" aria-hidden="true" />
              <CardTitle>Riwayat Draft Tulisan</CardTitle>
            </div>
            <CardDescription>
              Pilih draft tersimpan untuk membaca ulang, mengevaluasi, atau
              merevisi tulisan Anda.
            </CardDescription>
          </CardHeader>

          <CardContent>
            {state.writingDrafts.length === 0 ? (
              <div className="rounded-xl border border-dashed border-border-strong bg-surface-subtle/50 p-5 text-center space-y-1.5">
                <p className="font-display text-sm font-semibold text-navy-900">
                  Belum ada draft tersimpan
                </p>
                <p className="text-xs text-ink-secondary">
                  Pilih tugas menulis bebas atau buat topik kustom, tulis
                  paragraf Anda, lalu klik <strong>Simpan Draft</strong>.
                </p>
              </div>
            ) : (
              <ul className="space-y-3">
                {state.writingDrafts.map((draft) => (
                  <li
                    key={draft.id}
                    className={cn(
                      "rounded-xl border p-3.5 space-y-2",
                      editingDraftId === draft.id
                        ? "border-accent-600 bg-accent-50/40"
                        : "border-border bg-surface-subtle/40"
                    )}
                  >
                    <div className="flex items-start justify-between gap-2">
                      <div>
                        <p className="font-display text-xs font-bold text-navy-900">
                          {draft.title}
                        </p>
                        <p className="text-[11px] text-ink-muted">
                          {countWritingWords(draft.content)} kata •{" "}
                          {formatDraftDate(draft.updatedAt)}
                        </p>
                      </div>
                      <Button
                        type="button"
                        size="sm"
                        variant="ghost"
                        aria-label={`Hapus draft ${draft.title}`}
                        onClick={() => {
                          removeWritingDraft(draft.id);
                          if (editingDraftId === draft.id) {
                            setEditingDraftId(undefined);
                          }
                        }}
                      >
                        <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                      </Button>
                    </div>

                    <p className="text-xs leading-relaxed text-ink-secondary line-clamp-3">
                      {draft.content}
                    </p>

                    <Button
                      type="button"
                      size="sm"
                      variant="outline"
                      fullWidth
                      onClick={() => handleLoadDraftForRevision(draft)}
                    >
                      Muat &amp; Revisi
                    </Button>
                  </li>
                ))}
              </ul>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
