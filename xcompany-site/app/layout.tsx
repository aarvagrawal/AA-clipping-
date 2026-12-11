import type { Metadata } from "next";
import "./globals.css";
import SiteShell from "@/components/SiteShell";
import { SITE } from "@/lib/site";

export const metadata: Metadata = {
  title: { default: "Calder Automition — AI automation for local businesses", template: "%s | Calder Automition" },
  description: SITE.description,
  openGraph: {
    title: "Calder Automition — Less busywork. More business.",
    description: SITE.description,
    type: "website",
  },
  robots: { index: false, follow: false },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en-GB">
      <body><SiteShell>{children}</SiteShell></body>
    </html>
  );
}