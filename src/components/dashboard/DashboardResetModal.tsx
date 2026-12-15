"use client";

import * as React from "react";
import { AlertTriangle, Download, RotateCcw, Trash2, X } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useDialogAccessibility } from "@/hooks/useDialogAccessibility";
import { SPRING_SMOOTH } from "@/lib/ui/motionPresets";
import type { LearningProgressState } from "@/types/learning";
import { Button } from "@/components/ui/Button";

export interface DashboardResetModalProps {
  isOpen: boolean;
  hasTodayActivities: boolean;
  todayMinutes: number;
  completedLessonsCount: number;
  state: LearningProgressState;
  onClose: () => void;
  onResetToday: () => void;
  onResetAll: () => void;
}

export function DashboardResetModal({
  isOpen,
  hasTodayActivities,
  todayMinutes,
  completedLessonsCount,
  state,
  onClose,
  onResetToday,
  onResetAll,
}: DashboardResetModalProps) {
  const dialogRef = React.useRef<HTMLDivElement>(null);
  const [confirmTotalReset, setConfirmTotalReset] = React.useState(false);

  const handleClose = React.useCallback(() => {
    setConfirmTotalReset(false);
    onClose();
  }, [onClose]);

  useDialogAccessibility(isOpen, dialogRef, handleClose);

  const handleDownloadBackup = () => {
    const payload = JSON.stringify(state, null, 2);
    const blob = new Blob([payload], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const anchor = document.createElement("a");
    anchor.href = url;
    anchor.download = `lingopath-backup-${new Date().toISOString().slice(0, 10)}.json`;
    document.body.appendChild(anchor);
    anchor.click();
    anchor.remove();
    URL.revokeObjectURL(url);
  };

  const handleResetToday = () => {
    onResetToday();
    handleClose();
  };

  const handleConfirmResetAll = () => {
    setConfirmTotalReset(false);
    onClose();
    onResetAll();
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.16 }}
          className="fixed inset-0 z-50 flex items-center justify-center bg-navy-950/40 p-4 backdrop-blur-sm"
          onMouseDown={(event) => {
            if (event.target === event.currentTarget) {
              handleClose();
            }
          }}
        >
          <motion.div
            ref={dialogRef}
            role="dialog"
            aria-modal="true"
            aria-labelledby="dashboard-reset-title"
            initial={{ opacity: 0, scale: 0.95, y: 10 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.97, y: 6 }}
            transition={SPRING_SMOOTH}
            className="w-full max-w-lg rounded-2xl border border-border bg-surface/95 backdrop-blur-md shadow-xl overflow-hidden"
          >
        <div className="flex items-start justify-between gap-3 border-b border-border px-5 py-4">
          <div className="flex items-center gap-2.5">
            <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-surface-muted text-navy-900">
              <RotateCcw className="h-4 w-4" aria-hidden="true" />
            </div>
            <div>
              <h2
                id="dashboard-reset-title"
                className="font-display text-base font-bold text-navy-900"
              >
                Reset Progres Belajar
              </h2>
              <p className="text-xs text-ink-muted">
                Pilih apakah ingin mengulang catatan hari ini saja atau kembali ke 0.
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={handleClose}
            aria-label="Tutup dialog reset"
            className="rounded-lg p-1.5 text-ink-muted hover:bg-surface-subtle hover:text-navy-900 transition-colors cursor-pointer"
          >
            <X className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>

        <div className="space-y-3 p-5">
          {/* Option 1: Reset Today Only */}
          <div className="rounded-xl border border-border bg-surface-subtle/40 p-4 space-y-3">
            <div className="flex items-start justify-between gap-3">
              <div className="space-y-1">
                <h3 className="text-sm font-semibold text-navy-900">
                  1. Reset Hari Ini Saja
                </h3>
                <p className="text-xs leading-relaxed text-ink-secondary">
                  Menghapus catatan aktivitas dan centang rutinitas hari ini (
                  <strong className="text-navy-900">{todayMinutes} menit</strong>).
                  Lesson selesai, kuis, kosakata, dan hari sebelumnya tetap aman.
                </p>
              </div>
            </div>

            <div className="flex justify-end">
              <Button
                type="button"
                variant="outline"
                size="sm"
                disabled={!hasTodayActivities}
                onClick={handleResetToday}
              >
                <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                {hasTodayActivities ? "Reset Hari Ini" : "Belum Ada Catatan Hari Ini"}
              </Button>
            </div>
          </div>

          {/* Option 2: Reset Everything to 0 */}
          <div className="rounded-xl border border-error-border/70 bg-error-bg/40 p-4 space-y-3">
            <div className="flex items-start gap-2.5">
              <AlertTriangle
                className="mt-0.5 h-4 w-4 shrink-0 text-error"
                aria-hidden="true"
              />
              <div className="space-y-1">
                <h3 className="text-sm font-semibold text-navy-900">
                  2. Reset Total ke Awal (Kembali ke 0)
                </h3>
                <p className="text-xs leading-relaxed text-ink-secondary">
                  Menghapus seluruh progres ({completedLessonsCount} lesson selesai,
                  riwayat aktivitas, skor kuis, kosakata, dan profil), lalu membuka
                  ulang pengaturan level CEFR awal.
                </p>
              </div>
            </div>

            {!confirmTotalReset ? (
              <div className="flex justify-end">
                <Button
                  type="button"
                  variant="outline"
                  size="sm"
                  onClick={() => setConfirmTotalReset(true)}
                  className="border-error-border text-error hover:bg-error-bg"
                >
                  <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                  Reset Total ke 0
                </Button>
              </div>
            ) : (
              <div
                role="alert"
                className="rounded-lg border border-error-border bg-surface p-3 space-y-2.5"
              >
                <p className="text-xs font-medium text-error">
                  Konfirmasi: semua data progres lokal akan dihapus permanen dan tidak dapat dikembalikan.
                </p>
                <div className="flex flex-wrap items-center justify-end gap-2">
                  <Button
                    type="button"
                    variant="ghost"
                    size="sm"
                    onClick={() => setConfirmTotalReset(false)}
                  >
                    Batal
                  </Button>
                  <Button
                    type="button"
                    variant="primary"
                    size="sm"
                    onClick={handleConfirmResetAll}
                    className="bg-error text-white hover:bg-error/90"
                  >
                    Ya, Hapus &amp; Kembali ke 0
                  </Button>
                </div>
              </div>
            )}
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-3 border-t border-border bg-surface-subtle/50 px-5 py-3.5">
          <Button
            type="button"
            variant="ghost"
            size="sm"
            onClick={handleDownloadBackup}
            className="text-xs"
          >
            <Download className="h-3.5 w-3.5" aria-hidden="true" />
            Unduh Backup JSON
          </Button>

          <Button type="button" variant="outline" size="sm" onClick={handleClose}>
            Tutup
          </Button>
        </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
