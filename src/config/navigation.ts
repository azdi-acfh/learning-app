import type { NavItem } from "@/types/navigation";

export const MAIN_NAVIGATION: NavItem[] = [
  {
    id: "dashboard",
    label: "Dashboard",
    href: "/dashboard",
    icon: "dashboard",
    group: "main",
    description: "Ringkasan aktivitas belajar, target harian, dan langkah berikutnya.",
    sprintTarget: "Sprint 2 (Aktif)",
    availability: "foundation",
  },
  {
    id: "learning-path",
    label: "Learning Path",
    href: "/learning-path",
    icon: "learning-path",
    group: "main",
    description: "Urutan materi bertahap dari level Pre-A1 hingga A1 dengan status jelas.",
    sprintTarget: "Sprint 3 (Aktif)",
    availability: "foundation",
  },
  {
    id: "vocabulary",
    label: "Vocabulary",
    href: "/vocabulary",
    icon: "vocabulary",
    group: "main",
    description: "Kosakata inti, contoh kalimat, flashcard, dan review penguasaan kata.",
    sprintTarget: "Sprint 3 (Aktif)",
    availability: "foundation",
  },
  {
    id: "grammar",
    label: "Grammar",
    href: "/grammar",
    icon: "grammar",
    group: "main",
    description: "Penjelasan tata bahasa ramah pemula, contoh umum, dan kuis terpandu.",
    sprintTarget: "Sprint 4 (Aktif)",
    availability: "foundation",
  },
  {
    id: "listening",
    label: "Listening",
    href: "/listening",
    icon: "listening",
    group: "main",
    description: "Latihan audio terstruktur dengan kuis pemahaman dan transkrip.",
    sprintTarget: "Sprint 6 (Aktif)",
    availability: "foundation",
  },
  {
    id: "speaking",
    label: "Speaking",
    href: "/speaking",
    icon: "speaking",
    group: "main",
    description: "Latihan berbicara terpandu berbasis prompt dan checklist evaluasi mandiri.",
    sprintTarget: "Sprint 6 (Aktif)",
    availability: "foundation",
  },
  {
    id: "writing",
    label: "Writing",
    href: "/writing",
    icon: "writing",
    group: "main",
    description: "Latihan menyusun kalimat hingga paragraf pendek dengan penyimpanan draft.",
    sprintTarget: "Sprint 5 (Aktif)",
    availability: "foundation",
  },
  {
    id: "reading",
    label: "Reading",
    href: "/reading",
    icon: "reading",
    group: "main",
    description: "Bacaan pendek sesuai level dengan kosakata penting dan kuis pemahaman.",
    sprintTarget: "Sprint 5 (Aktif)",
    availability: "foundation",
  },
  {
    id: "pronunciation",
    label: "Pronunciation",
    href: "/pronunciation",
    icon: "pronunciation",
    group: "main",
    description: "Contoh pelafalan kata, perbedaan bunyi, dan pengenalan tekanan kata.",
    sprintTarget: "Sprint 6 (Aktif)",
    availability: "foundation",
  },
  {
    id: "progress",
    label: "Progress",
    href: "/progress",
    icon: "progress",
    group: "main",
    description: "Catatan riwayat latihan, skor kuis, dan perkembangan per keterampilan.",
    sprintTarget: "Sprint 6 (Aktif)",
    availability: "foundation",
  },
];

export const SECONDARY_NAVIGATION: NavItem[] = [
  {
    id: "settings",
    label: "Settings",
    href: "/settings",
    icon: "settings",
    group: "secondary",
    description: "Pengaturan target belajar harian dan preferensi penyimpanan lokal.",
    sprintTarget: "Sprint 6 (Aktif)",
    availability: "foundation",
  },
  {
    id: "about",
    label: "About LingoPath",
    href: "/about",
    icon: "about",
    group: "secondary",
    description: "Visi, tahapan belajar CEFR, dan prinsip pengalaman belajar LingoPath.",
    sprintTarget: "Sprint 1 (Informasi Dasar)",
    availability: "foundation",
  },
  {
    id: "help",
    label: "Help / Learning Guide",
    href: "/help",
    icon: "help",
    group: "secondary",
    description: "Panduan memulai belajar bahasa Inggris dari nol selama 30 menit per hari.",
    sprintTarget: "Sprint 1 (Panduan Awal)",
    availability: "foundation",
  },
];

export const ALL_NAVIGATION: NavItem[] = [
  ...MAIN_NAVIGATION,
  ...SECONDARY_NAVIGATION,
];

export function findNavItemByPath(pathname: string): NavItem | undefined {
  if (pathname === "/") {
    return MAIN_NAVIGATION[0];
  }

  return ALL_NAVIGATION.find(
    (item) => pathname === item.href || pathname.startsWith(`${item.href}/`)
  );
}
