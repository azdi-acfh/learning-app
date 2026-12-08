"use client";

import { useRouter } from "next/navigation";
import { AlertTriangle, BookOpen, CheckCircle2, Clock } from "lucide-react";
import { DAILY_PLAN_TEMPLATE } from "@/data/curriculum";
import { STARTER_LESSONS } from "@/data/lessons/starterLessons";
import { useLearningProgress } from "@/hooks/useLearningProgress";
import { getLessonStatus } from "@/lib/storage/learningStorage";
import { DailyPlanCard } from "@/components/dashboard/DailyPlanCard";
import { LearningPathPreview } from "@/components/dashboard/LearningPathPreview";
import { OnboardingEmptyState } from "@/components/dashboard/OnboardingEmptyState";
import { RecentActivityCard } from "@/components/dashboard/RecentActivityCard";
import { SkillProgressCard } from "@/components/dashboard/SkillProgressCard";
import { WelcomeHero } from "@/components/dashboard/WelcomeHero";
import { Card, CardContent } from "@/components/ui/Card";

export function DashboardClient() {
  const router = useRouter();
  const {
    state,
    isHydrated,
    recoveredFromInvalidData,
    storageError,
    todayMinutes,
    todayCompletedPlanIds,
    skillStats,
    masteredVocabCount,
    completeOnboarding,
    setDailyTarget,
    logDailyPlanStep,
    undoActivity,
    resetProgress,
  } = useLearningProgress();

  if (!isHydrated) {
    return (
      <div className="space-y-6" aria-busy="true" aria-label="Memuat dashboard">
        <div className="h-44 animate-pulse rounded-2xl bg-surface-subtle border border-border" />
        <div className="grid gap-4 sm:grid-cols-3">
          <div className="h-24 animate-pulse rounded-2xl bg-surface-subtle border border-border" />
          <div className="h-24 animate-pulse rounded-2xl bg-surface-subtle border border-border" />
          <div className="h-24 animate-pulse rounded-2xl bg-surface-subtle border border-border" />
        </div>
        <div className="h-72 animate-pulse rounded-2xl bg-surface-subtle border border-border" />
      </div>
    );
  }

  const recommendedNextStep =
    DAILY_PLAN_TEMPLATE.find((item) => !todayCompletedPlanIds.has(item.id)) ??
    DAILY_PLAN_TEMPLATE[0];

  const activeOrNextLesson =
    STARTER_LESSONS.find(
      (lesson) => getLessonStatus(lesson, state) === "in_progress"
    ) ??
    STARTER_LESSONS.find(
      (lesson) => getLessonStatus(lesson, state) === "available"
    );

  const handleContinueLearning = () => {
    if (activeOrNextLesson) {
      router.push(`/learning-path/${activeOrNextLesson.id}`);
      return;
    }

    router.push("/learning-path");
  };

  return (
    <div className="space-y-6">
      {recoveredFromInvalidData && (
        <div
          role="status"
          className="flex items-start gap-2.5 rounded-xl border border-warning-border bg-warning-bg px-4 py-3 text-sm text-navy-900"
        >
          <AlertTriangle
            className="mt-0.5 h-4 w-4 shrink-0 text-warning"
            aria-hidden="true"
          />
          <p>
            Format data penyimpanan lokal sebelumnya tidak cocok atau rusak,
            sehingga LingoPath memulihkan profil awal dengan aman.
          </p>
        </div>
      )}

      {storageError && (
        <div
          role="alert"
          className="flex items-start gap-2.5 rounded-xl border border-error-border bg-error-bg px-4 py-3 text-sm text-error"
        >
          <AlertTriangle
            className="mt-0.5 h-4 w-4 shrink-0"
            aria-hidden="true"
          />
          <p>{storageError}</p>
        </div>
      )}

      {!state.profile.onboardingCompleted ? (
        <OnboardingEmptyState onComplete={completeOnboarding} />
      ) : (
        <div className="space-y-6">
          <WelcomeHero
            profile={state.profile}
            todayMinutes={todayMinutes}
            completedLessonsCount={state.completedLessonIds.length}
            recommendedNextStep={recommendedNextStep}
            onContinueLearning={handleContinueLearning}
          />

          <section
            aria-label="Ringkasan progress nyata"
            className="grid gap-4 sm:grid-cols-3"
          >
            <Card>
              <CardContent className="flex items-center gap-3.5 p-5">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-accent-50 text-accent-700">
                  <Clock className="h-5 w-5" aria-hidden="true" />
                </div>
                <div>
                  <p className="text-xs font-medium text-ink-muted">
                    Belajar Hari Ini
                  </p>
                  <p className="font-display text-lg font-bold text-navy-900 tabular-nums">
                    {todayMinutes} / {state.profile.dailyTargetMinutes} menit
                  </p>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="flex items-center gap-3.5 p-5">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-success-bg text-success">
                  <CheckCircle2 className="h-5 w-5" aria-hidden="true" />
                </div>
                <div>
                  <p className="text-xs font-medium text-ink-muted">
                    Lesson Selesai
                  </p>
                  <p className="font-display text-lg font-bold text-navy-900 tabular-nums">
                    {state.completedLessonIds.length} / {STARTER_LESSONS.length}{" "}
                    lesson
                  </p>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="flex items-center gap-3.5 p-5">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-navy-100 text-navy-900">
                  <BookOpen className="h-5 w-5" aria-hidden="true" />
                </div>
                <div>
                  <p className="text-xs font-medium text-ink-muted">
                    Kosakata Dikuasai
                  </p>
                  <p className="font-display text-lg font-bold text-navy-900 tabular-nums">
                    {masteredVocabCount} kata
                  </p>
                </div>
              </CardContent>
            </Card>
          </section>

          <DailyPlanCard
            dailyTargetMinutes={state.profile.dailyTargetMinutes}
            todayMinutes={todayMinutes}
            completedPlanIds={todayCompletedPlanIds}
            onChangeTargetMinutes={setDailyTarget}
            onLogPlanItem={logDailyPlanStep}
          />

          <div className="grid gap-6 lg:grid-cols-2">
            <SkillProgressCard skillStats={skillStats} />
            <LearningPathPreview
              startingLevel={state.profile.startingLevel}
              completedLessonIds={state.completedLessonIds}
              inProgressLessonIds={state.inProgressLessonIds}
            />
          </div>

          <RecentActivityCard
            activities={state.activities}
            onUndoActivity={undoActivity}
            onResetAllProgress={resetProgress}
          />
        </div>
      )}
    </div>
  );
}
