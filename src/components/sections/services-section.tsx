"use client";

import {
  ArrowRight,
  Check,
  Gauge,
  Layout,
  Rocket,
  Server,
  ShieldCheck,
  Sparkles,
} from "lucide-react";

import { PROFILE } from "@/data/profile";
import { SERVICES } from "@/data/services";
import type { ContactInquiryType, ServiceItem } from "@/types/portfolio";
import { cn } from "@/lib/utils";
import { Badge } from "@/components/ui/badge";
import { Button, buttonVariants } from "@/components/ui/button";
import { Reveal } from "@/components/ui-custom/reveal";
import { SectionHeader } from "@/components/ui-custom/section-header";
import { SpotlightCard } from "@/components/ui-custom/spotlight-card";
import { WhatsAppIcon } from "@/components/ui-custom/social-icons";

const ICON_MAP = {
  rocket: Rocket,
  layout: Layout,
  server: Server,
  shield: ShieldCheck,
  sparkles: Sparkles,
  gauge: Gauge,
} as const;

export function ServicesSection() {
  const handleRequestService = (service: ServiceItem) => {
    const detail: { inquiryType: ContactInquiryType; subject: string } = {
      inquiryType: service.defaultInquiry,
      subject: `${service.title} Inquiry`,
    };
    window.dispatchEvent(
      new CustomEvent("portfolio:select-inquiry", { detail }),
    );
    const contactEl = document.getElementById("contact");
    if (contactEl) {
      contactEl.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  return (
    <section
      id="services"
      className="scroll-mt-20 border-t border-border/60 py-18 sm:py-22"
    >
      <div className="mx-auto max-w-6xl space-y-10 px-4 sm:px-6 lg:px-8">
        <Reveal>
          <SectionHeader
            eyebrow="Services"
            title="What I build for teams & clients."
            description="Focused frontend, full-stack, and MVP engineering services for remote teams and freelance products."
          />
        </Reveal>

        <div className="grid gap-5 md:grid-cols-2">
          {SERVICES.map((service, index) => {
            const Icon = ICON_MAP[service.iconName];
            const whatsappHref = `https://wa.me/${PROFILE.whatsappNumber}?text=${encodeURIComponent(service.whatsappMessage)}`;

            return (
              <Reveal key={service.id} delay={index * 0.05}>
                <SpotlightCard className="flex h-full flex-col justify-between p-6">
                  <div className="space-y-4">
                    <div className="flex items-center justify-between gap-3">
                      <div className="flex items-center gap-3">
                        <div className="flex size-10 items-center justify-center rounded-xl border border-primary/35 bg-primary/12 text-primary">
                          <Icon className="size-5" />
                        </div>
                        <h3 className="font-heading text-lg font-bold tracking-tight text-foreground">
                          {service.title}
                        </h3>
                      </div>
                      <Badge
                        variant="outline"
                        className="shrink-0 border-border/80 bg-background/50 font-mono text-[10px] uppercase text-muted-foreground"
                      >
                        {service.tag}
                      </Badge>
                    </div>

                    <p className="text-sm leading-relaxed text-muted-foreground">
                      {service.summary}
                    </p>

                    <ul className="space-y-1.5">
                      {service.deliverables.map((item) => (
                        <li
                          key={item}
                          className="flex items-start gap-2 text-xs leading-relaxed text-foreground/90"
                        >
                          <Check className="mt-0.5 size-3.5 shrink-0 text-cyber-cyan" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="mt-5 flex items-center gap-2 border-t border-border/60 pt-4">
                    <Button
                      type="button"
                      variant="outline"
                      size="sm"
                      onClick={() => handleRequestService(service)}
                      className="h-9 flex-1 gap-1.5 rounded-xl border-border/80 bg-background/50 text-xs font-semibold hover:border-primary/50 hover:text-primary"
                    >
                      <span>Inquire</span>
                      <ArrowRight className="size-3.5" />
                    </Button>

                    <a
                      href={whatsappHref}
                      target="_blank"
                      rel="noreferrer noopener"
                      aria-label={`WhatsApp about ${service.title}`}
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
