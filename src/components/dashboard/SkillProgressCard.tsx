import Link from "next/link";
import { SKILL_CATALOG } from "@/data/curriculum";
import type { SkillComputedStats } from "@/lib/storage/learningStorage";
import type { SkillId } from "@/types/learning";
import { Badge } from "@/components/ui/Badge";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/Card";
import { ProgressBar } from "@/components/ui/ProgressBar";

export interface SkillProgressCardProps {
  skillStats: Record<SkillId, SkillComputedStats>;
}

const WEEKLY_SKILL_REFERENCE_MINUTES = 30;

export function SkillProgressCard({ skillStats }: SkillProgressCardProps) {
  return (
    <Card>
      <CardHeader>
        <div className="flex flex-wrap items-center justify-between gap-2">
          <CardTitle className="text-lg">Ringkasan 7 Keterampilan</CardTitle>
          <Badge variant="navy">Data Nyata</Badge>
        </div>
        <CardDescription>
          Dihitung dari aktivitas belajar dan latihan yang benar-benar tercatat
          di penyimpanan lokal.
        </CardDescription>
      </CardHeader>

      <CardContent className="space-y-4">
        <div className="space-y-3.5">
          {SKILL_CATALOG.map((skill) => {
            const stats = skillStats[skill.id];
            const hasActivity = stats.sessionsCount > 0 || stats.quizCount > 0;

            return (
              <div
                key={skill.id}
                className="rounded-xl border border-border bg-surface-subtle/40 p-3.5 space-y-2"
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex items-center gap-2">
                    <Link
                      href={skill.href}
                      className="font-display text-sm font-semibold text-navy-900 hover:text-accent-600 transition-colors"
                    >
                      {skill.label}
                    </Link>
                    {skill.priority === "primary" && (
                      <Badge variant="accent">Prioritas</Badge>
                    )}
                  </div>
                  <span className="text-xs font-medium text-ink-secondary tabular-nums">
                    {hasActivity
                      ? `${stats.totalMinutes} mnt • ${stats.sessionsCount} sesi`
                      : "Belum ada aktivitas"}
                  </span>
                </div>

                <ProgressBar
                  value={stats.totalMinutes}
                  max={WEEKLY_SKILL_REFERENCE_MINUTES}
                  size="sm"
                  variant={skill.priority === "primary" ? "accent" : "navy"}
                />
              </div>
            );
          })}
        </div>
      </CardContent>
    </Card>
  );
}
