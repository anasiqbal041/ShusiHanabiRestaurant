import { buildMetadata } from "@/lib/seo";
import TestimonialsPage from "@/components/pages/TestimonialsPage";

export const metadata = buildMetadata({
  title: "Reviews | Sushi Hanabi Canary Wharf, London E14",
  description:
    "Read and leave reviews for Sushi Hanabi, the Japanese sushi restaurant at 123 Meridian Place, Canary Wharf, London E14.",
  path: "/testimonials/",
  noindex: true,
});

export default function Page() {
  return <TestimonialsPage />;
}
