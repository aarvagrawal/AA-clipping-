import "./globals.css";
import type { Metadata } from "next";
import { Inter } from "next/font/google";
import { ToastProvider } from "@/lib/toast";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter"
});

export const metadata: Metadata = {
  title: "AA Clipping — Where Content Becomes Reach",
  description:
    "AA Clipping — a premium clipping agency platform for creators and clippers."
};

export default function RootLayout({
  children
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={inter.variable}>
      <body className="font-sans bg-bg text-text min-h-screen">
        <ToastProvider>{children}</ToastProvider>
      </body>
    </html>
  );
}
