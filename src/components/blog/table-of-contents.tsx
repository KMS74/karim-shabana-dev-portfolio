"use client";

import * as React from "react";
import { ChevronDown, List } from "lucide-react";

import { cn } from "@/lib/utils";
import type { BlogHeading } from "@/types/blog";

interface TableOfContentsProps {
  headings: BlogHeading[];
}

export function TableOfContents({ headings }: TableOfContentsProps) {
  const [activeId, setActiveId] = React.useState<string>(
    headings[0]?.id ?? "",
  );
  const [mobileOpen, setMobileOpen] = React.useState(false);

  React.useEffect(() => {
    if (headings.length === 0) return;

    const elements = headings
      .map((heading) => document.getElementById(heading.id))
      .filter((el): el is HTMLElement => Boolean(el));

    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setActiveId(entry.target.id);
          }
        }
      },
      { rootMargin: "-18% 0px -70% 0px", threshold: 0.05 },
    );

    for (const el of elements) {
      observer.observe(el);
    }

    return () => observer.disconnect();
  }, [headings]);

  if (headings.length === 0) return null;

  const jumpToHeading = (id: string) => {
    setActiveId(id);
    setMobileOpen(false);
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
      window.history.replaceState(null, "", `#${id}`);
    }
  };

  const tocList = (
    <ul className="space-y-1.5 border-l border-border/75 pl-3">
      {headings.map((heading) => {
        const isActive = activeId === heading.id;
        return (
          <li key={heading.id}>
            <a
              href={`#${heading.id}`}
              onClick={(event) => {
                event.preventDefault();
                jumpToHeading(heading.id);
              }}
              className={cn(
                "block rounded-md py-1 text-xs leading-snug transition-colors",
                heading.level === 3 ? "pl-3" : "pl-1",
                isActive
                  ? "font-semibold text-primary"
                  : "text-muted-foreground hover:text-foreground",
              )}
            >
              {heading.text}
            </a>
          </li>
        );
      })}
    </ul>
  );

  return (
    <>
      {/* Mobile / Tablet Collapsible TOC */}
      <div className="mb-8 rounded-2xl border border-border/80 p-4 glass-panel lg:hidden">
        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-expanded={mobileOpen}
          className="flex w-full items-center justify-between gap-2 text-left"
        >
          <span className="inline-flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-wider text-foreground">
            <List className="size-4 text-primary" />
            On this page ({headings.length})
          </span>
          <ChevronDown
            className={cn(
              "size-4 text-muted-foreground transition-transform",
              mobileOpen && "rotate-180",
            )}
          />
        </button>
        {mobileOpen ? <nav aria-label="Table of contents" className="mt-3 pt-3 border-t border-border/60">{tocList}</nav> : null}
      </div>

      {/* Desktop Sticky Sidebar TOC */}
      <aside className="hidden lg:block">
        <div className="sticky top-24 space-y-3 rounded-2xl border border-border/80 p-5 glass-panel">
          <p className="inline-flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-[0.14em] text-foreground">
            <List className="size-3.5 text-primary" />
            On this page
          </p>
          <nav aria-label="Table of contents">{tocList}</nav>
        </div>
      </aside>
    </>
  );
}
