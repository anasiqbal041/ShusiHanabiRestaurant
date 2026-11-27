/**
 * Online-order promotion.
 *
 * IMPORTANT — keep `active: false` until the discount is really applied at payment.
 * As of this redesign the backend (`POST /api/orders/create-checkout`) charges full
 * menu prices: it has no discount logic and Stripe Checkout is created without
 * promotion codes. Advertising "30% OFF" on the site while Stripe charges full price
 * would mislead customers (and breaches UK CAP advertising rules).
 *
 * Once the backend applies the discount, set `active: true` and the promo banner,
 * homepage offer section and basket/checkout notes switch on automatically.
 * The site never calculates or sends discounted prices itself — the backend/Stripe
 * total is always the amount charged.
 */
export const ONLINE_OFFER = {
  active: false,
  percent: 30,
  headline: "A Little More Sushi. A Little Less to Pay.",
  summary: "Enjoy 30% OFF your online order at Sushi Hanabi.",
  /** How the discount is redeemed. Update to match the backend once live. */
  redemption: "Discount applied automatically at secure checkout.",
  terms: "Online orders for collection only. Cannot be combined with other offers.",
};
