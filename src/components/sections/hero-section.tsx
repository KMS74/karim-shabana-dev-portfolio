import Image from "next/image";
import Link from "next/link";
import { ArrowRight, BookOpen, Briefcase, FileText, GitBranch, MapPin, Star } from "lucide-react";

import { PROFILE } from "@/data/profile";
import type { GitHubStats } from "@/types/portfolio";
import { cn } from "@/lib/utils";
import { buttonVariants } from "@/components/ui/button";
import {
  SocialPlatformIcon,
  WhatsAppIcon,
} from "@/components/ui-custom/social-icons";
import { HeroParallaxCard } from "@/components/ui-custom/hero-parallax";

interface HeroSectionProps {
  stats: GitHubStats;
}

export function HeroSection({ stats }: HeroSectionProps) {
  const [firstName, ...rest] = PROFILE.name.split(" ");
  const lastName = rest.join(" ");

  const heroStats = [
    { label: "Repos", value: String(stats.publicRepos), icon: GitBranch },
    ...(stats.totalStars > 0
      ? [{ label: "Stars", value: String(stats.totalStars), icon: Star }]
      : []),
    { label: "On GitHub since", value: stats.memberSince, icon: null },
  ];

  return (
    <section
      id="top"
      className="relative overflow-hidden pt-14 pb-20 sm:pt-20 sm:pb-24 lg:pt-24 lg:pb-28"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-dot-grid opacity-40 [mask-image:radial-gradient(ellipse_70%_60%_at_50%_15%,black,transparent)]"
      />

      <div className="relative mx-auto grid max-w-6xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
        {/* Left — intro & CTAs */}
        <div className="min-w-0 space-y-8 lg:col-span-7">
          <div className="flex flex-wrap items-center gap-2.5">
            <span className="inline-flex items-center gap-2 rounded-full border border-primary/30 bg-primary/10 px-3 py-1 text-xs font-medium text-primary dark:text-accent-foreground">
              <span className="relative flex size-2">
                <span className="absolute inline-flex h-full w-full rounded-full bg-accent-success opacity-70 motion-safe:animate-ping" />
                <span className="relative inline-flex size-2 rounded-full bg-accent-success" />
              </span>
              {PROFILE.availability}
            </span>
            <span className="inline-flex items-center gap-1.5 text-xs text-muted-foreground">
              <MapPin className="size-3.5" />
              {PROFILE.location}
            </span>
          </div>

          <div className="space-y-5">
            <h1 className="text-5xl font-extrabold tracking-tight text-foreground sm:text-6xl lg:text-7xl lg:leading-[1.02]">
              {firstName} <span className="text-gradient-cyber">{lastName}</span>
            </h1>
            <p className="text-lg font-medium text-foreground/85 sm:text-xl">
              {PROFILE.shortRole}
            </p>
            <p className="max-w-xl text-base leading-relaxed text-pretty text-muted-foreground sm:text-lg">
              {PROFILE.bio}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <a
              href="#projects"
              className={cn(
                buttonVariants({ variant: "default", size: "lg" }),
                "h-11 gap-2 rounded-xl px-6 font-semibold shadow-lg shadow-primary/25",
              )}
            >
              View projects
              <ArrowRight className="size-4" />
            </a>
            <a
              href={PROFILE.whatsappUrl}
              target="_blank"
              rel="noreferrer noopener"
              className={cn(
                buttonVariants({ variant: "outline", size: "lg" }),
                "h-11 gap-2 rounded-xl px-5 font-semibold",
              )}
            >
              <WhatsAppIcon className="size-4 text-accent-success" />
              Get in touch
            </a>
          </div>

          <div className="flex flex-wrap items-center gap-x-5 gap-y-3 text-sm">
            <Link
              href="/blog"
              className="inline-flex items-center gap-1.5 font-medium text-muted-foreground underline-offset-4 transition-colors hover:text-foreground hover:underline"
            >
              <BookOpen className="size-4 text-primary" />
              Engineering Blog
            </Link>
            <span aria-hidden="true" className="h-4 w-px bg-border" />
            <Link
              href="/resume"
              className="inline-flex items-center gap-1.5 font-medium text-muted-foreground underline-offset-4 transition-colors hover:text-foreground hover:underline"
            >
              <FileText className="size-4 text-primary" />
              Resume
            </Link>
            <span aria-hidden="true" className="h-4 w-px bg-border" />
            <div className="flex items-center gap-1">
              {PROFILE.socials.map((social) => (
                <a
                  key={social.key}
                  href={social.href}
                  target="_blank"
                  rel="noreferrer noopener"
                  aria-label={social.label}
                  className="inline-flex size-9 items-center justify-center rounded-lg text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
                >
                  <SocialPlatformIcon platform={social.key} className="size-4" />
                </a>
              ))}
            </div>
          </div>
        </div>

        {/* Right — profile card */}
        <HeroParallaxCard className="min-w-0 lg:col-span-5">
          <div className="relative mx-auto max-w-sm overflow-hidden rounded-3xl border border-border/80 p-6 glass-panel sm:p-8">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -top-24 -right-24 h-56 w-56 rounded-full bg-primary/20 blur-3xl"
            />

            <div className="relative flex flex-col items-center text-center">
              <div className="relative rounded-full bg-gradient-to-tr from-primary via-cyber-cyan to-cyber-aurora p-[3px] shadow-xl shadow-primary/20">
                <div className="overflow-hidden rounded-full bg-background p-1">
                  <Image
                    src={PROFILE.avatarUrl}
                    alt={`${PROFILE.name} profile portrait`}
                    width={176}
                    height={176}
                    preload
                    sizes="(max-width: 640px) 144px, 176px"
                    className="size-36 rounded-full object-cover sm:size-44"
                  />
                </div>
              </div>

              <p className="mt-5 font-heading text-xl font-bold tracking-tight text-foreground">
                {PROFILE.name}
              </p>
              <p className="mt-1 inline-flex items-center gap-1.5 text-sm text-muted-foreground">
                <Briefcase className="size-3.5 text-primary" />
                Frontend Developer @ {PROFILE.currentCompany}
              </p>
              <p className="mt-1 text-xs text-muted-foreground">
                {PROFILE.education}
              </p>
            </div>

            <dl
              className={cn(
                "relative mt-6 grid gap-2.5 border-t border-border/70 pt-5",
                heroStats.length === 3 ? "grid-cols-3" : "grid-cols-2",
              )}
            >
              {heroStats.map((item) => {
                const Icon = item.icon;
                return (
                  <div key={item.label} className="text-center">
                    <dd className="flex items-center justify-center gap-1 font-heading text-lg font-bold text-foreground">
                      {Icon ? (
                        <Icon
                          className={cn(
                            "size-3.5",
                            item.label === "Stars"
                              ? "text-accent-amber"
                              : "text-primary",
                          )}
                        />
                      ) : null}
                      {item.value}
                    </dd>
                    <dt className="mt-0.5 text-[11px] text-muted-foreground">
                      {item.label}
                    </dt>
                  </div>
                );
              })}
            </dl>
          </div>
        </HeroParallaxCard>
      </div>
    </section>
  );
}
