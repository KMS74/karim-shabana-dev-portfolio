import Link from "next/link";
import {
  ArrowLeft,
  ArrowUpRight,
  BookOpen,
  Clock,
  FileSearch,
  Home,
} from "lucide-react";

import { getAllPosts } from "@/lib/blog";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";

interface BlogNotFoundViewProps {
  code?: string;
  headingPrefix?: string;
  headingHighlight?: string;
  description?: string;
}

export async function BlogNotFoundView({
  code = "404 · Blog Not Found",
  headingPrefix = "This blog page",
  headingHighlight = "could not be found.",
  description = "The article or topic you are looking for may have been moved, renamed, or is still a draft. Explore all published engineering articles on the blog index.",
}: BlogNotFoundViewProps) {
  const recentPosts = (await getAllPosts()).slice(0, 3);

  return (
    <section className="relative flex min-h-[calc(100vh-12rem)] items-center justify-center overflow-hidden px-4 py-20 sm:px-6 lg:px-8">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-dot-grid opacity-35 mask-[radial-gradient(ellipse_65%_55%_at_50%_40%,black,transparent)]"
      />

      <div className="glass-panel relative w-full max-w-2xl overflow-hidden rounded-2xl border border-border/80 px-5 py-8 text-center sm:p-12">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-0 h-px bg-linear-to-r from-transparent via-primary/60 to-transparent"
        />

        <div className="mx-auto mb-5 flex size-14 items-center justify-center rounded-2xl border border-primary/35 bg-primary/10 text-primary shadow-sm shadow-primary/15">
          <FileSearch className="size-7" aria-hidden="true" />
        </div>

        <p className="inline-flex items-center gap-2 rounded-full border border-primary/30 bg-primary/10 px-3 py-1 font-mono text-xs font-semibold uppercase tracking-[0.16em] text-primary dark:text-accent-foreground">
          {code}
        </p>

        <h1 className="mt-4 font-heading text-3xl font-extrabold tracking-tight text-foreground sm:text-4xl">
          {headingPrefix}{" "}
          <span className="text-gradient-cyber">{headingHighlight}</span>
        </h1>

        <p className="mx-auto mt-3 max-w-lg text-sm leading-relaxed text-pretty text-muted-foreground sm:text-base">
          {description}
        </p>

        <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
          <Link
            href="/blog"
            className={cn(
              buttonVariants({ variant: "default", size: "lg" }),
              "h-10 gap-2 rounded-xl px-5 font-semibold shadow-lg shadow-primary/25",
            )}
          >
            <ArrowLeft className="size-4" aria-hidden="true" />
            <span>Back to Blog</span>
          </Link>

          <Link
            href="/"
            className={cn(
              buttonVariants({ variant: "outline", size: "lg" }),
              "h-10 gap-2 rounded-xl px-5 font-semibold",
            )}
          >
            <Home className="size-4" aria-hidden="true" />
            <span>Back to Home</span>
          </Link>
        </div>

        {recentPosts.length > 0 && (
          <div className="mt-8 border-t border-border/60 pt-6 text-left">
            <div className="flex items-center justify-between gap-2">
              <p className="inline-flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-[0.14em] text-muted-foreground">
                <BookOpen className="size-3.5 text-primary" aria-hidden="true" />
                <span>Latest articles</span>
              </p>
              <Link
                href="/blog"
                className="font-mono text-[11px] font-medium text-primary transition-colors hover:underline"
              >
                View all
              </Link>
            </div>

            <div className="mt-3 grid grid-cols-1 gap-2.5">
              {recentPosts.map((post) => (
                <Link
                  key={post.slug}
                  href={`/blog/${post.slug}`}
                  className="group flex min-w-0 items-center justify-between gap-3 rounded-xl border border-border/70 bg-muted/35 px-4 py-3 transition-colors hover:border-primary/40 hover:bg-primary/10"
                >
                  <div className="min-w-0 flex-1">
                    <p className="truncate text-sm font-semibold text-foreground transition-colors group-hover:text-primary">
                      {post.title}
                    </p>
                    <div className="mt-0.5 flex flex-wrap items-center gap-x-2.5 gap-y-1 font-mono text-[11px] text-muted-foreground">
                      <span>{post.category}</span>
                      <span aria-hidden="true">·</span>
                      <span className="inline-flex items-center gap-1">
                        <Clock className="size-3" aria-hidden="true" />
                        {post.readingTime}
                      </span>
                    </div>
                  </div>
                  <ArrowUpRight
                    className="size-4 shrink-0 text-muted-foreground transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-primary"
                    aria-hidden="true"
                  />
                </Link>
              ))}
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
