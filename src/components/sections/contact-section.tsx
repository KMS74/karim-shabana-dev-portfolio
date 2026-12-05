"use client";

import * as React from "react";
import Link from "next/link";
import { useForm, useWatch } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { toast } from "sonner";
import {
  AlertCircle,
  ArrowUpRight,
  Check,
  Copy,
  FileText,
  Globe,
  Loader2,
  Mail,
  MessageSquare,
  Phone,
  Plane,
  Rocket,
  Send,
} from "lucide-react";

import { PROFILE } from "@/data/profile";
import type { ContactInquiryType } from "@/types/portfolio";
import { cn } from "@/lib/utils";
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
import { WhatsAppIcon } from "@/components/ui-custom/social-icons";

const INQUIRY_OPTIONS: {
  id: ContactInquiryType;
  label: string;
  icon: typeof Globe;
  subjectPlaceholder: string;
}[] = [
  {
    id: "remote",
    label: "Remote Role",
    icon: Globe,
    subjectPlaceholder: "Frontend or Full-Stack Remote Role",
  },
  {
    id: "relocation",
    label: "Relocation (EU / GCC)",
    icon: Plane,
    subjectPlaceholder: "Relocation Role (Germany / UAE / KSA...)",
  },
  {
    id: "freelance",
    label: "Freelance",
    icon: Rocket,
    subjectPlaceholder: "Next.js / Full-Stack MVP or Product Build",
  },
  {
    id: "general",
    label: "General",
    icon: MessageSquare,
    subjectPlaceholder: "Collaboration or question",
  },
];

const BUDGET_RANGES = [
  "< $2k",
  "$2k – $5k",
  "$5k – $10k",
  "$10k+",
  "Hourly / Flexible",
];

export function ContactSection() {
  const [copied, setCopied] = React.useState<"email" | "phone" | null>(null);
  const [deliveryFallback, setDeliveryFallback] = React.useState<{
    error: string;
    mailtoHref: string;
    whatsappHref: string;
  } | null>(null);

  const {
    register,
    handleSubmit,
    reset,
    setValue,
    control,
    formState: { errors, isSubmitting },
  } = useForm<ContactFormValues>({
    resolver: zodResolver(contactSchema),
    defaultValues: {
      inquiryType: "remote",
      name: "",
      email: "",
      companyOrLocation: "",
      budgetRange: "",
      subject: "",
      message: "",
      website: "",
    },
  });

  const inquiryType =
    useWatch({ control, name: "inquiryType" }) ?? "remote";
  const selectedBudget =
    useWatch({ control, name: "budgetRange" }) ?? "";

  React.useEffect(() => {
    const onSelectInquiry = (event: Event) => {
      const custom = event as CustomEvent<
        ContactInquiryType | { inquiryType: ContactInquiryType; subject?: string }
      >;
      if (!custom.detail) return;
      if (typeof custom.detail === "string") {
        setValue("inquiryType", custom.detail, { shouldDirty: true });
      } else {
        setValue("inquiryType", custom.detail.inquiryType, { shouldDirty: true });
        if (custom.detail.subject) {
          setValue("subject", custom.detail.subject, { shouldDirty: true });
        }
      }
    };

    window.addEventListener("portfolio:select-inquiry", onSelectInquiry);
    return () =>
      window.removeEventListener("portfolio:select-inquiry", onSelectInquiry);
  }, [setValue]);

  const activeOption =
    INQUIRY_OPTIONS.find((opt) => opt.id === inquiryType) ?? INQUIRY_OPTIONS[0];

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
    setDeliveryFallback(null);

    const buildFallbackLinks = () => {
      const fullSubject = `[${activeOption.label}] ${values.subject}`;
      const bodyParts = [
        `Hi Karim,`,
        ``,
        values.message,
        ``,
        `---`,
        `From: ${values.name} (${values.email})`,
        values.companyOrLocation
          ? `Company / Location: ${values.companyOrLocation}`
          : null,
        values.budgetRange ? `Estimated Budget: ${values.budgetRange}` : null,
      ]
        .filter((line): line is string => line !== null)
        .join("\n");

      return {
        mailtoHref: `mailto:${PROFILE.email}?subject=${encodeURIComponent(fullSubject)}&body=${encodeURIComponent(bodyParts)}`,
        whatsappHref: `https://wa.me/${PROFILE.whatsappNumber}?text=${encodeURIComponent(`${fullSubject}\n\n${bodyParts}`)}`,
      };
    };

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
        const errorMessage =
          data.error ?? "Failed to send message. Please try again.";
        toast.error(errorMessage);
        const links = buildFallbackLinks();
        setDeliveryFallback({ error: errorMessage, ...links });
        return;
      }

      toast.success(data.message ?? "Email sent! Thanks for reaching out.", {
        description: "I'll get back to you within 24 hours.",
      });
      reset({
        inquiryType,
        name: "",
        email: "",
        companyOrLocation: "",
        budgetRange: "",
        subject: "",
        message: "",
        website: "",
      });
    } catch {
      const errorMessage = "Network error while sending your message.";
      toast.error(errorMessage);
      const links = buildFallbackLinks();
      setDeliveryFallback({ error: errorMessage, ...links });
    }
  };

  return (
    <section
      id="contact"
      className="border-t border-border/60 pt-20 pb-24 sm:py-24"
    >
      <div className="mx-auto max-w-6xl space-y-10 px-4 sm:px-6 lg:px-8">
        <Reveal>
          <SectionHeader
            eyebrow="Contact"
            title="Let's build something together."
            description="Send a message below or reach out directly via email or WhatsApp."
          />
        </Reveal>

        <div className="grid gap-6 lg:grid-cols-12">
          {/* Left Column — Direct Contact */}
          <Reveal className="lg:col-span-5" delay={0.05}>
            <SpotlightCard
              interactive={false}
              className="flex h-full flex-col justify-between p-6 sm:p-7"
            >
              <div className="space-y-4">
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
                    <Phone className="size-4 shrink-0 text-primary" />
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

                {/* WhatsApp CTA */}
                <a
                  href={PROFILE.whatsappUrl}
                  target="_blank"
                  rel="noreferrer noopener"
                  className="group flex items-center justify-between gap-3 rounded-xl border border-accent-success/35 bg-accent-success/10 p-3.5 transition-colors hover:border-accent-success/65 hover:bg-accent-success/15"
                >
                  <div className="flex items-center gap-3">
                    <span className="flex size-9 shrink-0 items-center justify-center rounded-lg bg-emerald-700 text-white shadow-sm">
                      <WhatsAppIcon className="size-5" />
                    </span>
                    <div>
                      <p className="text-sm font-semibold text-foreground">
                        Chat on WhatsApp
                      </p>
                      <p className="font-mono text-[11px] text-accent-success">
                        Fast response for hiring &amp; projects
                      </p>
                    </div>
                  </div>
                  <ArrowUpRight className="size-4 text-accent-success transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </a>
              </div>

              <div className="mt-6 space-y-2.5 border-t border-border/60 pt-4 text-xs text-muted-foreground">
                <p>
                  Notice: Immediate–4 wks · EN / AR · {PROFILE.timezone}
                </p>
                <div className="flex items-center justify-between gap-2">
                  <span className="font-mono">Replies within 24h</span>
                  <Link
                    href="/resume"
                    className="inline-flex items-center gap-1 font-mono font-medium text-primary hover:underline"
                  >
                    <FileText className="size-3.5" />
                    Resume / PDF
                  </Link>
                </div>
              </div>
            </SpotlightCard>
          </Reveal>

          {/* Right Column — Contact Form */}
          <Reveal className="lg:col-span-7" delay={0.1}>
            <SpotlightCard interactive={false} className="p-6 sm:p-7">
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

                {/* Inquiry Type Selector */}
                <div className="space-y-2">
                  <Label>Topic</Label>
                  <div className="flex flex-wrap gap-2">
                    {INQUIRY_OPTIONS.map((option) => {
                      const Icon = option.icon;
                      const active = inquiryType === option.id;
                      return (
                        <button
                          key={option.id}
                          type="button"
                          onClick={() =>
                            setValue("inquiryType", option.id, {
                              shouldDirty: true,
                            })
                          }
                          aria-pressed={active}
                          className={cn(
                            "inline-flex items-center justify-center gap-1.5 rounded-xl border px-3 py-2 text-xs font-medium whitespace-nowrap transition-colors",
                            active
                              ? "border-primary bg-primary/12 text-primary shadow-xs dark:text-accent-foreground"
                              : "border-border/80 bg-background/50 text-muted-foreground hover:border-primary/40 hover:text-foreground",
                          )}
                        >
                          <Icon className="size-3.5 shrink-0" />
                          <span>{option.label}</span>
                        </button>
                      );
                    })}
                  </div>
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

                {inquiryType === "remote" || inquiryType === "relocation" ? (
                  <div className="space-y-2">
                    <Label htmlFor="contact-company">
                      Company &amp; Location{" "}
                      <span className="font-normal text-muted-foreground">
                        (optional)
                      </span>
                    </Label>
                    <Input
                      id="contact-company"
                      placeholder={
                        inquiryType === "relocation"
                          ? "e.g., Acme GmbH · Berlin / Dubai"
                          : "e.g., Acme Labs · Remote (EU / US-East)"
                      }
                      {...register("companyOrLocation")}
                    />
                  </div>
                ) : null}

                {inquiryType === "freelance" ? (
                  <div className="space-y-2">
                    <Label>
                      Estimated Budget{" "}
                      <span className="font-normal text-muted-foreground">
                        (optional)
                      </span>
                    </Label>
                    <div className="flex flex-wrap gap-2">
                      {BUDGET_RANGES.map((range) => {
                        const active = selectedBudget === range;
                        return (
                          <button
                            key={range}
                            type="button"
                            onClick={() =>
                              setValue("budgetRange", active ? "" : range, {
                                shouldDirty: true,
                              })
                            }
                            aria-pressed={active}
                            className={cn(
                              "rounded-lg border px-3 py-1.5 font-mono text-xs transition-colors",
                              active
                                ? "border-accent-success/60 bg-accent-success/10 text-accent-success"
                                : "border-border/80 bg-background/50 text-muted-foreground hover:border-primary/40 hover:text-foreground",
                            )}
                          >
                            {range}
                          </button>
                        );
                      })}
                    </div>
                  </div>
                ) : null}

                <div className="space-y-2">
                  <Label htmlFor="contact-subject">Subject</Label>
                  <Input
                    id="contact-subject"
                    placeholder={activeOption.subjectPlaceholder}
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
                    rows={4}
                    placeholder="Share a bit about the role, project scope, or timeline..."
                    aria-invalid={Boolean(errors.message)}
                    {...register("message")}
                  />
                  {errors.message ? (
                    <p className="text-xs text-destructive">
                      {errors.message.message}
                    </p>
                  ) : null}
                </div>

                {deliveryFallback ? (
                  <div
                    role="alert"
                    className="space-y-3 rounded-xl border border-accent-amber/35 bg-accent-amber/10 p-4 text-xs"
                  >
                    <div className="flex items-start gap-2.5 text-accent-amber">
                      <AlertCircle className="mt-0.5 size-4 shrink-0" />
                      <p className="leading-relaxed">{deliveryFallback.error}</p>
                    </div>
                    <div className="flex flex-wrap gap-2">
                      <a
                        href={deliveryFallback.mailtoHref}
                        className="inline-flex items-center gap-1.5 rounded-lg border border-primary/40 bg-primary/12 px-3 py-1.5 font-medium text-primary hover:bg-primary/20 dark:text-accent-foreground"
                      >
                        <Mail className="size-3.5" />
                        <span>Open in Email App</span>
                      </a>
                      <a
                        href={deliveryFallback.whatsappHref}
                        target="_blank"
                        rel="noreferrer noopener"
                        className="inline-flex items-center gap-1.5 rounded-lg border border-accent-success/40 bg-accent-success/10 px-3 py-1.5 font-medium text-accent-success hover:bg-accent-success/20"
                      >
                        <WhatsAppIcon className="size-3.5" />
                        <span>Send via WhatsApp</span>
                      </a>
                    </div>
                  </div>
                ) : null}

                <div className="flex justify-end pt-1">
                  <Button
                    type="submit"
                    size="lg"
                    disabled={isSubmitting}
                    className="h-10 gap-2 rounded-xl px-6 font-medium"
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
