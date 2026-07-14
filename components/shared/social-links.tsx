import Link from "next/link";
import { Magnetic } from "@/components/effects/magnetic";
import { iconMap } from "@/lib/icon-map";
import { cn } from "@/lib/utils";
import type { SocialLink } from "@/types";

export function SocialLinks({
  items,
  compact = false
}: {
  items: SocialLink[];
  compact?: boolean;
}) {
  return (
    <div className={cn("flex flex-wrap gap-3", compact && "gap-2")}>
      {items.map((item) => {
        const Icon = iconMap[item.icon];
        return (
          <Magnetic key={item.label}>
            <Link
              href={item.href}
              target={item.href.startsWith("http") ? "_blank" : undefined}
              rel={item.href.startsWith("http") ? "noreferrer" : undefined}
              className={cn(
                "group flex items-center gap-3 rounded-full border border-white/10 bg-white/5 px-4 py-3 text-sm text-white/84 transition hover:border-accent/40 hover:bg-accent-soft",
                compact && "px-3 py-2"
              )}
            >
              <span className="flex h-9 w-9 items-center justify-center rounded-full bg-white/6 text-accent">
                <Icon className="h-4 w-4" />
              </span>
              <span className="min-w-0">
                <span className="block text-xs uppercase tracking-[0.22em] text-white/40">{item.label}</span>
                <span className="truncate">{item.value}</span>
              </span>
            </Link>
          </Magnetic>
        );
      })}
    </div>
  );
}
