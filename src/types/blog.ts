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

export interface BlogReference {
  title: string;
  url: string;
  /** Optional short domain or publisher label, e.g. "react.dev", "MDN", "RFC 9457" */
  source?: string;
  /** Optional one-line context explaining why the link is relevant */
  description?: string;
}

export interface BlogAuthorSocial {
  key: "github" | "linkedin" | "devto";
  label: string;
  href: string;
}

export interface BlogAuthor {
  id: string;
  name: string;
  monogram: string;
  role: string;
  bio: string;
  avatarUrl: string;
  location?: string;
  availability?: string;
  url?: string;
  socials?: BlogAuthorSocial[];
}

export interface BlogPostFrontmatter {
  title: string;
  /** Optional concise title (<~44 chars before template suffix) for Google SERP `<title>` */
  seoTitle?: string;
  description: string;
  /** Optional SERP-sized meta description (130–160 chars) for `<meta name="description">` */
  seoDescription?: string;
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
  /** Optional author ID from src/data/authors.ts (defaults to "karim") */
  author?: string;
  /** Optional external references / further reading links */
  references?: BlogReference[];
}

export interface BlogPostSummary extends Omit<BlogPostFrontmatter, "author"> {
  slug: string;
  author: BlogAuthor;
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
