import Image from "next/image";
import { ArrowRight, GitBranch, MapPin, Sparkles, Star, Terminal } from "lucide-react";

import { PROFILE } from "@/data/profile";
import type { GitHubStats } from "@/types/portfolio";
import { cn } from "@/lib/utils";
import { buttonVariants } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { SocialPlatformIcon } from "@/components/ui-custom/social-icons";
import { CommandPaletteTrigger } from "@/components/ui-custom/command-palette-trigger";

interface HeroSectionProps {
  stats: GitHubStats;
}

export function HeroSection({ stats }: HeroSectionProps) {
  return (
    <section
      id="top"
      className="relative overflow-hidden border-b border-border/60 py-16 sm:py-24 lg:py-28"
    >
      {/* Subtle Cyber Dot Grid + Ambient Radial Glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-dot-grid opacity-55 [mask-image:radial-gradient(ellipse_75%_65%_at_50%_20%,black,transparent)]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-32 left-1/2 h-[420px] w-[720px] -translate-x-1/2 rounded-full bg-primary/14 blur-[120px]"
      />

      <div className="relative mx-auto grid max-w-6xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:gap-10 lg:px-8">
        {/* Left Column — Narrative & CTAs */}
        <div className="min-w-0 space-y-7 lg:col-span-7">
          <div className="flex flex-wrap items-center gap-3">
            <Badge
              variant="outline"
              className="gap-2 border-primary/35 bg-primary/10 px-3 py-1 font-mono text-xs font-medium text-primary"
            >
              <span className="relative flex size-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-primary opacity-75" />
                <span className="relative inline-flex size-2 rounded-full bg-primary" />
              </span>
              {PROFILE.availability}
            </Badge>

            <span className="inline-flex items-center gap-1.5 font-mono text-xs text-muted-foreground">
              <MapPin className="size-3.5 text-primary" />
              {PROFILE.location}
            </span>
          </div>

          <div className="space-y-4">
            <p className="font-mono text-sm font-medium tracking-wide text-primary">
              Hi, I&apos;m {PROFILE.name} — {PROFILE.shortRole}
            </p>
            <h1 className="text-4xl font-bold tracking-tight text-foreground sm:text-5xl lg:text-[3.5rem] lg:leading-[1.08]">
              Crafting{" "}
              <span className="text-gradient-cyber">scalable web products</span>{" "}
              from pixel to production.
            </h1>
            <p className="max-w-2xl text-base leading-relaxed text-muted-foreground sm:text-lg">
              {PROFILE.bio}
            </p>
          </div>

          <blockquote className="border-l-2 border-primary/50 pl-4 font-mono text-xs italic text-muted-foreground sm:text-sm">
            &ldquo;{PROFILE.quote}&rdquo;
          </blockquote>

          <div className="flex flex-wrap items-center gap-3 pt-1">
            <a
              href="#projects"
              className={cn(
                buttonVariants({ variant: "default", size: "lg" }),
                "h-11 gap-2 rounded-xl px-5 font-semibold shadow-sm shadow-primary/20",
              )}
            >
              <span>Explore Projects</span>
              <ArrowRight className="size-4" />
            </a>

            <a
              href="#contact"
              className={cn(
                buttonVariants({ variant: "outline", size: "lg" }),
                "h-11 rounded-xl border-border/80 bg-card/70 px-5 font-medium hover:border-primary/40",
              )}
            >
              Get in Touch
            </a>

            <CommandPaletteTrigger />
          </div>

          <div className="flex flex-wrap items-center gap-2 pt-2">
            {PROFILE.socials.map((social) => (
              <a
                key={social.key}
                href={social.href}
                target="_blank"
                rel="noreferrer noopener"
                className="inline-flex items-center gap-2 rounded-lg border border-border/75 bg-card/65 px-3 py-1.5 text-xs font-medium text-muted-foreground transition-colors hover:border-primary/40 hover:text-foreground"
              >
                <SocialPlatformIcon platform={social.key} className="size-3.5 text-primary" />
                <span>{social.label}</span>
              </a>
            ))}
          </div>
        </div>

        {/* Right Column — Obsidian Terminal Code Card */}
        <div className="min-w-0 lg:col-span-5">
          <div className="relative min-w-0 rounded-2xl border border-border/80 bg-card/90 p-4 shadow-xl backdrop-blur-md sm:p-5">
            {/* Terminal Window Header */}
            <div className="mb-4 flex items-center justify-between border-b border-border/70 pb-3.5">
              <div className="flex items-center gap-2">
                <span className="size-2.5 rounded-full bg-rose-500/80" />
                <span className="size-2.5 rounded-full bg-amber-400/80" />
                <span className="size-2.5 rounded-full bg-emerald-500/85" />
                <span className="ml-2 inline-flex items-center gap-1.5 font-mono text-xs text-muted-foreground">
                  <Terminal className="size-3.5 text-primary" />
                  karim.config.ts
                </span>
              </div>

              <Badge variant="secondary" className="font-mono text-[10px] uppercase">
                {stats.isLive ? "Live GitHub Sync" : "Verified Profile"}
              </Badge>
            </div>

            {/* Developer Header */}
            <div className="mb-4 flex items-center gap-3.5 rounded-xl border border-border/70 bg-background/65 p-3">
              <Image
                src={PROFILE.avatarUrl}
                alt={PROFILE.name}
                width={48}
                height={48}
                priority
                className="size-12 rounded-xl border border-primary/35 object-cover"
              />
              <div className="min-w-0 flex-1">
                <div className="flex items-center gap-1.5">
                  <p className="truncate font-heading text-sm font-semibold text-foreground">
                    {PROFILE.name}
                  </p>
                  <Sparkles className="size-3.5 shrink-0 text-primary" />
                </div>
                <p className="truncate font-mono text-xs text-muted-foreground">
                  @{PROFILE.handle} · {PROFILE.currentCompany}
                </p>
              </div>
            </div>

            {/* Code Block */}
            <pre className="max-w-full overflow-x-auto rounded-xl border border-border/70 bg-background/85 p-3.5 font-mono text-[11px] leading-relaxed text-muted-foreground sm:p-4 sm:text-xs">
              <code>
                <span className="text-primary">export const</span>{" "}
                <span className="text-foreground">engineer</span> = {"{\n"}
                {"  "}name:{" "}
                <span className="text-emerald-400">&quot;{PROFILE.name}&quot;</span>,{"\n"}
                {"  "}role:{" "}
                <span className="text-emerald-400">&quot;Frontend &amp; Full-Stack&quot;</span>,{"\n"}
                {"  "}company:{" "}
                <span className="text-emerald-400">&quot;{PROFILE.currentCompany}&quot;</span>,{"\n"}
                {"  "}frontend: [
                <span className="text-cyan-400">&quot;Next.js&quot;</span>,{" "}
                <span className="text-cyan-400">&quot;React&quot;</span>,{" "}
                <span className="text-cyan-400">&quot;TS&quot;</span>],{"\n"}
                {"  "}backend: [
                <span className="text-cyan-400">&quot;NestJS&quot;</span>,{" "}
                <span className="text-cyan-400">&quot;Spring Boot&quot;</span>,{" "}
                <span className="text-cyan-400">&quot;Postgres&quot;</span>],{"\n"}
                {"  "}education:{" "}
                <span className="text-emerald-400">&quot;ITI · Minufiya CS&quot;</span>,{"\n"}
                {"};"}
              </code>
            </pre>

            {/* Live GitHub Metrics Strip */}
            <div className="mt-4 grid grid-cols-3 gap-2.5">
              <div className="rounded-xl border border-border/70 bg-background/60 p-3 text-center">
                <div className="flex items-center justify-center gap-1 font-heading text-lg font-bold text-foreground">
                  <GitBranch className="size-3.5 text-primary" />
                  <span>{stats.publicRepos}</span>
                </div>
                <p className="mt-0.5 font-mono text-[10px] uppercase tracking-wider text-muted-foreground">
                  Public Repos
                </p>
              </div>

              <div className="rounded-xl border border-border/70 bg-background/60 p-3 text-center">
                <div className="flex items-center justify-center gap-1 font-heading text-lg font-bold text-foreground">
                  <Star className="size-3.5 text-amber-400" />
                  <span>{stats.totalStars}+</span>
                </div>
                <p className="mt-0.5 font-mono text-[10px] uppercase tracking-wider text-muted-foreground">
                  GitHub Stars
                </p>
              </div>

              <div className="rounded-xl border border-border/70 bg-background/60 p-3 text-center">
                <div className="font-heading text-lg font-bold text-foreground">
                  {stats.memberSince}
                </div>
                <p className="mt-0.5 font-mono text-[10px] uppercase tracking-wider text-muted-foreground">
                  Active Since
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
