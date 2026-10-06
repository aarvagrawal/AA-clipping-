"use client";

import { useEffect, useState } from "react";

const STITCH = "/stitch/landing.js";

export default function Landing() {
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const script = document.createElement("script");
    script.src = STITCH;
    script.async = true;
    script.onload = () => setReady(true);
    document.body.appendChild(script);

    return () => {
      script.remove();
      const root = document.getElementById("stitch-root");
      root?.remove();
    };
  }, []);

  return (
    <main className="min-h-screen w-full overflow-x-hidden bg-[#131315] text-white">
      {!ready && (
        <div className="flex min-h-screen items-center justify-center bg-[#131315]">
          <div className="h-8 w-8 animate-spin rounded-full border-2 border-[#ff5451] border-t-transparent" />
        </div>
      )}
      <div id="stitch-root" className="min-h-screen w-full" />
    </main>
  );
}
