import type { MetadataRoute } from "next";

const pages = ["/", "/privacy", "/terms"] as const;

export default function sitemap(): MetadataRoute.Sitemap {
  return pages.map((path) => ({
    url: `https://qr.alexjungean.com${path === "/" ? "/" : path}`,
    changeFrequency: "monthly",
    priority: path === "/" ? 1 : 0.4,
  }));
}
