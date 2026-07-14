"use client";

import type { ReactNode } from "react";
import { CursorFollower } from "@/components/effects/cursor-follower";
import { LoadingScreen } from "@/components/effects/loading-screen";
import { FloatingNav } from "@/components/navigation/floating-nav";
import { MobileNav } from "@/components/navigation/mobile-nav";
import { ScrollProgress } from "@/components/navigation/scroll-progress";
import { useLenis } from "@/hooks/use-lenis";
import type { PortfolioData } from "@/types";

export function SiteShell({
  children,
  data
}: {
  children: ReactNode;
  data: PortfolioData;
}) {
  useLenis();

  return (
    <>
      <LoadingScreen name={data.site.name} />
      <ScrollProgress />
      <CursorFollower />
      <FloatingNav
        items={data.navigation.items}
        ariaLabel={data.navigation.desktopLabel}
        mobileMenuLabel={data.navigation.mobileMenuLabel}
      />
      <MobileNav items={data.navigation.items} />
      <main className="relative overflow-hidden pb-28 lg:pb-0">{children}</main>
    </>
  );
}
