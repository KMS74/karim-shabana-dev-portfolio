import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  BookOpen,
  Compass,
  Globe,
} from "lucide-react";

import { cn } from "@/lib/utils";

interface LinkCardProps {
  href: string;
  title: string;
  description?: string;
  badge?: string;
  className?: string;
}

function getLinkMeta(href: string, customBadge?: string) {
  const isExternal = /^https?:\/\//i.test(href);

  if (isExternal) {
    let host = href;
    try {
      host = new URL(href).hostname.replace(/^www\./, "");
    } catch {
      host = href;
    }

    return {
      isExternal: true,
      Icon: Globe,
      badge: customBadge ?? "External Resource",
      hint: host,
    };
  }

  const isBlogPost = href.startsWith("/blog/");
  return {
    isExternal: false,
    Icon: isBlogPost ? BookOpen : Compass,
    badge: customBadge ?? (isBlogPost ? "Related Guide" : "Explore"),
    hint: isBlogPost ? undefined : href,
  };
}

/**
 * Interactive MDX call-to-action card for linking to internal guides,
 * portfolio pages, or external documentation with clear destination cues.
 */
export function LinkCard({
  href,
  title,
  description,
  badge,
  className,
}: LinkCardProps) {
  const { isExternal, Icon, badge: resolvedBadge, hint } = getLinkMeta(
    href,
    badge,
  );

  const content = (
    <div className="relative flex items-center justify-between gap-4">
      <div className="flex min-w-0 items-start gap-3.5">
        <span
          aria-hidden="true"
          className="mt-0.5 hidden size-10 shrink-0 items-center justify-center rounded-xl border border-primary/25 bg-primary/10 text-primary transition-all duration-200 group-hover/link-card:scale-105 group-hover/link-card:border-primary/45 group-hover/link-card:bg-primary/15 sm:flex dark:text-accent-foreground"
        >
          <Icon className="size-4.5" />
        </span>

        <div className="min-w-0 space-y-1">
          <div className="flex flex-wrap items-center gap-2">
            <span className="inline-flex items-center gap-1 rounded-md border border-primary/25 bg-primary/10 px-1.5 py-0.5 font-mono text-[10px] font-semibold uppercase tracking-wider text-primary dark:text-accent-foreground">
              {resolvedBadge}
            </span>
            {hint ? (
              <span className="truncate font-mono text-[11px] text-muted-foreground">
                {hint}
              </span>
            ) : null}
          </div>

          <p className="font-heading text-[15.5px] font-bold leading-snug tracking-tight text-foreground transition-colors group-hover/link-card:text-primary sm:text-base">
            {title}
          </p>

          {description ? (
            <p className="line-clamp-2 text-[13.5px] leading-relaxed text-muted-foreground">
              {description}
            </p>
          ) : null}
        </div>
      </div>

      <span
        aria-hidden="true"
        className="flex size-9 shrink-0 items-center justify-center rounded-xl border border-border/80 bg-background/60 text-muted-foreground transition-all duration-200 group-hover/link-card:border-primary/50 group-hover/link-card:bg-primary/12 group-hover/link-card:text-primary"
      >
        {isExternal ? (
          <ArrowUpRight className="size-4 transition-transform duration-200 group-hover/link-card:translate-x-0.5 group-hover/link-card:-translate-y-0.5" />
        ) : (
          <ArrowRight className="size-4 transition-transform duration-200 group-hover/link-card:translate-x-0.5" />
        )}
      </span>
    </div>
  );

  const cardClasses = cn(
    "not-prose group/link-card relative my-4 block overflow-hidden rounded-2xl border border-border/80 p-4 glass-panel transition-all duration-200 sm:p-5",
    "hover:-translate-y-0.5 hover:border-primary/45 hover:shadow-[0_16px_34px_-22px_color-mix(in_oklch,var(--cyber-primary)_45%,transparent)]",
    "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
    className,
  );

  if (isExternal) {
    return (
      <a
        href={href}
        target="_blank"
        rel="noreferrer noopener"
        className={cardClasses}
      >
        {content}
      </a>
    );
  }

  return (
    <Link href={href} className={cardClasses}>
      {content}
    </Link>
  );
}
