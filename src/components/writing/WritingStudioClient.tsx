"use client";

import * as React from "react";
import {
  AlertCircle,
  CheckCircle2,
  Clock,
  Eye,
  FileEdit,
  PenLine,
  RotateCcw,
  Save,
  Trash2,
} from "lucide-react";
import { WRITING_TASKS } from "@/data/writing/writingTasks";
import { useLearningProgress } from "@/hooks/useLearningProgress";
import { evaluateAnswerMatch } from "@/lib/storage/learningStorage";
import type { WritingDraft } from "@/types/learning";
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
import { FormField } from "@/components/ui/FormField";
import { Input } from "@/components/ui/Input";
import { Textarea } from "@/components/ui/Textarea";
import { cn } from "@/lib/utils/cn";

function countWords(text: string): number {
  const trimmed = text.trim();
  if (!trimmed) return 0;
  return trimmed.split(/\s+/).length;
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

  const [selectedTaskId, setSelectedTaskId] = React.useState(
    WRITING_TASKS[0].id
  );
  const [closedAnswers, setClosedAnswers] = React.useState<
    Record<string, string>
  >({});
  const [closedChecked, setClosedChecked] = React.useState(false);
  const [closedError, setClosedError] = React.useState<string | null>(null);

  const [draftText, setDraftText] = React.useState("");
  const [editingDraftId, setEditingDraftId] = React.useState<string | undefined>(
    undefined
  );
  const [checkedItems, setCheckedItems] = React.useState<
    Record<number, boolean>
  >({});
  const [showSample, setShowSample] = React.useState(false);
  const [draftFeedback, setDraftFeedback] = React.useState<string | null>(null);
  const [draftError, setDraftError] = React.useState<string | null>(null);

  const activeTask =
    WRITING_TASKS.find((task) => task.id === selectedTaskId) ??
    WRITING_TASKS[0];

  const handleSelectTask = (taskId: string) => {
    setSelectedTaskId(taskId);
    setClosedAnswers({});
    setClosedChecked(false);
    setClosedError(null);
    setDraftText("");
    setEditingDraftId(undefined);
    setCheckedItems({});
    setShowSample(false);
    setDraftFeedback(null);
    setDraftError(null);
  };

  if (!isHydrated) {
    return (
      <div className="space-y-4" aria-busy="true" aria-label="Memuat Writing Studio">
        <div className="h-32 animate-pulse rounded-2xl bg-surface-subtle border border-border" />
        <div className="h-72 animate-pulse rounded-2xl bg-surface-subtle border border-border" />
      </div>
    );
  }

  const wordCount = countWords(draftText);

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

  const handleSaveDraft = (logPractice: boolean) => {
    if (draftText.trim().length < 5) {
      setDraftError(
        "Tulis minimal beberapa kata terlebih dahulu sebelum menyimpan draft."
      );
      setDraftFeedback(null);
      return;
    }

    setDraftError(null);
    upsertWritingDraft({
      id: editingDraftId,
      taskId: activeTask.id,
      title: activeTask.title,
      content: draftText,
      logPractice,
      durationMinutes: activeTask.estimatedMinutes,
    });

    setDraftFeedback(
      logPractice
        ? "Draft berhasil disimpan dan sesi latihan tercatat ke progress hari ini."
        : editingDraftId
        ? "Revisi draft berhasil diperbarui."
        : "Draft tulisan berhasil disimpan."
    );
  };

  const handleLoadDraftForRevision = (draft: WritingDraft) => {
    setSelectedTaskId(draft.taskId);
    setDraftText(draft.content);
    setEditingDraftId(draft.id);
    setClosedChecked(false);
    setShowSample(false);
    setDraftFeedback("Draft dimuat ke editor. Anda dapat merevisi lalu menyimpan kembali.");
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

  return (
    <div className="space-y-6">
      <Card variant="elevated">
        <CardHeader>
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <div className="space-y-1">
              <div className="flex items-center gap-2">
                <PenLine className="h-5 w-5 text-accent-600" aria-hidden="true" />
                <CardTitle className="text-xl">
                  Writing Studio (Pre-A1 — C2)
                </CardTitle>
              </div>
              <CardDescription>
                Mulai dari melengkapi kalimat dasar hingga sintesis editorial
                tingkat C2. Draft tersimpan lokal untuk Anda revisi kapan saja.
              </CardDescription>
            </div>
            <Badge variant="navy">
              {state.writingDrafts.length} draft tersimpan
            </Badge>
          </div>
        </CardHeader>

        <CardContent>
          <div className="grid gap-2.5 sm:grid-cols-2 lg:grid-cols-3">
            {WRITING_TASKS.map((task) => {
              const isSelected = task.id === activeTask.id;

              return (
                <button
                  key={task.id}
                  type="button"
                  onClick={() => handleSelectTask(task.id)}
                  className={cn(
                    "rounded-xl border p-3.5 text-left transition-colors cursor-pointer space-y-1.5",
                    isSelected
                      ? "border-navy-900 bg-navy-900 text-white lp-shadow-xs"
                      : "border-border bg-surface hover:bg-surface-subtle/60"
                  )}
                >
                  <div className="flex items-center justify-between gap-2">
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
                    <span
                      className={cn(
                        "text-[11px]",
                        isSelected ? "text-slate-200" : "text-ink-muted"
                      )}
                    >
                      {task.mode === "guided_closed"
                        ? "Kunci Jawaban"
                        : "Draft & Checklist"}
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
              );
            })}
          </div>
        </CardContent>
      </Card>

      <div className="grid gap-6 lg:grid-cols-3">
        <Card variant="elevated" className="lg:col-span-2">
          <CardHeader>
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="space-y-1">
                <div className="flex flex-wrap items-center gap-2">
                  <Badge variant="navy">{activeTask.level}</Badge>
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
            <p className="text-xs font-medium text-accent-700">
              Target: {activeTask.targetDescription}
            </p>
          </CardHeader>

          {activeTask.mode === "guided_closed" ? (
            <form onSubmit={handleCheckClosed} noValidate>
              <CardContent className="space-y-4">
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
                <FormField
                  id="open-writing-editor"
                  label={
                    editingDraftId
                      ? "Editor Tulisan (Mode Revisi Draft)"
                      : "Editor Tulisan Bahasa Inggris"
                  }
                  hint={`Jumlah kata saat ini: ${wordCount} kata${
                    activeTask.minWords
                      ? ` (target minimal ${activeTask.minWords} kata)`
                      : ""
                  }.`}
                  error={draftError ?? undefined}
                >
                  <Textarea
                    id="open-writing-editor"
                    rows={6}
                    value={draftText}
                    onChange={(e) => {
                      setDraftText(e.target.value);
                      if (draftError) setDraftError(null);
                      if (draftFeedback) setDraftFeedback(null);
                    }}
                    placeholder="Mulai tulis kalimat bahasa Inggris Anda di sini..."
                    hasError={Boolean(draftError)}
                  />
                </FormField>

                <div className="rounded-xl border border-border bg-surface-subtle/50 p-4 space-y-2.5">
                  <p className="text-xs font-semibold uppercase tracking-wider text-ink-muted">
                    Checklist Evaluasi Mandiri
                  </p>
                  <div className="space-y-2">
                    {activeTask.selfChecklist.map((criterion, index) => (
                      <label
                        key={criterion}
                        className="flex items-start gap-2.5 text-sm text-ink-secondary cursor-pointer"
                      >
                        <input
                          type="checkbox"
                          checked={Boolean(checkedItems[index])}
                          onChange={(e) =>
                            setCheckedItems((prev) => ({
                              ...prev,
                              [index]: e.target.checked,
                            }))
                          }
                          className="mt-1 h-4 w-4 rounded border-border-strong accent-accent-600"
                        />
                        <span>{criterion}</span>
                      </label>
                    ))}
                  </div>
                </div>

                <div className="space-y-2">
                  <Button
                    type="button"
                    size="sm"
                    variant="outline"
                    disabled={!showSample && wordCount < 3}
                    onClick={() => setShowSample((prev) => !prev)}
                  >
                    <Eye className="h-3.5 w-3.5" aria-hidden="true" />
                    {showSample
                      ? "Sembunyikan Contoh Jawaban"
                      : "Lihat Contoh Jawaban"}
                  </Button>
                  {!showSample && wordCount < 3 && (
                    <p className="text-xs text-ink-muted">
                      Coba tulis minimal 3 kata terlebih dahulu untuk membuka
                      contoh jawaban.
                    </p>
                  )}
                </div>

                {showSample && (
                  <div className="rounded-xl border border-info-border bg-info-bg/60 p-4 space-y-1.5 text-sm">
                    <p className="font-semibold text-navy-900">
                      Contoh Jawaban Referensi
                    </p>
                    <p className="whitespace-pre-line font-medium text-navy-900">
                      {activeTask.sampleAnswer}
                    </p>
                    <p className="text-xs text-ink-secondary">
                      Arti: {activeTask.sampleTranslation}
                    </p>
                  </div>
                )}

                {draftFeedback && (
                  <div
                    role="status"
                    className="flex items-center gap-2 rounded-xl border border-success-border bg-success-bg px-4 py-3 text-sm font-medium text-success"
                  >
                    <CheckCircle2 className="h-4 w-4 shrink-0" aria-hidden="true" />
                    <span>{draftFeedback}</span>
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
                    setDraftFeedback(null);
                    setDraftError(null);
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
                  <Button
                    type="button"
                    variant="accent"
                    onClick={() => handleSaveDraft(true)}
                  >
                    <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
                    Simpan & Catat Latihan
                  </Button>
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
              Pilih draft tersimpan untuk membaca ulang atau merevisi tulisan
              Anda.
            </CardDescription>
          </CardHeader>

          <CardContent>
            {state.writingDrafts.length === 0 ? (
              <div className="rounded-xl border border-dashed border-border-strong bg-surface-subtle/50 p-5 text-center space-y-1.5">
                <p className="font-display text-sm font-semibold text-navy-900">
                  Belum ada draft tersimpan
                </p>
                <p className="text-xs text-ink-secondary">
                  Pilih tugas 3–6, tulis kalimat atau paragraf Anda, lalu klik{" "}
                  <strong>Simpan Draft</strong>.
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
                          {countWords(draft.content)} kata •{" "}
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
                      Muat & Revisi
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
