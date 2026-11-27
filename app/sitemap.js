import { absoluteUrl } from "@/lib/seo";

/** URLs use trailing slashes to match what Netlify serves (non-slash URLs 301-redirect). */
export default function sitemap() {
  const lastModified = new Date("2026-11-28");
  const routes = [
    { path: "/", priority: 1, changeFrequency: "weekly" },
    { path: "/menu/", priority: 0.95, changeFrequency: "weekly" },
    { path: "/contact/", priority: 0.85, changeFrequency: "monthly" },
    { path: "/about/", priority: 0.8, changeFrequency: "monthly" },
    { path: "/gallery/", priority: 0.6, changeFrequency: "monthly" },
    { path: "/our-story/", priority: 0.5, changeFrequency: "yearly" },
    { path: "/our-team/", priority: 0.5, changeFrequency: "yearly" },
    { path: "/privacy-policy/", priority: 0.2, changeFrequency: "yearly" },
    { path: "/cookie-policy/", priority: 0.2, changeFrequency: "yearly" },
    { path: "/terms/", priority: 0.2, changeFrequency: "yearly" },
  ];

  return routes.map((r) => ({
    url: absoluteUrl(r.path),
    lastModified,
    changeFrequency: r.changeFrequency,
    priority: r.priority,
  }));
}
