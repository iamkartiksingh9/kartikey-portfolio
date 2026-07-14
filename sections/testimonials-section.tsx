"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useEffect, useState } from "react";
import { Reveal } from "@/components/animations/reveal";
import { SectionShell } from "@/components/layout/section-shell";
import { SectionHeading } from "@/components/shared/section-heading";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import type { PortfolioData } from "@/types";

export function TestimonialsSection({ data }: { data: PortfolioData }) {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const timer = window.setInterval(() => {
      setIndex((current) => (current + 1) % data.testimonials.items.length);
    }, 4200);

    return () => window.clearInterval(timer);
  }, [data.testimonials.items.length]);

  const current = data.testimonials.items[index];

  return (
    <SectionShell id="testimonials">
      <SectionHeading
        eyebrow={data.testimonials.eyebrow}
        title={data.testimonials.title}
        description={data.testimonials.description}
      />

      <Reveal className="mt-14">
        <Card className="overflow-hidden p-8 md:p-10">
          <AnimatePresence mode="wait">
            <motion.div
              key={current.name}
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -18 }}
              transition={{ duration: 0.45 }}
            >
              <p className="max-w-4xl font-display text-2xl leading-[1.5] text-white md:text-4xl">
                “{current.quote}”
              </p>
              <div className="mt-8 flex flex-wrap items-end justify-between gap-6">
                <div>
                  <p className="text-lg font-semibold text-white">{current.name}</p>
                  <p className="mt-1 text-white/58">
                    {current.role} • {current.company}
                  </p>
                </div>
                <div className="flex gap-3">
                  <Button variant="secondary" onClick={() => setIndex((index - 1 + data.testimonials.items.length) % data.testimonials.items.length)}>
                    Prev
                  </Button>
                  <Button onClick={() => setIndex((index + 1) % data.testimonials.items.length)}>Next</Button>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
        </Card>
      </Reveal>
    </SectionShell>
  );
}
