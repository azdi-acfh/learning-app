"use client";

import Link from "next/link";
import { CheckCircle2, Clock, PlusCircle } from "lucide-react";
import type { DailyPlanTemplateItem } from "@/types/learning";
import { DAILY_PLAN_TEMPLATE } from "@/data/curriculum";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/Card";
import { ProgressBar } from "@/components/ui/ProgressBar";
import { Select } from "@/components/ui/Select";
import { cn } from "@/lib/utils/cn";

export interface DailyPlanCardProps {
  dailyTargetMinutes: number;
  todayMinutes: number;
  completedPlanIds: Set<string>;
  onChangeTargetMinutes: (minutes: number) => void;
  onLogPlanItem: (item: DailyPlanTemplateItem) => void;
}

export function DailyPlanCard({
  dailyTargetMinutes,
  todayMinutes,
  completedPlanIds,
  onChangeTargetMinutes,
  onLogPlanItem,
}: DailyPlanCardProps) {
  const completedCount = DAILY_PLAN_TEMPLATE.filter((item) =>
    completedPlanIds.has(item.id)
  ).length;
  const targetReached = todayMinutes >= dailyTargetMinutes;

  return (
    <Card id="daily-plan" variant="elevated" className="scroll-mt-24">
      <CardHeader>
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <div className="flex flex-wrap items-center gap-2">
              <CardTitle className="text-lg">Rencana Belajar Hari Ini</CardTitle>
              <Badge variant={targetReached ? "success" : "accent"} dot>
                {targetReached
                  ? "Target Tercapai"
                  : `${completedCount} / ${DAILY_PLAN_TEMPLATE.length} sesi tercatat`}
              </Badge>
            </div>
            <CardDescription className="mt-1">
              Catat blok latihan mandiri yang telah Anda selesaikan hari ini.
              Target waktu fleksibel dan tersimpan otomatis.
            </CardDescription>
          </div>

          <div className="w-full sm:w-44 shrink-0">
            <label
              htmlFor="daily-target-select"
              className="mb-1 block text-[11px] font-semibold uppercase tracking-wider text-ink-muted"
            >
              Target Harian
            </label>
            <Select
              id="daily-target-select"
              value={String(dailyTargetMinutes)}
              onChange={(e) => onChangeTargetMinutes(Number(e.target.value))}
            >
              <option value="15">15 menit / hari</option>
              <option value="30">30 menit / hari</option>
              <option value="45">45 menit / hari</option>
              <option value="60">60 menit / hari</option>
            </Select>
          </div>
        </div>
      </CardHeader>

      <CardContent className="space-y-5">
        <div className="rounded-xl border border-border bg-surface-subtle/60 p-4">
          <ProgressBar
            label="Waktu Belajar Hari Ini"
            value={todayMinutes}
            max={dailyTargetMinutes}
            valueLabel={`${todayMinutes} / ${dailyTargetMinutes} menit`}
            variant={targetReached ? "success" : "accent"}
          />
        </div>

        <ul className="space-y-2.5">
          {DAILY_PLAN_TEMPLATE.map((item) => {
            const isDoneToday = completedPlanIds.has(item.id);

            return (
              <li
                key={item.id}
                className={cn(
                  "flex flex-col gap-3 rounded-xl border p-3.5 transition-colors sm:flex-row sm:items-center sm:justify-between",
                  isDoneToday
                    ? "border-success-border bg-success-bg/40"
                    : "border-border bg-surface hover:bg-surface-subtle/40"
                )}
              >
                <div className="min-w-0 space-y-1">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="font-display text-sm font-semibold text-navy-900">
                      {item.title}
                    </span>
                    <Badge variant="navy">
                      <Clock className="h-3 w-3" aria-hidden="true" />
                      {item.defaultMinutes} mnt
                    </Badge>
                    {isDoneToday && (
                      <Badge variant="success">
                        <CheckCircle2 className="h-3 w-3" aria-hidden="true" />
                        Tercatat hari ini
                      </Badge>
                    )}
                  </div>
                  <p className="text-xs leading-relaxed text-ink-secondary">
                    {item.description}
                  </p>
                </div>

                <div className="flex items-center gap-2 shrink-0">
                  <Link
                    href={item.href}
                    className="inline-flex h-8 items-center rounded-lg border border-border-strong bg-surface px-2.5 text-xs font-medium text-navy-900 transition-colors hover:bg-surface-subtle"
                  >
                    Info Modul
                  </Link>
                  <Button
                    type="button"
                    size="sm"
                    variant={isDoneToday ? "secondary" : "primary"}
                    onClick={() => onLogPlanItem(item)}
                  >
                    <PlusCircle className="h-3.5 w-3.5" aria-hidden="true" />
                    {isDoneToday
                      ? `Tambah (+${item.defaultMinutes}m)`
                      : `Catat (+${item.defaultMinutes}m)`}
                  </Button>
                </div>
              </li>
            );
          })}
        </ul>
      </CardContent>
    </Card>
  );
}
