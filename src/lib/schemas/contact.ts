import { z } from "zod";

export const contactSchema = z.object({
  inquiryType: z
    .enum(["remote", "relocation", "freelance", "general"])
    .default("remote"),
  name: z
    .string()
    .trim()
    .min(2, "Please enter at least 2 characters for your name.")
    .max(80, "Name must be under 80 characters."),
  email: z.string().trim().email("Please enter a valid email address."),
  companyOrLocation: z
    .string()
    .trim()
    .max(120, "Must be under 120 characters.")
    .optional()
    .default(""),
  budgetRange: z
    .string()
    .trim()
    .max(60, "Must be under 60 characters.")
    .optional()
    .default(""),
  subject: z
    .string()
    .trim()
    .min(3, "Subject must be at least 3 characters.")
    .max(120, "Subject must be under 120 characters."),
  message: z
    .string()
    .trim()
    .min(10, "Message should be at least 10 characters so I have enough context.")
    .max(2000, "Message must be under 2,000 characters."),
  // Honeypot anti-spam field (must stay empty)
  website: z.string().max(200).optional().default(""),
});

export type ContactFormValues = z.input<typeof contactSchema>;
