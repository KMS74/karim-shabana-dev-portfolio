import { getPortfolioGitHubData } from "@/lib/github";
import { HeroSection } from "@/components/sections/hero-section";
import { AboutBento } from "@/components/sections/about-bento";
import { ProjectsSection } from "@/components/sections/projects-section";
import { SkillsSection } from "@/components/sections/skills-section";
import { ExperienceSection } from "@/components/sections/experience-section";
import { ServicesSection } from "@/components/sections/services-section";
import { EngagementSection } from "@/components/sections/engagement-section";
import { ContactSection } from "@/components/sections/contact-section";

export default async function HomePage() {
  const { stats, projects, recentRepos } = await getPortfolioGitHubData();

  return (
    <>
      <HeroSection stats={stats} />
      <AboutBento stats={stats} />
      <ProjectsSection projects={projects} recentRepos={recentRepos} />
      <SkillsSection />
      <ExperienceSection />
      <ServicesSection />
      <EngagementSection />
      <ContactSection />
    </>
  );
}
