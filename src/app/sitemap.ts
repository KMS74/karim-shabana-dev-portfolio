import type { MetadataRoute } from "next";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://karimshabana.dev";

  return [
    {
      url: baseUrl,
      lastModified: new Date("2026-12-05"),
      changeFrequency: "weekly",
      priority: 1,
    },
  ];
}
