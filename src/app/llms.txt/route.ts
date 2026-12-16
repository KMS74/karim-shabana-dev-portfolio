import { cacheLife } from "next/cache";

import { EXPERIENCES } from "@/data/experience";
import { PROFILE } from "@/data/profile";
import { CURATED_PROJECTS } from "@/data/projects";
import { SKILL_GROUPS } from "@/data/skills";
import { getAllPosts, getAllTags } from "@/lib/blog";
import { HOME_SEO } from "@/lib/seo";
import { SITE_URL } from "@/lib/site-url";

async function buildLlmsTxt(): Promise<string> {
  "use cache";
  cacheLife("hours");

  const [posts, tags] = await Promise.all([getAllPosts(), getAllTags()]);

  const lines: string[] = [
    `# ${PROFILE.name} — ${PROFILE.title}`,
    "",
    `> ${HOME_SEO.description}`,
    "",
    `- Website: ${SITE_URL}`,
    `- Location: ${PROFILE.location} (${PROFILE.timezone})`,
    `- Availability: ${PROFILE.availability}`,
    `- Current Role: Frontend Developer at ${PROFILE.currentCompany}`,
    `- Education: ${PROFILE.education}`,
    `- Contact: ${PROFILE.email}`,
    `- GitHub: ${PROFILE.links.github}`,
    `- LinkedIn: ${PROFILE.links.linkedin}`,
    `- Dev.to: ${PROFILE.links.devto}`,
    "",
    "## Core Pages",
    "",
    `- [Home & Portfolio](${SITE_URL}/): Overview, featured projects, experience, skills, and latest engineering articles.`,
    `- [Engineering Blog](${SITE_URL}/blog): ${posts.length} in-depth technical articles on Next.js, React, TypeScript, NestJS, Spring Boot, PostgreSQL, and system design.`,
    `- [Resume / CV](${SITE_URL}/resume): ATS-friendly resume with work experience, selected projects, skills, and education.`,
    `- [RSS Feed](${SITE_URL}/feed.xml): Full RSS 2.0 feed of published engineering blog posts.`,
    `- [XML Sitemap](${SITE_URL}/sitemap.xml): Complete search engine sitemap with image metadata.`,
    "",
    "## Technical Skills",
    "",
    ...SKILL_GROUPS.map(
      (group) => `- **${group.title}**: ${group.skills.join(", ")}`,
    ),
    "",
    "## Work Experience",
    "",
    ...EXPERIENCES.map(
      (exp) =>
        `- **${exp.role} at ${exp.company}** (${exp.period}, ${exp.location}): ${exp.highlights.join(" ")}`,
    ),
    "",
    "## Featured Projects",
    "",
    ...CURATED_PROJECTS.map((project) => {
      const link = project.liveUrl ?? project.githubUrl ?? `${SITE_URL}/#projects`;
      const metric = project.impactMetric ? ` (${project.impactMetric})` : "";
      return `- [${project.title}](${link})${metric}: ${project.summary} Stack: ${project.stack.join(", ")}.`;
    }),
    "",
    `## Engineering Blog (${posts.length} Articles)`,
    "",
    ...posts.map((post) => {
      const url = `${SITE_URL}/blog/${post.slug}`;
      const summary = post.seoDescription ?? post.description;
      return `- [${post.title}](${url}) (${post.publishedAt}, ${post.category}, ${post.readingTime}): ${summary}`;
    }),
    "",
    "## Topic Archives",
    "",
    ...tags.map(
      (entry) =>
        `- [#${entry.tag}](${SITE_URL}/blog/tags/${entry.slug}) (${entry.count} ${entry.count === 1 ? "article" : "articles"})`,
    ),
    "",
  ];

  return lines.join("\n");
}

export async function GET() {
  const body = await buildLlmsTxt();

  return new Response(body, {
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
      "Cache-Control": "public, s-maxage=3600, stale-while-revalidate=86400",
    },
  });
}
