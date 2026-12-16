"use client";

import * as React from "react";
import Link from "next/link";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import {
  ArrowRight,
  ArrowUpDown,
  ChevronLeft,
  ChevronRight,
  RotateCcw,
  Search,
  Sparkles,
  Tag,
  X,
} from "lucide-react";

import { tagToSlug } from "@/lib/blog-format";
import { cn } from "@/lib/utils";
import type {
  BlogCategory,
  BlogCategoryCount,
  BlogPostSummary,
  BlogTagCount,
} from "@/types/blog";
import { Button, buttonVariants } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { BlogCard } from "@/components/blog/blog-card";

const PAGE_SIZE = 12;

interface BlogExplorerProps {
  posts: BlogPostSummary[];
  categories: BlogCategoryCount[];
  tags: BlogTagCount[];
}

type SortOrder = "newest" | "shortest";

interface BlogFilters {
  q: string;
  category: "all" | BlogCategory;
  tag: string;
  sort: SortOrder;
  page: number;
}

const DEFAULT_FILTERS: BlogFilters = {
  q: "",
  category: "all",
  tag: "",
  sort: "newest",
  page: 1,
};

function buildFilterHref(pathname: string, next: BlogFilters): string {
  const params = new URLSearchParams();
  if (next.q.trim()) params.set("q", next.q.trim());
  if (next.category !== "all") params.set("category", next.category);
  if (next.tag) params.set("tag", next.tag);
  if (next.sort !== "newest") params.set("sort", next.sort);
  if (next.page > 1) params.set("page", String(next.page));

  const qs = params.toString();
  return qs ? `${pathname}?${qs}` : pathname;
}

function BlogUrlParamsSync({
  onSync,
}: {
  onSync: (filters: BlogFilters) => void;
}) {
  const searchParams = useSearchParams();

  React.useEffect(() => {
    const q = searchParams.get("q") ?? "";
    const category = (searchParams.get("category") ?? "all") as
      | "all"
      | BlogCategory;
    const tag = searchParams.get("tag") ?? "";
    const sort: SortOrder =
      searchParams.get("sort") === "shortest" ? "shortest" : "newest";
    const page = Math.max(
      1,
      Number.parseInt(searchParams.get("page") ?? "1", 10) || 1,
    );

    onSync({ q, category, tag, sort, page });
  }, [searchParams, onSync]);

  return null;
}

export function BlogExplorer({ posts, categories, tags }: BlogExplorerProps) {
  const router = useRouter();
  const pathname = usePathname();
  const [filters, setFilters] = React.useState<BlogFilters>(DEFAULT_FILTERS);

  const { q: query, category, tag: selectedTag, sort, page } = filters;

  const handleUrlSync = React.useCallback((next: BlogFilters) => {
    setFilters((prev) =>
      prev.q === next.q &&
      prev.category === next.category &&
      prev.tag === next.tag &&
      prev.sort === next.sort &&
      prev.page === next.page
        ? prev
        : next,
    );
  }, []);

  const syncUrlParams = React.useCallback(
    (next: BlogFilters) => {
      setFilters(next);
      router.replace(buildFilterHref(pathname, next), { scroll: false });
    },
    [pathname, router],
  );

  const updateFilters = (patch: Partial<BlogFilters>) => {
    const isFilterChange =
      patch.q !== undefined ||
      patch.category !== undefined ||
      patch.tag !== undefined ||
      patch.sort !== undefined;

    syncUrlParams({
      q: patch.q ?? query,
      category: patch.category ?? category,
      tag: patch.tag ?? selectedTag,
      sort: patch.sort ?? sort,
      page: patch.page ?? (isFilterChange ? 1 : page),
    });
  };

  const resetFilters = () => {
    syncUrlParams(DEFAULT_FILTERS);
  };

  const hasActiveFilters =
    query.trim().length > 0 ||
    category !== "all" ||
    selectedTag.length > 0 ||
    sort !== "newest";

  const featuredPosts = React.useMemo(() => {
    const flagged = posts.filter((post) => post.featured);
    if (flagged.length > 0) return flagged;
    return posts.length > 0 ? [posts[0]] : [];
  }, [posts]);

  const featuredSlugs = React.useMemo(
    () => new Set(featuredPosts.map((post) => post.slug)),
    [featuredPosts],
  );

  const filteredPosts = React.useMemo(() => {
    const qLower = query.trim().toLowerCase();

    const matched = posts.filter((post) => {
      if (category !== "all" && post.category !== category) return false;
      if (
        selectedTag &&
        !post.tags.some(
          (tag) => tag.toLowerCase() === selectedTag.toLowerCase(),
        )
      ) {
        return false;
      }
      if (!qLower) return true;

      return (
        post.title.toLowerCase().includes(qLower) ||
        post.description.toLowerCase().includes(qLower) ||
        post.category.toLowerCase().includes(qLower) ||
        post.tags.some((tag) => tag.toLowerCase().includes(qLower))
      );
    });

    if (sort === "shortest") {
      return [...matched].sort((a, b) => a.readingMinutes - b.readingMinutes);
    }

    return matched;
  }, [posts, query, category, selectedTag, sort]);

  const showFeaturedSpotlight =
    !hasActiveFilters &&
    page === 1 &&
    featuredPosts.length > 0 &&
    posts.length > 1;

  const gridSource = showFeaturedSpotlight
    ? filteredPosts.filter((post) => !featuredSlugs.has(post.slug))
    : filteredPosts;

  const leadFeatured = featuredPosts[0];
  const secondaryFeatured = featuredPosts.slice(1);

  const totalPages = Math.max(1, Math.ceil(gridSource.length / PAGE_SIZE));
  const safePage = Math.min(page, totalPages);
  const startIndex = (safePage - 1) * PAGE_SIZE;
  const paginatedPosts = gridSource.slice(startIndex, startIndex + PAGE_SIZE);

  return (
    <div className="space-y-10">
      <React.Suspense fallback={null}>
        <BlogUrlParamsSync onSync={handleUrlSync} />
      </React.Suspense>

      {/* Controls Bar */}
      <div className="space-y-4 rounded-2xl border border-border/80 p-4 glass-panel sm:p-5">
        <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
          <div className="relative flex-1 lg:max-w-md">
            <Search className="pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-muted-foreground" />
            <Input
              type="search"
              value={query}
              onChange={(event) => updateFilters({ q: event.target.value })}
              placeholder="Search articles, topics, or stack..."
              aria-label="Search blog articles"
              className="h-10 rounded-xl border-border/80 bg-background/60 pl-9 pr-9 text-sm"
            />
            {query ? (
              <button
                type="button"
                onClick={() => updateFilters({ q: "" })}
                aria-label="Clear search query"
                className="absolute top-1/2 right-2.5 -translate-y-1/2 rounded-md p-1 text-muted-foreground hover:text-foreground"
              >
                <X className="size-3.5" />
              </button>
            ) : null}
          </div>

          <div className="flex flex-wrap items-center justify-between gap-2.5">
            <Tabs
              value={category}
              onValueChange={(value) =>
                updateFilters({ category: value as "all" | BlogCategory })
              }
            >
              <TabsList className="h-auto flex-wrap gap-1 border border-border/70 bg-background/50 p-1">
                <TabsTrigger value="all" className="px-3 py-1 text-xs">
                  All ({posts.length})
                </TabsTrigger>
                {categories.map((entry) => (
                  <TabsTrigger
                    key={entry.category}
                    value={entry.category}
                    className="px-3 py-1 text-xs"
                  >
                    {entry.category} ({entry.count})
                  </TabsTrigger>
                ))}
              </TabsList>
            </Tabs>

            <Button
              type="button"
              variant="outline"
              size="sm"
              onClick={() =>
                updateFilters({
                  sort: sort === "newest" ? "shortest" : "newest",
                })
              }
              className="h-9 gap-1.5 rounded-xl border-border/80 bg-background/55 font-mono text-xs"
            >
              <ArrowUpDown className="size-3.5 text-primary" />
              <span>{sort === "newest" ? "Newest" : "Shortest read"}</span>
            </Button>
          </div>
        </div>

        {/* Tag Pills */}
        {tags.length > 0 ? (
          <div className="flex flex-wrap items-center gap-1.5 border-t border-border/60 pt-3">
            <span className="mr-1 inline-flex items-center gap-1 font-mono text-[11px] uppercase tracking-wider text-muted-foreground">
              <Tag className="size-3 text-primary" />
              Topics:
            </span>
            {tags.map((entry) => {
              const active =
                selectedTag.toLowerCase() === entry.tag.toLowerCase();
              return (
                <button
                  key={entry.slug}
                  type="button"
                  onClick={() =>
                    updateFilters({ tag: active ? "" : entry.tag })
                  }
                  className={cn(
                    "rounded-lg border px-2.5 py-1 font-mono text-[11px] transition-all",
                    active
                      ? "border-primary/60 bg-primary/15 font-semibold text-primary dark:text-accent-foreground"
                      : "border-border/75 bg-background/45 text-muted-foreground hover:border-primary/40 hover:text-foreground",
                  )}
                >
                  #{entry.tag}{" "}
                  <span className="opacity-65">({entry.count})</span>
                </button>
              );
            })}

            {hasActiveFilters ? (
              <Button
                type="button"
                variant="ghost"
                size="xs"
                onClick={resetFilters}
                className="ml-auto gap-1 font-mono text-[11px] text-primary"
              >
                <RotateCcw className="size-3" />
                Reset
              </Button>
            ) : null}
          </div>
        ) : null}
      </div>

      {/* Featured Articles Spotlight */}
      {showFeaturedSpotlight && leadFeatured ? (
        <section
          aria-label="Featured articles"
          className="space-y-5 rounded-3xl border border-primary/20 bg-primary/[0.025] p-4 sm:p-6"
        >
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-2.5">
              <span className="flex size-8 items-center justify-center rounded-xl border border-primary/35 bg-primary/12 text-primary">
                <Sparkles className="size-4" />
              </span>
              <div>
                <h2 className="font-heading text-lg font-bold tracking-tight text-foreground sm:text-xl">
                  Featured Articles
                </h2>
                <p className="text-xs text-muted-foreground">
                  Flagship architecture guides &amp; production deep dives
                </p>
              </div>
            </div>

            <span className="rounded-full border border-primary/30 bg-primary/10 px-3 py-1 font-mono text-[11px] font-semibold text-primary dark:text-accent-foreground">
              {featuredPosts.length}{" "}
              {featuredPosts.length === 1 ? "spotlight" : "spotlights"}
            </span>
          </div>

          <BlogCard post={leadFeatured} variant="featured" preloadCover />

          {secondaryFeatured.length === 1 ? (
            <BlogCard post={secondaryFeatured[0]} variant="featured" />
          ) : secondaryFeatured.length > 1 ? (
            <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
              {secondaryFeatured.map((post) => (
                <BlogCard key={post.slug} post={post} />
              ))}
            </div>
          ) : null}
        </section>
      ) : null}

      {/* Result Count / Section Heading */}
      {hasActiveFilters ? (
        <div className="flex flex-wrap items-center justify-between gap-3">
          <p className="font-mono text-xs text-muted-foreground">
            Showing{" "}
            <span className="font-semibold text-foreground">
              {filteredPosts.length}
            </span>{" "}
            {filteredPosts.length === 1 ? "article" : "articles"}
            {selectedTag ? ` tagged #${selectedTag}` : ""}
            {category !== "all" ? ` in ${category}` : ""}
          </p>

          {selectedTag ? (
            <Link
              href={`/blog/tags/${tagToSlug(selectedTag)}`}
              className="inline-flex items-center gap-1 font-mono text-xs font-semibold text-primary hover:underline"
            >
              <span>Open #{selectedTag} archive</span>
              <ArrowRight className="size-3.5" />
            </Link>
          ) : null}
        </div>
      ) : showFeaturedSpotlight && gridSource.length > 0 ? (
        <div className="flex items-center justify-between gap-3 border-b border-border/60 pb-3">
          <h2 className="font-heading text-lg font-bold tracking-tight text-foreground sm:text-xl">
            All Articles
          </h2>
          <span className="font-mono text-xs text-muted-foreground">
            {gridSource.length} more{" "}
            {gridSource.length === 1 ? "article" : "articles"}
          </span>
        </div>
      ) : null}

      {/* Article Grid */}
      {paginatedPosts.length > 0 ? (
        <div className="space-y-8">
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {paginatedPosts.map((post) => (
              <BlogCard key={post.slug} post={post} />
            ))}
          </div>

          {/* Pagination */}
          {totalPages > 1 ? (
            <nav
              aria-label="Blog pagination"
              className="flex items-center justify-center gap-2 pt-2"
            >
              {safePage > 1 ? (
                <Link
                  href={buildFilterHref(pathname, {
                    ...filters,
                    page: safePage - 1,
                  })}
                  scroll={false}
                  onClick={() => updateFilters({ page: safePage - 1 })}
                  className={cn(
                    buttonVariants({ variant: "outline", size: "sm" }),
                    "gap-1 rounded-xl font-mono text-xs",
                  )}
                >
                  <ChevronLeft className="size-3.5" />
                  <span>Previous</span>
                </Link>
              ) : (
                <Button
                  type="button"
                  variant="outline"
                  size="sm"
                  disabled
                  className="gap-1 rounded-xl font-mono text-xs"
                >
                  <ChevronLeft className="size-3.5" />
                  <span>Previous</span>
                </Button>
              )}

              <span className="px-3 font-mono text-xs text-muted-foreground">
                Page{" "}
                <span className="font-semibold text-foreground">{safePage}</span>{" "}
                of {totalPages}
              </span>

              {safePage < totalPages ? (
                <Link
                  href={buildFilterHref(pathname, {
                    ...filters,
                    page: safePage + 1,
                  })}
                  scroll={false}
                  onClick={() => updateFilters({ page: safePage + 1 })}
                  className={cn(
                    buttonVariants({ variant: "outline", size: "sm" }),
                    "gap-1 rounded-xl font-mono text-xs",
                  )}
                >
                  <span>Next</span>
                  <ChevronRight className="size-3.5" />
                </Link>
              ) : (
                <Button
                  type="button"
                  variant="outline"
                  size="sm"
                  disabled
                  className="gap-1 rounded-xl font-mono text-xs"
                >
                  <span>Next</span>
                  <ChevronRight className="size-3.5" />
                </Button>
              )}
            </nav>
          ) : null}
        </div>
      ) : !showFeaturedSpotlight ? (
        <div className="flex flex-col items-center justify-center rounded-2xl border border-dashed border-border/80 px-6 py-16 text-center glass-panel">
          <p className="font-heading text-lg font-bold text-foreground">
            No matching articles found
          </p>
          <p className="mt-1 max-w-md text-sm text-muted-foreground">
            Try clearing your search query or switching to another topic tag.
          </p>
          <Button
            type="button"
            variant="outline"
            size="sm"
            onClick={resetFilters}
            className="mt-5 gap-1.5 rounded-xl"
          >
            <RotateCcw className="size-3.5" />
            Show all articles
          </Button>
        </div>
      ) : null}

      {/* Crawlable Topic Archive Links */}
      {tags.length > 0 ? (
        <nav
          aria-label="Blog topic archives"
          className="rounded-2xl border border-border/80 p-5 glass-panel"
        >
          <p className="mb-3 inline-flex items-center gap-1.5 font-mono text-xs font-semibold uppercase tracking-wider text-muted-foreground">
            <Tag className="size-3.5 text-primary" />
            Explore Topic Archives
          </p>
          <div className="flex flex-wrap gap-2">
            {tags.map((entry) => (
              <Link
                key={entry.slug}
                href={`/blog/tags/${entry.slug}`}
                className="rounded-lg border border-border/75 bg-background/50 px-2.5 py-1 font-mono text-xs text-muted-foreground transition-colors hover:border-primary/45 hover:text-primary"
              >
                #{entry.tag} <span className="opacity-65">({entry.count})</span>
              </Link>
            ))}
          </div>
        </nav>
      ) : null}
    </div>
  );
}
