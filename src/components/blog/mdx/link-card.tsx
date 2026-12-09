import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";

import { cn } from "@/lib/utils";

interface LinkCardProps {
  href: string;
  title: string;
  description?: string;
  className?: string;
}

export function LinkCard({
  href,
  title,
  description,
  className,
}: LinkCardProps) {
  const isExternal = /^https?:\/\//i.test(href);

  const content = (
    <div className="flex items-center justify-between gap-4">
      <div className="min-w-0 space-y-1">
        <p className="font-heading text-base font-bold tracking-tight text-foreground transition-colors group-hover/link-card:text-primary">
          {title}
        </p>
        {description ? (
          <p className="text-sm leading-relaxed text-muted-foreground">
            {description}
          </p>
        ) : null}
      </div>
      <span className="flex size-9 shrink-0 items-center justify-center rounded-xl border border-border/80 bg-background/60 text-muted-foreground transition-all group-hover/link-card:border-primary/50 group-hover/link-card:bg-primary/10 group-hover/link-card:text-primary">
        {isExternal ? (
          <ArrowUpRight className="size-4" />
        ) : (
          <ArrowRight className="size-4 transition-transform group-hover/link-card:translate-x-0.5" />
        )}
      </span>
    </div>
  );

  const cardClasses = cn(
    "not-prose group/link-card my-6 block rounded-2xl border border-border/80 p-4 sm:p-5 glass-panel transition-all hover:border-primary/45 hover:-translate-y-0.5",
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
