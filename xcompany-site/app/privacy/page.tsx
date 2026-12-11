import type { Metadata } from "next";
import { SITE } from "@/lib/site";

export const metadata: Metadata = { title: "Privacy policy" };

export default function PrivacyPage() {
  return (
    <section className="legal-page">
      <div className="section-shell legal-shell">
        <div className="section-kicker">CALDER AUTOMITION / LEGAL</div>
        <h1>Privacy <span className="text-muted">policy.</span></h1>
        <p className="legal-updated">Last updated: 11 December 2026</p>
        <div className="legal-content">
          <p>This draft explains how Calder Automation may handle information when you visit this website or contact us by email. The final business identity and contact details will be added before the site is launched publicly.</p>
          <h2>1. Information you provide</h2>
          <p>The website includes an enquiry form that asks for your name, email address, business type and message. These details are collected so we can review and respond to your enquiry. The form endpoint is not yet connected to an email provider; it must be configured before the form is used for live enquiries. If you choose to contact us by email or WhatsApp after those details are configured, we will also receive the information you choose to share.</p>
          <h2>2. Website and technical information</h2>
          <p>The hosting platform may process limited technical information needed to deliver and protect the site, such as request details, timestamps, browser information and security logs. This draft site does not intentionally set advertising or behavioural analytics cookies.</p>
          <h2>3. How information is used</h2>
          <p>Information sent to us is used to respond to your message and communicate about your enquiry. Technical information may be used by the hosting provider to maintain availability, diagnose faults and protect the website.</p>
          <h2>4. Sharing and service providers</h2>
          <p>We do not sell personal information. Limited technical data may be processed by the website hosting provider and its infrastructure suppliers as needed to operate the site. Email communications are handled by the email providers used by the sender and recipient.</p>
          <h2>5. Retention and security</h2>
          <p>Enquiry details should be retained only for as long as reasonably needed to handle the conversation and any related business records. Set and publish a retention period before launch. Reasonable steps are taken to protect information, but no internet transmission or storage system can be guaranteed completely secure.</p>
          <h2>6. Your choices and rights</h2>
          <p>Depending on your circumstances and applicable data protection law, you may have rights to request access to, correction or deletion of personal information, or to object to or restrict certain processing. You may also have the right to complain to the relevant data protection authority.</p>
          <h2>7. Changes to this policy</h2>
          <p>We may update this policy when the website or the way it operates changes. The latest version will appear on this page.</p>
          <h2>8. Contact</h2>
          <p>For privacy questions, email <a href={`mailto:${SITE.email}`}>{SITE.email}</a>. This is a temporary placeholder address and must be replaced before public launch.</p>
          <p className="legal-note">This is a draft for the current brochure-site concept, not legal advice. It must be checked against the final business identity, hosting configuration, analytics, cookies and actual data practices before publication.</p>
        </div>
      </div>
    </section>
  );
}