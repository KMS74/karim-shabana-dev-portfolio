import { BriefcaseBusiness, Calendar, GraduationCap, MapPin } from "lucide-react";

import { EDUCATION, EXPERIENCES } from "@/data/experience";
import { Badge } from "@/components/ui/badge";
import { Reveal } from "@/components/ui-custom/reveal";
import { SectionHeader } from "@/components/ui-custom/section-header";
import { SpotlightCard } from "@/components/ui-custom/spotlight-card";
import { TimelineProgress } from "@/components/ui-custom/timeline-progress";

export function ExperienceSection() {
  return (
    <section
      id="experience"
      className="border-t border-border/60 py-20 sm:py-24"
    >
      <div className="mx-auto max-w-6xl space-y-12 px-4 sm:px-6 lg:px-8">
        <Reveal>
          <SectionHeader
            eyebrow="Experience"
            title="Where I've shipped & learned."
            description="Production frontend and full-stack experience across enterprise platforms and SaaS products."
          />
        </Reveal>

        {/* Work Experience Timeline */}
        <div className="space-y-6">
          <div className="flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-wider text-muted-foreground">
            <BriefcaseBusiness className="size-4 text-primary" />
            <span>Work Experience</span>
          </div>

          <TimelineProgress>
            {EXPERIENCES.map((exp, index) => (
              <Reveal key={exp.id} delay={index * 0.05}>
                <div className="relative">
                  {/* Timeline Dot */}
                  <span
                    aria-hidden="true"
                    className={`absolute top-6 -left-6 flex size-3.5 items-center justify-center rounded-full border-2 border-background sm:-left-8 ${
                      exp.current
                        ? "bg-primary shadow-[0_0_10px_var(--primary)]"
                        : "bg-muted-foreground/60"
                    }`}
                  />

                  <SpotlightCard interactive={false} className="p-6">
                    <div className="flex flex-col justify-between gap-2.5 border-b border-border/60 pb-4 sm:flex-row sm:items-start">
                      <div className="space-y-1">
                        <div className="flex flex-wrap items-center gap-2">
                          <h3 className="text-lg font-bold text-foreground sm:text-xl">
                            {exp.role}
                          </h3>
                          {exp.current ? (
                            <Badge className="bg-primary/12 font-mono text-[11px] text-primary hover:bg-primary/20 dark:text-accent-foreground">
                              Present
                            </Badge>
                          ) : null}
                        </div>
                        <p className="text-sm font-medium text-foreground/90">
                          {exp.company}{" "}
                          <span className="text-muted-foreground">
                            · {exp.employmentType}
                          </span>
                        </p>
                      </div>

                      <div className="flex flex-col items-start gap-1 font-mono text-xs text-muted-foreground sm:items-end">
                        <span className="inline-flex items-center gap-1.5 text-foreground/90">
                          <Calendar className="size-3.5 text-primary" />
                          {exp.period}
                        </span>
                        <span className="inline-flex items-center gap-1.5">
                          <MapPin className="size-3 text-muted-foreground" />
                          {exp.location}
                        </span>
                      </div>
                    </div>

                    <ul className="mt-4 space-y-2 text-sm text-foreground/90">
                      {exp.highlights.map((bullet) => (
                        <li key={bullet} className="flex gap-2.5 leading-relaxed">
                          <span className="mt-2 size-1.5 shrink-0 rounded-full bg-primary/80" />
                          <span>{bullet}</span>
                        </li>
                      ))}
                    </ul>

                    <div className="mt-5 flex flex-wrap gap-1.5">
                      {exp.skills.map((skill) => (
                        <Badge
                          key={skill}
                          variant="outline"
                          className="border-border/70 bg-background/50 font-mono text-[11px] text-muted-foreground"
                        >
                          {skill}
                        </Badge>
                      ))}
                    </div>
                  </SpotlightCard>
                </div>
              </Reveal>
            ))}
          </TimelineProgress>
        </div>

        {/* Education */}
        <div className="space-y-5">
          <div className="flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-wider text-muted-foreground">
            <GraduationCap className="size-4 text-primary" />
            <span>Education</span>
          </div>

          <div className="grid gap-5 md:grid-cols-2">
            {EDUCATION.map((edu, index) => (
              <Reveal key={edu.id} delay={index * 0.05}>
                <SpotlightCard interactive={false} className="h-full p-5 sm:p-6">
                  <div className="space-y-2.5">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="font-mono text-xs text-muted-foreground">
                        {edu.period}
                      </span>
                      {edu.credential ? (
                        <Badge
                          variant="outline"
                          className="border-primary/30 bg-primary/10 font-mono text-[11px] text-primary dark:text-accent-foreground"
                        >
                          {edu.credential}
                        </Badge>
                      ) : null}
                    </div>

                    <div>
                      <h3 className="text-base font-bold text-foreground sm:text-lg">
                        {edu.institution}
                      </h3>
                      <p className="mt-0.5 text-sm text-muted-foreground">
                        <span className="font-medium text-foreground/90">
                          {edu.degree}
                        </span>{" "}
                        · {edu.field}
                      </p>
                    </div>
                  </div>
                </SpotlightCard>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
