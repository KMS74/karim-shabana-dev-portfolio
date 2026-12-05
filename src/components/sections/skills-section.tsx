import { Database, Layout, Server, Sparkles } from "lucide-react";

import { SKILL_GROUPS } from "@/data/skills";
import { Badge } from "@/components/ui/badge";
import { SpotlightCard } from "@/components/ui-custom/spotlight-card";
import { SectionHeader } from "@/components/ui-custom/section-header";
import { Reveal } from "@/components/ui-custom/reveal";

const ICON_MAP = {
  layout: Layout,
  server: Server,
  database: Database,
  sparkles: Sparkles,
} as const;

export function SkillsSection() {
  return (
    <section id="skills" className="border-t border-border/60 py-20 sm:py-24">
      <div className="mx-auto max-w-6xl space-y-12 px-4 sm:px-6 lg:px-8">
        <Reveal>
          <SectionHeader
            eyebrow="03 // Tech Stack"
            title="Modern frontend craft meets full-stack depth."
            description="Tools and technologies I use daily to architect responsive interfaces, type-safe APIs, and production deployments."
          />
        </Reveal>

        <div className="grid gap-5 md:grid-cols-2">
          {SKILL_GROUPS.map((group, index) => {
            const Icon = ICON_MAP[group.iconName];
            return (
              <Reveal key={group.id} delay={index * 0.06}>
                <SpotlightCard className="flex h-full flex-col justify-between p-6">
                  <div className="space-y-4">
                    <div className="flex items-start justify-between gap-3">
                      <div className="flex items-center gap-3">
                        <div className="flex size-10 items-center justify-center rounded-xl border border-primary/30 bg-primary/10 text-primary">
                          <Icon className="size-5" />
                        </div>
                        <div>
                          <h3 className="font-heading text-lg font-semibold text-foreground">
                            {group.title}
                          </h3>
                          <p className="text-xs text-muted-foreground">
                            {group.subtitle}
                          </p>
                        </div>
                      </div>

                      <Badge
                        variant="outline"
                        className="shrink-0 font-mono text-[10px] uppercase text-primary border-primary/30 bg-primary/5"
                      >
                        {group.accentLabel}
                      </Badge>
                    </div>

                    <div className="flex flex-wrap gap-2 pt-1">
                      {group.skills.map((skill) => (
                        <Badge
                          key={skill}
                          variant="secondary"
                          className="border border-border/70 bg-background/70 px-2.5 py-1 font-mono text-xs font-normal text-foreground transition-colors hover:border-primary/40 hover:text-primary"
                        >
                          {skill}
                        </Badge>
                      ))}
                    </div>
                  </div>
                </SpotlightCard>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
