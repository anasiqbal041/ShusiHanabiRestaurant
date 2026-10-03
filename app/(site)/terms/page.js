import { buildMetadata } from "@/lib/seo";
import TermsPage from "@/components/pages/TermsPage";

export const metadata = buildMetadata({
  title: "Terms of Service | Sushi Hanabi London",
  description:
    "Terms of Service for ordering and dining at Sushi Hanabi Ltd, 123 Meridian Place, London E14 9FF.",
  path: "/terms",
});

export default function Page() {
  return <TermsPage />;
}
