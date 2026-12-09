import type { MetadataRoute } from "next";
import { cacheLife } from "next/cache";

import { getAllPosts, getAllTags } from "@/lib/blog";
import { SITE_URL } from "@/lib/site-url";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  "use cache";
  cacheLife("hours");

  const [posts, tags] = await Promise.all([getAllPosts(), getAllTags()]);
  const baseDate = new Date("2026-12-08T00:00:00Z");
  const latestPostDate = posts[0]
    ? new Date(`${posts[0].updatedAt ?? posts[0].publishedAt}T00:00:00Z`)
    : baseDate;

  const postEntries: MetadataRoute.Sitemap = posts.map((post) => ({
    url: `${SITE_URL}/blog/${post.slug}`,
    lastModified: new Date(`${post.updatedAt ?? post.publishedAt}T00:00:00Z`),
    changeFrequency: "monthly",
    priority: 0.85,
  }));

  const tagEntries: MetadataRoute.Sitemap = tags.map((tag) => ({
    url: `${SITE_URL}/blog/tags/${tag.slug}`,
    lastModified: latestPostDate,
    changeFrequency: "weekly",
    priority: 0.7,
  }));

  return [
    {
      url: SITE_URL,
      lastModified: baseDate,
      changeFrequency: "weekly",
      priority: 1,
    },
    {
      url: `${SITE_URL}/resume`,
      lastModified: baseDate,
      changeFrequency: "monthly",
      priority: 0.9,
    },
    {
      url: `${SITE_URL}/blog`,
      lastModified: latestPostDate,
      changeFrequency: "weekly",
      priority: 0.9,
    },
    ...postEntries,
    ...tagEntries,
  ];
}
