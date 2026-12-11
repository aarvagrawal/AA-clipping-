import { NextResponse } from "next/server";
import { SITE } from "@/lib/site";

export async function POST(request: Request) {
  const body = await request.json().catch(() => null);
  if (!body || typeof body.name !== "string" || typeof body.email !== "string" || typeof body.businessType !== "string" || typeof body.message !== "string") {
    return NextResponse.json({ error: "Please complete all fields." }, { status: 400 });
  }
  if (body.name.length > 100 || body.email.length > 254 || body.businessType.length > 120 || body.message.length > 3000 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(body.email)) {
    return NextResponse.json({ error: "Please check your details and try again." }, { status: 400 });
  }

  const apiKey = process.env.RESEND_API_KEY;
  if (!apiKey) {
    return NextResponse.json({ error: "Email delivery is not configured yet." }, { status: 503 });
  }

  const safe = (value: string) => value.replace(/[<>]/g, "");
  const emailResponse = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${apiKey}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      from: process.env.CONTACT_FROM_EMAIL || "Calder Automation <onboarding@resend.dev>",
      to: [SITE.email],
      reply_to: safe(body.email),
      subject: `New website enquiry from ${safe(body.name)}`,
      text: [
        "New enquiry submitted through the Calder Automation website.",
        "",
        `Name: ${safe(body.name)}`,
        `Email: ${safe(body.email)}`,
        `Business type: ${safe(body.businessType)}`,
        "",
        "Message:",
        safe(body.message),
      ].join("\n"),
    }),
  });

  if (!emailResponse.ok) {
    return NextResponse.json({ error: "We could not send your enquiry. Please try again shortly." }, { status: 502 });
  }
  return NextResponse.json({ ok: true });
}
