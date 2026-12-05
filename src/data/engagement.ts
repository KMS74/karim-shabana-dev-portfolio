import type { EngagementTrack } from "@/types/portfolio";

export const ENGAGEMENT_TRACKS: EngagementTrack[] = [
  {
    id: "remote",
    badge: "Remote",
    title: "Remote Full-Time",
    subtitle:
      "Async-ready Frontend & Full-Stack Engineer for distributed EU, UK, GCC & US-East teams.",
    availability: "2–4 weeks notice",
    highlights: [
      "Strong overlap with Europe (0–1h), GCC (+1–2h) & US East (4+ hrs).",
      "End-to-end ownership across React, Next.js, NestJS & Spring Boot.",
    ],
    ctaLabel: "Discuss Remote Role",
    whatsappMessage:
      "Hi Karim, I saw your portfolio and would like to discuss a remote Frontend / Full-Stack engineering role with you.",
    accent: "primary",
  },
  {
    id: "relocation",
    badge: "Relocation",
    title: "Europe & GCC Relocation",
    subtitle:
      "Open to visa-sponsored relocation to Europe (DE, NL, UK, IE) and the GCC (UAE, KSA).",
    availability: "EU · KSA · UAE",
    highlights: [
      "B.Sc. Computer Science (Minufiya) + ITI Diploma (visa-qualified).",
      "Ready to transition quickly with Immediate / 2–4 weeks notice.",
    ],
    ctaLabel: "Discuss Relocation",
    whatsappMessage:
      "Hi Karim, I'd like to discuss a relocation-sponsored Frontend / Full-Stack engineering opportunity (Europe / GCC) with you.",
    accent: "cyan",
  },
  {
    id: "freelance",
    badge: "Freelance",
    title: "Freelance Projects",
    subtitle:
      "Partnering with founders and teams to ship MVPs, dashboards, and UI modernizations.",
    availability: "Fixed or Retainer",
    highlights: [
      "Clear milestones, clean TypeScript code & fast iteration.",
      "Direct communication via WhatsApp, Slack, or email.",
    ],
    ctaLabel: "Scope a Project",
    whatsappMessage:
      "Hi Karim, I have a freelance / product project and would love to discuss scope, timeline, and availability with you.",
    accent: "emerald",
  },
];
