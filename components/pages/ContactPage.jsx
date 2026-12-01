import Link from "next/link";
import PageHero from "@/components/restaurant/PageHero";
import ContactSection from "@/components/restaurant/ContactSection";
import FaqSection from "@/components/restaurant/FaqSection";
import { BUSINESS } from "@/lib/site";

export default function ContactPage() {
  return (
    <>
      <PageHero
        title="Contact & Directions"
        crumbs={[{ name: "Contact", path: "/contact/" }]}
        lead="123 Meridian Place, London E14 9FF · 020 7987 7621"
      />
      <ContactSection headingAs="h2" />

      <section className="border-t border-line/10 bg-surface py-14 sm:py-16" aria-labelledby="visitor-guide-title">
        <div className="container">
          <div className="max-w-2xl">
            <p className="eyebrow">Visitor &amp; collection guide</p>
            <h2 id="visitor-guide-title" className="display-md mt-3 text-balance">
              Visiting Meridian Place or collecting an order
            </h2>
          </div>
          <div className="mt-8 grid gap-6 md:grid-cols-3">
            <article className="rounded-3xl border border-line/10 bg-page p-6">
              <h3 className="font-display text-2xl text-fg">Dine-in service</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted sm:text-base">
                Walk-in guests are welcome throughout our opening hours. Online table booking isn&apos;t currently
                available, so if you have questions about seating or visiting with a group, please call{" "}
                <a href={BUSINESS.phoneHref} className="font-semibold text-vermilion hover:underline">
                  {BUSINESS.phoneDisplay}
                </a>
                .
              </p>
            </article>
            <article className="rounded-3xl border border-line/10 bg-page p-6">
              <h3 className="font-display text-2xl text-fg">Collecting an online order</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted sm:text-base">
                Website orders are for collection only from{" "}
                <strong className="font-medium text-fg">
                  {BUSINESS.address.street}, {BUSINESS.address.locality} {BUSINESS.address.postcode}
                </strong>
                . After paying securely via Stripe, bring your order confirmation when you arrive at the restaurant.
              </p>
              <Link href="/menu/" className="mt-4 inline-block text-sm font-semibold text-vermilion hover:underline">
                Start an order →
              </Link>
            </article>
            <article className="rounded-3xl border border-line/10 bg-page p-6">
              <h3 className="font-display text-2xl text-fg">Allergens &amp; order changes</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted sm:text-base">
                If you have food allergies or need to change or cancel a paid collection order, call{" "}
                <a href={BUSINESS.phoneHref} className="font-semibold text-vermilion hover:underline">
                  {BUSINESS.phoneDisplay}
                </a>{" "}
                as soon as possible, or email{" "}
                <a href={`mailto:${BUSINESS.email}`} className="font-semibold text-vermilion hover:underline">
                  {BUSINESS.email}
                </a>
                .
              </p>
            </article>
          </div>
        </div>
      </section>

      <FaqSection />
    </>
  );
}
