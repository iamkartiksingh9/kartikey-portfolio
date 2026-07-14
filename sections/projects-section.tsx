"use client";

import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { useState } from "react";
import { Reveal } from "@/components/animations/reveal";
import { SectionShell } from "@/components/layout/section-shell";
import { SectionHeading } from "@/components/shared/section-heading";
import { ButtonLink } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { cn, hasUsableHref } from "@/lib/utils";
import type { PortfolioData } from "@/types";

export function ProjectsSection({ data }: { data: PortfolioData }) {
  const [activeFilter, setActiveFilter] = useState(data.projects.filters[0]);

  const filteredProjects =
    activeFilter === data.projects.filters[0]
      ? data.projects.items
      : data.projects.items.filter((project) => project.category === activeFilter);

  return (
    <SectionShell id="projects">
      <SectionHeading
        eyebrow={data.projects.eyebrow}
        title={data.projects.title}
        description={data.projects.description}
      />

      <Reveal className="mt-10">
        <div className="flex flex-wrap gap-3">
          {data.projects.filters.map((filter) => (
            <button
              key={filter}
              type="button"
              onClick={() => setActiveFilter(filter)}
              className={cn(
                "rounded-full border px-4 py-3 text-sm transition",
                activeFilter === filter
                  ? "border-accent/30 bg-accent text-black"
                  : "border-white/10 bg-white/5 text-white/64 hover:border-accent/20 hover:text-white"
              )}
            >
              {filter}
            </button>
          ))}
        </div>
      </Reveal>

      <motion.div layout className="mt-10 grid gap-6 xl:grid-cols-2">
        <AnimatePresence mode="popLayout">
          {filteredProjects.map((project, index) => (
            <motion.div
              layout
              key={project.name}
              initial={{ opacity: 0, y: 32 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 18 }}
              transition={{ duration: 0.45, delay: index * 0.05 }}
            >
              <Card className="group h-full overflow-hidden p-5 transition duration-300 hover:-translate-y-1 hover:border-accent/30">
                <div className="relative aspect-[16/10] overflow-hidden rounded-[28px] border border-white/10">
                  <Image
                    src={project.image}
                    alt={project.name}
                    fill
                    sizes="(max-width: 1280px) 100vw, 45vw"
                    className="object-cover transition duration-700 group-hover:scale-[1.03]"
                  />
                </div>
                <div className="mt-6 flex flex-wrap items-center justify-between gap-4">
                  <div>
                    <p className="text-xs uppercase tracking-[0.26em] text-accent">{project.category}</p>
                    <h3 className="mt-2 font-display text-2xl font-bold text-white">{project.name}</h3>
                  </div>
                  <div className="flex gap-3">
                    {hasUsableHref(project.github) ? (
                      <ButtonLink href={project.github} target="_blank" rel="noreferrer" variant="secondary">
                        GitHub
                      </ButtonLink>
                    ) : null}
                    {hasUsableHref(project.liveDemo) ? (
                      <ButtonLink href={project.liveDemo} target="_blank" rel="noreferrer">
                        Live Demo
                      </ButtonLink>
                    ) : null}
                  </div>
                </div>
                <p className="mt-4 text-base leading-8 text-white/68">{project.description}</p>
                <p className="mt-5 rounded-[24px] border border-white/10 bg-black/20 p-4 text-sm leading-7 text-white/62">
                  {project.caseStudy}
                </p>
                <div className="mt-5 flex flex-wrap gap-2">
                  {project.stack.map((item) => (
                    <span
                      key={item}
                      className="rounded-full border border-white/10 bg-white/5 px-3 py-2 text-sm text-white/74"
                    >
                      {item}
                    </span>
                  ))}
                </div>
                <div className="mt-5 grid gap-3 md:grid-cols-3">
                  {project.features.map((feature) => (
                    <div key={feature} className="rounded-2xl border border-white/10 bg-white/5 px-4 py-4 text-sm text-white/72">
                      {feature}
                    </div>
                  ))}
                </div>
              </Card>
            </motion.div>
          ))}
        </AnimatePresence>
      </motion.div>
    </SectionShell>
  );
}
