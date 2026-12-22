"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowLeft, Compass, X } from "lucide-react";
import { useLearningProgress } from "@/hooks/useLearningProgress";
import { Badge } from "@/components/ui/Badge";

export function ReturnToLessonBanner() {
  const pathname = usePathname();
  const { state, isHydrated, clearMissionReturn } = useLearningProgress();

  const ctx = state.activeMissionReturn;
  if (!isHydrated || !ctx) return null;

  const lessonPath = `/learning-path/${ctx.lessonId}`;
  if (pathname === lessonPath) return null;

  return (
    <div
      role="region"
      aria-label="Navigasi kembali ke unit Learning Path"
      className="mb-5 flex flex-col gap-3 rounded-2xl border border-accent-500/25 bg-accent-50/75 px-4 py-3 text-navy-900 lp-shadow-xs sm:flex-row sm:items-center sm:justify-between"
    >
      <div className="flex min-w-0 items-start gap-2.5">
        <span className="mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-accent-600/15 text-accent-700">
          <Compass className="h-4 w-4" aria-hidden="true" />
        </span>
        <div className="min-w-0 space-y-0.5">
          <div className="flex flex-wrap items-center gap-1.5">
            <Badge variant="accent">Misi Praktik Aktif</Badge>
            <span className="truncate text-xs font-semibold text-navy-900">
              Unit {ctx.lessonOrder}: {ctx.lessonTitle}
            </span>
          </div>
          <p className="text-xs text-ink-secondary leading-snug">
            Progres Latihan Bertingkat Anda tersimpan otomatis. Setelah selesai{" "}
            {ctx.missionLabel ? `"${ctx.missionLabel}"` : "praktik di sini"},
            kembali langsung untuk menuntaskan unit.
          </p>
        </div>
      </div>

      <div className="flex shrink-0 items-center gap-2">
        <Link
          href={`${lessonPath}#latihan-unit`}
          onClick={clearMissionReturn}
          className="inline-flex h-9 items-center gap-1.5 rounded-xl bg-navy-900 px-3.5 text-xs font-semibold text-white transition-all duration-150 hover:-translate-y-px hover:bg-navy-800 active:scale-[0.98] dark:bg-accent-600 dark:hover:bg-accent-700"
        >
          <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
          Kembali ke Unit {ctx.lessonOrder}
        </Link>
        <button
          type="button"
          onClick={clearMissionReturn}
          aria-label="Tutup pengingat kembali ke unit"
          className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-border-strong bg-surface text-ink-secondary transition-colors hover:bg-surface-subtle hover:text-navy-900 cursor-pointer"
        >
          <X className="h-4 w-4" aria-hidden="true" />
        </button>
      </div>
    </div>
  );
}
