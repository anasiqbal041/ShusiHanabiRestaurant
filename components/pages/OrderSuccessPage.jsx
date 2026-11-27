'use client';
import { useContext, useEffect, useRef, useState } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { Store } from "@/lib/store";
import api from "@/lib/axios";
import { clearPendingOrder } from "@/lib/pendingOrder";
import { formatGBP } from "@/lib/cart";
import { track } from "@/lib/track";
import { BUSINESS, ADDRESS_ONE_LINE } from "@/lib/site";
import Icon from "@/components/ui/Icon";
import CheckoutSteps from "@/components/checkout/CheckoutSteps";

function trackPurchaseOnce(order) {
  try {
    const key = `sh_purchase_tracked_${order._id}`;
    if (localStorage.getItem(key)) return;
    track("Purchase", { value: Number(order.total) || 0, currency: "GBP", num_items: order.items?.length || 0 });
    localStorage.setItem(key, "1");
  } catch {
    /* ignore */
  }
}

function OrderSuccess() {
  const params = useSearchParams();
  const orderId = params.get("orderId");
  const sessionId = params.get("session_id");
  const { dispatch } = useContext(Store);

  const [order, setOrder] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [verified, setVerified] = useState(false);
  const tracked = useRef(false);

  useEffect(() => {
    // Returning from Stripe with an order reference: the basket has been submitted.
    if (orderId) dispatch({ type: "CART_CLEAR" });
  }, [dispatch, orderId]);

  useEffect(() => {
    if (!orderId) {
      setLoading(false);
      setError("We couldn't find an order reference in this link.");
      return;
    }

    let cancelled = false;
    let tries = 0;
    let timer;

    const confirm = async () => {
      tries += 1;
      try {
        // confirm-payment verifies with Stripe (using the order's stored session when none is in the URL).
        const { data } = await api.post("/orders/confirm-payment", { orderId, ...(sessionId ? { sessionId } : {}) });
        if (cancelled) return;
        setOrder(data.order);
        const paid = Boolean(data.verified || data.order?.paymentStatus === "paid");
        setVerified(paid);
        setError("");
        if (!paid && data.order?.paymentStatus !== "failed" && tries < 6) {
          timer = setTimeout(confirm, 1500 + tries * 500);
          return;
        }
      } catch (err) {
        if (cancelled) return;
        setError(err.response?.data?.message || "We couldn't verify the payment yet.");
        if (tries < 4) {
          timer = setTimeout(confirm, 2000);
          return;
        }
      }
      if (!cancelled) setLoading(false);
    };

    void confirm();
    return () => {
      cancelled = true;
      clearTimeout(timer);
    };
  }, [orderId, sessionId]);

  const paid = order?.paymentStatus === "paid" || verified;
  const failed = order?.paymentStatus === "failed";

  useEffect(() => {
    if (paid && order && !tracked.current) {
      tracked.current = true;
      clearPendingOrder();
      trackPurchaseOnce(order);
    }
  }, [paid, order]);

  const shortRef = order?._id ? String(order._id).slice(-6).toUpperCase() : orderId ? String(orderId).slice(-6).toUpperCase() : "";

  return (
    <section className="min-h-[70vh] bg-page pt-chrome">
      <div className="container max-w-2xl pb-20 pt-8 sm:pt-12">
        <CheckoutSteps current={paid ? 4 : 3} />

        <div className="mt-8 rounded-3xl border border-line/10 bg-surface p-6 text-center sm:p-10" aria-live="polite">
          {loading && !paid ? (
            <>
              <span className="mx-auto inline-flex h-16 w-16 items-center justify-center rounded-full bg-gold/15">
                <span className="h-7 w-7 animate-spin rounded-full border-2 border-gold/30 border-t-gold" aria-hidden="true" />
              </span>
              <h1 className="mt-6 font-display text-3xl">Confirming your payment…</h1>
              <p className="mt-2 text-muted">This usually takes a few seconds. Please keep this page open.</p>
            </>
          ) : paid ? (
            <>
              <span className="mx-auto inline-flex h-16 w-16 items-center justify-center rounded-full bg-[#1F7A4D] text-white">
                <Icon name="check" className="h-8 w-8" strokeWidth={2} />
              </span>
              <h1 className="mt-6 display-md">Thank you — your order is confirmed</h1>
              <p className="mx-auto mt-3 max-w-md text-muted">
                Your card payment was successful and our kitchen has your order. A receipt from Stripe is on its way to your inbox.
              </p>
            </>
          ) : failed ? (
            <>
              <span className="mx-auto inline-flex h-16 w-16 items-center justify-center rounded-full bg-vermilion/10 text-vermilion">
                <Icon name="alert" className="h-8 w-8" />
              </span>
              <h1 className="mt-6 display-md">Payment not completed</h1>
              <p className="mx-auto mt-3 max-w-md text-muted">
                This payment session expired and you have not been charged. You can place your order again.
              </p>
            </>
          ) : (
            <>
              <span className="mx-auto inline-flex h-16 w-16 items-center justify-center rounded-full bg-gold/15 text-gold-deep dark:text-gold">
                <Icon name="clock" className="h-8 w-8" />
              </span>
              <h1 className="mt-6 display-md">Order received</h1>
              <p className="mx-auto mt-3 max-w-md text-muted">
                We&apos;re still waiting for Stripe to confirm your payment. Please refresh in a minute — or call us on{" "}
                <a href={BUSINESS.phoneHref} className="font-semibold text-vermilion">
                  {BUSINESS.phoneDisplay}
                </a>{" "}
                quoting your order reference.
              </p>
            </>
          )}

          {error && !paid && !loading && <p className="mx-auto mt-4 max-w-md rounded-xl bg-vermilion/[0.07] px-4 py-2 text-sm text-vermilion">{error}</p>}

          {(order || shortRef) && (
            <dl className="mx-auto mt-8 grid max-w-md gap-3 rounded-2xl bg-page p-5 text-left text-sm">
              {shortRef && (
                <div className="flex justify-between gap-4">
                  <dt className="text-muted">Order reference</dt>
                  <dd className="font-semibold tracking-wider">#{shortRef}</dd>
                </div>
              )}
              {order && (
                <>
                  <div className="flex justify-between gap-4">
                    <dt className="text-muted">Total paid</dt>
                    <dd className="font-semibold tabular-nums">{formatGBP(order.total)}</dd>
                  </div>
                  <div className="flex justify-between gap-4">
                    <dt className="text-muted">Payment</dt>
                    <dd className={paid ? "font-semibold text-[#1F7A4D]" : "font-semibold text-gold-deep dark:text-gold"}>
                      {paid ? "Paid" : failed ? "Not completed" : "Awaiting confirmation"}
                    </dd>
                  </div>
                  {Array.isArray(order.items) && order.items.length > 0 && (
                    <div className="border-t border-line/10 pt-3">
                      <dt className="sr-only">Items</dt>
                      <dd>
                        <ul className="space-y-1.5">
                          {order.items.map((it, i) => (
                            <li key={`${it.itemId}-${i}`} className="flex justify-between gap-4">
                              <span>
                                {it.quantity} × {it.name}
                              </span>
                              <span className="tabular-nums text-muted">{formatGBP(Number(it.price) * Number(it.quantity))}</span>
                            </li>
                          ))}
                        </ul>
                      </dd>
                    </div>
                  )}
                </>
              )}
              <div className="flex gap-2 border-t border-line/10 pt-3 text-muted">
                <Icon name="store" className="mt-0.5 h-4 w-4 flex-shrink-0 text-vermilion" />
                <span>Collect from {ADDRESS_ONE_LINE}</span>
              </div>
            </dl>
          )}

          <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
            {failed ? (
              <Link href="/menu/" className="btn-primary">
                Order again
              </Link>
            ) : (
              <a href={BUSINESS.directionsUrl} target="_blank" rel="noopener noreferrer" className="btn-primary">
                <Icon name="directions" className="h-4 w-4" /> Directions to collect
              </a>
            )}
            <Link href="/" className="btn-outline">
              Back to home
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}

export default OrderSuccess;
