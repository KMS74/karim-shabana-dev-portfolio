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
      <div className="mx-auto max-w-6xl space-y-10 px-4 sm:px-6 lg:px-8">
        <Reveal>
          <SectionHeader
            eyebrow="Skills"
            title="Core stack & daily tools."
            description="Technologies I use to build responsive interfaces, reliable APIs, and production deployments."
          />
        </Reveal>

        <div className="grid gap-5 md:grid-cols-2">
          {SKILL_GROUPS.map((group, index) => {
            const Icon = ICON_MAP[group.iconName];
            return (
              <Reveal key={group.id} delay={index * 0.05}>
                <SpotlightCard className="h-full p-6">
                  <div className="space-y-4">
                    <div className="flex items-center gap-3">
                      <div className="flex size-9 items-center justify-center rounded-xl border border-primary/25 bg-primary/10 text-primary">
                        <Icon className="size-4.5" />
                      </div>
                      <h3 className="font-heading text-lg font-semibold text-foreground">
                        {group.title}
                      </h3>
                    </div>

                    <div className="flex flex-wrap gap-2">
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
