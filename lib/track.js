"use client";

/**
 * Thin wrapper around the Meta Pixel. Every call is a no-op unless the pixel has been
 * loaded (NEXT_PUBLIC_META_PIXEL_ID set AND the visitor accepted cookies).
 */
export function track(event, params) {
  if (typeof window === "undefined" || typeof window.fbq !== "function") return;
  try {
    window.fbq("track", event, params);
  } catch {
    /* never let analytics break ordering */
  }
}

export function trackAddToCart(item, price) {
  track("AddToCart", {
    content_ids: [String(item.itemId || item.id || item.name)],
    content_name: item.name,
    content_type: "product",
    value: Number(price) || 0,
    currency: "GBP",
  });
}
