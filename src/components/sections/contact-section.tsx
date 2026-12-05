"use client";

import * as React from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { toast } from "sonner";
import {
  ArrowUpRight,
  Check,
  Copy,
  Loader2,
  Mail,
  Phone,
  Send,
} from "lucide-react";

import { PROFILE } from "@/data/profile";
import {
  contactSchema,
  type ContactFormValues,
} from "@/lib/schemas/contact";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Reveal } from "@/components/ui-custom/reveal";
import { SectionHeader } from "@/components/ui-custom/section-header";
import { SpotlightCard } from "@/components/ui-custom/spotlight-card";
import { SocialPlatformIcon, WhatsAppIcon } from "@/components/ui-custom/social-icons";

export function ContactSection() {
  const [copied, setCopied] = React.useState<"email" | "phone" | null>(null);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<ContactFormValues>({
    resolver: zodResolver(contactSchema),
    defaultValues: {
      name: "",
      email: "",
      subject: "",
      message: "",
      website: "",
    },
  });

  const handleCopy = async (kind: "email" | "phone", value: string) => {
    try {
      await navigator.clipboard.writeText(value);
      setCopied(kind);
      toast.success(
        kind === "email"
          ? "Email copied to clipboard"
          : "Phone number copied to clipboard",
        { description: value },
      );
      setTimeout(() => setCopied(null), 2000);
    } catch {
      toast.error(`Unable to copy ${kind}.`);
    }
  };

  const onSubmit = async (values: ContactFormValues) => {
    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(values),
      });

      const data = (await response.json()) as {
        ok?: boolean;
        message?: string;
        error?: string;
      };

      if (!response.ok || !data.ok) {
        toast.error(data.error ?? "Failed to send message. Please try again.");
        return;
      }

      toast.success(data.message ?? "Message sent successfully!", {
        description: "Thanks for reaching out — I'll get back to you soon.",
      });
      reset();
    } catch {
      toast.error("Network error while sending your message.");
    }
  };

  return (
    <section
      id="contact"
      className="scroll-mt-20 border-t border-border/60 py-20 sm:py-24"
    >
      <div className="mx-auto max-w-6xl space-y-10 px-4 sm:px-6 lg:px-8">
        <Reveal>
          <SectionHeader
            eyebrow="Get in Touch"
            title="Let's build something together"
            description="Have a frontend or full-stack role, product idea, or engineering collaboration in mind? Send a message directly or connect on LinkedIn & GitHub."
          />
        </Reveal>

        <div className="grid gap-6 lg:grid-cols-12">
          {/* Left Column — Direct Contact & Socials */}
          <Reveal className="lg:col-span-5" delay={0.05}>
            <SpotlightCard className="flex h-full flex-col justify-between p-6 sm:p-7">
              <div className="space-y-6">
                <div className="space-y-3">
                  <span className="font-mono text-xs font-semibold uppercase tracking-wider text-primary">
                    Direct Contact
                  </span>

                  {/* Email */}
                  <div className="flex items-center justify-between gap-3 rounded-xl border border-border/80 bg-background/70 p-3.5">
                    <div className="flex min-w-0 items-center gap-2.5">
                      <Mail className="size-4 shrink-0 text-primary" />
                      <a
                        href={`mailto:${PROFILE.email}`}
                        className="truncate font-mono text-xs font-medium text-foreground hover:text-primary sm:text-sm"
                      >
                        {PROFILE.email}
                      </a>
                    </div>
                    <Button
                      type="button"
                      variant="outline"
                      size="icon-sm"
                      onClick={() => handleCopy("email", PROFILE.email)}
                      aria-label="Copy email address"
                      className="shrink-0"
                    >
                      {copied === "email" ? (
                        <Check className="size-3.5 text-primary" />
                      ) : (
                        <Copy className="size-3.5" />
                      )}
                    </Button>
                  </div>

                  {/* Phone */}
                  <div className="flex items-center justify-between gap-3 rounded-xl border border-border/80 bg-background/70 p-3.5">
                    <div className="flex min-w-0 items-center gap-2.5">
                      <Phone className="size-4 shrink-0 text-cyber-cyan" />
                      <a
                        href={PROFILE.phoneHref}
                        className="truncate font-mono text-xs font-medium text-foreground hover:text-primary sm:text-sm"
                      >
                        {PROFILE.phone}
                      </a>
                    </div>
                    <Button
                      type="button"
                      variant="outline"
                      size="icon-sm"
                      onClick={() => handleCopy("phone", PROFILE.phone)}
                      aria-label="Copy phone number"
                      className="shrink-0"
                    >
                      {copied === "phone" ? (
                        <Check className="size-3.5 text-primary" />
                      ) : (
                        <Copy className="size-3.5" />
                      )}
                    </Button>
                  </div>

                  {/* WhatsApp Hiring & Work CTA */}
                  <a
                    href={PROFILE.whatsappUrl}
                    target="_blank"
                    rel="noreferrer noopener"
                    className="group flex items-center justify-between gap-3 rounded-xl border border-emerald-500/35 bg-emerald-500/12 p-3.5 transition-all hover:border-emerald-500/65 hover:bg-emerald-500/18"
                  >
                    <div className="flex items-center gap-3">
                      <span className="flex size-9 shrink-0 items-center justify-center rounded-lg bg-emerald-500 text-white shadow-sm shadow-emerald-500/30">
                        <WhatsAppIcon className="size-5" />
                      </span>
                      <div>
                        <p className="text-sm font-semibold text-foreground">
                          Chat on WhatsApp
                        </p>
                        <p className="font-mono text-[11px] text-emerald-600 dark:text-emerald-400">
                          Fast response for hiring &amp; work
                        </p>
                      </div>
                    </div>
                    <ArrowUpRight className="size-4 text-emerald-500 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </a>
                </div>

                <div className="space-y-3">
                  <span className="font-mono text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                    Social Profiles
                  </span>
                  <div className="grid gap-2.5">
                    {PROFILE.socials.map((social) => (
                      <a
                        key={social.key}
                        href={social.href}
                        target="_blank"
                        rel="noreferrer noopener"
                        className="group flex items-center justify-between rounded-xl border border-border/70 bg-background/50 px-3.5 py-2.5 transition-colors hover:border-primary/40 hover:bg-primary/5"
                      >
                        <div className="flex items-center gap-3">
                          <SocialPlatformIcon
                            platform={social.key}
                            className="size-4 text-primary"
                          />
                          <div>
                            <p className="text-sm font-medium text-foreground">
                              {social.label}
                            </p>
                            <p className="font-mono text-xs text-muted-foreground">
                              {social.handle}
                            </p>
                          </div>
                        </div>
                        <ArrowUpRight className="size-4 text-muted-foreground transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-primary" />
                      </a>
                    ))}
                  </div>
                </div>
              </div>

              <p className="mt-6 border-t border-border/60 pt-4 font-mono text-xs text-muted-foreground">
                Typically responds within 24 hours · {PROFILE.timezone}
              </p>
            </SpotlightCard>
          </Reveal>

          {/* Right Column — Validated Contact Form */}
          <Reveal className="lg:col-span-7" delay={0.1}>
            <SpotlightCard className="p-6 sm:p-7">
              <form
                onSubmit={handleSubmit(onSubmit)}
                noValidate
                className="space-y-5"
              >
                {/* Honeypot anti-spam field */}
                <div className="hidden" aria-hidden="true">
                  <label htmlFor="website">Website</label>
                  <input
                    id="website"
                    type="text"
                    tabIndex={-1}
                    autoComplete="off"
                    {...register("website")}
                  />
                </div>

                <div className="grid gap-5 sm:grid-cols-2">
                  <div className="space-y-2">
                    <Label htmlFor="contact-name">Your Name</Label>
                    <Input
                      id="contact-name"
                      placeholder="Alex Mercer"
                      aria-invalid={Boolean(errors.name)}
                      {...register("name")}
                    />
                    {errors.name ? (
                      <p className="text-xs text-destructive">
                        {errors.name.message}
                      </p>
                    ) : null}
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="contact-email">Email Address</Label>
                    <Input
                      id="contact-email"
                      type="email"
                      placeholder="alex@company.com"
                      aria-invalid={Boolean(errors.email)}
                      {...register("email")}
                    />
                    {errors.email ? (
                      <p className="text-xs text-destructive">
                        {errors.email.message}
                      </p>
                    ) : null}
                  </div>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="contact-subject">Subject</Label>
                  <Input
                    id="contact-subject"
                    placeholder="Frontend / Full-Stack opportunity or project inquiry"
                    aria-invalid={Boolean(errors.subject)}
                    {...register("subject")}
                  />
                  {errors.subject ? (
                    <p className="text-xs text-destructive">
                      {errors.subject.message}
                    </p>
                  ) : null}
                </div>

                <div className="space-y-2">
                  <Label htmlFor="contact-message">Message</Label>
                  <Textarea
                    id="contact-message"
                    rows={5}
                    placeholder="Share a bit about your team, product, timeline, or question..."
                    aria-invalid={Boolean(errors.message)}
                    {...register("message")}
                  />
                  {errors.message ? (
                    <p className="text-xs text-destructive">
                      {errors.message.message}
                    </p>
                  ) : null}
                </div>

                <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
                  <p className="font-mono text-xs text-muted-foreground">
                    Validated with Zod · Delivered to {PROFILE.email}
                  </p>
                  <Button
                    type="submit"
                    size="lg"
                    disabled={isSubmitting}
                    className="h-10 gap-2 px-6 font-medium"
                  >
                    {isSubmitting ? (
                      <>
                        <Loader2 className="size-4 animate-spin" />
                        <span>Sending...</span>
                      </>
                    ) : (
                      <>
                        <Send className="size-4" />
                        <span>Send Message</span>
                      </>
                    )}
                  </Button>
                </div>
              </form>
            </SpotlightCard>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
