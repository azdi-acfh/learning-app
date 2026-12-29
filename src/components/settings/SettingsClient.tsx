"use client";

import * as React from "react";
import Link from "next/link";
import {
  CheckCircle2,
  Cloud,
  CloudOff,
  Download,
  Loader2,
  LogIn,
  RefreshCw,
  RotateCcw,
  Save,
  Settings,
} from "lucide-react";
import { useCloudSync } from "@/components/auth/CloudSyncContext";
import { CEFR_LEVELS, CEFR_LEVEL_LABELS } from "@/data/curriculum";
import { useLearningProgress } from "@/hooks/useLearningProgress";
import type { LearnerProfile, StarterLevel } from "@/types/learning";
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
import { FormField } from "@/components/ui/FormField";
import { Input } from "@/components/ui/Input";
import { Select } from "@/components/ui/Select";

interface SettingsProfileFormProps {
  profile: LearnerProfile;
  savedMessage: string | null;
  onClearSavedMessage: () => void;
  onSave: (input: {
    name: string;
    startingLevel: StarterLevel;
    dailyTargetMinutes: number;
  }) => void;
}

function SettingsProfileForm({
  profile,
  savedMessage,
  onClearSavedMessage,
  onSave,
}: SettingsProfileFormProps) {
  const [name, setName] = React.useState(profile.name);
  const [startingLevel, setStartingLevel] = React.useState<StarterLevel>(
    profile.startingLevel
  );
  const [dailyTargetMinutes, setDailyTargetMinutes] = React.useState(
    String(profile.dailyTargetMinutes)
  );

  const handleSaveSettings = (event: React.FormEvent) => {
    event.preventDefault();
    onSave({
      name,
      startingLevel,
      dailyTargetMinutes: Number(dailyTargetMinutes),
    });
  };

  return (
    <form onSubmit={handleSaveSettings}>
      <CardContent className="grid gap-5 sm:grid-cols-2">
        <FormField
          id="settings-name"
          label="Nama Panggilan"
          hint="Ditampilkan pada sapaan di Dashboard."
        >
          <Input
            id="settings-name"
            value={name}
            maxLength={50}
            onChange={(e) => {
              setName(e.target.value);
              onClearSavedMessage();
            }}
            placeholder="Nama Anda (opsional)"
          />
        </FormField>

        <FormField
          id="settings-level"
          label="Fokus Level Belajar"
          hint="Pilih tingkat CEFR target Anda saat ini (Pre-A1 hingga C2)."
        >
          <Select
            id="settings-level"
            value={startingLevel}
            onChange={(e) => {
              setStartingLevel(e.target.value as StarterLevel);
              onClearSavedMessage();
            }}
          >
            {CEFR_LEVELS.map((lvl) => (
              <option key={lvl} value={lvl}>
                {CEFR_LEVEL_LABELS[lvl]}
              </option>
            ))}
          </Select>
        </FormField>

        <FormField
          id="settings-target"
          label="Target Belajar Harian"
          hint="Rekomendasi awal adalah 30 menit per hari."
        >
          <Select
            id="settings-target"
            value={dailyTargetMinutes}
            onChange={(e) => {
              setDailyTargetMinutes(e.target.value);
              onClearSavedMessage();
            }}
          >
            <option value="15">15 menit / hari</option>
            <option value="30">30 menit / hari</option>
            <option value="45">45 menit / hari</option>
            <option value="60">60 menit / hari</option>
          </Select>
        </FormField>

        {savedMessage && (
          <div
            role="status"
            className="sm:col-span-2 flex items-center gap-2 rounded-xl border border-success-border bg-success-bg px-4 py-3 text-sm font-medium text-success"
          >
            <CheckCircle2 className="h-4 w-4 shrink-0" aria-hidden="true" />
            <span>{savedMessage}</span>
          </div>
        )}
      </CardContent>

      <CardFooter className="justify-end">
        <Button type="submit" variant="primary">
          <Save className="h-4 w-4" aria-hidden="true" />
          Simpan Perubahan
        </Button>
      </CardFooter>
    </form>
  );
}

export function SettingsClient() {
  const { state, isHydrated, updateProfile, resetProgress } =
    useLearningProgress();
  const {
    authEnabled,
    isSignedIn,
    userEmail,
    syncStatus,
    lastSyncedAt,
    syncError,
    syncNow,
    clearCloudProgress,
  } = useCloudSync();

  const [savedMessage, setSavedMessage] = React.useState<string | null>(null);
  const [confirmReset, setConfirmReset] = React.useState(false);

  if (!isHydrated) {
    return (
      <div className="space-y-4" aria-busy="true" aria-label="Memuat pengaturan">
        <div className="h-44 animate-pulse rounded-2xl bg-surface-subtle border border-border" />
        <div className="h-36 animate-pulse rounded-2xl bg-surface-subtle border border-border" />
      </div>
    );
  }

  const handleSaveSettings = (input: {
    name: string;
    startingLevel: StarterLevel;
    dailyTargetMinutes: number;
  }) => {
    updateProfile(input);
    setSavedMessage("Pengaturan profil belajar berhasil disimpan.");
  };

  const handleExportJson = () => {
    const payload = JSON.stringify(state, null, 2);
    const blob = new Blob([payload], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = `lingopath-progress-${new Date().toISOString().slice(0, 10)}.json`;
    link.click();
    URL.revokeObjectURL(url);
  };

  const handleReset = async () => {
    if (isSignedIn) {
      await clearCloudProgress();
    }
    resetProgress();
    setConfirmReset(false);
    setSavedMessage(
      isSignedIn
        ? "Seluruh data progress lokal dan cloud berhasil direset."
        : "Seluruh data progress lokal berhasil direset."
    );
  };

  const syncLabel = !authEnabled
    ? "Siap Dihubungkan"
    : !isSignedIn
    ? "Mode Tamu (Lokal)"
    : syncStatus === "syncing" || syncStatus === "loading"
    ? "Menyinkronkan..."
    : syncStatus === "offline"
    ? "Offline"
    : syncStatus === "error"
    ? "Gagal Sinkron"
    : "Cloud Sync Aktif";

  return (
    <div className="space-y-6">
      <Card id="akun-sync" variant="elevated" className="scroll-mt-24">
        <CardHeader>
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center gap-2">
              {isSignedIn && syncStatus !== "error" && syncStatus !== "offline" ? (
                <Cloud className="h-5 w-5 text-success" aria-hidden="true" />
              ) : isSignedIn ? (
                <CloudOff className="h-5 w-5 text-warning" aria-hidden="true" />
              ) : (
                <Cloud className="h-5 w-5 text-accent-600" aria-hidden="true" />
              )}
              <CardTitle className="text-lg">
                Akun &amp; Sinkronisasi Lintas Perangkat
              </CardTitle>
            </div>
            <Badge
              variant={
                isSignedIn && syncStatus === "synced"
                  ? "success"
                  : isSignedIn &&
                    (syncStatus === "error" || syncStatus === "offline")
                  ? "warning"
                  : "accent"
              }
            >
              {syncLabel}
            </Badge>
          </div>
          <CardDescription>
            {isSignedIn
              ? `Terhubung dengan akun email ${userEmail ?? "Anda"}. Progres otomatis disinkronkan antara HP dan laptop.`
              : "Masuk dengan email (gratis) agar level CEFR, unit selesai, kosakata, dan draf latihan tidak hilang saat berganti perangkat."}
          </CardDescription>
        </CardHeader>

        <CardContent className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div className="space-y-1 text-xs text-ink-secondary leading-relaxed">
            {isSignedIn ? (
              <>
                <p>
                  Status:{" "}
                  <strong className="text-navy-900">{syncLabel}</strong>
                  {lastSyncedAt && (
                    <>
                      {" "}
                      • Terakhir tersimpan:{" "}
                      <span className="tabular-nums">
                        {new Date(lastSyncedAt).toLocaleString("id-ID")}
                      </span>
                    </>
                  )}
                </p>
                {syncError && (
                  <p role="alert" className="text-warning font-medium">
                    {syncError}
                  </p>
                )}
              </>
            ) : authEnabled ? (
              <p>
                Saat ini Anda belajar dalam <strong>Mode Tamu</strong>. Begitu
                masuk dengan email, progres lokal Anda akan digabungkan otomatis
                ke akun cloud.
              </p>
            ) : (
              <p>
                Modul <strong>Clerk + Neon Postgres</strong> sudah terpasang di
                kode. Hubungkan integrasi <strong>Clerk</strong> dan{" "}
                <strong>Neon</strong> di dashboard Vercel Anda agar tombol login
                email dan sinkronisasi cloud langsung aktif otomatis.
              </p>
            )}
          </div>

          <div className="flex flex-wrap items-center gap-2 shrink-0">
            {isSignedIn ? (
              <Button
                type="button"
                variant="outline"
                size="sm"
                disabled={syncStatus === "syncing" || syncStatus === "loading"}
                onClick={() => void syncNow()}
              >
                {syncStatus === "syncing" || syncStatus === "loading" ? (
                  <Loader2
                    className="h-3.5 w-3.5 animate-spin"
                    aria-hidden="true"
                  />
                ) : (
                  <RefreshCw className="h-3.5 w-3.5" aria-hidden="true" />
                )}
                Sinkronkan Sekarang
              </Button>
            ) : authEnabled ? (
              <>
                <Link
                  href="/sign-in"
                  className="inline-flex h-9 items-center gap-1.5 rounded-xl bg-navy-900 px-3.5 text-xs font-semibold text-white hover:bg-navy-800 dark:bg-accent-600 dark:hover:bg-accent-700"
                >
                  <LogIn className="h-3.5 w-3.5" aria-hidden="true" />
                  Masuk dengan Email
                </Link>
                <Link
                  href="/sign-up"
                  className="inline-flex h-9 items-center rounded-xl border border-border-strong bg-surface px-3.5 text-xs font-semibold text-navy-900 hover:bg-surface-subtle"
                >
                  Daftar Gratis
                </Link>
              </>
            ) : null}
          </div>
        </CardContent>
      </Card>

      <Card variant="elevated">
        <CardHeader>
          <div className="flex items-center justify-between gap-2">
            <div className="flex items-center gap-2">
              <Settings className="h-5 w-5 text-accent-600" aria-hidden="true" />
              <CardTitle className="text-xl">Pengaturan Belajar</CardTitle>
            </div>
            <Badge variant={isSignedIn ? "success" : "navy"}>
              {isSignedIn ? "Cloud Sync Aktif" : "Mode Tamu (Lokal)"}
            </Badge>
          </div>
          <CardDescription>
            Sesuaikan profil pembelajar, titik awal materi, dan target waktu
            harian Anda.
          </CardDescription>
        </CardHeader>

        <SettingsProfileForm
          key={state.profile.updatedAt}
          profile={state.profile}
          savedMessage={savedMessage}
          onClearSavedMessage={() => {
            if (savedMessage) setSavedMessage(null);
          }}
          onSave={handleSaveSettings}
        />
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Kelola Data Penyimpanan Lokal</CardTitle>
          <CardDescription>
            Unduh salinan progress belajar Anda atau reset data ke kondisi
            pengguna baru.
          </CardDescription>
        </CardHeader>

        <CardContent className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div className="space-y-1 text-sm text-ink-secondary">
            <p>
              Tercatat saat ini:{" "}
              <strong>{state.completedLessonIds.length} lesson</strong>,{" "}
              <strong>{state.quizAttempts.length} kuis</strong>,{" "}
              <strong>{state.writingDrafts.length} draft</strong>, dan{" "}
              <strong>{state.activities.length} aktivitas</strong>.
            </p>
            <p className="text-xs text-ink-muted">
              {isSignedIn
                ? "Data tersimpan lokal untuk akses cepat dan otomatis disalin aman ke akun cloud Anda."
                : "Data disimpan secara lokal di browser ini. Masuk dengan email di atas agar tersinkronisasi lintas perangkat."}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2.5 shrink-0">
            <Button
              type="button"
              variant="outline"
              onClick={handleExportJson}
            >
              <Download className="h-4 w-4" aria-hidden="true" />
              Ekspor JSON
            </Button>

            {!confirmReset ? (
              <Button
                type="button"
                variant="outline"
                onClick={() => setConfirmReset(true)}
              >
                <RotateCcw className="h-4 w-4" aria-hidden="true" />
                Reset Progress
              </Button>
            ) : (
              <div className="flex items-center gap-2">
                <Button
                  type="button"
                  variant="danger"
                  onClick={() => void handleReset()}
                >
                  Konfirmasi Reset
                </Button>
                <Button
                  type="button"
                  variant="ghost"
                  onClick={() => setConfirmReset(false)}
                >
                  Batal
                </Button>
              </div>
            )}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
