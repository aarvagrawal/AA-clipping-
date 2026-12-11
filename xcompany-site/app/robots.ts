import type { MetadataRoute } from "next";
export default function robots(): MetadataRoute.Robots {
  const preview = process.env.VERCEL_ENV === "preview" || process.env.NODE_ENV !== "production";
  return {
    rules: preview ? { userAgent: "*", disallow: "/" } : { userAgent: "*", allow: "/" },
    ...(process.env.NEXT_PUBLIC_SITE_URL && !preview ? { sitemap: new URL("/sitemap.xml", process.env.NEXT_PUBLIC_SITE_URL).toString() } : {}),
  };
}
