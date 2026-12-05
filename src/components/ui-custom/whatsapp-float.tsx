"use client";

import * as React from "react";
import { AnimatePresence, motion } from "motion/react";
import { ArrowUpRight, Code2, Globe, Phone, Plane, X } from "lucide-react";

import { PROFILE } from "@/data/profile";
import { WhatsAppIcon } from "@/components/ui-custom/social-icons";

const WHATSAPP_TOPICS = [
  {
    id: "remote",
    label: "Remote Full-Time Role",
    subtitle: "Frontend or Full-Stack remote teams",
    icon: Globe,
    message:
      "Hi Karim, I saw your portfolio and would like to discuss a remote Frontend / Full-Stack engineering role with you.",
  },
  {
    id: "relocation",
    label: "Relocation Role (EU / GCC)",
    subtitle: "Europe, UAE & KSA visa-sponsored roles",
    icon: Plane,
    message:
      "Hi Karim, I'd like to discuss a relocation-sponsored Frontend / Full-Stack engineering opportunity (Europe / GCC) with you.",
  },
  {
    id: "freelance",
    label: "Freelance / Project Work",
    subtitle: "Scope a web app, SaaS, or MVP build",
    icon: Code2,
    message:
      "Hi Karim, I have a freelance / product project I'd love to collaborate on with you.",
  },
];

function buildWhatsAppHref(message: string) {
  return `https://wa.me/${PROFILE.whatsappNumber}?text=${encodeURIComponent(message)}`;
}

export function WhatsAppFloat() {
  const [open, setOpen] = React.useState(false);

  React.useEffect(() => {
    if (!open) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [open]);

  return (
    <div
      data-whatsapp-float="true"
      className="fixed right-4 bottom-4 z-40 flex flex-col items-end gap-3 sm:right-5 sm:bottom-5"
    >
      <AnimatePresence>
        {open ? (
          <motion.div
            initial={{ opacity: 0, y: 14, scale: 0.94 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 10, scale: 0.95 }}
            transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
            role="dialog"
            aria-label="WhatsApp quick chat for hiring and work"
            className="w-[310px] max-w-[calc(100vw-2.5rem)] overflow-hidden rounded-2xl border border-emerald-500/35 bg-popover/95 shadow-2xl backdrop-blur-2xl"
          >
            {/* Header */}
            <div className="flex items-center justify-between gap-3 border-b border-border/70 bg-emerald-500/10 px-4 py-3">
              <div className="flex items-center gap-2.5">
                <span className="flex size-9 items-center justify-center rounded-xl bg-emerald-500 text-white shadow-sm shadow-emerald-500/30">
                  <WhatsAppIcon className="size-5" />
                </span>
                <div>
                  <p className="font-heading text-sm font-bold text-foreground">
                    {PROFILE.name}
                  </p>
                  <p className="font-mono text-[11px] text-accent-success">
                    WhatsApp · Hiring &amp; Work
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setOpen(false)}
                aria-label="Close WhatsApp menu"
                className="rounded-lg p-1 text-muted-foreground transition-colors hover:bg-muted/70 hover:text-foreground"
              >
                <X className="size-4" />
              </button>
            </div>

            {/* Quick Pre-filled Topics */}
            <div className="space-y-2 p-3">
              <p className="px-1 font-mono text-[11px] text-muted-foreground">
                Pick a topic to start a WhatsApp chat:
              </p>

              {WHATSAPP_TOPICS.map((topic) => {
                const Icon = topic.icon;
                return (
                  <a
                    key={topic.id}
                    href={buildWhatsAppHref(topic.message)}
                    target="_blank"
                    rel="noreferrer noopener"
                    onClick={() => setOpen(false)}
                    className="group flex items-center justify-between gap-3 rounded-xl border border-border/70 bg-background/55 px-3 py-2.5 transition-all hover:border-emerald-500/45 hover:bg-emerald-500/8"
                  >
                    <div className="flex items-center gap-2.5">
                      <span className="flex size-8 shrink-0 items-center justify-center rounded-lg bg-accent-success/12 text-accent-success">
                        <Icon className="size-4" />
                      </span>
                      <div>
                        <p className="text-xs font-semibold text-foreground">
                          {topic.label}
                        </p>
                        <p className="text-[11px] text-muted-foreground">
                          {topic.subtitle}
                        </p>
                      </div>
                    </div>
                    <ArrowUpRight className="size-3.5 shrink-0 text-muted-foreground transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-accent-success" />
                  </a>
                );
              })}
            </div>

            {/* Direct Phone Call Footer */}
            <div className="flex items-center justify-between border-t border-border/70 bg-background/40 px-4 py-2.5">
              <span className="font-mono text-[11px] text-muted-foreground">
                {PROFILE.phone}
              </span>
              <a
                href={PROFILE.phoneHref}
                className="inline-flex items-center gap-1.5 font-mono text-xs font-medium text-primary hover:underline"
              >
                <Phone className="size-3" />
                <span>Call directly</span>
              </a>
            </div>
          </motion.div>
        ) : null}
      </AnimatePresence>

      {/* Floating Toggle Pill */}
      <button
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        aria-label="Open WhatsApp chat for hiring and work"
        aria-expanded={open}
        className="group inline-flex size-12 items-center justify-center gap-2.5 rounded-full border border-emerald-500/40 bg-emerald-600 text-sm font-semibold text-white shadow-lg shadow-emerald-600/30 transition-all hover:-translate-y-0.5 hover:bg-emerald-500 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-400 sm:h-12 sm:w-auto sm:px-4"
      >
        <span className="relative flex size-5 items-center justify-center">
          <WhatsAppIcon className="size-5" />
          <span className="absolute -top-0.5 -right-0.5 size-2 rounded-full bg-white ring-2 ring-emerald-500" />
        </span>
        <span className="hidden sm:inline">WhatsApp</span>
      </button>
    </div>
  );
}
