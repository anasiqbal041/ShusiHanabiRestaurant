import { buildMetadata } from "@/lib/seo";
import ContactPage from "@/components/pages/ContactPage";

export const metadata = buildMetadata({
  title: "Contact Sushi Hanabi London E14 | Book a Table | 020 7987 7621",
  description:
    "Book a table or order sushi in London E14. Sushi Hanabi, 123 Meridian Place, E14 9FF near Canary Wharf. Phone 020 7987 7621. Reservations and collection.",
  path: "/contact",
});

export default function Page() {
  return <ContactPage />;
}
