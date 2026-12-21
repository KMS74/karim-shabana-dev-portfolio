import type { MetadataRoute } from "next";
import { cacheLife } from "next/cache";

import { getAllPosts, getAllTags } from "@/lib/blog";
import { tagToSlug } from "@/lib/blog-format";
import { SITE_URL } from "@/lib/site-url";

function toIsoDate(dateStr: string): Date {
  return new Date(`${dateStr}T00:00:00Z`);
}

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  "use cache";
  cacheLife("hours");

  const [posts, tags] = await Promise.all([getAllPosts(), getAllTags()]);

  const canonicalPosts = posts.filter(
    (post) => !post.canonicalUrl || post.canonicalUrl.startsWith(SITE_URL),
  );

  const latestDateStr = canonicalPosts.reduce<string>(
    (latest, post) => {
      const candidate = post.updatedAt ?? post.publishedAt;
      return candidate > latest ? candidate : latest;
    },
    "2026-12-08",
  );
  const latestPostDate = toIsoDate(latestDateStr);

  const tagLastModMap = new Map<string, string>();
  for (const post of canonicalPosts) {
    const postDate = post.updatedAt ?? post.publishedAt;
    for (const tag of post.tags) {
      const slug = tagToSlug(tag);
      const current = tagLastModMap.get(slug);
      if (!current || postDate > current) {
        tagLastModMap.set(slug, postDate);
      }
    }
  }

  const postEntries: MetadataRoute.Sitemap = canonicalPosts.map((post) => {
    const postUrl = `${SITE_URL}/blog/${post.slug}`;
    const images: string[] = [];
    if (post.coverImage) {
      images.push(`${SITE_URL}${post.coverImage}`);
    }
    images.push(`${postUrl}/opengraph-image`);

    return {
      url: postUrl,
      lastModified: toIsoDate(post.updatedAt ?? post.publishedAt),
      changeFrequency: "monthly",
      priority: post.featured ? 0.9 : 0.85,
      images,
    };
  });

  const tagEntries: MetadataRoute.Sitemap = tags.map((tag) => {
    const tagDate = tagLastModMap.get(tag.slug);
    return {
      url: `${SITE_URL}/blog/tags/${tag.slug}`,
      lastModified: tagDate ? toIsoDate(tagDate) : latestPostDate,
      changeFrequency: "weekly",
      priority: 0.7,
    };
  });

  return [
    {
      url: SITE_URL,
      lastModified: latestPostDate,
      changeFrequency: "weekly",
      priority: 1,
      images: [`${SITE_URL}/opengraph-image`],
    },
    {
      url: `${SITE_URL}/blog`,
      lastModified: latestPostDate,
      changeFrequency: "weekly",
      priority: 0.95,
      images: [`${SITE_URL}/blog/opengraph-image`],
    },
    {
      url: `${SITE_URL}/resume`,
      lastModified: latestPostDate,
      changeFrequency: "monthly",
      priority: 0.9,
      images: [`${SITE_URL}/resume/opengraph-image`],
    },
    ...postEntries,
    ...tagEntries,
  ];
}
