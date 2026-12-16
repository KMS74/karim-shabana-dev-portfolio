import { cacheLife } from "next/cache";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ChevronRight, Tag } from "lucide-react";

import { PROFILE } from "@/data/profile";
import { getAllTags, getPostsByTagSlug } from "@/lib/blog";
import { buildTagArchiveJsonLd, serializeJsonLd } from "@/lib/seo";
import { cn } from "@/lib/utils";
import { SectionHeader } from "@/components/ui-custom/section-header";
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
      robots: {
        index: false,
        follow: false,
      },
    };
  }

  const description = `Explore ${result.posts.length} engineering ${result.posts.length === 1 ? "article" : "articles"} tagged #${result.tag} by ${PROFILE.name}, covering production patterns, architecture, and practical code examples.`;

  return {
    title: `#${result.tag} Articles`,
    description,
    alternates: {
      canonical: `/blog/tags/${tagSlug}`,
    },
    openGraph: {
      type: "website",
      title: `#${result.tag} Articles | ${PROFILE.name}`,
      description,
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
    twitter: {
      card: "summary_large_image",
      title: `#${result.tag} Articles | ${PROFILE.name}`,
      description,
      images: [
        {
          url: "/blog/twitter-image",
          width: 1200,
          height: 630,
          alt: `#${result.tag} Articles — ${PROFILE.name}`,
        },
      ],
    },
  };
}

async function TagArchiveView({ tagSlug }: { tagSlug: string }) {
  "use cache";
  cacheLife("max");

  const [result, allTags] = await Promise.all([
    getPostsByTagSlug(tagSlug),
    getAllTags(),
  ]);

  if (!result) {
    notFound();
  }

  const jsonLd = buildTagArchiveJsonLd(result.tag, tagSlug, result.posts);

  return (
    <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: serializeJsonLd(jsonLd) }}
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
          <span aria-current="page" className="text-foreground">
            #{result.tag}
          </span>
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
          as="h1"
          eyebrow="Topic Archive"
          title={`#${result.tag} Engineering Articles`}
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

export default async function TagArchivePage({ params }: TagArchivePageProps) {
  const { tag: tagSlug } = await params;
  return <TagArchiveView tagSlug={tagSlug} />;
}
