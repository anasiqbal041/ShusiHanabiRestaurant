import "./globals.css";
import AppProviders from "@/components/AppProviders";
import { ADSENSE_CLIENT_ID } from "@/lib/adsense";
import { buildMetadata, SITE_URL } from "@/lib/seo";

export const metadata = {
  ...buildMetadata({
    title: "Sushi London E14 | Sushi Hanabi Canary Wharf | Order Online",
    description:
      "Sushi in London E14. Fresh nigiri, sashimi, rolls and bento at Sushi Hanabi, 123 Meridian Place near Canary Wharf. Dine in, collect or order online. Call 020 7987 7621.",
    path: "/",
  }),
  keywords: [
    "sushi",
    "sushi london",
    "sushi e14",
    "sushi canary wharf",
    "japanese restaurant london",
    "sashimi",
    "nigiri",
    "bento",
    "sushi hanabi",
  ],
  authors: [{ name: "Sushi Hanabi Ltd" }],
  icons: {
    icon: "/sushilogo.png",
    apple: "/sushilogo.png",
  },
  other: {
    "google-adsense-account": ADSENSE_CLIENT_ID,
    "geo.region": "GB-LND",
    "geo.placename": "Isle of Dogs, London",
    "geo.position": "51.4968;-0.0156",
    ICBM: "51.4968, -0.0156",
  },
};

export const viewport = {
  themeColor: "#1a1512",
  colorScheme: "light dark",
};

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Restaurant",
      "@id": `${SITE_URL}/#restaurant`,
      name: "Sushi Hanabi",
      alternateName: "Sushi Hanabi London",
      image: `${SITE_URL}/sushilogo.png`,
      description:
        "Japanese sushi restaurant in London E14 serving nigiri, sashimi, rolls and bento. Dine in, collection and online ordering near Canary Wharf.",
      url: SITE_URL,
      telephone: "+442079877621",
      email: "sushihanabiltd@gmail.com",
      priceRange: "££",
      servesCuisine: ["Japanese", "Sushi"],
      acceptsReservations: "False",
      currenciesAccepted: "GBP",
      paymentAccepted: "Cash, Credit Card, Stripe",
      hasMenu: `${SITE_URL}/menu`,
      address: {
        "@type": "PostalAddress",
        streetAddress: "123 Meridian Place",
        addressLocality: "London",
        addressRegion: "England",
        postalCode: "E14 9FF",
        addressCountry: "GB",
      },
      geo: {
        "@type": "GeoCoordinates",
        latitude: 51.4968,
        longitude: -0.0156,
      },
      areaServed: [
        { "@type": "Place", name: "Canary Wharf" },
        { "@type": "Place", name: "Isle of Dogs" },
        { "@type": "Place", name: "Poplar" },
        { "@type": "Place", name: "London E14" },
      ],
      openingHoursSpecification: [
        {
          "@type": "OpeningHoursSpecification",
          dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday"],
          opens: "11:00",
          closes: "22:00",
        },
        {
          "@type": "OpeningHoursSpecification",
          dayOfWeek: ["Friday", "Saturday"],
          opens: "11:00",
          closes: "23:00",
        },
        {
          "@type": "OpeningHoursSpecification",
          dayOfWeek: "Sunday",
          opens: "12:00",
          closes: "21:00",
        },
      ],
      sameAs: ["https://www.facebook.com/share/1FkDqTkR2m/?mibextid=wwXIfr"],
    },
    {
      "@type": "WebSite",
      "@id": `${SITE_URL}/#website`,
      url: SITE_URL,
      name: "Sushi Hanabi",
      publisher: { "@id": `${SITE_URL}/#restaurant` },
      inLanguage: "en-GB",
    },
  ],
};

export default function RootLayout({ children }) {
  return (
    <html lang="en-GB">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://pagead2.googlesyndication.com" crossOrigin="" />
        <link rel="preconnect" href="https://googleads.g.doubleclick.net" crossOrigin="" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
        <link
          rel="preconnect"
          href="https://sushihanabibackend-production.up.railway.app"
          crossOrigin=""
        />
        <link
          href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:wght@600;700&family=Outfit:wght@400;500;600&display=swap"
          rel="stylesheet"
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body>
        <AppProviders>{children}</AppProviders>
      </body>
    </html>
  );
}
