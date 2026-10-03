import { buildMetadata } from "@/lib/seo";
import OurTeamPage from "@/components/pages/OurTeamPage";

export const metadata = buildMetadata({
  title: "Our Team - Expert Chefs & Staff | Sushi Hanabi London",
  description:
    "Meet the expert team at Sushi Hanabi. Our skilled chefs and staff bring years of experience in Japanese cuisine to create exceptional dining experiences.",
  path: "/our-team",
});

export default function Page() {
  return <OurTeamPage />;
}
