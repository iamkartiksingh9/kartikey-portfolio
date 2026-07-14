import { NextResponse } from "next/server";
import { Resend } from "resend";
import { portfolioData } from "@/constants/data";

interface ContactPayload {
  name?: string;
  email?: string;
  subject?: string;
  message?: string;
}

export async function POST(request: Request) {
  const payload = (await request.json()) as ContactPayload;
  const { name, email, subject, message } = payload;

  if (!name || !email || !subject || !message) {
    return NextResponse.json({ error: "Missing required fields." }, { status: 400 });
  }

  const resendApiKey = process.env.RESEND_API_KEY;
  const resendToEmail = process.env.RESEND_TO_EMAIL ?? portfolioData.contact.email;
  const resendFromEmail = process.env.RESEND_FROM_EMAIL;

  if (!resendApiKey || !resendFromEmail) {
    return NextResponse.json(
      {
        error: "Contact service is not configured. Add RESEND_API_KEY and RESEND_FROM_EMAIL."
      },
      { status: 503 }
    );
  }

  try {
    const resend = new Resend(resendApiKey);
    await resend.emails.send({
      from: resendFromEmail,
      to: resendToEmail,
      subject: `[Portfolio] ${subject}`,
      replyTo: email,
      text: `Name: ${name}\nEmail: ${email}\n\n${message}`
    });

    return NextResponse.json({ ok: true });
  } catch (error) {
    return NextResponse.json(
      { error: error instanceof Error ? error.message : "Unable to send message." },
      { status: 500 }
    );
  }
}
