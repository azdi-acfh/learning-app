"use client";

import * as React from "react";
import { motion } from "motion/react";
import {
  AudioWaveform,
  CheckCircle2,
  Info,
  Layers,
  Loader2,
  Search,
  Sparkles,
  Volume2,
  X,
} from "lucide-react";
import {
  PRONUNCIATION_SOUND_PAIRS,
  PRONUNCIATION_WORD_FOCUS,
} from "@/data/pronunciation/pronunciationItems";
import { useLearningProgress } from "@/hooks/useLearningProgress";
import type {
  PronunciationSoundPair,
  PronunciationWordFocus,
} from "@/types/learning";
import {
  isBrowserSpeechSupported,
  speakEnglishPhrase,
} from "@/components/vocabulary/speechHelper";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/Card";
import { Input } from "@/components/ui/Input";
import { ModuleHeroCard } from "@/components/ui/ModuleHeroCard";
import {
  PaginationBar,
  paginateItems,
} from "@/components/ui/PaginationBar";
import { PANEL_TRANSITION } from "@/lib/ui/motionPresets";
import { cn } from "@/lib/utils/cn";

type PracticeTab = "sound_pairs" | "word_stress";

const SOUND_PAIRS_PAGE_SIZE = 4;
const WORD_STRESS_PAGE_SIZE = 6;

export function PronunciationLabClient() {
  const { isHydrated, logSkillPractice } = useLearningProgress();
  const [activeTab, setActiveTab] = React.useState<PracticeTab>("sound_pairs");
  const [searchQuery, setSearchQuery] = React.useState("");
  const [currentPage, setCurrentPage] = React.useState(1);
  const [speechRate, setSpeechRate] = React.useState<number>(0.85);
  const [sessionLogged, setSessionLogged] = React.useState(false);

  const [aiPairs, setAiPairs] = React.useState<PronunciationSoundPair[]>([]);
  const [aiWords, setAiWords] = React.useState<PronunciationWordFocus[]>([]);
  const [aiLoading, setAiLoading] = React.useState(false);
  const [aiNotice, setAiNotice] = React.useState<string | null>(null);

  const allPairs = React.useMemo(
    () => [...aiPairs, ...PRONUNCIATION_SOUND_PAIRS],
    [aiPairs]
  );
  const allWords = React.useMemo(
    () => [...aiWords, ...PRONUNCIATION_WORD_FOCUS],
    [aiWords]
  );

  const normalizedQuery = searchQuery.trim().toLowerCase();

  const filteredPairs = React.useMemo(() => {
    if (!normalizedQuery) return allPairs;
    return allPairs.filter(
      (pair) =>
        pair.title.toLowerCase().includes(normalizedQuery) ||
        pair.focusNote.toLowerCase().includes(normalizedQuery) ||
        pair.firstWord.word.toLowerCase().includes(normalizedQuery) ||
        pair.firstWord.meaning.toLowerCase().includes(normalizedQuery) ||
        pair.secondWord.word.toLowerCase().includes(normalizedQuery) ||
        pair.secondWord.meaning.toLowerCase().includes(normalizedQuery)
    );
  }, [allPairs, normalizedQuery]);

  const filteredWords = React.useMemo(() => {
    if (!normalizedQuery) return allWords;
    return allWords.filter(
      (item) =>
        item.word.toLowerCase().includes(normalizedQuery) ||
        item.meaning.toLowerCase().includes(normalizedQuery) ||
        item.stressPattern.toLowerCase().includes(normalizedQuery) ||
        item.tip.toLowerCase().includes(normalizedQuery)
    );
  }, [allWords, normalizedQuery]);

  if (!isHydrated) {
    return (
      <div className="space-y-4" aria-busy="true" aria-label="Memuat Pronunciation Lab">
        <div className="h-32 animate-pulse rounded-2xl bg-surface-subtle border border-border" />
        <div className="h-64 animate-pulse rounded-2xl bg-surface-subtle border border-border" />
      </div>
    );
  }

  const speechSupported = isBrowserSpeechSupported();

  const pagedPairs = paginateItems(
    filteredPairs,
    currentPage,
    SOUND_PAIRS_PAGE_SIZE
  );
  const pagedWords = paginateItems(
    filteredWords,
    currentPage,
    WORD_STRESS_PAGE_SIZE
  );

  const handleLogSession = () => {
    logSkillPractice({
      skill: "pronunciation",
      title: "Pronunciation: Sound Pairs & Word Stress",
      durationMinutes: 5,
      path: "/pronunciation",
    });
    setSessionLogged(true);
  };

  const handleGenerateAiItems = async () => {
    setAiLoading(true);
    setAiNotice(null);

    const excludeWords =
      activeTab === "sound_pairs"
        ? allPairs.flatMap((p) => [p.firstWord.word, p.secondWord.word])
        : allWords.map((w) => w.word);

    try {
      const res = await fetch("/api/pronunciation-practice", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          mode: activeTab,
          excludeWords,
        }),
      });

      const data = (await res.json()) as {
        pairs?: PronunciationSoundPair[];
        words?: PronunciationWordFocus[];
        fallback?: boolean;
        error?: string;
      };

      if (activeTab === "sound_pairs" && data.pairs && data.pairs.length > 0) {
        setAiPairs((prev) => [...data.pairs!, ...prev]);
        setSearchQuery("");
        setCurrentPage(1);
        setAiNotice(
          `Berhasil menambahkan ${data.pairs.length} pasangan bunyi baru dari AI Gemini ke urutan teratas!`
        );
      } else if (
        activeTab === "word_stress" &&
        data.words &&
        data.words.length > 0
      ) {
        setAiWords((prev) => [...data.words!, ...prev]);
        setSearchQuery("");
        setCurrentPage(1);
        setAiNotice(
          `Berhasil menambahkan ${data.words.length} kata suku kata & tekanan baru dari AI Gemini ke urutan teratas!`
        );
      } else {
        setAiNotice(
          data.error ??
            "Generator AI sedang tidak tersedia; tetap gunakan koleksi lokal yang sudah tersedia."
        );
      }
    } catch {
      setAiNotice(
        "Koneksi ke generator AI sedang terganggu; tetap gunakan koleksi lokal."
      );
    } finally {
      setAiLoading(false);
    }
  };

  return (
    <div className="space-y-6">
      <ModuleHeroCard
        compact
        badges={
          <>
            <Badge variant="indigo">
              <Volume2 className="h-3.5 w-3.5" aria-hidden="true" />
              Speech &amp; Phonetics Lab
            </Badge>
            <Badge variant="glass">{allPairs.length} pasangan bunyi</Badge>
            <Badge variant="glass">{allWords.length} pola suku kata</Badge>
          </>
        }
        title="Pronunciation Lab"
        description={`Latih kepekaan telinga dan pelafalan pada ${allPairs.length} pasangan bunyi mirip serta ${allWords.length} pola suku kata dan tekanan kata bahasa Inggris.`}
        actions={
          <div className="flex flex-wrap items-center gap-2 shrink-0">
            <div
              className="inline-flex rounded-xl border border-white/15 bg-white/10 p-1"
              role="group"
              aria-label="Kecepatan suara contoh"
            >
              <button
                type="button"
                onClick={() => setSpeechRate(0.7)}
                className={cn(
                  "rounded-lg px-3 py-1.5 text-xs font-semibold transition-colors cursor-pointer",
                  speechRate === 0.7
                    ? "bg-white text-navy-900"
                    : "text-slate-200 hover:text-white"
                )}
              >
                0.7x Lambat
              </button>
              <button
                type="button"
                onClick={() => setSpeechRate(0.85)}
                className={cn(
                  "rounded-lg px-3 py-1.5 text-xs font-semibold transition-colors cursor-pointer",
                  speechRate === 0.85
                    ? "bg-white text-navy-900"
                    : "text-slate-200 hover:text-white"
                )}
              >
                Normal
              </button>
            </div>

            {sessionLogged ? (
              <Badge className="h-9 rounded-xl border-emerald-300/40 bg-emerald-500/25 px-3 text-emerald-100">
                <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />
                Latihan (+5 mnt) tercatat
              </Badge>
            ) : (
              <Button
                type="button"
                size="sm"
                variant="accent"
                onClick={handleLogSession}
                className="h-9 rounded-xl px-3.5"
              >
                <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />
                Catat Latihan (+5 mnt)
              </Button>
            )}
          </div>
        }
        bodyClassName="space-y-4"
      >
        <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
          <div className="flex flex-wrap items-center gap-2">
            <Button
              type="button"
              size="sm"
              variant={activeTab === "sound_pairs" ? "primary" : "outline"}
              onClick={() => {
                setActiveTab("sound_pairs");
                setCurrentPage(1);
                setAiNotice(null);
              }}
            >
              <AudioWaveform className="h-4 w-4" aria-hidden="true" />
              Perbedaan Bunyi ({allPairs.length})
            </Button>
            <Button
              type="button"
              size="sm"
              variant={activeTab === "word_stress" ? "primary" : "outline"}
              onClick={() => {
                setActiveTab("word_stress");
                setCurrentPage(1);
                setAiNotice(null);
              }}
            >
              <Layers className="h-4 w-4" aria-hidden="true" />
              Suku Kata &amp; Tekanan ({allWords.length})
            </Button>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <div className="relative flex-1 min-w-[210px] sm:w-64">
              <Search
                className="pointer-events-none absolute left-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-ink-muted"
                aria-hidden="true"
              />
              <Input
                aria-label="Cari kata, arti, atau bunyi"
                placeholder={
                  activeTab === "sound_pairs"
                    ? "Cari kata atau bunyi (misal: peace, th)..."
                    : "Cari kata atau arti (misal: receipt, export)..."
                }
                value={searchQuery}
                onChange={(e) => {
                  setSearchQuery(e.target.value);
                  setCurrentPage(1);
                }}
                className="h-9 pl-8 pr-8 text-xs"
              />
              {searchQuery && (
                <button
                  type="button"
                  aria-label="Hapus pencarian"
                  onClick={() => {
                    setSearchQuery("");
                    setCurrentPage(1);
                  }}
                  className="absolute right-2.5 top-1/2 -translate-y-1/2 text-ink-muted hover:text-navy-900 cursor-pointer"
                >
                  <X className="h-3.5 w-3.5" aria-hidden="true" />
                </button>
              )}
            </div>

            <Button
              type="button"
              size="sm"
              variant="outline"
              disabled={aiLoading}
              onClick={() => void handleGenerateAiItems()}
            >
              {aiLoading ? (
                <Loader2
                  className="h-3.5 w-3.5 animate-spin text-accent-600"
                  aria-hidden="true"
                />
              ) : (
                <Sparkles
                  className="h-3.5 w-3.5 text-accent-600"
                  aria-hidden="true"
                />
              )}
              {aiLoading
                ? "Membuat Latihan AI..."
                : activeTab === "sound_pairs"
                ? "Tambah Pasangan (AI)"
                : "Tambah Kata (AI)"}
            </Button>
          </div>
        </div>

        {aiNotice && (
          <div className="lp-motion-enter flex items-start gap-2 rounded-xl border border-accent-500/25 bg-accent-50/70 px-3.5 py-2.5 text-xs text-navy-900">
            <Info
              className="mt-0.5 h-3.5 w-3.5 shrink-0 text-accent-600"
              aria-hidden="true"
            />
            <span>{aiNotice}</span>
          </div>
        )}

        {!speechSupported && (
          <div className="rounded-xl border border-warning-border bg-warning-bg p-3.5 text-xs text-navy-900">
            Browser Anda tidak mendukung fitur audio Web Speech API. Anda
            tetap dapat mempelajari panduan fonetik, suku kata, dan tekanan kata
            di bawah ini.
          </div>
        )}
      </ModuleHeroCard>

      <motion.div
        key={activeTab}
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={PANEL_TRANSITION}
      >
        {activeTab === "sound_pairs" ? (
        <section aria-labelledby="sound-pairs-heading" className="space-y-4">
          <div className="flex flex-wrap items-baseline justify-between gap-2">
            <div>
              <h2
                id="sound-pairs-heading"
                className="font-display text-lg font-bold text-navy-900"
              >
                Perbedaan Bunyi yang Sering Membingungkan
              </h2>
              <p className="text-sm text-ink-secondary">
                Putar kedua kata secara bergantian, perhatikan posisi
                bibir/lidah, lalu tirukan dengan lantang.
              </p>
            </div>
            {normalizedQuery && (
              <span className="text-xs font-medium text-ink-muted">
                Ditemukan {filteredPairs.length} pasangan cocok
              </span>
            )}
          </div>

          {filteredPairs.length === 0 ? (
            <Card>
              <CardContent className="flex flex-col items-center gap-3 p-8 text-center">
                <p className="text-sm text-ink-secondary">
                  Tidak ada pasangan bunyi yang cocok dengan &ldquo;{searchQuery}
                  &rdquo;.
                </p>
                <Button
                  type="button"
                  size="sm"
                  variant="outline"
                  onClick={() => {
                    setSearchQuery("");
                    setCurrentPage(1);
                  }}
                >
                  Tampilkan Semua ({allPairs.length})
                </Button>
              </CardContent>
            </Card>
          ) : (
            <div className="space-y-4">
              <div className="grid gap-4 md:grid-cols-2">
                {pagedPairs.pagedItems.map((pair) => (
                  <Card key={pair.id} interactive>
                    <CardHeader>
                      <div className="flex items-start justify-between gap-2">
                        <CardTitle className="text-base">{pair.title}</CardTitle>
                        {pair.isAi && (
                          <Badge variant="accent" className="shrink-0">
                            <Sparkles className="h-3 w-3" aria-hidden="true" />
                            AI
                          </Badge>
                        )}
                      </div>
                      <CardDescription className="text-xs leading-relaxed">
                        {pair.focusNote}
                      </CardDescription>
                    </CardHeader>
                    <CardContent className="grid gap-3 sm:grid-cols-2">
                      {[pair.firstWord, pair.secondWord].map((item) => (
                        <div
                          key={item.word}
                          className="rounded-xl border border-border bg-surface-subtle/50 p-3.5 space-y-2"
                        >
                          <div className="flex items-center justify-between gap-2">
                            <span className="font-display text-lg font-bold text-navy-900">
                              {item.word}
                            </span>
                            {speechSupported && (
                              <Button
                                type="button"
                                size="sm"
                                variant="outline"
                                aria-label={`Putar pelafalan ${item.word}`}
                                onClick={() =>
                                  speakEnglishPhrase(item.word, speechRate)
                                }
                              >
                                <Volume2
                                  className="h-3.5 w-3.5"
                                  aria-hidden="true"
                                />
                              </Button>
                            )}
                          </div>
                          <p className="text-xs font-medium text-accent-700">
                            {item.phoneticHint}
                          </p>
                          <p className="text-xs text-ink-secondary">
                            Arti: <strong>{item.meaning}</strong>
                          </p>
                          <div className="pt-1 border-t border-border/70">
                            <p className="text-xs text-navy-900">
                              {item.example}
                            </p>
                            {speechSupported && (
                              <button
                                type="button"
                                onClick={() =>
                                  speakEnglishPhrase(item.example, speechRate)
                                }
                                className="mt-1 text-[11px] font-semibold text-accent-700 hover:text-accent-600 cursor-pointer"
                              >
                                Putar contoh kalimat →
                              </button>
                            )}
                          </div>
                        </div>
                      ))}
                    </CardContent>
                  </Card>
                ))}
              </div>

              <PaginationBar
                currentPage={pagedPairs.safePage}
                totalPages={pagedPairs.totalPages}
                totalItems={filteredPairs.length}
                showingFrom={pagedPairs.showingFrom}
                showingTo={pagedPairs.showingTo}
                itemLabel="pasangan bunyi"
                onPageChange={setCurrentPage}
              />
            </div>
          )}
        </section>
      ) : (
        <section aria-labelledby="word-stress-heading" className="space-y-4">
          <div className="flex flex-wrap items-baseline justify-between gap-2">
            <div>
              <h2
                id="word-stress-heading"
                className="font-display text-lg font-bold text-navy-900"
              >
                Syllable Awareness &amp; Word Stress
              </h2>
              <p className="text-sm text-ink-secondary">
                Bagian yang ditulis dengan HURUF KAPITAL menunjukkan suku kata
                yang ditekankan lebih kuat.
              </p>
            </div>
            {normalizedQuery && (
              <span className="text-xs font-medium text-ink-muted">
                Ditemukan {filteredWords.length} kata cocok
              </span>
            )}
          </div>

          {filteredWords.length === 0 ? (
            <Card>
              <CardContent className="flex flex-col items-center gap-3 p-8 text-center">
                <p className="text-sm text-ink-secondary">
                  Tidak ada kata suku kata/tekanan yang cocok dengan &ldquo;
                  {searchQuery}&rdquo;.
                </p>
                <Button
                  type="button"
                  size="sm"
                  variant="outline"
                  onClick={() => {
                    setSearchQuery("");
                    setCurrentPage(1);
                  }}
                >
                  Tampilkan Semua ({allWords.length})
                </Button>
              </CardContent>
            </Card>
          ) : (
            <div className="space-y-4">
              <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {pagedWords.pagedItems.map((item) => {
                  const spokenWord = item.word
                    .replace(/\s*\([^)]*\)/g, "")
                    .trim();

                  return (
                    <Card key={item.id} interactive>
                      <CardContent className="p-5 space-y-3">
                        <div className="flex items-start justify-between gap-2">
                          <div>
                            <div className="flex flex-wrap items-center gap-1.5">
                              <h3 className="font-display text-lg font-bold text-navy-900">
                                {item.word}
                              </h3>
                              {item.isAi && (
                                <Badge variant="accent">
                                  <Sparkles
                                    className="h-3 w-3"
                                    aria-hidden="true"
                                  />
                                  AI
                                </Badge>
                              )}
                            </div>
                            <p className="text-xs text-ink-muted">
                              {item.syllableCount} suku kata • Arti:{" "}
                              {item.meaning}
                            </p>
                          </div>
                          {speechSupported && (
                            <Button
                              type="button"
                              size="sm"
                              variant="outline"
                              aria-label={`Dengarkan kata ${item.word}`}
                              onClick={() =>
                                speakEnglishPhrase(spokenWord, speechRate)
                              }
                            >
                              <Volume2 className="h-4 w-4" aria-hidden="true" />
                            </Button>
                          )}
                        </div>

                        <div className="rounded-xl border border-border bg-surface-subtle/60 p-3 space-y-1">
                          <p className="text-xs text-ink-muted">
                            Pemecahan suku kata:
                          </p>
                          <p className="font-display text-sm font-semibold text-navy-900">
                            {item.syllables}
                          </p>
                          <p className="text-xs text-accent-700 font-bold">
                            Tekanan: {item.stressPattern}
                          </p>
                        </div>

                        <p className="text-xs leading-relaxed text-ink-secondary">
                          {item.tip}
                        </p>
                      </CardContent>
                    </Card>
                  );
                })}
              </div>

              <PaginationBar
                currentPage={pagedWords.safePage}
                totalPages={pagedWords.totalPages}
                totalItems={filteredWords.length}
                showingFrom={pagedWords.showingFrom}
                showingTo={pagedWords.showingTo}
                itemLabel="kata"
                onPageChange={setCurrentPage}
              />
            </div>
          )}
        </section>
      )}
      </motion.div>
    </div>
  );
}
