import {
  BookOpen,
  Braces,
  Code2,
  Cpu,
  Database,
  Layers,
  Palette,
  Server,
  Sparkles,
  type LucideIcon,
} from "lucide-react";

const ICON_MAP: Record<string, LucideIcon> = {
  BookOpen,
  Braces,
  Code2,
  Cpu,
  Database,
  Layers,
  Palette,
  Server,
  Sparkles,
};

interface DynamicIconProps {
  name: string;
  className?: string;
  strokeWidth?: number;
}

export function DynamicIcon({
  name,
  className,
  strokeWidth = 1.75,
}: DynamicIconProps) {
  const Icon = ICON_MAP[name] ?? BookOpen;
  return <Icon className={className} strokeWidth={strokeWidth} aria-hidden />;
}
