import { buildMetadata } from "@/lib/seo";
import GalleryPage from "@/components/pages/GalleryPage";

export const metadata = buildMetadata({
  title: "Food Gallery | Sushi, Sashimi & Bento at Sushi Hanabi, Canary Wharf",
  description:
    "Photos of dishes from the Sushi Hanabi menu — nigiri, sashimi, uramaki, don rice bowls and bento — at 123 Meridian Place, Canary Wharf, London E14.",
  path: "/gallery/",
});

export default function Page() {
  return <GalleryPage />;
}
