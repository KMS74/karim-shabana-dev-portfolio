import type * as React from "react";
import {
  AlertTriangle,
  CheckCircle2,
  Info,
  Lightbulb,
  ShieldAlert,
} from "lucide-react";

import { cn } from "@/lib/utils";

type CalloutType = "info" | "tip" | "warning" | "danger" | "success";

interface CalloutProps {
  type?: CalloutType;
  title?: string;
  children: React.ReactNode;
  className?: string;
}

const CALLOUT_STYLES: Record<
  CalloutType,
  {
    icon: React.ComponentType<{ className?: string }>;
    label: string;
    defaultTitle: string;
    container: string;
    accentBar: string;
    glow: string;
    iconBox: string;
    eyebrow: string;
  }
> = {
  info: {
    icon: Info,
    label: "Note",
    defaultTitle: "Good to know",
    container:
      "border-primary/25 bg-primary/[0.045] dark:border-primary/30 dark:bg-primary/[0.06]",
    accentBar: "before:bg-primary",
    glow: "from-primary/14 via-primary/4 to-transparent",
    iconBox:
      "border-primary/30 bg-primary/12 text-primary ring-1 ring-primary/15",
    eyebrow: "text-primary",
  },
  tip: {
    icon: Lightbulb,
    label: "Pro Tip",
    defaultTitle: "Pro Tip",
    container:
      "border-cyber-cyan/28 bg-cyber-cyan/[0.045] dark:border-cyber-cyan/30 dark:bg-cyber-cyan/[0.06]",
    accentBar: "before:bg-cyber-cyan",
    glow: "from-cyber-cyan/14 via-cyber-cyan/4 to-transparent",
    iconBox:
      "border-cyber-cyan/30 bg-cyber-cyan/12 text-cyber-cyan ring-1 ring-cyber-cyan/15",
    eyebrow: "text-cyber-cyan",
  },
  success: {
    icon: CheckCircle2,
    label: "Best Practice",
    defaultTitle: "Best Practice",
    container:
      "border-accent-success/30 bg-accent-success/[0.045] dark:border-accent-success/30 dark:bg-accent-success/[0.06]",
    accentBar: "before:bg-accent-success",
    glow: "from-accent-success/14 via-accent-success/4 to-transparent",
    iconBox:
      "border-accent-success/30 bg-accent-success/12 text-accent-success ring-1 ring-accent-success/15",
    eyebrow: "text-accent-success",
  },
  warning: {
    icon: AlertTriangle,
    label: "Watch Out",
    defaultTitle: "Watch Out",
    container:
      "border-accent-amber/30 bg-accent-amber/[0.05] dark:border-accent-amber/32 dark:bg-accent-amber/[0.065]",
    accentBar: "before:bg-accent-amber",
    glow: "from-accent-amber/15 via-accent-amber/4 to-transparent",
    iconBox:
      "border-accent-amber/35 bg-accent-amber/14 text-accent-amber ring-1 ring-accent-amber/15",
    eyebrow: "text-accent-amber",
  },
  danger: {
    icon: ShieldAlert,
    label: "Critical",
    defaultTitle: "Critical Caution",
    container:
      "border-destructive/30 bg-destructive/[0.05] dark:border-destructive/35 dark:bg-destructive/[0.07]",
    accentBar: "before:bg-destructive",
    glow: "from-destructive/15 via-destructive/4 to-transparent",
    iconBox:
      "border-destructive/35 bg-destructive/14 text-destructive ring-1 ring-destructive/15",
    eyebrow: "text-destructive",
  },
};

export function Callout({
  type = "info",
  title,
  children,
  className,
}: CalloutProps) {
  const style = CALLOUT_STYLES[type];
  const Icon = style.icon;
  const headingText = title ?? style.defaultTitle;

  return (
    <aside
      role="note"
      aria-label={`${style.label}: ${headingText}`}
      className={cn(
        "not-prose relative my-7 overflow-hidden rounded-2xl border p-4 pl-5 shadow-[0_12px_28px_-22px_oklch(0_0_0/38%)] sm:p-5 sm:pl-6",
        "before:pointer-events-none before:absolute before:inset-y-3.5 before:left-1.5 before:w-0.75 before:rounded-full",
        style.container,
        style.accentBar,
        className,
      )}
    >
      {/* Subtle top-left semantic ambient wash */}
      <div
        aria-hidden="true"
        className={cn(
          "pointer-events-none absolute -top-12 -left-12 size-44 rounded-full bg-radial blur-2xl opacity-75",
          style.glow,
        )}
      />

      <div className="relative flex items-start gap-3.5">
        <span
          aria-hidden="true"
          className={cn(
            "mt-0.5 flex size-8 shrink-0 items-center justify-center rounded-xl border",
            style.iconBox,
          )}
        >
          <Icon className="size-4" />
        </span>

        <div className="min-w-0 flex-1 space-y-1.5">
          <div className="flex flex-wrap items-center gap-2">
            <span
              className={cn(
                "font-mono text-[10px] font-bold uppercase tracking-[0.14em]",
                style.eyebrow,
              )}
            >
              {style.label}
            </span>
            <span aria-hidden="true" className="text-border">
              ·
            </span>
            <p className="font-heading text-[15px] font-bold tracking-tight text-foreground">
              {headingText}
            </p>
          </div>

          <div className="text-[14.5px] leading-[1.72] text-foreground/85 [&>p]:m-0 [&>p+p]:mt-2.5 [&_a]:font-medium [&_a]:text-primary [&_a]:underline [&_a]:underline-offset-4 [&_strong]:font-semibold [&_strong]:text-foreground [&_ul]:mt-2 [&_ul]:list-disc [&_ul]:space-y-1 [&_ul]:pl-5 [&_ol]:mt-2 [&_ol]:list-decimal [&_ol]:space-y-1 [&_ol]:pl-5">
            {children}
          </div>
        </div>
      </div>
    </aside>
  );
}
