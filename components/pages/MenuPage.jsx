import Link from "next/link";
import MenuSection from "@/components/restaurant/MenuSection";
import PageHero from "@/components/restaurant/PageHero";
import { BUSINESS } from "@/lib/site";
import { ONLINE_OFFER } from "@/lib/promo";
import Icon from "@/components/ui/Icon";

const SUSHI_GUIDE = [
  {
    name: "Nigiri (2 pieces)",
    body: "Hand-pressed oblongs of seasoned sushi rice topped with a single slice of fish or seafood such as salmon, tuna, prawn, or grilled eel.",
  },
  {
    name: "Sashimi (3 pieces)",
    body: "Cleanly sliced raw fish served without rice, allowing the natural texture and flavour of salmon, tuna, or white fish to stand on its own.",
  },
  {
    name: "Maki & Hosomaki",
    body: "Traditional nori seaweed rolls with seasoned rice on the outside. Slender hosomaki highlight a single filling, while futo maki are larger, multi-filling rolls.",
  },
  {
    name: "Uramaki & Crunch Rolls",
    body: "Inside-out rolls (8 pieces) with rice on the outside, sesame or tobiko finishes, and fillings like crispy prawn tempura, avocado, or spicy tuna.",
  },
  {
    name: "Temaki Hand Rolls",
    body: "Crisp cones of nori seaweed rolled by hand to order with sushi rice, fish, and fresh vegetables — best enjoyed immediately for crunch.",
  },
  {
    name: "Don Bowls & Bento Boxes",
    body: "Hearty warm rice bowls topped with glazed unagi or fresh salmon, alongside balanced bento boxes and shareable set platters.",
  },
];

export default function MenuPage({ initialMenu = null }) {
  return (
    <>
      <PageHero
        eyebrow="Order online · Collection"
        title="Our Menu"
        crumbs={[{ name: "Menu", path: "/menu/" }]}
        lead="Fresh sushi, sashimi, rolls, don and bento from our kitchen at Meridian Place, Canary Wharf. Add dishes to your basket, pay securely by card and collect from the restaurant."
      >
        <ul className="mt-6 flex flex-wrap gap-x-6 gap-y-2 text-sm text-fg/75">
          <li className="inline-flex items-center gap-2">
            <Icon name="store" className="h-4 w-4 text-vermilion" /> Collection from {BUSINESS.address.street}
          </li>
          <li className="inline-flex items-center gap-2">
            <Icon name="lock" className="h-4 w-4 text-vermilion" /> Secure Stripe card payment
          </li>
          {ONLINE_OFFER.active && (
            <li className="inline-flex items-center gap-2 font-semibold text-vermilion">
              {ONLINE_OFFER.percent}% OFF online orders
            </li>
          )}
        </ul>
      </PageHero>
      <MenuSection initialMenu={initialMenu} showIntro={false} headingAs="h2" />

      <section className="border-t border-line/10 bg-surface py-16 sm:py-20" aria-labelledby="menu-guide-title">
        <div className="container">
          <div className="max-w-2xl">
            <p className="eyebrow">Japanese cuisine guide</p>
            <h2 id="menu-guide-title" className="display-md mt-3 text-balance">
              Understanding our sushi styles &amp; portions
            </h2>
            <p className="mt-3 text-muted sm:text-lg">
              New to ordering Japanese food, or choosing between styles for lunch or dinner? Here is how our menu
              categories differ.
            </p>
          </div>

          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {SUSHI_GUIDE.map((item) => (
              <article key={item.name} className="rounded-2xl border border-line/10 bg-page p-6">
                <h3 className="font-display text-2xl text-fg">{item.name}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted sm:text-base">{item.body}</p>
              </article>
            ))}
          </div>

          <div className="mt-10 grid gap-6 rounded-3xl border border-line/10 bg-page p-6 sm:p-8 lg:grid-cols-2">
            <div>
              <h3 className="font-display text-2xl text-fg">Dietary options &amp; allergen advice</h3>
              <p className="mt-3 text-sm leading-relaxed text-muted sm:text-base">
                Our kitchen serves both raw fish dishes (sashimi, nigiri, chirashi) and cooked options (such as prawn
                tempura, ebi panko rolls, unagi don, bento boxes, gyoza, edamame, and miso soup). Dishes in a Japanese
                kitchen may contain or come into contact with fish, crustaceans, molluscs, soy, sesame, gluten/wheat
                (in soy sauce and tempura batter), and egg or mustard in dressings.
              </p>
              <p className="mt-3 text-sm leading-relaxed text-muted sm:text-base">
                Please include any allergies or intolerances in your order note at checkout, or call us on{" "}
                <a href={BUSINESS.phoneHref} className="font-semibold text-vermilion hover:underline">
                  {BUSINESS.phoneDisplay}
                </a>{" "}
                before ordering so our kitchen can advise you.
              </p>
            </div>
            <div>
              <h3 className="font-display text-2xl text-fg">Collection &amp; payment information</h3>
              <p className="mt-3 text-sm leading-relaxed text-muted sm:text-base">
                All prices on this menu are in pounds sterling (GBP). Online orders placed through our website are for
                collection from{" "}
                <strong className="font-medium text-fg">
                  {BUSINESS.address.street}, {BUSINESS.address.locality} {BUSINESS.address.postcode}
                </strong>
                . Card payments are processed securely by Stripe at checkout; we never see or store your card details.
              </p>
              <div className="mt-5 flex flex-wrap gap-3">
                <Link href="/contact/" className="btn-outline btn-sm">
                  Directions &amp; opening hours
                </Link>
                <Link href="/terms/" className="btn-ghost btn-sm">
                  Ordering terms
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
