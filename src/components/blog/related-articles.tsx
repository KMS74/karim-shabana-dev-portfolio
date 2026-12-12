import Link from "next/link";
import { ArrowRight, ArrowUpRight, Calendar, Compass } from "lucide-react";

import { formatPostDate } from "@/lib/blog-format";
import { cn } from "@/lib/utils";
import type { BlogPostSummary } from "@/types/blog";
import { BlogCover } from "@/components/blog/blog-cover";

interface RelatedArticlesProps {
  posts: BlogPostSummary[];
  currentTags?: string[];
  className?: string;
}

/**
 * Displays recommended related articles as compact, scannable cards
 * inside a framed glass section at the bottom of a blog post.
 */
export function RelatedArticles({
  posts,
  currentTags = [],
  className,
}: RelatedArticlesProps) {
  if (posts.length === 0) {
    return null;
  }

  const currentTagSet = new Set(currentTags.map((tag) => tag.toLowerCase()));

  return (
    <section
      aria-labelledby="related-articles-heading"
      className={cn(
        "mt-10 rounded-2xl border border-border/80 p-5 glass-panel sm:p-6",
        className,
      )}
    >
      <div className="mb-5 flex flex-wrap items-center justify-between gap-3 border-b border-border/60 pb-4">
        <div className="space-y-1">
          <h2
            id="related-articles-heading"
            className="inline-flex items-center gap-2 font-heading text-lg font-bold tracking-tight text-foreground sm:text-xl"
          >
            <Compass className="size-4.5 text-primary" />
            <span>Related Articles</span>
          </h2>
          <p className="text-xs leading-relaxed text-muted-foreground sm:text-sm">
            Continue exploring guides on similar topics and patterns.
          </p>
        </div>

        <Link
          href="/blog"
          className="inline-flex items-center gap-1.5 rounded-xl border border-border/80 bg-background/60 px-3 py-1.5 font-mono text-xs font-medium text-muted-foreground transition-colors hover:border-primary/45 hover:text-primary"
        >
          <span>View all</span>
          <ArrowRight className="size-3.5" />
        </Link>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {posts.map((related) => {
          const orderedTags = [...related.tags].sort((a, b) => {
            const aMatch = currentTagSet.has(a.toLowerCase()) ? 1 : 0;
            const bMatch = currentTagSet.has(b.toLowerCase()) ? 1 : 0;
            return bMatch - aMatch;
          });

          return (
            <Link
              key={related.slug}
              href={`/blog/${related.slug}`}
              className="group flex h-full min-w-0 flex-col justify-between rounded-xl border border-border/75 bg-background/45 p-3.5 transition-all duration-200 hover:-translate-y-0.5 hover:border-primary/45 hover:bg-background/75 hover:shadow-[0_14px_30px_-22px_color-mix(in_oklch,var(--cyber-primary)_45%,transparent)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring sm:p-4"
            >
              <div>
                <BlogCover
                  gradient={related.coverGradient}
                  category={related.category}
                  readingTime={related.readingTime}
                  imageSrc={related.coverImage}
                  imageAlt={related.coverAlt ?? related.title}
                  compact
                  className="mb-3.5"
                />

                <div className="mb-2 flex items-center gap-1.5 font-mono text-[11px] text-muted-foreground">
                  <Calendar className="size-3 text-primary" />
                  <time dateTime={related.publishedAt}>
                    {formatPostDate(related.publishedAt)}
                  </time>
                </div>

                <h3 className="line-clamp-2 font-heading text-[15.5px] font-bold leading-snug tracking-tight text-foreground transition-colors group-hover:text-primary">
                  {related.title}
                </h3>

                <p className="mt-1.5 line-clamp-2 text-[13px] leading-relaxed text-muted-foreground">
                  {related.description}
                </p>
              </div>

              <div className="mt-4 flex items-center justify-between gap-2 border-t border-border/55 pt-3">
                <div className="flex min-w-0 flex-wrap gap-1.5">
                  {orderedTags.slice(0, 2).map((tag) => {
                    const isShared = currentTagSet.has(tag.toLowerCase());
                    return (
                      <span
                        key={tag}
                        className={cn(
                          "truncate rounded-md border px-1.5 py-0.5 font-mono text-[10.5px]",
                          isShared
                            ? "border-primary/30 bg-primary/8 text-primary dark:text-accent-foreground"
                            : "border-border/75 bg-card/70 text-muted-foreground",
                        )}
                      >
                        #{tag}
                      </span>
                    );
                  })}
                </div>

                <span className="inline-flex shrink-0 items-center gap-1 font-mono text-xs font-semibold text-primary">
                  <span>Read</span>
                  <ArrowUpRight className="size-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </span>
              </div>
            </Link>
          );
        })}
      </div>
    </section>
  );
}
