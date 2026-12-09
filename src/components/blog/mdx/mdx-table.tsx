import type * as React from "react";

import { cn } from "@/lib/utils";

/**
 * Glass-styled responsive MDX table wrapper with top accent hairline,
 * horizontal mobile scrolling, and clean border clipping.
 */
export function MdxTable({
  children,
  className,
  ...props
}: React.ComponentPropsWithoutRef<"table">) {
  return (
    <div className="not-prose my-8 overflow-hidden rounded-2xl border border-border/85 glass-panel shadow-[0_16px_38px_-24px_oklch(0_0_0/48%)]">
      <div
        aria-hidden="true"
        className="pointer-events-none h-[2px] w-full bg-gradient-to-r from-primary/65 via-cyber-cyan/60 to-cyber-aurora/55 opacity-75"
      />
      <div className="overflow-x-auto">
        <table
          className={cn(
            "w-full min-w-[520px] border-collapse text-left text-sm",
            className,
          )}
          {...props}
        >
          {children}
        </table>
      </div>
    </div>
  );
}

export function MdxTableHead({
  children,
  className,
  ...props
}: React.ComponentPropsWithoutRef<"thead">) {
  return (
    <thead
      className={cn(
        "border-b border-border/85 bg-gradient-to-r from-primary/[0.08] via-muted/65 to-cyber-cyan/[0.06]",
        className,
      )}
      {...props}
    >
      {children}
    </thead>
  );
}

export function MdxTableBody({
  children,
  className,
  ...props
}: React.ComponentPropsWithoutRef<"tbody">) {
  return (
    <tbody
      className={cn(
        "divide-y divide-border/55 [&>tr]:transition-colors [&>tr:nth-child(even)]:bg-muted/[0.22] [&>tr:hover]:bg-primary/[0.05]",
        className,
      )}
      {...props}
    >
      {children}
    </tbody>
  );
}

export function MdxTableRow({
  children,
  className,
  ...props
}: React.ComponentPropsWithoutRef<"tr">) {
  return (
    <tr className={cn(className)} {...props}>
      {children}
    </tr>
  );
}

export function MdxTableHeader({
  children,
  className,
  ...props
}: React.ComponentPropsWithoutRef<"th">) {
  return (
    <th
      className={cn(
        "px-4 py-3.5 align-middle font-mono text-[11px] font-bold uppercase tracking-[0.1em] text-foreground/85 sm:px-5",
        "[&:not(:first-child)]:border-l [&:not(:first-child)]:border-border/35",
        "[&_code]:whitespace-nowrap [&_code]:normal-case",
        className,
      )}
      {...props}
    >
      {children}
    </th>
  );
}

export function MdxTableCell({
  children,
  className,
  ...props
}: React.ComponentPropsWithoutRef<"td">) {
  return (
    <td
      className={cn(
        "px-4 py-3.5 align-top text-[14px] leading-[1.82] text-foreground/88 sm:px-5",
        "first:font-semibold first:text-foreground",
        "[&:not(:first-child)]:border-l [&:not(:first-child)]:border-border/25",
        "[&_strong]:font-semibold [&_strong]:text-foreground",
        "[&_a]:font-medium [&_a]:text-primary [&_a]:underline [&_a]:decoration-primary/40 [&_a]:underline-offset-4 hover:[&_a]:decoration-primary",
        "[&_code]:inline-block [&_code]:whitespace-nowrap [&_code]:rounded-md [&_code]:border [&_code]:border-border/85 [&_code]:bg-muted/85 [&_code]:px-1.5 [&_code]:py-[1px] [&_code]:font-mono [&_code]:text-[12.5px] [&_code]:font-medium [&_code]:leading-[1.4] [&_code]:text-foreground",
        className,
      )}
      {...props}
    >
      {children}
    </td>
  );
}
