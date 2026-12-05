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
      "Building and maintaining production web applications using React, Next.js, TypeScript, and scalable modular frontend architecture.",
    highlights: [
      "Engineered reusable UI component libraries and frontend modules to standardize UX consistency and accelerate feature delivery.",
      "Integrated production frontends with REST APIs and backend services covering authentication, data fetching, form validation, and complex stateful workflows.",
      "Collaborated across backend, UI/UX, QA, and product teams on application architecture, technical decisions, performance optimization, and production releases.",
      "Delivered enterprise features involving real-time data streams, role-based access control (RBAC), analytics dashboards, and multi-step business workflows.",
    ],
    skills: [
      "React.js",
      "Next.js",
      "TypeScript",
      "React Native",
      "REST APIs",
      "RBAC",
      "Enterprise Dashboards",
    ],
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
      "Developed a customer-facing event discovery and ticketing SaaS platform connecting attendees with event organizers.",
    highlights: [
      "Built core buyer workflows allowing users to search and discover organizer events, inspect event pages, purchase tickets, and track orders.",
      "Implemented interactive engagement features including following organizers and liking/saving events with responsive, Figma-faithful UI.",
      "Worked closely with design and product teams using structured Git workflows and component-driven frontend architecture.",
    ],
    skills: ["React", "TypeScript", "SaaS", "Figma", "Git", "Event Ticketing"],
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
      "Contributed to remote frontend product engineering using Vue.js and Pinia state management.",
    highlights: [
      "Built reactive UI views and modular components with Vue 3 and centralized store patterns using Pinia.",
      "Practiced remote agile engineering workflows, code reviews, and clean state synchronization.",
    ],
    skills: ["Vue.js", "Pinia", "JavaScript", "Frontend Architecture"],
  },
];

export const EDUCATION: EducationItem[] = [
  {
    id: "iti",
    institution: "Information Technology Institute (ITI)",
    degree: "Diploma",
    field: "Open Source Application Development",
    period: "Oct 2022 – Jun 2023",
    credential: "ITI Certified · 9-Month Intensive Track",
    highlights: [
      "Completed Egypt's premier intensive full-stack engineering program specializing in open-source technologies, web architectures, databases, and agile team delivery.",
    ],
  },
  {
    id: "minufiya",
    institution: "Minufiya University",
    degree: "Bachelor of Computers and Information",
    field: "Computer Science",
    period: "Sep 2018 – Jul 2022",
    highlights: [
      "Graduated with a Computer Science major covering algorithms, data structures, software engineering, operating systems, and relational databases.",
    ],
  },
];
