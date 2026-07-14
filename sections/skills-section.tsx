import { Reveal } from "@/components/animations/reveal";
import { SectionShell } from "@/components/layout/section-shell";
import { SectionHeading } from "@/components/shared/section-heading";
import { Card } from "@/components/ui/card";
import { iconMap } from "@/lib/icon-map";
import type { PortfolioData } from "@/types";

export function SkillsSection({ data }: { data: PortfolioData }) {
  return (
    <SectionShell id="skills">
      <SectionHeading
        eyebrow={data.skills.eyebrow}
        title={data.skills.title}
        description={data.skills.description}
      />

      <div className="mt-14 grid gap-5 md:grid-cols-2 xl:grid-cols-3">
        {data.skills.categories.map((category, categoryIndex) => (
          <Reveal key={category.title} delay={categoryIndex * 0.05}>
            <Card className="h-full p-6 transition duration-300 hover:-translate-y-1 hover:border-accent/30">
              <p className="text-xs uppercase tracking-[0.24em] text-accent">{category.title}</p>
              <p className="mt-3 text-sm leading-7 text-white/62">{category.description}</p>

              <div className="mt-6 space-y-4">
                {category.items.map((skill) => {
                  const Icon = iconMap[skill.icon];

                  return (
                    <div key={skill.name} className="rounded-2xl border border-white/10 bg-black/20 p-4">
                      <div className="flex items-center justify-between gap-3">
                        <div className="flex items-center gap-3">
                          <span className="flex h-10 w-10 items-center justify-center rounded-full bg-accent-soft text-accent">
                            <Icon className="h-4 w-4" />
                          </span>
                          <span className="text-sm font-medium text-white">{skill.name}</span>
                        </div>
                        <span className="text-sm text-white/52">{skill.level}%</span>
                      </div>
                      <div className="mt-4 h-2 rounded-full bg-white/8">
                        <div
                          className="h-full rounded-full bg-gradient-to-r from-accent to-emerald-300 transition-all duration-1000"
                          style={{ width: `${skill.level}%` }}
                        />
                      </div>
                    </div>
                  );
                })}
              </div>
            </Card>
          </Reveal>
        ))}
      </div>
    </SectionShell>
  );
}
