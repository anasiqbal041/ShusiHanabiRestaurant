import { buildMetadata } from "@/lib/seo";
import AboutPage from "@/components/pages/AboutPage";

export const metadata = buildMetadata({
  title: "About Sushi Hanabi | Japanese Sushi Restaurant in Canary Wharf, London E14",
  description:
    "Sushi Hanabi is a Japanese sushi restaurant at 123 Meridian Place, Canary Wharf, London E14 — nigiri, sashimi, rolls, don and bento. Dine in, collect or order online.",
  path: "/about/",
});

export default function Page() {
  return <AboutPage />;
}
