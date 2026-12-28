import type { MetadataRoute } from "next";
import { site } from "@/content/site";
import { workItems } from "@/content/work";

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date("2026-12-28");

  return [
    {
      url: site.url,
      lastModified,
      changeFrequency: "monthly",
      priority: 1,
    },
    ...workItems.map((item) => ({
      url: `${site.url}/work/${item.slug}`,
      lastModified,
      changeFrequency: "yearly" as const,
      priority: 0.7,
    })),
  ];
}
