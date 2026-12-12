import { Suspense } from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ChevronRight, Tag } from "lucide-react";

import { PROFILE } from "@/data/profile";
import { getAllTags, getPostsByTagSlug } from "@/lib/blog";
import { SITE_URL } from "@/lib/site-url";
import { cn } from "@/lib/utils";
import { SectionHeader } from "@/components/ui-custom/section-header";
import { Skeleton } from "@/components/ui/skeleton";
import { BlogCard } from "@/components/blog/blog-card";

interface TagArchivePageProps {
  params: Promise<{ tag: string }>;
}

export async function generateStaticParams() {
  const tags = await getAllTags();
  return tags.map((entry) => ({ tag: entry.slug }));
}

export async function generateMetadata({
  params,
}: TagArchivePageProps): Promise<Metadata> {
  const { tag: tagSlug } = await params;
  const result = await getPostsByTagSlug(tagSlug);

  if (!result) {
    return {
      title: "Topic Not Found",
    };
  }

  return {
    title: `#${result.tag} Articles`,
    description: `All engineering articles tagged #${result.tag} by ${PROFILE.name} (${result.posts.length} ${result.posts.length === 1 ? "post" : "posts"}).`,
    alternates: {
      canonical: `/blog/tags/${tagSlug}`,
    },
    openGraph: {
      type: "website",
      title: `#${result.tag} Articles | ${PROFILE.name}`,
      description: `Engineering articles tagged #${result.tag} by ${PROFILE.name}.`,
      url: `/blog/tags/${tagSlug}`,
      images: [
        {
          url: "/blog/opengraph-image",
          width: 1200,
          height: 630,
          alt: `#${result.tag} Articles — ${PROFILE.name}`,
          type: "image/png",
        },
      ],
    },
  };
}

function TagArchiveSkeleton() {
  return (
    <div className="mx-auto max-w-6xl space-y-8 px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
      <Skeleton className="h-6 w-48 rounded-lg" />
      <Skeleton className="h-24 w-full max-w-2xl rounded-2xl" />
      <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
        <Skeleton className="h-80 rounded-2xl" />
        <Skeleton className="h-80 rounded-2xl" />
      </div>
    </div>
  );
}

async function TagArchiveContent({ params }: TagArchivePageProps) {
  const { tag: tagSlug } = await params;
  const [result, allTags] = await Promise.all([
    getPostsByTagSlug(tagSlug),
    getAllTags(),
  ]);

  if (!result) {
    notFound();
  }

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      {
        "@type": "ListItem",
        position: 1,
        name: "Home",
        item: SITE_URL,
      },
      {
        "@type": "ListItem",
        position: 2,
        name: "Blog",
        item: `${SITE_URL}/blog`,
      },
      {
        "@type": "ListItem",
        position: 3,
        name: `#${result.tag}`,
        item: `${SITE_URL}/blog/tags/${tagSlug}`,
      },
    ],
  };

  return (
    <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <div className="mb-8 flex flex-wrap items-center justify-between gap-3">
        <nav
          aria-label="Breadcrumb"
          className="flex flex-wrap items-center gap-1.5 font-mono text-xs text-muted-foreground"
        >
          <Link href="/" className="transition-colors hover:text-primary">
            Home
          </Link>
          <ChevronRight className="size-3.5 opacity-60" />
          <Link href="/blog" className="transition-colors hover:text-primary">
            Blog
          </Link>
          <ChevronRight className="size-3.5 opacity-60" />
          <span className="text-foreground">#{result.tag}</span>
        </nav>

        <Link
          href="/blog"
          className="inline-flex items-center gap-1.5 font-mono text-xs font-medium text-muted-foreground transition-colors hover:text-primary"
        >
          <ArrowLeft className="size-3.5" />
          <span>All articles</span>
        </Link>
      </div>

      <div className="mb-10 border-b border-border/70 pb-8">
        <SectionHeader
          eyebrow="Topic Archive"
          title={`#${result.tag}`}
          description={`${result.posts.length} engineering ${result.posts.length === 1 ? "article" : "articles"} covering ${result.tag}.`}
        />
      </div>

      <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
        {result.posts.map((post) => (
          <BlogCard key={post.slug} post={post} />
        ))}
      </div>

      {/* Browse other topics */}
      <section
        aria-label="All blog topics"
        className="mt-14 rounded-2xl border border-border/80 p-5 glass-panel"
      >
        <p className="mb-3 inline-flex items-center gap-1.5 font-mono text-xs font-semibold uppercase tracking-wider text-muted-foreground">
          <Tag className="size-3.5 text-primary" />
          Browse all topics
        </p>
        <div className="flex flex-wrap gap-2">
          {allTags.map((entry) => {
            const active = entry.slug === tagSlug;
            return (
              <Link
                key={entry.slug}
                href={`/blog/tags/${entry.slug}`}
                className={cn(
                  "rounded-lg border px-2.5 py-1 font-mono text-xs transition-colors",
                  active
                    ? "border-primary/60 bg-primary/15 font-semibold text-primary dark:text-accent-foreground"
                    : "border-border/75 bg-background/50 text-muted-foreground hover:border-primary/45 hover:text-foreground",
                )}
              >
                #{entry.tag} <span className="opacity-65">({entry.count})</span>
              </Link>
            );
          })}
        </div>
      </section>
    </div>
  );
}

export default function TagArchivePage({ params }: TagArchivePageProps) {
  return (
    <Suspense fallback={<TagArchiveSkeleton />}>
      <TagArchiveContent params={params} />
    </Suspense>
  );
}
