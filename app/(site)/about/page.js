import { buildMetadata } from "@/lib/seo";
import AboutPage from "@/components/pages/AboutPage";

export const metadata = buildMetadata({
  title: "About Sushi Hanabi | Japanese Sushi Restaurant London E14",
  description:
    "Sushi Hanabi is a Japanese sushi restaurant at 123 Meridian Place, London E14 near Canary Wharf. Fresh sushi, sashimi and bento — dine in or order online.",
  path: "/about",
});

export default function Page() {
  return <AboutPage />;
}
