import { Suspense } from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  ArrowLeft,
  ArrowRight,
  Calendar,
  ChevronRight,
  Clock,
  Layers,
} from "lucide-react";

import { PROFILE } from "@/data/profile";
import {
  getAdjacentPosts,
  getAllPostSlugs,
  getPostBySlug,
  getRelatedPosts,
  getSeriesEntries,
} from "@/lib/blog";
import { formatPostDate, tagToSlug } from "@/lib/blog-format";
import { SITE_URL } from "@/lib/site-url";
import { Badge } from "@/components/ui/badge";
import { Skeleton } from "@/components/ui/skeleton";
import { AuthorByline } from "@/components/blog/author-avatar";
import { AuthorCard } from "@/components/blog/author-card";
import { BlogCard } from "@/components/blog/blog-card";
import { BlogCover } from "@/components/blog/blog-cover";
import { PostReferences } from "@/components/blog/post-references";
import { PostShareActions } from "@/components/blog/post-share-actions";
import { SeriesBanner } from "@/components/blog/series-banner";
import { TableOfContents } from "@/components/blog/table-of-contents";

interface BlogPostPageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  const slugs = await getAllPostSlugs();
  return slugs.map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: BlogPostPageProps): Promise<Metadata> {
  const { slug } = await params;
  const post = await getPostBySlug(slug);

  if (!post) {
    return {
      title: "Article Not Found",
    };
  }

  const postUrl = `/blog/${post.slug}`;

  return {
    title: post.title,
    description: post.description,
    keywords: post.tags,
    authors: [{ name: post.author.name, url: post.author.url ?? SITE_URL }],
    alternates: {
      canonical: post.canonicalUrl ?? postUrl,
    },
    openGraph: {
      type: "article",
      title: post.title,
      description: post.description,
      url: postUrl,
      publishedTime: `${post.publishedAt}T00:00:00Z`,
      modifiedTime: `${post.updatedAt ?? post.publishedAt}T00:00:00Z`,
      authors: [post.author.name],
      tags: post.tags,
      images: [
        {
          url: `${postUrl}/opengraph-image`,
          width: 1200,
          height: 630,
          alt: post.title,
          type: "image/png",
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: post.title,
      description: post.description,
      images: [
        {
          url: `${postUrl}/twitter-image`,
          width: 1200,
          height: 630,
          alt: post.title,
        },
      ],
    },
  };
}

function BlogPostSkeleton() {
  return (
    <div className="mx-auto max-w-6xl space-y-8 px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
      <Skeleton className="h-6 w-56 rounded-lg" />
      <Skeleton className="h-28 w-full max-w-3xl rounded-2xl" />
      <Skeleton className="h-48 w-full rounded-2xl" />
      <div className="grid gap-10 lg:grid-cols-12">
        <div className="space-y-4 lg:col-span-8">
          <Skeleton className="h-8 w-3/4 rounded-lg" />
          <Skeleton className="h-40 w-full rounded-2xl" />
          <Skeleton className="h-40 w-full rounded-2xl" />
        </div>
        <Skeleton className="hidden h-72 rounded-2xl lg:col-span-4 lg:block" />
      </div>
    </div>
  );
}

async function BlogPostContent({ params }: BlogPostPageProps) {
  const { slug } = await params;
  const post = await getPostBySlug(slug);

  if (!post) {
    notFound();
  }

  const [{ default: MdxContent }, { prev, next }, relatedPosts, seriesEntries] =
    await Promise.all([
      import(`@/content/blog/${post.slug}.mdx`),
      getAdjacentPosts(post.slug),
      getRelatedPosts(post.slug, 3),
      post.series ? getSeriesEntries(post.series.name) : Promise.resolve([]),
    ]);

  const canonicalUrl = `${SITE_URL}/blog/${post.slug}`;

  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "BlogPosting",
        headline: post.title,
        description: post.description,
        datePublished: `${post.publishedAt}T00:00:00Z`,
        dateModified: `${post.updatedAt ?? post.publishedAt}T00:00:00Z`,
        author: {
          "@type": "Person",
          name: post.author.name,
          url: post.author.url ?? SITE_URL,
        },
        publisher: {
          "@type": "Person",
          name: PROFILE.name,
          url: SITE_URL,
        },
        mainEntityOfPage: canonicalUrl,
        image: `${canonicalUrl}/opengraph-image`,
        keywords: post.tags.join(", "),
        articleSection: post.category,
        wordCount: post.wordCount,
        timeRequired: `PT${post.readingMinutes}M`,
        inLanguage: "en-US",
      },
      {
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
            name: post.title,
            item: canonicalUrl,
          },
        ],
      },
    ],
  };

  return (
    <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6 sm:py-14 lg:px-8">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      {/* Breadcrumbs & Back Link */}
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
          <Link
            href={`/blog?category=${encodeURIComponent(post.category)}`}
            className="text-foreground transition-colors hover:text-primary"
          >
            {post.category}
          </Link>
        </nav>

        <Link
          href="/blog"
          className="inline-flex items-center gap-1.5 font-mono text-xs font-medium text-muted-foreground transition-colors hover:text-primary"
        >
          <ArrowLeft className="size-3.5" />
          <span>All articles</span>
        </Link>
      </div>

      {/* Article Header */}
      <header className="mb-10 space-y-6">
        <div className="flex flex-wrap items-center gap-2.5">
          <Badge
            variant="secondary"
            className="border border-primary/30 bg-primary/10 font-mono text-xs text-primary dark:text-accent-foreground"
          >
            {post.category}
          </Badge>
          {post.series ? (
            <Badge
              variant="outline"
              className="gap-1 border-border/80 bg-card/60 font-mono text-xs text-foreground/90"
            >
              <Layers className="size-3 text-cyber-cyan" />
              {post.series.name} · Part {post.series.order}
            </Badge>
          ) : null}
          {post.draft ? (
            <Badge variant="destructive" className="font-mono text-xs uppercase">
              Draft Preview
            </Badge>
          ) : null}
        </div>

        <h1 className="max-w-4xl font-heading text-3xl font-extrabold tracking-tight text-balance text-foreground sm:text-4xl lg:text-5xl">
          {post.title}
        </h1>

        <p className="max-w-3xl text-base leading-relaxed text-pretty text-muted-foreground sm:text-lg">
          {post.description}
        </p>

        <div className="flex flex-wrap items-center gap-x-5 gap-y-3 font-mono text-xs text-muted-foreground">
          <AuthorByline author={post.author} variant="header" />
          <span aria-hidden="true" className="hidden h-5 w-px bg-border/80 sm:inline-block" />
          <span className="inline-flex items-center gap-1.5">
            <Calendar className="size-3.5 text-primary" />
            <span>
              Published{" "}
              <time dateTime={post.publishedAt}>
                {formatPostDate(post.publishedAt)}
              </time>
            </span>
          </span>
          {post.updatedAt ? (
            <span className="inline-flex items-center gap-1.5">
              <span>·</span>
              <span>
                Updated{" "}
                <time dateTime={post.updatedAt}>
                  {formatPostDate(post.updatedAt)}
                </time>
              </span>
            </span>
          ) : null}
          <span className="inline-flex items-center gap-1.5">
            <Clock className="size-3.5 text-cyber-cyan" />
            <span>{post.readingTime}</span>
          </span>
        </div>

        <div className="flex flex-wrap gap-2">
          {post.tags.map((tag) => (
            <Link
              key={tag}
              href={`/blog/tags/${tagToSlug(tag)}`}
              className="rounded-lg border border-border/80 bg-card/70 px-2.5 py-1 font-mono text-xs text-muted-foreground transition-colors hover:border-primary/45 hover:text-primary"
            >
              #{tag}
            </Link>
          ))}
        </div>

        <BlogCover
          gradient={post.coverGradient}
          category={post.category}
          readingTime={post.readingTime}
          imageSrc={post.coverImage}
          imageAlt={post.coverAlt ?? post.title}
          preload
        />
      </header>

      {post.series && seriesEntries.length > 1 ? (
        <SeriesBanner
          seriesName={post.series.name}
          currentSlug={post.slug}
          entries={seriesEntries}
        />
      ) : null}

      {/* Main Content + Table of Contents */}
      <div className="grid gap-10 lg:grid-cols-12">
        <div className="lg:order-2 lg:col-span-4">
          <TableOfContents headings={post.headings} />
        </div>

        <article className="prose prose-neutral dark:prose-invert prose-blog lg:prose-lg min-w-0 max-w-none lg:order-1 lg:col-span-8">
          <MdxContent />
        </article>
      </div>

      {/* References, Share, Future Engagement (Reactions/Comments), Author & Post Navigation */}
      <div className="mt-14 space-y-6 border-t border-border/70 pt-10">
        {post.references && post.references.length > 0 ? (
          <PostReferences references={post.references} />
        ) : null}

        <PostShareActions title={post.title} url={canonicalUrl} />

        <AuthorCard author={post.author} />

        {(prev || next) && (
          <nav
            aria-label="Article navigation"
            className="grid gap-4 sm:grid-cols-2"
          >
            {prev ? (
              <Link
                href={`/blog/${prev.slug}`}
                className="group flex flex-col justify-between rounded-2xl border border-border/80 p-5 glass-panel transition-all hover:border-primary/45"
              >
                <span className="inline-flex items-center gap-1.5 font-mono text-xs text-muted-foreground">
                  <ArrowLeft className="size-3.5 transition-transform group-hover:-translate-x-0.5" />
                  Previous Article
                </span>
                <span className="mt-2 font-heading text-base font-bold text-foreground transition-colors group-hover:text-primary">
                  {prev.title}
                </span>
              </Link>
            ) : (
              <div className="hidden sm:block" />
            )}

            {next ? (
              <Link
                href={`/blog/${next.slug}`}
                className="group flex flex-col justify-between rounded-2xl border border-border/80 p-5 text-right glass-panel transition-all hover:border-primary/45"
              >
                <span className="inline-flex items-center justify-end gap-1.5 font-mono text-xs text-muted-foreground">
                  Next Article
                  <ArrowRight className="size-3.5 transition-transform group-hover:translate-x-0.5" />
                </span>
                <span className="mt-2 font-heading text-base font-bold text-foreground transition-colors group-hover:text-primary">
                  {next.title}
                </span>
              </Link>
            ) : null}
          </nav>
        )}
      </div>

      {/* Related Articles */}
      {relatedPosts.length > 0 ? (
        <section
          aria-label="Related articles"
          className="mt-16 space-y-6 border-t border-border/70 pt-12"
        >
          <div className="flex items-center justify-between gap-4">
            <h2 className="font-heading text-2xl font-bold tracking-tight text-foreground">
              Related Articles
            </h2>
            <Link
              href="/blog"
              className="inline-flex items-center gap-1 font-mono text-xs font-semibold text-primary hover:underline"
            >
              <span>View all</span>
              <ArrowRight className="size-3.5" />
            </Link>
          </div>
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {relatedPosts.map((related) => (
              <BlogCard key={related.slug} post={related} />
            ))}
          </div>
        </section>
      ) : null}
    </div>
  );
}

export default function BlogPostPage({ params }: BlogPostPageProps) {
  return (
    <Suspense fallback={<BlogPostSkeleton />}>
      <BlogPostContent params={params} />
    </Suspense>
  );
}
