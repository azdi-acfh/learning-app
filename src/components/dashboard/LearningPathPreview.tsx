import Link from "next/link";
import { ArrowRight, CheckCircle2, Lock, PlayCircle, Sparkles } from "lucide-react";
import { STARTER_LESSONS } from "@/data/lessons/starterLessons";
import { getLessonStatus } from "@/lib/storage/learningStorage";
import type { LessonStatus, StarterLevel } from "@/types/learning";
import { Badge, type BadgeVariant } from "@/components/ui/Badge";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/Card";

export interface LearningPathPreviewProps {
  startingLevel: StarterLevel;
  completedLessonIds: string[];
  inProgressLessonIds: string[];
}

const STATUS_BADGE: Record<
  LessonStatus,
  { label: string; variant: BadgeVariant }
> = {
  completed: { label: "Selesai", variant: "success" },
  in_progress: { label: "Sedang Dipelajari", variant: "accent" },
  available: { label: "Siap Dipelajari", variant: "info" },
  locked: { label: "Terkunci", variant: "neutral" },
};

export function LearningPathPreview({
  startingLevel,
  completedLessonIds,
  inProgressLessonIds,
}: LearningPathPreviewProps) {
  const previewLessons = STARTER_LESSONS.slice(0, 4);

  return (
    <Card>
      <CardHeader>
        <div className="flex flex-wrap items-center justify-between gap-2">
          <CardTitle className="text-lg">Pratinjau Learning Path</CardTitle>
          <Badge variant="accent">Mulai: {startingLevel}</Badge>
        </div>
        <CardDescription>
          Urutan materi awal dari Pre-A1 ke A1 dengan status kemajuan nyata
          Anda.
        </CardDescription>
      </CardHeader>

      <CardContent className="space-y-3">
        {previewLessons.map((lesson) => {
          const status = getLessonStatus(lesson, {
            completedLessonIds,
            inProgressLessonIds,
          });
          const badge = STATUS_BADGE[status];
          const isUnlocked = status !== "locked";

          return (
            <div
              key={lesson.id}
              className="flex items-start justify-between gap-3 rounded-xl border border-border bg-surface-subtle/40 p-3.5"
            >
              <div className="flex items-start gap-3 min-w-0">
                <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-navy-900 text-xs font-bold text-white">
                  {lesson.order}
                </span>
                <div className="min-w-0 space-y-1">
                  <div className="flex flex-wrap items-center gap-1.5">
                    {isUnlocked ? (
                      <Link
                        href={`/learning-path/${lesson.id}`}
                        className="font-display text-sm font-semibold text-navy-900 hover:text-accent-600 transition-colors"
                      >
                        {lesson.title}
                      </Link>
                    ) : (
                      <p className="font-display text-sm font-semibold text-navy-900">
                        {lesson.title}
                      </p>
                    )}
                    <Badge variant="navy">{lesson.level}</Badge>
                    <Badge variant="neutral">{lesson.estimatedMinutes} mnt</Badge>
                  </div>
                  <p className="text-xs leading-relaxed text-ink-secondary">
                    {lesson.description}
                  </p>
                </div>
              </div>

              <div className="shrink-0">
                <Badge variant={badge.variant}>
                  {status === "locked" && (
                    <Lock className="h-3 w-3" aria-hidden="true" />
                  )}
                  {status === "completed" && (
                    <CheckCircle2 className="h-3 w-3" aria-hidden="true" />
                  )}
                  {(status === "available" || status === "in_progress") && (
                    <PlayCircle className="h-3 w-3" aria-hidden="true" />
                  )}
                  {badge.label}
                </Badge>
              </div>
            </div>
          );
        })}
      </CardContent>

      <CardFooter>
        <span className="inline-flex items-center gap-1.5 text-xs text-ink-muted">
          <Sparkles className="h-3.5 w-3.5 text-accent-600" aria-hidden="true" />
          Selesaikan lesson berurutan untuk membuka materi berikutnya.
        </span>
        <Link
          href="/learning-path"
          className="inline-flex items-center gap-1.5 text-xs font-semibold text-accent-700 hover:text-accent-600"
        >
          Buka Learning Path
          <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
        </Link>
      </CardFooter>
    </Card>
  );
}
