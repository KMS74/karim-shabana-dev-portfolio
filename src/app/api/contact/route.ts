import { NextResponse } from "next/server";
import { Resend } from "resend";

import { contactSchema } from "@/lib/schemas/contact";
import { buildContactEmail } from "@/lib/email/contact-template";

const INQUIRY_LABELS: Record<string, string> = {
  remote: "Remote Role",
  relocation: "Relocation Role (EU / GCC)",
  freelance: "Freelance Project",
  general: "General Inquiry",
};

const RATE_LIMIT_WINDOW_MS = 10 * 60 * 1000; // 10 minutes
const RATE_LIMIT_MAX_REQUESTS = 5;
const ipRequests = new Map<string, number[]>();

function isRateLimited(ip: string): boolean {
  const now = Date.now();
  const recent = (ipRequests.get(ip) ?? []).filter(
    (timestamp) => now - timestamp < RATE_LIMIT_WINDOW_MS,
  );

  if (recent.length >= RATE_LIMIT_MAX_REQUESTS) {
    ipRequests.set(ip, recent);
    return true;
  }

  recent.push(now);
  ipRequests.set(ip, recent);
  return false;
}

function getClientIp(request: Request): string {
  const forwarded = request.headers.get("x-forwarded-for");
  if (forwarded) {
    return forwarded.split(",")[0]?.trim() || "unknown";
  }
  return request.headers.get("x-real-ip") ?? "unknown";
}

export async function POST(request: Request) {
  try {
    const ip = getClientIp(request);
    if (isRateLimited(ip)) {
      return NextResponse.json(
        {
          ok: false,
          code: "RATE_LIMITED",
          error:
            "Too many messages sent recently. Please wait a few minutes or reach out via WhatsApp.",
        },
        { status: 429 },
      );
    }

    const body: unknown = await request.json();
    const parsed = contactSchema.safeParse(body);

    if (!parsed.success) {
      return NextResponse.json(
        {
          ok: false,
          code: "VALIDATION_ERROR",
          error:
            parsed.error.issues[0]?.message ??
            "Please check the form fields and try again.",
          issues: parsed.error.flatten().fieldErrors,
        },
        { status: 400 },
      );
    }

    const {
      inquiryType,
      name,
      email,
      companyOrLocation,
      budgetRange,
      subject,
      message,
      website,
    } = parsed.data;

    // Silently accept if honeypot field was filled by a bot
    if (website && website.trim().length > 0) {
      return NextResponse.json({
        ok: true,
        message: "Email sent! Thanks for reaching out.",
      });
    }

    const resendApiKey = process.env.RESEND_API_KEY?.trim();
    if (!resendApiKey) {
      console.error(
        "[Contact API] Missing RESEND_API_KEY environment variable. Add RESEND_API_KEY in .env.local or Vercel Project Settings.",
      );
      return NextResponse.json(
        {
          ok: false,
          code: "EMAIL_NOT_CONFIGURED",
          error:
            "Direct email delivery isn't configured on the server yet. You can send your message right now via Email App or WhatsApp below.",
        },
        { status: 503 },
      );
    }

    const inquiryLabel = INQUIRY_LABELS[inquiryType] ?? "Inquiry";
    const toEmail =
      process.env.CONTACT_TO_EMAIL?.trim() || "karim.shabana.dev@gmail.com";
    const fromEmail =
      process.env.RESEND_FROM_EMAIL?.trim() ||
      "Karim Shabana Portfolio <onboarding@resend.dev>";

    const rendered = buildContactEmail({
      inquiryLabel,
      name,
      email,
      companyOrLocation,
      budgetRange,
      subject,
      message,
    });

    const resend = new Resend(resendApiKey);
    const { data, error } = await resend.emails.send({
      from: fromEmail,
      to: [toEmail],
      replyTo: email,
      subject: rendered.subject,
      html: rendered.html,
      text: rendered.text,
    });

    if (error) {
      console.error("[Contact API] Resend delivery failed:", {
        name: error.name,
        message: error.message,
      });
      return NextResponse.json(
        {
          ok: false,
          code: "DELIVERY_FAILED",
          error:
            "Could not deliver email right now. Please send your message via Email App or WhatsApp below.",
        },
        { status: 502 },
      );
    }

    return NextResponse.json({
      ok: true,
      id: data?.id,
      message: "Email sent! Thanks for reaching out.",
    });
  } catch (err) {
    console.error("[Contact API] Unexpected error:", err);
    return NextResponse.json(
      { ok: false, code: "BAD_REQUEST", error: "Invalid request payload." },
      { status: 400 },
    );
  }
}
