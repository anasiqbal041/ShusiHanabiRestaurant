import { buildMetadata } from "@/lib/seo";
import TestimonialsPage from "@/components/pages/TestimonialsPage";

export const metadata = buildMetadata({
  title: "Testimonials - Customer Reviews | Sushi Hanabi London",
  description:
    "Read customer reviews and testimonials for Sushi Hanabi restaurant in London. See what our satisfied customers say about our food, service, and dining experience.",
  path: "/testimonials",
});

export default function Page() {
  return <TestimonialsPage />;
}
