import { Suspense } from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { BookOpen, Rss, Sparkles } from "lucide-react";

import { PROFILE } from "@/data/profile";
import { getAllCategories, getAllPosts, getAllTags } from "@/lib/blog";
import { SITE_URL } from "@/lib/site-url";
import { SectionHeader } from "@/components/ui-custom/section-header";
import { Skeleton } from "@/components/ui/skeleton";
import { BlogExplorer } from "@/components/blog/blog-explorer";

export const metadata: Metadata = {
  title: "Blog",
  description: `Engineering articles by ${PROFILE.name} on Next.js, React, TypeScript, NestJS, PostgreSQL, and scalable full-stack architecture.`,
  alternates: {
    canonical: "/blog",
    types: {
      "application/rss+xml": `${SITE_URL}/feed.xml`,
    },
  },
  openGraph: {
    type: "website",
    title: `Blog | ${PROFILE.name}`,
    description: `Engineering articles by ${PROFILE.name} on Next.js, React, TypeScript, NestJS, and PostgreSQL.`,
    url: "/blog",
    images: [
      {
        url: "/blog/opengraph-image",
        width: 1200,
        height: 630,
        alt: `${PROFILE.name} — Engineering Blog`,
        type: "image/png",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: `Blog | ${PROFILE.name}`,
    description: `Engineering articles by ${PROFILE.name} on Next.js, React, TypeScript, NestJS, and PostgreSQL.`,
    images: [
      {
        url: "/blog/twitter-image",
        width: 1200,
        height: 630,
        alt: `${PROFILE.name} — Engineering Blog`,
      },
    ],
  },
};

function BlogExplorerSkeleton() {
  return (
    <div className="space-y-8">
      <Skeleton className="h-32 w-full rounded-2xl" />
      <Skeleton className="h-64 w-full rounded-2xl" />
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        <Skeleton className="h-80 rounded-2xl" />
        <Skeleton className="h-80 rounded-2xl" />
        <Skeleton className="h-80 rounded-2xl" />
      </div>
    </div>
  );
}

export default async function BlogPage() {
  const [posts, categories, tags] = await Promise.all([
    getAllPosts(),
    getAllCategories(),
    getAllTags(),
  ]);

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Blog",
    name: `${PROFILE.name} — Engineering Blog`,
    description: `Technical writing by ${PROFILE.name} on frontend architecture, backend systems, and modern web engineering.`,
    url: `${SITE_URL}/blog`,
    author: {
      "@type": "Person",
      name: PROFILE.name,
      url: SITE_URL,
    },
  };

  return (
    <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      {/* Blog Hero Header */}
      <div className="mb-10 flex flex-col justify-between gap-6 border-b border-border/70 pb-8 lg:flex-row lg:items-end">
        <SectionHeader
          eyebrow="Engineering Blog"
          title="Notes from production."
          description="Deep dives on Next.js, React, TypeScript, NestJS, PostgreSQL, and building resilient web products."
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

      <Suspense fallback={<BlogExplorerSkeleton />}>
        <BlogExplorer posts={posts} categories={categories} tags={tags} />
      </Suspense>
    </div>
  );
}
