import { buildMetadata } from "@/lib/seo";
import HomePage from "@/components/pages/HomePage";

export const metadata = buildMetadata({
  title: "Sushi London E14 | Sushi Hanabi Canary Wharf | Order Online",
  description:
    "Sushi in London E14. Fresh nigiri, sashimi, rolls and bento at Sushi Hanabi, 123 Meridian Place near Canary Wharf. Dine in, collect or order online. Call 020 7987 7621.",
  path: "/",
});

export default function Page() {
  return <HomePage />;
}
