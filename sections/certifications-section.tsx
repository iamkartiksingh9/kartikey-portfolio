import Image from "next/image";
import { Reveal } from "@/components/animations/reveal";
import { SectionShell } from "@/components/layout/section-shell";
import { SectionHeading } from "@/components/shared/section-heading";
import { ButtonLink } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import type { PortfolioData } from "@/types";

export function CertificationsSection({ data }: { data: PortfolioData }) {
  return (
    <SectionShell id="certifications">
      <SectionHeading
        eyebrow={data.certifications.eyebrow}
        title={data.certifications.title}
        description={data.certifications.description}
      />

      <div className="mt-14 grid gap-5 md:grid-cols-2">
        {data.certifications.items.map((item, index) => (
          <Reveal key={item.name} delay={index * 0.07}>
            <Card className="h-full p-6">
              <div className="flex items-start justify-between gap-6">
                <div className="flex items-start gap-4">
                  <div className="relative h-14 w-14 overflow-hidden rounded-2xl border border-white/10 bg-white/5">
                    <Image src={item.logo} alt={item.provider} fill sizes="56px" className="object-cover" />
                  </div>
                  <div>
                    <p className="text-xs uppercase tracking-[0.24em] text-accent">{item.issueDate}</p>
                    <h3 className="mt-2 font-display text-2xl font-bold text-white">{item.name}</h3>
                    <p className="mt-2 text-white/66">{item.provider}</p>
                  </div>
                </div>
              </div>

              <div className="mt-6 flex flex-wrap gap-3">
                <ButtonLink href={item.credentialHref} target="_blank" rel="noreferrer">
                  {item.credentialLabel}
                </ButtonLink>
                <ButtonLink href={item.verificationHref} target="_blank" rel="noreferrer" variant="secondary">
                  {item.verificationLabel}
                </ButtonLink>
              </div>
            </Card>
          </Reveal>
        ))}
      </div>
    </SectionShell>
  );
}
