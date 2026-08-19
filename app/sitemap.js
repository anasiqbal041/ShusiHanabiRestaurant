import { SITE_URL } from "@/lib/seo";

export default function sitemap() {
  const lastModified = new Date("2026-08-11");
  const routes = [
    { url: "", priority: 1, changeFrequency: "daily" },
    { url: "/menu", priority: 0.95, changeFrequency: "daily" },
    { url: "/about", priority: 0.8, changeFrequency: "monthly" },
    { url: "/our-story", priority: 0.6, changeFrequency: "monthly" },
    { url: "/our-team", priority: 0.6, changeFrequency: "monthly" },
    { url: "/gallery", priority: 0.7, changeFrequency: "weekly" },
    { url: "/testimonials", priority: 0.6, changeFrequency: "weekly" },
    { url: "/contact", priority: 0.85, changeFrequency: "monthly" },
    { url: "/privacy-policy", priority: 0.5, changeFrequency: "yearly" },
    { url: "/cookie-policy", priority: 0.5, changeFrequency: "yearly" },
    { url: "/terms", priority: 0.5, changeFrequency: "yearly" },
  ];

  return routes.map((r) => ({
    url: `${SITE_URL}${r.url}`,
    lastModified,
    changeFrequency: r.changeFrequency,
    priority: r.priority,
  }));
}
