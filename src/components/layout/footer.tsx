import Image from "next/image";
import Link from "next/link";
import {
  ArrowUp,
  ArrowUpRight,
  Clock,
  Mail,
  MapPin,
  Phone,
  Sparkles,
} from "lucide-react";

import { PROFILE } from "@/data/profile";
import { CURATED_PROJECTS } from "@/data/projects";
import { cn } from "@/lib/utils";
import { buttonVariants } from "@/components/ui/button";
import { CommandPaletteTrigger } from "@/components/ui-custom/command-palette-trigger";
import {
  SocialPlatformIcon,
  WhatsAppIcon,
} from "@/components/ui-custom/social-icons";

const QUICK_LINKS = [
  { href: "/#about", label: "About" },
  { href: "/#projects", label: "Projects" },
  { href: "/#services", label: "Services" },
  { href: "/#experience", label: "Experience" },
  { href: "/#work-with-me", label: "Work With Me" },
  { href: "/resume", label: "Resume / CV" },
];

const FOOTER_PROJECTS = CURATED_PROJECTS.slice(0, 4);

export function Footer() {
  return (
    <footer className="relative mt-12 border-t border-border/70 glass-surface">
      {/* Subtle Top Gradient Accent Line */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-primary/60 to-transparent"
      />

      <div className="mx-auto max-w-6xl px-4 pt-12 pb-20 sm:px-6 sm:pb-12 lg:px-8">
        {/* Compact Frosted-Glass Hiring & Collaboration Banner */}
        <div className="relative mb-10 overflow-hidden rounded-2xl border border-border/80 p-5 glass-panel sm:p-6">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-24 -right-24 h-48 w-48 rounded-full bg-primary/20 blur-3xl"
          />

          <div className="relative flex flex-col items-start justify-between gap-5 lg:flex-row lg:items-center">
            <div className="space-y-1.5">
              <div className="inline-flex items-center gap-1.5 font-mono text-[11px] font-medium text-primary">
                <Sparkles className="size-3 text-cyber-cyan" />
                <span>{PROFILE.availability}</span>
              </div>
              <h2 className="font-heading text-xl font-extrabold tracking-tight text-foreground sm:text-2xl">
                Ready to build something{" "}
                <span className="text-gradient-cyber">remarkable together?</span>
              </h2>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <a
                href={PROFILE.whatsappUrl}
                target="_blank"
                rel="noreferrer noopener"
                className={cn(
                  buttonVariants({ variant: "default", size: "lg" }),
                  "h-11 gap-2 rounded-xl bg-emerald-500 px-5 font-semibold text-white shadow-lg shadow-emerald-500/25 hover:bg-emerald-400",
                )}
              >
                <WhatsAppIcon className="size-4" />
                <span>Chat on WhatsApp</span>
              </a>

              <a
                href={`mailto:${PROFILE.email}`}
                className={cn(
                  buttonVariants({ variant: "outline", size: "lg" }),
                  "h-11 gap-2 rounded-xl border-border/80 px-5 font-medium glass-pill hover:border-primary/50",
                )}
              >
                <Mail className="size-4 text-primary" />
                <span>Email Me</span>
              </a>
            </div>
          </div>
        </div>

        {/* 4-Column Structured Grid */}
        <div className="grid gap-10 md:grid-cols-12">
          {/* Column 1: Brand & Bio */}
          <div className="space-y-4 md:col-span-4">
            <a
              href="#top"
              className="group inline-flex items-center gap-3 font-heading"
            >
              <Image
                src="/logo.png"
                alt={`${PROFILE.name} logo`}
                width={42}
                height={42}
                className="size-10.5 rounded-xl border border-primary/35 object-cover shadow-md shadow-primary/25 transition-transform group-hover:scale-105"
              />
              <span className="flex flex-col leading-tight">
                <span className="text-lg font-extrabold tracking-tight text-foreground">
                  Karim <span className="text-gradient-cyber">Shabana</span>
                </span>
                <span className="font-mono text-[11px] text-muted-foreground">
                  {PROFILE.shortRole}
                </span>
              </span>
            </a>

            <p className="text-sm leading-relaxed text-muted-foreground">
              Focused on crafting intuitive digital experiences, scalable
              product architectures, and reliable software from concept to
              production.
            </p>

            <div className="flex flex-wrap items-center gap-3 pt-1 font-mono text-[11px] text-muted-foreground">
              <span className="inline-flex items-center gap-1">
                <MapPin className="size-3.5 text-primary" />
                {PROFILE.location}
              </span>
              <span className="inline-flex items-center gap-1">
                <Clock className="size-3.5 text-cyber-cyan" />
                {PROFILE.timezone}
              </span>
            </div>
          </div>

          {/* Column 2: Explore */}
          <div className="space-y-4 md:col-span-2">
            <h3 className="font-mono text-xs font-semibold uppercase tracking-wider text-foreground">
              Explore
            </h3>
            <ul className="space-y-2.5 text-sm">
              {QUICK_LINKS.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="text-muted-foreground transition-colors hover:text-primary"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
            <div className="pt-1">
              <CommandPaletteTrigger variant="footer" />
            </div>
          </div>

          {/* Column 3: Featured Work */}
          <div className="space-y-4 md:col-span-3">
            <h3 className="font-mono text-xs font-semibold uppercase tracking-wider text-foreground">
              Selected Work
            </h3>
            <ul className="space-y-2.5 text-sm">
              {FOOTER_PROJECTS.map((project) => {
                const href = project.liveUrl ?? project.githubUrl;
                return (
                  <li key={project.id}>
                    {href ? (
                      <a
                        href={href}
                        target="_blank"
                        rel="noreferrer noopener"
                        className="group inline-flex items-center gap-1.5 text-muted-foreground transition-colors hover:text-foreground"
                      >
                        <span>{project.title}</span>
                        <ArrowUpRight className="size-3.5 text-muted-foreground/70 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-primary" />
                      </a>
                    ) : (
                      <Link
                        href="/#projects"
                        className="group inline-flex items-center gap-1.5 text-muted-foreground transition-colors hover:text-foreground"
                      >
                        <span>{project.title}</span>
                        <ArrowUpRight className="size-3.5 text-muted-foreground/70 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-primary" />
                      </Link>
                    )}
                  </li>
                );
              })}
            </ul>
          </div>

          {/* Column 4: Direct Contact & Profiles */}
          <div className="space-y-4 md:col-span-3">
            <h3 className="font-mono text-xs font-semibold uppercase tracking-wider text-foreground">
              Direct Reach
            </h3>

            <div className="space-y-2.5 text-sm">
              <a
                href={`mailto:${PROFILE.email}`}
                className="flex items-center gap-2.5 text-muted-foreground transition-colors hover:text-foreground"
              >
                <Mail className="size-4 shrink-0 text-primary" />
                <span className="truncate font-mono text-xs">
                  {PROFILE.email}
                </span>
              </a>

              <a
                href={PROFILE.phoneHref}
                className="flex items-center gap-2.5 text-muted-foreground transition-colors hover:text-foreground"
              >
                <Phone className="size-4 shrink-0 text-cyber-cyan" />
                <span className="font-mono text-xs">{PROFILE.phone}</span>
              </a>
            </div>

            <div className="flex flex-wrap items-center gap-2 pt-1">
              {PROFILE.socials.map((social) => (
                <a
                  key={social.key}
                  href={social.href}
                  target="_blank"
                  rel="noreferrer noopener"
                  aria-label={social.label}
                  className="inline-flex items-center gap-1.5 rounded-xl border border-border/75 bg-background/50 px-2.5 py-1.5 text-xs font-medium text-muted-foreground transition-colors hover:border-primary/45 hover:text-foreground"
                >
                  <SocialPlatformIcon
                    platform={social.key}
                    className="size-3.5 text-primary"
                  />
                  <span>{social.label}</span>
                </a>
              ))}
            </div>
          </div>
        </div>

        {/* Clean Bottom Bar */}
        <div className="mt-10 flex flex-col items-center justify-between gap-4 border-t border-border/70 pt-6 sm:flex-row sm:pr-32">
          <p className="text-center text-xs text-muted-foreground sm:text-left">
            © 2026{" "}
            <span className="font-semibold text-foreground">{PROFILE.name}</span>.
            All rights reserved.
          </p>

          <a
            href="#top"
            className="inline-flex items-center gap-1.5 rounded-xl border border-border/75 bg-background/50 px-3 py-1.5 font-mono text-xs text-muted-foreground transition-colors hover:border-primary/45 hover:text-primary"
          >
            <ArrowUp className="size-3.5" />
            <span>Back to top</span>
          </a>
        </div>
      </div>
    </footer>
  );
}
