import { buildMetadata } from "@/lib/seo";
import ContactPage from "@/components/pages/ContactPage";

export const metadata = buildMetadata({
  title: "Contact & Directions | Sushi Hanabi, 123 Meridian Place, London E14",
  description:
    "Find Sushi Hanabi at 123 Meridian Place, Canary Wharf, London E14 9FF. Call 020 7987 7621, see opening hours and get directions to collect your order.",
  path: "/contact/",
});

export default function Page() {
  return <ContactPage />;
}
