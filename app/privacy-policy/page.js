import { buildMetadata } from "@/lib/seo";
import PrivacyPolicyPage from "@/components/pages/PrivacyPolicyPage";

export const metadata = buildMetadata({
  title: "Privacy Policy | Sushi Hanabi London",
  description:
    "Privacy Policy for Sushi Hanabi Ltd. How we collect, use and protect personal data, cookies and Google advertising on sushihanabi.uk.",
  path: "/privacy-policy",
});

export default function Page() {
  return <PrivacyPolicyPage />;
}
