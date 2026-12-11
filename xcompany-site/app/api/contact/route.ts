import { NextResponse } from "next/server";

export async function POST(request: Request) {
  const body = await request.json().catch(() => null);
  if (!body || typeof body.name !== "string" || typeof body.email !== "string" || typeof body.businessType !== "string" || typeof body.message !== "string") {
    return NextResponse.json({ error: "Please complete all fields." }, { status: 400 });
  }
  if (body.name.length > 100 || body.email.length > 254 || body.businessType.length > 120 || body.message.length > 3000 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(body.email)) {
    return NextResponse.json({ error: "Please check your details and try again." }, { status: 400 });
  }
  // TODO: Connect a transactional email provider (for example Resend) and send the enquiry to the configured business inbox.
  return NextResponse.json({ error: "The enquiry form has not been connected to an email provider yet." }, { status: 503 });
}
