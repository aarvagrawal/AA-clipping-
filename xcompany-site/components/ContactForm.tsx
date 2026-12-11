"use client";

import { useState } from "react";
import type { FormEvent } from "react";
import { ArrowUpRight, CheckCircle2 } from "lucide-react";
import { SITE } from "@/lib/site";

export default function ContactForm() {
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">("idle");
  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault(); setStatus("sending");
    const form = new FormData(event.currentTarget);
    const payload = Object.fromEntries(form.entries());
    try {
      const response = await fetch("/api/contact", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(payload) });
      setStatus(response.ok ? "sent" : "error");
    } catch { setStatus("error"); }
  }
  const whatsappReady = /^\+?[0-9]{8,15}$/.test(SITE.whatsapp.replace(/[\s()-]/g, ""));
  return <div className="contact-form-wrap">
    <form className="contact-form" onSubmit={submit}>
      <label>Name<input name="name" autoComplete="name" required maxLength={100} /></label>
      <label>Email<input name="email" type="email" autoComplete="email" required maxLength={254} /></label>
      <label>Business type<input name="businessType" placeholder="e.g. café, salon, trades" required maxLength={120} /></label>
      <label className="contact-message">What would you like to make easier?<textarea name="message" rows={4} required maxLength={3000} /></label>
      <button className="button-primary" type="submit" disabled={status === "sending"}>{status === "sending" ? "Sending…" : "Send enquiry"} <ArrowUpRight size={17}/></button>
      {status === "sent" && <p className="form-status success"><CheckCircle2 size={16}/> Your enquiry has been received.</p>}
      {status === "error" && <p className="form-status">The form is not connected yet. Please use the contact details once configured.</p>}
      <p className="form-privacy">By submitting, you agree that we can use these details to respond to your enquiry. See our <a href="/privacy">privacy policy</a>.</p>
    </form>
    <a className="button-secondary contact-whatsapp" href={whatsappReady ? `https://wa.me/${SITE.whatsapp.replace(/\D/g, "")}` : undefined} aria-disabled={!whatsappReady} title={whatsappReady ? "Open WhatsApp chat" : "WhatsApp number must be configured before launch"}>Chat on WhatsApp <ArrowUpRight size={16}/></a>
  </div>;
}
