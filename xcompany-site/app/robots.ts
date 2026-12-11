import type { MetadataRoute } from "next";
export default function robots(): MetadataRoute.Robots {
  const preview = process.env.VERCEL_ENV === "preview" || process.env.NODE_ENV !== "production";
  return { rules: { userAgent: "*", allow: preview ? "/" : "/", ...(preview ? { disallow: "/" } : {}) }, ...(process.env.NEXT_PUBLIC_SITE_URL ? { sitemap: new URL("/sitemap.xml", process.env.NEXT_PUBLIC_SITE_URL).toString() } : {}) };
}
