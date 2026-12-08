"use client";

import Link from "next/link";
import {
  BarChart3,
  BookOpen,
  CheckCircle2,
  Clock,
  FileEdit,
  SpellCheck,
} from "lucide-react";
import { SKILL_CATALOG, getSkillMetadata } from "@/data/curriculum";
import { STARTER_LESSONS } from "@/data/lessons/starterLessons";
import { STARTER_VOCABULARY } from "@/data/vocabulary/starterVocabulary";
import { useLearningProgress } from "@/hooks/useLearningProgress";
import { Badge } from "@/components/ui/Badge";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/Card";
import { ProgressBar } from "@/components/ui/ProgressBar";

function formatShortDate(iso: string): string {
  try {
    return new Intl.DateTimeFormat("id-ID", {
      day: "numeric",
      month: "short",
      year: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    }).format(new Date(iso));
  } catch {
    return iso;
  }
}

export function ProgressOverviewClient() {
  const {
    state,
    isHydrated,
    skillStats,
    masteredVocabCount,
    learningVocabCount,
  } = useLearningProgress();

  if (!isHydrated) {
    return (
      <div className="space-y-4" aria-busy="true" aria-label="Memuat Progress">
        <div className="h-32 animate-pulse rounded-2xl bg-surface-subtle border border-border" />
        <div className="h-64 animate-pulse rounded-2xl bg-surface-subtle border border-border" />
      </div>
    );
  }

  const totalMinutesAllTime = state.activities.reduce(
    (sum, entry) => sum + entry.durationMinutes,
    0
  );

  return (
    <div className="space-y-6">
      <Card variant="navy">
        <CardContent className="p-6 sm:p-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div className="space-y-1.5">
            <div className="flex items-center gap-2">
              <BarChart3 className="h-5 w-5 text-indigo-300" aria-hidden="true" />
              <h2 className="font-display text-2xl font-bold text-white">
                Ringkasan Perkembangan Belajar
              </h2>
            </div>
            <p className="text-sm text-slate-200">
              Seluruh angka di bawah dihitung langsung dari aktivitas, kuis,
              kosakata, dan draft tulisan nyata yang tersimpan di browser Anda.
            </p>
          </div>
          <Badge className="border-white/20 bg-white/10 text-white shrink-0">
            Level Awal: {state.profile.startingLevel}
          </Badge>
        </CardContent>
      </Card>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <Card>
          <CardContent className="p-5 flex items-center gap-3.5">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-accent-50 text-accent-700">
              <Clock className="h-5 w-5" aria-hidden="true" />
            </div>
            <div>
              <p className="text-xs font-medium text-ink-muted">
                Total Waktu Tercatat
              </p>
              <p className="font-display text-lg font-bold text-navy-900 tabular-nums">
                {totalMinutesAllTime} menit
              </p>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-5 flex items-center gap-3.5">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-success-bg text-success">
              <CheckCircle2 className="h-5 w-5" aria-hidden="true" />
            </div>
            <div>
              <p className="text-xs font-medium text-ink-muted">
                Lesson Selesai
              </p>
              <p className="font-display text-lg font-bold text-navy-900 tabular-nums">
                {state.completedLessonIds.length} / {STARTER_LESSONS.length}
              </p>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-5 flex items-center gap-3.5">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-navy-100 text-navy-900">
              <BookOpen className="h-5 w-5" aria-hidden="true" />
            </div>
            <div>
              <p className="text-xs font-medium text-ink-muted">
                Kosakata Dikuasai
              </p>
              <p className="font-display text-lg font-bold text-navy-900 tabular-nums">
                {masteredVocabCount} /{" "}
                {STARTER_VOCABULARY.length + state.customVocabulary.length}
              </p>
              <p className="text-[11px] text-ink-muted">
                +{learningVocabCount} sedang dipelajari
              </p>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-5 flex items-center gap-3.5">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-info-bg text-info">
              <SpellCheck className="h-5 w-5" aria-hidden="true" />
            </div>
            <div>
              <p className="text-xs font-medium text-ink-muted">
                Kuis & Draft Tulisan
              </p>
              <p className="font-display text-lg font-bold text-navy-900 tabular-nums">
                {state.quizAttempts.length} kuis • {state.writingDrafts.length}{" "}
                draft
              </p>
            </div>
          </CardContent>
        </Card>
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle>Aktivitas per Keterampilan (7 Skill)</CardTitle>
            <CardDescription>
              Rekap durasi dan jumlah sesi latihan yang benar-benar tercatat.
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-3">
            {SKILL_CATALOG.map((skill) => {
              const stats = skillStats[skill.id];
              return (
                <div
                  key={skill.id}
                  className="rounded-xl border border-border bg-surface-subtle/40 p-3.5 space-y-2"
                >
                  <div className="flex items-center justify-between gap-2">
                    <div className="flex items-center gap-2">
                      <Link
                        href={skill.href}
                        className="font-display text-sm font-semibold text-navy-900 hover:text-accent-600"
                      >
                        {skill.label}
                      </Link>
                      {skill.priority === "primary" && (
                        <Badge variant="accent">Prioritas</Badge>
                      )}
                    </div>
                    <span className="text-xs text-ink-secondary tabular-nums">
                      {stats.totalMinutes} mnt • {stats.sessionsCount} sesi •{" "}
                      {stats.quizCount} kuis
                    </span>
                  </div>
                  <ProgressBar
                    value={stats.totalMinutes}
                    max={60}
                    size="sm"
                    variant={skill.priority === "primary" ? "accent" : "navy"}
                  />
                </div>
              );
            })}
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Riwayat Hasil Kuis Terbaru</CardTitle>
            <CardDescription>
              Skor latihan Grammar, Reading, Listening, dan Writing.
            </CardDescription>
          </CardHeader>
          <CardContent>
            {state.quizAttempts.length === 0 ? (
              <div className="rounded-xl border border-dashed border-border-strong bg-surface-subtle/50 p-6 text-center space-y-1.5">
                <p className="font-display text-sm font-semibold text-navy-900">
                  Belum ada riwayat kuis
                </p>
                <p className="text-xs text-ink-secondary">
                  Kerjakan kuis di modul Grammar, Reading, atau Listening untuk
                  melihat skor Anda di sini.
                </p>
              </div>
            ) : (
              <ul className="divide-y divide-border/70 rounded-xl border border-border">
                {state.quizAttempts.slice(0, 8).map((attempt) => {
                  const skillMeta = getSkillMetadata(attempt.skill);
                  const pct = Math.round(
                    (attempt.score / attempt.totalQuestions) * 100
                  );

                  return (
                    <li
                      key={attempt.id}
                      className="flex items-center justify-between gap-3 px-4 py-3 text-sm"
                    >
                      <div className="min-w-0 space-y-0.5">
                        <div className="flex items-center gap-2">
                          <Badge variant="navy">
                            {skillMeta?.label ?? attempt.skill}
                          </Badge>
                          <span className="font-medium text-navy-900 truncate">
                            {attempt.lessonId}
                          </span>
                        </div>
                        <p className="text-xs text-ink-muted">
                          {formatShortDate(attempt.attemptedAt)}
                        </p>
                      </div>
                      <Badge variant={pct >= 70 ? "success" : "warning"}>
                        {attempt.score}/{attempt.totalQuestions} ({pct}%)
                      </Badge>
                    </li>
                  );
                })}
              </ul>
            )}
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <div className="flex items-center justify-between gap-2">
            <div className="flex items-center gap-2">
              <FileEdit className="h-4 w-4 text-navy-900" aria-hidden="true" />
              <CardTitle>Draft Tulisan Tersimpan</CardTitle>
            </div>
            <Link
              href="/writing"
              className="text-xs font-semibold text-accent-700 hover:text-accent-600"
            >
              Buka Writing Studio →
            </Link>
          </div>
        </CardHeader>
        <CardContent>
          {state.writingDrafts.length === 0 ? (
            <p className="text-sm text-ink-secondary">
              Belum ada draft tulisan tersimpan.
            </p>
          ) : (
            <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {state.writingDrafts.map((draft) => (
                <div
                  key={draft.id}
                  className="rounded-xl border border-border bg-surface-subtle/40 p-3.5 space-y-1.5"
                >
                  <p className="font-display text-xs font-bold text-navy-900">
                    {draft.title}
                  </p>
                  <p className="text-xs text-ink-secondary line-clamp-3">
                    {draft.content}
                  </p>
                  <p className="text-[11px] text-ink-muted">
                    Diperbarui: {formatShortDate(draft.updatedAt)}
                  </p>
                </div>
              ))}
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
