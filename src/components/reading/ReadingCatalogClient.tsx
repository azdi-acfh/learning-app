"use client";

import * as React from "react";
import {
  ChevronDown,
  ChevronUp,
  FileText,
  List,
  Shuffle,
  Sparkles,
  Wand2,
  X,
} from "lucide-react";
import { CEFR_LEVELS } from "@/data/curriculum";
import { READING_PASSAGES } from "@/data/reading/readingPassages";
import { useLearningProgress } from "@/hooks/useLearningProgress";
import {
  getSkillStatsMap,
  getTopicQuizSummary,
} from "@/lib/storage/learningStorage";
import type { ReadingPassage, StarterLevel } from "@/types/learning";
import { ReadingDetailClient } from "@/components/reading/ReadingDetailClient";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { ExpandablePanel } from "@/components/ui/ExpandablePanel";
import { Input } from "@/components/ui/Input";
import { ModuleHeroCard } from "@/components/ui/ModuleHeroCard";
import { cn } from "@/lib/utils/cn";

export function ReadingCatalogClient() {
  const { state, isHydrated } = useLearningProgress();

  const [selectedLevel, setSelectedLevel] = React.useState<StarterLevel | null>(
    null
  );
  const [activePassageId, setActivePassageId] = React.useState<string | null>(
    null
  );
  const [customPassages, setCustomPassages] = React.useState<ReadingPassage[]>(
    []
  );
  const [customTopicInput, setCustomTopicInput] = React.useState("");
  const [isGenerating, setIsGenerating] = React.useState(false);
  const [generatingMode, setGeneratingMode] = React.useState<
    "custom_topic" | "random_topic" | null
  >(null);
  const [genNotice, setGenNotice] = React.useState<string | null>(null);
  const [showCatalogDrawer, setShowCatalogDrawer] = React.useState(false);

  if (!isHydrated) {
    return (
      <div className="space-y-4" aria-busy="true" aria-label="Memuat Reading Corner">
        <div className="h-28 animate-pulse rounded-2xl bg-surface-subtle border border-border" />
        <div className="h-64 animate-pulse rounded-2xl bg-surface-subtle border border-border" />
      </div>
    );
  }

  const activeLevel: StarterLevel =
    selectedLevel ?? state.profile.startingLevel;
  const allPassages = [...customPassages, ...READING_PASSAGES];

  const readingSessionsCount = getSkillStatsMap(state).reading.sessionsCount;

  const pickDefaultPassageForLevel = (level: StarterLevel): ReadingPassage => {
    const levelMatches = allPassages.filter((item) => item.level === level);
    const uncompletedMatch = levelMatches.find(
      (item) => !getTopicQuizSummary(state.quizAttempts, item.id)
    );
    return uncompletedMatch ?? levelMatches[0] ?? READING_PASSAGES[0];
  };

  const activePassage =
    (activePassageId
      ? allPassages.find((item) => item.id === activePassageId)
      : undefined) ?? pickDefaultPassageForLevel(activeLevel);

  const cycleCuratedFallback = (noticeReason?: string) => {
    const levelPool = READING_PASSAGES.filter(
      (item) => item.level === activeLevel
    );
    const pool = levelPool.length > 1 ? levelPool : READING_PASSAGES;
    const currentIdx = pool.findIndex((item) => item.id === activePassage.id);
    const nextItem = pool[(currentIdx + 1) % pool.length];
    setActivePassageId(nextItem.id);
    setGenNotice(
      noticeReason ??
        `Menampilkan bacaan kurasi berikutnya ("${nextItem.title}").`
    );
  };

  const handleSelectLevel = (level: StarterLevel) => {
    setSelectedLevel(level);
    setGenNotice(null);
    const target = pickDefaultPassageForLevel(level);
    setActivePassageId(target.id);
  };

  const handleSelectPassageFromDrawer = (passage: ReadingPassage) => {
    setSelectedLevel(passage.level);
    setActivePassageId(passage.id);
    setShowCatalogDrawer(false);
    setGenNotice(null);
  };

  const handleDeleteCustomPassage = (id: string) => {
    const remaining = allPassages.filter((item) => item.id !== id);
    setCustomPassages((prev) => prev.filter((item) => item.id !== id));
    if (activePassage.id === id) {
      const nextFallback =
        remaining.find((item) => item.level === activeLevel) ??
        remaining[0] ??
        READING_PASSAGES[0];
      setActivePassageId(nextFallback.id);
    }
  };

  const handleGenerateReading = async (
    mode: "custom_topic" | "random_topic"
  ) => {
    const trimmed = customTopicInput.trim();
    if (mode === "custom_topic" && trimmed.length < 2) {
      setGenNotice(
        "Tuliskan topik bacaan minimal 2 karakter (misal: Sejarah kopi, AI di kantor, tips tidur)."
      );
      return;
    }

    setIsGenerating(true);
    setGeneratingMode(mode);
    setGenNotice(null);

    try {
      const excludeTitles = allPassages
        .filter((item) => item.level === activeLevel)
        .map((item) => item.title);

      const response = await fetch("/api/reading-generate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          mode,
          level: activeLevel,
          topic: mode === "custom_topic" ? trimmed : undefined,
          excludeTitles,
        }),
      });

      const payload = (await response.json()) as {
        passage?: ReadingPassage | null;
        error?: string;
      };

      if (!response.ok || !payload.passage) {
        if (mode === "random_topic") {
          cycleCuratedFallback(
            payload.error
              ? `${payload.error} Menampilkan bacaan kurasi alternatif.`
              : undefined
          );
        } else {
          setGenNotice(
            payload.error ??
              "Gagal membuat bacaan untuk topik tersebut. Coba lagi sebentar."
          );
        }
        return;
      }

      const newPassage = payload.passage;
      setCustomPassages((prev) => [newPassage, ...prev]);
      setActivePassageId(newPassage.id);
      if (mode === "custom_topic") {
        setCustomTopicInput("");
      }
    } catch {
      if (mode === "random_topic") {
        cycleCuratedFallback(
          "Koneksi AI sedang sibuk — beralih otomatis ke bacaan kurasi berikutnya."
        );
      } else {
        setGenNotice(
          "Terjadi gangguan jaringan saat membuat bacaan baru. Periksa koneksi Anda lalu coba lagi."
        );
      }
    } finally {
      setIsGenerating(false);
      setGeneratingMode(null);
    }
  };

  return (
    <div className="space-y-6">
      <ModuleHeroCard
        compact
        badges={
          <>
            <Badge variant="indigo">
              <FileText className="h-3.5 w-3.5" aria-hidden="true" />
              Direct Studio
            </Badge>
            <Badge variant="glass">
              {readingSessionsCount} sesi latihan
            </Badge>
            {customPassages.length > 0 && (
              <Badge variant="glass">+{customPassages.length} kustom</Badge>
            )}
          </>
        }
        title="Reading Corner"
        description="Langsung baca teks sesuai level, ganti ke topik bebas kapan saja, atau klik kata apa pun untuk Kamus Instan."
        actions={
          <button
            type="button"
            aria-expanded={showCatalogDrawer}
            onClick={() => setShowCatalogDrawer((prev) => !prev)}
            className={cn(
              "inline-flex h-9 items-center gap-1.5 rounded-xl border px-3.5 text-xs font-semibold transition-colors cursor-pointer",
              showCatalogDrawer
                ? "border-white bg-white text-navy-900"
                : "border-white/20 bg-white/10 text-white hover:bg-white/20"
            )}
          >
            <List className="h-3.5 w-3.5" aria-hidden="true" />
            Daftar Bacaan
            {showCatalogDrawer ? (
              <ChevronUp className="h-3.5 w-3.5" aria-hidden="true" />
            ) : (
              <ChevronDown className="h-3.5 w-3.5" aria-hidden="true" />
            )}
          </button>
        }
        bodyClassName="space-y-3.5"
      >
        <div className="flex flex-wrap items-center gap-1.5">
          <span className="text-xs font-medium text-ink-muted mr-1">
            Level Bacaan:
          </span>
          {CEFR_LEVELS.map((level) => (
            <Button
              key={level}
              type="button"
              size="sm"
              variant={activeLevel === level ? "primary" : "outline"}
              onClick={() => handleSelectLevel(level)}
            >
              {level}
              {level === state.profile.startingLevel ? " (Saya)" : ""}
            </Button>
          ))}
        </div>

        <form
          onSubmit={(e) => {
            e.preventDefault();
            void handleGenerateReading("custom_topic");
          }}
          className="flex flex-col gap-2 sm:flex-row sm:items-center rounded-xl border border-border bg-surface-subtle/50 p-3"
        >
          <Button
            type="button"
            size="sm"
            variant="primary"
            isLoading={isGenerating && generatingMode === "random_topic"}
            disabled={isGenerating}
            onClick={() => void handleGenerateReading("random_topic")}
            className="shrink-0"
          >
            <Shuffle className="h-3.5 w-3.5" aria-hidden="true" />
            Ganti Topik Acak ({activeLevel})
          </Button>

          <Input
            value={customTopicInput}
            onChange={(e) => {
              setCustomTopicInput(e.target.value);
              if (genNotice) setGenNotice(null);
            }}
            maxLength={120}
            aria-label="Request topik bacaan bebas"
            placeholder="Atau ketik topik bebas (mis. Sejarah kopi, AI, eksplorasi luar angkasa)..."
            disabled={isGenerating}
            className="flex-1"
          />

          <Button
            type="submit"
            size="sm"
            variant="accent"
            isLoading={isGenerating && generatingMode === "custom_topic"}
            disabled={isGenerating || customTopicInput.trim().length < 2}
            className="shrink-0"
          >
            <Wand2 className="h-3.5 w-3.5" aria-hidden="true" />
            Buat Topik
          </Button>
        </form>

        {genNotice && (
          <p role="status" className="text-xs font-medium text-ink-secondary">
            {genNotice}
          </p>
        )}

        <ExpandablePanel isOpen={showCatalogDrawer}>
          <div className="rounded-xl border border-border bg-surface-subtle/45 p-3.5 space-y-2.5">
            <div className="flex items-center justify-between">
              <p className="text-xs font-semibold uppercase tracking-wider text-navy-900">
                Pilih Cepat Bacaan
              </p>
              <span className="text-[11px] text-ink-muted">
                Klik judul untuk langsung membuka di reader bawah
              </span>
            </div>

            <div className="grid gap-2 sm:grid-cols-2 lg:grid-cols-3">
              {allPassages.map((item) => {
                const isSelected = item.id === activePassage.id;
                const summary = getTopicQuizSummary(
                  state.quizAttempts,
                  item.id
                );

                return (
                  <div key={item.id} className="relative">
                    <button
                      type="button"
                      onClick={() => handleSelectPassageFromDrawer(item)}
                      className={cn(
                        "w-full h-full rounded-xl border p-2.5 text-left transition-colors cursor-pointer space-y-1",
                        item.isAi && "pr-8",
                        isSelected
                          ? "border-navy-900 bg-navy-900 text-white"
                          : "border-border bg-surface hover:bg-surface-subtle"
                      )}
                    >
                      <div className="flex items-center justify-between gap-1.5">
                        <div className="flex items-center gap-1">
                          <span
                            className={cn(
                              "rounded-full px-2 py-0.5 text-[10px] font-semibold",
                              isSelected
                                ? "bg-white/15 text-white"
                                : "bg-accent-50 text-accent-700"
                            )}
                          >
                            {item.level}
                          </span>
                          {item.isAi && (
                            <span
                              className={cn(
                                "rounded-full px-1.5 py-0.5 text-[10px] font-semibold inline-flex items-center gap-0.5",
                                isSelected
                                  ? "bg-accent-500/30 text-white"
                                  : "bg-navy-900/10 text-navy-900"
                              )}
                            >
                              <Sparkles className="h-2.5 w-2.5" aria-hidden="true" />
                              AI
                            </span>
                          )}
                        </div>
                        {summary && (
                          <span
                            className={cn(
                              "text-[10px] font-semibold",
                              isSelected ? "text-emerald-200" : "text-success"
                            )}
                          >
                            ✓ {summary.bestScore}/{summary.totalQuestions}
                          </span>
                        )}
                      </div>
                      <p
                        className={cn(
                          "font-display text-xs font-semibold leading-snug line-clamp-1",
                          isSelected ? "text-white" : "text-navy-900"
                        )}
                      >
                        {item.title}
                      </p>
                    </button>

                    {item.isAi && (
                      <button
                        type="button"
                        onClick={() => handleDeleteCustomPassage(item.id)}
                        aria-label={`Hapus bacaan kustom ${item.title}`}
                        className={cn(
                          "absolute top-2 right-2 inline-flex h-5 w-5 items-center justify-center rounded transition-colors cursor-pointer",
                          isSelected
                            ? "text-white/80 hover:bg-white/15 hover:text-white"
                            : "text-ink-muted hover:bg-surface-muted hover:text-navy-900"
                        )}
                      >
                        <X className="h-3 w-3" aria-hidden="true" />
                      </button>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </ExpandablePanel>
      </ModuleHeroCard>

      <ReadingDetailClient
        key={activePassage.id}
        passage={activePassage}
        hideBackLink
        onRequestNextTopic={() => void handleGenerateReading("random_topic")}
        isLoadingNextTopic={
          isGenerating && generatingMode === "random_topic"
        }
      />
    </div>
  );
}
