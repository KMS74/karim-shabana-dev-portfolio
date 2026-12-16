import type { Metadata } from "next";

import { getAllPosts, getAllTags } from "@/lib/blog";
import { getPortfolioGitHubData } from "@/lib/github";
import { buildHomePageJsonLd, HOME_SEO, serializeJsonLd } from "@/lib/seo";
import { HeroSection } from "@/components/sections/hero-section";
import { AboutBento } from "@/components/sections/about-bento";
import { ProjectsSection } from "@/components/sections/projects-section";
import { ExperienceSection } from "@/components/sections/experience-section";
import { SkillsSection } from "@/components/sections/skills-section";
import { LatestPostsSection } from "@/components/sections/latest-posts-section";
import { EngagementSection } from "@/components/sections/engagement-section";
import { ContactSection } from "@/components/sections/contact-section";

export const metadata: Metadata = {
  title: {
    absolute: HOME_SEO.title,
  },
  description: HOME_SEO.description,
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    title: HOME_SEO.title,
    description: HOME_SEO.description,
    url: "/",
  },
  twitter: {
    card: "summary_large_image",
    title: HOME_SEO.title,
    description: HOME_SEO.description,
  },
};

export default async function HomePage() {
  const [{ stats, projects, recentRepos }, allPosts, allTags] = await Promise.all([
    getPortfolioGitHubData(),
    getAllPosts(),
    getAllTags(),
  ]);

  const leadFeatured = allPosts.find((post) => post.featured) ?? allPosts[0];
  const latestPosts = leadFeatured
    ? [
        leadFeatured,
        ...allPosts.filter((p) => p.slug !== leadFeatured.slug).slice(0, 3),
      ]
    : [];

  const latestDate = allPosts.reduce<string | undefined>((latest, post) => {
    const candidate = post.updatedAt ?? post.publishedAt;
    return !latest || candidate > latest ? candidate : latest;
  }, undefined);

  const homeJsonLd = buildHomePageJsonLd(
    projects,
    latestPosts,
    latestDate ? `${latestDate}T00:00:00Z` : undefined,
  );

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: serializeJsonLd(homeJsonLd) }}
      />
      <HeroSection stats={stats} />
      <AboutBento stats={stats} />
      <ProjectsSection projects={projects} recentRepos={recentRepos} />
      <ExperienceSection />
      <SkillsSection />
      <LatestPostsSection
        posts={latestPosts}
        totalCount={allPosts.length}
        topTags={allTags.slice(0, 8)}
      />
      <EngagementSection />
      <ContactSection />
    </>
  );
}
