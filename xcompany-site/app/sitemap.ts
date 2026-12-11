import type { MetadataRoute } from "next";
export default function sitemap(): MetadataRoute.Sitemap {
  const base = process.env.NEXT_PUBLIC_SITE_URL;
  if (!base) return [];
  return ["", "/solutions", "/about", "/privacy", "/terms"].map((path) => ({ url: new URL(path, base).toString(), lastModified: new Date(), changeFrequency: "monthly", priority: path === "" ? 1 : 0.6 }));
}
