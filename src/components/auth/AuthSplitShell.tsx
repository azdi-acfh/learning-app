import Link from "next/link";
import { ArrowLeft, Cloud, ShieldCheck, Smartphone } from "lucide-react";
import { Badge } from "@/components/ui/Badge";

export interface AuthSplitShellProps {
  mode: "sign-in" | "sign-up";
  children: React.ReactNode;
}

const BENEFITS = [
  {
    icon: Smartphone,
    title: "Sinkronisasi HP ↔ Laptop",
    description:
      "Level CEFR, unit selesai, kosakata, dan skor TOEFL otomatis terbawa ke perangkat mana pun.",
  },
  {
    icon: Cloud,
    title: "Progres Mode Tamu Aman",
    description:
      "Semua latihan yang sudah Anda kerjakan sebelum login akan digabungkan otomatis (Smart Merge).",
  },
  {
    icon: ShieldCheck,
    title: "Gratis & Privasi Terjaga",
    description:
      "Autentikasi aman via Google atau Email + Kata Sandi. Tidak ada akses ke Gmail atau file Drive Anda.",
  },
] as const;

export function AuthSplitShell({ mode, children }: AuthSplitShellProps) {
  const isSignIn = mode === "sign-in";

  return (
    <div className="mx-auto max-w-4xl space-y-4 py-2 sm:py-6">
      <div>
        <Link
          href="/dashboard"
          className="inline-flex items-center gap-1.5 text-sm font-medium text-ink-secondary transition-colors hover:text-navy-900"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          Kembali ke Dashboard
        </Link>
      </div>

      <div className="grid overflow-hidden rounded-3xl border border-border bg-surface lp-shadow-md lg:grid-cols-12">
        {/* Left Navy Editorial Panel */}
        <section className="relative flex flex-col justify-between gap-8 overflow-hidden bg-gradient-to-br from-[#091326] via-[#0f1e3a] to-[#172b52] p-7 text-white sm:p-8 lg:col-span-5 lg:p-9">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-16 -top-16 h-48 w-48 rounded-full bg-indigo-500/20 blur-3xl"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -bottom-20 -left-16 h-48 w-48 rounded-full bg-indigo-400/15 blur-3xl"
          />

          <div className="relative space-y-5">
            <div className="inline-flex items-center gap-2.5">
              <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-white/10 text-white ring-1 ring-white/20">
                <svg
                  width="20"
                  height="20"
                  viewBox="0 0 24 24"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                  aria-hidden="true"
                >
                  <path
                    d="M5 17.5C5 14.5 7.5 12 10.5 12H13.5C16.5 12 19 9.5 19 6.5"
                    stroke="currentColor"
                    strokeWidth="2.2"
                    strokeLinecap="round"
                  />
                  <circle cx="5" cy="17.5" r="2.2" fill="#818CF8" />
                  <circle cx="19" cy="6.5" r="2.2" fill="#FFFFFF" />
                </svg>
              </span>
              <span className="font-display text-lg font-bold tracking-tight text-white">
                LingoPath
              </span>
            </div>

            <div className="space-y-3">
              <Badge variant="indigo">
                <Cloud className="h-3 w-3" aria-hidden="true" />
                {isSignIn
                  ? "Sinkronisasi Cloud Aktif"
                  : "Akun Gratis • Multi-Perangkat"}
              </Badge>

              <h2 className="font-display text-2xl sm:text-[26px] font-bold leading-snug !text-white">
                {isSignIn
                  ? "Lanjutkan Belajar dari Mana Saja"
                  : "Simpan Progres Belajar Anda"}
              </h2>

              <p className="text-sm text-slate-300 leading-relaxed">
                {isSignIn
                  ? "Masuk sekali di tiap perangkat untuk membuka riwayat latihan, draf tulisan, dan progres unit Pre-A1 hingga C2 secara utuh."
                  : "Buat akun gratis dalam hitungan detik agar progres belajar harian tidak pernah ter-reset saat berpindah perangkat."}
              </p>
            </div>
          </div>

          <ul className="relative space-y-4 border-t border-white/10 pt-6">
            {BENEFITS.map(({ icon: Icon, title, description }) => (
              <li key={title} className="flex items-start gap-3">
                <span className="mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-indigo-500/20 text-indigo-200 ring-1 ring-indigo-300/25">
                  <Icon className="h-3.5 w-3.5" aria-hidden="true" />
                </span>
                <div className="space-y-0.5">
                  <p className="text-xs font-semibold text-white">{title}</p>
                  <p className="text-[11px] leading-relaxed text-slate-300">
                    {description}
                  </p>
                </div>
              </li>
            ))}
          </ul>
        </section>

        {/* Right Form Panel */}
        <section className="flex items-center justify-center bg-surface p-6 sm:p-8 lg:col-span-7 lg:p-10">
          <div className="w-full max-w-sm">{children}</div>
        </section>
      </div>
    </div>
  );
}
