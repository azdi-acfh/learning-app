import Link from "next/link";
import { ArrowLeft, Compass, ShieldCheck, Target } from "lucide-react";
import { Badge } from "@/components/ui/Badge";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/Card";

const CEFR_LEVELS = [
  { level: "Pre-A1", desc: "Pengenalan bahasa Inggris dari nol", scope: "Tersedia & Aktif" },
  { level: "A1", desc: "Beginner: ekspresi dan komunikasi dasar", scope: "Tersedia & Aktif" },
  { level: "A2", desc: "Elementary: situasi sehari-hari", scope: "Tersedia & Aktif" },
  { level: "B1", desc: "Intermediate: komunikasi mandiri dalam situasi umum", scope: "Tersedia & Aktif" },
  { level: "B2", desc: "Upper Intermediate: komunikasi lebih kompleks & idiom", scope: "Tersedia & Aktif" },
  { level: "C1", desc: "Advanced: penggunaan bahasa fleksibel, formal & akademik", scope: "Tersedia & Aktif" },
  { level: "C2", desc: "Proficient: penguasaan bahasa tingkat tinggi & nuansa", scope: "Tersedia & Aktif" },
];

const LEARNING_PRINCIPLES = [
  "Beginner first: penjelasan awal menggunakan Bahasa Indonesia tanpa asumsi istilah grammar rumit.",
  "Scaffolded learning: bergerak bertahap dari pengenalan, contoh, latihan terbimbing, ke praktik mandiri.",
  "Practice over passive reading: setiap materi inti disertai latihan interaktif.",
  "Actionable feedback: umpan balik menjelaskan kesalahan, alasan, dan contoh perbaikannya.",
  "Small daily progress: target harian realistis sekitar 30 menit per hari.",
  "Honest functionality: setiap tombol dan metrik mencerminkan data serta fungsi yang benar-benar ada.",
];

export default function AboutPage() {
  return (
    <div className="space-y-6">
      <Card variant="elevated">
        <CardHeader>
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <CardTitle className="text-xl">Tentang LingoPath</CardTitle>
              <CardDescription>
                Learn step by step. Practice every day. Grow with confidence.
              </CardDescription>
            </div>
            <Badge variant="navy">Personal Learning App</Badge>
          </div>
        </CardHeader>
        <CardContent className="space-y-4 text-sm leading-relaxed text-ink-secondary">
          <p>
            LingoPath adalah aplikasi web pembelajaran bahasa Inggris personal
            yang dirancang khusus untuk pengguna pemula agar dapat belajar secara
            terarah dari tingkat <strong>Pre-A1</strong> menuju level yang lebih
            tinggi, dengan prioritas pada keterampilan{" "}
            <strong>speaking</strong>, <strong>writing</strong>, dan{" "}
            <strong>listening</strong> yang ditopang oleh vocabulary, grammar,
            reading, serta pronunciation.
          </p>
        </CardContent>
      </Card>

      <div className="grid gap-6 lg:grid-cols-2">
        <Card>
          <CardHeader>
            <div className="flex items-center gap-2">
              <Target className="h-4 w-4 text-accent-600" aria-hidden="true" />
              <CardTitle>Prinsip Pengalaman Belajar</CardTitle>
            </div>
          </CardHeader>
          <CardContent>
            <ul className="space-y-2.5 text-sm text-ink-secondary">
              {LEARNING_PRINCIPLES.map((principle) => (
                <li
                  key={principle}
                  className="flex items-start gap-2.5 rounded-xl bg-surface-subtle/70 px-3.5 py-2.5"
                >
                  <ShieldCheck
                    className="mt-0.5 h-4 w-4 shrink-0 text-success"
                    aria-hidden="true"
                  />
                  <span>{principle}</span>
                </li>
              ))}
            </ul>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <div className="flex items-center gap-2">
              <Compass className="h-4 w-4 text-navy-900" aria-hidden="true" />
              <CardTitle>Referensi Tingkatan CEFR</CardTitle>
            </div>
            <CardDescription>
              Seluruh tingkat dari Pre-A1 hingga C2 tersedia untuk dipelajari.
              Estimasi level internal bukan sertifikasi CEFR resmi.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="overflow-x-auto">
              <table className="w-full text-left text-sm">
                <thead>
                  <tr className="border-b border-border text-xs uppercase tracking-wider text-ink-muted">
                    <th className="py-2 pr-3 font-semibold">Tingkat</th>
                    <th className="py-2 pr-3 font-semibold">Deskripsi</th>
                    <th className="py-2 font-semibold">Status</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-border/70">
                  {CEFR_LEVELS.map((row) => (
                    <tr key={row.level}>
                      <td className="py-2.5 pr-3 font-semibold text-navy-900">
                        {row.level}
                      </td>
                      <td className="py-2.5 pr-3 text-ink-secondary">
                        {row.desc}
                      </td>
                      <td className="py-2.5">
                        <Badge variant="accent">
                          {row.scope}
                        </Badge>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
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
