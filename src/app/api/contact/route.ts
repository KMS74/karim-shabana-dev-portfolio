import { NextResponse } from "next/server";
import { contactSchema } from "@/lib/schemas/contact";

export async function POST(request: Request) {
  try {
    const body: unknown = await request.json();
    const parsed = contactSchema.safeParse(body);

    if (!parsed.success) {
      return NextResponse.json(
        {
          ok: false,
          error:
            parsed.error.issues[0]?.message ??
            "Please check the form fields and try again.",
          issues: parsed.error.flatten().fieldErrors,
        },
        { status: 400 },
      );
    }

    const { name, email, subject, message, website } = parsed.data;

    // Silently accept if honeypot field was filled by a bot
    if (website && website.trim().length > 0) {
      return NextResponse.json({
        ok: true,
        message: "Message received! Thanks for reaching out.",
      });
    }

    const resendApiKey = process.env.RESEND_API_KEY;
    const toEmail =
      process.env.CONTACT_TO_EMAIL || "karim.shabana.dev@gmail.com";

    if (resendApiKey) {
      const resendRes = await fetch("https://api.resend.com/emails", {
        method: "POST",
        headers: {
          Authorization: `Bearer ${resendApiKey}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          from: "Portfolio Contact <onboarding@resend.dev>",
          to: [toEmail],
          reply_to: email,
          subject: `[Portfolio] ${subject}`,
          text: `From: ${name} <${email}>\n\n${message}`,
        }),
      });

      if (!resendRes.ok) {
        console.error("Resend email delivery error:", await resendRes.text());
        return NextResponse.json(
          {
            ok: false,
            error: "Email service error. Please email karim.shabana.dev@gmail.com directly.",
          },
          { status: 502 },
        );
      }
    } else {
      console.info("[Portfolio Contact Submission]", {
        name,
        email,
        subject,
        messageLength: message.length,
        receivedAt: new Date().toISOString(),
      });
    }

    return NextResponse.json({
      ok: true,
      message: "Message received! Thanks for reaching out.",
    });
  } catch {
    return NextResponse.json(
      { ok: false, error: "Invalid request payload." },
      { status: 400 },
    );
  }
}
