/** Pure cart helpers shared by the header, basket, checkout and mobile order bar. */

export function unitPrice(price) {
  if (typeof price === "number") return Number.isFinite(price) ? price : 0;
  const value = parseFloat(String(price ?? "").replace(/[£$,\s]/g, ""));
  return Number.isFinite(value) ? value : 0;
}

export function formatGBP(value) {
  return `£${(Math.round(unitPrice(value) * 100) / 100).toFixed(2)}`;
}

/** Matches the server's arithmetic in orderController.createCheckout (sum of price × qty, rounded to pence). */
export function cartTotals(cart = []) {
  const count = cart.reduce((n, i) => n + (Number(i.quantity) || 0), 0);
  const subtotal = cart.reduce((sum, i) => sum + unitPrice(i.price) * (Number(i.quantity) || 0), 0);
  return { count, subtotal: Math.round(subtotal * 100) / 100 };
}
