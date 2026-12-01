import Link from "next/link";
import PageHero from "@/components/restaurant/PageHero";
import AboutSection from "@/components/restaurant/AboutSection";
import Icon from "@/components/ui/Icon";
import { BUSINESS, OPENING_HOURS } from "@/lib/site";

const STANDARDS = [
  {
    title: "Balanced sushi rice & knife work",
    body: "Good sushi starts with properly seasoned rice and clean, confident cuts. Whether we are slicing salmon and tuna for sashimi or pressing nigiri by hand, every portion is prepared fresh in our Canary Wharf kitchen.",
  },
  {
    title: "Dine-in & pre-ordered collection",
    body: "Join us at 123 Meridian Place for a sit-down meal, or order online for collection. Online orders are paid securely in GBP via Stripe so you can pick up your food without waiting at the till.",
  },
  {
    title: "Transparent pricing & allergen care",
    body: "Every dish on our website displays its full GBP menu price with no hidden fees. If you have food allergies or intolerances, let us know in your checkout notes or call us before placing an order.",
  },
];

export default function AboutPage() {
  return (
    <>
      <PageHero
        title="About Sushi Hanabi"
        eyebrow="Japanese restaurant · Canary Wharf"
        crumbs={[{ name: "About", path: "/about/" }]}
        lead="A contemporary Japanese restaurant at 123 Meridian Place, London E14 — a short walk from Canary Wharf. Sushi, sashimi, rolls, don and bento, for dine-in, collection and online orders."
      />
      <AboutSection />

      <section className="border-y border-line/10 bg-page py-16 sm:py-20" aria-labelledby="about-standards-title">
        <div className="container">
          <div className="max-w-2xl">
            <p className="eyebrow">How we work</p>
            <h2 id="about-standards-title" className="display-md mt-3 text-balance">
              Fresh preparation, honest service in London E14
            </h2>
            <p className="mt-3 text-muted sm:text-lg">
              Operated by {BUSINESS.legalName}, Sushi Hanabi serves guests across Canary Wharf and the Isle of Dogs seven
              days a week.
            </p>
          </div>

          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {STANDARDS.map((s) => (
              <article key={s.title} className="rounded-3xl border border-line/10 bg-surface p-7">
                <h3 className="font-display text-2xl text-fg">{s.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-muted sm:text-base">{s.body}</p>
              </article>
            ))}
          </div>

          <div className="mt-10 grid gap-6 rounded-3xl border border-line/10 bg-surface p-6 sm:p-8 md:grid-cols-2">
            <div>
              <h3 className="font-display text-2xl text-fg">Opening hours</h3>
              <dl className="mt-4 space-y-2 text-sm sm:text-base">
                {OPENING_HOURS.map((h) => (
                  <div key={h.label} className="flex justify-between gap-4 border-b border-line/10 pb-2 text-fg">
                    <dt>{h.label}</dt>
                    <dd className="tabular-nums text-muted">
                      {h.opens} – {h.closes}
                    </dd>
                  </div>
                ))}
              </dl>
            </div>
            <div className="flex flex-col justify-between">
              <div>
                <h3 className="font-display text-2xl text-fg">Visit or get in touch</h3>
                <p className="mt-3 text-sm leading-relaxed text-muted sm:text-base">
                  Find us at {BUSINESS.address.street}, {BUSINESS.address.locality} {BUSINESS.address.postcode}. Walk-ins
                  are welcome for dine-in; online table reservations are not currently offered. For any questions about
                  seating, group collection orders, or allergens, call{" "}
                  <a href={BUSINESS.phoneHref} className="font-semibold text-vermilion hover:underline">
                    {BUSINESS.phoneDisplay}
                  </a>{" "}
                  or email{" "}
                  <a href={`mailto:${BUSINESS.email}`} className="font-semibold text-vermilion hover:underline">
                    {BUSINESS.email}
                  </a>
                  .
                </p>
              </div>
              <div className="mt-6 flex flex-wrap gap-3">
                <Link href="/menu/" className="btn-primary btn-sm">
                  Browse the menu
                </Link>
                <Link href="/contact/" className="btn-outline btn-sm">
                  Contact &amp; directions
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-surface py-16 sm:py-20">
        <div className="container grid gap-6 md:grid-cols-3">
          {[
            { href: "/our-story/", title: "Our story", body: "What “Hanabi” means to us, and the idea behind the kitchen." },
            { href: "/our-team/", title: "Our team", body: "Meet the chefs and team at Meridian Place." },
            { href: "/gallery/", title: "Food gallery", body: "A closer look at dishes from our menu." },
          ].map((c) => (
            <Link key={c.href} href={c.href} className="group rounded-3xl border border-line/10 bg-page p-7 transition hover:shadow-lift">
              <h2 className="font-display text-2xl">{c.title}</h2>
              <p className="mt-2 text-muted">{c.body}</p>
              <span className="mt-5 inline-flex items-center gap-1 text-sm font-semibold text-vermilion">
                Read more <Icon name="arrowRight" className="h-4 w-4 transition group-hover:translate-x-1" />
              </span>
            </Link>
          ))}
        </div>
      </section>
    </>
  );
}
