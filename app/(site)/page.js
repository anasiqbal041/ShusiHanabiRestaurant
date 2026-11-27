import { buildMetadata } from "@/lib/seo";
import { fetchMenuForBuild } from "@/lib/menuData";
import HomePage from "@/components/pages/HomePage";

export const metadata = buildMetadata({
  title: "Sushi Hanabi | Japanese Sushi Restaurant in Canary Wharf, London E14",
  description:
    "Beautifully crafted sushi, sashimi, rolls and bento at Sushi Hanabi, 123 Meridian Place, Canary Wharf, London E14. Dine in, collect, or order sushi online with secure card payment.",
  path: "/",
});

export default async function Page() {
  const initialMenu = await fetchMenuForBuild();
  return <HomePage initialMenu={initialMenu} />;
}
