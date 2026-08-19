import { buildMetadata } from "@/lib/seo";
import CookiePolicyPage from "@/components/pages/CookiePolicyPage";

export const metadata = buildMetadata({
  title: "Cookie Policy | Sushi Hanabi London",
  description:
    "Cookie Policy for Sushi Hanabi Ltd. How cookies and similar technologies are used on sushihanabi.uk.",
  path: "/cookie-policy",
});

export default function Page() {
  return <CookiePolicyPage />;
}
