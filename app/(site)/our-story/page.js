import { buildMetadata } from "@/lib/seo";
import OurStoryPage from "@/components/pages/OurStoryPage";

export const metadata = buildMetadata({
  title: "Our Story - The Journey of Sushi Hanabi | London",
  description:
    "Discover the story behind Sushi Hanabi. From a small family restaurant to a beloved establishment, bringing authentic Japanese sushi to food lovers in London.",
  path: "/our-story",
});

export default function Page() {
  return <OurStoryPage />;
}
