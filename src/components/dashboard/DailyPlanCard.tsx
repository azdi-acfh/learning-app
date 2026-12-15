"use client";

import Link from "next/link";
import { ArrowRight, Check } from "lucide-react";
import { motion } from "motion/react";
import type { DailyPlanTemplateItem, SkillId } from "@/types/learning";
import { DAILY_PLAN_TEMPLATE } from "@/data/curriculum";
import type { TodaySkillBreakdown } from "@/lib/storage/learningStorage";
import { SPRING_SMOOTH } from "@/lib/ui/motionPresets";
import { NavIcon } from "@/components/layout/NavIcon";
import { Badge } from "@/components/ui/Badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/Card";
import { cn } from "@/lib/utils/cn";

export interface DailyPlanCardProps {
  dailyTargetMinutes: number;
  todayMinutes: number;
  planItems?: readonly DailyPlanTemplateItem[];
  todaySkillBreakdown?: Partial<Record<SkillId, TodaySkillBreakdown>>;
}

export function DailyPlanCard({
  dailyTargetMinutes,
  todayMinutes,
  planItems = DAILY_PLAN_TEMPLATE,
  todaySkillBreakdown = {},
}: DailyPlanCardProps) {
  const completedCount = planItems.filter((item) => {
    const recordedMinutes = todaySkillBreakdown[item.skill]?.totalMinutes ?? 0;
    return recordedMinutes >= item.defaultMinutes;
  }).length;

  const targetReached = todayMinutes >= dailyTargetMinutes;
  const progressPct = Math.min(
    100,
    Math.round((todayMinutes / Math.max(1, dailyTargetMinutes)) * 100)
  );

  return (
    <Card id="daily-plan" className="h-full flex flex-col scroll-mt-24">
      <CardHeader className="pb-3 space-y-2.5">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <CardTitle className="text-base sm:text-lg">
              Rutinitas Hari Ini
            </CardTitle>
            <p className="text-xs text-ink-muted mt-0.5">
              Terisi otomatis saat Anda menyelesaikan latihan di tiap modul.
            </p>
          </div>
          <Badge variant={targetReached ? "success" : "accent"} dot>
            {targetReached
              ? "Target Tercapai"
              : `${completedCount}/${planItems.length} selesai`}
          </Badge>
        </div>

        <div
          className="h-1.5 w-full overflow-hidden rounded-full bg-surface-subtle"
          role="progressbar"
          aria-valuenow={todayMinutes}
          aria-valuemin={0}
          aria-valuemax={dailyTargetMinutes}
          aria-label="Progres rutinitas harian"
        >
          <motion.div
            initial={false}
            animate={{ scaleX: progressPct / 100 }}
            transition={SPRING_SMOOTH}
            className={cn(
              "h-full w-full origin-left rounded-full transition-colors duration-300",
              targetReached ? "bg-success" : "bg-accent-600"
            )}
          />
        </div>
      </CardHeader>

      <CardContent className="pt-1">
        <ul className="divide-y divide-border/70">
          {planItems.map((item) => {
            const recordedMinutes =
              todaySkillBreakdown[item.skill]?.totalMinutes ?? 0;
            const isCompleted = recordedMinutes >= item.defaultMinutes;
            const isPartial = recordedMinutes > 0 && !isCompleted;

            return (
              <li
                key={item.id}
                className="flex items-center justify-between gap-3 py-3 first:pt-1 last:pb-1 rounded-xl px-2 -mx-2 transition-colors duration-150 hover:bg-surface-subtle/50"
              >
                <div className="flex items-center gap-3 min-w-0">
                  {/* Automatic module status icon */}
                  <span
                    aria-hidden="true"
                    className={cn(
                      "flex h-8 w-8 shrink-0 items-center justify-center rounded-xl border transition-colors",
                      isCompleted
                        ? "border-success bg-success text-white"
                        : isPartial
                        ? "border-accent-200 bg-accent-50 text-accent-700"
                        : "border-border bg-surface-subtle text-ink-secondary"
                    )}
                  >
                    {isCompleted ? (
                      <Check className="h-4 w-4 stroke-[2.5]" />
                    ) : (
                      <NavIcon name={item.skill} className="h-4 w-4" />
                    )}
                  </span>

                  <div className="min-w-0">
                    <p
                      className={cn(
                        "font-display text-sm font-semibold truncate",
                        isCompleted ? "text-ink-secondary" : "text-navy-900"
                      )}
                    >
                      {item.title}
                    </p>
                    <p className="text-xs tabular-nums">
                      {isCompleted ? (
                        <span className="font-medium text-success">
                          {recordedMinutes} mnt selesai
                        </span>
                      ) : isPartial ? (
                        <span className="font-medium text-accent-700">
                          {recordedMinutes} / {item.defaultMinutes} mnt
                        </span>
                      ) : (
                        <span className="text-ink-muted">
                          Target {item.defaultMinutes} mnt
                        </span>
                      )}
                    </p>
                  </div>
                </div>

                <Link
                  href={item.href}
                  className={cn(
                    "inline-flex h-8 shrink-0 items-center gap-1.5 rounded-lg px-3 text-xs font-semibold transition-all duration-150 ease-out active:scale-[0.97]",
                    isCompleted
                      ? "text-ink-muted hover:bg-surface-subtle hover:text-navy-900"
                      : isPartial
                      ? "border border-accent-200 bg-accent-50 text-accent-700 hover:bg-accent-100"
                      : "border border-border bg-surface text-navy-900 hover:border-navy-900 hover:bg-navy-900 hover:text-white"
                  )}
                >
                  {isCompleted ? "Ulangi" : isPartial ? "Lanjut" : "Mulai"}
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </Link>
              </li>
            );
          })}
        </ul>
      </CardContent>
    </Card>
  );
}
