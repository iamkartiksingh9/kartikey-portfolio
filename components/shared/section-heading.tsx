import { Reveal } from "@/components/animations/reveal";

export function SectionHeading({
  eyebrow,
  title,
  description
}: {
  eyebrow: string;
  title: string;
  description: string;
}) {
  return (
    <Reveal className="max-w-3xl">
      <div className="mb-5 inline-flex rounded-full border border-accent/20 bg-accent-soft px-4 py-2 text-xs font-semibold uppercase tracking-[0.28em] text-accent">
        {eyebrow}
      </div>
      <h2 className="font-display text-3xl font-bold leading-tight text-white md:text-5xl">{title}</h2>
      <p className="mt-5 max-w-2xl text-base leading-8 text-white/68 md:text-lg">{description}</p>
    </Reveal>
  );
}
