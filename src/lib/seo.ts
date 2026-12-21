import { DEFAULT_AUTHOR_ID } from "@/data/authors";
import { PROFILE } from "@/data/profile";
import { SKILL_GROUPS } from "@/data/skills";
import { SITE_URL } from "@/lib/site-url";
import type { BlogPostDetail, BlogPostSummary } from "@/types/blog";
import type { ProjectItem } from "@/types/portfolio";

export const SITE_IDS = {
  person: `${SITE_URL}/#person`,
  website: `${SITE_URL}/#website`,
  blog: `${SITE_URL}/blog#blog`,
  profilePage: `${SITE_URL}/#profile-page`,
} as const;

export const HOME_SEO = {
  title: `${PROFILE.name} — Next.js, React & Full-Stack Engineer`,
  description:
    "Portfolio & blog of Karim Shabana — Frontend & Full-Stack Software Engineer building scalable apps with React, Next.js, TypeScript, NestJS & Spring Boot.",
} as const;

export const BLOG_INDEX_SEO = {
  title: "Engineering Blog",
  fullTitle: `Engineering Blog | ${PROFILE.name}`,
  description:
    "Production engineering guides by Karim Shabana on Next.js, React 19, TypeScript, NestJS, Spring Boot, PostgreSQL, Redis, and frontend system design.",
} as const;

/**
 * Serializes JSON-LD safely for embedding inside a `<script type="application/ld+json">` tag.
 * Escapes `<` to prevent `</script>` breakout XSS per Next.js 16 JSON-LD guidance.
 */
export function serializeJsonLd(data: unknown): string {
  return JSON.stringify(data).replace(/</g, "\\u003c");
}

function getUniqueSkills(): string[] {
  const seen = new Set<string>();
  const skills: string[] = [];

  for (const group of SKILL_GROUPS) {
    for (const skill of group.skills) {
      if (!seen.has(skill)) {
        seen.add(skill);
        skills.push(skill);
      }
    }
  }

  return skills;
}

export function buildRootJsonLd() {
  const skills = getUniqueSkills();

  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Person",
        "@id": SITE_IDS.person,
        name: PROFILE.name,
        alternateName: PROFILE.handle,
        url: SITE_URL,
        image: {
          "@type": "ImageObject",
          url: PROFILE.avatarUrl,
          caption: `${PROFILE.name} — ${PROFILE.shortRole}`,
        },
        jobTitle: PROFILE.title,
        description: HOME_SEO.description,
        email: `mailto:${PROFILE.email}`,
        telephone: PROFILE.phone,
        worksFor: {
          "@type": "Organization",
          name: PROFILE.currentCompany,
        },
        hasOccupation: {
          "@type": "Occupation",
          name: "Frontend & Full-Stack Software Engineer",
          skills: skills.join(", "),
          occupationLocation: [
            { "@type": "Country", name: "Egypt" },
            { "@type": "Place", name: "Remote Worldwide" },
          ],
        },
        alumniOf: [
          {
            "@type": "EducationalOrganization",
            name: "Information Technology Institute (ITI)",
          },
          {
            "@type": "EducationalOrganization",
            name: "Menoufia University",
          },
        ],
        address: {
          "@type": "PostalAddress",
          addressLocality: "Cairo",
          addressCountry: "EG",
        },
        knowsLanguage: ["English", "Arabic"],
        knowsAbout: skills,
        sameAs: [
          PROFILE.links.github,
          PROFILE.links.linkedin,
          PROFILE.links.devto,
        ],
      },
      {
        "@type": "WebSite",
        "@id": SITE_IDS.website,
        url: SITE_URL,
        name: HOME_SEO.title,
        alternateName: `${PROFILE.name} Portfolio`,
        description: HOME_SEO.description,
        publisher: { "@id": SITE_IDS.person },
        inLanguage: "en-US",
        potentialAction: {
          "@type": "SearchAction",
          target: {
            "@type": "EntryPoint",
            urlTemplate: `${SITE_URL}/blog?q={search_term_string}`,
          },
          "query-input": "required name=search_term_string",
        },
      },
    ],
  };
}

export function buildHomePageJsonLd(
  projects: ProjectItem[],
  latestPosts: BlogPostSummary[],
  lastModifiedIso?: string,
) {
  const featuredProjects = projects.filter((project) => project.featured);

  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "ProfilePage",
        "@id": SITE_IDS.profilePage,
        url: SITE_URL,
        name: HOME_SEO.title,
        description: HOME_SEO.description,
        isPartOf: { "@id": SITE_IDS.website },
        mainEntity: { "@id": SITE_IDS.person },
        inLanguage: "en-US",
        ...(lastModifiedIso ? { dateModified: lastModifiedIso } : {}),
      },
      {
        "@type": "ItemList",
        "@id": `${SITE_URL}/#featured-projects`,
        name: `${PROFILE.name} — Featured Software Projects`,
        numberOfItems: featuredProjects.length,
        itemListElement: featuredProjects.map((project, index) => ({
          "@type": "ListItem",
          position: index + 1,
          item: {
            "@type": "SoftwareApplication",
            name: project.title,
            description: project.summary,
            applicationCategory: "WebApplication",
            operatingSystem: "Web",
            ...(project.liveUrl || project.githubUrl
              ? { url: project.liveUrl ?? project.githubUrl }
              : {}),
            ...(project.githubUrl ? { codeRepository: project.githubUrl } : {}),
            keywords: project.stack.join(", "),
            author: { "@id": SITE_IDS.person },
          },
        })),
      },
      ...(latestPosts.length > 0
        ? [
            {
              "@type": "ItemList",
              "@id": `${SITE_URL}/#featured-writing`,
              name: `${PROFILE.name} — Featured Engineering Articles`,
              numberOfItems: latestPosts.length,
              itemListElement: latestPosts.map((post, index) => ({
                "@type": "ListItem",
                position: index + 1,
                url: `${SITE_URL}/blog/${post.slug}`,
                name: post.title,
              })),
            },
          ]
        : []),
    ],
  };
}

export function buildBlogIndexJsonLd(posts: BlogPostSummary[]) {
  const blogUrl = `${SITE_URL}/blog`;

  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "CollectionPage",
        "@id": `${blogUrl}#webpage`,
        url: blogUrl,
        name: BLOG_INDEX_SEO.fullTitle,
        description: BLOG_INDEX_SEO.description,
        isPartOf: { "@id": SITE_IDS.website },
        mainEntity: { "@id": SITE_IDS.blog },
        inLanguage: "en-US",
      },
      {
        "@type": "Blog",
        "@id": SITE_IDS.blog,
        url: blogUrl,
        name: `${PROFILE.name} — Engineering Blog`,
        description: BLOG_INDEX_SEO.description,
        author: { "@id": SITE_IDS.person },
        publisher: { "@id": SITE_IDS.person },
        inLanguage: "en-US",
        blogPost: posts.map((post) => ({
          "@type": "BlogPosting",
          "@id": `${SITE_URL}/blog/${post.slug}#article`,
          headline: post.title,
          url: `${SITE_URL}/blog/${post.slug}`,
          datePublished: `${post.publishedAt}T00:00:00Z`,
          dateModified: `${post.updatedAt ?? post.publishedAt}T00:00:00Z`,
        })),
      },
      {
        "@type": "ItemList",
        "@id": `${blogUrl}#articles`,
        name: "Engineering Articles",
        numberOfItems: posts.length,
        itemListElement: posts.map((post, index) => ({
          "@type": "ListItem",
          position: index + 1,
          url: `${SITE_URL}/blog/${post.slug}`,
          name: post.title,
        })),
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          {
            "@type": "ListItem",
            position: 1,
            name: "Home",
            item: SITE_URL,
          },
          {
            "@type": "ListItem",
            position: 2,
            name: "Blog",
            item: blogUrl,
          },
        ],
      },
    ],
  };
}

export function buildBlogPostJsonLd(post: BlogPostDetail) {
  const pageUrl = `${SITE_URL}/blog/${post.slug}`;
  const canonicalUrl = post.canonicalUrl ?? pageUrl;
  const ogImageUrl = `${pageUrl}/opengraph-image`;
  const coverImageUrl = post.coverImage ? `${SITE_URL}${post.coverImage}` : null;
  const images = coverImageUrl ? [coverImageUrl, ogImageUrl] : [ogImageUrl];

  const authorNode =
    post.author.id === DEFAULT_AUTHOR_ID
      ? { "@id": SITE_IDS.person }
      : {
          "@type": "Person",
          name: post.author.name,
          url: post.author.url ?? SITE_URL,
        };

  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "BlogPosting",
        "@id": `${pageUrl}#article`,
        headline: post.title,
        ...(post.seoTitle && post.seoTitle !== post.title
          ? { alternativeHeadline: post.seoTitle }
          : {}),
        description: post.seoDescription ?? post.description,
        datePublished: `${post.publishedAt}T00:00:00Z`,
        dateModified: `${post.updatedAt ?? post.publishedAt}T00:00:00Z`,
        author: authorNode,
        publisher: { "@id": SITE_IDS.person },
        isPartOf: { "@id": SITE_IDS.blog },
        mainEntityOfPage: {
          "@type": "WebPage",
          "@id": canonicalUrl,
        },
        url: canonicalUrl,
        image: images,
        thumbnailUrl: coverImageUrl ?? ogImageUrl,
        keywords: post.tags.join(", "),
        about: post.tags.map((tag) => ({
          "@type": "Thing",
          name: tag,
        })),
        articleSection: post.category,
        wordCount: post.wordCount,
        timeRequired: `PT${post.readingMinutes}M`,
        inLanguage: "en-US",
        isAccessibleForFree: true,
        ...(post.references && post.references.length > 0
          ? {
              citation: post.references.map((ref) => ({
                "@type": "CreativeWork",
                name: ref.title,
                url: ref.url,
              })),
            }
          : {}),
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          {
            "@type": "ListItem",
            position: 1,
            name: "Home",
            item: SITE_URL,
          },
          {
            "@type": "ListItem",
            position: 2,
            name: "Blog",
            item: `${SITE_URL}/blog`,
          },
          {
            "@type": "ListItem",
            position: 3,
            name: post.category,
            item: `${SITE_URL}/blog?category=${encodeURIComponent(post.category)}`,
          },
          {
            "@type": "ListItem",
            position: 4,
            name: post.title,
            item: pageUrl,
          },
        ],
      },
    ],
  };
}

export function buildTagArchiveJsonLd(
  tag: string,
  tagSlug: string,
  posts: BlogPostSummary[],
) {
  const tagUrl = `${SITE_URL}/blog/tags/${tagSlug}`;

  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "CollectionPage",
        "@id": `${tagUrl}#webpage`,
        url: tagUrl,
        name: `#${tag} Articles | ${PROFILE.name}`,
        description: `Engineering articles tagged #${tag} by ${PROFILE.name} (${posts.length} ${posts.length === 1 ? "article" : "articles"}).`,
        isPartOf: { "@id": SITE_IDS.blog },
        inLanguage: "en-US",
      },
      {
        "@type": "ItemList",
        "@id": `${tagUrl}#articles`,
        name: `#${tag} Engineering Articles`,
        numberOfItems: posts.length,
        itemListElement: posts.map((post, index) => ({
          "@type": "ListItem",
          position: index + 1,
          url: `${SITE_URL}/blog/${post.slug}`,
          name: post.title,
        })),
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          {
            "@type": "ListItem",
            position: 1,
            name: "Home",
            item: SITE_URL,
          },
          {
            "@type": "ListItem",
            position: 2,
            name: "Blog",
            item: `${SITE_URL}/blog`,
          },
          {
            "@type": "ListItem",
            position: 3,
            name: `#${tag}`,
            item: tagUrl,
          },
        ],
      },
    ],
  };
}

export function buildResumeJsonLd() {
  const resumeUrl = `${SITE_URL}/resume`;

  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "ProfilePage",
        "@id": `${resumeUrl}#webpage`,
        url: resumeUrl,
        name: `${PROFILE.name} — Resume`,
        description: `ATS-friendly Resume for ${PROFILE.name} — ${PROFILE.title}.`,
        isPartOf: { "@id": SITE_IDS.website },
        mainEntity: { "@id": SITE_IDS.person },
        inLanguage: "en-US",
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          {
            "@type": "ListItem",
            position: 1,
            name: "Home",
            item: SITE_URL,
          },
          {
            "@type": "ListItem",
            position: 2,
            name: "Resume",
            item: resumeUrl,
          },
        ],
      },
    ],
  };
}
