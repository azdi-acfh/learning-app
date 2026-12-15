"use client";

import * as React from "react";
import { useSearchParams } from "next/navigation";
import { motion } from "motion/react";
import {
  BookOpen,
  Globe,
  Layers,
  ListFilter,
  Search,
} from "lucide-react";
import { CEFR_LEVELS } from "@/data/curriculum";
import {
  STARTER_VOCABULARY,
  VOCABULARY_CATEGORIES,
} from "@/data/vocabulary/starterVocabulary";
import { useLearningProgress } from "@/hooks/useLearningProgress";
import type {
  DictionaryDirection,
  DictionaryLookupResult,
  StarterLevel,
  VocabularyItem,
  VocabularyMasteryStatus,
} from "@/types/learning";
import { DictionaryLookupPanel } from "@/components/vocabulary/DictionaryLookupPanel";
import { VocabularyCard } from "@/components/vocabulary/VocabularyCard";
import { VocabularyDetailModal } from "@/components/vocabulary/VocabularyDetailModal";
import { VocabularyFlashcards } from "@/components/vocabulary/VocabularyFlashcards";
import { isBrowserSpeechSupported } from "@/components/vocabulary/speechHelper";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { Card, CardContent } from "@/components/ui/Card";
import { Input } from "@/components/ui/Input";
import { ModuleHeroCard } from "@/components/ui/ModuleHeroCard";
import {
  PaginationBar,
  paginateItems,
} from "@/components/ui/PaginationBar";
import { Select } from "@/components/ui/Select";
import { PANEL_TRANSITION } from "@/lib/ui/motionPresets";
import { cn } from "@/lib/utils/cn";

type ViewMode = "list" | "flashcards";
type LevelFilter = "ALL" | StarterLevel;
type StatusFilter = "ALL" | VocabularyMasteryStatus;

const PAGE_SIZE = 6;

export function VocabularyClient() {
  const searchParams = useSearchParams();
  const initialCategory = searchParams.get("category") ?? "ALL";

  const {
    state,
    isHydrated,
    masteredVocabCount,
    learningVocabCount,
    setVocabularyStatus,
    logVocabularyPractice,
    addCustomVocabulary,
    removeCustomVocabulary,
  } = useLearningProgress();

  const [viewMode, setViewMode] = React.useState<ViewMode>("list");
  const [searchQuery, setSearchQuery] = React.useState("");
  const [lookupDirection, setLookupDirection] =
    React.useState<DictionaryDirection>("en-id");
  const [levelFilter, setLevelFilter] = React.useState<LevelFilter>("ALL");
  const [categoryFilter, setCategoryFilter] = React.useState<string>(
    VOCABULARY_CATEGORIES.includes(
      initialCategory as (typeof VOCABULARY_CATEGORIES)[number]
    )
      ? initialCategory
      : "ALL"
  );
  const [statusFilter, setStatusFilter] = React.useState<StatusFilter>("ALL");
  const [currentPage, setCurrentPage] = React.useState(1);
  const [selectedItem, setSelectedItem] =
    React.useState<VocabularyItem | null>(null);

  const [lookupLoading, setLookupLoading] = React.useState(false);
  const [lookupError, setLookupError] = React.useState<string | null>(null);
  const [lookupResult, setLookupResult] =
    React.useState<DictionaryLookupResult | null>(null);

  const speechSupported = isHydrated && isBrowserSpeechSupported();

  const allVocabulary = React.useMemo(
    () => [...state.customVocabulary, ...STARTER_VOCABULARY],
    [state.customVocabulary]
  );

  const filteredItems = React.useMemo(() => {
    const q = searchQuery.trim().toLowerCase();

    return allVocabulary.filter((item) => {
      const itemStatus = state.vocabularyStatus[item.id] ?? "unseen";

      if (levelFilter !== "ALL" && item.level !== levelFilter) return false;
      if (categoryFilter !== "ALL" && item.category !== categoryFilter) {
        return false;
      }
      if (statusFilter !== "ALL" && itemStatus !== statusFilter) return false;

      if (!q) return true;
      return (
        item.word.toLowerCase().includes(q) ||
        item.indonesianMeaning.toLowerCase().includes(q)
      );
    });
  }, [
    allVocabulary,
    categoryFilter,
    levelFilter,
    searchQuery,
    state.vocabularyStatus,
    statusFilter,
  ]);

  if (!isHydrated) {
    return (
      <div className="space-y-4" aria-busy="true" aria-label="Memuat kosakata">
        <div className="h-32 animate-pulse rounded-2xl bg-surface-subtle border border-border" />
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          <div className="h-44 animate-pulse rounded-2xl bg-surface-subtle border border-border" />
          <div className="h-44 animate-pulse rounded-2xl bg-surface-subtle border border-border" />
          <div className="h-44 animate-pulse rounded-2xl bg-surface-subtle border border-border" />
        </div>
      </div>
    );
  }

  const totalCount = allVocabulary.length;
  const unseenCount = Math.max(
    0,
    totalCount - masteredVocabCount - learningVocabCount
  );

  const {
    pagedItems: paginatedItems,
    safePage,
    totalPages,
    showingFrom,
    showingTo,
  } = paginateItems(filteredItems, currentPage, PAGE_SIZE);

  const handleUniversalSearch = async (event?: React.FormEvent) => {
    if (event) event.preventDefault();
    const trimmed = searchQuery.trim();
    if (!trimmed) {
      setLookupError("Ketik kata bahasa Inggris atau Indonesia terlebih dahulu.");
      setLookupResult(null);
      return;
    }

    setLookupLoading(true);
    setLookupError(null);

    try {
      const response = await fetch(
        `/api/dictionary?q=${encodeURIComponent(trimmed)}&dir=${lookupDirection}`
      );
      const data = (await response.json()) as {
        result?: DictionaryLookupResult;
        error?: string;
      };

      if (!response.ok || !data.result) {
        setLookupResult(null);
        setLookupError(
          data.error ?? "Kata tidak ditemukan di bank kata maupun kamus online."
        );
      } else {
        setLookupResult(data.result);
      }
    } catch {
      setLookupResult(null);
      setLookupError(
        "Gagal menghubungi layanan kamus. Periksa koneksi Anda lalu coba lagi."
      );
    } finally {
      setLookupLoading(false);
    }
  };

  const isLookupAlreadySaved = Boolean(
    lookupResult &&
      allVocabulary.some(
        (item) =>
          item.word.toLowerCase() === lookupResult.word.toLowerCase()
      )
  );

  const handleSaveLookupResult = (res: DictionaryLookupResult) => {
    addCustomVocabulary({
      word: res.word,
      partOfSpeech: res.partOfSpeech,
      indonesianMeaning: res.translation,
      pronunciationHint: res.phonetic ?? "-",
      exampleSentence: res.exampleSentence,
      exampleTranslation: res.exampleTranslation,
      usageNote: res.usageNote,
      level: res.suggestedLevel,
    });
  };

  return (
    <div className="space-y-6">
      <ModuleHeroCard
        compact
        badges={
          <>
            <Badge variant="indigo">
              <BookOpen className="h-3.5 w-3.5" aria-hidden="true" />
              Bank Kosakata &amp; Kamus Universal
            </Badge>
            <Badge variant="glass">Total: {totalCount} kata</Badge>
            {state.customVocabulary.length > 0 && (
              <Badge variant="glass">
                Kamus Pribadi: {state.customVocabulary.length}
              </Badge>
            )}
          </>
        }
        title="Vocabulary & Universal Dictionary (Pre-A1 — C2)"
        description="Jelajahi kosakata terkurasi hingga idiom C2, atau cari kata apa pun via Bank Kata Lokal & Kamus Online lalu simpan ke Flashcard."
        actions={
          <div
            className="inline-flex rounded-xl border border-white/15 bg-white/10 p-1 shrink-0"
            role="group"
            aria-label="Mode tampilan kosakata"
          >
            <button
              type="button"
              onClick={() => setViewMode("list")}
              className={cn(
                "inline-flex items-center gap-1.5 rounded-lg px-3.5 py-2 text-xs font-semibold transition-colors cursor-pointer",
                viewMode === "list"
                  ? "bg-white text-navy-900"
                  : "text-slate-200 hover:text-white"
              )}
            >
              <ListFilter className="h-3.5 w-3.5" aria-hidden="true" />
              Daftar Kata
            </button>
            <button
              type="button"
              onClick={() => setViewMode("flashcards")}
              className={cn(
                "inline-flex items-center gap-1.5 rounded-lg px-3.5 py-2 text-xs font-semibold transition-colors cursor-pointer",
                viewMode === "flashcards"
                  ? "bg-white text-navy-900"
                  : "text-slate-200 hover:text-white"
              )}
            >
              <Layers className="h-3.5 w-3.5" aria-hidden="true" />
              Mode Flashcard
            </button>
          </div>
        }
      >
        <div className="flex flex-wrap items-center gap-2.5">
          <Badge variant="success" dot>
            Dikuasai: {masteredVocabCount}
          </Badge>
          <Badge variant="warning" dot>
            Sedang Dipelajari: {learningVocabCount}
          </Badge>
          <Badge variant="neutral" dot>
            Belum Dipelajari: {unseenCount}
          </Badge>
        </div>
      </ModuleHeroCard>

      <Card>
        <CardContent className="space-y-3 p-4">
          <form
            onSubmit={handleUniversalSearch}
            className="flex flex-col gap-2.5 lg:flex-row"
          >
            <div className="relative flex-1">
              <Search
                className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-ink-muted"
                aria-hidden="true"
              />
              <Input
                aria-label="Cari kata Inggris atau Indonesia"
                placeholder="Ketik kata apa saja (misal: resilient, break the ice, keberlanjutan) lalu tekan Enter..."
                value={searchQuery}
                onChange={(e) => {
                  setSearchQuery(e.target.value);
                  setCurrentPage(1);
                }}
                className="pl-9"
              />
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <div className="w-36">
                <Select
                  aria-label="Arah terjemahan kamus"
                  value={lookupDirection}
                  onChange={(e) =>
                    setLookupDirection(e.target.value as DictionaryDirection)
                  }
                >
                  <option value="en-id">EN → ID</option>
                  <option value="id-en">ID → EN</option>
                </Select>
              </div>
              <Button type="submit" variant="accent" isLoading={lookupLoading}>
                <Globe className="h-4 w-4" aria-hidden="true" />
                Cari di Kamus
              </Button>
            </div>
          </form>

          <div className="grid gap-3 pt-1 sm:grid-cols-3">
            <Select
              aria-label="Filter level"
              value={levelFilter}
              onChange={(e) => {
                setLevelFilter(e.target.value as LevelFilter);
                setCurrentPage(1);
              }}
            >
              <option value="ALL">Semua Level (Pre-A1 — C2)</option>
              {CEFR_LEVELS.map((lvl) => (
                <option key={lvl} value={lvl}>
                  Level {lvl}
                </option>
              ))}
            </Select>

            <Select
              aria-label="Filter kategori"
              value={categoryFilter}
              onChange={(e) => {
                setCategoryFilter(e.target.value);
                setCurrentPage(1);
              }}
            >
              <option value="ALL">Semua Kategori</option>
              {VOCABULARY_CATEGORIES.map((category) => (
                <option key={category} value={category}>
                  {category}
                </option>
              ))}
            </Select>

            <Select
              aria-label="Filter status penguasaan"
              value={statusFilter}
              onChange={(e) => {
                setStatusFilter(e.target.value as StatusFilter);
                setCurrentPage(1);
              }}
            >
              <option value="ALL">Semua Status</option>
              <option value="unseen">Belum Dipelajari</option>
              <option value="learning">Sedang Dipelajari</option>
              <option value="mastered">Sudah Dikuasai</option>
            </Select>
          </div>
        </CardContent>
      </Card>

      {(lookupLoading || lookupError || lookupResult) && (
        <DictionaryLookupPanel
          isLoading={lookupLoading}
          error={lookupError}
          result={lookupResult}
          isAlreadySaved={isLookupAlreadySaved}
          speechSupported={speechSupported}
          onSaveToVocabulary={handleSaveLookupResult}
          onDismiss={() => {
            setLookupResult(null);
            setLookupError(null);
          }}
        />
      )}

      <motion.div
        key={viewMode}
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={PANEL_TRANSITION}
      >
        {viewMode === "flashcards" ? (
          <VocabularyFlashcards
            items={filteredItems}
            vocabularyStatus={state.vocabularyStatus}
            speechSupported={speechSupported}
            onChangeStatus={setVocabularyStatus}
            onLogPracticeSession={logVocabularyPractice}
          />
        ) : filteredItems.length === 0 ? (
          <Card>
            <CardContent className="p-8 text-center space-y-3">
              <p className="font-display text-base font-semibold text-navy-900">
                Kata belum ada di daftar tersimpan Anda
              </p>
              <p className="text-sm text-ink-secondary max-w-lg mx-auto">
                {searchQuery.trim()
                  ? `Klik tombol "Cari di Kamus" di atas untuk mencari "${searchQuery.trim()}" di Bank Kata Lokal & Kamus Online, atau reset filter.`
                  : "Coba reset pilihan filter untuk melihat kosakata kembali."}
              </p>
              <div className="flex flex-wrap items-center justify-center gap-2">
                {searchQuery.trim() && (
                  <Button
                    type="button"
                    size="sm"
                    variant="accent"
                    onClick={() => void handleUniversalSearch()}
                  >
                    <Globe className="h-4 w-4" aria-hidden="true" />
                    Cari &ldquo;{searchQuery.trim()}&rdquo; di Kamus
                  </Button>
                )}
                <Button
                  type="button"
                  size="sm"
                  variant="outline"
                  onClick={() => {
                    setSearchQuery("");
                    setLevelFilter("ALL");
                    setCategoryFilter("ALL");
                    setStatusFilter("ALL");
                    setCurrentPage(1);
                  }}
                >
                  Reset Filter
                </Button>
              </div>
            </CardContent>
          </Card>
        ) : (
          <div className="space-y-4">
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {paginatedItems.map((item) => (
                <VocabularyCard
                  key={item.id}
                  item={item}
                  status={state.vocabularyStatus[item.id] ?? "unseen"}
                  speechSupported={speechSupported}
                  onOpenDetail={setSelectedItem}
                  onChangeStatus={setVocabularyStatus}
                  onDeleteCustom={removeCustomVocabulary}
                />
              ))}
            </div>

            <PaginationBar
              currentPage={safePage}
              totalPages={totalPages}
              totalItems={filteredItems.length}
              showingFrom={showingFrom}
              showingTo={showingTo}
              itemLabel="kosakata"
              onPageChange={setCurrentPage}
            />
          </div>
        )}
      </motion.div>

      <VocabularyDetailModal
        item={selectedItem}
        status={
          selectedItem
            ? (state.vocabularyStatus[selectedItem.id] ?? "unseen")
            : "unseen"
        }
        speechSupported={speechSupported}
        onClose={() => setSelectedItem(null)}
        onChangeStatus={setVocabularyStatus}
      />
    </div>
  );
}
