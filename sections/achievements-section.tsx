import { Reveal } from "@/components/animations/reveal";
import { SectionShell } from "@/components/layout/section-shell";
import { SectionHeading } from "@/components/shared/section-heading";
import { Card } from "@/components/ui/card";
import type { PortfolioData } from "@/types";

export function AchievementsSection({ data }: { data: PortfolioData }) {
  return (
    <SectionShell id="achievements">
      <SectionHeading
        eyebrow={data.achievements.eyebrow}
        title={data.achievements.title}
        description={data.achievements.description}
      />

      <div className="mt-14 grid gap-5 md:grid-cols-2 xl:grid-cols-4">
        {data.achievements.items.map((item, index) => (
          <Reveal key={item.title} delay={index * 0.07}>
            <Card className="h-full p-6">
              <p className="text-xs uppercase tracking-[0.24em] text-accent">{item.title}</p>
              <p className="mt-4 font-display text-5xl font-bold text-white">{item.value}</p>
              <p className="mt-4 text-sm leading-7 text-white/64">{item.description}</p>
            </Card>
          </Reveal>
        ))}
      </div>
    </SectionShell>
  );
}
