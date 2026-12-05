import type { Metadata } from "next";
import {
  Briefcase,
  Globe,
  GraduationCap,
  Mail,
  MapPin,
  Phone,
  Plane,
} from "lucide-react";

import { PROFILE } from "@/data/profile";
import { EDUCATION, EXPERIENCES } from "@/data/experience";
import { CURATED_PROJECTS } from "@/data/projects";
import { SKILL_GROUPS } from "@/data/skills";
import { Badge } from "@/components/ui/badge";
import { ResumeActions } from "@/components/ui-custom/resume-actions";

export const metadata: Metadata = {
  title: "Resume / CV",
  description: `ATS-friendly Resume & CV for ${PROFILE.name} — ${PROFILE.title}. Open to Remote roles, Freelance projects, and Relocation (Europe & GCC).`,
  alternates: {
    canonical: "/resume",
  },
  openGraph: {
    type: "profile",
    title: `${PROFILE.name} — Resume / CV`,
    description: `ATS-friendly Resume & CV for ${PROFILE.name} — ${PROFILE.title}.`,
    url: "/resume",
    images: [
      {
        url: "/resume/opengraph-image",
        width: 1200,
        height: 630,
        alt: `${PROFILE.name} — Resume / CV`,
        type: "image/png",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: `${PROFILE.name} — Resume / CV`,
    description: `ATS-friendly Resume & CV for ${PROFILE.name} — ${PROFILE.title}.`,
    images: [
      {
        url: "/resume/twitter-image",
        width: 1200,
        height: 630,
        alt: `${PROFILE.name} — Resume / CV`,
      },
    ],
  },
};

const TOP_PROJECTS = CURATED_PROJECTS.slice(0, 4);

export default function ResumePage() {
  return (
    <div className="mx-auto max-w-4xl px-4 py-10 sm:px-6 lg:px-8 print:max-w-none print:p-0">
      <ResumeActions />

      <article className="resume-sheet rounded-3xl border border-border/80 p-6 glass-panel sm:p-10 print:rounded-none print:border-0 print:bg-white print:p-0 print:shadow-none">
        {/* Header */}
        <header className="border-b border-border/70 pb-6 print:border-neutral-300">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-start">
            <div className="space-y-1.5">
              <h1 className="font-heading text-3xl font-extrabold tracking-tight text-foreground sm:text-4xl print:text-3xl print:text-black">
                {PROFILE.name}
              </h1>
              <p className="font-heading text-base font-semibold text-primary sm:text-lg print:text-neutral-800">
                {PROFILE.title}
              </p>
              <div className="flex flex-wrap items-center gap-x-4 gap-y-1.5 pt-1 font-mono text-xs text-muted-foreground print:text-neutral-700">
                <span className="inline-flex items-center gap-1.5">
                  <MapPin className="size-3.5 text-primary print:text-neutral-700" />
                  Cairo, Egypt ({PROFILE.timezone})
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <Plane className="size-3.5 text-cyber-cyan print:text-neutral-700" />
                  Relocation: {PROFILE.relocationRegions.join(" · ")}
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <Briefcase className="size-3.5 text-primary print:text-neutral-700" />
                  {PROFILE.noticePeriod}
                </span>
              </div>
            </div>

            <div className="flex flex-col gap-1.5 font-mono text-xs text-muted-foreground sm:items-end print:text-neutral-800">
              <a
                href={`mailto:${PROFILE.email}`}
                className="inline-flex items-center gap-1.5 hover:text-primary"
              >
                <Mail className="size-3.5 text-primary print:text-neutral-700" />
                {PROFILE.email}
              </a>
              <a
                href={PROFILE.phoneHref}
                className="inline-flex items-center gap-1.5 hover:text-primary"
              >
                <Phone className="size-3.5 text-cyber-cyan print:text-neutral-700" />
                {PROFILE.phone}
              </a>
              <a
                href={PROFILE.links.github}
                target="_blank"
                rel="noreferrer noopener"
                className="inline-flex items-center gap-1.5 hover:text-primary"
              >
                <Globe className="size-3.5 text-primary print:text-neutral-700" />
                github.com/KMS74
              </a>
              <a
                href={PROFILE.links.linkedin}
                target="_blank"
                rel="noreferrer noopener"
                className="inline-flex items-center gap-1.5 hover:text-primary"
              >
                <Globe className="size-3.5 text-primary print:text-neutral-700" />
                linkedin.com/in/karem-shabana
              </a>
            </div>
          </div>

          <p className="mt-4 text-sm leading-relaxed text-muted-foreground print:text-neutral-800">
            {PROFILE.bio}
          </p>
        </header>

        {/* Work Experience */}
        <section className="border-b border-border/70 py-6 print:border-neutral-300">
          <h2 className="mb-4 font-mono text-xs font-bold uppercase tracking-widest text-primary print:text-black">
            Work Experience
          </h2>

          <div className="space-y-5">
            {EXPERIENCES.map((exp) => (
              <div key={exp.id} className="space-y-2 break-inside-avoid">
                <div className="flex flex-col justify-between gap-1 sm:flex-row sm:items-baseline">
                  <div>
                    <h3 className="font-heading text-base font-bold text-foreground print:text-black">
                      {exp.role} —{" "}
                      <span className="text-primary print:text-neutral-900">
                        {exp.company}
                      </span>
                    </h3>
                    <p className="font-mono text-xs text-muted-foreground print:text-neutral-600">
                      {exp.employmentType} · {exp.location}
                    </p>
                  </div>
                  <span className="font-mono text-xs font-medium text-muted-foreground print:text-neutral-700">
                    {exp.period}
                  </span>
                </div>

                <ul className="space-y-1.5 pl-4 text-sm leading-relaxed text-foreground/90 list-disc print:text-neutral-800">
                  {exp.highlights.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section>

        {/* Selected Projects */}
        <section className="border-b border-border/70 py-6 print:border-neutral-300">
          <h2 className="mb-4 font-mono text-xs font-bold uppercase tracking-widest text-primary print:text-black">
            Selected Production &amp; Open-Source Projects
          </h2>

          <div className="grid gap-4 sm:grid-cols-2">
            {TOP_PROJECTS.map((project) => (
              <div
                key={project.id}
                className="break-inside-avoid rounded-xl border border-border/70 bg-background/45 p-4 print:border-neutral-300 print:bg-white print:p-3"
              >
                <div className="flex items-baseline justify-between gap-2">
                  <h3 className="font-heading text-sm font-bold text-foreground print:text-black">
                    {project.title}
                  </h3>
                  {project.liveUrl || project.githubUrl ? (
                    <a
                      href={project.liveUrl ?? project.githubUrl}
                      target="_blank"
                      rel="noreferrer noopener"
                      className="font-mono text-[11px] text-primary hover:underline print:text-neutral-700"
                    >
                      {project.liveUrl ? "Live Demo" : "GitHub"}
                    </a>
                  ) : (
                    <span className="font-mono text-[11px] text-muted-foreground print:text-neutral-700">
                      Production
                    </span>
                  )}
                </div>
                <p className="mt-1 text-xs leading-relaxed text-muted-foreground print:text-neutral-800">
                  {project.summary}
                </p>
                <p className="mt-2 font-mono text-[11px] text-foreground/80 print:text-neutral-700">
                  {project.stack.slice(0, 6).join(" · ")}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* Technical Skills */}
        <section className="border-b border-border/70 py-6 print:border-neutral-300">
          <h2 className="mb-4 font-mono text-xs font-bold uppercase tracking-widest text-primary print:text-black">
            Technical Skills
          </h2>

          <div className="space-y-3">
            {SKILL_GROUPS.map((group) => (
              <div
                key={group.id}
                className="flex flex-col gap-1 sm:flex-row sm:items-baseline sm:gap-3"
              >
                <span className="min-w-48 font-heading text-xs font-bold text-foreground print:text-black">
                  {group.title}:
                </span>
                <p className="text-xs leading-relaxed text-muted-foreground print:text-neutral-800">
                  {group.skills.join(", ")}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* Education & Languages */}
        <section className="pt-6">
          <div className="grid gap-6 sm:grid-cols-12">
            <div className="space-y-3 sm:col-span-8">
              <h2 className="flex items-center gap-1.5 font-mono text-xs font-bold uppercase tracking-widest text-primary print:text-black">
                <GraduationCap className="size-3.5 print:hidden" />
                Education
              </h2>
              <div className="space-y-3">
                {EDUCATION.map((edu) => (
                  <div key={edu.id} className="break-inside-avoid">
                    <div className="flex flex-col justify-between gap-0.5 sm:flex-row sm:items-baseline">
                      <h3 className="font-heading text-sm font-bold text-foreground print:text-black">
                        {edu.institution}
                      </h3>
                      <span className="font-mono text-xs text-muted-foreground print:text-neutral-700">
                        {edu.period}
                      </span>
                    </div>
                    <p className="text-xs text-muted-foreground print:text-neutral-800">
                      {edu.degree}, {edu.field}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            <div className="space-y-3 sm:col-span-4">
              <h2 className="font-mono text-xs font-bold uppercase tracking-widest text-primary print:text-black">
                Languages &amp; Mobility
              </h2>
              <div className="flex flex-wrap gap-1.5">
                {PROFILE.languages.map((lang) => (
                  <Badge
                    key={lang}
                    variant="outline"
                    className="font-mono text-[11px] print:border-neutral-400 print:text-neutral-800"
                  >
                    {lang}
                  </Badge>
                ))}
              </div>
              <p className="text-xs leading-relaxed text-muted-foreground print:text-neutral-800">
                Open to full-time Remote roles, Freelance builds, and
                visa-sponsored Relocation to Europe &amp; GCC (KSA, UAE).
              </p>
            </div>
          </div>
        </section>
      </article>
    </div>
  );
}
