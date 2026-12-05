import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  Briefcase,
  FileText,
  GitBranch,
  MapPin,
  Sparkles,
  Star,
  Terminal,
} from "lucide-react";

import { PROFILE } from "@/data/profile";
import type { GitHubStats } from "@/types/portfolio";
import { cn } from "@/lib/utils";
import { buttonVariants } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  SocialPlatformIcon,
  WhatsAppIcon,
} from "@/components/ui-custom/social-icons";
import { CommandPaletteTrigger } from "@/components/ui-custom/command-palette-trigger";
import { HeroParallaxCard } from "@/components/ui-custom/hero-parallax";

interface HeroSectionProps {
  stats: GitHubStats;
}

export function HeroSection({ stats }: HeroSectionProps) {
  return (
    <section
      id="top"
      className="relative overflow-hidden border-b border-border/60 pt-12 pb-16 sm:pt-18 sm:pb-24 lg:pt-22 lg:pb-28"
    >
      {/* Subtle Dot Grid + Soft Indigo/Cyan Spotlight */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-dot-grid opacity-45 [mask-image:radial-gradient(ellipse_75%_65%_at_50%_20%,black,transparent)]"
      />

      <div className="relative mx-auto grid max-w-6xl items-center gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:gap-12 lg:px-8">
        {/* Left Column — Narrative & CTAs */}
        <div className="min-w-0 space-y-7 lg:col-span-7">
          <div className="flex flex-wrap items-center gap-2.5">
            <Badge
              variant="outline"
              className="gap-2 rounded-full border-primary/40 px-3.5 py-1 font-mono text-xs font-medium text-primary glass-pill"
            >
              <span className="relative flex size-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-cyber-cyan opacity-80" />
                <span className="relative inline-flex size-2 rounded-full bg-cyber-cyan" />
              </span>
              {PROFILE.availability}
            </Badge>

            <span className="inline-flex items-center gap-1.5 rounded-full border border-border/70 px-3 py-1 font-mono text-xs text-muted-foreground glass-pill">
              <MapPin className="size-3.5 text-primary" />
              {PROFILE.location}
            </span>
          </div>

          <div className="space-y-4">
            <p className="font-mono text-xs font-semibold uppercase tracking-[0.2em] text-cyber-cyan sm:text-sm">
              {PROFILE.title}
            </p>
            <h1 className="text-5xl font-extrabold tracking-tight text-foreground sm:text-6xl lg:text-[4.25rem] lg:leading-[1.03]">
              Karim <span className="text-gradient-cyber">Shabana</span>
            </h1>
            <p className="max-w-xl text-base leading-relaxed text-muted-foreground sm:text-lg">
              {PROFILE.bio}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3 pt-1">
            <a
              href="#projects"
              className={cn(
                buttonVariants({ variant: "default", size: "lg" }),
                "h-11 gap-2 rounded-xl bg-gradient-to-r from-primary to-cyber-cyan px-6 font-semibold text-primary-foreground shadow-lg shadow-primary/25 transition-opacity hover:opacity-95",
              )}
            >
              <span>Explore Projects</span>
              <ArrowRight className="size-4" />
            </a>

            <a
              href={PROFILE.whatsappUrl}
              target="_blank"
              rel="noreferrer noopener"
              className={cn(
                buttonVariants({ variant: "outline", size: "lg" }),
                "h-11 gap-2 rounded-xl border-emerald-500/40 bg-emerald-500/10 px-5 font-semibold text-emerald-600 glass-pill hover:border-emerald-500/70 hover:bg-emerald-500/15 dark:text-emerald-400",
              )}
            >
              <WhatsAppIcon className="size-4" />
              <span>WhatsApp Me</span>
            </a>

            <Link
              href="/resume"
              className={cn(
                buttonVariants({ variant: "outline", size: "lg" }),
                "h-11 gap-2 rounded-xl border-border/80 px-5 font-medium glass-pill hover:border-primary/50",
              )}
            >
              <FileText className="size-4 text-primary" />
              <span>Resume / CV</span>
            </Link>

            <CommandPaletteTrigger />
          </div>

          <div className="flex flex-wrap items-center gap-2 pt-1">
            {PROFILE.socials.map((social) => (
              <a
                key={social.key}
                href={social.href}
                target="_blank"
                rel="noreferrer noopener"
                className="inline-flex items-center gap-2 rounded-xl border border-border/75 px-3 py-1.5 text-xs font-medium text-muted-foreground glass-pill transition-all hover:-translate-y-0.5 hover:border-primary/45 hover:text-foreground"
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

        {/* Right Column — Prominent Frosted-Glass Profile Portrait Card */}
        <HeroParallaxCard className="min-w-0 lg:col-span-5">
          <div className="relative min-w-0 overflow-hidden rounded-3xl border border-border/80 p-5 glass-panel sm:p-6">
            {/* Soft Inner Corner Glow */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -top-20 -right-20 h-48 w-48 rounded-full bg-primary/25 blur-3xl"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -bottom-20 -left-20 h-48 w-48 rounded-full bg-cyber-cyan/20 blur-3xl"
            />

            {/* Top Header Bar */}
            <div className="relative mb-5 flex items-center justify-between gap-2 border-b border-border/65 pb-3.5">
              <div className="flex items-center gap-2">
                <span className="size-2.5 rounded-full bg-rose-400/80" />
                <span className="size-2.5 rounded-full bg-amber-400/80" />
                <span className="size-2.5 rounded-full bg-cyan-400/85" />
                <span className="ml-1.5 inline-flex items-center gap-1.5 font-mono text-xs text-muted-foreground">
                  <Terminal className="size-3.5 text-primary" />
                  karim.profile
                </span>
              </div>

              <Badge
                variant="secondary"
                className="border border-primary/25 bg-primary/12 font-mono text-[10px] uppercase text-primary"
              >
                {stats.isLive ? "Live GitHub Sync" : "Verified"}
              </Badge>
            </div>

            {/* Hero Profile Portrait */}
            <div className="relative flex flex-col items-center text-center">
              <div className="relative">
                {/* Gradient Halo Ring */}
                <div
                  aria-hidden="true"
                  className="absolute -inset-1.5 rounded-full bg-gradient-to-tr from-primary via-cyber-cyan to-cyber-aurora opacity-80 blur-[6px]"
                />
                <div className="relative rounded-full bg-gradient-to-tr from-primary via-cyber-cyan to-cyber-aurora p-[3px] shadow-2xl">
                  <div className="overflow-hidden rounded-full bg-background p-1">
                    <Image
                      src={PROFILE.avatarUrl}
                      alt={`${PROFILE.name} profile portrait`}
                      width={184}
                      height={184}
                      priority
                      sizes="(max-width: 640px) 152px, 184px"
                      className="size-[152px] rounded-full object-cover sm:size-[184px]"
                    />
                  </div>
                </div>

                {/* Floating Verified Role Pill */}
                <div className="absolute -bottom-2 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-full border border-primary/40 px-3 py-1 font-mono text-[11px] font-medium text-foreground shadow-md glass-surface">
                  <span className="inline-flex items-center gap-1.5">
                    <Sparkles className="size-3 text-cyber-cyan" />@
                    {PROFILE.handle}
                  </span>
                </div>
              </div>

              <div className="mt-6 space-y-1">
                <h2 className="font-heading text-xl font-bold tracking-tight text-foreground">
                  {PROFILE.name}
                </h2>
                <p className="inline-flex items-center gap-1.5 text-xs font-medium text-muted-foreground">
                  <Briefcase className="size-3.5 text-primary" />
                  Frontend Developer @ {PROFILE.currentCompany}
                </p>
              </div>
            </div>

            {/* Compact Frosted Code Snippet */}
            <pre className="relative mt-5 max-w-full overflow-x-auto rounded-2xl border border-border/70 bg-background/60 p-3.5 font-mono text-[11px] leading-relaxed text-muted-foreground backdrop-blur-md sm:text-xs">
              <code>
                <span className="text-primary">const</span>{" "}
                <span className="text-foreground">stack</span> = {"{\n"}
                {"  "}ui: [
                <span className="text-cyan-400">&quot;Next.js&quot;</span>,{" "}
                <span className="text-cyan-400">&quot;React&quot;</span>,{" "}
                <span className="text-cyan-400">&quot;TypeScript&quot;</span>],
                {"\n"}
                {"  "}api: [
                <span className="text-indigo-400">&quot;NestJS&quot;</span>,{" "}
                <span className="text-indigo-400">&quot;Spring Boot&quot;</span>
                , <span className="text-indigo-400">&quot;Postgres&quot;</span>
                ],{"\n"}
                {"  "}edu:{" "}
                <span className="text-fuchsia-400">
                  &quot;ITI · B.Sc. Computers and Information, Computer
                  Science&quot;
                </span>
                ,{"\n"}
                {"};"}
              </code>
            </pre>

            {/* Live GitHub Metrics Strip */}
            <div className="relative mt-4 grid grid-cols-3 gap-2.5">
              <div className="rounded-xl border border-border/70 bg-background/50 p-2.5 text-center backdrop-blur-md">
                <div className="flex items-center justify-center gap-1 font-heading text-lg font-bold text-foreground">
                  <GitBranch className="size-3.5 text-primary" />
                  <span>{stats.publicRepos}</span>
                </div>
                <p className="mt-0.5 font-mono text-[10px] uppercase tracking-wider text-muted-foreground">
                  Repos
                </p>
              </div>

              <div className="rounded-xl border border-border/70 bg-background/50 p-2.5 text-center backdrop-blur-md">
                <div className="flex items-center justify-center gap-1 font-heading text-lg font-bold text-foreground">
                  <Star className="size-3.5 text-amber-400" />
                  <span>{stats.totalStars}+</span>
                </div>
                <p className="mt-0.5 font-mono text-[10px] uppercase tracking-wider text-muted-foreground">
                  Stars
                </p>
              </div>

              <div className="rounded-xl border border-border/70 bg-background/50 p-2.5 text-center backdrop-blur-md">
                <div className="font-heading text-lg font-bold text-foreground">
                  {stats.memberSince}
                </div>
                <p className="mt-0.5 font-mono text-[10px] uppercase tracking-wider text-muted-foreground">
                  Since
                </p>
              </div>
            </div>
          </div>
        </HeroParallaxCard>
      </div>
    </section>
  );
}
