import type { ProfileConfig } from "@/types/portfolio";

const links = {
  github: "https://github.com/KMS74",
  linkedin: "https://www.linkedin.com/in/karem-shabana/",
  devto: "https://dev.to/kms74",
};

export const PROFILE: ProfileConfig = {
  name: "Karim Shabana",
  monogram: "KS",
  handle: "KMS74",
  title: "Software Engineer — Frontend & Full-Stack",
  shortRole: "Frontend & Full-Stack Engineer",
  headline: "Building scalable, user-centric web products from pixel to production.",
  bio: "Software Engineer specializing in React, Next.js, and TypeScript on the frontend, paired with Node.js, NestJS, Spring Boot, and PostgreSQL on the backend. Focused on clean architecture, high-craft UI systems, and production SaaS & enterprise workflows.",
  quote: "A good UI is like a joke — if you have to explain it, it's not that good.",
  location: "Cairo, Egypt · Open to Remote",
  timezone: "EET (UTC+2)",
  email: "karim.shabana.dev@gmail.com",
  phone: "+20115975233",
  phoneHref: "tel:+20115975233",
  whatsappNumber: "20115975233",
  whatsappUrl:
    "https://wa.me/20115975233?text=Hi%20Karim%2C%20I%20saw%20your%20portfolio%20and%20would%20love%20to%20discuss%20a%20hiring%20or%20work%20opportunity%20with%20you.",
  avatarUrl: "https://avatars.githubusercontent.com/u/51063078?v=4",
  availability: "Open to select opportunities",
  currentCompany: "IT-RANKS Technology",
  links,
  socials: [
    {
      key: "github",
      label: "GitHub",
      handle: "@KMS74",
      href: links.github,
    },
    {
      key: "linkedin",
      label: "LinkedIn",
      handle: "karem-shabana",
      href: links.linkedin,
    },
    {
      key: "devto",
      label: "Dev.to",
      handle: "@kms74",
      href: links.devto,
    },
  ],
};
