import type { MetadataRoute } from "next";
import { portfolioData } from "@/constants/data";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: portfolioData.site.url,
      lastModified: new Date(),
      changeFrequency: "weekly",
      priority: 1
    }
  ];
}
