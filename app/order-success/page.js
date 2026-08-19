import { Suspense } from "react";
import { buildMetadata } from "@/lib/seo";
import OrderSuccessPage from "@/components/pages/OrderSuccessPage";

export const metadata = buildMetadata({
  title: "Order confirmed | Sushi Hanabi",
  description: "Your Sushi Hanabi order confirmation.",
  path: "/order-success",
  noindex: true,
});

export default function Page() {
  return (
    <Suspense
      fallback={
        <section className="section-paper pt-32 md:pt-40 pb-16 min-h-screen text-center">
          <p className="text-gray-600">Loading order…</p>
        </section>
      }
    >
      <OrderSuccessPage />
    </Suspense>
  );
}
