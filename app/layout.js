import "./globals.css";
import { Cormorant_Garamond, Outfit } from "next/font/google";
import AppProviders from "@/components/AppProviders";
import { ADSENSE_CLIENT_ID, ADSENSE_SCRIPT_SRC } from "@/lib/adsense";
import { buildMetadata, restaurantJsonLd, jsonLdString, SITE_URL, RESTAURANT_ID } from "@/lib/seo";
import { API_ORIGIN } from "@/lib/menuData";

const display = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["500", "600"],
  style: ["normal", "italic"],
  variable: "--font-display",
  display: "swap",
});

const sans = Outfit({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-sans",
  display: "swap",
});

export const metadata = {
  ...buildMetadata({
    title: "Sushi Hanabi | Japanese Sushi Restaurant in Canary Wharf, London E14",
    description:
      "Beautifully crafted sushi, sashimi, rolls and bento at Sushi Hanabi, 123 Meridian Place, Canary Wharf, London E14. Dine in, collect, or order online with secure card payment.",
    path: "/",
  }),
  applicationName: "Sushi Hanabi",
  authors: [{ name: "Sushi Hanabi Ltd" }],
  formatDetection: { telephone: true, address: true, email: true },
  icons: {
    icon: "/sushilogo.png",
    apple: "/sushilogo.png",
  },
  manifest: "/manifest.json",
  other: {
    "google-adsense-account": ADSENSE_CLIENT_ID,
    "geo.region": "GB-LND",
    "geo.placename": "Canary Wharf, London",
    "geo.position": "51.4968;-0.0156",
    ICBM: "51.4968, -0.0156",
  },
};

export const viewport = {
  themeColor: "#F5F0E8",
  colorScheme: "light dark",
  width: "device-width",
  initialScale: 1,
};

const siteJsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    restaurantJsonLd(),
    {
      "@type": "WebSite",
      "@id": `${SITE_URL}/#website`,
      url: `${SITE_URL}/`,
      name: "Sushi Hanabi",
      publisher: { "@id": RESTAURANT_ID },
      inLanguage: "en-GB",
    },
  ],
};

/** Applies a saved dark-mode preference before first paint (prevents a light→dark flash). */
const themeScript = `try{if(JSON.parse(localStorage.getItem("darkMode")||"false")){document.documentElement.classList.add("dark")}}catch(e){}`;

export default function RootLayout({ children }) {
  return (
    <html lang="en-GB" className={`${display.variable} ${sans.variable}`} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
        <link rel="preconnect" href={API_ORIGIN} crossOrigin="" />
        <link rel="preconnect" href="https://pagead2.googlesyndication.com" crossOrigin="" />
        <script async src={ADSENSE_SCRIPT_SRC} crossOrigin="anonymous" />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: jsonLdString(siteJsonLd) }}
        />
      </head>
      <body>
        <AppProviders>{children}</AppProviders>
      </body>
    </html>
  );
}
