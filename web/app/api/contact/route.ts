import { NextResponse } from "next/server";
import { contactEmailHtml, contactSubject } from "@/lib/emailTemplates";

const TO = "CoopsProWindowClean@outlook.com";

export async function POST(req: Request) {
  try {
    const data = await req.json();

    if (!data?.name || !data?.email || !data?.phone || !data?.city) {
      return NextResponse.json(
        { ok: false, error: "Missing required fields." },
        { status: 400 }
      );
    }

    const html = contactEmailHtml(data);
    const subject = contactSubject(data.name);
    const apiKey = process.env.RESEND_API_KEY;

    if (!apiKey) {
      // Graceful dev fallback — log instead of failing when no API key is set.
      console.log("[contact] RESEND_API_KEY not set. Lead captured:\n", {
        subject,
        to: TO,
        data,
      });
      return NextResponse.json({ ok: true, delivered: false });
    }

    const { Resend } = await import("resend");
    const resend = new Resend(apiKey);

    await resend.emails.send({
      from: "Coop's Website <onboarding@resend.dev>",
      to: TO,
      replyTo: data.email,
      subject,
      html,
    });

    return NextResponse.json({ ok: true, delivered: true });
  } catch (err) {
    console.error("[contact] error", err);
    return NextResponse.json({ ok: false, error: "Server error." }, { status: 500 });
  }
}
