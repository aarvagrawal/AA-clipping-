# XCompany website

A responsive marketing website for XCompany, a UK-focused AI automation agency serving independent local businesses.

## Stack

- Next.js 14 App Router
- TypeScript
- Three.js for the original 3D hero scene
- Framer Motion for deliberate, reduced-motion-aware interface animation
- Lucide icons

## Routes

- `/` — Home
- `/solutions` — Services
- `/about` — About
- `/privacy` — Privacy policy draft
- `/terms` — Website terms draft

## Before public launch

1. Replace `hello@xcompany.example` in `lib/site.ts` with the confirmed business email.
2. Confirm the final brand name and domain.
3. Review the privacy and terms drafts against the real legal entity, hosting configuration, cookies, analytics and actual data practices.
4. Set metadataBase to the final domain and enable indexing when the site is ready.

The temporary preview is configured with `noindex` until final details are supplied. No form, phone number, booking link, partner badges, team/engineer section or refund policy is included.

## Responsive approach

Fluid type and spacing, content max-widths, dedicated tablet and small-phone layouts, touch-friendly targets, wide-screen sizing and reduced-motion support are built into the CSS and components. The 3D hero respects reduced-motion preferences and pauses when the browser tab is hidden.