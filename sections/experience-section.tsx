import Image from "next/image";
import { Reveal } from "@/components/animations/reveal";
import { SectionShell } from "@/components/layout/section-shell";
import { SectionHeading } from "@/components/shared/section-heading";
import { ButtonLink } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { hasUsableHref } from "@/lib/utils";
import type { PortfolioData } from "@/types";

export function ExperienceSection({ data }: { data: PortfolioData }) {
  return (
    <SectionShell id="experience">
      <SectionHeading
        eyebrow={data.experience.eyebrow}
        title={data.experience.title}
        description={data.experience.description}
      />

      <div className="relative mt-14 space-y-8 before:absolute before:left-5 before:top-3 before:h-[calc(100%-1.5rem)] before:w-px before:bg-white/10 md:before:left-7">
        {data.experience.items.map((item, index) => (
          <Reveal key={`${item.company}-${item.role}`} delay={index * 0.08}>
            <div className="relative pl-14">
              <span className="absolute left-[14px] top-8 h-3 w-3 rounded-full bg-accent shadow-glow md:left-6" />
              <Card className="overflow-hidden p-6 md:p-8">
                <div className="grid gap-8 lg:grid-cols-[0.9fr_1.1fr]">
                  <div>
                    <div className="flex items-center gap-4">
                      <div className="relative h-14 w-14 overflow-hidden rounded-2xl border border-white/10 bg-white/5">
                        <Image src={item.logo} alt={item.company} fill className="object-cover" sizes="56px" />
                      </div>
                      <div>
                        <p className="text-xs uppercase tracking-[0.26em] text-accent">{item.duration}</p>
                        <h3 className="mt-1 font-display text-2xl font-bold text-white">{item.company}</h3>
                      </div>
                    </div>

                    <p className="mt-6 text-lg text-white/78">
                      {item.role} <span className="text-white/38">• {item.location}</span>
                    </p>
                    <p className="mt-4 text-base leading-8 text-white/65">{item.summary}</p>

                    <div className="mt-6 flex flex-wrap gap-2">
                      {item.techStack.map((tech) => (
                        <span
                          key={tech}
                          className="rounded-full border border-white/10 bg-white/5 px-3 py-2 text-sm text-white/72"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="rounded-[28px] border border-white/10 bg-black/20 p-5">
                    <ul className="space-y-4 text-sm leading-7 text-white/72">
                      {item.responsibilities.map((responsibility) => (
                        <li key={responsibility} className="flex gap-3">
                          <span className="mt-2 h-2 w-2 rounded-full bg-accent" />
                          <span>{responsibility}</span>
                        </li>
                      ))}
                    </ul>

                    {hasUsableHref(item.certificateHref) ? (
                      <ButtonLink
                        href={item.certificateHref}
                        target="_blank"
                        rel="noreferrer"
                        variant="secondary"
                        className="mt-6 w-fit"
                      >
                        {item.certificateLabel}
                      </ButtonLink>
                    ) : null}
                  </div>
                </div>
              </Card>
            </div>
          </Reveal>
        ))}
      </div>
    </SectionShell>
  );
}
