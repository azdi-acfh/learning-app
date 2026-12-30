import type {
  NavIconKey,
  NavItem,
  NavSection,
  NavSubItem,
} from "@/types/navigation";

export const PRIMARY_NAVIGATION: NavItem[] = [
  {
    id: "dashboard",
    label: "Dashboard",
    href: "/dashboard",
    icon: "dashboard",
    group: "primary",
    description:
      "Kokpit belajar harian, target, analitik 7 skill, dan riwayat aktivitas.",
    sprintTarget: "Sprint 2 (Aktif)",
    availability: "foundation",
  },
  {
    id: "learning-path",
    label: "Learning Path",
    href: "/learning-path",
    icon: "learning-path",
    group: "primary",
    description:
      "Urutan materi bertahap dari level Pre-A1 hingga C2 dengan status jelas.",
    sprintTarget: "Sprint 3 (Aktif)",
    availability: "foundation",
  },
  {
    id: "toefl",
    label: "TOEFL Center",
    href: "/toefl",
    icon: "toefl",
    group: "primary",
    description:
      "Pusat persiapan ujian TOEFL Hybrid (ITP & iBT) dengan simulasi Exam Mode per section.",
    sprintTarget: "Aktif",
    availability: "foundation",
    badge: "ITP · iBT",
  },
];

export const PRIORITY_SKILL_NAVIGATION: NavItem[] = [
  {
    id: "speaking",
    label: "Speaking",
    href: "/speaking",
    icon: "speaking",
    group: "priority_skills",
    description:
      "Latihan berbicara terpandu berbasis prompt dan checklist evaluasi mandiri.",
    sprintTarget: "Sprint 6 (Aktif)",
    availability: "foundation",
  },
  {
    id: "writing",
    label: "Writing",
    href: "/writing",
    icon: "writing",
    group: "priority_skills",
    description:
      "Latihan menyusun kalimat hingga paragraf pendek dengan penyimpanan draft.",
    sprintTarget: "Sprint 5 (Aktif)",
    availability: "foundation",
  },
  {
    id: "listening",
    label: "Listening",
    href: "/listening",
    icon: "listening",
    group: "priority_skills",
    description:
      "Latihan audio terstruktur dengan kuis pemahaman dan transkrip.",
    sprintTarget: "Sprint 6 (Aktif)",
    availability: "foundation",
  },
];

export const FOUNDATION_NAVIGATION: NavItem[] = [
  {
    id: "vocabulary",
    label: "Vocabulary",
    href: "/vocabulary",
    icon: "vocabulary",
    group: "foundation",
    description:
      "Kosakata inti, kamus hibrida, flashcard, dan review penguasaan kata.",
    sprintTarget: "Sprint 3 (Aktif)",
    availability: "foundation",
  },
  {
    id: "grammar",
    label: "Grammar",
    href: "/grammar",
    icon: "grammar",
    group: "foundation",
    description:
      "Referensi Peta 16 Tenses dan bank drill 22 topik tata bahasa Pre-A1 hingga C2.",
    sprintTarget: "Sprint 4 (Aktif)",
    availability: "foundation",
  },
  {
    id: "reading",
    label: "Reading",
    href: "/reading",
    icon: "reading",
    group: "foundation",
    description:
      "Bacaan pendek sesuai level dengan kosakata penting dan kuis pemahaman.",
    sprintTarget: "Sprint 5 (Aktif)",
    availability: "foundation",
  },
  {
    id: "pronunciation",
    label: "Pronunciation",
    href: "/pronunciation",
    icon: "pronunciation",
    group: "foundation",
    description:
      "Contoh pelafalan kata, perbedaan bunyi, dan pengenalan tekanan kata.",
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
    description:
      "Pengaturan target belajar harian dan preferensi penyimpanan lokal.",
    sprintTarget: "Sprint 6 (Aktif)",
    availability: "foundation",
  },
  {
    id: "about",
    label: "About LingoPath",
    href: "/about",
    icon: "about",
    group: "secondary",
    description:
      "Visi, tahapan belajar CEFR, dan prinsip pengalaman belajar LingoPath.",
    sprintTarget: "Sprint 1 (Informasi Dasar)",
    availability: "foundation",
  },
  {
    id: "help",
    label: "Help / Learning Guide",
    href: "/help",
    icon: "help",
    group: "secondary",
    description:
      "Panduan memulai belajar bahasa Inggris dari nol selama 30 menit per hari.",
    sprintTarget: "Sprint 1 (Panduan Awal)",
    availability: "foundation",
  },
];

export const MAIN_NAVIGATION: NavItem[] = [
  ...PRIMARY_NAVIGATION,
  ...PRIORITY_SKILL_NAVIGATION,
  ...FOUNDATION_NAVIGATION,
];

export const NAVIGATION_SECTIONS: NavSection[] = [
  {
    id: "primary",
    title: "Utama",
    collapsible: false,
    defaultOpen: true,
    items: PRIMARY_NAVIGATION,
  },
  {
    id: "priority-skills",
    title: "Skill Prioritas",
    collapsible: false,
    defaultOpen: true,
    items: PRIORITY_SKILL_NAVIGATION,
  },
  {
    id: "language-foundation",
    title: "Fondasi Bahasa",
    collapsible: false,
    defaultOpen: true,
    items: FOUNDATION_NAVIGATION,
  },
  {
    id: "support-settings",
    title: "Pengaturan & Bantuan",
    collapsible: false,
    defaultOpen: true,
    items: SECONDARY_NAVIGATION,
  },
];

export const ALL_NAVIGATION: NavItem[] = [
  ...MAIN_NAVIGATION,
  ...SECONDARY_NAVIGATION,
];

export function isNavSubItemActive(
  pathname: string,
  subItem: NavSubItem
): boolean {
  if (subItem.exactMatch) {
    return pathname === subItem.href;
  }
  return pathname === subItem.href || pathname.startsWith(`${subItem.href}/`);
}

export function isNavItemActive(pathname: string, item: NavItem): boolean {
  if (item.href === "/dashboard" && pathname === "/") {
    return true;
  }
  if (item.href === "/toefl" && pathname.startsWith("/grammar/toefl-simulation")) {
    return true;
  }
  if (item.children && item.children.length > 0) {
    return item.children.some((child) => isNavSubItemActive(pathname, child));
  }
  if (
    item.href === "/grammar" &&
    pathname.startsWith("/grammar/toefl-simulation")
  ) {
    return false;
  }
  return pathname === item.href || pathname.startsWith(`${item.href}/`);
}

export function findNavItemByPath(
  pathname: string
): { label: string; description: string; icon?: NavIconKey } | undefined {
  if (pathname === "/") {
    return PRIMARY_NAVIGATION[0];
  }

  if (pathname === "/placement-test") {
    return {
      label: "Tes Penempatan CEFR",
      description:
        "Diagnostik singkat 14 soal (Pre-A1 — C2) untuk menentukan titik mulai belajar paling tepat.",
      icon: "learning-path",
    };
  }

  if (pathname.startsWith("/sign-in")) {
    return {
      label: "Masuk Akun",
      description:
        "Masuk dengan email atau Google untuk sinkronisasi progres lintas perangkat.",
      icon: "settings",
    };
  }

  if (pathname.startsWith("/sign-up")) {
    return {
      label: "Daftar Akun",
      description:
        "Buat akun gratis untuk menyimpan progres belajar Anda di cloud.",
      icon: "settings",
    };
  }

  if (pathname.startsWith("/grammar/toefl-simulation")) {
    return PRIMARY_NAVIGATION.find((item) => item.id === "toefl");
  }

  for (const item of ALL_NAVIGATION) {
    if (item.children) {
      const exactChild = item.children.find(
        (child) => child.exactMatch && pathname === child.href
      );
      if (exactChild) return { ...exactChild, icon: item.icon };

      const prefixChild = item.children.find((child) =>
        isNavSubItemActive(pathname, child)
      );
      if (prefixChild) return { ...prefixChild, icon: item.icon };
    }

    if (pathname === item.href || pathname.startsWith(`${item.href}/`)) {
      return item;
    }
  }

  return undefined;
}
