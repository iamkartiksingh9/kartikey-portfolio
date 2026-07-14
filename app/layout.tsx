import type { Metadata } from "next";
import type { ReactNode } from "react";
import "./globals.css";
import { portfolioData } from "@/constants/data";

export const metadata: Metadata = {
  metadataBase: new URL(portfolioData.site.url),
  title: portfolioData.site.metadataTitle,
  description: portfolioData.site.metadataDescription,
  keywords: portfolioData.site.keywords,
  openGraph: {
    title: portfolioData.site.ogTitle,
    description: portfolioData.site.ogDescription,
    url: portfolioData.site.url,
    siteName: portfolioData.site.name,
    type: "website"
  },
  twitter: {
    card: "summary_large_image",
    title: portfolioData.site.ogTitle,
    description: portfolioData.site.ogDescription
  }
};

export default function RootLayout({
  children
}: Readonly<{
  children: ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="bg-background text-foreground antialiased">{children}</body>
    </html>
  );
}
