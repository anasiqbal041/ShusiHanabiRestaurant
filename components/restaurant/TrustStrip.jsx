import Link from "next/link";
import Icon from "@/components/ui/Icon";
import { BUSINESS, OPENING_HOURS } from "@/lib/site";

const ITEMS = [
  {
    icon: "store",
    title: "Dine in or collect",
    body: "Enjoy your meal with us at Meridian Place, or collect your order to take away.",
  },
  {
    icon: "bag",
    title: "Order online",
    body: "Browse the full menu, add dishes to your basket and check out in minutes.",
    href: "/menu/",
    cta: "Start an order",
  },
  {
    icon: "lock",
    title: "Secure card payments",
    body: "Pay by card through Stripe's encrypted checkout. Prices in GBP.",
  },
  {
    icon: "pin",
    title: "Canary Wharf, E14",
    body: "123 Meridian Place, London E14 9FF.",
    href: BUSINESS.directionsUrl,
    cta: "Get directions",
    external: true,
  },
];

export default function TrustStrip() {
  return (
    <section className="seigaiha relative bg-charcoal text-ivory" aria-label="Why order from Sushi Hanabi">
      <div className="container grid gap-px overflow-hidden py-2 sm:grid-cols-2 lg:grid-cols-5">
        {ITEMS.map((item) => (
          <div key={item.title} className="flex gap-4 px-2 py-7 sm:px-4 lg:flex-col lg:gap-3 lg:py-10">
            <span className="inline-flex h-11 w-11 flex-shrink-0 items-center justify-center rounded-full border border-gold/40 text-gold">
              <Icon name={item.icon} className="h-5 w-5" />
            </span>
            <div>
              <h3 className="font-display text-xl font-medium text-ivory">{item.title}</h3>
              <p className="mt-1 text-sm leading-relaxed text-ivory/65">{item.body}</p>
              {item.href &&
                (item.external ? (
                  <a href={item.href} target="_blank" rel="noopener noreferrer" className="mt-2 inline-flex items-center gap-1 text-sm font-semibold text-gold hover:text-gold-soft">
                    {item.cta} <Icon name="arrowRight" className="h-3.5 w-3.5" />
                  </a>
                ) : (
                  <Link href={item.href} className="mt-2 inline-flex items-center gap-1 text-sm font-semibold text-gold hover:text-gold-soft">
                    {item.cta} <Icon name="arrowRight" className="h-3.5 w-3.5" />
                  </Link>
                ))}
            </div>
          </div>
        ))}

        <div className="flex gap-4 px-2 py-7 sm:px-4 lg:flex-col lg:gap-3 lg:py-10">
          <span className="inline-flex h-11 w-11 flex-shrink-0 items-center justify-center rounded-full border border-gold/40 text-gold">
            <Icon name="clock" className="h-5 w-5" />
          </span>
          <div className="min-w-0 flex-1">
            <h3 className="font-display text-xl font-medium text-ivory">Opening hours</h3>
            <dl className="mt-1 space-y-0.5 text-sm text-ivory/65">
              {OPENING_HOURS.map((h) => (
                <div key={h.short} className="flex justify-between gap-3">
                  <dt>{h.short}</dt>
                  <dd className="tabular-nums">
                    {h.opens}–{h.closes}
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </div>
    </section>
  );
}
