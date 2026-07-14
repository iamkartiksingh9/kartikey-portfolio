import { Reveal } from "@/components/animations/reveal";
import { SectionShell } from "@/components/layout/section-shell";
import { SectionHeading } from "@/components/shared/section-heading";
import { ButtonLink } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { hasUsableHref } from "@/lib/utils";
import type { PortfolioData } from "@/types";

export function EducationSection({ data }: { data: PortfolioData }) {
  return (
    <SectionShell id="education">
      <SectionHeading
        eyebrow={data.education.eyebrow}
        title={data.education.title}
        description={data.education.description}
      />

      <div className="mt-14 space-y-8">
        {data.education.items.map((item, index) => (
          <Reveal key={item.degree} delay={index * 0.08}>
            <Card className="relative overflow-hidden p-6 md:p-8">
              <div className="absolute left-0 top-10 h-24 w-1 rounded-full bg-accent/60" />
              <div className="grid gap-8 lg:grid-cols-[1fr_0.7fr]">
                <div className="pl-5">
                  <p className="text-sm uppercase tracking-[0.28em] text-accent">{item.duration}</p>
                  <h3 className="mt-4 font-display text-2xl font-bold text-white md:text-3xl">
                    {item.degree}
                  </h3>
                  <p className="mt-2 text-lg text-white/74">{item.institution}</p>
                  <p className="mt-5 max-w-2xl text-base leading-8 text-white/66">{item.description}</p>
                </div>

                <div className="grid gap-4 rounded-[28px] border border-white/10 bg-black/20 p-5">
                  <div>
                    <p className="text-xs uppercase tracking-[0.24em] text-white/42">CGPA</p>
                    <p className="mt-2 text-xl font-semibold text-white">{item.cgpa}</p>
                  </div>
                  <div>
                    <p className="text-xs uppercase tracking-[0.24em] text-white/42">Graduation</p>
                    <p className="mt-2 text-base text-white/74">{item.graduation}</p>
                  </div>
                  <div>
                    <p className="text-xs uppercase tracking-[0.24em] text-white/42">Focus Areas</p>
                    <div className="mt-3 flex flex-wrap gap-2">
                      {item.skills.map((skill) => (
                        <span
                          key={skill}
                          className="rounded-full border border-white/10 bg-white/5 px-3 py-2 text-sm text-white/72"
                        >
                          {skill}
                        </span>
                      ))}
                    </div>
                  </div>
                  {hasUsableHref(item.marksheetHref) ? (
                    <ButtonLink
                      href={item.marksheetHref}
                      variant="secondary"
                      target="_blank"
                      rel="noreferrer"
                      className="mt-2 w-fit"
                    >
                      {item.marksheetLabel}
                    </ButtonLink>
                  ) : null}
                </div>
              </div>
            </Card>
          </Reveal>
        ))}
      </div>
    </SectionShell>
  );
}
