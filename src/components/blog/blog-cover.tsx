import Image from "next/image";

import { cn } from "@/lib/utils";
import type { BlogCategory, BlogCoverGradient } from "@/types/blog";

const GRADIENT_CLASSES: Record<BlogCoverGradient, string> = {
  indigo:
    "from-primary/28 via-cyber-cyan/16 to-cyber-aurora/24 dark:from-primary/34 dark:via-cyber-cyan/18 dark:to-cyber-aurora/28",
  cyan: "from-cyber-cyan/28 via-primary/18 to-accent-success/20 dark:from-cyber-cyan/34 dark:via-primary/20 dark:to-accent-success/24",
  aurora:
    "from-cyber-aurora/28 via-primary/20 to-cyber-cyan/20 dark:from-cyber-aurora/34 dark:via-primary/22 dark:to-cyber-cyan/24",
  emerald:
    "from-accent-success/26 via-cyber-cyan/18 to-primary/22 dark:from-accent-success/32 dark:via-cyber-cyan/20 dark:to-primary/24",
};

interface BlogCoverProps {
  gradient: BlogCoverGradient;
  category: BlogCategory;
  readingTime: string;
  imageSrc?: string;
  imageAlt?: string;
  preload?: boolean;
  compact?: boolean;
  className?: string;
}

export function BlogCover({
  gradient,
  category,
  readingTime,
  imageSrc,
  imageAlt,
  preload = false,
  compact = false,
  className,
}: BlogCoverProps) {
  return (
    <div
      className={cn(
        "relative overflow-hidden rounded-xl border border-border/70 bg-linear-to-br",
        GRADIENT_CLASSES[gradient],
        compact
          ? "aspect-video p-3.5"
          : "aspect-video max-h-95 w-full p-5 sm:p-6",
        className,
      )}
    >
      {imageSrc ? (
        <>
          <Image
            src={imageSrc}
            alt={imageAlt ?? `${category} article cover`}
            fill
            preload={preload}
            sizes={
              compact
                ? "(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 380px"
                : "(max-width: 768px) 100vw, 1080px"
            }
            className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-linear-to-t from-black/55 via-black/15 to-black/35"
          />
        </>
      ) : (
        <>
          <div
            aria-hidden="true"
            className="bg-dot-grid pointer-events-none absolute inset-0 opacity-55"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-12 -right-10 size-40 rounded-full bg-white/20 blur-2xl dark:bg-white/10"
          />
        </>
      )}

      <div className="relative z-10 flex h-full flex-col justify-between">
        <div className="flex items-center justify-between gap-2">
          <span
            className={cn(
              "inline-flex items-center rounded-full border px-2.5 py-0.5 font-mono text-[11px] font-semibold uppercase tracking-wider backdrop-blur-md",
              imageSrc
                ? "border-white/20 bg-black/55 text-white"
                : "border-border/70 bg-background/80 text-foreground",
            )}
          >
            {category}
          </span>
          <span
            className={cn(
              "rounded-full border px-2.5 py-0.5 font-mono text-[11px] backdrop-blur-md",
              imageSrc
                ? "border-white/15 bg-black/50 text-white/85"
                : "border-border/70 bg-background/75 text-muted-foreground",
            )}
          >
            {readingTime}
          </span>
        </div>

        <div className="flex items-center gap-1.5" aria-hidden="true">
          <span className="h-1.5 w-8 rounded-full bg-primary/85" />
          <span className="h-1.5 w-3 rounded-full bg-cyber-cyan/85" />
          <span className="h-1.5 w-1.5 rounded-full bg-cyber-aurora/85" />
        </div>
      </div>
    </div>
  );
}
