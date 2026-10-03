import { buildMetadata } from "@/lib/seo";
import ContactPage from "@/components/pages/ContactPage";

export const metadata = buildMetadata({
  title: "Contact Sushi Hanabi London E14 | 020 7987 7621",
  description:
    "Contact Sushi Hanabi in London E14. 123 Meridian Place, E14 9FF near Canary Wharf. Phone 020 7987 7621. Collection and online orders.",
  path: "/contact",
});

export default function Page() {
  return <ContactPage />;
}
