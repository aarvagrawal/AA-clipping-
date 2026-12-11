import type { Metadata } from "next";
import { SITE } from "@/lib/site";

export const metadata: Metadata = { title: "Terms of use" };

export default function TermsPage() {
  return (
    <section className="legal-page">
      <div className="section-shell legal-shell">
        <div className="section-kicker">CALDER AUTOMITION / LEGAL</div>
        <h1>Terms of <span className="text-muted">use.</span></h1>
        <p className="legal-updated">Last updated: 11 December 2026</p>
        <div className="legal-content">
          <p>These draft terms apply to use of the Calder Automation website. By accessing the site, you agree to use it lawfully and in a way that does not interfere with other visitors or the operation of the website.</p>
          <h2>1. Website information</h2>
          <p>The website provides general information about AI automation services and examples of possible business workflows. Content is provided for information only. A website description is not a binding service proposal or a promise that a particular integration will be available for every business.</p>
          <h2>2. Service scope and pricing</h2>
          <p>Solutions are scoped individually. The displayed starting price is from {SITE.priceCurrency}{SITE.priceAmount} and is an indicative starting point, not a quote for every project. Any agreed work, deliverables, fees, dependencies and payment arrangements will be set out separately before a project begins.</p>
          <h2>3. Acceptable use</h2>
          <p>You must not misuse the site, attempt to gain unauthorised access, introduce malicious code, disrupt its operation or use its content in a way that infringes another person's rights.</p>
          <h2>4. Intellectual property</h2>
          <p>Unless otherwise stated, the text, visual design, branding and other materials on this site belong to Calder Automation or are used with permission. You may view and share links to the site, but may not copy or republish substantial parts of its content or design as your own.</p>
          <h2>5. Third-party services</h2>
          <p>Some services discussed on this website may depend on third-party platforms, accounts, APIs or subscriptions. Those services are governed by their own terms and availability. Calder Automation does not control third-party products or changes they make.</p>
          <h2>6. Availability and liability</h2>
          <p>We aim to keep the website accurate and available, but do not guarantee uninterrupted access or that every item of information will always be complete or current. Nothing in these terms excludes or limits liability where doing so would be unlawful, including liability that cannot be excluded under applicable law.</p>
          <h2>7. Changes</h2>
          <p>We may update the website or these terms from time to time. The version displayed here applies from its stated update date.</p>
          <h2>8. Contact</h2>
          <p>Questions about these terms can be sent to <a href={`mailto:${SITE.email}`}>{SITE.email}</a>. This is a temporary placeholder address and must be replaced before public launch.</p>
          <p className="legal-note">These draft terms are limited to a public information website. They are not a client services agreement and should be checked for the final business entity and applicable jurisdiction before publication.</p>
        </div>
      </div>
    </section>
  );
}