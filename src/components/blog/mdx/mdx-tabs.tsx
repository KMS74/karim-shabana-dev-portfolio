"use client";

import type * as React from "react";

import { cn } from "@/lib/utils";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

interface MdxTabsProps {
  items: string[];
  defaultValue?: string;
  children: React.ReactNode;
  className?: string;
}

export function MdxTabs({
  items,
  defaultValue,
  children,
  className,
}: MdxTabsProps) {
  const initialValue = defaultValue ?? items[0] ?? "";

  return (
    <div
      className={cn(
        "not-prose my-6 min-w-0 rounded-2xl border border-border/80 p-4 glass-panel",
        className,
      )}
    >
      <Tabs defaultValue={initialValue} className="w-full min-w-0 gap-3">
        <TabsList className="h-auto w-full flex-wrap justify-start gap-1 border border-border/70 bg-muted/60 p-1 sm:w-fit">
          {items.map((item) => (
            <TabsTrigger
              key={item}
              value={item}
              className="px-3 py-1.5 font-mono text-xs font-medium"
            >
              {item}
            </TabsTrigger>
          ))}
        </TabsList>
        {children}
      </Tabs>
    </div>
  );
}

interface MdxTabProps {
  value: string;
  children: React.ReactNode;
  className?: string;
}

export function MdxTab({ value, children, className }: MdxTabProps) {
  return (
    <TabsContent
      value={value}
      // Render every panel on the server (hidden when inactive) so the code
      // and prose inside non-default tabs stays crawlable and searchable.
      keepMounted
      className={cn(
        "min-w-0 text-sm leading-relaxed text-muted-foreground data-[hidden]:hidden [&>*:first-child]:mt-0 [&>*:last-child]:mb-0 [&_p]:mb-3 [&_code]:font-mono",
        className,
      )}
    >
      {children}
    </TabsContent>
  );
}
