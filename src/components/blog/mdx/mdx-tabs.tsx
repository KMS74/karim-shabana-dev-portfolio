"use client";

import * as React from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";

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
  const initialValue =
    defaultValue && items.includes(defaultValue)
      ? defaultValue
      : (items[0] ?? "");

  const [activeValue, setActiveValue] = React.useState(initialValue);
  const scrollRef = React.useRef<HTMLDivElement>(null);
  const [scrollState, setScrollState] = React.useState({
    canScrollLeft: false,
    canScrollRight: false,
  });

  const updateScrollState = React.useCallback(() => {
    const el = scrollRef.current;
    if (!el) return;
    const maxScrollLeft = el.scrollWidth - el.clientWidth;
    setScrollState({
      canScrollLeft: el.scrollLeft > 4,
      canScrollRight: maxScrollLeft - el.scrollLeft > 4,
    });
  }, []);

  React.useEffect(() => {
    updateScrollState();
    const el = scrollRef.current;
    if (!el) return;

    const observer = new ResizeObserver(() => updateScrollState());
    observer.observe(el);
    return () => observer.disconnect();
  }, [items, updateScrollState]);

  const handleValueChange = React.useCallback((nextValue: unknown) => {
    if (typeof nextValue !== "string") return;
    setActiveValue(nextValue);

    // Smoothly bring the newly selected tab into view on horizontally scrollable viewports
    window.requestAnimationFrame(() => {
      const container = scrollRef.current;
      if (!container) return;
      const activeTab = container.querySelector<HTMLElement>(
        '[role="tab"][aria-selected="true"]',
      );
      activeTab?.scrollIntoView({
        behavior: "smooth",
        inline: "nearest",
        block: "nearest",
      });
    });
  }, []);

  const scrollTabsBy = (direction: "left" | "right") => {
    const el = scrollRef.current;
    if (!el) return;
    const delta = Math.max(160, Math.round(el.clientWidth * 0.65));
    el.scrollBy({
      left: direction === "left" ? -delta : delta,
      behavior: "smooth",
    });
  };

  const activeIndex = Math.max(0, items.indexOf(activeValue));

  return (
    <div
      className={cn(
        "not-prose my-7 min-w-0 overflow-hidden rounded-2xl border border-border/80 glass-panel shadow-[0_14px_34px_-24px_oklch(0_0_0/38%)]",
        className,
      )}
    >
      <Tabs
        value={activeValue}
        onValueChange={handleValueChange}
        className="w-full min-w-0 gap-0"
      >
        {/* Integrated Responsive Tab Bar Header */}
        <div className="relative flex items-center justify-between gap-2 border-b border-border/75 bg-muted/55 px-2.5 py-2 backdrop-blur-sm sm:px-3.5">
          <div className="relative flex min-w-0 flex-1 items-center">
            {scrollState.canScrollLeft ? (
              <div className="pointer-events-none absolute inset-y-0 left-0 z-10 flex items-center bg-linear-to-r from-muted via-muted/90 to-transparent pr-4">
                <button
                  type="button"
                  onClick={() => scrollTabsBy("left")}
                  aria-label="Scroll tabs left"
                  className="pointer-events-auto inline-flex size-6 items-center justify-center rounded-md border border-border/80 bg-background/90 text-muted-foreground shadow-xs transition-colors hover:border-primary/45 hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                >
                  <ChevronLeft className="size-3.5" />
                </button>
              </div>
            ) : null}

            <div
              ref={scrollRef}
              onScroll={updateScrollState}
              className="min-w-0 flex-1 overflow-x-auto scroll-smooth scrollbar-none [&::-webkit-scrollbar]:hidden"
            >
              <TabsList className="w-max min-w-full justify-start gap-1 rounded-xl border border-border/65 bg-background/45 p-1 group-data-horizontal/tabs:h-auto sm:min-w-0">
                {items.map((item) => (
                  <TabsTrigger
                    key={item}
                    value={item}
                    className={cn(
                      "group/tab h-auto flex-none shrink-0 cursor-pointer rounded-lg border border-transparent px-3 py-1.5 font-mono text-xs font-medium text-muted-foreground transition-all",
                      "hover:bg-background/60 hover:text-foreground",
                      "data-active:border-primary/40 data-active:bg-background data-active:text-foreground data-active:shadow-xs",
                      "dark:data-active:border-primary/45 dark:data-active:bg-primary/15 dark:data-active:text-accent-foreground",
                    )}
                  >
                    <span
                      aria-hidden="true"
                      className="size-1.5 rounded-full bg-border transition-colors group-data-active/tab:bg-primary"
                    />
                    <span>{item}</span>
                  </TabsTrigger>
                ))}
              </TabsList>
            </div>

            {scrollState.canScrollRight ? (
              <div className="pointer-events-none absolute inset-y-0 right-0 z-10 flex items-center bg-linear-to-l from-muted via-muted/90 to-transparent pl-4">
                <button
                  type="button"
                  onClick={() => scrollTabsBy("right")}
                  aria-label="Scroll tabs right"
                  className="pointer-events-auto inline-flex size-6 items-center justify-center rounded-md border border-border/80 bg-background/90 text-muted-foreground shadow-xs transition-colors hover:border-primary/45 hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                >
                  <ChevronRight className="size-3.5" />
                </button>
              </div>
            ) : null}
          </div>

          {items.length > 1 ? (
            <span
              aria-hidden="true"
              className="hidden shrink-0 rounded-md border border-border/75 bg-background/60 px-2 py-0.5 font-mono text-[10px] font-semibold tracking-wider text-muted-foreground sm:inline-flex"
            >
              {activeIndex + 1} / {items.length}
            </span>
          ) : null}
        </div>

        {/* Tab Panels Container */}
        <div className="min-w-0 p-3.5 sm:p-5">{children}</div>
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
        "min-w-0 text-[14.5px] leading-[1.7] text-foreground/85 animate-in fade-in-0 duration-150",
        "data-hidden:hidden [[hidden]]:hidden",
        "[&>*:first-child]:mt-0 [&>*:last-child]:mb-0",
        "[&>p]:mb-3 [&>p:last-child]:mb-0",
        "[&_strong]:font-semibold [&_strong]:text-foreground",
        "[&_a]:font-medium [&_a]:text-primary [&_a]:underline [&_a]:underline-offset-4",
        "[&_ul]:my-2.5 [&_ul]:list-disc [&_ul]:space-y-1.5 [&_ul]:pl-5",
        "[&_ol]:my-2.5 [&_ol]:list-decimal [&_ol]:space-y-1.5 [&_ol]:pl-5",
        "[&_:not(pre)>code]:rounded-md [&_:not(pre)>code]:border [&_:not(pre)>code]:border-border/75 [&_:not(pre)>code]:bg-muted/70 [&_:not(pre)>code]:px-1.5 [&_:not(pre)>code]:py-px [&_:not(pre)>code]:font-mono [&_:not(pre)>code]:text-[12.5px] [&_:not(pre)>code]:font-medium [&_:not(pre)>code]:text-foreground",
        "[&_figure]:my-4 [&>figure:first-child]:mt-0 [&>figure:last-child]:mb-0",
        className,
      )}
    >
      {children}
    </TabsContent>
  );
}
