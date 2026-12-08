import Link from "next/link";
import {
  ArrowRight,
  CheckCircle2,
  Clock,
  Lock,
  PlayCircle,
  RotateCcw,
} from "lucide-react";
import { getSkillMetadata } from "@/data/curriculum";
import type { LessonItem, LessonStatus } from "@/types/learning";
import { Badge, type BadgeVariant } from "@/components/ui/Badge";
import { Card, CardContent } from "@/components/ui/Card";
import { cn } from "@/lib/utils/cn";

export interface LessonCardProps {
  lesson: LessonItem;
  status: LessonStatus;
  prerequisiteTitles: string[];
}

const STATUS_META: Record<
  LessonStatus,
  { label: string; variant: BadgeVariant }
> = {
  completed: { label: "Selesai", variant: "success" },
  in_progress: { label: "Sedang Dipelajari", variant: "accent" },
  available: { label: "Tersedia", variant: "info" },
  locked: { label: "Terkunci", variant: "neutral" },
};

export function LessonCard({
  lesson,
  status,
  prerequisiteTitles,
}: LessonCardProps) {
  const skillMeta = getSkillMetadata(lesson.skill);
  const statusMeta = STATUS_META[status];
  const isLocked = status === "locked";

  return (
    <Card
      className={cn(
        "transition-colors",
        status === "in_progress" && "border-accent-500/60 ring-1 ring-accent-500/20",
        status === "completed" && "border-success-border/80",
        isLocked && "bg-surface-subtle/50"
      )}
    >
      <CardContent className="p-5 sm:p-6">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-start gap-4 min-w-0">
            <div
              className={cn(
                "flex h-10 w-10 shrink-0 items-center justify-center rounded-xl font-display text-sm font-bold",
                status === "completed"
                  ? "bg-success-bg text-success border border-success-border"
                  : isLocked
                  ? "bg-surface-muted text-ink-muted border border-border"
                  : "bg-navy-900 text-white"
              )}
            >
              {status === "completed" ? (
                <CheckCircle2 className="h-5 w-5" aria-hidden="true" />
              ) : isLocked ? (
                <Lock className="h-4 w-4" aria-hidden="true" />
              ) : (
                lesson.order
              )}
            </div>

            <div className="min-w-0 space-y-1.5">
              <div className="flex flex-wrap items-center gap-2">
                <h3 className="font-display text-base font-bold text-navy-900">
                  {lesson.title}
                </h3>
                <Badge variant="navy">{lesson.level}</Badge>
                {skillMeta && <Badge variant="neutral">{skillMeta.label}</Badge>}
                <Badge variant={statusMeta.variant} dot>
                  {statusMeta.label}
                </Badge>
              </div>

              <p className="text-sm leading-relaxed text-ink-secondary">
                {lesson.description}
              </p>

              <div className="flex flex-wrap items-center gap-3 pt-0.5 text-xs text-ink-muted">
                <span className="inline-flex items-center gap-1">
                  <Clock className="h-3.5 w-3.5" aria-hidden="true" />
                  Estimasi {lesson.estimatedMinutes} menit
                </span>
                {isLocked && prerequisiteTitles.length > 0 && (
                  <span className="text-warning font-medium">
                    Prasyarat: Selesaikan &ldquo;{prerequisiteTitles.join(", ")}&rdquo;
                  </span>
                )}
              </div>
            </div>
          </div>

          <div className="shrink-0">
            {isLocked ? (
              <span className="inline-flex h-10 items-center gap-2 rounded-xl border border-border bg-surface-subtle px-4 text-sm font-medium text-ink-muted cursor-not-allowed">
                <Lock className="h-4 w-4" aria-hidden="true" />
                Terkunci
              </span>
            ) : (
              <Link
                href={`/learning-path/${lesson.id}`}
                className={cn(
                  "inline-flex h-10 items-center gap-2 rounded-xl px-4 text-sm font-medium transition-colors",
                  status === "completed"
                    ? "border border-border-strong bg-surface text-navy-900 hover:bg-surface-subtle"
                    : status === "in_progress"
                    ? "bg-accent-600 text-white hover:bg-accent-700"
                    : "bg-navy-900 text-white hover:bg-navy-800"
                )}
              >
                {status === "completed" ? (
                  <>
                    <RotateCcw className="h-4 w-4" aria-hidden="true" />
                    Tinjau Ulang
                  </>
                ) : status === "in_progress" ? (
                  <>
                    <PlayCircle className="h-4 w-4" aria-hidden="true" />
                    Lanjutkan
                  </>
                ) : (
                  <>
                    Mulai Lesson
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </>
                )}
              </Link>
            )}
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
