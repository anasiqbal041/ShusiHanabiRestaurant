import Link from "next/link";
import Icon from "@/components/ui/Icon";
import { ONLINE_OFFER } from "@/lib/promo";

/**
 * Online-order offer. Renders nothing unless ONLINE_OFFER.active is true — which must only
 * be switched on once the backend/Stripe actually applies the discount (see lib/promo.js).
 */
export default function PromoSection() {
  if (!ONLINE_OFFER.active) return null;

  return (
    <section className="bg-page py-16 sm:py-20" aria-labelledby="offer-title">
      <div className="container">
        <div className="relative grid overflow-hidden rounded-[32px] bg-vermilion text-ivory lg:grid-cols-2">
          <div className="relative z-10 p-8 sm:p-12 lg:p-16">
            <p className="eyebrow eyebrow-light !text-ivory/80">Online exclusive</p>
            <p className="mt-6 font-display text-7xl font-medium leading-none sm:text-8xl">
              {ONLINE_OFFER.percent}%<span className="ml-3 align-top text-2xl tracking-[0.2em] sm:text-3xl">OFF</span>
            </p>
            <h2 id="offer-title" className="display-md mt-6 text-balance text-ivory">
              {ONLINE_OFFER.headline}
            </h2>
            <p className="mt-4 max-w-md text-ivory/85 sm:text-lg">{ONLINE_OFFER.summary}</p>
            <p className="mt-2 text-sm text-ivory/75">{ONLINE_OFFER.redemption}</p>
            <Link href="/menu/" className="btn mt-8 bg-ivory text-charcoal hover:bg-white">
              Order Online &amp; Save
              <Icon name="arrowRight" className="h-4 w-4" />
            </Link>
            <p className="mt-6 text-xs text-ivory/65">{ONLINE_OFFER.terms}</p>
          </div>
          <div className="relative min-h-[280px]">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/images/editorial/unagi-don.webp"
              alt="Unagi don — glazed grilled eel over rice"
              width={900}
              height={815}
              loading="lazy"
              className="absolute inset-0 h-full w-full object-cover"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
