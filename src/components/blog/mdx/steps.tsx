import type * as React from "react";

import { cn } from "@/lib/utils";

interface StepsProps {
  children: React.ReactNode;
  className?: string;
}

export function Steps({ children, className }: StepsProps) {
  return (
    <ol
      className={cn(
        "not-prose my-8 list-none pl-0 [counter-reset:mdx-step]",
        className,
      )}
    >
      {children}
    </ol>
  );
}

interface StepProps {
  title: string;
  badge?: string;
  children: React.ReactNode;
  className?: string;
}

export function Step({ title, badge, children, className }: StepProps) {
  return (
    <li
      className={cn(
        "group/step relative flex items-stretch gap-3.5 pb-4 last:pb-0 sm:gap-4 [counter-increment:mdx-step]",
        className,
      )}
    >
      {/* Left Timeline Gutter: Numbered Tile + Auto-Hiding Connector */}
      <div className="flex w-8 shrink-0 flex-col items-center pt-4 sm:w-9">
        <span
          aria-hidden="true"
          className={cn(
            "relative z-10 flex size-8 items-center justify-center rounded-xl border border-primary/40 bg-linear-to-br from-primary/18 via-cyber-cyan/10 to-background font-mono text-xs font-bold text-primary shadow-xs ring-4 ring-background transition-all duration-200 sm:size-9 dark:text-accent-foreground",
            "group-hover/step:scale-105 group-hover/step:border-primary/65 group-hover/step:shadow-[0_0_18px_-4px_var(--cyber-primary)]",
            "before:content-[counter(mdx-step,decimal-leading-zero)]",
          )}
        />
        <span
          aria-hidden="true"
          className="mt-2 w-0.5 flex-1 rounded-full bg-linear-to-b from-primary/45 via-cyber-cyan/25 to-border/40 group-last/step:hidden"
        />
      </div>

      {/* Step Content Card */}
      <div className="relative min-w-0 flex-1 overflow-hidden rounded-2xl border border-border/80 p-4 glass-panel transition-all duration-200 group-hover/step:border-primary/40 group-hover/step:shadow-[0_14px_32px_-24px_color-mix(in_oklch,var(--cyber-primary)_45%,transparent)] sm:p-5">
        <div className="flex flex-wrap items-center gap-2">
          <span className="inline-flex items-center gap-1 rounded-md border border-primary/25 bg-primary/10 px-1.5 py-0.5 font-mono text-[10px] font-bold uppercase tracking-[0.12em] text-primary dark:text-accent-foreground">
            <span>Step</span>
            <span className="after:content-[counter(mdx-step,decimal-leading-zero)]" />
          </span>

          {badge ? (
            <span className="rounded-md border border-border/80 bg-muted/60 px-2 py-0.5 font-mono text-[10px] font-medium text-muted-foreground">
              {badge}
            </span>
          ) : null}
        </div>

        {/* Paragraph instead of heading so tutorial steps keep the article TOC clean */}
        <p className="mt-2 font-heading text-base font-bold tracking-tight text-foreground sm:text-[17px]">
          {title}
        </p>

        <div className="mt-1.5 text-[14.5px] leading-[1.72] text-foreground/85 [&>p]:m-0 [&>p+p]:mt-2.5 [&_a]:font-medium [&_a]:text-primary [&_a]:underline [&_a]:underline-offset-4 [&_strong]:font-semibold [&_strong]:text-foreground [&_ul]:mt-2 [&_ul]:list-disc [&_ul]:space-y-1 [&_ul]:pl-5 [&_ol]:mt-2 [&_ol]:list-decimal [&_ol]:space-y-1 [&_ol]:pl-5">
          {children}
        </div>
      </div>
    </li>
  );
}
