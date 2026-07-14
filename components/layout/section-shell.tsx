import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

export function SectionShell({
  id,
  className,
  children
}: {
  id: string;
  className?: string;
  children: ReactNode;
}) {
  return (
    <section id={id} className={cn("relative scroll-mt-24 px-5 py-24 md:px-8 lg:px-14", className)}>
      <div className="mx-auto max-w-7xl">{children}</div>
    </section>
  );
}
