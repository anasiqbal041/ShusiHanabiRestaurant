import { buildMetadata } from "@/lib/seo";
import CartPage from "@/components/pages/CartPage";

export const metadata = buildMetadata({
  title: "Basket | Sushi Hanabi",
  description: "Your Sushi Hanabi order basket.",
  path: "/cart",
  noindex: true,
});

export default function Page() {
  return <CartPage />;
}
