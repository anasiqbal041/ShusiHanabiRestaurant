import { buildMetadata } from "@/lib/seo";
import OurStoryPage from "@/components/pages/OurStoryPage";

export const metadata = buildMetadata({
  title: "Our Story | Sushi Hanabi — Japanese Restaurant, Canary Wharf",
  description:
    "Hanabi means fireworks in Japanese. Discover the idea behind Sushi Hanabi, a Japanese sushi restaurant at 123 Meridian Place, Canary Wharf, London E14.",
  path: "/our-story/",
});

export default function Page() {
  return <OurStoryPage />;
}
