"use client";

import Link from "next/link";
import { Moon, Sun } from "lucide-react";
import { usePathname } from "next/navigation";
import { findNavItemByPath } from "@/config/navigation";
import { HeaderAccountControl } from "@/components/auth/HeaderAccountControl";
import { NavIcon } from "@/components/layout/NavIcon";
import { useLearningProgress } from "@/hooks/useLearningProgress";
import { useTheme } from "@/hooks/useTheme";
import { getTodayMinutes } from "@/lib/storage/learningStorage";
import { cn } from "@/lib/utils/cn";

export function Header() {
  const pathname = usePathname();
  const activeItem = findNavItemByPath(pathname);
  const { state, isHydrated } = useLearningProgress();
  const { theme, isHydrated: themeHydrated, toggleTheme } = useTheme();

  const todayMinutes = getTodayMinutes(state);
  const targetMinutes = state.profile.dailyTargetMinutes;
  const targetReached = todayMinutes >= targetMinutes;

  return (
    <header className="sticky top-0 z-30 border-b border-border/80 bg-surface/85 backdrop-blur-md supports-[backdrop-filter]:bg-surface/75 transition-colors">
      <div className="mx-auto flex h-16 max-w-[1380px] items-center justify-between gap-3 px-4 sm:px-6 lg:px-8">
        <div className="flex items-center gap-3 min-w-0">
          <span className="flex h-8 w-8 sm:h-9 sm:w-9 shrink-0 items-center justify-center rounded-xl bg-accent-50 text-accent-700 ring-1 ring-accent-100/80">
            <NavIcon
              name={activeItem?.icon ?? "dashboard"}
              className="h-4 w-4 sm:h-4.5 sm:w-4.5"
            />
          </span>

          <div className="min-w-0 flex flex-col">
            <span className="text-[11px] font-medium text-ink-muted leading-none mb-0.5">
              LingoPath
            </span>
            <h1 className="font-display text-base sm:text-lg font-bold text-navy-900 truncate leading-tight">
              {activeItem?.label ?? "LingoPath"}
            </h1>
          </div>
        </div>

        <div className="flex items-center gap-2 sm:gap-2.5 shrink-0">
          {isHydrated ? (
            <Link
              href="/dashboard"
              title="Lihat ringkasan progres belajar hari ini"
              className="inline-flex items-center gap-1.5 sm:gap-2 rounded-full border border-border bg-surface-subtle/80 px-2.5 sm:px-3 py-1.5 text-[11px] sm:text-xs font-medium text-navy-900 transition-colors hover:border-border-strong hover:bg-surface-muted"
            >
              <span
                className={cn(
                  "h-2 w-2 rounded-full shrink-0",
                  targetReached ? "bg-success" : "bg-accent-500"
                )}
                aria-hidden="true"
              />
              <span className="sm:hidden tabular-nums">
                <strong>{state.profile.startingLevel}</strong> · {todayMinutes}/
                {targetMinutes}m
              </span>
              <span className="hidden sm:inline tabular-nums">
                Level <strong>{state.profile.startingLevel}</strong> ·{" "}
                {todayMinutes}/{targetMinutes} mnt
              </span>
            </Link>
          ) : (
            <div
              className="h-8 w-24 sm:w-36 animate-pulse rounded-full bg-surface-subtle border border-border"
              aria-hidden="true"
            />
          )}

          <HeaderAccountControl />

          <button
            type="button"
            onClick={toggleTheme}
            aria-label={
              themeHydrated && theme === "dark"
                ? "Ubah ke mode terang"
                : "Ubah ke mode gelap"
            }
            title={
              themeHydrated && theme === "dark"
                ? "Mode Terang"
                : "Mode Gelap (Midnight)"
            }
            className="inline-flex h-9 w-9 items-center justify-center rounded-xl border border-border bg-surface text-ink-secondary transition-colors hover:border-border-strong hover:bg-surface-subtle hover:text-navy-900 cursor-pointer"
          >
            {themeHydrated && theme === "dark" ? (
              <Sun className="h-4.5 w-4.5 text-amber-400" aria-hidden="true" />
            ) : (
              <Moon className="h-4.5 w-4.5" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>
    </header>
  );
}
