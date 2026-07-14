"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { ButtonLink } from "@/components/ui/button";
import { GridOrbs } from "@/components/effects/grid-orbs";
import { Magnetic } from "@/components/effects/magnetic";
import { SocialLinks } from "@/components/shared/social-links";
import { SectionShell } from "@/components/layout/section-shell";
import { iconMap } from "@/lib/icon-map";
import { scrollToId } from "@/lib/utils";
import type { HeroData, PortfolioData } from "@/types";

function HeroButtons({ hero }: { hero: HeroData }) {
  const PrimaryIcon = iconMap[hero.primaryCta.icon];
  const SecondaryIcon = iconMap[hero.secondaryCta.icon];
  const TertiaryIcon = iconMap[hero.tertiaryCta.icon];

  return (
    <div className="flex flex-wrap gap-3">
      <Magnetic>
        <ButtonLink href={hero.primaryCta.href} size="lg">
          <PrimaryIcon className="h-4 w-4" />
          {hero.primaryCta.label}
        </ButtonLink>
      </Magnetic>
      <Magnetic>
        <ButtonLink href={hero.secondaryCta.href} size="lg" variant="secondary">
          <SecondaryIcon className="h-4 w-4" />
          {hero.secondaryCta.label}
        </ButtonLink>
      </Magnetic>
      <Magnetic>
        <ButtonLink href={hero.tertiaryCta.href} size="lg" variant="ghost" className="border border-white/10 bg-white/5">
          <TertiaryIcon className="h-4 w-4" />
          {hero.tertiaryCta.label}
        </ButtonLink>
      </Magnetic>
    </div>
  );
}

export function HeroSection({ data }: { data: PortfolioData }) {
  return (
    <SectionShell id="hero" className="min-h-screen overflow-hidden pt-8 md:pt-12 lg:pl-48 xl:pl-56">
      <GridOrbs />
      <div className="relative z-10 grid min-h-[calc(100vh-8rem)] items-center gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(280px,360px)] lg:pt-12 xl:grid-cols-[minmax(0,1fr)_390px]">
        <div className="min-w-0">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="mb-6 inline-flex rounded-full border border-white/10 bg-white/5 px-4 py-2 text-xs font-semibold uppercase tracking-[0.26em] text-accent"
          >
            {data.hero.availability}
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 32 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.08 }}
            className="max-w-[980px] text-balance font-display text-5xl font-bold leading-[1.02] text-white md:text-6xl lg:text-7xl xl:text-[4.75rem] 2xl:text-[5rem]"
          >
            {data.hero.headingLead} <span className="text-accent">{data.hero.headingAccent}</span>{" "}
            {data.hero.headingTrail}
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 28 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.18 }}
            className="mt-7 max-w-2xl text-lg leading-8 text-white/70"
          >
            {data.hero.intro}
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.26 }}
            className="mt-9"
          >
            <HeroButtons hero={data.hero} />
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.34 }}
            className="mt-8"
          >
            <SocialLinks items={data.hero.socialLinks} />
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.42 }}
            className="mt-12 overflow-hidden rounded-full border border-white/10 bg-white/5 p-3"
          >
            <div className="flex min-w-max gap-3">
              {[...data.hero.spotlight, ...data.hero.spotlight].map((item, index) => (
                <span
                  key={`${item}-${index}`}
                  className="rounded-full border border-white/10 bg-black/30 px-4 py-2 text-sm text-white/70"
                >
                  {item}
                </span>
              ))}
            </div>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, scale: 0.92, y: 24 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.2 }}
          className="relative"
        >
          <div className="glass-panel relative overflow-hidden rounded-[36px] border border-white/10 p-5 shadow-panel">
            <div className="flex items-start justify-between gap-4">
              <span className="min-w-0 rounded-full border border-accent/20 bg-accent-soft px-3 py-1 text-xs uppercase tracking-[0.18em] text-accent">
                {data.site.role}
              </span>
              <span className="shrink-0 text-sm text-white/50">{data.site.location}</span>
            </div>
            <div className="relative mx-auto mt-6 aspect-[4/5] max-w-[300px] overflow-hidden rounded-[28px] border border-white/10 bg-gradient-to-br from-white/10 to-white/0 xl:max-w-[330px]">
              <Image
                src={data.hero.profileImage}
                alt={data.site.name}
                fill
                priority
                sizes="(max-width: 1024px) 90vw, 35vw"
                className="object-cover object-[50%_18%]"
              />
            </div>
          </div>
        </motion.div>
      </div>

      <motion.button
        type="button"
        onClick={() => scrollToId("about")}
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1, delay: 0.6 }}
        className="absolute bottom-8 left-1/2 z-10 flex -translate-x-1/2 flex-col items-center gap-3 text-sm text-white/55"
      >
        <span>{data.hero.scrollLabel}</span>
        <span className="flex h-14 w-8 items-start justify-center rounded-full border border-white/10 p-2">
          <span className="h-2 w-2 animate-bounce rounded-full bg-accent" />
        </span>
      </motion.button>
    </SectionShell>
  );
}
