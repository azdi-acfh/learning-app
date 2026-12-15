"use client";

import * as React from "react";
import Link from "next/link";
import {
  AlertCircle,
  ArrowLeft,
  ArrowRight,
  BookmarkCheck,
  BookmarkPlus,
  BookOpen,
  CheckCircle2,
  Clock,
  Eye,
  EyeOff,
  Lightbulb,
  Loader2,
  RotateCcw,
  Search,
  Shuffle,
  Sparkles,
  Square,
  Volume2,
  X,
} from "lucide-react";
import { READING_PASSAGES } from "@/data/reading/readingPassages";
import { useLearningProgress } from "@/hooks/useLearningProgress";
import {
  countReadingWords,
  tokenizeParagraphForLookup,
} from "@/lib/reading/readingUtils";
import { getTopicQuizSummary } from "@/lib/storage/learningStorage";
import type {
  DictionaryLookupResult,
  ReadingPassage,
  ReadingVocabularyNote,
  VocabularyItem,
} from "@/types/learning";
import {
  isBrowserSpeechSupported,
  speakEnglishPhrase,
  speakEnglishSequence,
  stopSpeech,
} from "@/components/vocabulary/speechHelper";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/Card";
import { cn } from "@/lib/utils/cn";

export interface ReadingDetailClientProps {
  passage: ReadingPassage;
  onBackToCatalog?: () => void;
  hideBackLink?: boolean;
  onRequestNextTopic?: () => void;
  isLoadingNextTopic?: boolean;
}

const READ_TEMPOS = [
  { label: "0.75x", value: 0.75 },
  { label: "0.9x", value: 0.9 },
  { label: "1.1x", value: 1.1 },
] as const;

interface InstantLookupState {
  word: string;
  meaning: string;
  phonetic?: string;
  partOfSpeech: VocabularyItem["partOfSpeech"];
  exampleSentence: string;
  exampleTranslation: string;
  sourceLabel: string;
}

export function ReadingDetailClient({
  passage,
  onBackToCatalog,
  hideBackLink = false,
  onRequestNextTopic,
  isLoadingNextTopic = false,
}: ReadingDetailClientProps) {
  const { state, isHydrated, recordQuizResult, addCustomVocabulary } =
    useLearningProgress();
  const [showSummary, setShowSummary] = React.useState(false);
  const [largeFont, setLargeFont] = React.useState(false);

  // Audio Read-Along state
  const [speechRate, setSpeechRate] = React.useState<number>(0.9);
  const [activeParagraphIdx, setActiveParagraphIdx] = React.useState<
    number | null
  >(null);
  const [playingVocabKey, setPlayingVocabKey] = React.useState<string | null>(
    null
  );

  // Click-to-Lookup Instant Dictionary state
  const [lookupLoadingWord, setLookupLoadingWord] = React.useState<
    string | null
  >(null);
  const [lookupError, setLookupError] = React.useState<string | null>(null);
  const [lookupCard, setLookupCard] = React.useState<InstantLookupState | null>(
    null
  );
  const lookupCacheRef = React.useRef<Map<string, InstantLookupState>>(new Map());

  // Quiz state
  const [selectedAnswers, setSelectedAnswers] = React.useState<
    Record<string, number>
  >({});
  const [submitted, setSubmitted] = React.useState(false);
  const [validationMessage, setValidationMessage] = React.useState<
    string | null
  >(null);

  React.useEffect(() => {
    return () => {
      stopSpeech();
    };
  }, []);

  if (!isHydrated) {
    return (
      <div className="space-y-4" aria-busy="true" aria-label="Memuat bacaan">
        <div className="h-36 animate-pulse rounded-2xl bg-surface-subtle border border-border" />
        <div className="h-64 animate-pulse rounded-2xl bg-surface-subtle border border-border" />
      </div>
    );
  }

  const speechSupported = isBrowserSpeechSupported();
  const wordCount = countReadingWords(passage.textParagraphs);
  const summary = getTopicQuizSummary(state.quizAttempts, passage.id);
  const nextPassage = !passage.isAi
    ? READING_PASSAGES.find((item) => item.order === passage.order + 1)
    : undefined;

  const savedCustomWordsLower = new Set(
    state.customVocabulary.map((item) => item.word.toLowerCase())
  );

  const keyVocabularyWords = passage.keyVocabulary.map((v) => v.word);

  const handleStopAudio = () => {
    stopSpeech();
    setActiveParagraphIdx(null);
    setPlayingVocabKey(null);
  };

  const startParagraphPlayback = (rateOverride?: number) => {
    const rate = rateOverride ?? speechRate;
    setPlayingVocabKey(null);
    speakEnglishSequence(passage.textParagraphs, {
      rate,
      onLineStart: (idx) => setActiveParagraphIdx(idx),
      onEnd: () => setActiveParagraphIdx(null),
    });
  };

  const handleToggleReadAlong = () => {
    if (activeParagraphIdx !== null) {
      handleStopAudio();
      return;
    }
    startParagraphPlayback();
  };

  const handleSelectTempo = (nextRate: number) => {
    setSpeechRate(nextRate);
    if (activeParagraphIdx !== null) {
      stopSpeech();
      startParagraphPlayback(nextRate);
    }
  };

  const handleToggleWordAudio = (key: string, englishText: string) => {
    if (playingVocabKey === key) {
      handleStopAudio();
      return;
    }
    setActiveParagraphIdx(null);
    speakEnglishPhrase(englishText, speechRate, {
      onStart: () => setPlayingVocabKey(key),
      onEnd: () => setPlayingVocabKey(null),
    });
  };

  const handleSaveCustomVocab = (input: {
    word: string;
    partOfSpeech?: VocabularyItem["partOfSpeech"];
    meaning: string;
    example?: string;
    exampleTranslation?: string;
  }) => {
    if (savedCustomWordsLower.has(input.word.toLowerCase())) return;
    addCustomVocabulary({
      word: input.word,
      partOfSpeech: input.partOfSpeech ?? "expression",
      indonesianMeaning: input.meaning,
      pronunciationHint: "Disimpan dari bacaan Reading Corner",
      exampleSentence: input.example ?? input.word,
      exampleTranslation:
        input.exampleTranslation ??
        `Contoh kata '${input.word}' dari bacaan ${passage.title}.`,
      usageNote: `Reading: ${passage.title}`,
      level: passage.level,
    });
  };

  const handleLookupWord = async (rawLookupWord: string) => {
    const word = rawLookupWord.trim().toLowerCase();
    if (!word) return;

    setLookupError(null);

    // 1. Instant local match inside passage keyVocabulary or cache
    const cached = lookupCacheRef.current.get(word);
    if (cached) {
      setLookupCard(cached);
      return;
    }

    const exactMatch = passage.keyVocabulary.find(
      (item) => item.word.toLowerCase() === word
    );
    if (exactMatch) {
      const localCard: InstantLookupState = {
        word: exactMatch.word,
        meaning: exactMatch.meaning,
        partOfSpeech: exactMatch.partOfSpeech ?? "expression",
        exampleSentence: exactMatch.example ?? exactMatch.word,
        exampleTranslation:
          exactMatch.exampleTranslation ??
          `Kosakata penting pada bacaan "${passage.title}".`,
        sourceLabel: "Kosakata Bacaan",
      };
      lookupCacheRef.current.set(word, localCard);
      setLookupCard(localCard);
      return;
    }

    // 2. Hybrid lookup via /api/dictionary
    setLookupLoadingWord(word);
    try {
      const response = await fetch(
        `/api/dictionary?q=${encodeURIComponent(word)}&dir=en-id`
      );
      const payload = (await response.json()) as {
        result?: DictionaryLookupResult;
        error?: string;
      };

      if (!response.ok || !payload.result) {
        const phraseFallback = passage.keyVocabulary.find((item) =>
          item.word
            .toLowerCase()
            .split(/[\s/]+/)
            .some((part) => part === word)
        );
        if (phraseFallback) {
          const fallbackCard: InstantLookupState = {
            word: phraseFallback.word,
            meaning: phraseFallback.meaning,
            partOfSpeech: phraseFallback.partOfSpeech ?? "expression",
            exampleSentence: phraseFallback.example ?? phraseFallback.word,
            exampleTranslation:
              phraseFallback.exampleTranslation ??
              `Frasa kunci pada bacaan "${passage.title}".`,
            sourceLabel: "Frasa Bacaan",
          };
          lookupCacheRef.current.set(word, fallbackCard);
          setLookupCard(fallbackCard);
          return;
        }

        setLookupError(
          payload.error ??
            `Arti kata "${word}" belum ditemukan saat ini. Coba kata dasar lain atau buka menu Vocabulary.`
        );
        return;
      }

      const d = payload.result;
      const cardData: InstantLookupState = {
        word: d.word,
        meaning: d.translation,
        phonetic: d.phonetic,
        partOfSpeech: d.partOfSpeech,
        exampleSentence: d.exampleSentence || d.word,
        exampleTranslation: d.exampleTranslation || d.translation,
        sourceLabel: "Kamus Instan",
      };
      lookupCacheRef.current.set(word, cardData);
      setLookupCard(cardData);
    } catch {
      setLookupError(
        `Gagal mencari arti kata "${word}". Periksa koneksi lalu coba lagi.`
      );
    } finally {
      setLookupLoadingWord(null);
    }
  };

  const handleSelectOption = (questionId: string, optionIndex: number) => {
    if (submitted) return;
    setSelectedAnswers((prev) => ({ ...prev, [questionId]: optionIndex }));
    if (validationMessage) setValidationMessage(null);
  };

  const handleSubmit = (event: React.FormEvent) => {
    event.preventDefault();

    const hasUnanswered = passage.questions.some(
      (q) => typeof selectedAnswers[q.id] !== "number"
    );
    if (hasUnanswered) {
      setValidationMessage(
        "Jawab semua pertanyaan pemahaman terlebih dahulu sebelum memeriksa hasil."
      );
      return;
    }

    const score = passage.questions.reduce(
      (total, q) => total + (selectedAnswers[q.id] === q.correctIndex ? 1 : 0),
      0
    );

    setValidationMessage(null);
    setSubmitted(true);
    recordQuizResult({
      lessonId: passage.id,
      skill: "reading",
      title: `Reading: ${passage.title}`,
      score,
      totalQuestions: passage.questions.length,
      durationMinutes: passage.estimatedMinutes,
      path: passage.isAi ? "/reading" : `/reading/${passage.id}`,
    });
  };

  const handleReset = () => {
    setSelectedAnswers({});
    setSubmitted(false);
    setValidationMessage(null);
  };

  const currentScore = submitted
    ? passage.questions.reduce(
        (total, q) => total + (selectedAnswers[q.id] === q.correctIndex ? 1 : 0),
        0
      )
    : 0;

  return (
    <div className="space-y-6">
      {!hideBackLink && (
        <div>
          {onBackToCatalog ? (
            <Button
              type="button"
              variant="ghost"
              size="sm"
              onClick={() => {
                handleStopAudio();
                onBackToCatalog();
              }}
            >
              <ArrowLeft className="h-4 w-4" aria-hidden="true" />
              Kembali ke Reading Corner
            </Button>
          ) : (
            <Link
              href="/reading"
              className="inline-flex items-center gap-1.5 text-sm font-medium text-ink-secondary hover:text-navy-900"
            >
              <ArrowLeft className="h-4 w-4" aria-hidden="true" />
              Kembali ke Reading Corner
            </Link>
          )}
        </div>
      )}

      <Card variant="navy">
        <CardContent className="p-6 sm:p-8 space-y-3.5">
          <div className="flex flex-wrap items-center gap-2">
            <Badge className="border-white/20 bg-white/10 text-white">
              {passage.category}
            </Badge>
            <Badge className="border-indigo-300/30 bg-indigo-500/25 text-indigo-100">
              {passage.level}
            </Badge>
            {passage.isAi && (
              <Badge className="border-accent-300/40 bg-accent-500/25 text-white">
                <Sparkles className="h-3 w-3" aria-hidden="true" />
                AI Kustom
              </Badge>
            )}
            <Badge className="border-white/20 bg-white/10 text-white">
              <Clock className="h-3.5 w-3.5" aria-hidden="true" />
              {passage.estimatedMinutes} menit • ~{wordCount} kata
            </Badge>
            {summary && (
              <Badge className="border-emerald-300/40 bg-emerald-500/25 text-emerald-100">
                Skor Terbaik: {summary.bestScore}/{summary.totalQuestions}
              </Badge>
            )}
          </div>

          <h2 className="font-display text-2xl sm:text-3xl font-bold text-white">
            {passage.title}
          </h2>
          <p className="text-sm sm:text-base text-slate-200 leading-relaxed">
            <strong>Tujuan Membaca:</strong> {passage.readingGoal}
          </p>

          {passage.readingTip && (
            <div className="rounded-xl border border-white/15 bg-white/10 px-3.5 py-2.5 flex items-start gap-2.5 text-xs text-slate-100">
              <Lightbulb
                className="mt-0.5 h-4 w-4 shrink-0 text-amber-300"
                aria-hidden="true"
              />
              <p className="leading-relaxed">
                <strong>Strategi Membaca:</strong> {passage.readingTip}
              </p>
            </div>
          )}
        </CardContent>
      </Card>

      <div className="grid gap-6 lg:grid-cols-3">
        <Card variant="elevated" className="lg:col-span-2">
          <CardHeader>
            <div className="flex flex-wrap items-center justify-between gap-2">
              <CardTitle className="text-lg">Teks Bacaan Interaktif</CardTitle>

              <div className="flex flex-wrap items-center gap-2">
                {speechSupported && (
                  <>
                    <div
                      role="group"
                      aria-label="Kecepatan bacaan"
                      className="inline-flex rounded-lg border border-border bg-surface-subtle p-0.5 text-[11px]"
                    >
                      {READ_TEMPOS.map((opt) => (
                        <button
                          key={opt.value}
                          type="button"
                          onClick={() => handleSelectTempo(opt.value)}
                          className={cn(
                            "rounded-md px-2 py-1 font-medium transition-colors cursor-pointer",
                            speechRate === opt.value
                              ? "bg-surface text-navy-900 lp-shadow-xs"
                              : "text-ink-muted hover:text-navy-900"
                          )}
                        >
                          {opt.label}
                        </button>
                      ))}
                    </div>

                    <Button
                      type="button"
                      size="sm"
                      variant={
                        activeParagraphIdx !== null ? "danger" : "outline"
                      }
                      onClick={handleToggleReadAlong}
                    >
                      {activeParagraphIdx !== null ? (
                        <>
                          <Square className="h-3.5 w-3.5" aria-hidden="true" />
                          Hentikan Audio
                        </>
                      ) : (
                        <>
                          <Volume2 className="h-3.5 w-3.5" aria-hidden="true" />
                          Dengarkan Bacaan
                        </>
                      )}
                    </Button>
                  </>
                )}

                <Button
                  type="button"
                  size="sm"
                  variant={largeFont ? "primary" : "outline"}
                  aria-pressed={largeFont}
                  onClick={() => setLargeFont((prev) => !prev)}
                  title="Ubah ukuran huruf bacaan"
                >
                  {largeFont ? "A+" : "A"}
                </Button>

                <Button
                  type="button"
                  size="sm"
                  variant="outline"
                  onClick={() => setShowSummary((prev) => !prev)}
                >
                  {showSummary ? (
                    <>
                      <EyeOff className="h-3.5 w-3.5" aria-hidden="true" />
                      Sembunyikan Ringkasan
                    </>
                  ) : (
                    <>
                      <Eye className="h-3.5 w-3.5" aria-hidden="true" />
                      Ringkasan ID
                    </>
                  )}
                </Button>
              </div>
            </div>
            <CardDescription>
              Klik kata bahasa Inggris mana saja pada teks untuk melihat arti
              kamus instan dan menyimpannya ke Vocabulary.
            </CardDescription>
          </CardHeader>

          <CardContent className="space-y-4">
            <div className="rounded-2xl border border-border bg-surface-subtle/40 p-5 sm:p-6 space-y-4">
              {passage.textParagraphs.map((paragraph, pIdx) => {
                const isParagraphPlaying = activeParagraphIdx === pIdx;
                const tokens = tokenizeParagraphForLookup(
                  paragraph,
                  keyVocabularyWords
                );

                return (
                  <p
                    key={`${pIdx}-${paragraph}`}
                    className={cn(
                      "rounded-lg px-2 py-1 -mx-2 transition-colors leading-relaxed text-navy-900 font-medium",
                      largeFont ? "text-lg sm:text-xl" : "text-base sm:text-lg",
                      isParagraphPlaying &&
                        "bg-accent-50/80 ring-1 ring-accent-200"
                    )}
                  >
                    {tokens.map((tok, tIdx) => {
                      if (!tok.lookupWord) {
                        return (
                          <React.Fragment key={tIdx}>{tok.text}</React.Fragment>
                        );
                      }

                      return (
                        <button
                          key={tIdx}
                          type="button"
                          onClick={() => void handleLookupWord(tok.lookupWord)}
                          title={`Cek arti "${tok.lookupWord}"`}
                          className={cn(
                            "inline rounded px-0.5 transition-colors cursor-pointer hover:bg-accent-100/80 hover:text-accent-700",
                            tok.isKeyVocab &&
                              "underline decoration-accent-500/70 decoration-dotted underline-offset-4 font-semibold"
                          )}
                        >
                          {tok.text}
                        </button>
                      );
                    })}
                  </p>
                );
              })}
            </div>

            {lookupLoadingWord && (
              <div
                role="status"
                className="flex items-center gap-2 rounded-xl border border-border bg-surface px-4 py-3 text-xs text-ink-secondary"
              >
                <Loader2
                  className="h-4 w-4 animate-spin text-accent-600"
                  aria-hidden="true"
                />
                <span>
                  Mencari arti kata{" "}
                  <strong className="text-navy-900">
                    &ldquo;{lookupLoadingWord}&rdquo;
                  </strong>{" "}
                  di kamus...
                </span>
              </div>
            )}

            {lookupError && (
              <div
                role="alert"
                className="flex items-center justify-between gap-2 rounded-xl border border-warning-border bg-warning-bg px-4 py-2.5 text-xs text-navy-900"
              >
                <span>{lookupError}</span>
                <button
                  type="button"
                  onClick={() => setLookupError(null)}
                  aria-label="Tutup pesan kamus"
                  className="text-ink-muted hover:text-navy-900 cursor-pointer"
                >
                  <X className="h-3.5 w-3.5" aria-hidden="true" />
                </button>
              </div>
            )}

            {lookupCard && (
              <div
                role="status"
                className="lp-motion-enter rounded-xl border border-accent-200 bg-surface p-4 space-y-2.5 lp-shadow-xs"
              >
                <div className="flex flex-wrap items-start justify-between gap-2">
                  <div className="space-y-0.5">
                    <div className="flex flex-wrap items-center gap-2">
                      <Search
                        className="h-3.5 w-3.5 text-accent-600"
                        aria-hidden="true"
                      />
                      <span className="font-display text-base font-bold text-navy-900">
                        {lookupCard.word}
                      </span>
                      {lookupCard.phonetic && (
                        <span className="text-xs text-ink-muted">
                          {lookupCard.phonetic}
                        </span>
                      )}
                      <Badge variant="neutral">{lookupCard.partOfSpeech}</Badge>
                      <Badge variant="accent">{lookupCard.sourceLabel}</Badge>
                    </div>
                    <p className="text-sm font-semibold text-navy-900 pt-0.5">
                      Arti: {lookupCard.meaning}
                    </p>
                  </div>

                  <div className="flex items-center gap-1.5">
                    {speechSupported && (
                      <Button
                        type="button"
                        size="sm"
                        variant={
                          playingVocabKey === "lookup-card"
                            ? "danger"
                            : "outline"
                        }
                        onClick={() =>
                          handleToggleWordAudio("lookup-card", lookupCard.word)
                        }
                      >
                        <Volume2 className="h-3.5 w-3.5" aria-hidden="true" />
                        Dengar
                      </Button>
                    )}

                    <Button
                      type="button"
                      size="sm"
                      variant={
                        savedCustomWordsLower.has(lookupCard.word.toLowerCase())
                          ? "outline"
                          : "accent"
                      }
                      disabled={savedCustomWordsLower.has(
                        lookupCard.word.toLowerCase()
                      )}
                      onClick={() =>
                        handleSaveCustomVocab({
                          word: lookupCard.word,
                          partOfSpeech: lookupCard.partOfSpeech,
                          meaning: lookupCard.meaning,
                          example: lookupCard.exampleSentence,
                          exampleTranslation: lookupCard.exampleTranslation,
                        })
                      }
                    >
                      {savedCustomWordsLower.has(
                        lookupCard.word.toLowerCase()
                      ) ? (
                        <>
                          <BookmarkCheck
                            className="h-3.5 w-3.5 text-success"
                            aria-hidden="true"
                          />
                          Tersimpan
                        </>
                      ) : (
                        <>
                          <BookmarkPlus
                            className="h-3.5 w-3.5"
                            aria-hidden="true"
                          />
                          Simpan
                        </>
                      )}
                    </Button>

                    <button
                      type="button"
                      onClick={() => setLookupCard(null)}
                      aria-label="Tutup Kamus Instan"
                      className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-border text-ink-muted hover:text-navy-900 cursor-pointer"
                    >
                      <X className="h-3.5 w-3.5" aria-hidden="true" />
                    </button>
                  </div>
                </div>

                {lookupCard.exampleSentence && (
                  <p className="text-xs text-ink-secondary">
                    Contoh: <em>&ldquo;{lookupCard.exampleSentence}&rdquo;</em>
                    {lookupCard.exampleTranslation
                      ? ` — ${lookupCard.exampleTranslation}`
                      : ""}
                  </p>
                )}
              </div>
            )}

            {showSummary && (
              <div className="rounded-xl border border-info-border bg-info-bg/60 p-4 text-sm text-navy-900">
                <p className="font-semibold mb-1">Ringkasan Bahasa Indonesia</p>
                <p className="leading-relaxed text-ink-secondary">
                  {passage.indonesianSummary}
                </p>
              </div>
            )}
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <div className="flex items-center gap-2">
              <BookOpen className="h-4 w-4 text-accent-600" aria-hidden="true" />
              <CardTitle>Kosakata Penting</CardTitle>
            </div>
            <CardDescription>
              Putar pengucapan atau simpan langsung ke Vocabulary (/vocabulary).
            </CardDescription>
          </CardHeader>
          <CardContent>
            <ul className="space-y-3">
              {passage.keyVocabulary.map((vocab: ReadingVocabularyNote, idx) => {
                const vocabKey = `sidebar-vocab-${idx}`;
                const isSaved = savedCustomWordsLower.has(
                  vocab.word.toLowerCase()
                );
                const isPlaying = playingVocabKey === vocabKey;

                return (
                  <li
                    key={vocab.word}
                    className="rounded-xl border border-border bg-surface-subtle/50 p-3 space-y-2"
                  >
                    <div className="flex items-start justify-between gap-2">
                      <div className="min-w-0">
                        <p className="font-display text-sm font-bold text-navy-900">
                          {vocab.word}
                        </p>
                        {vocab.partOfSpeech && (
                          <span className="text-[10px] font-medium uppercase tracking-wider text-ink-muted">
                            {vocab.partOfSpeech}
                          </span>
                        )}
                        <p className="text-xs text-ink-secondary pt-0.5">
                          {vocab.meaning}
                        </p>
                      </div>

                      {speechSupported && (
                        <button
                          type="button"
                          onClick={() =>
                            handleToggleWordAudio(vocabKey, vocab.word)
                          }
                          aria-label={`Dengarkan kata ${vocab.word}`}
                          className={cn(
                            "inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-lg border transition-colors cursor-pointer",
                            isPlaying
                              ? "border-error-border bg-error-bg text-error"
                              : "border-border bg-surface text-navy-900 hover:bg-surface-muted"
                          )}
                        >
                          {isPlaying ? (
                            <Square className="h-3 w-3" aria-hidden="true" />
                          ) : (
                            <Volume2 className="h-3.5 w-3.5" aria-hidden="true" />
                          )}
                        </button>
                      )}
                    </div>

                    <Button
                      type="button"
                      size="sm"
                      fullWidth
                      variant={isSaved ? "outline" : "accent"}
                      disabled={isSaved}
                      onClick={() =>
                        handleSaveCustomVocab({
                          word: vocab.word,
                          partOfSpeech: vocab.partOfSpeech,
                          meaning: vocab.meaning,
                          example: vocab.example,
                          exampleTranslation: vocab.exampleTranslation,
                        })
                      }
                    >
                      {isSaved ? (
                        <>
                          <BookmarkCheck
                            className="h-3.5 w-3.5 text-success"
                            aria-hidden="true"
                          />
                          Tersimpan di Vocabulary
                        </>
                      ) : (
                        <>
                          <BookmarkPlus
                            className="h-3.5 w-3.5"
                            aria-hidden="true"
                          />
                          Simpan ke Vocabulary
                        </>
                      )}
                    </Button>
                  </li>
                );
              })}
            </ul>
          </CardContent>
        </Card>
      </div>

      <Card variant="elevated">
        <CardHeader>
          <CardTitle className="text-lg">Pertanyaan Pemahaman</CardTitle>
          <CardDescription>
            Pilih jawaban yang tepat berdasarkan isi bacaan di atas.
          </CardDescription>
        </CardHeader>

        <form onSubmit={handleSubmit}>
          <CardContent className="space-y-5">
            {passage.questions.map((q, idx) => {
              const selected = selectedAnswers[q.id];
              const isCorrect = submitted && selected === q.correctIndex;

              return (
                <div
                  key={q.id}
                  className="rounded-xl border border-border bg-surface-subtle/40 p-4 space-y-3"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <p className="text-sm font-semibold text-navy-900">
                      {idx + 1}. {q.question}
                    </p>
                    {q.skillTag && (
                      <Badge variant="neutral" className="shrink-0">
                        {q.skillTag}
                      </Badge>
                    )}
                  </div>

                  <div className="grid gap-2 sm:grid-cols-3">
                    {q.options.map((opt, optIdx) => {
                      const isSelected = selected === optIdx;
                      const showRight = submitted && optIdx === q.correctIndex;
                      const showWrong =
                        submitted && isSelected && optIdx !== q.correctIndex;

                      return (
                        <button
                          key={opt}
                          type="button"
                          disabled={submitted}
                          onClick={() => handleSelectOption(q.id, optIdx)}
                          className={cn(
                            "rounded-xl border px-3.5 py-2.5 text-left text-sm font-medium transition-colors cursor-pointer disabled:cursor-default",
                            showRight
                              ? "border-success bg-success-bg text-success"
                              : showWrong
                              ? "border-error bg-error-bg text-error"
                              : isSelected
                              ? "border-accent-600 bg-accent-50 text-accent-700"
                              : "border-border-strong bg-surface text-navy-900 hover:bg-surface-subtle"
                          )}
                        >
                          {opt}
                        </button>
                      );
                    })}
                  </div>

                  {submitted && (
                    <div
                      role="status"
                      className={cn(
                        "flex items-start gap-2 rounded-xl border px-3.5 py-2.5 text-xs leading-relaxed",
                        isCorrect
                          ? "border-success-border bg-success-bg/70 text-navy-900"
                          : "border-warning-border bg-warning-bg/70 text-navy-900"
                      )}
                    >
                      {isCorrect ? (
                        <CheckCircle2
                          className="mt-0.5 h-4 w-4 shrink-0 text-success"
                          aria-hidden="true"
                        />
                      ) : (
                        <AlertCircle
                          className="mt-0.5 h-4 w-4 shrink-0 text-warning"
                          aria-hidden="true"
                        />
                      )}
                      <p>
                        <strong>
                          {isCorrect
                            ? "Benar!"
                            : `Jawaban benar: "${q.options[q.correctIndex]}".`}
                        </strong>{" "}
                        {q.explanation}
                      </p>
                    </div>
                  )}
                </div>
              );
            })}

            {validationMessage && (
              <div
                role="alert"
                className="flex items-center gap-2 rounded-xl border border-warning-border bg-warning-bg px-4 py-3 text-sm font-medium text-navy-900"
              >
                <AlertCircle className="h-4 w-4 shrink-0 text-warning" aria-hidden="true" />
                <span>{validationMessage}</span>
              </div>
            )}

            {submitted && (
              <div
                role="status"
                className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-success-border bg-success-bg/60 p-4"
              >
                <div>
                  <p className="font-display text-base font-bold text-navy-900">
                    Skor Pemahaman: {currentScore} / {passage.questions.length}
                  </p>
                  <p className="text-xs text-ink-secondary">
                    Hasil bacaan sudah tercatat di riwayat progress Anda.
                  </p>
                </div>
                <Badge variant="success">
                  {Math.round((currentScore / passage.questions.length) * 100)}%
                </Badge>
              </div>
            )}
          </CardContent>

          <CardFooter className="flex-wrap justify-between gap-3">
            {!submitted ? (
              <>
                <span className="text-xs text-ink-muted">
                  Jawab seluruh pertanyaan di atas untuk melihat pembahasan.
                </span>
                <Button type="submit" variant="accent">
                  Periksa &amp; Simpan Hasil
                </Button>
              </>
            ) : (
              <>
                <Button type="button" variant="outline" onClick={handleReset}>
                  <RotateCcw className="h-4 w-4" aria-hidden="true" />
                  Ulangi Kuis
                </Button>
                {onRequestNextTopic ? (
                  <Button
                    type="button"
                    variant="primary"
                    isLoading={isLoadingNextTopic}
                    disabled={isLoadingNextTopic}
                    onClick={() => {
                      handleStopAudio();
                      onRequestNextTopic();
                    }}
                  >
                    <Shuffle className="h-4 w-4" aria-hidden="true" />
                    Ganti Topik Berikutnya
                  </Button>
                ) : onBackToCatalog ? (
                  <Button
                    type="button"
                    variant="primary"
                    onClick={() => {
                      handleStopAudio();
                      onBackToCatalog();
                    }}
                  >
                    Kembali ke Reading Corner
                  </Button>
                ) : nextPassage ? (
                  <Link
                    href={`/reading/${nextPassage.id}`}
                    className="inline-flex h-10 items-center gap-2 rounded-xl bg-navy-900 px-4 text-sm font-medium text-white hover:bg-navy-800"
                  >
                    Bacaan Berikutnya
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </Link>
                ) : (
                  <Link
                    href="/reading"
                    className="inline-flex h-10 items-center gap-2 rounded-xl bg-navy-900 px-4 text-sm font-medium text-white hover:bg-navy-800"
                  >
                    Kembali ke Reading Corner
                  </Link>
                )}
              </>
            )}
          </CardFooter>
        </form>
      </Card>
    </div>
  );
}
