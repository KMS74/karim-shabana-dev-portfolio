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
      "Developing enterprise web applications, monitoring tools, and operational platforms with React, Next.js, and TypeScript.",
    highlights: [
      "Optimized rendering, asset delivery, and frontend performance, achieving a 30% improvement in page load efficiency.",
      "Built internal monitoring, incident management, and operational platforms supporting critical workflows.",
      "Integrated RESTful APIs and real-time data services in collaboration with backend engineering teams.",
    ],
    skills: ["React", "Next.js", "TypeScript", "REST APIs", "Performance"],
  },
  {
    id: "passboard",
    role: "Frontend Developer",
    company: "Passboard",
    employmentType: "Full-time",
    period: "May 2023 – Sep 2024",
    duration: "1 yr 4 mos",
    location: "Cairo, Egypt · Hybrid",
    summary:
      "Co-developed scalable Buyer and Organizer portals for a SaaS event management & ticketing platform.",
    highlights: [
      "Built secure ticket purchasing, order management, automated invitations, and digital ticketing workflows.",
      "Implemented multi-language support and timezone-aware event handling across buyer and organizer portals.",
      "Managed complex state and dynamic form validation using Redux Toolkit, Formik, and Zod.",
    ],
    skills: ["React", "Next.js", "TypeScript", "Redux Toolkit", "Formik", "Zod"],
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
      "Built reactive frontend modules using Vue.js and Pinia in a remote agile team.",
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
    degree: "9-Month Professional Training Program",
    field: "Open-Source Application Development Track",
    period: "Oct 2022 – Jul 2023",
    credential: "ITI Certified",
    highlights: [
      "Intensive full-stack engineering program in open-source web architectures, APIs, and databases.",
    ],
  },
  {
    id: "minufiya",
    institution: "Menoufia University",
    degree: "B.Sc. in Computer Science",
    field: "Computer Science · Grade: Good",
    period: "Jul 2018 – Jul 2022",
    highlights: [
      "Core foundations in algorithms, data structures, relational databases, and software engineering.",
    ],
  },
];
