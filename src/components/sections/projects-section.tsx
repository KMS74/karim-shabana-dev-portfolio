"use client";

import * as React from "react";
import {
  ArrowUpRight,
  ChevronDown,
  ChevronUp,
  Code2,
  ExternalLink,
  FolderGit2,
  Layers,
  Lock,
  Search,
  Sparkles,
  Star,
} from "lucide-react";

import type {
  GitHubRepoSummary,
  ProjectCategory,
  ProjectItem,
} from "@/types/portfolio";
import { cn } from "@/lib/utils";
import { Badge } from "@/components/ui/badge";
import { Button, buttonVariants } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { SpotlightCard } from "@/components/ui-custom/spotlight-card";
import { SectionHeader } from "@/components/ui-custom/section-header";
import { Reveal } from "@/components/ui-custom/reveal";
import { GitHubIcon } from "@/components/ui-custom/social-icons";

interface ProjectsSectionProps {
  projects: ProjectItem[];
  recentRepos: GitHubRepoSummary[];
}

const CATEGORIES: { value: ProjectCategory; label: string }[] = [
  { value: "all", label: "All" },
  { value: "fullstack", label: "Full-Stack" },
  { value: "frontend", label: "Frontend" },
  { value: "backend", label: "Backend" },
  { value: "ai", label: "AI" },
];

const CATEGORY_LABELS: Record<Exclude<ProjectCategory, "all">, string> = {
  fullstack: "Full-Stack",
  frontend: "Frontend",
  backend: "Backend",
  ai: "AI & GenAI",
};

export function ProjectsSection({
  projects,
  recentRepos,
}: ProjectsSectionProps) {
  const [category, setCategory] = React.useState<ProjectCategory>("all");
  const [query, setQuery] = React.useState("");
  const [selectedProject, setSelectedProject] = React.useState<ProjectItem | null>(
    null,
  );
  const [showMoreRepos, setShowMoreRepos] = React.useState(false);

  const filteredProjects = React.useMemo(() => {
    const normalized = query.trim().toLowerCase();
    return projects.filter((project) => {
      const matchesCategory =
        category === "all" || project.category === category;
      if (!matchesCategory) return false;
      if (!normalized) return true;

      return (
        project.title.toLowerCase().includes(normalized) ||
        project.tagline.toLowerCase().includes(normalized) ||
        project.summary.toLowerCase().includes(normalized) ||
        project.stack.some((tech) => tech.toLowerCase().includes(normalized))
      );
    });
  }, [projects, category, query]);

  return (
    <section
      id="projects"
      className="border-t border-border/60 py-20 sm:py-24"
    >
      <div className="mx-auto max-w-6xl space-y-10 px-4 sm:px-6 lg:px-8">
        <Reveal>
          <SectionHeader
            eyebrow="02 // Selected Work & Open Source"
            title="Production builds & full-stack explorations."
            description="Curated flagship projects from github.com/KMS74 — enriched with live GitHub star counts and architectural case studies."
          />
        </Reveal>

        {/* Filter Controls */}
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <Tabs
            value={category}
            onValueChange={(value) => setCategory(value as ProjectCategory)}
          >
            <TabsList className="h-auto flex-wrap gap-1 border border-border/70 bg-card/80 p-1">
              {CATEGORIES.map((tab) => (
                <TabsTrigger
                  key={tab.value}
                  value={tab.value}
                  className="px-3 py-1.5 text-xs font-medium sm:text-sm"
                >
                  {tab.label}
                </TabsTrigger>
              ))}
            </TabsList>
          </Tabs>

          <div className="relative w-full sm:w-72">
            <Search className="pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-muted-foreground" />
            <Input
              type="search"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder="Filter by stack or keyword..."
              aria-label="Filter projects"
              className="h-9 border-border/80 bg-card/80 pl-9 text-sm"
            />
          </div>
        </div>

        {/* Projects Grid */}
        {filteredProjects.length === 0 ? (
          <div className="rounded-2xl border border-dashed border-border bg-card/50 p-10 text-center">
            <p className="font-heading text-base font-medium text-foreground">
              No projects match &ldquo;{query}&rdquo;
            </p>
            <p className="mt-1 text-sm text-muted-foreground">
              Try clearing your search or switching back to All categories.
            </p>
            <Button
              type="button"
              variant="outline"
              size="sm"
              className="mt-4"
              onClick={() => {
                setCategory("all");
                setQuery("");
              }}
            >
              Reset Filters
            </Button>
          </div>
        ) : (
          <div className="grid gap-6 md:grid-cols-2">
            {filteredProjects.map((project, index) => (
              <Reveal key={project.id} delay={Math.min(index * 0.05, 0.2)}>
                <SpotlightCard className="flex h-full flex-col justify-between p-6">
                  <div className="space-y-4">
                    <div className="flex items-start justify-between gap-3">
                      <div className="flex flex-wrap items-center gap-2">
                        <Badge
                          variant="secondary"
                          className="border border-primary/25 bg-primary/10 font-mono text-[11px] text-primary"
                        >
                          {CATEGORY_LABELS[project.category]}
                        </Badge>
                        {project.impactMetric ? (
                          <Badge
                            variant="outline"
                            className="gap-1 border-cyber-cyan/35 bg-cyber-cyan/10 font-mono text-[11px] text-cyber-cyan"
                          >
                            <Sparkles className="size-3" />
                            {project.impactMetric}
                          </Badge>
                        ) : project.language ? (
                          <Badge
                            variant="outline"
                            className="font-mono text-[11px] text-muted-foreground"
                          >
                            {project.language}
                          </Badge>
                        ) : null}
                      </div>

                      {project.stars > 0 ? (
                        <span className="inline-flex items-center gap-1 rounded-full border border-amber-500/30 bg-amber-500/10 px-2.5 py-0.5 font-mono text-xs font-medium text-amber-400">
                          <Star className="size-3 fill-current" />
                          {project.stars}
                        </span>
                      ) : null}
                    </div>

                    <div className="space-y-1.5">
                      <h3 className="font-heading text-xl font-bold tracking-tight text-foreground">
                        {project.title}
                      </h3>
                      <p className="font-mono text-xs text-primary">
                        {project.tagline}
                      </p>
                    </div>

                    <p className="text-sm leading-relaxed text-muted-foreground">
                      {project.summary}
                    </p>

                    <div className="flex flex-wrap gap-1.5 pt-1">
                      {project.stack.slice(0, 6).map((tech) => (
                        <Badge
                          key={tech}
                          variant="outline"
                          className="border-border/75 bg-background/60 font-mono text-[11px] font-normal text-muted-foreground"
                        >
                          {tech}
                        </Badge>
                      ))}
                      {project.stack.length > 6 ? (
                        <Badge
                          variant="outline"
                          className="font-mono text-[11px] text-muted-foreground"
                        >
                          +{project.stack.length - 6}
                        </Badge>
                      ) : null}
                    </div>
                  </div>

                  <div className="mt-6 flex flex-wrap items-center justify-between gap-2 border-t border-border/60 pt-4">
                    <div className="flex flex-wrap items-center gap-2">
                      {project.liveUrl ? (
                        <a
                          href={project.liveUrl}
                          target="_blank"
                          rel="noreferrer noopener"
                          className={cn(
                            buttonVariants({ variant: "default", size: "sm" }),
                            "gap-1.5 font-medium",
                          )}
                        >
                          <span>Live Demo</span>
                          <ArrowUpRight className="size-3.5" />
                        </a>
                      ) : null}

                      {project.githubUrl ? (
                        <a
                          href={project.githubUrl}
                          target="_blank"
                          rel="noreferrer noopener"
                          className={cn(
                            buttonVariants({ variant: "outline", size: "sm" }),
                            "gap-1.5 border-border/80 bg-background/60",
                          )}
                        >
                          <GitHubIcon className="size-3.5" />
                          <span>Code</span>
                        </a>
                      ) : project.isPrivateProduction ? (
                        <span className="inline-flex h-8 items-center gap-1.5 rounded-lg border border-border/70 bg-background/50 px-2.5 font-mono text-[11px] text-muted-foreground">
                          <Lock className="size-3 text-primary" />
                          <span>Production</span>
                        </span>
                      ) : null}
                    </div>

                    <Button
                      type="button"
                      variant="ghost"
                      size="sm"
                      onClick={() => setSelectedProject(project)}
                      className="gap-1.5 font-mono text-xs text-primary hover:bg-primary/10 hover:text-primary"
                    >
                      <Layers className="size-3.5" />
                      <span>Case Study</span>
                    </Button>
                  </div>
                </SpotlightCard>
              </Reveal>
            ))}
          </div>
        )}

        {/* Expandable Live GitHub Recent Repos */}
        {recentRepos.length > 0 ? (
          <div className="space-y-4 pt-2">
            <div className="flex items-center justify-between border-t border-border/60 pt-6">
              <div className="flex items-center gap-2">
                <FolderGit2 className="size-4 text-primary" />
                <h3 className="font-heading text-base font-semibold text-foreground">
                  More Recent Repositories on GitHub
                </h3>
              </div>
              <Button
                type="button"
                variant="outline"
                size="sm"
                onClick={() => setShowMoreRepos((prev) => !prev)}
                className="gap-1.5 font-mono text-xs"
              >
                <span>{showMoreRepos ? "Hide" : `Show (${recentRepos.length})`}</span>
                {showMoreRepos ? (
                  <ChevronUp className="size-3.5" />
                ) : (
                  <ChevronDown className="size-3.5" />
                )}
              </Button>
            </div>

            {showMoreRepos ? (
              <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {recentRepos.map((repo) => (
                  <a
                    key={repo.name}
                    href={repo.htmlUrl}
                    target="_blank"
                    rel="noreferrer noopener"
                    className="group flex flex-col justify-between rounded-xl border border-border/80 bg-card/80 p-4 transition-colors hover:border-primary/40"
                  >
                    <div className="space-y-2">
                      <div className="flex items-center justify-between gap-2">
                        <span className="inline-flex items-center gap-1.5 font-mono text-xs font-semibold text-foreground group-hover:text-primary">
                          <Code2 className="size-3.5 text-primary" />
                          {repo.name}
                        </span>
                        <ExternalLink className="size-3.5 text-muted-foreground group-hover:text-primary" />
                      </div>
                      <p className="line-clamp-2 text-xs leading-relaxed text-muted-foreground">
                        {repo.description}
                      </p>
                    </div>

                    <div className="mt-3 flex items-center justify-between pt-2 font-mono text-[11px] text-muted-foreground">
                      <span>{repo.language ?? "Code"}</span>
                      {repo.stars > 0 ? (
                        <span className="inline-flex items-center gap-1 text-amber-400">
                          <Star className="size-3 fill-current" />
                          {repo.stars}
                        </span>
                      ) : null}
                    </div>
                  </a>
                ))}
              </div>
            ) : null}
          </div>
        ) : null}
      </div>

      {/* Case Study Modal */}
      <Dialog
        open={Boolean(selectedProject)}
        onOpenChange={(isOpen) => {
          if (!isOpen) setSelectedProject(null);
        }}
      >
        <DialogContent className="max-h-[88vh] overflow-y-auto border border-border/80 p-6 glass-surface sm:max-w-2xl">
          {selectedProject ? (
            <>
              <DialogHeader className="space-y-2 text-left">
                <div className="flex flex-wrap items-center gap-2 pr-8">
                  <Badge className="bg-primary/15 font-mono text-xs text-primary hover:bg-primary/20">
                    {CATEGORY_LABELS[selectedProject.category]}
                  </Badge>
                  <Badge variant="outline" className="font-mono text-xs">
                    {selectedProject.role}
                  </Badge>
                  {selectedProject.impactMetric ? (
                    <Badge
                      variant="outline"
                      className="gap-1 border-cyber-cyan/35 bg-cyber-cyan/10 font-mono text-xs text-cyber-cyan"
                    >
                      <Sparkles className="size-3" />
                      {selectedProject.impactMetric}
                    </Badge>
                  ) : null}
                  {selectedProject.stars > 0 ? (
                    <Badge
                      variant="outline"
                      className="gap-1 border-amber-500/30 text-amber-400 font-mono text-xs"
                    >
                      <Star className="size-3 fill-current" />
                      {selectedProject.stars} Stars
                    </Badge>
                  ) : null}
                </div>

                <DialogTitle className="font-heading text-2xl font-bold tracking-tight">
                  {selectedProject.title}
                </DialogTitle>
                <DialogDescription className="text-sm leading-relaxed text-muted-foreground">
                  {selectedProject.summary}
                </DialogDescription>
              </DialogHeader>

              <div className="space-y-5 py-2">
                <div className="space-y-2.5">
                  <h4 className="font-mono text-xs font-semibold uppercase tracking-wider text-primary">
                    Architecture &amp; Engineering Highlights
                  </h4>
                  <ul className="space-y-2">
                    {selectedProject.highlights.map((item) => (
                      <li
                        key={item}
                        className="flex items-start gap-2.5 text-sm leading-relaxed text-muted-foreground"
                      >
                        <span className="mt-2 size-1.5 shrink-0 rounded-full bg-primary" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="space-y-2.5">
                  <h4 className="font-mono text-xs font-semibold uppercase tracking-wider text-primary">
                    Tech Stack
                  </h4>
                  <div className="flex flex-wrap gap-1.5">
                    {selectedProject.stack.map((tech) => (
                      <Badge
                        key={tech}
                        variant="secondary"
                        className="font-mono text-xs"
                      >
                        {tech}
                      </Badge>
                    ))}
                  </div>
                </div>
              </div>

              <DialogFooter className="mt-2 flex-wrap gap-2 bg-muted/35 sm:justify-between">
                <div className="flex flex-wrap items-center gap-2">
                  {selectedProject.liveUrl ? (
                    <a
                      href={selectedProject.liveUrl}
                      target="_blank"
                      rel="noreferrer noopener"
                      className={cn(
                        buttonVariants({ variant: "default", size: "sm" }),
                        "gap-1.5",
                      )}
                    >
                      <span>Open Live Demo</span>
                      <ArrowUpRight className="size-3.5" />
                    </a>
                  ) : null}

                  {selectedProject.githubUrl ? (
                    <a
                      href={selectedProject.githubUrl}
                      target="_blank"
                      rel="noreferrer noopener"
                      className={cn(
                        buttonVariants({ variant: "outline", size: "sm" }),
                        "gap-1.5",
                      )}
                    >
                      <GitHubIcon className="size-3.5" />
                      <span>Primary Repo</span>
                    </a>
                  ) : null}

                  {selectedProject.secondaryRepoUrl ? (
                    <a
                      href={selectedProject.secondaryRepoUrl}
                      target="_blank"
                      rel="noreferrer noopener"
                      className={cn(
                        buttonVariants({ variant: "outline", size: "sm" }),
                        "gap-1.5",
                      )}
                    >
                      <GitHubIcon className="size-3.5" />
                      <span>
                        {selectedProject.secondaryRepoLabel ?? "Companion Repo"}
                      </span>
                    </a>
                  ) : null}
                </div>
              </DialogFooter>
            </>
          ) : null}
        </DialogContent>
      </Dialog>
    </section>
  );
}
