export const SITE_URL = "https://sushihanabi.uk";
export const SITE_NAME = "Sushi Hanabi";
export const DEFAULT_OG = `${SITE_URL}/sushilogo.png`;

export function buildMetadata({
  title,
  description,
  path = "/",
  image = DEFAULT_OG,
  noindex = false,
}) {
  const url = `${SITE_URL}${path === "/" ? "" : path}`;
  return {
    title,
    description,
    metadataBase: new URL(SITE_URL),
    alternates: { canonical: path === "/" ? "/" : path },
    robots: noindex
      ? { index: false, follow: false }
      : { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1 },
    openGraph: {
      type: "website",
      locale: "en_GB",
      siteName: SITE_NAME,
      title,
      description,
      url,
      images: [{ url: image, alt: "Sushi Hanabi — Japanese sushi restaurant in London E14" }],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [image],
    },
  };
}
