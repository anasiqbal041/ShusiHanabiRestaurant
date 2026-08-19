import { buildMetadata } from "@/lib/seo";
import CheckoutPage from "@/components/pages/CheckoutPage";

export const metadata = buildMetadata({
  title: "Checkout | Sushi Hanabi",
  description: "Secure Stripe checkout for Sushi Hanabi London.",
  path: "/checkout",
  noindex: true,
});

export default function Page() {
  return <CheckoutPage />;
}
