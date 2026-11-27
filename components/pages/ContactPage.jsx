import PageHero from "@/components/restaurant/PageHero";
import ContactSection from "@/components/restaurant/ContactSection";
import FaqSection from "@/components/restaurant/FaqSection";

export default function ContactPage() {
  return (
    <>
      <PageHero
        title="Contact & Directions"
        crumbs={[{ name: "Contact", path: "/contact/" }]}
        lead="123 Meridian Place, London E14 9FF · 020 7987 7621"
      />
      <ContactSection headingAs="h2" />
      <FaqSection />
    </>
  );
}
