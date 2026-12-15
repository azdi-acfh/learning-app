"use client";

import * as React from "react";
import Link from "next/link";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { motion } from "motion/react";
import {
  ArrowRight,
  BookOpen,
  FileText,
  GraduationCap,
  Headphones,
  LayoutGrid,
  Mic,
  PenLine,
  SpellCheck,
} from "lucide-react";
import { ToeflSimulationClient } from "@/components/grammar/ToeflSimulationClient";
import { ToeflListeningExamClient } from "@/components/toefl/ToeflListeningExamClient";
import { ToeflReadingExamClient } from "@/components/toefl/ToeflReadingExamClient";
import { ToeflSpeakingExamClient } from "@/components/toefl/ToeflSpeakingExamClient";
import { ToeflWritingExamClient } from "@/components/toefl/ToeflWritingExamClient";
import { useLearningProgress } from "@/hooks/useLearningProgress";
import { computeToeflTrackReadinessSummary } from "@/lib/toefl/toeflIbtUtils";
import { computeToeflOverviewStats } from "@/lib/toefl/toeflReadingUtils";
import type { ToeflSectionId, ToeflTrack } from "@/types/toefl";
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
import { PANEL_TRANSITION } from "@/lib/ui/motionPresets";
import { cn } from "@/lib/utils/cn";

const SECTION_META: Record<
  Exclude<ToeflSectionId, "overview">,
  {
    label: string;
    shortLabel: string;
    description: string;
    icon: React.ComponentType<{ className?: string }>;
  }
> = {
  reading: {
    label: "Reading (Exam Mode)",
    shortLabel: "Reading",
    description:
      "Teks akademik B2–C1 dengan timer ketat, tanpa Kamus Instan selama ujian, dan diagnostik tipe soal ETS.",
    icon: FileText,
  },
  structure: {
    label: "Structure & Written Expression",
    shortLabel: "Structure (ITP)",
    description:
      "Mini simulasi TOEFL ITP Section 2 (Part A melengkapi kalimat & Part B koreksi kesalahan) dengan timer.",
    icon: SpellCheck,
  },
  listening: {
    label: "Listening (Exam Mode)",
    shortLabel: "Listening",
    description:
      "Audio akademik & percakapan kampus 1x putar tanpa replay dan tanpa transkrip hingga selesai menjawab.",
    icon: Headphones,
  },
  speaking: {
    label: "Speaking iBT (Prep & Record)",
    shortLabel: "Speaking",
    description:
      "Simulasi Independent Task dengan countdown persiapan 15 detik dan respons lisan 45 detik (rubrik 0–4).",
    icon: Mic,
  },
  writing: {
    label: "Writing iBT (Academic Discussion)",
    shortLabel: "Writing",
    description:
      "Simulasi tugas Academic Discussion berdurasi 10 menit (≥100 kata) tanpa kerangka contekan (rubrik 0–5).",
    icon: PenLine,
  },
};

export function ToeflCenterClient() {
  const { state, isHydrated } = useLearningProgress();
  const searchParams = useSearchParams();
  const router = useRouter();
  const pathname = usePathname();

  const rawTrack = searchParams.get("track");
  const activeTrack: ToeflTrack = rawTrack === "ibt" ? "ibt" : "itp";

  const rawSection = searchParams.get("section");
  const activeSection: ToeflSectionId =
    rawSection === "reading" ||
    (rawSection === "structure" && activeTrack === "itp") ||
    rawSection === "listening" ||
    (rawSection === "speaking" && activeTrack === "ibt") ||
    (rawSection === "writing" && activeTrack === "ibt")
      ? rawSection
      : "overview";

  if (!isHydrated) {
    return (
      <div className="space-y-4" aria-busy="true" aria-label="Memuat TOEFL Center">
        <div className="h-36 animate-pulse rounded-2xl border border-border bg-surface-subtle" />
        <div className="h-64 animate-pulse rounded-2xl border border-border bg-surface-subtle" />
      </div>
    );
  }

  const updateRouteParams = (nextTrack: ToeflTrack, nextSection: ToeflSectionId) => {
    const params = new URLSearchParams();
    params.set("track", nextTrack);
    if (nextSection !== "overview") {
      params.set("section", nextSection);
    }
    router.replace(`${pathname}?${params.toString()}`, { scroll: false });
  };

  const handleSelectTrack = (nextTrack: ToeflTrack) => {
    const safeSection: ToeflSectionId =
      nextTrack === "ibt" && activeSection === "structure"
        ? "overview"
        : nextTrack === "itp" &&
          (activeSection === "speaking" || activeSection === "writing")
        ? "overview"
        : activeSection;
    updateRouteParams(nextTrack, safeSection);
  };

  const overviewStats = computeToeflOverviewStats(state.quizAttempts, activeTrack);
  const trackReadiness = computeToeflTrackReadinessSummary(
    overviewStats,
    activeTrack
  );
  const trackTabs: { id: ToeflSectionId; label: string }[] =
    activeTrack === "itp"
      ? [
          { id: "overview", label: "Ringkasan Jalur ITP" },
          { id: "listening", label: "Listening (Exam Mode)" },
          { id: "structure", label: "Structure & Written Expression" },
          { id: "reading", label: "Reading (Exam Mode)" },
        ]
      : [
          { id: "overview", label: "Ringkasan Jalur iBT" },
          { id: "reading", label: "Reading (Exam Mode)" },
          { id: "listening", label: "Listening (Exam Mode)" },
          { id: "speaking", label: "Speaking iBT (15s + 45s)" },
          { id: "writing", label: "Writing iBT (10 Menit)" },
        ];

  return (
    <div className="space-y-6">
      <Card variant="navy">
        <CardContent className="p-6 sm:p-7 space-y-5">
          <div className="flex flex-col gap-4 lg:flex-row lg:items-start lg:justify-between">
            <div className="space-y-2 max-w-2xl">
              <div className="flex flex-wrap items-center gap-2">
                <Badge className="border-indigo-300/30 bg-indigo-500/25 text-indigo-100">
                  <GraduationCap className="h-3.5 w-3.5" aria-hidden="true" />
                  Hybrid TOEFL Prep Center
                </Badge>
                <Badge className="border-white/20 bg-white/10 text-white">
                  Simulasi Latihan (Bukan Skor Resmi ETS)
                </Badge>
              </div>
              <h2 className="font-display text-2xl sm:text-3xl font-bold text-white">
                TOEFL Prep Center — Jalur {activeTrack === "itp" ? "ITP" : "iBT"}
              </h2>
              <p className="text-xs sm:text-sm text-slate-200 leading-relaxed">
                {activeTrack === "itp"
                  ? "Jalur TOEFL ITP fokus pada 3 bagian ujian: Listening Comprehension, Structure & Written Expression, dan Reading Comprehension untuk keperluan akademik/instansi lokal."
                  : "Jalur TOEFL iBT fokus pada 4 keterampilan terintegrasi standar internasional: Reading, Listening, Speaking, dan Writing."}
              </p>
            </div>

            <div
              className="inline-flex rounded-xl border border-white/15 bg-white/10 p-1 shrink-0"
              role="group"
              aria-label="Pilih Jalur TOEFL"
            >
              <button
                type="button"
                onClick={() => handleSelectTrack("itp")}
                className={cn(
                  "rounded-lg px-3.5 py-2 text-xs font-semibold transition-colors cursor-pointer",
                  activeTrack === "itp"
                    ? "bg-white text-navy-900"
                    : "text-slate-200 hover:text-white"
                )}
              >
                TOEFL ITP (3 Section)
              </button>
              <button
                type="button"
                onClick={() => handleSelectTrack("ibt")}
                className={cn(
                  "rounded-lg px-3.5 py-2 text-xs font-semibold transition-colors cursor-pointer",
                  activeTrack === "ibt"
                    ? "bg-white text-navy-900"
                    : "text-slate-200 hover:text-white"
                )}
              >
                TOEFL iBT (4 Section)
              </button>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2 pt-1">
            {trackTabs.map((tab) => {
              const isSelected = activeSection === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => updateRouteParams(activeTrack, tab.id)}
                  className={cn(
                    "inline-flex items-center gap-1.5 rounded-xl px-3.5 py-2 text-xs font-semibold transition-colors cursor-pointer border",
                    isSelected
                      ? "border-accent-400 bg-accent-500 text-white"
                      : "border-white/20 bg-white/10 text-white hover:bg-white/20"
                  )}
                >
                  {tab.id === "overview" && (
                    <LayoutGrid className="h-3.5 w-3.5" aria-hidden="true" />
                  )}
                  {tab.label}
                </button>
              );
            })}
          </div>
        </CardContent>
      </Card>

      <motion.div
        key={`${activeTrack}-${activeSection}`}
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={PANEL_TRANSITION}
      >
        {activeSection === "overview" && (
          <div className="space-y-5">
            <Card variant="elevated">
              <CardContent className="flex flex-col gap-4 p-5 sm:flex-row sm:items-center sm:justify-between">
                <div className="space-y-1.5">
                  <div className="flex flex-wrap items-center gap-2">
                    <Badge variant="navy">
                      {trackReadiness.completedSections} /{" "}
                      {trackReadiness.totalSections} Section Pernah Dicoba
                    </Badge>
                    <Badge
                      variant={
                        trackReadiness.averageBestPct !== null
                          ? "accent"
                          : "neutral"
                      }
                    >
                      {trackReadiness.averageBestPct !== null
                        ? `Rata-rata Terbaik: ${trackReadiness.averageBestPct}%`
                        : "Belum Ada Nilai"}
                    </Badge>
                  </div>
                  <h3 className="font-display text-lg font-bold text-navy-900">
                    {trackReadiness.readinessLabel}
                  </h3>
                  <p className="text-xs font-medium text-accent-700">
                    {trackReadiness.estimatedScoreBand}
                  </p>
                  <p className="text-xs text-ink-secondary">
                    {trackReadiness.advice}{" "}
                    <span className="text-ink-muted">
                      ({trackReadiness.disclaimer})
                    </span>
                  </p>
                </div>
                <Button
                  type="button"
                  size="sm"
                  className="group shrink-0"
                  onClick={() =>
                    updateRouteParams(
                      activeTrack,
                      trackReadiness.recommendedSection
                    )
                  }
                >
                  Lanjut Section Prioritas (
                  {SECTION_META[trackReadiness.recommendedSection].shortLabel})
                  <ArrowRight
                    className="h-3.5 w-3.5 transition-transform duration-150 group-hover:translate-x-0.5"
                    aria-hidden="true"
                  />
                </Button>
              </CardContent>
            </Card>

            <div
              className={cn(
                "grid gap-4",
                activeTrack === "itp" ? "md:grid-cols-3" : "md:grid-cols-2"
              )}
            >
              {overviewStats.map((stat) => {
                const meta = SECTION_META[stat.section];
                const Icon = meta.icon;

                return (
                  <Card
                    key={stat.section}
                    variant="elevated"
                    interactive
                    className="flex flex-col"
                  >
                    <CardHeader className="flex-1 pb-3">
                      <div className="flex items-center justify-between gap-2">
                        <span className="inline-flex h-9 w-9 items-center justify-center rounded-xl bg-accent-50 text-accent-700">
                          <Icon className="h-4.5 w-4.5" aria-hidden="true" />
                        </span>
                        <Badge
                          variant={stat.bestPct !== null ? "success" : "navy"}
                        >
                          {stat.bestPct !== null
                            ? `Terbaik: ${stat.bestPct}%`
                            : "Siap Diujikan"}
                        </Badge>
                      </div>
                      <CardTitle className="text-base pt-2">
                        {meta.label}
                      </CardTitle>
                      <CardDescription className="text-xs leading-relaxed">
                        {meta.description}
                      </CardDescription>
                    </CardHeader>
                    <CardContent className="space-y-4">
                      <div className="space-y-1.5">
                        <div className="flex items-center justify-between text-xs">
                          <span className="text-ink-muted">
                            {stat.attempts > 0
                              ? `${stat.attempts} percobaan simulasi`
                              : "Belum ada riwayat ujian"}
                          </span>
                          <span className="font-semibold text-navy-900">
                            {stat.bestPct !== null ? `${stat.bestPct}%` : "0%"}
                          </span>
                        </div>
                        <ProgressBar value={stat.bestPct ?? 0} max={100} />
                      </div>

                      <Button
                        type="button"
                        size="sm"
                        className="group w-full"
                        onClick={() =>
                          updateRouteParams(activeTrack, stat.section)
                        }
                      >
                        Buka Simulasi {meta.shortLabel}
                        <ArrowRight
                          className="h-3.5 w-3.5 transition-transform duration-150 group-hover:translate-x-0.5"
                          aria-hidden="true"
                        />
                      </Button>
                    </CardContent>
                  </Card>
                );
              })}
            </div>

            <Card variant="elevated">
              <CardContent className="flex flex-col gap-3 p-5 sm:flex-row sm:items-center sm:justify-between">
                <div className="flex items-start gap-3">
                  <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-navy-900/5 text-navy-900">
                    <BookOpen className="h-4.5 w-4.5" aria-hidden="true" />
                  </span>
                  <div className="space-y-0.5">
                    <p className="text-sm font-semibold text-navy-900">
                      Butuh membangun fondasi dulu sebelum Exam Mode?
                    </p>
                    <p className="text-xs text-ink-secondary">
                      Gunakan Studio Latihan Harian (dengan Kamus Instan, Shadowing,
                      dan kerangka menulis) atau Grammar Academy kapan saja.
                    </p>
                  </div>
                </div>
                <div className="flex flex-wrap items-center gap-2 shrink-0">
                  <Link
                    href="/grammar"
                    className="inline-flex h-9 items-center justify-center rounded-xl border border-border-strong bg-surface px-3 text-xs font-semibold text-navy-900 transition-all duration-150 hover:-translate-y-px hover:bg-surface-subtle active:scale-[0.98]"
                  >
                    Grammar Academy
                  </Link>
                  <Link
                    href="/reading"
                    className="inline-flex h-9 items-center justify-center rounded-xl border border-border-strong bg-surface px-3 text-xs font-semibold text-navy-900 transition-all duration-150 hover:-translate-y-px hover:bg-surface-subtle active:scale-[0.98]"
                  >
                    Reading Corner
                  </Link>
                </div>
              </CardContent>
            </Card>
          </div>
        )}

        {activeSection === "reading" && <ToeflReadingExamClient />}

        {activeSection === "listening" && <ToeflListeningExamClient />}

        {activeSection === "structure" && activeTrack === "itp" && (
          <ToeflSimulationClient embedded />
        )}

        {activeSection === "speaking" && activeTrack === "ibt" && (
          <ToeflSpeakingExamClient />
        )}

        {activeSection === "writing" && activeTrack === "ibt" && (
          <ToeflWritingExamClient />
        )}
      </motion.div>
    </div>
  );
}
