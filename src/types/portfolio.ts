export type ProjectCategory = "all" | "fullstack" | "frontend" | "backend" | "ai";

export type ContactInquiryType = "remote" | "relocation" | "freelance" | "general";

export interface EngagementTrack {
  id: Exclude<ContactInquiryType, "general">;
  badge: string;
  title: string;
  subtitle: string;
  availability: string;
  highlights: string[];
  ctaLabel: string;
  whatsappMessage: string;
  accent: "primary" | "cyan" | "emerald";
}

export interface ServiceItem {
  id: string;
  title: string;
  tag: string;
  audience: "freelance" | "work" | "both";
  defaultInquiry: ContactInquiryType;
  summary: string;
  deliverables: string[];
  iconName: "rocket" | "layout" | "server" | "shield" | "sparkles" | "gauge";
  whatsappMessage: string;
}

export interface SocialLink {
  key: "github" | "linkedin" | "devto";
  label: string;
  handle: string;
  href: string;
}

export interface SocialLinks {
  github: string;
  linkedin: string;
  devto: string;
}

export interface ProfileConfig {
  name: string;
  monogram: string;
  handle: string;
  title: string;
  shortRole: string;
  headline: string;
  bio: string;
  quote: string;
  location: string;
  timezone: string;
  email: string;
  phone: string;
  phoneHref: string;
  whatsappNumber: string;
  whatsappUrl: string;
  avatarUrl: string;
  availability: string;
  noticePeriod: string;
  relocationRegions: string[];
  languages: string[];
  currentCompany: string;
  links: SocialLinks;
  socials: SocialLink[];
}

export interface ProjectItem {
  id: string;
  repoName?: string;
  title: string;
  tagline: string;
  summary: string;
  category: Exclude<ProjectCategory, "all">;
  featured: boolean;
  stack: string[];
  highlights: string[];
  githubUrl?: string;
  secondaryRepoUrl?: string;
  secondaryRepoLabel?: string;
  liveUrl?: string;
  secondaryLiveUrl?: string;
  secondaryLiveLabel?: string;
  impactMetric?: string;
  isPrivateProduction?: boolean;
  stars: number;
  language?: string;
  updatedAt?: string;
  role: string;
}

export interface SkillGroup {
  id: string;
  title: string;
  subtitle: string;
  iconName: "layout" | "server" | "database" | "sparkles";
  accentLabel: string;
  skills: string[];
}

export interface ExperienceItem {
  id: string;
  role: string;
  company: string;
  employmentType: string;
  period: string;
  duration: string;
  location: string;
  current?: boolean;
  summary: string;
  highlights: string[];
  skills: string[];
}

export interface EducationItem {
  id: string;
  institution: string;
  degree: string;
  field: string;
  period: string;
  credential?: string;
  highlights: string[];
}

export interface LanguageShare {
  name: string;
  count: number;
  percentage: number;
}

export interface GitHubStats {
  publicRepos: number;
  followers: number;
  totalStars: number;
  memberSince: string;
  topLanguages: LanguageShare[];
  isLive: boolean;
}

export interface GitHubRepoSummary {
  name: string;
  description: string;
  htmlUrl: string;
  homepage?: string;
  language?: string;
  stars: number;
  updatedAt: string;
  topics: string[];
}

export interface PortfolioGitHubData {
  stats: GitHubStats;
  projects: ProjectItem[];
  recentRepos: GitHubRepoSummary[];
}
