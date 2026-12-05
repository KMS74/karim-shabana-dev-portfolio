"use client";

import Link from "next/link";
import {
  ArrowRight,
  CheckCircle2,
  FileText,
  Globe,
  Plane,
  Rocket,
} from "lucide-react";

import { ENGAGEMENT_TRACKS } from "@/data/engagement";
import { PROFILE } from "@/data/profile";
import type { ContactInquiryType } from "@/types/portfolio";
import { cn } from "@/lib/utils";
import { Badge } from "@/components/ui/badge";
import { Button, buttonVariants } from "@/components/ui/button";
import { Reveal } from "@/components/ui-custom/reveal";
import { SectionHeader } from "@/components/ui-custom/section-header";
import { SpotlightCard } from "@/components/ui-custom/spotlight-card";
import { WhatsAppIcon } from "@/components/ui-custom/social-icons";

const TRACK_ICONS = {
  remote: Globe,
  relocation: Plane,
  freelance: Rocket,
} as const;

export function EngagementSection() {
  const handleSelectTrack = (trackId: ContactInquiryType) => {
    window.dispatchEvent(
      new CustomEvent("portfolio:select-inquiry", { detail: trackId }),
    );
    const contactEl = document.getElementById("contact");
    if (contactEl) {
      contactEl.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  return (
    <section
      id="work-with-me"
      className="scroll-mt-20 border-t border-border/60 py-20 sm:py-24"
    >
      <div className="mx-auto max-w-6xl space-y-12 px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <Reveal>
            <SectionHeader
              eyebrow="05 // Work With Me"
              title="Built for remote teams, global relocation & freelance launches."
              description="Whether you're hiring for an international remote team, sponsoring relocation to Europe or the GCC, or shipping a product MVP — here's how we can work together."
            />
          </Reveal>

          <Reveal delay={0.08}>
            <div className="flex flex-wrap items-center gap-2.5">
              <Badge
                variant="outline"
                className="rounded-full border-primary/35 bg-primary/10 px-3 py-1 font-mono text-xs text-primary"
              >
                {PROFILE.noticePeriod}
              </Badge>
              <Link
                href="/resume"
                className={cn(
                  buttonVariants({ variant: "outline", size: "sm" }),
                  "gap-1.5 rounded-xl border-border/80 glass-pill hover:border-primary/50",
                )}
              >
                <FileText className="size-3.5 text-primary" />
                <span>View / Print Resume</span>
              </Link>
            </div>
          </Reveal>
        </div>

        <div className="grid gap-6 lg:grid-cols-3">
          {ENGAGEMENT_TRACKS.map((track, index) => {
            const Icon = TRACK_ICONS[track.id];
            const whatsappHref = `https://wa.me/${PROFILE.whatsappNumber}?text=${encodeURIComponent(track.whatsappMessage)}`;

            const accentStyles =
              track.accent === "cyan"
                ? {
                    iconBg:
                      "border-cyber-cyan/35 bg-cyber-cyan/12 text-cyber-cyan",
                    badge:
                      "border-cyber-cyan/35 bg-cyber-cyan/10 text-cyber-cyan",
                    check: "text-cyber-cyan",
                  }
                : track.accent === "emerald"
                  ? {
                      iconBg:
                        "border-emerald-500/35 bg-emerald-500/12 text-emerald-500 dark:text-emerald-400",
                      badge:
                        "border-emerald-500/35 bg-emerald-500/10 text-emerald-600 dark:text-emerald-400",
                      check: "text-emerald-500 dark:text-emerald-400",
                    }
                  : {
                      iconBg: "border-primary/35 bg-primary/12 text-primary",
                      badge: "border-primary/35 bg-primary/10 text-primary",
                      check: "text-primary",
                    };

            return (
              <Reveal key={track.id} delay={index * 0.07}>
                <SpotlightCard className="flex h-full flex-col justify-between p-6">
                  <div className="space-y-5">
                    <div className="flex items-start justify-between gap-3">
                      <div
                        className={cn(
                          "flex size-11 items-center justify-center rounded-2xl border",
                          accentStyles.iconBg,
                        )}
                      >
                        <Icon className="size-5" />
                      </div>
                      <Badge
                        variant="outline"
                        className={cn("font-mono text-[11px]", accentStyles.badge)}
                      >
                        {track.availability}
                      </Badge>
                    </div>

                    <div className="space-y-2">
                      <p className="font-mono text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">
                        {track.badge}
                      </p>
                      <h3 className="font-heading text-xl font-bold tracking-tight text-foreground">
                        {track.title}
                      </h3>
                      <p className="text-sm leading-relaxed text-muted-foreground">
                        {track.subtitle}
                      </p>
                    </div>

                    <ul className="space-y-2.5 pt-1">
                      {track.highlights.map((bullet) => (
                        <li
                          key={bullet}
                          className="flex items-start gap-2.5 text-xs leading-relaxed text-foreground/90 sm:text-sm"
                        >
                          <CheckCircle2
                            className={cn(
                              "mt-0.5 size-4 shrink-0",
                              accentStyles.check,
                            )}
                          />
                          <span>{bullet}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="mt-6 flex items-center gap-2 border-t border-border/60 pt-5">
                    <Button
                      type="button"
                      size="sm"
                      onClick={() => handleSelectTrack(track.id)}
                      className="h-9 flex-1 gap-1.5 rounded-xl font-semibold"
                    >
                      <span>{track.ctaLabel}</span>
                      <ArrowRight className="size-3.5" />
                    </Button>

                    <a
                      href={whatsappHref}
                      target="_blank"
                      rel="noreferrer noopener"
                      aria-label={`WhatsApp about ${track.title}`}
                      className={cn(
                        buttonVariants({ variant: "outline", size: "icon" }),
                        "size-9 shrink-0 rounded-xl border-emerald-500/40 bg-emerald-500/10 text-emerald-600 hover:border-emerald-500/70 hover:bg-emerald-500/18 dark:text-emerald-400",
                      )}
                    >
                      <WhatsAppIcon className="size-4" />
                    </a>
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
