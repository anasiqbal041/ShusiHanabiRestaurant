import { buildMetadata } from "@/lib/seo";
import MenuPage from "@/components/pages/MenuPage";

export const metadata = buildMetadata({
  title: "Sushi Menu London | Nigiri, Sashimi & Bento | Sushi Hanabi E14",
  description:
    "Order sushi online in London E14. Nigiri, sashimi, uramaki, temaki and bento from Sushi Hanabi near Canary Wharf. Prices in GBP. Secure Stripe checkout.",
  path: "/menu",
});

export default function Page() {
  return <MenuPage />;
}
