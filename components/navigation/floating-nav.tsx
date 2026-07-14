"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { iconMap } from "@/lib/icon-map";
import { cn, scrollToId } from "@/lib/utils";
import { useActiveSection } from "@/hooks/use-active-section";
import type { NavItem } from "@/types";

export function FloatingNav({
  items,
  ariaLabel,
  mobileMenuLabel
}: {
  items: NavItem[];
  ariaLabel: string;
  mobileMenuLabel: string;
}) {
  const activeSection = useActiveSection(items);
  const [open, setOpen] = useState(false);
  const MenuIcon = iconMap.menu;
  const CloseIcon = iconMap.x;

  const handleNavigate = (id: string) => {
    scrollToId(id);
    setOpen(false);
  };

  return (
    <>
      <nav
        aria-label={ariaLabel}
        className="fixed left-6 top-1/2 z-[80] hidden -translate-y-1/2 lg:block"
      >
        <div className="glass-panel flex flex-col gap-3 rounded-[28px] border border-white/10 p-3 shadow-panel">
          {items.map((item) => {
            const Icon = iconMap[item.icon];
            const isActive = activeSection === item.id;

            return (
              <button
                key={item.id}
                type="button"
                onClick={() => handleNavigate(item.id)}
                className={cn(
                  "group flex items-center gap-3 rounded-2xl px-3 py-3 text-left transition",
                  isActive ? "bg-accent text-black shadow-glow" : "text-white/68 hover:bg-white/6 hover:text-white"
                )}
                aria-current={isActive ? "page" : undefined}
              >
                <Icon className="h-4 w-4" />
                <span className="text-xs font-semibold uppercase tracking-[0.24em]">{item.shortLabel}</span>
              </button>
            );
          })}
        </div>
      </nav>

      <button
        type="button"
        className="glass-panel fixed right-5 top-5 z-[82] flex h-12 w-12 items-center justify-center rounded-full border border-white/10 text-white lg:hidden"
        aria-label={mobileMenuLabel}
        onClick={() => setOpen((current) => !current)}
      >
        {open ? <CloseIcon className="h-5 w-5" /> : <MenuIcon className="h-5 w-5" />}
      </button>

      <AnimatePresence>
        {open ? (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[81] bg-black/75 backdrop-blur-lg lg:hidden"
          >
            <motion.div
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
              className="ml-auto flex h-full w-[82%] max-w-sm flex-col bg-[#0a0a0a]/95 px-6 py-24"
            >
              <div className="space-y-4">
                {items.map((item, index) => {
                  const Icon = iconMap[item.icon];
                  return (
                    <motion.button
                      key={item.id}
                      type="button"
                      initial={{ opacity: 0, x: 20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: index * 0.04 }}
                      onClick={() => handleNavigate(item.id)}
                      className={cn(
                        "flex w-full items-center gap-4 rounded-2xl border px-4 py-4 text-left transition",
                        activeSection === item.id
                          ? "border-accent/30 bg-accent-soft text-white"
                          : "border-white/8 bg-white/5 text-white/72"
                      )}
                    >
                      <span className="flex h-10 w-10 items-center justify-center rounded-full bg-white/5">
                        <Icon className="h-4 w-4" />
                      </span>
                      <span className="font-medium">{item.label}</span>
                    </motion.button>
                  );
                })}
              </div>
            </motion.div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </>
  );
}
