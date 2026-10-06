"use client";

import { useEffect } from "react";

export default function LandingPage() {
  useEffect(() => {
    // The Stitch export is the visual source of truth for the landing page.
    // Execute the exported bundle directly in the Next.js document so the
    // original DOM, CSS, assets and animations render without an iframe.
    const existing = document.querySelector<HTMLScriptElement>(
      'script[data-aa-stitch="landing"]'
    );

    if (existing) return;

    const script = document.createElement("script");
    script.src = "/stitch/landing.js";
    script.async = false;
    script.dataset.aaStitch = "landing";
    document.body.appendChild(script);

    return () => {
      // Do not remove the generated Stitch DOM on normal client navigation;
      // Next.js can remount this component during development/route changes.
      // The bundle itself owns the generated landing markup.
    };
  }, []);

  return (
    <main
      aria-label="AA Clipping landing page"
      className="min-h-screen w-full overflow-x-hidden bg-[#131315]"
    />
  );
}
