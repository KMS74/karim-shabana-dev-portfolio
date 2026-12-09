import Link from "next/link";
import { ArrowUpRight, Calendar, Clock, FileText, Layers, Sparkles } from "lucide-react";

import { formatPostDate } from "@/lib/blog-format";
import { cn } from "@/lib/utils";
import type { BlogPostSummary } from "@/types/blog";
import { Badge } from "@/components/ui/badge";
import { SpotlightCard } from "@/components/ui-custom/spotlight-card";
import { AuthorByline } from "@/components/blog/author-avatar";
import { BlogCover } from "@/components/blog/blog-cover";

interface BlogCardProps {
  post: BlogPostSummary;
  variant?: "default" | "featured";
  className?: string;
}

export function BlogCard({
  post,
  variant = "default",
  className,
}: BlogCardProps) {
  const isFeatured = variant === "featured";

  return (
    <Link
      href={`/blog/${post.slug}`}
      className={cn("group block h-full focus-visible:outline-none", className)}
    >
      <SpotlightCard
        className={cn(
          "flex h-full flex-col justify-between p-5 transition-colors group-focus-visible:border-primary group-focus-visible:ring-2 group-focus-visible:ring-ring sm:p-6",
          isFeatured &&
            "border-primary/25 p-5 sm:p-6 md:grid md:grid-cols-12 md:items-stretch md:gap-7",
        )}
      >
        <div
          className={cn(
            isFeatured ? "md:col-span-6" : "mb-4",
          )}
        >
          <BlogCover
            gradient={post.coverGradient}
            category={post.category}
            readingTime={post.readingTime}
            imageSrc={post.coverImage}
            imageAlt={post.coverAlt ?? post.title}
            preload={isFeatured}
            compact={!isFeatured}
            className={
              isFeatured
                ? "h-full min-h-52 sm:min-h-64 md:min-h-[270px]"
                : undefined
            }
          />
        </div>

        <div
          className={cn(
            "flex flex-1 flex-col justify-between space-y-5",
            isFeatured && "mt-5 md:col-span-6 md:mt-0 md:py-1",
          )}
        >
          <div className="space-y-3">
            <div className="flex flex-wrap items-center gap-2 font-mono text-xs text-muted-foreground">
              {post.featured ? (
                <Badge
                  variant="secondary"
                  className="gap-1 border border-primary/35 bg-primary/12 font-mono text-[11px] font-semibold text-primary dark:text-accent-foreground"
                >
                  <Sparkles className="size-3" />
                  Featured
                </Badge>
              ) : null}
              {post.series ? (
                <Badge
                  variant="outline"
                  className="gap-1 border-cyber-cyan/35 bg-cyber-cyan/8 font-mono text-[11px] text-cyber-cyan"
                >
                  <Layers className="size-3" />
                  {isFeatured
                    ? `${post.series.name} · Pt ${post.series.order}`
                    : `Part ${post.series.order}`}
                </Badge>
              ) : null}
              {post.draft ? (
                <Badge
                  variant="destructive"
                  className="font-mono text-[11px] uppercase"
                >
                  Draft
                </Badge>
              ) : null}
              <span className="inline-flex items-center gap-1">
                <Calendar className="size-3.5 text-primary" />
                <time dateTime={post.publishedAt}>
                  {formatPostDate(post.publishedAt)}
                </time>
              </span>
              <span aria-hidden="true">·</span>
              <span className="inline-flex items-center gap-1">
                <Clock className="size-3.5 text-cyber-cyan" />
                {post.readingTime}
              </span>
              {isFeatured ? (
                <>
                  <span aria-hidden="true" className="hidden sm:inline">
                    ·
                  </span>
                  <span className="hidden items-center gap-1 sm:inline-flex">
                    <FileText className="size-3.5 text-cyber-aurora" />
                    {post.wordCount.toLocaleString("en-US")} words
                  </span>
                </>
              ) : null}
            </div>

            <h3
              className={cn(
                "font-heading font-bold tracking-tight text-foreground transition-colors group-hover:text-primary",
                isFeatured
                  ? "text-2xl leading-tight sm:text-[28px]"
                  : "text-lg sm:text-xl",
              )}
            >
              {post.title}
            </h3>

            <p
              className={cn(
                "text-sm leading-relaxed text-muted-foreground",
                isFeatured ? "line-clamp-3 sm:text-[15.5px]" : "line-clamp-2",
              )}
            >
              {post.description}
            </p>

            <div className="pt-1">
              <AuthorByline author={post.author} variant="compact" />
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-3 border-t border-border/65 pt-4">
            <div className="flex flex-wrap gap-1.5">
              {post.tags.slice(0, isFeatured ? 4 : 3).map((tag) => (
                <span
                  key={tag}
                  className="rounded-md border border-border/75 bg-background/60 px-2 py-0.5 font-mono text-[11px] text-muted-foreground"
                >
                  #{tag}
                </span>
              ))}
            </div>

            {isFeatured ? (
              <span className="inline-flex shrink-0 items-center gap-1.5 rounded-xl border border-primary/35 bg-primary/10 px-3 py-1.5 font-mono text-xs font-semibold text-primary transition-colors group-hover:border-primary/60 group-hover:bg-primary/16 dark:text-accent-foreground">
                <span>Read article</span>
                <ArrowUpRight className="size-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </span>
            ) : (
              <span className="inline-flex shrink-0 items-center gap-1 font-mono text-xs font-semibold text-primary">
                <span>Read</span>
                <ArrowUpRight className="size-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </span>
            )}
          </div>
        </div>
      </SpotlightCard>
    </Link>
  );
}
