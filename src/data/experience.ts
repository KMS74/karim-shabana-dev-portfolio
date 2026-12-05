import type { EducationItem, ExperienceItem } from "@/types/portfolio";

export const EXPERIENCES: ExperienceItem[] = [
  {
    id: "it-ranks",
    role: "Frontend Developer",
    company: "IT-RANKS Technology",
    employmentType: "Full-time",
    period: "Sep 2024 – Present",
    duration: "2+ yrs",
    location: "Cairo, Egypt · Hybrid",
    current: true,
    summary:
      "Building production web applications with React, Next.js, and TypeScript.",
    highlights: [
      "Built reusable UI component libraries and modular frontend architectures.",
      "Integrated REST APIs covering auth, data fetching, validation, and complex states.",
      "Delivered real-time dashboards, RBAC permissions, and enterprise workflows with cross-functional teams.",
    ],
    skills: ["React", "Next.js", "TypeScript", "React Native", "RBAC"],
  },
  {
    id: "passboard",
    role: "Frontend Developer",
    company: "Passboard",
    employmentType: "Full-time",
    period: "Jan 2023 – Sep 2024",
    duration: "1 yr 9 mos",
    location: "Cairo, Egypt · Hybrid",
    summary:
      "Developed a customer-facing event discovery and ticketing SaaS platform.",
    highlights: [
      "Shipped event search, ticket checkout, order tracking, and organizer follow/like flows.",
      "Translated Figma designs into responsive interfaces using structured Git workflows.",
    ],
    skills: ["React", "TypeScript", "SaaS", "Figma", "Git"],
  },
  {
    id: "algoriza",
    role: "Frontend Developer Intern",
    company: "Algoriza",
    employmentType: "Internship",
    period: "Oct 2023 – Dec 2023",
    duration: "3 mos",
    location: "Cairo, Egypt · Remote",
    summary:
      "Built reactive frontend modules using Vue.js and Pinia in a remote team.",
    highlights: [
      "Implemented Vue 3 views and centralized Pinia state management with clean code reviews.",
    ],
    skills: ["Vue.js", "Pinia", "JavaScript"],
  },
];

export const EDUCATION: EducationItem[] = [
  {
    id: "iti",
    institution: "Information Technology Institute (ITI)",
    degree: "Diploma",
    field: "Open Source Application Development",
    period: "Oct 2022 – Jun 2023",
    credential: "ITI Certified",
    highlights: [
      "9-month intensive full-stack engineering diploma in open-source web architectures and databases.",
    ],
  },
  {
    id: "minufiya",
    institution: "Minufiya University",
    degree: "B.Sc. Computers and Information",
    field: "Computer Science",
    period: "Sep 2018 – Jul 2022",
    highlights: [
      "Core foundations in algorithms, data structures, databases, and software engineering.",
    ],
  },
];
