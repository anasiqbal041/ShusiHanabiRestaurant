'use client';
import { useEffect } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { clearPendingOrder } from "@/lib/pendingOrder";
import { BUSINESS } from "@/lib/site";
import Icon from "@/components/ui/Icon";

function OrderCancel() {
  const params = useSearchParams();
  const orderId = params.get("orderId");

  useEffect(() => {
    clearPendingOrder();
  }, []);

  return (
    <section className="min-h-[70vh] bg-page pt-chrome">
      <div className="container max-w-xl py-16 text-center">
        <span className="mx-auto inline-flex h-16 w-16 items-center justify-center rounded-full bg-vermilion/10 text-vermilion">
          <Icon name="info" className="h-8 w-8" />
        </span>
        <h1 className="mt-6 display-md">Payment cancelled</h1>
        <p className="mx-auto mt-3 max-w-md text-muted">
          No payment was taken. Your basket is still saved — you can review it and try again whenever you&apos;re ready.
        </p>
        {orderId && <p className="mt-3 text-xs text-muted">Reference: #{String(orderId).slice(-6).toUpperCase()}</p>}
        <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
          <Link href="/cart/" className="btn-primary">
            Return to basket
          </Link>
          <Link href="/menu/" className="btn-outline">
            Back to menu
          </Link>
        </div>
        <p className="mt-8 text-sm text-muted">
          Having trouble paying? Call us on{" "}
          <a href={BUSINESS.phoneHref} className="font-semibold text-vermilion">
            {BUSINESS.phoneDisplay}
          </a>
          .
        </p>
      </div>
    </section>
  );
}

export default OrderCancel;
