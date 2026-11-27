import { buildMetadata, menuJsonLd, jsonLdString } from "@/lib/seo";
import { fetchMenuForBuild } from "@/lib/menuData";
import MenuPage from "@/components/pages/MenuPage";

export const metadata = buildMetadata({
  title: "Sushi Menu & Online Ordering | Sushi Hanabi Canary Wharf, London E14",
  description:
    "Order sushi online in Canary Wharf: nigiri, sashimi, maki, uramaki, temaki, don and bento from Sushi Hanabi, 123 Meridian Place, London E14. Prices in GBP. Secure Stripe checkout for collection.",
  path: "/menu/",
});

export default async function Page() {
  const initialMenu = await fetchMenuForBuild();
  const ld = menuJsonLd(initialMenu);
  return (
    <>
      {ld && <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLdString(ld) }} />}
      <MenuPage initialMenu={initialMenu} />
    </>
  );
}
