import { Reveal } from "@/components/animations/reveal";
import { SectionShell } from "@/components/layout/section-shell";
import { SectionHeading } from "@/components/shared/section-heading";
import { Card } from "@/components/ui/card";
import { iconMap } from "@/lib/icon-map";
import type { PortfolioData } from "@/types";

export function ServicesSection({ data }: { data: PortfolioData }) {
  return (
    <SectionShell id="services">
      <SectionHeading
        eyebrow={data.services.eyebrow}
        title={data.services.title}
        description={data.services.description}
      />

      <div className="mt-14 grid gap-5 md:grid-cols-2 xl:grid-cols-3">
        {data.services.items.map((item, index) => {
          const Icon = iconMap[item.icon];

          return (
            <Reveal key={item.title} delay={index * 0.06}>
              <Card className="h-full p-6 transition duration-300 hover:-translate-y-1 hover:border-accent/30">
                <span className="flex h-14 w-14 items-center justify-center rounded-2xl bg-accent-soft text-accent">
                  <Icon className="h-5 w-5" />
                </span>
                <h3 className="mt-6 font-display text-2xl font-bold text-white">{item.title}</h3>
                <p className="mt-4 text-sm leading-8 text-white/66">{item.description}</p>
              </Card>
            </Reveal>
          );
        })}
      </div>
    </SectionShell>
  );
}
