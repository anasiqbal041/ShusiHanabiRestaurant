import MenuSection from "@/components/restaurant/MenuSection";
import PageHero from "@/components/restaurant/PageHero";
import { BUSINESS } from "@/lib/site";
import { ONLINE_OFFER } from "@/lib/promo";
import Icon from "@/components/ui/Icon";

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
    </>
  );
}
