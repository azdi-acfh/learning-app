export type NavIconKey =
  | "dashboard"
  | "learning-path"
  | "vocabulary"
  | "grammar"
  | "toefl"
  | "listening"
  | "speaking"
  | "writing"
  | "reading"
  | "pronunciation"
  | "progress"
  | "settings"
  | "about"
  | "help";

export type ModuleAvailability = "foundation" | "planned";

export interface NavSubItem {
  id: string;
  label: string;
  href: string;
  description: string;
  exactMatch?: boolean;
}

export interface NavItem {
  id: string;
  label: string;
  href: string;
  icon: NavIconKey;
  group: "primary" | "priority_skills" | "foundation" | "secondary";
  description: string;
  sprintTarget: string;
  availability: ModuleAvailability;
  badge?: string;
  children?: NavSubItem[];
}

export interface NavSection {
  id: string;
  title: string;
  subtitle?: string;
  collapsible: boolean;
  defaultOpen: boolean;
  items: NavItem[];
}
