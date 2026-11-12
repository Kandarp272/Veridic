import type { MetadataRoute } from "next";
import { site } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();

  const routes: Array<{ path: string; priority: number; frequency: "weekly" | "monthly" | "yearly" }> = [
    { path: "/", priority: 1, frequency: "monthly" },
    { path: "/products", priority: 0.9, frequency: "monthly" },
    { path: "/products/shikshak-sahayak", priority: 0.9, frequency: "weekly" },
    { path: "/research", priority: 0.8, frequency: "monthly" },
    { path: "/about", priority: 0.7, frequency: "yearly" },
    { path: "/careers", priority: 0.7, frequency: "weekly" },
    { path: "/contact", priority: 0.8, frequency: "yearly" },
    { path: "/insights", priority: 0.6, frequency: "weekly" },
    { path: "/privacy", priority: 0.3, frequency: "yearly" },
    { path: "/terms", priority: 0.3, frequency: "yearly" },
  ];

  const entries: MetadataRoute.Sitemap = routes.map((route) => ({
    url: new URL(route.path, site.url).toString(),
    lastModified: now,
    changeFrequency: route.frequency,
    priority: route.priority,
  }));

  // Lab-note detail URLs are added here once an /insights/[slug] route exists.

  return entries;
}
