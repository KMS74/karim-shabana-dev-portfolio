import type { Metadata } from "next";
import { ArrowUpRight, Globe, Mail, MapPin, Phone } from "lucide-react";

import { PROFILE } from "@/data/profile";
import { EDUCATION, EXPERIENCES } from "@/data/experience";
import { CURATED_PROJECTS } from "@/data/projects";
import { SKILL_GROUPS } from "@/data/skills";
import { ResumeActions } from "@/components/ui-custom/resume-actions";

export const metadata: Metadata = {
  title: "Resume",
  description: `ATS-friendly Resume for ${PROFILE.name} — ${PROFILE.title}. Open to Remote roles, Freelance projects, and Relocation (Europe & GCC).`,
  alternates: {
    canonical: "/resume",
  },
  openGraph: {
    type: "profile",
    title: `${PROFILE.name} — Resume`,
    description: `ATS-friendly Resume for ${PROFILE.name} — ${PROFILE.title}.`,
    url: "/resume",
    images: [
      {
        url: "/resume/opengraph-image",
        width: 1200,
        height: 630,
        alt: `${PROFILE.name} — Resume`,
        type: "image/png",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: `${PROFILE.name} — Resume`,
    description: `ATS-friendly Resume for ${PROFILE.name} — ${PROFILE.title}.`,
    images: [
      {
        url: "/resume/twitter-image",
        width: 1200,
        height: 630,
        alt: `${PROFILE.name} — Resume`,
      },
    ],
  },
};

const TOP_PROJECTS = CURATED_PROJECTS.slice(0, 4);

export default function ResumePage() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-8 sm:px-6 sm:py-12 print:max-w-none print:p-0">
      <ResumeActions />

      <article className="resume-sheet rounded-2xl border border-border/80 p-6 glass-panel sm:p-10 print:rounded-none print:border-0 print:bg-white print:p-0 print:shadow-none">
        {/* Document Header */}
        <header className="space-y-4 border-b border-border/70 pb-6 print:space-y-2.5 print:border-neutral-300 print:pb-3.5">
          <div className="space-y-1">
            <h1 className="font-heading text-3xl font-extrabold tracking-tight text-foreground sm:text-4xl print:text-2xl print:text-black">
              {PROFILE.name}
            </h1>
            <p className="font-heading text-base font-semibold text-primary sm:text-lg print:text-sm print:text-neutral-900">
              {PROFILE.title}
            </p>
            <p className="inline-flex flex-wrap items-center gap-x-2 gap-y-0.5 text-xs text-muted-foreground print:text-[11px] print:text-neutral-700">
              <span className="inline-flex items-center gap-1">
                <MapPin className="size-3 text-primary print:text-neutral-700" />
                Cairo, Egypt ({PROFILE.timezone})
              </span>
              <span aria-hidden="true">·</span>
              <span>Open to Remote &amp; Relocation (EU / GCC)</span>
              <span aria-hidden="true">·</span>
              <span>{PROFILE.noticePeriod}</span>
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-x-4 gap-y-1.5 font-mono text-xs text-muted-foreground print:gap-x-3 print:text-[11px] print:text-neutral-800">
            <a
              href={`mailto:${PROFILE.email}`}
              className="inline-flex items-center gap-1.5 transition-colors hover:text-primary"
            >
              <Mail className="size-3.5 text-primary print:size-3 print:text-neutral-700" />
              {PROFILE.email}
            </a>
            <a
              href={PROFILE.phoneHref}
              className="inline-flex items-center gap-1.5 transition-colors hover:text-primary"
            >
              <Phone className="size-3.5 text-primary print:size-3 print:text-neutral-700" />
              {PROFILE.phone}
            </a>
            <a
              href={PROFILE.links.github}
              target="_blank"
              rel="noreferrer noopener"
              className="inline-flex items-center gap-1.5 transition-colors hover:text-primary"
            >
              <Globe className="size-3.5 text-primary print:size-3 print:text-neutral-700" />
              github.com/KMS74
            </a>
            <a
              href={PROFILE.links.linkedin}
              target="_blank"
              rel="noreferrer noopener"
              className="inline-flex items-center gap-1.5 transition-colors hover:text-primary"
            >
              <Globe className="size-3.5 text-primary print:size-3 print:text-neutral-700" />
              linkedin.com/in/karem-shabana
            </a>
          </div>

          <p className="text-sm leading-relaxed text-muted-foreground print:text-xs print:leading-snug print:text-neutral-800">
            {PROFILE.bio}
          </p>
        </header>

        {/* Work Experience */}
        <section className="border-b border-border/70 py-6 print:border-neutral-300 print:py-3.5">
          <h2 className="mb-4 font-mono text-xs font-bold uppercase tracking-[0.16em] text-primary print:mb-2.5 print:text-[11px] print:text-black">
            Experience
          </h2>

          <div className="space-y-5 print:space-y-3">
            {EXPERIENCES.map((exp) => (
              <div
                key={exp.id}
                className="space-y-1.5 break-inside-avoid print:space-y-1"
              >
                <div className="flex flex-col justify-between gap-0.5 sm:flex-row sm:items-baseline">
                  <h3 className="font-heading text-base font-bold text-foreground print:text-[13px] print:text-black">
                    {exp.role}{" "}
                    <span className="font-normal text-muted-foreground print:text-neutral-600">
                      —
                    </span>{" "}
                    <span className="text-primary print:text-neutral-900">
                      {exp.company}
                    </span>
                  </h3>
                  <span className="font-mono text-xs text-muted-foreground print:text-[11px] print:text-neutral-700">
                    {exp.period}
                  </span>
                </div>

                <p className="font-mono text-xs text-muted-foreground print:text-[10.5px] print:text-neutral-600">
                  {exp.employmentType} · {exp.location}
                </p>

                <ul className="list-disc space-y-1 pl-4 text-sm leading-relaxed text-foreground/90 print:space-y-0.5 print:text-xs print:leading-snug print:text-neutral-800">
                  {exp.highlights.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section>

        {/* Selected Projects */}
        <section className="border-b border-border/70 py-6 print:border-neutral-300 print:py-3.5">
          <h2 className="mb-4 font-mono text-xs font-bold uppercase tracking-[0.16em] text-primary print:mb-2.5 print:text-[11px] print:text-black">
            Selected Projects
          </h2>

          <div className="space-y-4 print:space-y-2.5">
            {TOP_PROJECTS.map((project) => {
              const href = project.liveUrl ?? project.githubUrl;
              return (
                <div
                  key={project.id}
                  className="space-y-1 break-inside-avoid print:space-y-0.5"
                >
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <div className="flex flex-wrap items-baseline gap-x-2">
                      <h3 className="font-heading text-sm font-bold text-foreground print:text-[12.5px] print:text-black">
                        {project.title}
                      </h3>
                      {project.impactMetric ? (
                        <span className="font-mono text-[11px] text-primary print:text-[10.5px] print:text-neutral-700">
                          {project.impactMetric}
                        </span>
                      ) : null}
                    </div>

                    {href ? (
                      <a
                        href={href}
                        target="_blank"
                        rel="noreferrer noopener"
                        className="inline-flex items-center gap-0.5 font-mono text-[11px] text-muted-foreground transition-colors hover:text-primary print:text-[10.5px] print:text-neutral-700"
                      >
                        <span>{project.liveUrl ? "Live" : "GitHub"}</span>
                        <ArrowUpRight className="size-3 print:hidden" />
                      </a>
                    ) : (
                      <span className="font-mono text-[11px] text-muted-foreground print:text-[10.5px] print:text-neutral-600">
                        Production
                      </span>
                    )}
                  </div>

                  <p className="text-xs leading-relaxed text-muted-foreground print:text-[11.5px] print:leading-snug print:text-neutral-800">
                    {project.summary}
                  </p>

                  <p className="font-mono text-[11px] text-foreground/75 print:text-[10.5px] print:text-neutral-600">
                    {project.stack.slice(0, 6).join(" · ")}
                  </p>
                </div>
              );
            })}
          </div>
        </section>

        {/* Technical Skills */}
        <section className="border-b border-border/70 py-6 print:border-neutral-300 print:py-3.5">
          <h2 className="mb-3.5 font-mono text-xs font-bold uppercase tracking-[0.16em] text-primary print:mb-2 print:text-[11px] print:text-black">
            Skills
          </h2>

          <div className="space-y-2 print:space-y-1">
            {SKILL_GROUPS.map((group) => (
              <div
                key={group.id}
                className="flex flex-col gap-0.5 sm:flex-row sm:items-baseline sm:gap-3 print:flex-row print:gap-2"
              >
                <span className="min-w-36 shrink-0 font-heading text-xs font-bold text-foreground print:min-w-28 print:text-[11.5px] print:text-black">
                  {group.title}:
                </span>
                <p className="text-xs leading-relaxed text-muted-foreground print:text-[11.5px] print:leading-snug print:text-neutral-800">
                  {group.skills.join(", ")}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* Education & Languages */}
        <section className="pt-6 print:pt-3.5">
          <div className="grid gap-6 sm:grid-cols-12 print:grid-cols-12 print:gap-4">
            <div className="space-y-3 sm:col-span-8 print:col-span-8 print:space-y-2">
              <h2 className="font-mono text-xs font-bold uppercase tracking-[0.16em] text-primary print:text-[11px] print:text-black">
                Education
              </h2>
              <div className="space-y-2.5 print:space-y-1.5">
                {EDUCATION.map((edu) => (
                  <div key={edu.id} className="break-inside-avoid">
                    <div className="flex flex-col justify-between gap-0.5 sm:flex-row sm:items-baseline print:flex-row">
                      <h3 className="font-heading text-sm font-bold text-foreground print:text-[12px] print:text-black">
                        {edu.institution}
                      </h3>
                      <span className="font-mono text-xs text-muted-foreground print:text-[10.5px] print:text-neutral-700">
                        {edu.period}
                      </span>
                    </div>
                    <p className="text-xs text-muted-foreground print:text-[11px] print:text-neutral-800">
                      {edu.degree} · {edu.field}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            <div className="space-y-2.5 sm:col-span-4 print:col-span-4 print:space-y-1.5">
              <h2 className="font-mono text-xs font-bold uppercase tracking-[0.16em] text-primary print:text-[11px] print:text-black">
                Languages
              </h2>
              <ul className="space-y-1 text-xs text-muted-foreground print:text-[11px] print:text-neutral-800">
                {PROFILE.languages.map((lang) => (
                  <li key={lang}>{lang}</li>
                ))}
              </ul>
            </div>
          </div>
        </section>
      </article>
    </div>
  );
}
