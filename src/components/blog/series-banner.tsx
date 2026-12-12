import Link from "next/link";
import { CheckCircle2, Layers } from "lucide-react";

import { cn } from "@/lib/utils";
import type { BlogSeriesEntry } from "@/types/blog";

interface SeriesBannerProps {
  seriesName: string;
  currentSlug: string;
  entries: BlogSeriesEntry[];
}

export function SeriesBanner({
  seriesName,
  currentSlug,
  entries,
}: SeriesBannerProps) {
  if (entries.length < 2) return null;

  const currentIndex = entries.findIndex((entry) => entry.slug === currentSlug);

  return (
    <aside
      aria-label={`Article series: ${seriesName}`}
      className="mb-8 rounded-2xl border border-primary/30 p-5 glass-panel"
    >
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-border/60 pb-3">
        <div className="flex items-center gap-2">
          <span className="flex size-7 items-center justify-center rounded-lg bg-primary/15 text-primary">
            <Layers className="size-4" />
          </span>
          <div>
            <p className="font-mono text-[11px] font-semibold uppercase tracking-wider text-primary">
              Series
            </p>
            <p className="font-heading text-sm font-bold text-foreground sm:text-base">
              {seriesName}
            </p>
          </div>
        </div>
        <span className="rounded-full border border-border/80 bg-background/60 px-2.5 py-0.5 font-mono text-[11px] text-muted-foreground">
          Part {currentIndex + 1} of {entries.length}
        </span>
      </div>

      <ol className="mt-3 space-y-1.5">
        {entries.map((entry) => {
          const isCurrent = entry.slug === currentSlug;
          return (
            <li key={entry.slug} className="min-w-0">
              {isCurrent ? (
                <div className="flex min-w-0 items-center gap-2.5 rounded-xl bg-primary/12 px-3 py-2 text-sm font-semibold text-primary dark:text-accent-foreground">
                  <CheckCircle2 className="size-4 shrink-0" />
                  <span className="shrink-0 font-mono text-xs opacity-75">
                    Part {entry.order}
                  </span>
                  <span className="min-w-0 flex-1 truncate">{entry.title}</span>
                </div>
              ) : (
                <Link
                  href={`/blog/${entry.slug}`}
                  className={cn(
                    "flex min-w-0 items-center gap-2.5 rounded-xl px-3 py-2 text-sm text-muted-foreground transition-colors",
                    "hover:bg-muted/60 hover:text-foreground",
                  )}
                >
                  <span className="flex size-4 shrink-0 items-center justify-center rounded-full border border-border/90 font-mono text-[10px]">
                    {entry.order}
                  </span>
                  <span className="shrink-0 font-mono text-xs opacity-75">
                    Part {entry.order}
                  </span>
                  <span className="min-w-0 flex-1 truncate">{entry.title}</span>
                </Link>
              )}
            </li>
          );
        })}
      </ol>
    </aside>
  );
}
