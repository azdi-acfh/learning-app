import type {
  CefrLevel,
  DailyPlanTemplateItem,
  SkillMetadata,
} from "@/types/learning";

export const DEFAULT_DAILY_TARGET_MINUTES = 30;

export const CEFR_LEVELS: CefrLevel[] = [
  "Pre-A1",
  "A1",
  "A2",
  "B1",
  "B2",
  "C1",
  "C2",
];

export const CEFR_LEVEL_LABELS: Record<CefrLevel, string> = {
  "Pre-A1": "Pre-A1 — Pengenalan dari Nol",
  A1: "A1 — Beginner Dasar",
  A2: "A2 — Elementary Sehari-hari",
  B1: "B1 — Intermediate Mandiri",
  B2: "B2 — Upper Intermediate Kompleks",
  C1: "C1 — Advanced Fasih & Akademik",
  C2: "C2 — Proficient Mahir Penuh",
};

export const SKILL_CATALOG: SkillMetadata[] = [
  {
    id: "speaking",
    label: "Speaking",
    priority: "primary",
    description: "Latihan berbicara terpandu untuk komunikasi yang lancar.",
    href: "/speaking",
  },
  {
    id: "writing",
    label: "Writing",
    priority: "primary",
    description: "Menyusun kalimat dan paragraf dengan struktur yang benar.",
    href: "/writing",
  },
  {
    id: "listening",
    label: "Listening",
    priority: "primary",
    description: "Memahami audio percakapan sederhana secara bertahap.",
    href: "/listening",
  },
  {
    id: "vocabulary",
    label: "Vocabulary",
    priority: "supporting",
    description: "Kosakata inti sehari-hari, contoh kalimat, dan review.",
    href: "/vocabulary",
  },
  {
    id: "grammar",
    label: "Grammar",
    priority: "supporting",
    description: "Pola kalimat dasar dengan penjelasan Bahasa Indonesia.",
    href: "/grammar",
  },
  {
    id: "reading",
    label: "Reading",
    priority: "supporting",
    description: "Bacaan pendek sesuai level dengan latihan pemahaman.",
    href: "/reading",
  },
  {
    id: "pronunciation",
    label: "Pronunciation",
    priority: "supporting",
    description: "Pengenalan bunyi kata, suku kata, dan tekanan kata dasar.",
    href: "/pronunciation",
  },
];

export const DAILY_PLAN_TEMPLATE: DailyPlanTemplateItem[] = [
  {
    id: "daily-vocab",
    title: "Vocabulary review",
    skill: "vocabulary",
    defaultMinutes: 5,
    description: "Kenali dan ulangi 5–10 kata dasar sehari-hari beserta artinya.",
    href: "/vocabulary",
  },
  {
    id: "daily-grammar",
    title: "Grammar & Kurikulum",
    skill: "grammar",
    defaultMinutes: 7,
    description: "Pelajari satu topik grammar atau unit kurikulum dengan contoh Bahasa Indonesia.",
    href: "/grammar",
  },
  {
    id: "daily-listening",
    title: "Listening",
    skill: "listening",
    defaultMinutes: 6,
    description: "Dengarkan dialog pendek atau sapaan dasar secara berulang.",
    href: "/listening",
  },
  {
    id: "daily-speaking",
    title: "Speaking",
    skill: "speaking",
    defaultMinutes: 7,
    description: "Ucapkan ulang kalimat sapaan dan perkenalan diri dengan lantang.",
    href: "/speaking",
  },
  {
    id: "daily-writing",
    title: "Writing",
    skill: "writing",
    defaultMinutes: 5,
    description: "Tulis 2–3 kalimat sederhana tentang diri sendiri atau aktivitas hari ini.",
    href: "/writing",
  },
];

export function getSkillMetadata(skillId: string): SkillMetadata | undefined {
  return SKILL_CATALOG.find((skill) => skill.id === skillId);
}
