"use client";

import { iconMap } from "@/lib/icon-map";
import { cn, scrollToId } from "@/lib/utils";
import { useActiveSection } from "@/hooks/use-active-section";
import type { NavItem } from "@/types";

export function MobileNav({ items }: { items: NavItem[] }) {
  const activeSection = useActiveSection(items);

  return (
    <nav className="fixed inset-x-4 bottom-4 z-[80] lg:hidden" aria-label="Mobile section navigation">
      <div className="glass-panel flex items-center justify-between rounded-full border border-white/10 px-2 py-2 shadow-panel">
        {items.slice(0, 5).map((item) => {
          const Icon = iconMap[item.icon];
          const isActive = activeSection === item.id;

          return (
            <button
              key={item.id}
              type="button"
              onClick={() => scrollToId(item.id)}
              className={cn(
                "flex min-w-[58px] flex-col items-center gap-1 rounded-full px-3 py-2 transition",
                isActive ? "bg-accent text-black" : "text-white/58"
              )}
              aria-current={isActive ? "page" : undefined}
            >
              <Icon className="h-4 w-4" />
              <span className="text-[10px] font-semibold uppercase tracking-[0.18em]">{item.shortLabel}</span>
            </button>
          );
        })}
      </div>
    </nav>
  );
}
