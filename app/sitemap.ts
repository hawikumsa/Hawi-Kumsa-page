import type { MetadataRoute } from "next";
import { site } from "@/content/site";

const routes = [
  { path: "/", priority: 1 },
  { path: "/method", priority: 0.9 },
  { path: "/engagements", priority: 0.9 },
  { path: "/proof", priority: 0.8 },
  { path: "/hawi", priority: 0.8 },
  { path: "/faq", priority: 0.7 },
  { path: "/library", priority: 0.3 },
  { path: "/check", priority: 0.7 },
  { path: "/enquire", priority: 0.9 },
];

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date();
  return routes.map((route) => ({
    url: `${site.url}${route.path}`,
    lastModified,
    changeFrequency: "monthly",
    priority: route.priority,
  }));
}
