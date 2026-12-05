"use client";

import { ArrowRight, CheckCircle2, Globe, Plane, Rocket } from "lucide-react";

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
      className="border-t border-border/60 py-20 sm:py-24"
    >
      <div className="mx-auto max-w-6xl space-y-10 px-4 sm:px-6 lg:px-8">
        <Reveal>
          <SectionHeader
            eyebrow="Work With Me"
            title="Three ways we can work together."
            description="Available for international remote teams, visa-sponsored relocation, and focused freelance builds."
          />
        </Reveal>

        <div className="grid gap-6 lg:grid-cols-3">
          {ENGAGEMENT_TRACKS.map((track, index) => {
            const Icon = TRACK_ICONS[track.id];
            const whatsappHref = `https://wa.me/${PROFILE.whatsappNumber}?text=${encodeURIComponent(track.whatsappMessage)}`;
            const isFreelance = track.id === "freelance";

            return (
              <Reveal key={track.id} delay={index * 0.06}>
                <SpotlightCard className="flex h-full flex-col justify-between p-6">
                  <div className="space-y-4">
                    <div className="flex items-start justify-between gap-3">
                      <div
                        className={cn(
                          "flex size-10 items-center justify-center rounded-xl border",
                          isFreelance
                            ? "border-accent-success/35 bg-accent-success/10 text-accent-success"
                            : "border-primary/30 bg-primary/10 text-primary",
                        )}
                      >
                        <Icon className="size-5" />
                      </div>
                      <Badge
                        variant="outline"
                        className="border-border/80 bg-background/60 font-mono text-[11px] text-muted-foreground"
                      >
                        {track.availability}
                      </Badge>
                    </div>

                    <div className="space-y-1.5">
                      <h3 className="font-heading text-xl font-bold tracking-tight text-foreground">
                        {track.title}
                      </h3>
                      <p className="text-sm leading-relaxed text-muted-foreground">
                        {track.subtitle}
                      </p>
                    </div>

                    <ul className="space-y-2 pt-1">
                      {track.highlights.map((bullet) => (
                        <li
                          key={bullet}
                          className="flex items-start gap-2 text-sm leading-relaxed text-foreground/90"
                        >
                          <CheckCircle2
                            className={cn(
                              "mt-0.5 size-4 shrink-0",
                              isFreelance
                                ? "text-accent-success"
                                : "text-primary",
                            )}
                          />
                          <span>{bullet}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="mt-6 flex items-center gap-2 border-t border-border/60 pt-4">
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
                        "size-9 shrink-0 rounded-xl border-accent-success/40 bg-accent-success/10 text-accent-success hover:border-accent-success/70 hover:bg-accent-success/15",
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
