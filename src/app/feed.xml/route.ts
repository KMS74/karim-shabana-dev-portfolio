import { cacheLife } from "next/cache";

import { PROFILE } from "@/data/profile";
import { getAllPosts } from "@/lib/blog";
import { SITE_URL } from "@/lib/site-url";

function escapeXml(value: string): string {
  return value
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&apos;");
}

async function buildRssFeedXml(): Promise<string> {
  "use cache";
  cacheLife("hours");

  const posts = await getAllPosts();
  const latestDate = posts[0]?.publishedAt ?? "2026-12-01";
  const lastBuildDate = new Date(`${latestDate}T00:00:00Z`).toUTCString();

  const itemsXml = posts
    .map((post) => {
      const postUrl = `${SITE_URL}/blog/${post.slug}`;
      const pubDate = new Date(`${post.publishedAt}T00:00:00Z`).toUTCString();
      const categoriesXml = [
        `<category>${escapeXml(post.category)}</category>`,
        ...post.tags.map((tag) => `<category>${escapeXml(tag)}</category>`),
      ].join("");
      const mediaXml = post.coverImage
        ? `\n      <media:content url="${escapeXml(`${SITE_URL}${post.coverImage}`)}" medium="image" />`
        : "";

      return `
    <item>
      <title>${escapeXml(post.title)}</title>
      <link>${escapeXml(postUrl)}</link>
      <guid isPermaLink="true">${escapeXml(postUrl)}</guid>
      <description>${escapeXml(post.description)}</description>
      <pubDate>${pubDate}</pubDate>
      <author>${escapeXml(PROFILE.email)} (${escapeXml(post.author.name)})</author>
      ${categoriesXml}${mediaXml}
    </item>`;
    })
    .join("");

  return `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom" xmlns:media="http://search.yahoo.com/mrss/">
  <channel>
    <title>${escapeXml(PROFILE.name)} — Engineering Blog</title>
    <link>${escapeXml(`${SITE_URL}/blog`)}</link>
    <description>${escapeXml(PROFILE.bio)}</description>
    <language>en-us</language>
    <lastBuildDate>${lastBuildDate}</lastBuildDate>
    <atom:link href="${escapeXml(`${SITE_URL}/feed.xml`)}" rel="self" type="application/rss+xml" />${itemsXml}
  </channel>
</rss>`;
}

export async function GET() {
  const xml = await buildRssFeedXml();

  return new Response(xml, {
    headers: {
      "Content-Type": "application/rss+xml; charset=utf-8",
      "Cache-Control": "public, s-maxage=3600, stale-while-revalidate=86400",
    },
  });
}
