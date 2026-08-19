import { buildMetadata } from "@/lib/seo";
import GalleryPage from "@/components/pages/GalleryPage";

export const metadata = buildMetadata({
  title: "Gallery - Food Photos & Restaurant Images | Sushi Hanabi London",
  description:
    "View our gallery showcasing delicious sushi, sashimi, and Japanese dishes from Sushi Hanabi restaurant in London. See the quality and presentation of our cuisine.",
  path: "/gallery",
});

export default function Page() {
  return <GalleryPage />;
}
