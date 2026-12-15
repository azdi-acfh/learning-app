"use client";

import * as React from "react";
import Link from "next/link";
import { ArrowRight, Star, Volume2 } from "lucide-react";
import {
  SIXTEEN_TENSES_MAP,
  TENSE_ASPECT_AXES,
  TENSE_TIME_AXES,
  type TenseMapEntry,
} from "@/data/grammar/tensesMapData";
import { speakEnglishPhrase } from "@/components/vocabulary/speechHelper";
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

export interface TensesMapPanelProps {
  speechSupported: boolean;
}

export function TensesMapPanel({ speechSupported }: TensesMapPanelProps) {
  const [selectedId, setSelectedId] = React.useState<string>("simple-present");
  const [highlightCoreOnly, setHighlightCoreOnly] = React.useState(true);

  const selectedTense: TenseMapEntry =
    SIXTEEN_TENSES_MAP.find((item) => item.id === selectedId) ??
    SIXTEEN_TENSES_MAP[0];

  return (
    <div className="space-y-5">
      <Card variant="elevated">
        <CardHeader>
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <div className="space-y-1">
              <CardTitle className="text-lg">
                Peta 16 Tenses Ala Kampung Inggris (4 Waktu × 4 Aspek)
              </CardTitle>
              <CardDescription>
                Klik salah satu sel di matriks untuk membedah rumus (+ / - / ?), penanda waktu, dan contoh kalimatnya.
              </CardDescription>
            </div>

            <Button
              type="button"
              size="sm"
              variant={highlightCoreOnly ? "accent" : "outline"}
              onClick={() => setHighlightCoreOnly((prev) => !prev)}
              aria-pressed={highlightCoreOnly}
            >
              <Star className="h-3.5 w-3.5" aria-hidden="true" />
              {highlightCoreOnly
                ? "Sorot 5 Tenses Inti: Aktif"
                : "Sorot 5 Tenses Inti"}
            </Button>
          </div>
        </CardHeader>

        <CardContent className="space-y-4">
          <div className="overflow-x-auto rounded-xl border border-border">
            <table className="w-full min-w-[680px] border-collapse text-left">
              <thead>
                <tr className="border-b border-border bg-surface-subtle/60">
                  <th className="px-3.5 py-2.5 text-[11px] font-semibold uppercase tracking-wider text-ink-muted w-32">
                    Waktu \ Aspek
                  </th>
                  {TENSE_ASPECT_AXES.map((aspect) => (
                    <th
                      key={aspect}
                      className="px-3 py-2.5 text-xs font-semibold text-navy-900"
                    >
                      {aspect}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-border/70">
                {TENSE_TIME_AXES.map((timeAxis) => (
                  <tr key={timeAxis}>
                    <th
                      scope="row"
                      className="bg-surface-subtle/40 px-3.5 py-3 text-xs font-bold text-navy-900 align-middle"
                    >
                      {timeAxis}
                    </th>
                    {TENSE_ASPECT_AXES.map((aspectAxis) => {
                      const cell = SIXTEEN_TENSES_MAP.find(
                        (item) =>
                          item.timeAxis === timeAxis &&
                          item.aspectAxis === aspectAxis
                      );
                      if (!cell) return <td key={aspectAxis} />;

                      const isSelected = cell.id === selectedTense.id;
                      const isDimmed =
                        highlightCoreOnly && !cell.corePriority && !isSelected;

                      return (
                        <td key={cell.id} className="p-2 align-top">
                          <button
                            type="button"
                            onClick={() => setSelectedId(cell.id)}
                            aria-pressed={isSelected}
                            className={cn(
                              "w-full rounded-xl border p-2.5 text-left transition-all duration-150 cursor-pointer space-y-1.5",
                              isSelected
                                ? "border-navy-900 bg-navy-900 text-white lp-shadow-xs"
                                : cell.corePriority && highlightCoreOnly
                                ? "border-accent-300 bg-accent-50/60 text-navy-900 hover:border-accent-500"
                                : "border-border bg-surface text-navy-900 hover:border-border-strong hover:bg-surface-subtle/60",
                              isDimmed && "opacity-60 hover:opacity-100"
                            )}
                          >
                            <div className="flex items-center justify-between gap-1.5">
                              <span
                                className={cn(
                                  "text-[10px] font-semibold px-1.5 py-0.5 rounded-md",
                                  isSelected
                                    ? "bg-white/15 text-indigo-100"
                                    : "bg-surface-subtle text-ink-secondary"
                                )}
                              >
                                {cell.cefrLevel}
                              </span>
                              {cell.corePriority && (
                                <Star
                                  className={cn(
                                    "h-3 w-3 shrink-0 fill-current",
                                    isSelected
                                      ? "text-amber-300"
                                      : "text-accent-600"
                                  )}
                                  aria-label="Tenses Inti Harian"
                                />
                              )}
                            </div>
                            <p className="font-display text-xs font-bold leading-snug">
                              {cell.name}
                            </p>
                          </button>
                        </td>
                      );
                    })}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <p className="text-xs text-ink-muted">
            <strong>Tips Pare:</strong> Untuk komunikasi sehari-hari hingga level B1, kuasai dulu{" "}
            <strong className="text-navy-900">5 Tenses Inti</strong> bertanda bintang (*Simple Present, Present Continuous, Simple Past, Present Perfect, Simple Future*).
          </p>
        </CardContent>
      </Card>

      {/* Selected Tense Inspector */}
      <Card>
        <CardHeader>
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="space-y-1">
              <div className="flex flex-wrap items-center gap-2">
                <CardTitle className="text-lg">{selectedTense.name}</CardTitle>
                <Badge variant="navy">{selectedTense.cefrLevel}</Badge>
                {selectedTense.corePriority && (
                  <Badge variant="accent">5 Tenses Inti Harian</Badge>
                )}
              </div>
              <CardDescription className="text-sm text-ink-secondary">
                {selectedTense.functionId}
              </CardDescription>
            </div>
          </div>
        </CardHeader>

        <CardContent className="space-y-4">
          <div className="rounded-xl border border-accent-100 bg-accent-50/60 overflow-hidden">
            <div className="divide-y divide-accent-100/80 text-xs sm:text-sm">
              <div className="flex flex-col sm:flex-row sm:items-center gap-1 sm:gap-3 px-4 py-2.5">
                <span className="inline-flex w-24 shrink-0 font-bold text-success">
                  (+) Positif
                </span>
                <span className="font-medium text-navy-900">
                  {selectedTense.formulaPositive}
                </span>
              </div>
              <div className="flex flex-col sm:flex-row sm:items-center gap-1 sm:gap-3 px-4 py-2.5">
                <span className="inline-flex w-24 shrink-0 font-bold text-error">
                  (-) Negatif
                </span>
                <span className="font-medium text-navy-900">
                  {selectedTense.formulaNegative}
                </span>
              </div>
              <div className="flex flex-col sm:flex-row sm:items-center gap-1 sm:gap-3 px-4 py-2.5">
                <span className="inline-flex w-24 shrink-0 font-bold text-accent-700">
                  (?) Tanya
                </span>
                <span className="font-medium text-navy-900">
                  {selectedTense.formulaInterrogative}
                </span>
              </div>
            </div>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <div className="rounded-xl border border-border bg-surface-subtle/40 p-4 space-y-2">
              <p className="text-xs font-semibold uppercase tracking-wider text-ink-muted">
                Penanda Waktu (Time Signals)
              </p>
              <div className="flex flex-wrap gap-1.5">
                {selectedTense.timeSignals.map((signal) => (
                  <Badge key={signal} variant="neutral">
                    {signal}
                  </Badge>
                ))}
              </div>
            </div>

            <div className="rounded-xl border border-border bg-surface-subtle/40 p-4 space-y-1.5">
              <div className="flex items-start justify-between gap-2">
                <p className="text-xs font-semibold uppercase tracking-wider text-ink-muted">
                  Contoh Kalimat
                </p>
                {speechSupported && (
                  <button
                    type="button"
                    onClick={() => speakEnglishPhrase(selectedTense.example.english)}
                    aria-label={`Dengarkan contoh ${selectedTense.name}`}
                    className="inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-lg border border-border bg-surface text-ink-secondary hover:border-accent-200 hover:bg-accent-50 hover:text-accent-700 transition-colors cursor-pointer"
                  >
                    <Volume2 className="h-3.5 w-3.5" aria-hidden="true" />
                  </button>
                )}
              </div>
              <p className="font-display text-sm font-semibold text-navy-900">
                {selectedTense.example.english}
              </p>
              <p className="text-xs text-ink-secondary">
                {selectedTense.example.indonesian}
              </p>
            </div>
          </div>
        </CardContent>

        <CardFooter className="justify-between flex-wrap gap-3">
          <span className="text-xs text-ink-muted">
            Aspek: <strong>{selectedTense.timeAxis}</strong> •{" "}
            <strong>{selectedTense.aspectAxis}</strong>
          </span>
          <Link
            href={
              selectedTense.linkedGrammarTopicId
                ? `/grammar/${selectedTense.linkedGrammarTopicId}`
                : "/toefl?section=structure"
            }
            className="inline-flex h-9 items-center gap-1.5 rounded-xl bg-navy-900 px-3.5 text-xs font-semibold text-white transition-colors hover:bg-navy-800"
          >
            {selectedTense.linkedGrammarTopicId
              ? "Latih Topik Ini di Lab Drill"
              : "Uji Ketelitian di Simulasi TOEFL"}
            <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
          </Link>
        </CardFooter>
      </Card>
    </div>
  );
}
