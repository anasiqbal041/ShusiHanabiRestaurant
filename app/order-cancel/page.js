import { Suspense } from "react";
import { buildMetadata } from "@/lib/seo";
import OrderCancelPage from "@/components/pages/OrderCancelPage";

export const metadata = buildMetadata({
  title: "Payment cancelled | Sushi Hanabi",
  description: "Payment was cancelled.",
  path: "/order-cancel",
  noindex: true,
});

export default function Page() {
  return (
    <Suspense
      fallback={
        <section className="section-paper pt-32 md:pt-40 pb-16 min-h-screen text-center">
          <p className="text-gray-600">Loading…</p>
        </section>
      }
    >
      <OrderCancelPage />
    </Suspense>
  );
}
