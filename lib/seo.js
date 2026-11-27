import { BUSINESS, OPENING_HOURS } from "./site";

export const SITE_URL = "https://sushihanabi.uk";
export const SITE_NAME = "Sushi Hanabi";
export const DEFAULT_OG = `${SITE_URL}/og-image.jpg`;

/** Netlify serves the static export with trailing slashes (/menu → 301 → /menu/). */
export function canonicalPath(path = "/") {
  if (!path || path === "/") return "/";
  const clean = path.startsWith("/") ? path : `/${path}`;
  return clean.endsWith("/") ? clean : `${clean}/`;
}

export function absoluteUrl(path = "/") {
  if (/^https?:\/\//.test(path)) return path;
  return `${SITE_URL}${canonicalPath(path) === "/" ? "/" : canonicalPath(path)}`;
}

/** Absolute URL for an asset path (no trailing slash added). */
export function absoluteAsset(src) {
  if (!src) return "";
  if (/^https?:\/\//.test(src)) return src;
  return `${SITE_URL}${src.startsWith("/") ? src : `/${src}`}`;
}

export function buildMetadata({
  title,
  description,
  path = "/",
  image = DEFAULT_OG,
  imageAlt = "Sushi Hanabi — Japanese sushi restaurant at Meridian Place, Canary Wharf, London E14",
  noindex = false,
}) {
  const canonical = canonicalPath(path);
  const url = absoluteUrl(canonical);
  return {
    title,
    description,
    metadataBase: new URL(SITE_URL),
    alternates: { canonical },
    robots: noindex
      ? { index: false, follow: false }
      : {
          index: true,
          follow: true,
          googleBot: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1 },
        },
    openGraph: {
      type: "website",
      locale: "en_GB",
      siteName: SITE_NAME,
      title,
      description,
      url,
      images: [{ url: image, width: 1200, height: 630, alt: imageAlt }],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [image],
    },
  };
}

export const RESTAURANT_ID = `${SITE_URL}/#restaurant`;

export function restaurantJsonLd() {
  return {
    "@type": "Restaurant",
    "@id": RESTAURANT_ID,
    name: BUSINESS.name,
    alternateName: "Sushi Hanabi London",
    legalName: BUSINESS.legalName,
    image: [`${SITE_URL}/og-image.jpg`, `${SITE_URL}/images/editorial/salmon-don-hero.webp`],
    logo: `${SITE_URL}/sushilogo.png`,
    description:
      "Japanese sushi restaurant at 123 Meridian Place, Canary Wharf, London E14, serving nigiri, sashimi, maki, uramaki, don and bento. Dine in, collect, or order online with secure card payment.",
    url: `${SITE_URL}/`,
    telephone: BUSINESS.phoneE164,
    email: BUSINESS.email,
    priceRange: "££",
    servesCuisine: ["Japanese", "Sushi"],
    acceptsReservations: false,
    currenciesAccepted: "GBP",
    paymentAccepted: "Credit Card, Debit Card",
    hasMenu: `${SITE_URL}/menu/`,
    address: {
      "@type": "PostalAddress",
      streetAddress: BUSINESS.address.street,
      addressLocality: BUSINESS.address.locality,
      addressRegion: BUSINESS.address.region,
      postalCode: BUSINESS.address.postcode,
      addressCountry: BUSINESS.address.country,
    },
    geo: { "@type": "GeoCoordinates", latitude: BUSINESS.geo.lat, longitude: BUSINESS.geo.lng },
    hasMap: BUSINESS.mapsUrl,
    areaServed: [
      { "@type": "Place", name: "Canary Wharf" },
      { "@type": "Place", name: "Isle of Dogs" },
      { "@type": "Place", name: "London E14" },
    ],
    openingHoursSpecification: OPENING_HOURS.map((h) => ({
      "@type": "OpeningHoursSpecification",
      dayOfWeek: h.schemaDays,
      opens: h.opens,
      closes: h.closes,
    })),
    sameAs: [BUSINESS.facebook],
  };
}

export function breadcrumbJsonLd(items) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: item.name,
      item: absoluteUrl(item.path),
    })),
  };
}

/** schema.org Menu built from real menu data (only fields the API provides). */
export function menuJsonLd(menu) {
  if (!menu?.categories?.length) return null;
  return {
    "@context": "https://schema.org",
    "@type": "Menu",
    "@id": `${SITE_URL}/menu/#menu`,
    name: "Sushi Hanabi Menu",
    url: `${SITE_URL}/menu/`,
    inLanguage: "en-GB",
    mainEntityOfPage: `${SITE_URL}/menu/`,
    hasMenuSection: menu.categories.map((cat) => ({
      "@type": "MenuSection",
      name: cat.title,
      hasMenuItem: cat.items.map((item) => {
        const price = typeof item.price === "number" ? item.price : parseFloat(String(item.price).replace(/[£$,\s]/g, ""));
        return {
          "@type": "MenuItem",
          name: item.name,
          ...(item.description ? { description: item.description } : {}),
          ...(item.image ? { image: absoluteAsset(item.image) } : {}),
          ...(Number.isFinite(price)
            ? { offers: { "@type": "Offer", price: price.toFixed(2), priceCurrency: "GBP" } }
            : {}),
        };
      }),
    })),
  };
}

export function faqJsonLd(faqs) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: { "@type": "Answer", text: f.a },
    })),
  };
}

/** Safe JSON-LD serialisation (prevents `</script>` breaking out). */
export function jsonLdString(data) {
  return JSON.stringify(data).replace(/</g, "\\u003c");
}
