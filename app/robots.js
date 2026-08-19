import { SITE_URL } from "@/lib/seo";

export default function robots() {
  return {
    rules: {
      userAgent: "*",
      allow: "/",
      disallow: [
        "/cart",
        "/checkout",
        "/order-success",
        "/order-cancel",
        "/menu-tabs",
        "/menu-sidebar",
        "/menu-fullwidth",
      ],
    },
    sitemap: `${SITE_URL}/sitemap.xml`,
  };
}
