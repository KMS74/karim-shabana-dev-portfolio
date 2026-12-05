import type { ServiceItem } from "@/types/portfolio";

export const SERVICES: ServiceItem[] = [
  {
    id: "saas-mvp",
    title: "SaaS & Web App MVPs",
    tag: "Freelance",
    audience: "freelance",
    defaultInquiry: "freelance",
    iconName: "rocket",
    summary:
      "End-to-end product builds from Figma or spec to a fast, deployed Next.js web app.",
    deliverables: [
      "Full-stack Next.js, TypeScript & PostgreSQL build",
      "Auth, responsive UI & production deployment",
    ],
    whatsappMessage:
      "Hi Karim, I'm interested in your SaaS & Web App MVP freelance service and would love to discuss my project.",
  },
  {
    id: "frontend-architecture",
    title: "Frontend & Design Systems",
    tag: "Work & Freelance",
    audience: "both",
    defaultInquiry: "remote",
    iconName: "layout",
    summary:
      "Scalable React/Next.js frontends, reusable UI libraries, and Figma-to-code delivery.",
    deliverables: [
      "Modular Tailwind & shadcn/ui component systems",
      "Core Web Vitals tuning & clean state architecture",
    ],
    whatsappMessage:
      "Hi Karim, I'd like to discuss Frontend Architecture & UI Systems work with you.",
  },
  {
    id: "fullstack-apis",
    title: "Full-Stack APIs & Backends",
    tag: "Full-Stack",
    audience: "both",
    defaultInquiry: "remote",
    iconName: "server",
    summary:
      "Secure, maintainable REST APIs and relational schemas built for production scale.",
    deliverables: [
      "NestJS / Node.js or Spring Boot REST services",
      "PostgreSQL modeling, JWT auth & Docker setup",
    ],
    whatsappMessage:
      "Hi Karim, I'd like to discuss Full-Stack API & Backend engineering work with you.",
  },
  {
    id: "enterprise-ai",
    title: "Dashboards, RBAC & AI UX",
    tag: "Enterprise & AI",
    audience: "work",
    defaultInquiry: "remote",
    iconName: "sparkles",
    summary:
      "Role-based admin portals, real-time workflows, and practical Gemini/LLM features.",
    deliverables: [
      "RBAC portals, data tables & multi-step workflows",
      "Generative AI integrations like Roshetta.AI",
    ],
    whatsappMessage:
      "Hi Karim, I'd like to discuss Enterprise Dashboards or AI web integrations with you.",
  },
];
