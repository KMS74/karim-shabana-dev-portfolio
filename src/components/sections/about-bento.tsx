import {
  Activity,
  Bot,
  Clock,
  Cpu,
  Globe,
  Layers,
  ServerCog,
  ShieldCheck,
} from "lucide-react";

import { PROFILE } from "@/data/profile";
import type { GitHubStats } from "@/types/portfolio";
import { Badge } from "@/components/ui/badge";
import { SpotlightCard } from "@/components/ui-custom/spotlight-card";
import { SectionHeader } from "@/components/ui-custom/section-header";
import { Reveal } from "@/components/ui-custom/reveal";
import { AnimatedBar } from "@/components/ui-custom/animated-bar";
import { TimezoneClock } from "@/components/ui-custom/timezone-clock";
import { GitHubIcon } from "@/components/ui-custom/social-icons";

interface AboutBentoProps {
  stats: GitHubStats;
}

const FOCUS_PILLARS = [
  {
    icon: Layers,
    title: "Frontend Architecture",
    description:
      "Design systems, SSR/RSC patterns, accessible shadcn/ui & Tailwind interfaces, and buttery-smooth state flows.",
  },
  {
    icon: ServerCog,
    title: "Full-Stack APIs",
    description:
      "Clean REST services in NestJS and Spring Boot backed by PostgreSQL, JWT/RBAC security, Docker, and OpenTelemetry.",
  },
  {
    icon: Bot,
    title: "Applied AI & UX",
    description:
      "Bridging Gemini generative AI with practical, everyday interfaces like handwritten prescription decoding in Roshetta.AI.",
  },
];

export function AboutBento({ stats }: AboutBentoProps) {
  return (
    <section id="about" className="py-20 sm:py-24">
      <div className="mx-auto max-w-6xl space-y-12 px-4 sm:px-6 lg:px-8">
        <Reveal>
          <SectionHeader
            eyebrow="01 // About & Engineering Mindset"
            title="Bridging product craft with resilient full-stack systems."
            description="From Figma prototypes and modular React/Next.js frontends to observable NestJS & Spring Boot APIs, I care about clarity, maintainability, and real-world speed."
          />
        </Reveal>

        <div className="grid gap-5 lg:grid-cols-12">
          {/* Card 1: Engineering Philosophy */}
          <Reveal className="lg:col-span-7" delay={0.05}>
            <SpotlightCard className="flex h-full flex-col justify-between p-6 sm:p-7">
              <div className="space-y-4">
                <div className="flex items-center justify-between gap-2">
                  <Badge
                    variant="secondary"
                    className="gap-1.5 font-mono text-xs text-primary"
                  >
                    <Cpu className="size-3.5" />
                    Engineering Philosophy
                  </Badge>
                  <span className="font-mono text-xs text-muted-foreground">
                    3+ yrs shipping web apps
                  </span>
                </div>

                <h3 className="text-xl font-semibold tracking-tight text-foreground sm:text-2xl">
                  Interfaces that explain themselves, powered by clean architecture.
                </h3>

                <p className="text-sm leading-relaxed text-muted-foreground sm:text-base">
                  At <span className="font-medium text-foreground">IT-RANKS Technology</span>{" "}
                  and previously at{" "}
                  <span className="font-medium text-foreground">Passboard</span>, I&apos;ve
                  worked closely with backend engineers, UI/UX designers, QA, and product
                  stakeholders to ship SaaS storefronts, RBAC enterprise dashboards, and
                  real-time workflows.
                </p>
              </div>

              <div className="mt-6 flex flex-wrap gap-2 border-t border-border/60 pt-5">
                {[
                  "Component-Driven UI",
                  "End-to-End Type Safety",
                  "REST & RBAC Integration",
                  "Performance First",
                ].map((tag) => (
                  <Badge
                    key={tag}
                    variant="outline"
                    className="border-border/80 bg-background/50 font-mono text-[11px]"
                  >
                    <ShieldCheck className="mr-1 size-3 text-primary" />
                    {tag}
                  </Badge>
                ))}
              </div>
            </SpotlightCard>
          </Reveal>

          {/* Card 2: Live GitHub Pulse */}
          <Reveal className="lg:col-span-5" delay={0.1}>
            <SpotlightCard className="flex h-full flex-col justify-between p-6 sm:p-7">
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <Badge
                    variant="secondary"
                    className="gap-1.5 font-mono text-xs text-primary"
                  >
                    <Activity className="size-3.5" />
                    GitHub Language Pulse
                  </Badge>
                  <a
                    href={PROFILE.links.github}
                    target="_blank"
                    rel="noreferrer noopener"
                    className="inline-flex items-center gap-1 font-mono text-xs text-muted-foreground transition-colors hover:text-primary"
                  >
                    <GitHubIcon className="size-3.5" />
                    @{PROFILE.handle}
                  </a>
                </div>

                <div className="space-y-3 pt-1">
                  {stats.topLanguages.map((lang, index) => (
                    <div key={lang.name} className="space-y-1.5">
                      <div className="flex items-center justify-between text-xs">
                        <span className="font-mono font-medium text-foreground">
                          {lang.name}
                        </span>
                        <span className="font-mono text-muted-foreground">
                          {lang.count} repos ({lang.percentage}%)
                        </span>
                      </div>
                      <AnimatedBar
                        percentage={lang.percentage}
                        delay={index * 0.08}
                      />
                    </div>
                  ))}
                </div>
              </div>

              <p className="mt-5 border-t border-border/60 pt-4 font-mono text-xs text-muted-foreground">
                {stats.isLive
                  ? `Live-synced from ${stats.publicRepos} public repositories on GitHub.`
                  : `Snapshot across ${stats.publicRepos} public repositories on GitHub.`}
              </p>
            </SpotlightCard>
          </Reveal>

          {/* Card 3: Core Pillars */}
          <Reveal className="lg:col-span-7" delay={0.15}>
            <SpotlightCard className="h-full p-6 sm:p-7">
              <div className="grid gap-5 sm:grid-cols-3">
                {FOCUS_PILLARS.map((pillar) => {
                  const Icon = pillar.icon;
                  return (
                    <div key={pillar.title} className="space-y-2.5">
                      <div className="flex size-9 items-center justify-center rounded-xl border border-primary/30 bg-primary/10 text-primary">
                        <Icon className="size-4" />
                      </div>
                      <h4 className="font-heading text-sm font-semibold text-foreground">
                        {pillar.title}
                      </h4>
                      <p className="text-xs leading-relaxed text-muted-foreground">
                        {pillar.description}
                      </p>
                    </div>
                  );
                })}
              </div>
            </SpotlightCard>
          </Reveal>

          {/* Card 4: Location & Credentials */}
          <Reveal className="lg:col-span-5" delay={0.2}>
            <SpotlightCard className="flex h-full flex-col justify-between p-6 sm:p-7">
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <Badge
                    variant="secondary"
                    className="gap-1.5 font-mono text-xs text-primary"
                  >
                    <Globe className="size-3.5" />
                    Location &amp; Collaboration
                  </Badge>
                  <span className="inline-flex items-center gap-1 font-mono text-xs text-muted-foreground">
                    <Clock className="size-3" />
                    {PROFILE.timezone}
                  </span>
                </div>

                <h3 className="font-heading text-lg font-semibold text-foreground">
                  {PROFILE.location}
                </h3>

                <p className="text-sm leading-relaxed text-muted-foreground">
                  Open to international remote teams, freelance builds, and
                  visa-sponsored relocation to{" "}
                  <span className="font-medium text-foreground">
                    Europe &amp; GCC (KSA, UAE)
                  </span>
                  .
                </p>

                <TimezoneClock />
              </div>

              <div className="mt-4 flex flex-wrap gap-2 border-t border-border/60 pt-4">
                <Badge variant="outline" className="font-mono text-[11px]">
                  {PROFILE.noticePeriod}
                </Badge>
                <Badge variant="outline" className="font-mono text-[11px]">
                  ITI + B.Sc. CS
                </Badge>
              </div>
            </SpotlightCard>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
