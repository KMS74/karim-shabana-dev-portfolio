import { Activity } from "lucide-react";

import { PROFILE } from "@/data/profile";
import type { GitHubStats } from "@/types/portfolio";
import { SpotlightCard } from "@/components/ui-custom/spotlight-card";
import { SectionHeader } from "@/components/ui-custom/section-header";
import { Reveal } from "@/components/ui-custom/reveal";
import { AnimatedBar } from "@/components/ui-custom/animated-bar";
import { TimezoneClock } from "@/components/ui-custom/timezone-clock";
import { GitHubIcon } from "@/components/ui-custom/social-icons";

interface AboutBentoProps {
  stats: GitHubStats;
}

const HIGHLIGHTS = [
  { value: "3+ yrs", label: "Shipping web apps" },
  { value: "10K+", label: "Users served" },
  { value: "30%", label: "Faster load times" },
];

export function AboutBento({ stats }: AboutBentoProps) {
  return (
    <section id="about" className="border-t border-border/60 py-20 sm:py-24">
      <div className="mx-auto max-w-6xl space-y-10 px-4 sm:px-6 lg:px-8">
        <Reveal>
          <SectionHeader
            eyebrow="About"
            title="Building fast, reliable web products."
          />
        </Reveal>

        <div className="grid gap-6 lg:grid-cols-12">
          {/* Card 1: Short Bio, Impact & Live Timezone */}
          <Reveal className="lg:col-span-7" delay={0.05}>
            <SpotlightCard
              interactive={false}
              className="flex h-full flex-col justify-between p-6 sm:p-7"
            >
              <div className="space-y-6">
                <p className="text-base leading-relaxed text-muted-foreground sm:text-[17px]">
                  I&apos;m a frontend and full-stack engineer specializing in{" "}
                  <span className="font-medium text-foreground">
                    React, Next.js, TypeScript
                  </span>
                  , and backend APIs with{" "}
                  <span className="font-medium text-foreground">
                    NestJS &amp; Spring Boot
                  </span>
                  . Over the past 3+ years at IT-RANKS Technology and Passboard,
                  I&apos;ve shipped SaaS portals, internal enterprise tools, and
                  real-time dashboards built for clarity and speed.
                </p>

                <dl className="grid grid-cols-3 gap-4 border-y border-border/60 py-5">
                  {HIGHLIGHTS.map((item) => (
                    <div key={item.label}>
                      <dd className="font-heading text-xl font-bold tracking-tight text-foreground sm:text-2xl">
                        {item.value}
                      </dd>
                      <dt className="mt-0.5 text-xs text-muted-foreground">
                        {item.label}
                      </dt>
                    </div>
                  ))}
                </dl>
              </div>

              <div className="pt-5">
                <TimezoneClock />
              </div>
            </SpotlightCard>
          </Reveal>

          {/* Card 2: Live GitHub Pulse */}
          <Reveal className="lg:col-span-5" delay={0.1}>
            <SpotlightCard
              interactive={false}
              className="flex h-full flex-col justify-between p-6 sm:p-7"
            >
              <div className="space-y-5">
                <div className="flex items-center justify-between gap-2">
                  <h3 className="inline-flex items-center gap-2 font-heading text-base font-semibold text-foreground">
                    <Activity className="size-4 text-primary" />
                    GitHub Language Pulse
                  </h3>
                  <a
                    href={PROFILE.links.github}
                    target="_blank"
                    rel="noreferrer noopener"
                    className="inline-flex items-center gap-1 font-mono text-xs text-muted-foreground transition-colors hover:text-primary"
                  >
                    <GitHubIcon className="size-3.5" />@{PROFILE.handle}
                  </a>
                </div>

                <div className="space-y-3.5">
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

              <p className="mt-6 border-t border-border/60 pt-4 font-mono text-xs text-muted-foreground">
                {stats.isLive
                  ? `Live-synced from ${stats.publicRepos} public repositories.`
                  : `Snapshot across ${stats.publicRepos} public repositories.`}
              </p>
            </SpotlightCard>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
