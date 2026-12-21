import type { Metadata } from "next";
import Link from "next/link";
import { BookOpen, Rss, Sparkles } from "lucide-react";

import { getAllCategories, getAllPosts, getAllTags } from "@/lib/blog";
import { BLOG_INDEX_SEO, buildBlogIndexJsonLd, serializeJsonLd } from "@/lib/seo";
import { SITE_URL } from "@/lib/site-url";
import { SectionHeader } from "@/components/ui-custom/section-header";
import { BlogExplorer } from "@/components/blog/blog-explorer";

export const metadata: Metadata = {
  title: BLOG_INDEX_SEO.title,
  description: BLOG_INDEX_SEO.description,
  alternates: {
    canonical: "/blog",
    types: {
      "application/rss+xml": `${SITE_URL}/feed.xml`,
    },
  },
  openGraph: {
    type: "website",
    title: BLOG_INDEX_SEO.fullTitle,
    description: BLOG_INDEX_SEO.description,
    url: "/blog",
  },
  twitter: {
    card: "summary_large_image",
    title: BLOG_INDEX_SEO.fullTitle,
    description: BLOG_INDEX_SEO.description,
  },
};

export default async function BlogPage() {
  const [posts, categories, tags] = await Promise.all([
    getAllPosts(),
    getAllCategories(),
    getAllTags(),
  ]);

  const jsonLd = buildBlogIndexJsonLd(posts);

  return (
    <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: serializeJsonLd(jsonLd) }}
      />

      {/* Blog Hero Header */}
      <div className="mb-10 flex flex-col justify-between gap-6 border-b border-border/70 pb-8 lg:flex-row lg:items-end">
        <SectionHeader
          as="h1"
          eyebrow="Engineering Blog"
          title="Engineering Blog: Notes from production."
          description="Deep dives on Next.js, React, TypeScript, NestJS, Spring Boot, PostgreSQL, and building resilient web products."
        />

        <div className="flex flex-wrap items-center gap-2.5">
          <span className="inline-flex items-center gap-1.5 rounded-xl border border-border/80 bg-card/70 px-3 py-1.5 font-mono text-xs text-muted-foreground">
            <BookOpen className="size-3.5 text-primary" />
            <span>
              {posts.length} {posts.length === 1 ? "article" : "articles"}
            </span>
          </span>
          <span className="inline-flex items-center gap-1.5 rounded-xl border border-border/80 bg-card/70 px-3 py-1.5 font-mono text-xs text-muted-foreground">
            <Sparkles className="size-3.5 text-cyber-cyan" />
            <span>{tags.length} topics</span>
          </span>
          <Link
            href="/feed.xml"
            prefetch={false}
            className="inline-flex items-center gap-1.5 rounded-xl border border-primary/35 bg-primary/10 px-3 py-1.5 font-mono text-xs font-semibold text-primary transition-colors hover:bg-primary/15 dark:text-accent-foreground"
          >
            <Rss className="size-3.5" />
            <span>RSS Feed</span>
          </Link>
        </div>
      </div>

      <BlogExplorer posts={posts} categories={categories} tags={tags} />
    </div>
  );
}
