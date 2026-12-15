"use client";

import * as React from "react";
import { useRouter } from "next/navigation";
import { AlertTriangle } from "lucide-react";
import { DAILY_PLAN_TEMPLATE } from "@/data/curriculum";
import { STARTER_LESSONS } from "@/data/lessons/starterLessons";
import { useLearningProgress } from "@/hooks/useLearningProgress";
import {
  buildScaledDailyPlan,
  getNextRecommendedLesson,
} from "@/lib/storage/learningStorage";
import { computeToeflTrackReadinessSummary } from "@/lib/toefl/toeflIbtUtils";
import { computeToeflOverviewStats } from "@/lib/toefl/toeflReadingUtils";
import { DailyMomentumCard } from "@/components/dashboard/DailyMomentumCard";
import { DailyPlanCard } from "@/components/dashboard/DailyPlanCard";
import { DashboardRecentCard } from "@/components/dashboard/DashboardRecentCard";
import { DashboardResetModal } from "@/components/dashboard/DashboardResetModal";
import { OnboardingEmptyState } from "@/components/dashboard/OnboardingEmptyState";
import { WelcomeHero } from "@/components/dashboard/WelcomeHero";
import { SkillBalanceChart } from "@/components/progress/SkillBalanceChart";

export function DashboardClient() {
  const router = useRouter();
  const {
    state,
    isHydrated,
    recoveredFromInvalidData,
    storageError,
    todayKey,
    todayMinutes,
    todaySkillBreakdown,
    skillStats,
    masteredVocabCount,
    learningVocabCount,
    completeOnboarding,
    setDailyTarget,
    setStartingLevel,
    undoActivity,
    resetTodayProgress,
    resetProgress,
  } = useLearningProgress();
  const [isResetModalOpen, setIsResetModalOpen] = React.useState(false);

  const scaledDailyPlan = React.useMemo(
    () =>
      buildScaledDailyPlan(
        DAILY_PLAN_TEMPLATE,
        state.profile.dailyTargetMinutes
      ),
    [state.profile.dailyTargetMinutes]
  );

  if (!isHydrated) {
    return (
      <div className="space-y-5" aria-busy="true" aria-label="Memuat dashboard">
        <div className="h-44 animate-pulse rounded-2xl bg-surface-subtle border border-border" />
        <div className="grid gap-5 lg:grid-cols-12">
          <div className="lg:col-span-7 h-80 animate-pulse rounded-2xl bg-surface-subtle border border-border" />
          <div className="lg:col-span-5 h-80 animate-pulse rounded-2xl bg-surface-subtle border border-border" />
        </div>
      </div>
    );
  }

  const activeOrNextLesson = getNextRecommendedLesson(STARTER_LESSONS, state);
  const hasTodayActivities = state.activities.some(
    (entry) => entry.dateKey === todayKey
  );
  const toeflItpSummary = computeToeflTrackReadinessSummary(
    computeToeflOverviewStats(state.quizAttempts, "itp"),
    "itp"
  );
  const toeflIbtSummary = computeToeflTrackReadinessSummary(
    computeToeflOverviewStats(state.quizAttempts, "ibt"),
    "ibt"
  );
  const primaryToeflSummary =
    toeflIbtSummary.completedSections > toeflItpSummary.completedSections
      ? toeflIbtSummary
      : toeflItpSummary;

  const handleContinueLearning = () => {
    if (activeOrNextLesson) {
      router.push(`/learning-path/${activeOrNextLesson.id}`);
      return;
    }

    router.push("/learning-path");
  };

  return (
    <div className="space-y-5">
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
        <div className="space-y-5">
          {/* Row 1: Editorial Navy Hero + 4-Metric Strip */}
          <WelcomeHero
            profile={state.profile}
            todayMinutes={todayMinutes}
            completedLessonsCount={state.completedLessonIds.length}
            totalLessonsCount={STARTER_LESSONS.length}
            masteredVocabCount={masteredVocabCount}
            learningVocabCount={learningVocabCount}
            nextLessonTitle={
              activeOrNextLesson
                ? `${activeOrNextLesson.order}. ${activeOrNextLesson.title} (${activeOrNextLesson.level})`
                : undefined
            }
            toeflSummary={primaryToeflSummary}
            onChangeTargetMinutes={setDailyTarget}
            onChangeStartingLevel={setStartingLevel}
            onOpenResetModal={() => setIsResetModalOpen(true)}
            onContinueLearning={handleContinueLearning}
          />

          <DashboardResetModal
            isOpen={isResetModalOpen}
            hasTodayActivities={hasTodayActivities}
            todayMinutes={todayMinutes}
            completedLessonsCount={state.completedLessonIds.length}
            state={state}
            onClose={() => setIsResetModalOpen(false)}
            onResetToday={resetTodayProgress}
            onResetAll={resetProgress}
          />

          {/* Row 2: Daily Routine + 7-Day Momentum & Adaptive Focus Radar */}
          <div className="grid gap-5 lg:grid-cols-12 items-stretch">
            <div className="lg:col-span-7">
              <DailyPlanCard
                dailyTargetMinutes={state.profile.dailyTargetMinutes}
                todayMinutes={todayMinutes}
                planItems={scaledDailyPlan}
                todaySkillBreakdown={todaySkillBreakdown}
              />
            </div>

            <div className="lg:col-span-5">
              <DailyMomentumCard
                activities={state.activities}
                dailyTargetMinutes={state.profile.dailyTargetMinutes}
                todayKey={todayKey}
                startingLevel={state.profile.startingLevel}
                skillStats={skillStats}
                toeflItpSummary={toeflItpSummary}
                toeflIbtSummary={toeflIbtSummary}
              />
            </div>
          </div>

          {/* Row 3: Compact 7-Skill Distribution Chart + Unified Recent Quiz & Activity Card */}
          <div className="grid gap-5 lg:grid-cols-12 items-stretch">
            <div className="lg:col-span-7">
              <SkillBalanceChart
                skillStats={skillStats}
                referenceMinutes={Math.max(
                  30,
                  state.profile.dailyTargetMinutes
                )}
                title="Distribusi 7 Keterampilan"
                description="Rekap durasi dan sesi latihan nyata di semua modul."
                badgeLabel="Semua Waktu"
                showQuizCount
                showBreakdownGrid={false}
                className="h-full"
              />
            </div>

            <div className="lg:col-span-5">
              <DashboardRecentCard
                state={state}
                todayKey={todayKey}
                onUndoActivity={undoActivity}
              />
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
