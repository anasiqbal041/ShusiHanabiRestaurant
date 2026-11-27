'use client';
import { useContext, useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Store } from "@/lib/store";
import { cartTotals, formatGBP } from "@/lib/cart";
import Icon from "@/components/ui/Icon";

const HIDDEN_ON = ["/cart", "/checkout", "/order-success", "/order-cancel"];

/**
 * Mobile-only sticky bar.
 *  - Basket has items → "View basket · n items · £total"
 *  - Basket empty, on the homepage after the hero → "Order Online"
 * A spacer of equal height is rendered so the bar never covers page content.
 */
export default function MobileOrderBar() {
  const { state, ready } = useContext(Store);
  const pathname = (usePathname() || "/").replace(/\/+$/, "") || "/";
  const { count, subtotal } = cartTotals(state.cart);
  const [pastHero, setPastHero] = useState(false);

  useEffect(() => {
    const onScroll = () => setPastHero(window.scrollY > 520);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  if (!ready || HIDDEN_ON.some((p) => pathname.startsWith(p))) return null;
  const showBasket = count > 0;
  const showOrder = !showBasket && pathname === "/" && pastHero;
  if (!showBasket && !showOrder) return null;

  return (
    <>
      <div className="h-[84px] lg:hidden" aria-hidden="true" />
      <div className="fixed inset-x-0 bottom-0 z-40 px-3 pb-[max(12px,env(safe-area-inset-bottom))] pt-2 lg:hidden animate-slide-up">
        {showBasket ? (
          <Link
            href="/cart/"
            className="flex min-h-[56px] items-center justify-between gap-3 rounded-2xl bg-charcoal px-4 text-ivory shadow-[0_18px_40px_-12px_rgba(21,18,16,0.6)]"
          >
            <span className="flex items-center gap-3">
              <span className="relative inline-flex h-9 w-9 items-center justify-center rounded-full bg-vermilion">
                <Icon name="bag" className="h-[18px] w-[18px]" />
              </span>
              <span className="text-left leading-tight">
                <span className="block text-[15px] font-semibold">View basket</span>
                <span className="block text-xs text-ivory/70">
                  {count} item{count === 1 ? "" : "s"}
                </span>
              </span>
            </span>
            <span className="flex items-center gap-2 text-base font-semibold">
              {formatGBP(subtotal)}
              <Icon name="arrowRight" className="h-4 w-4 text-gold" />
            </span>
          </Link>
        ) : (
          <Link href="/menu/" className="btn-primary w-full min-h-[54px] rounded-2xl text-base">
            Order Online
            <Icon name="arrowRight" className="h-4 w-4" />
          </Link>
        )}
      </div>
    </>
  );
}
