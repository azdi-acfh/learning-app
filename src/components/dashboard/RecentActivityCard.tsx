"use client";

import * as React from "react";
import { History, RotateCcw, Trash2 } from "lucide-react";
import { getSkillMetadata } from "@/data/curriculum";
import type { ActivityEntry } from "@/types/learning";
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

export interface RecentActivityCardProps {
  activities: ActivityEntry[];
  onUndoActivity: (activityId: string) => void;
  onResetAllProgress: () => void;
}

function formatActivityTime(isoString: string): string {
  try {
    return new Intl.DateTimeFormat("id-ID", {
      day: "numeric",
      month: "short",
      hour: "2-digit",
      minute: "2-digit",
    }).format(new Date(isoString));
  } catch {
    return isoString;
  }
}

export function RecentActivityCard({
  activities,
  onUndoActivity,
  onResetAllProgress,
}: RecentActivityCardProps) {
  const [confirmReset, setConfirmReset] = React.useState(false);
  const recent = activities.slice(0, 6);

  return (
    <Card>
      <CardHeader>
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <History className="h-4 w-4 text-navy-900" aria-hidden="true" />
            <CardTitle className="text-lg">Aktivitas Belajar Terbaru</CardTitle>
          </div>
          <Badge variant="neutral">{activities.length} total catatan</Badge>
        </div>
        <CardDescription>
          Riwayat belajar nyata yang tersimpan di browser Anda.
        </CardDescription>
      </CardHeader>

      <CardContent>
        {recent.length === 0 ? (
          <div className="rounded-xl border border-dashed border-border-strong bg-surface-subtle/50 p-6 text-center space-y-2">
            <p className="font-display text-sm font-semibold text-navy-900">
              Belum ada aktivitas belajar tercatat
            </p>
            <p className="text-xs leading-relaxed text-ink-secondary max-w-md mx-auto">
              Mulailah dengan menyelesaikan salah satu blok di{" "}
              <strong>Rencana Belajar Hari Ini</strong> dan klik tombol{" "}
              <strong>Catat</strong> untuk merekam sesi pertama Anda.
            </p>
          </div>
        ) : (
          <ul className="divide-y divide-border/70 rounded-xl border border-border">
            {recent.map((entry) => {
              const skillMeta = getSkillMetadata(entry.skill);

              return (
                <li
                  key={entry.id}
                  className="flex items-center justify-between gap-3 px-4 py-3"
                >
                  <div className="min-w-0 space-y-1">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="text-sm font-medium text-navy-900 truncate">
                        {entry.title}
                      </span>
                      <Badge variant="accent">
                        {skillMeta?.label ?? entry.skill}
                      </Badge>
                    </div>
                    <p className="text-xs text-ink-muted">
                      +{entry.durationMinutes} menit •{" "}
                      {formatActivityTime(entry.recordedAt)}
                    </p>
                  </div>

                  <Button
                    type="button"
                    size="sm"
                    variant="ghost"
                    aria-label={`Hapus catatan ${entry.title}`}
                    onClick={() => onUndoActivity(entry.id)}
                  >
                    <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                  </Button>
                </li>
              );
            })}
          </ul>
        )}
      </CardContent>

      <CardFooter className="flex-wrap justify-between">
        <span className="text-xs text-ink-muted">
          Data tersimpan lokal di browser ini.
        </span>

        {!confirmReset ? (
          <Button
            type="button"
            size="sm"
            variant="outline"
            onClick={() => setConfirmReset(true)}
          >
            <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
            Reset Data Lokal
          </Button>
        ) : (
          <div className="flex items-center gap-2">
            <span className="text-xs font-medium text-error">
              Hapus seluruh progress lokal?
            </span>
            <Button
              type="button"
              size="sm"
              variant="danger"
              onClick={() => {
                onResetAllProgress();
                setConfirmReset(false);
              }}
            >
              Ya, Reset
            </Button>
            <Button
              type="button"
              size="sm"
              variant="ghost"
              onClick={() => setConfirmReset(false)}
            >
              Batal
            </Button>
          </div>
        )}
      </CardFooter>
    </Card>
  );
}
