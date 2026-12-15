"use client";

import * as React from "react";
import Link from "next/link";
import { ArrowRight, BookOpen, Compass, Sparkles } from "lucide-react";
import type { StarterLevel } from "@/types/learning";
import {
  CEFR_LEVELS,
  CEFR_LEVEL_LABELS,
  DEFAULT_DAILY_TARGET_MINUTES,
} from "@/data/curriculum";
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

export interface OnboardingEmptyStateProps {
  onComplete: (input: {
    name: string;
    startingLevel: StarterLevel;
    dailyTargetMinutes: number;
  }) => void;
}

export function OnboardingEmptyState({
  onComplete,
}: OnboardingEmptyStateProps) {
  const [name, setName] = React.useState("");
  const [startingLevel, setStartingLevel] =
    React.useState<StarterLevel>("Pre-A1");
  const [dailyTargetMinutes, setDailyTargetMinutes] = React.useState<number>(
    DEFAULT_DAILY_TARGET_MINUTES
  );

  const handleSubmit = (event: React.FormEvent) => {
    event.preventDefault();
    onComplete({
      name,
      startingLevel,
      dailyTargetMinutes,
    });
  };

  return (
    <div className="space-y-6">
      <Card variant="navy" className="overflow-hidden">
        <CardContent className="p-6 sm:p-8">
          <div className="max-w-2xl space-y-3">
            <Badge className="border-white/20 bg-white/10 text-white">
              Pengguna Baru • Mulai dari Dasar
            </Badge>
            <h2 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-white">
              Selamat datang di LingoPath
            </h2>
            <p className="text-sm sm:text-base leading-relaxed text-slate-200">
              Belum ada data belajar tersimpan di browser ini. Mari siapkan
              profil belajar singkat Anda agar materi dan target harian bisa
              dimulai dari langkah yang paling nyaman—tanpa perlu membuat akun.
            </p>
          </div>
        </CardContent>
      </Card>

      <div className="grid gap-6 lg:grid-cols-5">
        <Card variant="elevated" className="lg:col-span-3">
          <CardHeader>
            <CardTitle className="text-lg">
              Konfigurasi Awal Belajar
            </CardTitle>
            <CardDescription>
              Penjelasan awal menggunakan Bahasa Indonesia dengan contoh bahasa
              Inggris sederhana.
            </CardDescription>
          </CardHeader>

          <form onSubmit={handleSubmit}>
            <CardContent className="space-y-5">
              <FormField
                id="onboarding-name"
                label="Nama Panggilan (Opsional)"
                hint="Digunakan untuk menyapa Anda di Dashboard. Boleh dikosongkan."
              >
                <Input
                  id="onboarding-name"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Contoh: Adi, Sari, atau kosongkan"
                  maxLength={50}
                />
              </FormField>

              <FormField
                id="onboarding-level"
                label="Pilih Titik Mulai Belajar"
                hint="Semua level dari Pre-A1 hingga C2 tersedia. Pilih Pre-A1 jika Anda memulai dari nol."
              >
                <Select
                  id="onboarding-level"
                  value={startingLevel}
                  onChange={(e) =>
                    setStartingLevel(e.target.value as StarterLevel)
                  }
                >
                  {CEFR_LEVELS.map((lvl) => (
                    <option key={lvl} value={lvl}>
                      {CEFR_LEVEL_LABELS[lvl]}
                    </option>
                  ))}
                </Select>
                <div className="pt-1.5">
                  <Link
                    href="/placement-test"
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-accent-700 hover:text-accent-600 transition-colors"
                  >
                    <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
                    Belum yakin level Anda? Ikuti Tes Penempatan 14 Soal (3 menit) →
                  </Link>
                </div>
              </FormField>

              <FormField
                id="onboarding-target"
                label="Target Waktu Belajar Harian"
                hint="Target standar LingoPath adalah 30 menit per hari dan dapat diubah kapan saja."
              >
                <Select
                  id="onboarding-target"
                  value={String(dailyTargetMinutes)}
                  onChange={(e) =>
                    setDailyTargetMinutes(Number(e.target.value))
                  }
                >
                  <option value="15">15 menit / hari (Ringan)</option>
                  <option value="30">30 menit / hari (Direkomendasikan)</option>
                  <option value="45">45 menit / hari (Intensif)</option>
                  <option value="60">60 menit / hari (Ekstra)</option>
                </Select>
              </FormField>
            </CardContent>

            <CardFooter className="justify-end">
              <Button type="submit" variant="accent" size="lg">
                Mulai Perjalanan Belajar
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Button>
            </CardFooter>
          </form>
        </Card>

        <Card variant="subtle" className="lg:col-span-2">
          <CardHeader>
            <div className="flex items-center gap-2">
              <Sparkles className="h-4 w-4 text-accent-600" aria-hidden="true" />
              <CardTitle>Apa yang Akan Anda Pelajari?</CardTitle>
            </div>
          </CardHeader>
          <CardContent className="space-y-4 text-sm text-ink-secondary">
            <div className="flex items-start gap-3">
              <Compass
                className="mt-0.5 h-4 w-4 shrink-0 text-navy-900"
                aria-hidden="true"
              />
              <p className="leading-relaxed">
                <strong>Fokus Prioritas:</strong> Speaking, Writing, dan
                Listening agar Anda bisa berkomunikasi secara nyata.
              </p>
            </div>
            <div className="flex items-start gap-3">
              <BookOpen
                className="mt-0.5 h-4 w-4 shrink-0 text-accent-600"
                aria-hidden="true"
              />
              <p className="leading-relaxed">
                <strong>Fondasi Pendukung:</strong> Vocabulary, Grammar,
                Reading, dan Pronunciation disusun bertahap dari Pre-A1 menuju
                A1.
              </p>
            </div>
            <div className="rounded-xl border border-border bg-surface p-3.5 text-xs leading-relaxed text-ink-muted">
              Progress Anda disimpan otomatis secara lokal di browser ini dan
              tetap aman saat halaman dimuat ulang.
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
