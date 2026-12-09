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
    iconColor: string;
  }
> = {
  info: {
    icon: Info,
    label: "Note",
    defaultTitle: "Note",
    container:
      "border-primary/20 border-l-primary bg-primary/[0.045] dark:border-primary/25 dark:border-l-primary dark:bg-primary/[0.06]",
    iconColor: "text-primary",
  },
  tip: {
    icon: Lightbulb,
    label: "Tip",
    defaultTitle: "Tip",
    container:
      "border-cyber-cyan/25 border-l-cyber-cyan bg-cyber-cyan/[0.045] dark:border-cyber-cyan/28 dark:border-l-cyber-cyan dark:bg-cyber-cyan/[0.06]",
    iconColor: "text-cyber-cyan",
  },
  success: {
    icon: CheckCircle2,
    label: "Best Practice",
    defaultTitle: "Best Practice",
    container:
      "border-accent-success/25 border-l-accent-success bg-accent-success/[0.045] dark:border-accent-success/28 dark:border-l-accent-success dark:bg-accent-success/[0.06]",
    iconColor: "text-accent-success",
  },
  warning: {
    icon: AlertTriangle,
    label: "Warning",
    defaultTitle: "Watch out",
    container:
      "border-accent-amber/28 border-l-accent-amber bg-accent-amber/[0.05] dark:border-accent-amber/30 dark:border-l-accent-amber dark:bg-accent-amber/[0.065]",
    iconColor: "text-accent-amber",
  },
  danger: {
    icon: ShieldAlert,
    label: "Caution",
    defaultTitle: "Caution",
    container:
      "border-destructive/28 border-l-destructive bg-destructive/[0.05] dark:border-destructive/32 dark:border-l-destructive dark:bg-destructive/[0.07]",
    iconColor: "text-destructive",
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
        "not-prose my-5 rounded-xl border border-l-[3px] px-4 py-3",
        style.container,
        className,
      )}
    >
      <div className="flex items-center gap-2">
        <Icon
          aria-hidden="true"
          className={cn("size-4 shrink-0", style.iconColor)}
        />
        <p className="font-heading text-sm font-semibold tracking-tight text-foreground">
          {headingText}
        </p>
      </div>

      <div className="mt-1.5 pl-6 text-[13.5px] leading-[1.65] text-foreground/85 [&>p]:m-0 [&>p+p]:mt-2 [&_a]:font-medium [&_a]:text-primary [&_a]:underline [&_a]:underline-offset-4 [&_code]:rounded-md [&_code]:border [&_code]:border-border/75 [&_code]:bg-background/60 [&_code]:px-1.5 [&_code]:py-[1px] [&_code]:font-mono [&_code]:text-[12px] [&_code]:font-medium [&_code]:text-foreground [&_strong]:font-semibold [&_strong]:text-foreground [&_ul]:mt-1.5 [&_ul]:list-disc [&_ul]:space-y-1 [&_ul]:pl-4 [&_ol]:mt-1.5 [&_ol]:list-decimal [&_ol]:space-y-1 [&_ol]:pl-4">
        {children}
      </div>
    </aside>
  );
}
