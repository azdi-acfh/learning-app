"use client";

import Link from "next/link";
import {
  ArrowRight,
  Check,
  Flame,
  GraduationCap,
  Sparkles,
} from "lucide-react";
import { getSkillMetadata } from "@/data/curriculum";
import {
  buildLast7DaysConsistency,
  pickRecommendedFocusSkill,
} from "@/lib/progress/momentumUtils";
import type { SkillComputedStats } from "@/lib/storage/learningStorage";
import type { ToeflTrackReadinessSummary } from "@/lib/toefl/toeflIbtUtils";
import type { ActivityEntry, SkillId, StarterLevel } from "@/types/learning";
import type { ToeflSectionId } from "@/types/toefl";
import { Badge } from "@/components/ui/Badge";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/Card";
import { cn } from "@/lib/utils/cn";

export interface DailyMomentumCardProps {
  activities: ActivityEntry[];
  dailyTargetMinutes: number;
  todayKey: string;
  startingLevel: StarterLevel;
  skillStats: Record<SkillId, SkillComputedStats>;
  toeflItpSummary: ToeflTrackReadinessSummary;
  toeflIbtSummary: ToeflTrackReadinessSummary;
}

const TOEFL_SECTION_LABELS: Record<Exclude<ToeflSectionId, "overview">, string> = {
  listening: "Listening",
  structure: "Structure",
  reading: "Reading",
  speaking: "Speaking",
  writing: "Writing",
};

const TOEFL_READY_LEVELS = new Set<StarterLevel>(["B1", "B2", "C1", "C2"]);

export function DailyMomentumCard({
  activities,
  dailyTargetMinutes,
  todayKey,
  startingLevel,
  skillStats,
  toeflItpSummary,
  toeflIbtSummary,
}: DailyMomentumCardProps) {
  const consistency = buildLast7DaysConsistency(activities, dailyTargetMinutes);

  const todayActiveSkills = new Set<SkillId>(
    activities
      .filter((entry) => entry.dateKey === todayKey)
      .map((entry) => entry.skill)
  );
  const recommendation = pickRecommendedFocusSkill(
    skillStats,
    todayActiveSkills
  );
  const skillMeta = getSkillMetadata(recommendation.skillId);
  const recommendedLabel = skillMeta?.label ?? recommendation.skillId;
  const recommendedHref = skillMeta?.href ?? "/speaking";

  const showToeflRadar = TOEFL_READY_LEVELS.has(startingLevel);
  const activeToeflSummary =
    toeflIbtSummary.completedSections > toeflItpSummary.completedSections
      ? toeflIbtSummary
      : toeflItpSummary;
  const toeflTrackLabel = activeToeflSummary.track === "ibt" ? "iBT" : "ITP";
  const toeflRecommendedSection = activeToeflSummary.recommendedSection;
  const toeflRecommendedLabel = TOEFL_SECTION_LABELS[toeflRecommendedSection];

  return (
    <Card className="h-full flex flex-col">
      <CardHeader className="pb-3">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <Flame className="h-4 w-4 text-accent-600" aria-hidden="true" />
            <CardTitle className="text-base sm:text-lg">
              Momentum 7 Hari
            </CardTitle>
          </div>
          {consistency.currentStreakDays > 0 ? (
            <Badge variant="success" dot>
              {consistency.currentStreakDays} hari beruntun
            </Badge>
          ) : (
            <Badge variant="neutral">
              {consistency.activeDaysCount}/7 hari aktif
            </Badge>
          )}
        </div>
        <CardDescription className="text-xs">
          Konsistensi harian nyata &amp; radar fokus sesuai level {startingLevel}{" "}
          Anda.
        </CardDescription>
      </CardHeader>

      <CardContent className="flex-1 space-y-5 pt-1">
        {/* 7-Day Consistency Strip */}
        <div className="space-y-3">
          <div className="flex items-center justify-between text-xs">
            <span className="font-medium text-ink-secondary">
              7 Hari Terakhir
            </span>
            <span className="font-semibold text-navy-900 tabular-nums">
              {consistency.totalMinutes} mnt total
            </span>
          </div>

          <div className="grid grid-cols-7 gap-1.5">
            {consistency.days.map((day) => {
              const hasMinutes = day.minutes > 0;
              return (
                <div
                  key={day.dateKey}
                  className="flex flex-col items-center gap-1.5"
                  title={`${day.dayLabel} (${day.dateKey}): ${day.minutes} menit`}
                >
                  <div
                    className={cn(
                      "flex h-8 w-8 items-center justify-center rounded-full transition-colors",
                      day.reachedTarget
                        ? "bg-success text-white"
                        : hasMinutes
                        ? "border border-accent-500 bg-accent-50 text-accent-700"
                        : "border border-dashed border-border-strong bg-surface-subtle/60",
                      day.isToday && "ring-2 ring-accent-500/30 ring-offset-1"
                    )}
                    aria-label={`${day.dayLabel}: ${day.minutes} menit`}
                  >
                    {day.reachedTarget ? (
                      <Check
                        className="h-3.5 w-3.5 stroke-[2.5]"
                        aria-hidden="true"
                      />
                    ) : hasMinutes ? (
                      <span
                        className="h-2 w-2 rounded-full bg-accent-600"
                        aria-hidden="true"
                      />
                    ) : null}
                  </div>

                  <span
                    className={cn(
                      "text-[11px]",
                      day.isToday
                        ? "font-bold text-navy-900"
                        : "font-medium text-ink-muted"
                    )}
                  >
                    {day.dayLabel}
                  </span>

                  <span
                    className={cn(
                      "text-[10px] tabular-nums",
                      hasMinutes
                        ? "font-semibold text-navy-900"
                        : "text-ink-muted/70"
                    )}
                  >
                    {day.minutes}m
                  </span>
                </div>
              );
            })}
          </div>
        </div>

        {/* CEFR-Adaptive Focus Radar Box */}
        <div className="border-t border-border/70 pt-4">
          {showToeflRadar ? (
            <div className="rounded-xl border border-border bg-surface-subtle/45 p-4 space-y-3">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="inline-flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-wider text-ink-muted">
                  <GraduationCap
                    className="h-3.5 w-3.5 text-accent-600"
                    aria-hidden="true"
                  />
                  Radar Kesiapan TOEFL ({toeflTrackLabel})
                </span>
                <Badge
                  variant={
                    activeToeflSummary.averageBestPct !== null
                      ? "accent"
                      : "navy"
                  }
                >
                  {activeToeflSummary.averageBestPct !== null
                    ? `Rata-rata ${activeToeflSummary.averageBestPct}%`
                    : `Level ${startingLevel} Siap Uji`}
                </Badge>
              </div>

              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <h3 className="font-display text-base font-bold text-navy-900">
                  {activeToeflSummary.readinessLabel}
                </h3>
                <span className="rounded-full bg-surface px-2 py-0.5 text-[11px] font-medium text-ink-secondary border border-border tabular-nums">
                  ITP {toeflItpSummary.completedSections}/
                  {toeflItpSummary.totalSections} · iBT{" "}
                  {toeflIbtSummary.completedSections}/
                  {toeflIbtSummary.totalSections}
                </span>
              </div>

              <p className="text-xs leading-relaxed text-ink-secondary">
                {activeToeflSummary.advice}
              </p>

              <Link
                href={`/toefl?track=${activeToeflSummary.track}&section=${toeflRecommendedSection}`}
                className="inline-flex h-9 w-full items-center justify-center gap-1.5 rounded-xl bg-navy-900 dark:bg-accent-600 px-4 text-xs font-semibold text-white transition-colors hover:bg-navy-800 dark:hover:bg-accent-500"
              >
                Uji Section Prioritas ({toeflRecommendedLabel})
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </Link>
            </div>
          ) : (
            <div className="rounded-xl border border-border bg-surface-subtle/45 p-4 space-y-3">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="inline-flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-wider text-ink-muted">
                  <Sparkles
                    className="h-3.5 w-3.5 text-accent-600"
                    aria-hidden="true"
                  />
                  Fokus Fondasi ({startingLevel})
                </span>
                <Badge variant={recommendation.isPriority ? "accent" : "navy"}>
                  {recommendation.isPriority
                    ? "Skill Prioritas"
                    : "Fondasi Bahasa"}
                </Badge>
              </div>

              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <h3 className="font-display text-base font-bold text-navy-900">
                  {recommendedLabel}
                </h3>
                <span className="rounded-full bg-surface px-2 py-0.5 text-[11px] font-medium text-ink-secondary border border-border tabular-nums">
                  {recommendation.totalMinutes} mnt tercatat
                </span>
              </div>

              <p className="text-xs leading-relaxed text-ink-secondary">
                {recommendation.reason}
              </p>

              <Link
                href={recommendedHref}
                className="inline-flex h-9 w-full items-center justify-center gap-1.5 rounded-xl bg-navy-900 dark:bg-accent-600 px-4 text-xs font-semibold text-white transition-colors hover:bg-navy-800 dark:hover:bg-accent-500"
              >
                Mulai Latihan {recommendedLabel}
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </Link>
            </div>
          )}
        </div>
      </CardContent>

      <CardFooter className="mt-auto py-3 justify-between">
        <span className="text-xs text-ink-muted">
          {consistency.activeDaysCount}/7 hari aktif minggu ini
        </span>
        <Link
          href="/learning-path"
          className="inline-flex items-center gap-1 text-xs font-semibold text-accent-700 hover:text-accent-600"
        >
          Lihat Kurikulum Pare
          <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
        </Link>
      </CardFooter>
    </Card>
  );
}
