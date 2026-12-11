import type { Metadata } from "next";
import "./globals.css";
import SiteShell from "@/components/SiteShell";
import { SITE } from "@/lib/site";

const isPreview = process.env.VERCEL_ENV === "preview" || process.env.NODE_ENV !== "production";

export const metadata: Metadata = {
  title: { default: "Calder Automation | Practical AI for UK local businesses", template: "%s | Calder Automation" },
  description: SITE.description,
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || "https://calderautomation.co.uk"),
  openGraph: {
    title: "Calder Automation | Less busywork. More business.",
    description: SITE.description,
    type: "website",
    images: [{ url: "/opengraph-image", width: 1200, height: 630, alt: "Calder Automation" }],
  },
  icons: { icon: "/icon.svg", apple: "/apple-icon.svg" },
  robots: isPreview ? { index: false, follow: false } : { index: true, follow: true },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en-GB"><body><SiteShell>{children}</SiteShell></body></html>;
}
