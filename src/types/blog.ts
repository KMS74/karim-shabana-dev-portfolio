export const BLOG_CATEGORIES = [
  "Frontend",
  "Backend",
  "Full-Stack",
  "Engineering",
  "Architecture",
] as const;

export type BlogCategory = (typeof BLOG_CATEGORIES)[number];

export type BlogCoverGradient = "indigo" | "cyan" | "aurora" | "emerald";

export interface BlogHeading {
  id: string;
  text: string;
  level: 2 | 3;
}

export interface BlogSeries {
  name: string;
  order: number;
}

export interface BlogPostFrontmatter {
  title: string;
  description: string;
  publishedAt: string;
  updatedAt?: string;
  category: BlogCategory;
  tags: string[];
  featured: boolean;
  draft: boolean;
  coverGradient: BlogCoverGradient;
  /** Optional cover image path relative to /public, e.g. "/blog/covers/my-post.jpg" */
  coverImage?: string;
  /** Accessible description of the cover image */
  coverAlt?: string;
  series?: BlogSeries;
  canonicalUrl?: string;
}

export interface BlogPostSummary extends BlogPostFrontmatter {
  slug: string;
  readingTime: string;
  readingMinutes: number;
  wordCount: number;
}

export interface BlogPostDetail extends BlogPostSummary {
  headings: BlogHeading[];
}

export interface BlogTagCount {
  tag: string;
  slug: string;
  count: number;
}

export interface BlogSeriesEntry {
  slug: string;
  title: string;
  order: number;
}

export interface BlogCategoryCount {
  category: BlogCategory;
  count: number;
}

export interface BlogCommandItem {
  slug: string;
  title: string;
  category: BlogCategory;
  tags: string[];
  readingTime: string;
}
