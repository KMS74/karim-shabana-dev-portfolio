import { cacheLife } from "next/cache";
import { CURATED_PROJECTS } from "@/data/projects";
import type {
  GitHubRepoSummary,
  GitHubStats,
  LanguageShare,
  PortfolioGitHubData,
  ProjectItem,
} from "@/types/portfolio";

interface GitHubUserResponse {
  public_repos: number;
  followers: number;
  created_at: string;
}

interface GitHubRepoResponse {
  name: string;
  description: string | null;
  html_url: string;
  homepage: string | null;
  language: string | null;
  stargazers_count: number;
  fork: boolean;
  topics?: string[];
  updated_at: string;
}

const FALLBACK_STATS: GitHubStats = {
  publicRepos: 169,
  followers: 18,
  totalStars: 35,
  memberSince: "2019",
  isLive: false,
  topLanguages: [
    { name: "TypeScript", count: 42, percentage: 41 },
    { name: "JavaScript", count: 34, percentage: 33 },
    { name: "Java", count: 10, percentage: 10 },
    { name: "CSS / SCSS", count: 10, percentage: 10 },
    { name: "Vue", count: 6, percentage: 6 },
  ],
};

function buildHeaders(): HeadersInit {
  const headers: Record<string, string> = {
    Accept: "application/vnd.github+json",
    "User-Agent": "karim-shabana-portfolio",
  };

  if (process.env.GITHUB_TOKEN) {
    headers.Authorization = `Bearer ${process.env.GITHUB_TOKEN}`;
  }

  return headers;
}

function computeTopLanguages(repos: GitHubRepoResponse[]): LanguageShare[] {
  const counts = new Map<string, number>();

  for (const repo of repos) {
    if (repo.fork || !repo.language) continue;
    counts.set(repo.language, (counts.get(repo.language) ?? 0) + 1);
  }

  const sorted = [...counts.entries()]
    .sort((a, b) => b[1] - a[1])
    .slice(0, 5);

  const total = sorted.reduce((acc, [, count]) => acc + count, 0) || 1;

  return sorted.map(([name, count]) => ({
    name,
    count,
    percentage: Math.max(4, Math.round((count / total) * 100)),
  }));
}

export async function getPortfolioGitHubData(): Promise<PortfolioGitHubData> {
  "use cache";
  cacheLife("hours");

  try {
    const headers = buildHeaders();
    const [userRes, reposRes] = await Promise.all([
      fetch("https://api.github.com/users/KMS74", {
        headers,
        signal: AbortSignal.timeout(5000),
      }),
      fetch("https://api.github.com/users/KMS74/repos?per_page=100&sort=updated", {
        headers,
        signal: AbortSignal.timeout(5000),
      }),
    ]);

    if (!userRes.ok || !reposRes.ok) {
      return {
        stats: FALLBACK_STATS,
        projects: CURATED_PROJECTS,
        recentRepos: [],
      };
    }

    const user = (await userRes.json()) as GitHubUserResponse;
    const repos = (await reposRes.json()) as GitHubRepoResponse[];

    const repoMap = new Map<string, GitHubRepoResponse>();
    let totalStars = 0;

    for (const repo of repos) {
      repoMap.set(repo.name.toLowerCase(), repo);
      if (!repo.fork) {
        totalStars += repo.stargazers_count;
      }
    }

    const curatedSlugs = new Set(
      CURATED_PROJECTS.flatMap((project) =>
        project.repoName ? [project.repoName.toLowerCase()] : [],
      ),
    );

    const enrichedProjects: ProjectItem[] = CURATED_PROJECTS.map((project) => {
      if (!project.repoName) return project;
      const live = repoMap.get(project.repoName.toLowerCase());
      if (!live) return project;

      return {
        ...project,
        stars: Math.max(project.stars, live.stargazers_count),
        language: live.language ?? project.language,
        updatedAt: live.updated_at,
        liveUrl:
          project.liveUrl ||
          (live.homepage && live.homepage.startsWith("http")
            ? live.homepage
            : undefined),
      };
    });

    const recentRepos: GitHubRepoSummary[] = repos
      .filter(
        (repo) =>
          !repo.fork &&
          Boolean(repo.description) &&
          !curatedSlugs.has(repo.name.toLowerCase()),
      )
      .slice(0, 6)
      .map((repo) => ({
        name: repo.name,
        description: repo.description ?? "",
        htmlUrl: repo.html_url,
        homepage:
          repo.homepage && repo.homepage.startsWith("http")
            ? repo.homepage
            : undefined,
        language: repo.language ?? undefined,
        stars: repo.stargazers_count,
        updatedAt: repo.updated_at,
        topics: (repo.topics ?? []).slice(0, 4),
      }));

    const topLanguages = computeTopLanguages(repos);

    return {
      stats: {
        publicRepos: user.public_repos ?? FALLBACK_STATS.publicRepos,
        followers: user.followers ?? FALLBACK_STATS.followers,
        totalStars: Math.max(totalStars, FALLBACK_STATS.totalStars),
        memberSince: user.created_at
          ? String(new Date(user.created_at).getFullYear())
          : FALLBACK_STATS.memberSince,
        topLanguages:
          topLanguages.length > 0 ? topLanguages : FALLBACK_STATS.topLanguages,
        isLive: true,
      },
      projects: enrichedProjects,
      recentRepos,
    };
  } catch {
    return {
      stats: FALLBACK_STATS,
      projects: CURATED_PROJECTS,
      recentRepos: [],
    };
  }
}
