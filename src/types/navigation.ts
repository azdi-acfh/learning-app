export type NavIconKey =
  | "dashboard"
  | "learning-path"
  | "vocabulary"
  | "grammar"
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

export interface NavItem {
  id: string;
  label: string;
  href: string;
  icon: NavIconKey;
  group: "main" | "secondary";
  description: string;
  sprintTarget: string;
  availability: ModuleAvailability;
}
