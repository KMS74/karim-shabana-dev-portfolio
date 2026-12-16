import Link from "next/link";
import { ArrowRight, Tag } from "lucide-react";

import type { BlogPostSummary, BlogTagCount } from "@/types/blog";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { SectionHeader } from "@/components/ui-custom/section-header";
import { Reveal } from "@/components/ui-custom/reveal";
import { BlogCard } from "@/components/blog/blog-card";

interface LatestPostsSectionProps {
  posts: BlogPostSummary[];
  totalCount: number;
  topTags?: BlogTagCount[];
}

export function LatestPostsSection({
  posts,
  totalCount,
  topTags = [],
}: LatestPostsSectionProps) {
  if (posts.length === 0) return null;

  const leadFeatured = posts.find((post) => post.featured) ?? posts[0];
  const remainingPosts = posts
    .filter((post) => post.slug !== leadFeatured.slug)
    .slice(0, 3);

  return (
    <section
      id="writing"
      className="border-t border-border/60 py-20 sm:py-24"
    >
      <div className="mx-auto max-w-6xl space-y-10 px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
          <Reveal>
            <SectionHeader
              eyebrow="Featured Writing"
              title="Engineering notes & deep dives."
              description="Practical architecture guides on React, Next.js, TypeScript, NestJS, and production systems."
            />
          </Reveal>

          <Reveal delay={0.06}>
            <Link
              href="/blog"
              className={cn(
                buttonVariants({ variant: "outline", size: "sm" }),
                "gap-1.5 rounded-xl border-border/80 bg-card/70 font-mono text-xs hover:border-primary/45",
              )}
            >
              <span>Explore all {totalCount} articles</span>
              <ArrowRight className="size-3.5 text-primary" />
            </Link>
          </Reveal>
        </div>

        {/* Lead Featured Spotlight */}
        <Reveal delay={0.04}>
          <BlogCard post={leadFeatured} variant="featured" />
        </Reveal>

        {/* Secondary Recent Articles Row */}
        {remainingPosts.length > 0 ? (
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {remainingPosts.map((post, index) => (
              <Reveal
                key={post.slug}
                delay={Math.min((index + 1) * 0.06, 0.24)}
                className="min-w-0"
              >
                <BlogCard post={post} />
              </Reveal>
            ))}
          </div>
        ) : null}

        {/* Popular Blog Topic Hubs */}
        {topTags.length > 0 ? (
          <div className="flex flex-wrap items-center gap-2 border-t border-border/60 pt-6">
            <span className="mr-1 inline-flex items-center gap-1.5 font-mono text-xs font-semibold uppercase tracking-wider text-muted-foreground">
              <Tag className="size-3.5 text-primary" />
              Popular topics:
            </span>
            {topTags.map((entry) => (
              <Link
                key={entry.slug}
                href={`/blog/tags/${entry.slug}`}
                className="rounded-lg border border-border/75 bg-card/70 px-2.5 py-1 font-mono text-xs text-muted-foreground transition-colors hover:border-primary/45 hover:text-primary"
              >
                #{entry.tag} <span className="opacity-65">({entry.count})</span>
              </Link>
            ))}
          </div>
        ) : null}
      </div>
    </section>
  );
}
