import Link from "next/link";
import {
  ArrowRight,
  BookOpen,
  CheckCircle2,
  GraduationCap,
  Play,
  RotateCcw,
  Sparkles,
} from "lucide-react";
import { CEFR_LEVELS } from "@/data/curriculum";
import type { ToeflTrackReadinessSummary } from "@/lib/toefl/toeflIbtUtils";
import type { LearnerProfile, StarterLevel } from "@/types/learning";
import { Card } from "@/components/ui/Card";
import {
  DropdownSelect,
  type DropdownOption,
} from "@/components/ui/DropdownSelect";

const CEFR_SHORT_DESCRIPTIONS: Record<StarterLevel, string> = {
  "Pre-A1": "Fondasi Awal",
  A1: "Dasar",
  A2: "Dasar Lanjutan",
  B1: "Menengah",
  B2: "Menengah Atas",
  C1: "Mahir",
  C2: "Penguasaan Penuh",
};

const CEFR_OPTIONS: DropdownOption[] = CEFR_LEVELS.map((level) => ({
  value: level,
  badge: level,
  label: CEFR_SHORT_DESCRIPTIONS[level],
}));

const DAILY_TARGET_OPTIONS: DropdownOption[] = [
  { value: "15", badge: "15m", label: "15 menit / hari", description: "Ritme santai" },
  { value: "30", badge: "30m", label: "30 menit / hari", description: "Rekomendasi ideal" },
  { value: "45", badge: "45m", label: "45 menit / hari", description: "Latihan intensif" },
  { value: "60", badge: "60m", label: "60 menit / hari", description: "Fokus penuh" },
];

export interface WelcomeHeroProps {
  profile: LearnerProfile;
  todayMinutes: number;
  completedLessonsCount: number;
  totalLessonsCount: number;
  masteredVocabCount: number;
  learningVocabCount: number;
  nextLessonTitle?: string;
  toeflSummary: ToeflTrackReadinessSummary;
  onChangeTargetMinutes: (minutes: number) => void;
  onChangeStartingLevel: (level: StarterLevel) => void;
  onOpenResetModal: () => void;
  onContinueLearning: () => void;
}

function formatIndonesianDate(date: Date): string {
  return new Intl.DateTimeFormat("id-ID", {
    weekday: "long",
    day: "numeric",
    month: "long",
    year: "numeric",
  }).format(date);
}

export function WelcomeHero({
  profile,
  todayMinutes,
  completedLessonsCount,
  totalLessonsCount,
  masteredVocabCount,
  learningVocabCount,
  nextLessonTitle,
  toeflSummary,
  onChangeTargetMinutes,
  onChangeStartingLevel,
  onOpenResetModal,
  onContinueLearning,
}: WelcomeHeroProps) {
  const greetingName = profile.name ? `, ${profile.name}` : "";
  const formattedDate = formatIndonesianDate(new Date());
  const targetReached = todayMinutes >= profile.dailyTargetMinutes;
  const remainingMinutes = Math.max(0, profile.dailyTargetMinutes - todayMinutes);
  const todayPct = Math.min(
    100,
    Math.round(
      (todayMinutes / Math.max(1, profile.dailyTargetMinutes)) * 100
    )
  );
  const lessonPct = Math.min(
    100,
    Math.round(
      (completedLessonsCount / Math.max(1, totalLessonsCount)) * 100
    )
  );
  const toeflPct =
    toeflSummary.averageBestPct ??
    Math.round(
      (toeflSummary.completedSections / Math.max(1, toeflSummary.totalSections)) *
        100
    );

  // Radial ring geometry (SVG 44x44)
  const radius = 17;
  const circumference = 2 * Math.PI * radius;
  const strokeOffset = circumference * (1 - todayPct / 100);

  return (
    <Card variant="elevated" className="overflow-hidden border-border">
      {/* Editorial Navy Command Top */}
      <div className="lp-navy-surface text-white p-5 sm:p-6 space-y-5">
        <div className="flex items-center justify-between gap-3">
          <div className="flex flex-wrap items-center gap-2">
            <span className="text-xs font-medium text-slate-300">
              {formattedDate}
            </span>
            <span className="text-white/25" aria-hidden="true">
              •
            </span>
            <div className="inline-flex items-center">
              <DropdownSelect
                id="cockpit-cefr-level"
                variant="navy-pill"
                value={profile.startingLevel}
                triggerLabel={`Level ${profile.startingLevel}`}
                ariaLabel="Pilih target level CEFR"
                options={CEFR_OPTIONS}
                minMenuWidth={210}
                onValueChange={(nextLevel) =>
                  onChangeStartingLevel(nextLevel as StarterLevel)
                }
              />
            </div>
            <Link
              href="/placement-test"
              className="inline-flex h-6 items-center gap-1 rounded-full border border-indigo-300/35 bg-indigo-500/25 px-2.5 text-[11px] font-semibold text-indigo-100 hover:bg-indigo-500/35 transition-colors"
              aria-label="Ikuti Tes Penempatan CEFR"
            >
              <Sparkles className="h-3 w-3" aria-hidden="true" />
              Tes Level
            </Link>
          </div>

          <button
            type="button"
            onClick={onOpenResetModal}
            title="Reset progres atau mulai ulang"
            aria-label="Reset progres atau mulai ulang dari awal"
            className="inline-flex h-7 items-center gap-1 rounded-lg border border-white/15 bg-white/5 px-2.5 text-[11px] font-medium text-slate-300 transition-colors hover:border-rose-400/40 hover:bg-rose-500/15 hover:text-rose-200 cursor-pointer shrink-0"
          >
            <RotateCcw className="h-3 w-3" aria-hidden="true" />
            <span className="hidden sm:inline">Reset</span>
          </button>
        </div>

        <div className="flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
          <div className="space-y-1.5 max-w-2xl">
            <h2 className="font-display text-2xl sm:text-[26px] font-bold tracking-tight !text-white">
              Halo{greetingName}! Siap belajar hari ini?
            </h2>

            <p className="text-sm leading-relaxed text-slate-200">
              {targetReached ? (
                <>
                  Target harian{" "}
                  <strong className="text-white">
                    {profile.dailyTargetMinutes} menit
                  </strong>{" "}
                  sudah tuntas hari ini. Pertahankan ritme dengan latihan studio
                  atau simulasi TOEFL.
                </>
              ) : (
                <>
                  Tersisa{" "}
                  <strong className="text-white">
                    {remainingMinutes} menit
                  </strong>{" "}
                  untuk memenuhi target harian Anda. Lanjutkan unit kurikulum
                  atau langsung berlatih di studio harian.
                </>
              )}
            </p>
          </div>

          <div className="flex flex-col items-stretch sm:items-start lg:items-end gap-1.5 shrink-0">
            <button
              type="button"
              onClick={onContinueLearning}
              className="group inline-flex h-10 items-center justify-center gap-2 rounded-xl bg-white px-4 text-sm font-semibold text-navy-900 transition-all duration-150 hover:-translate-y-px hover:bg-slate-100 active:scale-[0.98] active:translate-y-0 lp-shadow-xs cursor-pointer"
            >
              <Play className="h-4 w-4 text-accent-600" aria-hidden="true" />
              Lanjut Belajar
              <ArrowRight
                className="h-4 w-4 transition-transform duration-150 group-hover:translate-x-0.5"
                aria-hidden="true"
              />
            </button>
            {nextLessonTitle && (
              <span className="text-[11px] text-slate-300 truncate max-w-[300px]">
                Unit berikutnya: {nextLessonTitle}
              </span>
            )}
          </div>
        </div>
      </div>

      {/* Unified 4-Metric Strip */}
      <section
        aria-label="Ringkasan progress nyata"
        className="grid sm:grid-cols-2 lg:grid-cols-4 divide-y sm:divide-y-0 sm:divide-x divide-border border-t border-border bg-surface"
      >
        {/* Metric 1: Radial Progress Ring + Inline Target */}
        <div className="flex items-center justify-between gap-2.5 px-4 py-3.5">
          <div className="flex items-center gap-3 min-w-0">
            <div className="relative h-11 w-11 shrink-0">
              <svg
                viewBox="0 0 44 44"
                className="h-11 w-11 -rotate-90"
                aria-hidden="true"
              >
                <circle
                  cx="22"
                  cy="22"
                  r={radius}
                  fill="none"
                  stroke="var(--lp-border-strong)"
                  strokeWidth="3.5"
                />
                <circle
                  cx="22"
                  cy="22"
                  r={radius}
                  fill="none"
                  stroke={
                    targetReached ? "var(--lp-success)" : "var(--lp-accent-500)"
                  }
                  strokeWidth="3.5"
                  strokeLinecap="round"
                  strokeDasharray={circumference}
                  strokeDashoffset={strokeOffset}
                  className="transition-all duration-500"
                />
              </svg>
              <span className="absolute inset-0 flex items-center justify-center text-[10px] font-bold text-navy-900 tabular-nums">
                {todayPct}%
              </span>
            </div>

            <div className="min-w-0">
              <p className="text-[11px] font-medium text-ink-muted">
                Belajar Hari Ini
              </p>
              <p className="font-display text-sm font-bold text-navy-900 tabular-nums truncate">
                {todayMinutes} / {profile.dailyTargetMinutes} mnt
              </p>
            </div>
          </div>

          <div className="shrink-0">
            <DropdownSelect
              id="cockpit-daily-target"
              variant="compact-pill"
              align="right"
              value={String(profile.dailyTargetMinutes)}
              triggerLabel={`${profile.dailyTargetMinutes}m/hr`}
              ariaLabel="Target belajar harian"
              options={DAILY_TARGET_OPTIONS}
              minMenuWidth={198}
              onValueChange={(nextVal) =>
                onChangeTargetMinutes(Number(nextVal))
              }
            />
          </div>
        </div>

        {/* Metric 2: Kurikulum Pare Completion */}
        <div className="flex items-center gap-3 px-4 py-3.5">
          <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-success-bg text-success">
            <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
          </div>
          <div className="min-w-0 flex-1 space-y-1">
            <div className="flex items-baseline justify-between gap-2">
              <p className="text-[11px] font-medium text-ink-muted">
                Kurikulum Pare
              </p>
              <Link
                href="/learning-path"
                className="text-[11px] font-semibold text-accent-700 hover:text-accent-600"
              >
                Jalur →
              </Link>
            </div>
            <p className="font-display text-sm font-bold text-navy-900 tabular-nums truncate">
              {completedLessonsCount} / {totalLessonsCount} unit
            </p>
            <div className="h-1 w-full overflow-hidden rounded-full bg-surface-muted">
              <div
                className="h-full rounded-full bg-success transition-all duration-300"
                style={{ width: `${lessonPct}%` }}
              />
            </div>
          </div>
        </div>

        {/* Metric 3: Vocabulary Mastery */}
        <div className="flex items-center justify-between gap-2.5 px-4 py-3.5 sm:border-t lg:border-t-0 border-border">
          <div className="flex items-center gap-3 min-w-0">
            <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-accent-50 text-accent-700">
              <BookOpen className="h-4 w-4" aria-hidden="true" />
            </div>
            <div className="min-w-0">
              <p className="text-[11px] font-medium text-ink-muted">
                Kosakata Dikuasai
              </p>
              <p className="font-display text-sm font-bold text-navy-900 tabular-nums truncate">
                {masteredVocabCount} kata
              </p>
            </div>
          </div>

          <Link
            href="/vocabulary"
            className="rounded-full bg-surface-subtle px-2.5 py-1 border border-border text-[11px] font-medium text-ink-secondary hover:border-border-strong hover:text-navy-900 transition-colors shrink-0 tabular-nums"
          >
            {learningVocabCount > 0 ? `+${learningVocabCount} belajar` : "Kamus →"}
          </Link>
        </div>

        {/* Metric 4: TOEFL Readiness */}
        <div className="flex items-center gap-3 px-4 py-3.5 sm:border-t lg:border-t-0 border-border">
          <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-info-bg text-info">
            <GraduationCap className="h-4 w-4" aria-hidden="true" />
          </div>
          <div className="min-w-0 flex-1 space-y-1">
            <div className="flex items-baseline justify-between gap-2">
              <p className="text-[11px] font-medium text-ink-muted">
                Simulasi TOEFL
              </p>
              <Link
                href="/toefl"
                className="text-[11px] font-semibold text-accent-700 hover:text-accent-600"
              >
                Buka →
              </Link>
            </div>
            <p className="font-display text-sm font-bold text-navy-900 tabular-nums truncate">
              {toeflSummary.completedSections > 0
                ? `${toeflSummary.completedSections}/${toeflSummary.totalSections} · ${toeflSummary.averageBestPct ?? 0}%`
                : "ITP & iBT Siap"}
            </p>
            <div className="h-1 w-full overflow-hidden rounded-full bg-surface-muted">
              <div
                className="h-full rounded-full bg-accent-600 transition-all duration-300"
                style={{ width: `${toeflPct}%` }}
              />
            </div>
          </div>
        </div>
      </section>
    </Card>
  );
}
