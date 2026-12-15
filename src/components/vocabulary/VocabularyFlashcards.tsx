"use client";

import * as React from "react";
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  RefreshCw,
  RotateCcw,
  Volume2,
} from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { EASE_OUT_EXPO, SPRING_SMOOTH } from "@/lib/ui/motionPresets";
import type { VocabularyItem, VocabularyMasteryStatus } from "@/types/learning";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
} from "@/components/ui/Card";
import { ProgressBar } from "@/components/ui/ProgressBar";
import { speakEnglishPhrase } from "@/components/vocabulary/speechHelper";

export interface VocabularyFlashcardsProps {
  items: VocabularyItem[];
  vocabularyStatus: Record<string, VocabularyMasteryStatus>;
  speechSupported: boolean;
  onChangeStatus: (wordId: string, status: VocabularyMasteryStatus) => void;
  onLogPracticeSession: (summaryTitle: string, minutes: number) => void;
}

type DeckMode = "review" | "all";

export function VocabularyFlashcards({
  items,
  vocabularyStatus,
  speechSupported,
  onChangeStatus,
  onLogPracticeSession,
}: VocabularyFlashcardsProps) {
  const [deckMode, setDeckMode] = React.useState<DeckMode>("review");
  const [currentIndex, setCurrentIndex] = React.useState(0);
  const [isFlipped, setIsFlipped] = React.useState(false);
  const [reviewedInSession, setReviewedInSession] = React.useState(0);
  const [sessionLogged, setSessionLogged] = React.useState(false);

  const reviewItems = React.useMemo(
    () =>
      items.filter(
        (item) => (vocabularyStatus[item.id] ?? "unseen") !== "mastered"
      ),
    [items, vocabularyStatus]
  );

  const deck = deckMode === "review" ? reviewItems : items;
  const safeIndex = deck.length > 0 ? Math.min(currentIndex, deck.length - 1) : 0;
  const currentCard = deck[safeIndex];

  const handleSwitchMode = (nextMode: DeckMode) => {
    setDeckMode(nextMode);
    setCurrentIndex(0);
    setIsFlipped(false);
  };

  const handleMove = (delta: number) => {
    if (deck.length === 0) return;
    setCurrentIndex((prev) => (prev + delta + deck.length) % deck.length);
    setIsFlipped(false);
  };

  const handleMarkAndAdvance = (status: VocabularyMasteryStatus) => {
    if (!currentCard) return;
    onChangeStatus(currentCard.id, status);
    setReviewedInSession((prev) => prev + 1);
    setIsFlipped(false);

    if (deck.length > 1) {
      setCurrentIndex((prev) => (prev + 1) % deck.length);
    }
  };

  const handleRecordSession = () => {
    const countLabel =
      reviewedInSession > 0
        ? `Flashcard review (${reviewedInSession} kartu)`
        : "Latihan flashcard kosakata";
    onLogPracticeSession(countLabel, 5);
    setSessionLogged(true);
  };

  return (
    <div className="space-y-5">
      <Card>
        <CardContent className="flex flex-col gap-4 p-5 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex flex-wrap items-center gap-2">
            <Button
              type="button"
              size="sm"
              variant={deckMode === "review" ? "primary" : "outline"}
              onClick={() => handleSwitchMode("review")}
            >
              Ulangi Belum Dikuasai ({reviewItems.length})
            </Button>
            <Button
              type="button"
              size="sm"
              variant={deckMode === "all" ? "primary" : "outline"}
              onClick={() => handleSwitchMode("all")}
            >
              Semua Kata ({items.length})
            </Button>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {sessionLogged ? (
              <Badge variant="success" dot>
                Sesi (+5 mnt) tercatat hari ini
              </Badge>
            ) : (
              <Button
                type="button"
                size="sm"
                variant="accent"
                onClick={handleRecordSession}
              >
                <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />
                Catat Sesi Review (+5 mnt)
              </Button>
            )}
          </div>
        </CardContent>
      </Card>

      {!currentCard ? (
        <Card variant="elevated">
          <CardContent className="p-8 text-center space-y-4">
            <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl bg-success-bg text-success">
              <CheckCircle2 className="h-6 w-6" aria-hidden="true" />
            </div>
            <div className="space-y-1.5 max-w-md mx-auto">
              <h3 className="font-display text-lg font-bold text-navy-900">
                Semua kata di filter ini sudah dikuasai
              </h3>
              <p className="text-sm text-ink-secondary">
                Anda dapat beralih ke mode <strong>Semua Kata</strong> untuk
                mengulang kembali kosakata yang sudah dikuasai.
              </p>
            </div>
            <Button
              type="button"
              variant="primary"
              onClick={() => handleSwitchMode("all")}
            >
              <RotateCcw className="h-4 w-4" aria-hidden="true" />
              Buka Semua Kata
            </Button>
          </CardContent>
        </Card>
      ) : (
        <Card variant="elevated" className="overflow-hidden">
          <CardHeader>
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <Badge variant="navy">{currentCard.level}</Badge>
                <Badge variant="accent">{currentCard.category}</Badge>
                <Badge variant="neutral">{currentCard.partOfSpeech}</Badge>
              </div>
              <span className="text-xs font-medium text-ink-muted tabular-nums">
                Kartu {safeIndex + 1} dari {deck.length}
              </span>
            </div>
            <ProgressBar
              value={safeIndex + 1}
              max={deck.length}
              size="sm"
              variant="accent"
              className="pt-2"
            />
          </CardHeader>

          <CardContent className="space-y-5">
            <AnimatePresence mode="wait" initial={false}>
              <motion.div
                key={currentCard.id}
                initial={{ opacity: 0, x: 16 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -16 }}
                transition={{ duration: 0.18, ease: EASE_OUT_EXPO }}
                className="lp-perspective"
              >
                <motion.div
                  animate={{ rotateY: isFlipped ? 180 : 0 }}
                  transition={SPRING_SMOOTH}
                  style={{ transformStyle: "preserve-3d" }}
                  className="grid"
                >
                  {/* Front Face */}
                  <div
                    aria-hidden={isFlipped}
                    className="lp-flip-face rounded-2xl border border-border bg-surface-subtle/50 p-6 sm:p-10 text-center flex flex-col items-center justify-center space-y-4 min-h-[220px]"
                  >
                    <p className="text-xs font-semibold uppercase tracking-wider text-ink-muted">
                      Kata Bahasa Inggris
                    </p>
                    <div className="space-y-3">
                      <h3 className="font-display text-3xl sm:text-4xl font-bold text-navy-900">
                        {currentCard.word}
                      </h3>
                      <p className="text-sm text-ink-muted">
                        Panduan baca: /{currentCard.pronunciationHint}/
                      </p>
                      {speechSupported && (
                        <div>
                          <Button
                            type="button"
                            size="sm"
                            variant="outline"
                            tabIndex={isFlipped ? -1 : 0}
                            disabled={isFlipped}
                            onClick={() => speakEnglishPhrase(currentCard.word)}
                          >
                            <Volume2 className="h-4 w-4" aria-hidden="true" />
                            Dengarkan
                          </Button>
                        </div>
                      )}
                    </div>
                  </div>

                  {/* Back Face */}
                  <div
                    aria-hidden={!isFlipped}
                    className="lp-flip-face lp-flip-back rounded-2xl border border-accent-100 bg-surface-subtle/60 p-6 sm:p-10 text-center flex flex-col items-center justify-center space-y-4 min-h-[220px]"
                  >
                    <p className="text-xs font-semibold uppercase tracking-wider text-accent-700">
                      Arti &amp; Contoh Kalimat
                    </p>
                    <div className="space-y-3 max-w-lg mx-auto w-full">
                      <h3 className="font-display text-2xl sm:text-3xl font-bold text-navy-900">
                        {currentCard.indonesianMeaning}
                      </h3>
                      <div className="rounded-xl border border-border bg-surface p-4 text-left space-y-1">
                        <p className="font-display text-sm font-semibold text-navy-900">
                          {currentCard.exampleSentence}
                        </p>
                        <p className="text-xs text-ink-secondary">
                          {currentCard.exampleTranslation}
                        </p>
                      </div>
                    </div>
                  </div>
                </motion.div>
              </motion.div>
            </AnimatePresence>

            <div className="flex justify-center">
              <Button
                type="button"
                variant="secondary"
                onClick={() => setIsFlipped((prev) => !prev)}
              >
                <RefreshCw className="h-4 w-4" aria-hidden="true" />
                {isFlipped ? "Lihat Kata" : "Balik Kartu"}
              </Button>
            </div>

            <div className="flex flex-wrap items-center justify-center gap-3">
              <Button
                type="button"
                variant="outline"
                onClick={() => handleMarkAndAdvance("learning")}
              >
                Masih Belajar
              </Button>
              <Button
                type="button"
                variant="accent"
                onClick={() => handleMarkAndAdvance("mastered")}
              >
                <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
                Sudah Dikuasai
              </Button>
            </div>
          </CardContent>

          <CardFooter className="justify-between">
            <Button
              type="button"
              size="sm"
              variant="ghost"
              onClick={() => handleMove(-1)}
            >
              <ArrowLeft className="h-4 w-4" aria-hidden="true" />
              Sebelumnya
            </Button>
            <CardDescription className="text-xs text-center">
              Review sederhana MVP • Diulas sesi ini: {reviewedInSession}
            </CardDescription>
            <Button
              type="button"
              size="sm"
              variant="ghost"
              onClick={() => handleMove(1)}
            >
              Berikutnya
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Button>
          </CardFooter>
        </Card>
      )}
    </div>
  );
}
