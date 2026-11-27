import { buildMetadata } from "@/lib/seo";
import OurTeamPage from "@/components/pages/OurTeamPage";

export const metadata = buildMetadata({
  title: "Our Team | Sushi Hanabi Canary Wharf, London E14",
  description:
    "Meet the chefs and team behind Sushi Hanabi, the Japanese sushi restaurant at 123 Meridian Place, Canary Wharf, London E14.",
  path: "/our-team/",
});

export default function Page() {
  return <OurTeamPage />;
}
