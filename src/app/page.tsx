import { getAllPosts } from "@/lib/blog";
import { getPortfolioGitHubData } from "@/lib/github";
import { HeroSection } from "@/components/sections/hero-section";
import { AboutBento } from "@/components/sections/about-bento";
import { ProjectsSection } from "@/components/sections/projects-section";
import { ExperienceSection } from "@/components/sections/experience-section";
import { SkillsSection } from "@/components/sections/skills-section";
import { LatestPostsSection } from "@/components/sections/latest-posts-section";
import { EngagementSection } from "@/components/sections/engagement-section";
import { ContactSection } from "@/components/sections/contact-section";

export default async function HomePage() {
  const [{ stats, projects, recentRepos }, allPosts] = await Promise.all([
    getPortfolioGitHubData(),
    getAllPosts(),
  ]);

  const leadFeatured = allPosts.find((post) => post.featured) ?? allPosts[0];
  const latestPosts = leadFeatured
    ? [
        leadFeatured,
        ...allPosts.filter((p) => p.slug !== leadFeatured.slug).slice(0, 3),
      ]
    : [];

  return (
    <>
      <HeroSection stats={stats} />
      <AboutBento stats={stats} />
      <ProjectsSection projects={projects} recentRepos={recentRepos} />
      <ExperienceSection />
      <SkillsSection />
      <LatestPostsSection posts={latestPosts} totalCount={allPosts.length} />
      <EngagementSection />
      <ContactSection />
    </>
  );
}
