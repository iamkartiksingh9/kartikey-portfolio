import Image from "next/image";
import { Reveal } from "@/components/animations/reveal";
import { SectionShell } from "@/components/layout/section-shell";
import { AnimatedCounter } from "@/components/shared/animated-counter";
import { SectionHeading } from "@/components/shared/section-heading";
import { Card } from "@/components/ui/card";
import type { PortfolioData } from "@/types";

export function AboutSection({ data }: { data: PortfolioData }) {
  return (
    <SectionShell id="about">
      <SectionHeading
        eyebrow={data.about.eyebrow}
        title={data.about.title}
        description={data.about.description}
      />

      <div className="mt-14 grid gap-8 xl:grid-cols-[0.92fr_1.08fr]">
        <Reveal>
          <Card className="relative overflow-hidden p-6 md:p-8">
            <div className="mb-6 inline-flex rounded-full border border-accent/20 bg-accent-soft px-4 py-2 text-xs uppercase tracking-[0.22em] text-accent">
              {data.about.profileCardLabel}
            </div>
            <div className="relative aspect-[5/6] overflow-hidden rounded-[28px] border border-white/10 bg-white/5">
              <Image
                src={data.about.profileImage}
                alt={data.about.profileCardLabel}
                fill
                sizes="(max-width: 1280px) 100vw, 30vw"
                className="object-cover"
              />
            </div>
            <div className="mt-6 grid gap-4 md:grid-cols-3">
              <div className="rounded-2xl border border-white/10 bg-black/20 p-4">
                <p className="text-xs uppercase tracking-[0.24em] text-white/40">Experience</p>
                <p className="mt-2 text-sm text-white/72">{data.about.experienceSummary}</p>
              </div>
              <div className="rounded-2xl border border-white/10 bg-black/20 p-4">
                <p className="text-xs uppercase tracking-[0.24em] text-white/40">Education</p>
                <p className="mt-2 text-sm text-white/72">{data.about.educationSummary}</p>
              </div>
              <div className="rounded-2xl border border-white/10 bg-black/20 p-4">
                <p className="text-xs uppercase tracking-[0.24em] text-white/40">Achievements</p>
                <p className="mt-2 text-sm text-white/72">{data.about.achievementsSummary}</p>
              </div>
            </div>
          </Card>
        </Reveal>

        <div className="space-y-8">
          <Reveal>
            <Card className="p-6 md:p-8">
              <div className="space-y-5">
                {data.about.bio.map((paragraph) => (
                  <p key={paragraph} className="text-base leading-8 text-white/70 md:text-lg">
                    {paragraph}
                  </p>
                ))}
              </div>

              <div className="mt-8 grid gap-3 md:grid-cols-2">
                {data.about.highlights.map((highlight) => (
                  <div
                    key={highlight}
                    className="rounded-2xl border border-white/10 bg-white/5 px-4 py-4 text-sm text-white/78"
                  >
                    {highlight}
                  </div>
                ))}
              </div>
            </Card>
          </Reveal>

          <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
            {data.about.stats.map((stat, index) => (
              <Reveal key={stat.label} delay={index * 0.06}>
                <Card className="h-full p-5">
                  <p className="text-xs uppercase tracking-[0.24em] text-white/45">{stat.label}</p>
                  <p className="mt-4 font-display text-4xl font-bold text-white">
                    <AnimatedCounter value={stat.value} suffix={stat.suffix} />
                  </p>
                  <p className="mt-3 text-sm leading-7 text-white/62">{stat.description}</p>
                </Card>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </SectionShell>
  );
}
