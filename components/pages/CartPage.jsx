'use client';
import { useContext, useState } from "react";
import Link from "next/link";
import { toast } from "react-toastify";
import { Store, cartItemKey } from "@/lib/store";
import { cartTotals, formatGBP, unitPrice } from "@/lib/cart";
import { verifiedDishImage } from "@/lib/menuImages";
import { ONLINE_OFFER } from "@/lib/promo";
import { BUSINESS, ADDRESS_ONE_LINE } from "@/lib/site";
import DishImage from "@/components/ui/DishImage";
import Icon from "@/components/ui/Icon";
import CheckoutSteps from "@/components/checkout/CheckoutSteps";
import { QtyControl } from "@/components/restaurant/ProductCard";

function Cart() {
  const { state, dispatch, ready } = useContext(Store);
  const { cart } = state;
  const { count, subtotal } = cartTotals(cart);
  const [confirmClear, setConfirmClear] = useState(false);

  const setQty = (item, quantity) => {
    const key = cartItemKey(item);
    if (quantity <= 0) {
      dispatch({ type: "CART_REMOVE", payload: key });
      toast.info(`${item.name} removed`);
    } else {
      dispatch({ type: "CART_UPDATE_QTY", payload: { key, quantity } });
    }
  };

  return (
    <section className="min-h-[70vh] bg-page pt-chrome">
      <div className="container pb-20 pt-8 sm:pt-12">
        <CheckoutSteps current={0} />
        <div className="mt-8 flex flex-wrap items-end justify-between gap-4">
          <div>
            <h1 className="display-lg">Your basket</h1>
            {ready && count > 0 && (
              <p className="mt-2 text-muted">
                {count} item{count === 1 ? "" : "s"} · collection from Meridian Place
              </p>
            )}
          </div>
          {count > 0 && (
            <Link href="/menu/" className="btn-ghost btn-sm">
              <Icon name="plus" className="h-4 w-4" /> Add more dishes
            </Link>
          )}
        </div>

        {!ready ? (
          <div className="mt-10 h-48 animate-pulse rounded-3xl bg-fg/[0.05]" aria-busy="true" />
        ) : cart.length === 0 ? (
          <div className="mt-10 rounded-3xl border border-line/10 bg-surface px-6 py-16 text-center">
            <span className="mx-auto inline-flex h-16 w-16 items-center justify-center rounded-full bg-vermilion/10 text-vermilion">
              <Icon name="bag" className="h-7 w-7" />
            </span>
            <h2 className="mt-5 font-display text-3xl">Your basket is empty</h2>
            <p className="mx-auto mt-2 max-w-md text-muted">
              Explore nigiri, sashimi, rolls and bento — freshly prepared for collection at Meridian Place.
            </p>
            <Link href="/menu/" className="btn-primary mt-7">
              Browse the menu
              <Icon name="arrowRight" className="h-4 w-4" />
            </Link>
          </div>
        ) : (
          <div className="mt-8 grid gap-8 lg:grid-cols-12 lg:gap-10">
            <div className="lg:col-span-7 xl:col-span-8">
              <ul className="divide-y divide-line/10 rounded-3xl border border-line/10 bg-surface px-4 sm:px-6">
                {cart.map((item) => {
                  const unit = unitPrice(item.price);
                  return (
                    <li key={cartItemKey(item)} className="flex gap-4 py-5">
                      <DishImage
                        name={item.name}
                        sources={[verifiedDishImage(item.name), item.image]}
                        className="h-20 w-20 flex-shrink-0 rounded-xl sm:h-24 sm:w-24"
                      />
                      <div className="flex min-w-0 flex-1 flex-col justify-between gap-3 sm:flex-row sm:items-center">
                        <div className="min-w-0">
                          <h3 className="font-display text-xl leading-snug">{item.name}</h3>
                          <p className="mt-0.5 text-sm text-muted">{formatGBP(unit)} each</p>
                        </div>
                        <div className="flex items-center justify-between gap-5 sm:justify-end">
                          <QtyControl qty={item.quantity} name={item.name} onAdd={() => setQty(item, 1)} onChange={(n) => setQty(item, n)} size="sm" />
                          <p className="w-20 text-right font-semibold tabular-nums">{formatGBP(unit * item.quantity)}</p>
                        </div>
                      </div>
                    </li>
                  );
                })}
              </ul>

              <div className="mt-4 flex justify-end">
                {confirmClear ? (
                  <div className="flex items-center gap-3 text-sm">
                    <span className="text-muted">Remove everything?</span>
                    <button
                      type="button"
                      className="font-semibold text-vermilion hover:underline"
                      onClick={() => {
                        dispatch({ type: "CART_CLEAR" });
                        setConfirmClear(false);
                        toast.info("Basket cleared");
                      }}
                    >
                      Yes, clear basket
                    </button>
                    <button type="button" className="text-muted hover:text-fg" onClick={() => setConfirmClear(false)}>
                      Cancel
                    </button>
                  </div>
                ) : (
                  <button type="button" className="text-sm text-muted hover:text-vermilion" onClick={() => setConfirmClear(true)}>
                    Clear basket
                  </button>
                )}
              </div>
            </div>

            <aside className="lg:col-span-5 xl:col-span-4">
              <div className="rounded-3xl border border-line/10 bg-surface p-6 lg:sticky lg:top-[calc(var(--site-chrome-h)+24px)]">
                <h2 className="font-display text-2xl">Order summary</h2>
                <dl className="mt-5 space-y-3 text-[15px]">
                  <div className="flex justify-between">
                    <dt className="text-muted">Subtotal ({count} item{count === 1 ? "" : "s"})</dt>
                    <dd className="tabular-nums">{formatGBP(subtotal)}</dd>
                  </div>
                  {ONLINE_OFFER.active && (
                    <div className="flex justify-between gap-4 text-vermilion">
                      <dt>{ONLINE_OFFER.percent}% online offer</dt>
                      <dd className="text-right text-sm">{ONLINE_OFFER.redemption}</dd>
                    </div>
                  )}
                  <div className="flex justify-between">
                    <dt className="text-muted">Collection</dt>
                    <dd>Free</dd>
                  </div>
                  <div className="flex items-baseline justify-between border-t border-line/10 pt-4">
                    <dt className="font-semibold">Total</dt>
                    <dd className="text-2xl font-semibold tabular-nums">{formatGBP(subtotal)}</dd>
                  </div>
                </dl>

                <Link href="/checkout/" className="btn-primary mt-6 min-h-[56px] w-full text-base">
                  Continue to checkout
                  <Icon name="arrowRight" className="h-4 w-4" />
                </Link>

                <ul className="mt-6 space-y-3 border-t border-line/10 pt-5 text-sm text-muted">
                  <li className="flex gap-3">
                    <Icon name="store" className="mt-0.5 h-4 w-4 flex-shrink-0 text-vermilion" />
                    <span>Collection from {ADDRESS_ONE_LINE}</span>
                  </li>
                  <li className="flex gap-3">
                    <Icon name="lock" className="mt-0.5 h-4 w-4 flex-shrink-0 text-vermilion" />
                    <span>Secure card payment with Stripe. Prices in GBP.</span>
                  </li>
                  <li className="flex gap-3">
                    <Icon name="info" className="mt-0.5 h-4 w-4 flex-shrink-0 text-vermilion" />
                    <span>
                      Allergies? Add a note at checkout or call{" "}
                      <a href={BUSINESS.phoneHref} className="font-medium text-fg hover:text-vermilion">
                        {BUSINESS.phoneDisplay}
                      </a>
                      .
                    </span>
                  </li>
                </ul>
              </div>
            </aside>
          </div>
        )}
      </div>
    </section>
  );
}

export default Cart;
