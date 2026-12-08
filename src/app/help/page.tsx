import Link from "next/link";
import { ArrowLeft, Clock, ListChecks } from "lucide-react";
import { Badge } from "@/components/ui/Badge";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/Card";

const DAILY_PLAN_DEFAULT = [
  { activity: "Vocabulary review", duration: "5 menit" },
  { activity: "Grammar / core lesson", duration: "7 menit" },
  { activity: "Listening", duration: "6 menit" },
  { activity: "Speaking", duration: "7 menit" },
  { activity: "Writing", duration: "5 menit" },
];

const FIRST_STEPS = [
  "Mulai dari level Pre-A1 agar dasar kosakata, sapaan, dan struktur kalimat terbentuk kuat.",
  "Gunakan penjelasan Bahasa Indonesia sebagai jembatan menuju contoh kalimat bahasa Inggris sederhana.",
  "Fokus pada konsistensi 30 menit setiap hari dibandingkan belajar terlalu lama tetapi jarang.",
  "Aktivitas Reading dan Pronunciation masuk dalam rotasi mingguan agar ketujuh skill berkembang seimbang.",
];

export default function HelpPage() {
  return (
    <div className="space-y-6">
      <div className="grid gap-6 lg:grid-cols-2">
        <Card variant="elevated">
          <CardHeader>
            <div className="flex items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <Clock className="h-4 w-4 text-accent-600" aria-hidden="true" />
                <CardTitle>Rekomendasi Rencana Belajar Harian</CardTitle>
              </div>
              <Badge variant="accent">30 Menit / Hari</Badge>
            </div>
            <CardDescription>
              Pembagian waktu belajar default yang realistis dan fleksibel untuk
              pemula.
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-3">
            <ul className="divide-y divide-border/70 rounded-xl border border-border bg-surface-subtle/40">
              {DAILY_PLAN_DEFAULT.map((item) => (
                <li
                  key={item.activity}
                  className="flex items-center justify-between px-4 py-3 text-sm"
                >
                  <span className="font-medium text-navy-900">
                    {item.activity}
                  </span>
                  <Badge variant="navy">{item.duration}</Badge>
                </li>
              ))}
            </ul>
            <div className="flex items-center justify-between rounded-xl bg-navy-900 px-4 py-3 text-sm font-semibold text-white">
              <span>Total Waktu Harian</span>
              <span>30 menit</span>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <div className="flex items-center gap-2">
              <ListChecks className="h-4 w-4 text-success" aria-hidden="true" />
              <CardTitle>Cara Memulai dari Nol</CardTitle>
            </div>
            <CardDescription>
              Panduan singkat agar sesi belajar terasa ringan dan terukur.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <ol className="space-y-3 text-sm text-ink-secondary">
              {FIRST_STEPS.map((step, index) => (
                <li
                  key={step}
                  className="flex items-start gap-3 rounded-xl border border-border bg-surface-subtle/50 p-3.5"
                >
                  <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-navy-900 text-xs font-bold text-white">
                    {index + 1}
                  </span>
                  <span className="leading-relaxed">{step}</span>
                </li>
              ))}
            </ol>
          </CardContent>
        </Card>
      </div>

      <div>
        <Link
          href="/dashboard"
          className="inline-flex h-10 items-center gap-2 rounded-xl bg-navy-900 px-4 text-sm font-medium text-white transition-colors hover:bg-navy-800"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          Kembali ke Dashboard
        </Link>
      </div>
    </div>
  );
}
