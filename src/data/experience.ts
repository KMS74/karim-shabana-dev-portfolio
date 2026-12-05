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
    highlights: [
      "Improved page load efficiency by 30% through rendering and asset optimizations.",
      "Built internal monitoring, incident management, and operations platforms.",
      "Integrated REST APIs and real-time data services with the backend team.",
    ],
    skills: ["React", "Next.js", "TypeScript", "REST APIs"],
  },
  {
    id: "passboard",
    role: "Frontend Developer",
    company: "Passboard",
    employmentType: "Full-time",
    period: "May 2023 – Sep 2024",
    duration: "1 yr 4 mos",
    location: "Cairo, Egypt · Hybrid",
    highlights: [
      "Co-built the Buyer and Organizer portals of a SaaS event ticketing platform.",
      "Shipped checkout, digital tickets, invitations, i18n, and timezone-aware events.",
      "Managed complex state and forms with Redux Toolkit, Formik, and Zod.",
    ],
    skills: ["React", "Next.js", "Redux Toolkit", "Zod"],
  },
  {
    id: "algoriza",
    role: "Frontend Developer Intern",
    company: "Algoriza",
    employmentType: "Internship",
    period: "Oct 2023 – Dec 2023",
    duration: "3 mos",
    location: "Cairo, Egypt · Remote",
    highlights: [
      "Built Vue 3 views with Pinia state management in a remote agile team.",
    ],
    skills: ["Vue.js", "Pinia"],
  },
];

export const EDUCATION: EducationItem[] = [
  {
    id: "iti",
    institution: "Information Technology Institute (ITI)",
    degree: "9-Month Professional Training Program",
    field: "Open-Source Application Development",
    period: "Oct 2022 – Jul 2023",
    credential: "ITI Certified",
    highlights: [
      "Intensive full-stack program covering web architecture, APIs, and databases.",
    ],
  },
  {
    id: "minufiya",
    institution: "Menoufia University",
    degree: "B.Sc. in Computer Science",
    field: "Computer Science",
    period: "Jul 2018 – Jul 2022",
    highlights: [
      "Algorithms, data structures, databases, and software engineering.",
    ],
  },
];
