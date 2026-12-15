"use client";

import * as React from "react";
import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { SKILL_CATALOG } from "@/data/curriculum";
import {
  SKILL_SHORT_LABELS,
  computeSkillChartScaleMax,
  summarizeSkillChartStats,
} from "@/lib/progress/skillChartUtils";
import type { SkillComputedStats } from "@/lib/storage/learningStorage";
import type { SkillId } from "@/types/learning";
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

export interface SkillBalanceChartProps {
  skillStats: Record<SkillId, SkillComputedStats>;
  referenceMinutes?: number;
  title?: string;
  description?: string;
  badgeLabel?: string;
  showQuizCount?: boolean;
  showBreakdownGrid?: boolean;
  footerHref?: string;
  footerLabel?: string;
  className?: string;
}

const BAR_SVG_WIDTH = 420;
const BAR_SVG_HEIGHT = 178;
const BAR_TOP_PAD = 20;
const BAR_BOTTOM_Y = 142;
const BAR_LEFT_PAD = 24;
const BAR_RIGHT_PAD = 16;

export function SkillBalanceChart({
  skillStats,
  referenceMinutes = 30,
  title = "Distribusi 7 Keterampilan",
  description = "Durasi latihan nyata per skill.",
  badgeLabel = "Data Nyata",
  showQuizCount = false,
  showBreakdownGrid = true,
  footerHref,
  footerLabel,
  className,
}: SkillBalanceChartProps) {
  const [inspectedSkillId, setInspectedSkillId] =
    React.useState<SkillId | null>(null);
  const uid = React.useId().replace(/:/g, "");

  const summary = summarizeSkillChartStats(skillStats);
  const minutesList = SKILL_CATALOG.map(
    (skill) => skillStats[skill.id].totalMinutes
  );
  const scaleMax = computeSkillChartScaleMax(minutesList, referenceMinutes);

  const inspectedSkill = inspectedSkillId
    ? SKILL_CATALOG.find((s) => s.id === inspectedSkillId) ?? null
    : null;
  const inspectedStats = inspectedSkill ? skillStats[inspectedSkill.id] : null;
  const topSkill = summary.topSkillId
    ? SKILL_CATALOG.find((s) => s.id === summary.topSkillId) ?? null
    : null;

  const plotHeight = BAR_BOTTOM_Y - BAR_TOP_PAD;
  const plotWidth = BAR_SVG_WIDTH - BAR_LEFT_PAD - BAR_RIGHT_PAD;
  const colWidth = plotWidth / SKILL_CATALOG.length;
  const barWidth = Math.min(26, colWidth * 0.52);

  const targetRatio = Math.min(1, referenceMinutes / scaleMax);
  const targetY = BAR_BOTTOM_Y - targetRatio * plotHeight;

  return (
    <Card className={cn("flex flex-col", className)}>
      <CardHeader className="pb-3 space-y-2">
        <div className="flex flex-wrap items-start justify-between gap-2">
          <div className="space-y-0.5 min-w-0">
            <div className="flex flex-wrap items-center gap-2">
              <CardTitle className="text-base sm:text-lg">{title}</CardTitle>
              <Badge variant="navy">{badgeLabel}</Badge>
            </div>
            <CardDescription className="text-xs">{description}</CardDescription>
          </div>

          <span className="text-xs font-semibold text-navy-900 tabular-nums shrink-0">
            {summary.totalMinutes} mnt • {summary.totalSessions} sesi
          </span>
        </div>

        <div className="flex flex-wrap items-center gap-3 text-[11px] text-ink-muted">
          <span className="inline-flex items-center gap-1.5">
            <span
              className="h-2 w-2 rounded-full bg-accent-600"
              aria-hidden="true"
            />
            Prioritas
          </span>
          <span className="inline-flex items-center gap-1.5">
            <span
              className="h-2 w-2 rounded-full bg-navy-900"
              aria-hidden="true"
            />
            Fondasi
          </span>
          <span className="inline-flex items-center gap-1.5">
            <span
              className="w-3 border-t border-dashed border-accent-600"
              aria-hidden="true"
            />
            Patokan {referenceMinutes}m
          </span>
        </div>
      </CardHeader>

      <CardContent className="flex-1 space-y-3 pt-1">
        {/* Clean live inspection strip */}
        <div
          aria-live="polite"
          className="flex flex-wrap items-center justify-between gap-2 rounded-xl bg-surface-subtle/60 px-3 py-2 text-xs"
        >
          {inspectedSkill && inspectedStats ? (
            <>
              <div className="flex items-center gap-2 min-w-0">
                <span
                  className={cn(
                    "h-2 w-2 shrink-0 rounded-full",
                    inspectedSkill.priority === "primary"
                      ? "bg-accent-600"
                      : "bg-navy-900"
                  )}
                  aria-hidden="true"
                />
                <span className="font-semibold text-navy-900 truncate">
                  {inspectedSkill.label}
                </span>
                <span className="text-ink-secondary tabular-nums">
                  {inspectedStats.totalMinutes}m • {inspectedStats.sessionsCount}{" "}
                  sesi • {inspectedStats.quizCount} kuis
                </span>
              </div>
              <Link
                href={inspectedSkill.href}
                className="inline-flex items-center gap-0.5 font-semibold text-accent-700 hover:text-accent-600 shrink-0"
              >
                Latih
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </Link>
            </>
          ) : (
            <>
              <span className="text-ink-secondary">
                {topSkill
                  ? `Teraktif: ${topSkill.label} (${skillStats[topSkill.id].totalMinutes}m) • ${summary.activeSkillCount}/7 skill aktif`
                  : "Belum ada aktivitas latihan tercatat"}
              </span>
              <span className="text-[11px] text-ink-muted">
                Ketuk / arahkan ke batang
              </span>
            </>
          )}
        </div>

        <div className="w-full">
          <svg
            viewBox={`0 0 ${BAR_SVG_WIDTH} ${BAR_SVG_HEIGHT}`}
            role="img"
            aria-label="Grafik batang durasi belajar untuk 7 keterampilan bahasa Inggris"
            className="w-full h-auto overflow-visible select-none"
          >
            <defs>
              <linearGradient
                id={`grad-primary-${uid}`}
                x1="0"
                y1="0"
                x2="0"
                y2="1"
              >
                <stop offset="0%" stopColor="#6366f1" />
                <stop offset="100%" stopColor="#4338ca" />
              </linearGradient>
              <linearGradient
                id={`grad-supporting-${uid}`}
                x1="0"
                y1="0"
                x2="0"
                y2="1"
              >
                <stop offset="0%" stopColor="#3b5998" />
                <stop offset="100%" stopColor="var(--lp-navy-900)" />
              </linearGradient>
            </defs>

            {[0, 0.5, 1].map((ratio) => {
              const y = BAR_BOTTOM_Y - ratio * plotHeight;
              const val = Math.round(ratio * scaleMax);
              return (
                <g key={ratio}>
                  <line
                    x1={BAR_LEFT_PAD}
                    y1={y}
                    x2={BAR_SVG_WIDTH - BAR_RIGHT_PAD}
                    y2={y}
                    stroke={ratio === 0 ? "var(--lp-border-strong)" : "var(--lp-border)"}
                    strokeWidth={ratio === 0 ? 1.2 : 1}
                  />
                  <text
                    x={BAR_LEFT_PAD - 6}
                    y={y + 3}
                    textAnchor="end"
                    className="fill-ink-muted text-[9px] font-medium tabular-nums"
                  >
                    {val}
                  </text>
                </g>
              );
            })}

            <line
              x1={BAR_LEFT_PAD}
              y1={targetY}
              x2={BAR_SVG_WIDTH - BAR_RIGHT_PAD}
              y2={targetY}
              stroke="#6366f1"
              strokeWidth="1.2"
              strokeDasharray="4 3"
              opacity="0.6"
            />

            {SKILL_CATALOG.map((skill, idx) => {
              const stats = skillStats[skill.id];
              const isPrimary = skill.priority === "primary";
              const isInspected = inspectedSkillId === skill.id;
              const centerX = BAR_LEFT_PAD + colWidth * (idx + 0.5);
              const barX = centerX - barWidth / 2;

              const valueHeight =
                stats.totalMinutes > 0
                  ? Math.max(
                      8,
                      (Math.min(stats.totalMinutes, scaleMax) / scaleMax) *
                        plotHeight
                    )
                  : 0;
              const barY = BAR_BOTTOM_Y - valueHeight;
              const ghostHeight = Math.max(12, targetRatio * plotHeight);
              const ghostY = BAR_BOTTOM_Y - ghostHeight;

              return (
                <g
                  key={skill.id}
                  tabIndex={0}
                  role="button"
                  aria-label={`${skill.label}: ${stats.totalMinutes} menit, ${stats.sessionsCount} sesi`}
                  className="cursor-pointer outline-none"
                  onMouseEnter={() => setInspectedSkillId(skill.id)}
                  onFocus={() => setInspectedSkillId(skill.id)}
                  onClick={() =>
                    setInspectedSkillId((prev) =>
                      prev === skill.id ? null : skill.id
                    )
                  }
                  onKeyDown={(e) => {
                    if (e.key === "Enter" || e.key === " ") {
                      e.preventDefault();
                      setInspectedSkillId(skill.id);
                    }
                  }}
                >
                  <rect
                    x={centerX - colWidth / 2 + 2}
                    y={BAR_TOP_PAD - 6}
                    width={colWidth - 4}
                    height={plotHeight + 38}
                    rx="8"
                    fill={isInspected ? "var(--lp-accent-50)" : "transparent"}
                    opacity={isInspected ? 0.75 : 0}
                  />

                  {stats.totalMinutes === 0 ? (
                    <rect
                      x={barX}
                      y={ghostY}
                      width={barWidth}
                      height={ghostHeight}
                      rx="6"
                      fill="var(--lp-surface-subtle)"
                      stroke={isInspected ? "var(--lp-accent-500)" : "var(--lp-border-strong)"}
                      strokeWidth={isInspected ? 1.4 : 1}
                      strokeDasharray="3 3"
                    />
                  ) : (
                    <>
                      <rect
                        x={barX}
                        y={barY}
                        width={barWidth}
                        height={valueHeight}
                        rx="6"
                        fill={
                          isPrimary
                            ? `url(#grad-primary-${uid})`
                            : `url(#grad-supporting-${uid})`
                        }
                        className="transition-all duration-300"
                      />
                      <text
                        x={centerX}
                        y={barY - 5}
                        textAnchor="middle"
                        className={cn(
                          "text-[9.5px] font-bold tabular-nums",
                          isPrimary ? "fill-accent-700" : "fill-navy-900"
                        )}
                      >
                        {stats.totalMinutes}m
                      </text>
                    </>
                  )}

                  <text
                    x={centerX}
                    y={BAR_BOTTOM_Y + 14}
                    textAnchor="middle"
                    className={cn(
                      "text-[10px] font-medium transition-colors",
                      isInspected || stats.totalMinutes > 0
                        ? "fill-navy-900 font-semibold"
                        : "fill-ink-secondary"
                    )}
                  >
                    {SKILL_SHORT_LABELS[skill.id]}
                  </text>

                  {isPrimary && (
                    <circle
                      cx={centerX}
                      cy={BAR_BOTTOM_Y + 23}
                      r="2"
                      fill="#4f46e5"
                    />
                  )}
                </g>
              );
            })}
          </svg>
        </div>

        {showBreakdownGrid && (
          <div className="grid gap-2 sm:grid-cols-2 pt-1">
            {SKILL_CATALOG.map((skill) => {
              const stats = skillStats[skill.id];
              const isPrimary = skill.priority === "primary";
              const hasActivity =
                stats.sessionsCount > 0 ||
                stats.quizCount > 0 ||
                stats.totalMinutes > 0;
              const fillPct = Math.min(
                100,
                Math.round(
                  (stats.totalMinutes / Math.max(1, referenceMinutes)) * 100
                )
              );
              const isInspected = inspectedSkillId === skill.id;

              return (
                <Link
                  key={skill.id}
                  href={skill.href}
                  onMouseEnter={() => setInspectedSkillId(skill.id)}
                  onMouseLeave={() => setInspectedSkillId(null)}
                  onFocus={() => setInspectedSkillId(skill.id)}
                  onBlur={() => setInspectedSkillId(null)}
                  className={cn(
                    "group rounded-xl border px-3 py-2 transition-all duration-150 space-y-1.5",
                    isInspected
                      ? "border-accent-500/50 bg-accent-50/40 lp-shadow-xs"
                      : "border-border bg-surface-subtle/35 hover:border-border-strong hover:bg-surface"
                  )}
                >
                  <div className="flex items-center justify-between gap-2">
                    <div className="flex items-center gap-1.5 min-w-0">
                      <span
                        className={cn(
                          "h-2 w-2 shrink-0 rounded-full",
                          isPrimary ? "bg-accent-600" : "bg-navy-900"
                        )}
                        aria-hidden="true"
                      />
                      <span className="font-display text-xs font-semibold text-navy-900 truncate group-hover:text-accent-700 transition-colors">
                        {skill.label}
                      </span>
                    </div>

                    <div className="flex items-center gap-1 shrink-0">
                      {isPrimary && (
                        <span className="rounded-full bg-accent-50 px-1.5 py-0.5 text-[10px] font-semibold text-accent-700">
                          Prioritas
                        </span>
                      )}
                      <ArrowUpRight
                        className="h-3.5 w-3.5 text-ink-muted opacity-0 transition-opacity group-hover:opacity-100 group-hover:text-accent-600"
                        aria-hidden="true"
                      />
                    </div>
                  </div>

                  <div className="flex items-center justify-between gap-2 text-[11px] tabular-nums">
                    <span
                      className={
                        hasActivity
                          ? "font-semibold text-navy-900"
                          : "text-ink-muted"
                      }
                    >
                      {hasActivity
                        ? showQuizCount
                          ? `${stats.totalMinutes} mnt • ${stats.sessionsCount} sesi • ${stats.quizCount} kuis`
                          : `${stats.totalMinutes} mnt • ${stats.sessionsCount} sesi`
                        : "Belum ada aktivitas"}
                    </span>
                    <span className="text-ink-muted">{fillPct}%</span>
                  </div>

                  <div
                    className="h-1 w-full overflow-hidden rounded-full bg-surface-muted"
                    aria-hidden="true"
                  >
                    <div
                      className={cn(
                        "h-full rounded-full transition-all duration-300",
                        isPrimary ? "bg-accent-600" : "bg-navy-900"
                      )}
                      style={{ width: `${fillPct}%` }}
                    />
                  </div>
                </Link>
              );
            })}
          </div>
        )}
      </CardContent>

      {footerHref && footerLabel && (
        <CardFooter className="mt-auto py-3 justify-between">
          <span className="text-xs text-ink-muted">
            {summary.activeSkillCount}/7 skill aktif
          </span>
          <Link
            href={footerHref}
            className="inline-flex items-center gap-1 text-xs font-semibold text-accent-700 hover:text-accent-600"
          >
            {footerLabel}
            <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
          </Link>
        </CardFooter>
      )}
    </Card>
  );
}
