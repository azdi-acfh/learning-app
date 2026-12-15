import * as React from "react";
import {
  BarChart3,
  BookOpen,
  Compass,
  FileText,
  GraduationCap,
  Headphones,
  HelpCircle,
  Info,
  LayoutDashboard,
  Mic,
  PenLine,
  Settings,
  SpellCheck,
  Volume2,
} from "lucide-react";
import type { NavIconKey } from "@/types/navigation";

const ICON_MAP: Record<NavIconKey, React.ComponentType<{ className?: string }>> = {
  dashboard: LayoutDashboard,
  "learning-path": Compass,
  vocabulary: BookOpen,
  grammar: SpellCheck,
  toefl: GraduationCap,
  listening: Headphones,
  speaking: Mic,
  writing: PenLine,
  reading: FileText,
  pronunciation: Volume2,
  progress: BarChart3,
  settings: Settings,
  about: Info,
  help: HelpCircle,
};

export interface NavIconProps {
  name: NavIconKey;
  className?: string;
}

export function NavIcon({ name, className }: NavIconProps) {
  const Icon = ICON_MAP[name];
  return <Icon className={className} aria-hidden="true" />;
}
