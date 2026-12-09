import Link from "next/link";
import { ArrowRight } from "lucide-react";

import type { BlogPostSummary } from "@/types/blog";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { SectionHeader } from "@/components/ui-custom/section-header";
import { Reveal } from "@/components/ui-custom/reveal";
import { BlogCard } from "@/components/blog/blog-card";

interface LatestPostsSectionProps {
  posts: BlogPostSummary[];
}

export function LatestPostsSection({ posts }: LatestPostsSectionProps) {
  if (posts.length === 0) return null;

  return (
    <section
      id="writing"
      className="border-t border-border/60 py-20 sm:py-24"
    >
      <div className="mx-auto max-w-6xl space-y-10 px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
          <Reveal>
            <SectionHeader
              eyebrow="Writing"
              title="Latest engineering notes."
              description="Deep dives on Next.js, TypeScript, backend architecture, and practical production patterns."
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
              <span>View all articles</span>
              <ArrowRight className="size-3.5 text-primary" />
            </Link>
          </Reveal>
        </div>

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {posts.map((post, index) => (
            <Reveal key={post.slug} delay={Math.min(index * 0.06, 0.18)}>
              <BlogCard post={post} />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
