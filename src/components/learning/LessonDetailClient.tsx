"use client";

import * as React from "react";
import Link from "next/link";
import {
  AlertCircle,
  ArrowLeft,
  ArrowRight,
  BookOpen,
  CheckCircle2,
  CheckSquare,
  Clock,
  HelpCircle,
  Info,
  Loader2,
  Lock,
  PlayCircle,
  RotateCcw,
  Shuffle,
  Sparkles,
  Target,
  Volume2,
  Wand2,
} from "lucide-react";
import { getSkillMetadata } from "@/data/curriculum";
import { STARTER_LESSONS, getLessonById } from "@/data/lessons/starterLessons";
import { useLearningProgress } from "@/hooks/useLearningProgress";
import {
  calculateLessonPracticeScore,
  evaluateLessonCheck,
  getPracticeStageLabel,
  getProgramForLevel,
  isLessonCheckAnswered,
  shuffleLessonQuickChecks,
} from "@/lib/learning/lessonPracticeUtils";
import { getLessonStatus } from "@/lib/storage/learningStorage";
import type {
  LessonItem,
  LessonPracticeDraft,
  LessonQuickCheck,
  LessonReturnContext,
} from "@/types/learning";
import {
  speakEnglishPhrase,
  isBrowserSpeechSupported,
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
import { Input } from "@/components/ui/Input";
import { cn } from "@/lib/utils/cn";

export interface LessonDetailClientProps {
  lesson: LessonItem;
}

export function LessonDetailClient({ lesson }: LessonDetailClientProps) {
  const {
    state,
    isHydrated,
    startLesson,
    completeLesson,
    upsertLessonPracticeDraft,
    resetLessonPracticeDraft,
    setMissionReturn,
    clearMissionReturn,
  } = useLearningProgress();

  if (!isHydrated) {
    return (
      <div className="space-y-4" aria-busy="true" aria-label="Memuat materi">
        <div className="h-36 animate-pulse rounded-2xl bg-surface-subtle border border-border" />
        <div className="h-64 animate-pulse rounded-2xl bg-surface-subtle border border-border" />
      </div>
    );
  }

  const status = getLessonStatus(lesson, state, STARTER_LESSONS);

  if (status === "locked") {
    const firstUnmetPrereqId = lesson.prerequisiteIds.find(
      (id) => !state.completedLessonIds.includes(id)
    );
    const prereqLesson = firstUnmetPrereqId
      ? getLessonById(firstUnmetPrereqId)
      : undefined;

    return (
      <Card variant="elevated">
        <CardHeader>
          <div className="flex items-center gap-2.5">
            <Lock className="h-5 w-5 text-warning" aria-hidden="true" />
            <CardTitle className="text-lg">Unit Masih Terkunci</CardTitle>
          </div>
          <CardDescription>
            Selesaikan materi prasyarat terlebih dahulu agar Anda memahami
            konsep dasarnya secara bertahap.
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-3 text-sm text-ink-secondary">
          <p>
            Untuk membuka <strong>{lesson.title}</strong>, Anda perlu
            menyelesaikan:
          </p>
          {prereqLesson && (
            <div className="rounded-xl border border-border bg-surface-subtle p-4">
              <p className="font-display font-semibold text-navy-900">
                Unit {prereqLesson.order}. {prereqLesson.title}
              </p>
              <p className="mt-1 text-xs text-ink-secondary">
                {prereqLesson.description}
              </p>
            </div>
          )}
        </CardContent>
        <CardFooter>
          <Link
            href="/learning-path"
            className="inline-flex h-10 items-center gap-2 rounded-xl border border-border-strong bg-surface px-4 text-sm font-medium text-navy-900 hover:bg-surface-subtle"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            Kembali ke Learning Path
          </Link>
          {prereqLesson && (
            <Link
              href={`/learning-path/${prereqLesson.id}`}
              className="inline-flex h-10 items-center gap-2 rounded-xl bg-navy-900 px-4 text-sm font-medium text-white hover:bg-navy-800"
            >
              Buka Prasyarat
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          )}
        </CardFooter>
      </Card>
    );
  }

  return (
    <LessonDetailContent
      key={lesson.id}
      lesson={lesson}
      status={status}
      initialDraft={state.lessonPracticeDrafts?.[lesson.id]}
      activeMissionReturn={state.activeMissionReturn}
      onStartLesson={startLesson}
      onCompleteLesson={completeLesson}
      onSaveDraft={upsertLessonPracticeDraft}
      onClearDraft={resetLessonPracticeDraft}
      onSetMissionReturn={setMissionReturn}
      onClearMissionReturn={clearMissionReturn}
    />
  );
}

interface LessonDetailContentProps {
  lesson: LessonItem;
  status: "available" | "in_progress" | "completed";
  initialDraft?: LessonPracticeDraft;
  activeMissionReturn?: LessonReturnContext;
  onStartLesson: (lessonId: string) => void;
  onCompleteLesson: (
    lesson: Pick<LessonItem, "id" | "title" | "skill" | "estimatedMinutes">
  ) => void;
  onSaveDraft: (draft: Omit<LessonPracticeDraft, "updatedAt">) => void;
  onClearDraft: (lessonId: string) => void;
  onSetMissionReturn: (context: Omit<LessonReturnContext, "createdAt">) => void;
  onClearMissionReturn: () => void;
}

function LessonDetailContent({
  lesson,
  status,
  initialDraft,
  activeMissionReturn,
  onStartLesson,
  onCompleteLesson,
  onSaveDraft,
  onClearDraft,
  onSetMissionReturn,
  onClearMissionReturn,
}: LessonDetailContentProps) {
  const [practiceSource, setPracticeSource] = React.useState<
    "curated" | "ai_gemini"
  >(() =>
    initialDraft?.questions && initialDraft.questions.length > 0
      ? initialDraft.source
      : "curated"
  );
  const [questions, setQuestions] = React.useState<LessonQuickCheck[]>(() =>
    initialDraft?.questions && initialDraft.questions.length > 0
      ? initialDraft.questions
      : lesson.quickChecks
  );
  const [answers, setAnswers] = React.useState<Record<string, number | string>>(
    () => initialDraft?.answers ?? {}
  );
  const [draftInputs, setDraftInputs] = React.useState<Record<string, string>>(
    () => initialDraft?.draftInputs ?? {}
  );
  const [revealedHints, setRevealedHints] = React.useState<
    Record<string, boolean>
  >({});
  const [confirmAction, setConfirmAction] = React.useState<
    "shuffle" | "ai" | null
  >(null);
  const [isGeneratingAi, setIsGeneratingAi] = React.useState(false);
  const [practiceNotice, setPracticeNotice] = React.useState<string | null>(
    () =>
      initialDraft &&
      (Object.keys(initialDraft.answers).length > 0 ||
        Object.keys(initialDraft.draftInputs).length > 0)
        ? "Progres Latihan Bertingkat Anda dipulihkan otomatis dari sesi sebelumnya."
        : null
  );

  // Clear the active return banner automatically once the user is back inside this unit
  React.useEffect(() => {
    if (activeMissionReturn?.lessonId === lesson.id) {
      onClearMissionReturn();
    }
  }, [activeMissionReturn?.lessonId, lesson.id, onClearMissionReturn]);

  const speechSupported = isBrowserSpeechSupported();
  const skillMeta = getSkillMetadata(lesson.skill);
  const program = getProgramForLevel(lesson.level);
  const nextLesson = STARTER_LESSONS.find(
    (item) => item.order === lesson.order + 1
  );

  const score = calculateLessonPracticeScore(questions, answers);

  const persistDraftState = (
    nextQuestions: LessonQuickCheck[],
    nextSource: "curated" | "ai_gemini",
    nextAnswers: Record<string, number | string>,
    nextDraftInputs: Record<string, string>
  ) => {
    const isDefaultCurated =
      nextSource === "curated" && nextQuestions === lesson.quickChecks;
    onSaveDraft({
      lessonId: lesson.id,
      source: nextSource,
      ...(isDefaultCurated ? {} : { questions: nextQuestions }),
      answers: nextAnswers,
      draftInputs: nextDraftInputs,
    });
  };

  const markInProgressIfAvailable = () => {
    if (status === "available") {
      onStartLesson(lesson.id);
    }
  };

  const handleSelectOption = (questionId: string, optionIndex: number) => {
    markInProgressIfAvailable();
    setConfirmAction(null);
    const nextAnswers = { ...answers, [questionId]: optionIndex };
    setAnswers(nextAnswers);
    persistDraftState(questions, practiceSource, nextAnswers, draftInputs);
  };

  const handleSubmitFillBlank = (
    event: React.FormEvent,
    questionId: string
  ) => {
    event.preventDefault();
    const raw = (draftInputs[questionId] ?? "").trim();
    if (!raw) return;
    markInProgressIfAvailable();
    setConfirmAction(null);
    const nextAnswers = { ...answers, [questionId]: raw };
    const nextDraftInputs = { ...draftInputs, [questionId]: raw };
    setAnswers(nextAnswers);
    setDraftInputs(nextDraftInputs);
    persistDraftState(questions, practiceSource, nextAnswers, nextDraftInputs);
  };

  const handleBlurFillBlank = (questionId: string) => {
    const raw = draftInputs[questionId] ?? "";
    const previousStored = initialDraft?.draftInputs[questionId] ?? "";
    if (raw === previousStored && !answers[questionId]) return;
    if (raw.trim().length === 0 && !(questionId in draftInputs)) return;
    persistDraftState(questions, practiceSource, answers, draftInputs);
  };

  const handleShuffleCurated = (skipConfirm = false) => {
    if (
      status !== "completed" &&
      score.answeredCount > 0 &&
      !skipConfirm &&
      confirmAction !== "shuffle"
    ) {
      setConfirmAction("shuffle");
      return;
    }

    const shuffled = shuffleLessonQuickChecks(lesson.quickChecks);
    setQuestions(shuffled);
    setPracticeSource("curated");
    setAnswers({});
    setDraftInputs({});
    setRevealedHints({});
    setConfirmAction(null);
    persistDraftState(shuffled, "curated", {}, {});
    setPracticeNotice(
      "Urutan soal tiap tahap dan pilihan ganda berhasil diacak ulang dari bank kurasi."
    );
  };

  const handleResetPractice = () => {
    const shuffled = shuffleLessonQuickChecks(
      practiceSource === "ai_gemini" ? questions : lesson.quickChecks
    );
    setQuestions(shuffled);
    setAnswers({});
    setDraftInputs({});
    setRevealedHints({});
    setConfirmAction(null);
    onClearDraft(lesson.id);
    if (practiceSource === "ai_gemini") {
      persistDraftState(shuffled, "ai_gemini", {}, {});
    } else {
      persistDraftState(shuffled, "curated", {}, {});
    }
    setPracticeNotice(
      "Latihan direset dengan urutan soal & opsi yang diacak agar tidak menghafal posisi jawaban."
    );
  };

  const handleGenerateAiPractice = async (skipConfirm = false) => {
    if (
      status !== "completed" &&
      score.answeredCount > 0 &&
      !skipConfirm &&
      confirmAction !== "ai"
    ) {
      setConfirmAction("ai");
      return;
    }

    setConfirmAction(null);
    setIsGeneratingAi(true);
    setPracticeNotice(null);

    const excludeQuestions = questions.map((item) => item.question).slice(0, 16);

    try {
      const response = await fetch("/api/lesson-practice", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          lessonId: lesson.id,
          excludeQuestions,
        }),
      });

      const payload = (await response.json()) as {
        questions?: LessonQuickCheck[];
        source?: "ai_gemini" | "curated_fallback";
        aiCount?: number;
        patchedCount?: number;
        error?: string;
      };

      if (Array.isArray(payload.questions) && payload.questions.length > 0) {
        const nextSource =
          payload.source === "ai_gemini" ? "ai_gemini" : "curated";
        const aiCount =
          payload.aiCount ?? payload.questions.filter((q) => q.isAi).length;
        const patchedCount =
          payload.patchedCount ?? payload.questions.length - aiCount;

        setQuestions(payload.questions);
        setPracticeSource(nextSource);
        setAnswers({});
        setDraftInputs({});
        setRevealedHints({});
        persistDraftState(payload.questions, nextSource, {}, {});

        if (nextSource === "ai_gemini") {
          setPracticeNotice(
            patchedCount > 0
              ? `Paket soal baru siap (${aiCount} soal AI Gemini + ${patchedCount} soal kurasi unit).`
              : `Paket ${payload.questions.length} soal baru bertingkat berhasil dibuat oleh AI Gemini!`
          );
        } else {
          setPracticeNotice(
            payload.error ??
              "AI belum tersedia saat ini — soal kurasi disajikan ulang dengan urutan & opsi teracak."
          );
        }
        return;
      }

      const fallbackQuestions = shuffleLessonQuickChecks(lesson.quickChecks);
      setQuestions(fallbackQuestions);
      setPracticeSource("curated");
      setAnswers({});
      setDraftInputs({});
      setRevealedHints({});
      persistDraftState(fallbackQuestions, "curated", {}, {});
      setPracticeNotice(
        payload.error ??
          "Gagal membuat soal AI — beralih ke soal kurasi dengan urutan & opsi teracak."
      );
    } catch {
      const fallbackQuestions = shuffleLessonQuickChecks(lesson.quickChecks);
      setQuestions(fallbackQuestions);
      setPracticeSource("curated");
      setAnswers({});
      setDraftInputs({});
      setRevealedHints({});
      persistDraftState(fallbackQuestions, "curated", {}, {});
      setPracticeNotice(
        "Koneksi ke generator AI terganggu — beralih ke soal kurasi dengan urutan & opsi teracak."
      );
    } finally {
      setIsGeneratingAi(false);
    }
  };

  const handleOpenMissionLink = (missionLabel: string) => {
    persistDraftState(questions, practiceSource, answers, draftInputs);
    onSetMissionReturn({
      lessonId: lesson.id,
      lessonOrder: lesson.order,
      lessonTitle: lesson.title,
      missionLabel,
    });
  };

  return (
    <div className="space-y-6">
      <div>
        <Link
          href="/learning-path"
          className="inline-flex items-center gap-1.5 text-sm font-medium text-ink-secondary hover:text-navy-900"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          Kembali ke Learning Path
        </Link>
      </div>

      <Card variant="navy">
        <CardContent className="p-6 sm:p-8 space-y-4">
          <div className="flex flex-wrap items-center gap-2">
            <Badge className="border-indigo-300/35 bg-indigo-500/25 text-indigo-100">
              {program.code}: {program.title}
            </Badge>
            <Badge className="border-white/20 bg-white/10 text-white">
              Unit {lesson.order}
            </Badge>
            <Badge className="border-white/20 bg-white/10 text-white">
              {lesson.level}
            </Badge>
            {skillMeta && (
              <Badge className="border-white/20 bg-white/10 text-white">
                {skillMeta.label}
              </Badge>
            )}
            <Badge className="border-white/20 bg-white/10 text-white">
              <Clock className="h-3.5 w-3.5" aria-hidden="true" />
              {lesson.estimatedMinutes} menit
            </Badge>
          </div>

          <h2 className="font-display text-2xl sm:text-3xl font-bold text-white">
            {lesson.title}
          </h2>

          <p className="text-sm sm:text-base text-slate-200 leading-relaxed">
            <strong>Tujuan Belajar:</strong> {lesson.learningObjective}
          </p>

          <div className="flex flex-wrap items-center gap-2 rounded-xl border border-white/15 bg-white/5 px-3.5 py-2.5 text-xs text-slate-200">
            <span className="font-semibold text-white">Alur Unit:</span>
            <span>1. Bedah Materi ({lesson.sections.length} bagian)</span>
            <span aria-hidden="true">→</span>
            <span>2. Latihan ({questions.length} soal)</span>
            <span aria-hidden="true">→</span>
            <span>3. Misi Praktik</span>
          </div>

          <div className="flex flex-wrap items-center gap-3 pt-1">
            {status === "available" && (
              <Button
                type="button"
                variant="accent"
                onClick={() => onStartLesson(lesson.id)}
              >
                <PlayCircle className="h-4 w-4" aria-hidden="true" />
                Tandai Sedang Dipelajari
              </Button>
            )}
            {status === "in_progress" && (
              <Badge className="border-indigo-300/40 bg-indigo-500/30 text-white">
                Status: Sedang Dipelajari
              </Badge>
            )}
            {status === "completed" && (
              <Badge className="border-emerald-300/40 bg-emerald-500/25 text-emerald-100">
                <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />
                Status: Sudah Selesai
              </Badge>
            )}
          </div>
        </CardContent>
      </Card>

      <div className="space-y-4">
        {lesson.sections.map((section) => (
          <Card key={section.title}>
            <CardHeader>
              <CardTitle className="text-lg">{section.title}</CardTitle>
              <CardDescription className="text-sm text-ink-secondary leading-relaxed">
                {section.explanation}
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              {section.formula && (
                <div className="rounded-xl border border-accent-100 bg-accent-50 px-4 py-3 text-sm font-semibold text-navy-900">
                  Pola: {section.formula}
                </div>
              )}

              {section.formulaTable && (
                <div className="rounded-xl border border-accent-100 bg-accent-50/60 overflow-hidden">
                  <div className="divide-y divide-accent-100/80 text-xs sm:text-sm">
                    <div className="flex flex-col sm:flex-row sm:items-center gap-1.5 sm:gap-3 px-4 py-2.5">
                      <span className="inline-flex w-24 shrink-0 font-bold text-success">
                        (+) Positif
                      </span>
                      <span className="font-medium text-navy-900">
                        {section.formulaTable.positive}
                      </span>
                    </div>
                    <div className="flex flex-col sm:flex-row sm:items-center gap-1.5 sm:gap-3 px-4 py-2.5">
                      <span className="inline-flex w-24 shrink-0 font-bold text-error">
                        (-) Negatif
                      </span>
                      <span className="font-medium text-navy-900">
                        {section.formulaTable.negative}
                      </span>
                    </div>
                    <div className="flex flex-col sm:flex-row sm:items-center gap-1.5 sm:gap-3 px-4 py-2.5">
                      <span className="inline-flex w-24 shrink-0 font-bold text-accent-700">
                        (?) Tanya
                      </span>
                      <span className="font-medium text-navy-900">
                        {section.formulaTable.interrogative}
                      </span>
                    </div>
                  </div>
                  {section.formulaTable.note && (
                    <div className="border-t border-accent-100 bg-surface/80 px-4 py-2 text-xs text-ink-secondary">
                      <strong>Catatan:</strong> {section.formulaTable.note}
                    </div>
                  )}
                </div>
              )}

              {section.comparisonTable && (
                <div className="rounded-xl border border-border overflow-hidden">
                  <div className="bg-surface-subtle px-4 py-2.5 border-b border-border">
                    <p className="font-display text-xs sm:text-sm font-bold text-navy-900">
                      {section.comparisonTable.title}
                    </p>
                  </div>
                  <div className="overflow-x-auto">
                    <table className="w-full text-left text-xs sm:text-sm border-collapse">
                      <thead>
                        <tr className="border-b border-border bg-surface-subtle/50 text-ink-secondary">
                          <th className="px-4 py-2.5 font-semibold">
                            {section.comparisonTable.columns[0]}
                          </th>
                          <th className="px-4 py-2.5 font-semibold">
                            {section.comparisonTable.columns[1]}
                          </th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-border/70">
                        {section.comparisonTable.rows.map((row) => (
                          <tr key={`${row.left}-${row.right}`}>
                            <td className="px-4 py-2.5 font-medium text-navy-900 align-top">
                              {row.left}
                            </td>
                            <td className="px-4 py-2.5 text-ink-secondary align-top">
                              {row.right}
                              {row.note && (
                                <span className="block text-[11px] text-accent-700 mt-0.5">
                                  {row.note}
                                </span>
                              )}
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                  {section.comparisonTable.note && (
                    <div className="border-t border-border bg-surface-subtle/40 px-4 py-2 text-xs text-ink-secondary">
                      <strong>Tips:</strong> {section.comparisonTable.note}
                    </div>
                  )}
                </div>
              )}

              <div className="grid gap-2.5 sm:grid-cols-2">
                {section.examples.map((ex) => (
                  <div
                    key={ex.english}
                    className="rounded-xl border border-border bg-surface-subtle/50 p-3.5 space-y-1"
                  >
                    <div className="flex items-start justify-between gap-2">
                      <p className="font-display text-sm font-semibold text-navy-900">
                        {ex.english}
                      </p>
                      {speechSupported && (
                        <button
                          type="button"
                          onClick={() => speakEnglishPhrase(ex.english)}
                          aria-label={`Dengarkan: ${ex.english}`}
                          title="Putar pengucapan"
                          className="inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-lg border border-border bg-surface text-ink-secondary hover:border-accent-200 hover:bg-accent-50 hover:text-accent-700 transition-colors cursor-pointer"
                        >
                          <Volume2 className="h-3.5 w-3.5" aria-hidden="true" />
                        </button>
                      )}
                    </div>
                    <p className="text-xs text-ink-secondary">
                      {ex.indonesian}
                    </p>
                    {ex.note && (
                      <p className="text-[11px] text-accent-700 pt-0.5">
                        Catatan: {ex.note}
                      </p>
                    )}
                  </div>
                ))}
              </div>

              {section.commonMistake && (
                <div className="rounded-xl border border-warning-border bg-warning-bg/70 p-4 space-y-1.5 text-sm">
                  <p className="font-semibold text-navy-900">
                    Jebakan Khas Penutur Indonesia
                  </p>
                  <p className="text-error text-xs">
                    Salah: <s>{section.commonMistake.wrong}</s>
                  </p>
                  <p className="text-success text-xs font-medium">
                    Benar: {section.commonMistake.correct}
                  </p>
                  <p className="text-xs text-ink-secondary leading-relaxed">
                    {section.commonMistake.reason}
                  </p>
                </div>
              )}
            </CardContent>
          </Card>
        ))}
      </div>

      {lesson.keyTakeaways && lesson.keyTakeaways.length > 0 && (
        <Card variant="subtle">
          <CardHeader className="pb-2">
            <div className="flex items-center gap-2">
              <Sparkles className="h-4 w-4 text-accent-600" aria-hidden="true" />
              <CardTitle className="text-base">
                Intisari Unit {lesson.order}
              </CardTitle>
            </div>
          </CardHeader>
          <CardContent className="pt-1">
            <ul className="space-y-1.5 text-sm text-ink-secondary">
              {lesson.keyTakeaways.map((point) => (
                <li key={point} className="flex items-start gap-2">
                  <CheckCircle2
                    className="mt-0.5 h-4 w-4 shrink-0 text-success"
                    aria-hidden="true"
                  />
                  <span>{point}</span>
                </li>
              ))}
            </ul>
          </CardContent>
        </Card>
      )}

      <Card id="latihan-unit" variant="elevated" className="scroll-mt-24">
        <CardHeader className="space-y-3">
          <div className="flex flex-wrap items-start justify-between gap-3">
            <div className="space-y-1">
              <div className="flex flex-wrap items-center gap-2">
                <CardTitle className="text-lg">
                  Latihan Bertingkat ({questions.length} Soal)
                </CardTitle>
                <Badge
                  variant={practiceSource === "ai_gemini" ? "accent" : "neutral"}
                >
                  {practiceSource === "ai_gemini" ? (
                    <>
                      <Sparkles className="h-3 w-3" aria-hidden="true" />
                      Paket Soal AI
                    </>
                  ) : (
                    "Soal Kurasi"
                  )}
                </Badge>
              </div>
              <CardDescription>
                {score.passThresholdPct > 0
                  ? `Uji pemahaman konsep, produksi kalimat, dan ketelitian Anda. Minimal skor ${score.passThresholdPct}% untuk menuntaskan unit ini. Jawaban tersimpan otomatis.`
                  : "Pilih jawaban yang paling tepat untuk mendapatkan umpan balik langsung sebelum menyelesaikan unit ini. Jawaban tersimpan otomatis."}
              </CardDescription>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <Badge variant="neutral">
                {score.answeredCount}/{score.totalCount} dijawab
              </Badge>
              {score.allAnswered && (
                <Badge variant={score.passed ? "success" : "warning"}>
                  Skor: {score.correctCount}/{score.totalCount} (
                  {score.percentage}%)
                </Badge>
              )}
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <Button
              type="button"
              variant="outline"
              size="sm"
              disabled={isGeneratingAi}
              onClick={() => handleShuffleCurated(false)}
            >
              <Shuffle className="h-3.5 w-3.5" aria-hidden="true" />
              {confirmAction === "shuffle" ? "Yakin Acak Soal?" : "Acak Soal"}
            </Button>
            <Button
              type="button"
              variant="primary"
              size="sm"
              disabled={isGeneratingAi}
              onClick={() => void handleGenerateAiPractice(false)}
            >
              {isGeneratingAi ? (
                <Loader2
                  className="h-3.5 w-3.5 animate-spin"
                  aria-hidden="true"
                />
              ) : (
                <Wand2 className="h-3.5 w-3.5" aria-hidden="true" />
              )}
              {isGeneratingAi
                ? "Membuat Soal AI..."
                : confirmAction === "ai"
                ? "Yakin Ganti Soal AI?"
                : "Buat Soal Baru (AI)"}
            </Button>
          </div>

          {confirmAction && (
            <div
              role="alert"
              className="lp-motion-enter flex flex-wrap items-center justify-between gap-2 rounded-xl border border-warning-border bg-warning-bg px-3.5 py-2.5 text-xs text-navy-900"
            >
              <span>
                Anda sudah menjawab {score.answeredCount} soal. Klik tombol yang
                sama sekali lagi untuk mengganti paket soal (jawaban saat ini
                akan direset), atau batalkan.
              </span>
              <Button
                type="button"
                size="sm"
                variant="ghost"
                onClick={() => setConfirmAction(null)}
              >
                Batal
              </Button>
            </div>
          )}

          {practiceNotice && (
            <div
              role="status"
              className="lp-motion-enter flex items-start gap-2 rounded-xl border border-accent-500/25 bg-accent-50/70 px-3.5 py-2.5 text-xs text-navy-900"
            >
              <Info
                className="mt-0.5 h-3.5 w-3.5 shrink-0 text-accent-600"
                aria-hidden="true"
              />
              <span>{practiceNotice}</span>
            </div>
          )}
        </CardHeader>

        <CardContent className="space-y-5">
          {questions.map((qc, idx) => {
            const checkType = qc.type ?? "multiple_choice";
            const stageLabel = getPracticeStageLabel(qc.stage, checkType);
            const submittedAnswer = answers[qc.id];
            const hasAnswered = isLessonCheckAnswered(qc, submittedAnswer);
            const isCorrect =
              hasAnswered && evaluateLessonCheck(qc, submittedAnswer);

            return (
              <div
                key={qc.id}
                className="rounded-xl border border-border bg-surface-subtle/40 p-4 space-y-3"
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex flex-wrap items-center gap-1.5">
                    <Badge
                      variant={
                        checkType === "fill_blank"
                          ? "accent"
                          : checkType === "error_correction"
                          ? "navy"
                          : "neutral"
                      }
                    >
                      {stageLabel}
                    </Badge>
                    {qc.isAi && <Badge variant="accent">AI</Badge>}
                  </div>
                </div>

                <p className="text-sm font-semibold text-navy-900">
                  {idx + 1}. {qc.question}
                </p>

                {checkType === "fill_blank" ? (
                  <div className="space-y-2.5">
                    <form
                      onSubmit={(event) => handleSubmitFillBlank(event, qc.id)}
                      className="flex flex-col gap-2 sm:flex-row sm:items-center"
                    >
                      <div className="flex-1">
                        <Input
                          value={draftInputs[qc.id] ?? ""}
                          onChange={(e) =>
                            setDraftInputs((prev) => ({
                              ...prev,
                              [qc.id]: e.target.value,
                            }))
                          }
                          onBlur={() => handleBlurFillBlank(qc.id)}
                          placeholder="Ketik jawaban singkat di sini..."
                          aria-label={`Jawaban soal nomor ${idx + 1}`}
                        />
                      </div>
                      <Button
                        type="submit"
                        size="md"
                        variant="primary"
                        disabled={!(draftInputs[qc.id] ?? "").trim()}
                      >
                        Periksa
                      </Button>
                    </form>

                    {qc.hint && !hasAnswered && (
                      <div>
                        <button
                          type="button"
                          onClick={() =>
                            setRevealedHints((prev) => ({
                              ...prev,
                              [qc.id]: !prev[qc.id],
                            }))
                          }
                          className="inline-flex items-center gap-1 text-xs font-medium text-accent-700 hover:text-accent-600 cursor-pointer"
                        >
                          <HelpCircle
                            className="h-3.5 w-3.5"
                            aria-hidden="true"
                          />
                          {revealedHints[qc.id]
                            ? "Sembunyikan Petunjuk"
                            : "Lihat Petunjuk"}
                        </button>
                        {revealedHints[qc.id] && (
                          <p className="mt-1 text-xs text-ink-secondary">
                            Petunjuk: {qc.hint}
                          </p>
                        )}
                      </div>
                    )}
                  </div>
                ) : (
                  <div
                    className={cn(
                      "grid gap-2",
                      (qc.options?.length ?? 0) === 4
                        ? "sm:grid-cols-2"
                        : "sm:grid-cols-3"
                    )}
                  >
                    {(qc.options ?? []).map((opt, optIdx) => {
                      const isSelected = submittedAnswer === optIdx;
                      const showCorrect =
                        hasAnswered && optIdx === qc.correctIndex;
                      const showWrong =
                        hasAnswered && isSelected && optIdx !== qc.correctIndex;

                      return (
                        <button
                          key={opt}
                          type="button"
                          onClick={() => handleSelectOption(qc.id, optIdx)}
                          className={cn(
                            "rounded-xl border px-3.5 py-2.5 text-left text-sm font-medium transition-colors cursor-pointer",
                            showCorrect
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
                )}

                {hasAnswered && (
                  <div
                    role="status"
                    className={cn(
                      "lp-motion-enter flex items-start gap-2 rounded-xl border px-3.5 py-2.5 text-xs leading-relaxed",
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
                    <div className="space-y-0.5">
                      <p>
                        <strong>
                          {isCorrect ? "Tepat!" : "Perlu diperhatikan:"}
                        </strong>{" "}
                        {qc.explanation}
                      </p>
                      {!isCorrect &&
                        checkType === "fill_blank" &&
                        qc.acceptedAnswers &&
                        qc.acceptedAnswers.length > 0 && (
                          <p className="font-semibold text-navy-900">
                            Jawaban yang diterima:{" "}
                            {qc.acceptedAnswers.join(" / ")}
                          </p>
                        )}
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </CardContent>

        <CardFooter className="flex-wrap justify-between gap-3">
          {status === "completed" ? (
            <>
              <span className="inline-flex items-center gap-2 text-sm font-medium text-success">
                <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
                Unit ini sudah tercatat selesai di progress Anda.
              </span>
              <div className="flex flex-wrap items-center gap-2">
                {score.answeredCount > 0 && (
                  <Button
                    type="button"
                    variant="outline"
                    size="sm"
                    onClick={handleResetPractice}
                  >
                    <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                    Ulangi Latihan
                  </Button>
                )}
                <Button
                  type="button"
                  variant="outline"
                  size="sm"
                  disabled={isGeneratingAi}
                  onClick={() => void handleGenerateAiPractice(true)}
                >
                  {isGeneratingAi ? (
                    <Loader2
                      className="h-3.5 w-3.5 animate-spin"
                      aria-hidden="true"
                    />
                  ) : (
                    <Wand2 className="h-3.5 w-3.5" aria-hidden="true" />
                  )}
                  Soal Baru (AI)
                </Button>
                {nextLesson ? (
                  <Link
                    href={`/learning-path/${nextLesson.id}`}
                    className="inline-flex h-10 items-center gap-2 rounded-xl bg-accent-600 px-4 text-sm font-medium text-white hover:bg-accent-700"
                  >
                    Lanjut ke Unit {nextLesson.order}
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </Link>
                ) : (
                  <Link
                    href="/learning-path"
                    className="inline-flex h-10 items-center gap-2 rounded-xl bg-navy-900 px-4 text-sm font-medium text-white hover:bg-navy-800"
                  >
                    Kembali ke Learning Path
                  </Link>
                )}
              </div>
            </>
          ) : (
            <>
              <span className="text-xs text-ink-muted">
                {!score.allAnswered
                  ? `Jawab seluruh ${score.totalCount} soal di atas sebelum menandai unit selesai.`
                  : !score.passed
                  ? `Skor Anda ${score.percentage}%. Raih minimal ${score.passThresholdPct}% untuk menuntaskan unit ini (perbaiki jawaban atau ulangi latihan).`
                  : `Luar biasa! Skor Anda ${score.percentage}% (${score.correctCount}/${score.totalCount}). Siap menandai unit selesai.`}
              </span>
              <div className="flex flex-wrap items-center gap-2">
                {score.answeredCount > 0 && (
                  <Button
                    type="button"
                    variant="outline"
                    size="sm"
                    onClick={handleResetPractice}
                  >
                    <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                    Ulangi Latihan
                  </Button>
                )}
                {score.allAnswered && !score.passed && (
                  <Button
                    type="button"
                    variant="outline"
                    size="sm"
                    disabled={isGeneratingAi}
                    onClick={() => void handleGenerateAiPractice(true)}
                  >
                    {isGeneratingAi ? (
                      <Loader2
                        className="h-3.5 w-3.5 animate-spin"
                        aria-hidden="true"
                      />
                    ) : (
                      <Wand2 className="h-3.5 w-3.5" aria-hidden="true" />
                    )}
                    Soal Baru (AI)
                  </Button>
                )}
                <Button
                  type="button"
                  variant="accent"
                  disabled={!score.passed}
                  onClick={() => onCompleteLesson(lesson)}
                >
                  <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
                  Tandai Unit Selesai
                </Button>
              </div>
            </>
          )}
        </CardFooter>
      </Card>

      {lesson.practiceMission ? (
        <Card variant="subtle">
          <CardHeader>
            <div className="flex items-center gap-2">
              <Target className="h-5 w-5 text-accent-600" aria-hidden="true" />
              <CardTitle className="text-base sm:text-lg">
                {lesson.practiceMission.title}
              </CardTitle>
            </div>
            <CardDescription>
              Terapkan materi unit ini langsung ke modul latihan aktif agar ilmu
              tidak sekadar hafalan.
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <ul className="space-y-2 text-sm text-ink-secondary">
              {lesson.practiceMission.instructions.map((step) => (
                <li key={step} className="flex items-start gap-2">
                  <CheckSquare
                    className="mt-0.5 h-4 w-4 shrink-0 text-navy-900"
                    aria-hidden="true"
                  />
                  <span>{step}</span>
                </li>
              ))}
            </ul>

            <div className="grid gap-3 sm:grid-cols-2">
              {lesson.practiceMission.linkedModules.map((mod) => (
                <Link
                  key={mod.href}
                  href={mod.href}
                  onClick={() => handleOpenMissionLink(mod.label)}
                  className="group rounded-xl border border-border bg-surface p-3.5 transition-all duration-150 hover:border-accent-300 hover:bg-accent-50/40"
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-display text-sm font-semibold text-navy-900 group-hover:text-accent-700">
                      {mod.label}
                    </span>
                    <ArrowRight
                      className="h-4 w-4 shrink-0 text-ink-muted group-hover:text-accent-600"
                      aria-hidden="true"
                    />
                  </div>
                  <p className="mt-1 text-xs text-ink-secondary">
                    {mod.description}
                  </p>
                </Link>
              ))}
            </div>
          </CardContent>
        </Card>
      ) : (
        lesson.relatedVocabularyCategory && (
          <Card variant="subtle">
            <CardContent className="flex flex-col gap-3 p-5 sm:flex-row sm:items-center sm:justify-between">
              <div className="flex items-start gap-3">
                <BookOpen
                  className="mt-0.5 h-5 w-5 shrink-0 text-accent-600"
                  aria-hidden="true"
                />
                <div>
                  <p className="font-display text-sm font-semibold text-navy-900">
                    Latih Kosakata Terkait
                  </p>
                  <p className="text-xs text-ink-secondary">
                    Perkuat materi ini dengan flashcard kategori{" "}
                    <strong>{lesson.relatedVocabularyCategory}</strong>.
                  </p>
                </div>
              </div>
              <Link
                href={`/vocabulary?category=${encodeURIComponent(
                  lesson.relatedVocabularyCategory
                )}`}
                onClick={() =>
                  handleOpenMissionLink(
                    `Review Kosakata ${lesson.relatedVocabularyCategory}`
                  )
                }
                className="inline-flex h-9 shrink-0 items-center gap-1.5 rounded-xl border border-border-strong bg-surface px-3.5 text-xs font-semibold text-navy-900 hover:bg-surface-muted"
              >
                Buka Vocabulary
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </Link>
            </CardContent>
          </Card>
        )
      )}
    </div>
  );
}
