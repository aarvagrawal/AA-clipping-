"use client";

export default function Landing() {
  return (
    <main className="fixed inset-0 bg-[#131315]">
      <iframe
        src="/stitch/index.html"
        title="AA Clipping"
        className="h-full w-full border-0"
        style={{ display: "block" }}
        allow="autoplay; fullscreen"
      />
    </main>
  );
}
