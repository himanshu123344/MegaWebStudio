import { Code2, Layout, Palette, Smartphone, TrendingUp, type LucideIcon } from "lucide-react";

const CATEGORY_ICONS: Record<string, { Icon: LucideIcon; color: string }> = {
  Layout: { Icon: Layout, color: "text-violet-600" },
  Code2: { Icon: Code2, color: "text-violet-600" },
  Palette: { Icon: Palette, color: "text-pink-600" },
  Smartphone: { Icon: Smartphone, color: "text-emerald-600" },
  TrendingUp: { Icon: TrendingUp, color: "text-amber-600" },
};

/** Icon for a service category, chosen by the icon name stored in the database. */
export function CategoryIcon({ name, className = "w-5 h-5" }: { name: string; className?: string }) {
  const { Icon, color } = CATEGORY_ICONS[name] ?? CATEGORY_ICONS.Layout;
  return <Icon className={`${className} ${color}`} aria-hidden />;
}
