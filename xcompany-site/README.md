# Calder Automation website

A responsive marketing website for Calder Automation, a UK-focused AI automation agency serving independent local businesses.

## Stack

- Next.js 15 App Router
- TypeScript
- Framer Motion for scroll reveals, subtle parallax and interface feedback
- Lucide icons

## Routes

- `/` — Home
- `/solutions` — Services
- `/about` — About
- `/privacy` — Privacy policy draft
- `/terms` — Website terms draft

## Before public launch

1. Replace the `TODO_REPLACE_*` values in `lib/site.ts` with the confirmed business email, UK WhatsApp number and city. Set `NEXT_PUBLIC_SITE_URL` to the real production domain.
2. Confirm the final brand name and domain.
3. Review the privacy and terms drafts against the real legal entity, hosting configuration, cookies, analytics and actual data practices.
4. Set metadataBase to the final domain and enable indexing when the site is ready.

The temporary preview is configured with `noindex` until final details are supplied. No form, phone number, booking link, partner badges, team/engineer section or refund policy is included.

## Responsive approach

Fluid type and spacing, content max-widths, dedicated tablet and small-phone layouts, touch-friendly targets, wide-screen sizing and reduced-motion support are built into the CSS and components. The interface respects reduced-motion preferences. Hero motion is a restrained parallax treatment on a practical inbox example rather than an abstract 3D object.

## Non-negotiable design quality gates

Every design or copy change must pass all three reviews before it is considered complete:

1. **Visual credibility:** no generic AI orbs, glowing orbit rings, floating logo marks, neon-green gradients, glassmorphism-for-its-own-sake, fake client logos, invented metrics or decorative dashboards. Use visuals that explain a real business task. Large light surfaces must stay warm and muted rather than pure white.
2. **Human copy:** remove stock SaaS phrases and vague AI promises. Explain each service in everyday language with a recognisable local-business example. Never invent customers, testimonials, performance figures, guarantees or capabilities.
3. **Useful interaction:** animation must guide attention or show a real state — not distract. Review scroll reveals, progress feedback, hover/focus states, menu and anchor destinations, reduced-motion behaviour, keyboard and touch targets, and phone/tablet/desktop reflow.

A page is not approved because it compiles. All three reviews and route-level checks must pass.
