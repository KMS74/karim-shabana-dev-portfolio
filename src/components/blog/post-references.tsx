import { ArrowUpRight, BookMarked } from "lucide-react";

import { cn } from "@/lib/utils";
import type { BlogReference } from "@/types/blog";

interface PostReferencesProps {
  references: BlogReference[];
  className?: string;
}

function getReferenceDomain(url: string): string {
  try {
    return new URL(url).hostname.replace(/^www\./, "");
  } catch {
    return url;
  }
}

/**
 * Renders structured external reference links and further reading for a blog post.
 */
export function PostReferences({ references, className }: PostReferencesProps) {
  if (!references || references.length === 0) {
    return null;
  }

  return (
    <section
      aria-labelledby="post-references-heading"
      className={cn(
        "rounded-2xl border border-border/80 p-5 glass-panel sm:p-6",
        className,
      )}
    >
      <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
        <h2
          id="post-references-heading"
          className="inline-flex items-center gap-2 font-heading text-base font-bold tracking-tight text-foreground sm:text-lg"
        >
          <BookMarked className="size-4 text-primary" />
          <span>References &amp; External Links</span>
        </h2>
        <span className="rounded-full border border-border/80 bg-background/60 px-2.5 py-0.5 font-mono text-[11px] text-muted-foreground">
          {references.length} {references.length === 1 ? "source" : "sources"}
        </span>
      </div>

      <ol className="space-y-2.5">
        {references.map((ref, index) => {
          const sourceLabel = ref.source ?? getReferenceDomain(ref.url);
          return (
            <li key={ref.url}>
              <a
                href={ref.url}
                target="_blank"
                rel="noreferrer noopener"
                className="group flex items-start justify-between gap-4 rounded-xl border border-border/70 bg-background/45 p-3.5 transition-all hover:border-primary/45 hover:bg-background/75"
              >
                <div className="flex min-w-0 items-start gap-3">
                  <span className="mt-0.5 flex size-6 shrink-0 items-center justify-center rounded-lg border border-border/80 bg-card font-mono text-[11px] font-semibold text-muted-foreground transition-colors group-hover:border-primary/40 group-hover:text-primary">
                    {index + 1}
                  </span>
                  <div className="min-w-0 space-y-1">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="font-heading text-sm font-semibold text-foreground transition-colors group-hover:text-primary sm:text-[15px]">
                        {ref.title}
                      </span>
                      <span className="rounded-md border border-border/75 bg-card/70 px-1.5 py-0.5 font-mono text-[10px] text-muted-foreground">
                        {sourceLabel}
                      </span>
                    </div>
                    {ref.description ? (
                      <p className="text-xs leading-relaxed text-muted-foreground sm:text-sm">
                        {ref.description}
                      </p>
                    ) : null}
                  </div>
                </div>

                <span className="mt-0.5 flex size-7 shrink-0 items-center justify-center rounded-lg border border-border/75 bg-card/70 text-muted-foreground transition-all group-hover:border-primary/45 group-hover:bg-primary/10 group-hover:text-primary">
                  <ArrowUpRight className="size-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </span>
              </a>
            </li>
          );
        })}
      </ol>
    </section>
  );
}
