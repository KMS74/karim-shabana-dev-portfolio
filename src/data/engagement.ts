import type { EngagementTrack } from "@/types/portfolio";

export const ENGAGEMENT_TRACKS: EngagementTrack[] = [
  {
    id: "remote",
    title: "Remote Full-Time",
    subtitle:
      "Frontend or full-stack engineer for distributed teams in the EU, UK, GCC, and US-East.",
    availability: "2–4 weeks notice",
    highlights: [
      "Great overlap with Europe and the GCC",
      "React, Next.js, NestJS & Spring Boot",
    ],
    ctaLabel: "Discuss a role",
    whatsappMessage:
      "Hi Karim, I saw your portfolio and would like to discuss a remote Frontend / Full-Stack engineering role with you.",
  },
  {
    id: "relocation",
    title: "Relocation",
    subtitle:
      "Open to visa-sponsored roles in Europe (DE, NL, UK, IE) and the GCC (UAE, KSA).",
    availability: "EU · UAE · KSA",
    highlights: [
      "B.Sc. Computer Science + ITI diploma",
      "Can start immediately or in 2–4 weeks",
    ],
    ctaLabel: "Discuss relocation",
    whatsappMessage:
      "Hi Karim, I'd like to discuss a relocation-sponsored Frontend / Full-Stack engineering opportunity (Europe / GCC) with you.",
  },
  {
    id: "freelance",
    title: "Freelance",
    subtitle:
      "MVPs, dashboards, APIs, and UI modernization for founders and product teams.",
    availability: "Fixed or retainer",
    highlights: [
      "Clear milestones & clean TypeScript",
      "Direct chat via WhatsApp, Slack, or email",
    ],
    ctaLabel: "Scope a project",
    whatsappMessage:
      "Hi Karim, I have a freelance / product project and would love to discuss scope, timeline, and availability with you.",
  },
];
