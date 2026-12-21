import { cacheLife } from "next/cache";
import fs from "node:fs/promises";
import path from "node:path";
import matter from "gray-matter";
import GithubSlugger from "github-slugger";
import readingTime from "reading-time";
import { z } from "zod";

import { AUTHORS, DEFAULT_AUTHOR_ID, getAuthorById } from "@/data/authors";
import {
  BLOG_CATEGORIES,
  type BlogCategoryCount,
  type BlogCommandItem,
  type BlogHeading,
  type BlogPostDetail,
  type BlogPostSummary,
  type BlogSeriesEntry,
  type BlogTagCount,
} from "@/types/blog";
import { tagToSlug } from "@/lib/blog-format";

const BLOG_CONTENT_DIR = path.join(process.cwd(), "src", "content", "blog");

const ISO_DATE_REGEX = /^\d{4}-\d{2}-\d{2}$/;

const blogReferenceSchema = z.object({
  title: z.string().trim().min(2, "Reference title is required"),
  url: z.string().trim().url("Reference url must be a valid URL"),
  source: z.string().trim().min(1).optional(),
  description: z.string().trim().min(3).optional(),
});

const blogFrontmatterSchema = z.object({
  title: z.string().trim().min(3, "Title must be at least 3 characters"),
  seoTitle: z
    .string()
    .trim()
    .min(10, "seoTitle must be at least 10 characters")
    .max(65, "seoTitle must be at most 65 characters")
    .optional(),
  description: z
    .string()
    .trim()
    .min(10, "Description must be at least 10 characters"),
  seoDescription: z
    .string()
    .trim()
    .min(50, "seoDescription must be at least 50 characters")
    .max(160, "seoDescription must be at most 160 characters")
    .optional(),
  publishedAt: z
    .string()
    .trim()
    .regex(ISO_DATE_REGEX, "publishedAt must be YYYY-MM-DD"),
  updatedAt: z
    .string()
    .trim()
    .regex(ISO_DATE_REGEX, "updatedAt must be YYYY-MM-DD")
    .optional(),
  category: z.enum(BLOG_CATEGORIES),
  tags: z.array(z.string().trim().min(1)).min(1, "At least one tag is required"),
  featured: z.boolean().default(false),
  draft: z.boolean().default(false),
  coverGradient: z
    .enum(["indigo", "cyan", "aurora", "emerald"])
    .default("indigo"),
  coverImage: z
    .string()
    .trim()
    .regex(
      /^\/[\w\-./]+\.(png|jpe?g|webp|avif|svg)$/i,
      "coverImage must be an absolute /public path to an image file",
    )
    .optional(),
  coverAlt: z.string().trim().min(3).optional(),
  series: z
    .object({
      name: z.string().trim().min(1),
      order: z.number().int().positive(),
    })
    .optional(),
  canonicalUrl: z.string().url().optional(),
  author: z
    .string()
    .trim()
    .min(1)
    .default(DEFAULT_AUTHOR_ID)
    .refine((id) => Boolean(AUTHORS[id]), {
      message: "Unknown author ID in frontmatter",
    }),
  references: z.array(blogReferenceSchema).optional(),
});

interface ParsedBlogFile {
  summary: BlogPostSummary;
  headings: BlogHeading[];
}

function cleanHeadingText(raw: string): string {
  return raw
    .replace(/\[([^\]]+)\]\([^)]+\)/g, "$1")
    .replace(/`([^`]+)`/g, "$1")
    .replace(/\*\*([^*]+)\*\*/g, "$1")
    .replace(/__([^_]+)__/g, "$1")
    .replace(/\*([^*]+)\*/g, "$1")
    .replace(/_([^_]+)_/g, "$1")
    .replace(/<[^>]+>/g, "")
    .trim();
}

function extractHeadings(markdown: string): BlogHeading[] {
  const slugger = new GithubSlugger();
  const headings: BlogHeading[] = [];
  const lines = markdown.split(/\r?\n/);

  let inFence = false;
  let fenceChar = "";

  for (const line of lines) {
    const trimmed = line.trim();
    const fenceMatch = /^(```+|~~~+)/.exec(trimmed);
    if (fenceMatch) {
      const marker = fenceMatch[1][0];
      if (!inFence) {
        inFence = true;
        fenceChar = marker;
      } else if (fenceChar === marker) {
        inFence = false;
        fenceChar = "";
      }
      continue;
    }

    if (inFence) continue;

    const match = /^(#{2,3})\s+(.+?)\s*#*$/.exec(trimmed);
    if (!match) continue;

    const level = match[1].length as 2 | 3;
    const text = cleanHeadingText(match[2]);
    if (!text) continue;

    headings.push({
      id: slugger.slug(text),
      text,
      level,
    });
  }

  return headings;
}

async function readAndParsePostFile(fileName: string): Promise<ParsedBlogFile> {
  const slug = fileName.replace(/\.mdx$/i, "");
  const fullPath = path.join(BLOG_CONTENT_DIR, fileName);
  const raw = await fs.readFile(fullPath, "utf8");
  const { data, content } = matter(raw);

  const parsed = blogFrontmatterSchema.safeParse(data);
  if (!parsed.success) {
    const details = parsed.error.issues
      .map((issue) => `${issue.path.join(".")}: ${issue.message}`)
      .join("; ");
    throw new Error(`Invalid frontmatter in "${fileName}": ${details}`);
  }

  // Strip MDX component tags (e.g. <Callout type="tip">) and ESM lines so
  // attribute noise doesn't inflate word counts / reading time.
  const proseOnly = content
    .replace(/^(import|export)\s.*$/gm, " ")
    .replace(/<\/?[A-Z][\w.]*(?:\s[^<>]*?)?\/?>/g, " ");
  const stats = readingTime(proseOnly);
  const readingMinutes = Math.max(1, Math.round(stats.minutes));

  return {
    summary: {
      slug,
      ...parsed.data,
      author: getAuthorById(parsed.data.author),
      readingTime: `${readingMinutes} min read`,
      readingMinutes,
      wordCount: stats.words,
    },
    headings: extractHeadings(content),
  };
}

async function loadAllParsedPosts(includeDrafts: boolean): Promise<ParsedBlogFile[]> {
  "use cache";
  cacheLife("max");

  let entries: string[];
  try {
    entries = await fs.readdir(BLOG_CONTENT_DIR);
  } catch {
    return [];
  }

  const mdxFiles = entries.filter((name) => name.endsWith(".mdx"));
  const parsed = await Promise.all(mdxFiles.map(readAndParsePostFile));

  const isProd = process.env.NODE_ENV === "production";

  return parsed
    .filter((entry) => includeDrafts || !isProd || !entry.summary.draft)
    .sort((a, b) => {
      const dateCompare = b.summary.publishedAt.localeCompare(
        a.summary.publishedAt,
      );
      if (dateCompare !== 0) return dateCompare;
      return a.summary.slug.localeCompare(b.summary.slug);
    });
}

export async function getAllPosts(options?: {
  includeDrafts?: boolean;
}): Promise<BlogPostSummary[]> {
  "use cache";
  cacheLife("max");

  const includeDrafts = options?.includeDrafts ?? false;
  const posts = await loadAllParsedPosts(includeDrafts);
  return posts.map((entry) => entry.summary);
}

export async function getAllPostSlugs(): Promise<string[]> {
  "use cache";
  cacheLife("max");

  const posts = await getAllPosts();
  return posts.map((post) => post.slug);
}

export async function getPostBySlug(
  slug: string,
): Promise<BlogPostDetail | null> {
  "use cache";
  cacheLife("max");

  const posts = await loadAllParsedPosts(false);
  const match = posts.find((entry) => entry.summary.slug === slug);
  if (!match) return null;

  return {
    ...match.summary,
    headings: match.headings,
  };
}

export async function getAdjacentPosts(slug: string): Promise<{
  prev: BlogPostSummary | null;
  next: BlogPostSummary | null;
}> {
  "use cache";
  cacheLife("max");

  const posts = await getAllPosts();
  const index = posts.findIndex((post) => post.slug === slug);
  if (index === -1) {
    return { prev: null, next: null };
  }

  // Posts are sorted newest -> oldest:
  // "prev" = older post (index + 1), "next" = newer post (index - 1)
  return {
    prev: index + 1 < posts.length ? posts[index + 1] : null,
    next: index - 1 >= 0 ? posts[index - 1] : null,
  };
}

export async function getRelatedPosts(
  slug: string,
  limit = 3,
): Promise<BlogPostSummary[]> {
  "use cache";
  cacheLife("max");

  const posts = await getAllPosts();
  const current = posts.find((post) => post.slug === slug);
  if (!current) return [];

  const currentTags = new Set(current.tags.map((tag) => tag.toLowerCase()));

  return posts
    .filter((candidate) => candidate.slug !== slug)
    .map((candidate) => {
      let score = candidate.category === current.category ? 1 : 0;
      for (const tag of candidate.tags) {
        if (currentTags.has(tag.toLowerCase())) {
          score += 2;
        }
      }
      return { candidate, score };
    })
    .sort((a, b) => {
      if (b.score !== a.score) return b.score - a.score;
      return b.candidate.publishedAt.localeCompare(a.candidate.publishedAt);
    })
    .slice(0, limit)
    .map((item) => item.candidate);
}

export async function getAllTags(): Promise<BlogTagCount[]> {
  "use cache";
  cacheLife("max");

  const posts = await getAllPosts();
  const counts = new Map<string, number>();

  for (const post of posts) {
    for (const tag of post.tags) {
      counts.set(tag, (counts.get(tag) ?? 0) + 1);
    }
  }

  return [...counts.entries()]
    .map(([tag, count]) => ({ tag, slug: tagToSlug(tag), count }))
    .sort((a, b) => {
      if (b.count !== a.count) return b.count - a.count;
      return a.tag.localeCompare(b.tag);
    });
}

export async function getPostsByTagSlug(tagSlug: string): Promise<{
  tag: string;
  posts: BlogPostSummary[];
} | null> {
  "use cache";
  cacheLife("max");

  const posts = await getAllPosts();
  const matching = posts.filter((post) =>
    post.tags.some((tag) => tagToSlug(tag) === tagSlug),
  );
  if (matching.length === 0) return null;

  const tag =
    matching[0].tags.find((candidate) => tagToSlug(candidate) === tagSlug) ??
    tagSlug;

  return { tag, posts: matching };
}

export async function getSeriesEntries(
  seriesName: string,
): Promise<BlogSeriesEntry[]> {
  "use cache";
  cacheLife("max");

  const posts = await getAllPosts();
  return posts
    .filter((post) => post.series?.name === seriesName)
    .map((post) => ({
      slug: post.slug,
      title: post.title,
      order: post.series?.order ?? 0,
    }))
    .sort((a, b) => a.order - b.order);
}

export async function getAllCategories(): Promise<BlogCategoryCount[]> {
  "use cache";
  cacheLife("max");

  const posts = await getAllPosts();
  const counts = new Map<BlogCategoryCount["category"], number>();

  for (const post of posts) {
    counts.set(post.category, (counts.get(post.category) ?? 0) + 1);
  }

  return [...counts.entries()]
    .map(([category, count]) => ({ category, count }))
    .sort((a, b) => b.count - a.count);
}

export async function getBlogCommandItems(): Promise<BlogCommandItem[]> {
  "use cache";
  cacheLife("max");

  const posts = await getAllPosts();
  return posts.map(({ slug, title, category, tags, readingTime: rt }) => ({
    slug,
    title,
    category,
    tags,
    readingTime: rt,
  }));
}
