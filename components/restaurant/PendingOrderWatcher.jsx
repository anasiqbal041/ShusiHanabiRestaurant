'use client';
import { useContext, useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import api from "@/lib/axios";
import { Store } from "@/lib/store";
import { readPendingOrder, clearPendingOrder } from "@/lib/pendingOrder";
import Icon from "@/components/ui/Icon";

/**
 * If a customer returns to the site after starting Stripe Checkout but without landing on
 * /order-success (e.g. the payment redirect failed or they closed the tab), check the order
 * with the existing confirm-payment endpoint. If it was paid we clear the basket — so they
 * cannot accidentally pay twice — and show a confirmation link.
 */
export default function PendingOrderWatcher() {
  const { dispatch, ready } = useContext(Store);
  const pathname = usePathname() || "/";
  const [paidOrderId, setPaidOrderId] = useState(null);

  useEffect(() => {
    if (!ready || pathname.startsWith("/order-success") || pathname.startsWith("/order-cancel")) return;
    const pending = readPendingOrder();
    if (!pending) return;
    let cancelled = false;
    api
      .post("/orders/confirm-payment", { orderId: pending.orderId })
      .then(({ data }) => {
        if (cancelled) return;
        const paid = data?.verified || data?.order?.paymentStatus === "paid";
        if (paid) {
          clearPendingOrder();
          dispatch({ type: "CART_CLEAR" });
          setPaidOrderId(pending.orderId);
        } else if (data?.order?.paymentStatus === "failed") {
          clearPendingOrder();
        }
      })
      .catch(() => {
        /* keep the pending marker; we'll try again on the next page view */
      });
    return () => {
      cancelled = true;
    };
  }, [ready, pathname, dispatch]);

  if (!paidOrderId) return null;

  return (
    <div className="fixed inset-x-3 top-[calc(var(--site-chrome-h)+12px)] z-[60] mx-auto max-w-lg rounded-2xl border border-gold/40 bg-surface p-4 shadow-lift" role="status">
      <div className="flex items-start gap-3">
        <span className="mt-0.5 inline-flex h-8 w-8 flex-shrink-0 items-center justify-center rounded-full bg-[#1F7A4D] text-white">
          <Icon name="check" className="h-4 w-4" strokeWidth={2} />
        </span>
        <div className="flex-1 text-sm">
          <p className="font-semibold text-fg">Your payment was received</p>
          <p className="mt-0.5 text-muted">Thank you — your order is with our kitchen.</p>
          <Link
            href={`/order-success/?orderId=${encodeURIComponent(paidOrderId)}`}
            className="mt-2 inline-flex items-center gap-1 font-semibold text-vermilion"
            onClick={() => setPaidOrderId(null)}
          >
            View order confirmation <Icon name="arrowRight" className="h-4 w-4" />
          </Link>
        </div>
        <button type="button" onClick={() => setPaidOrderId(null)} className="p-1 text-muted hover:text-fg" aria-label="Dismiss">
          <Icon name="close" className="h-4 w-4" />
        </button>
      </div>
    </div>
  );
}
