"use client";

import * as React from "react";
import {
  CheckCircle2,
  Download,
  RotateCcw,
  Save,
  Settings,
} from "lucide-react";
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

  const handleReset = () => {
    resetProgress();
    setConfirmReset(false);
    setSavedMessage("Seluruh data progress lokal berhasil direset.");
  };

  return (
    <div className="space-y-6">
      <Card variant="elevated">
        <CardHeader>
          <div className="flex items-center justify-between gap-2">
            <div className="flex items-center gap-2">
              <Settings className="h-5 w-5 text-accent-600" aria-hidden="true" />
              <CardTitle className="text-xl">Pengaturan Belajar</CardTitle>
            </div>
            <Badge variant="navy">LocalStorage MVP</Badge>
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
              Data disimpan secara lokal di browser ini dan siap dimigrasikan
              pada fase database cloud berikutnya.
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
                <Button type="button" variant="danger" onClick={handleReset}>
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
