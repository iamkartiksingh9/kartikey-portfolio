"use client";

import { SectionShell } from "@/components/layout/section-shell";
import { Button } from "@/components/ui/button";
import { scrollToId } from "@/lib/utils";
import type { PortfolioData } from "@/types";

export function FooterSection({ data }: { data: PortfolioData }) {
  return (
    <SectionShell id="footer" className="pb-12 pt-12">
      <div className="mx-auto max-w-7xl">
        <div className="mb-8 h-px w-full bg-gradient-to-r from-transparent via-white/15 to-transparent" />
        <div className="flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
          <div>
            <p className="font-display text-2xl font-bold text-white">{data.site.name}</p>
            <p className="mt-2 text-white/56">{data.footer.tagline}</p>
          </div>
          <Button variant="secondary" onClick={() => scrollToId("hero")}>
            {data.footer.backToTopLabel}
          </Button>
        </div>
        <p className="mt-8 text-sm text-white/40">{data.footer.copyright}</p>
      </div>
    </SectionShell>
  );
}
