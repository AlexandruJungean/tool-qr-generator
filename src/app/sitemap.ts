import type { MetadataRoute } from "next";

export const dynamic = "force-static";
import { PUBLIC_DOCUMENT_ROUTES } from "@/lib/legal";

export default function sitemap(): MetadataRoute.Sitemap {
  return PUBLIC_DOCUMENT_ROUTES.map((path) => ({
    url: `https://qr.alexjungean.com${path === "/" ? "/" : path}`,
    changeFrequency: "monthly",
    priority: path === "/" ? 1 : path.startsWith("/ro/") ? 0.3 : 0.4,
  }));
}
