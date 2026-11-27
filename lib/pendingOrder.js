"use client";

/**
 * Remembers the order we just sent to Stripe so that, if the customer comes back to the
 * site without passing through /order-success (closed tab, broken redirect, back button),
 * we can verify the payment with the existing `POST /api/orders/confirm-payment` endpoint
 * and avoid them paying twice for the same basket.
 */
const KEY = "sh_pending_order_v1";
const MAX_AGE_MS = 6 * 60 * 60 * 1000;

export function savePendingOrder(orderId, total) {
  try {
    localStorage.setItem(KEY, JSON.stringify({ orderId: String(orderId), total, at: Date.now() }));
  } catch {
    /* storage unavailable */
  }
}

export function readPendingOrder() {
  try {
    const raw = localStorage.getItem(KEY);
    if (!raw) return null;
    const data = JSON.parse(raw);
    if (!data?.orderId || Date.now() - (data.at || 0) > MAX_AGE_MS) {
      localStorage.removeItem(KEY);
      return null;
    }
    return data;
  } catch {
    return null;
  }
}

export function clearPendingOrder() {
  try {
    localStorage.removeItem(KEY);
  } catch {
    /* ignore */
  }
}
