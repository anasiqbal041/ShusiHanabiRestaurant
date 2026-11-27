import HeroSection from "@/components/restaurant/HeroSection";
import TrustStrip from "@/components/restaurant/TrustStrip";
import AboutSection from "@/components/restaurant/AboutSection";
import MenuSection from "@/components/restaurant/MenuSection";
import SpecialSection from "@/components/restaurant/SpecialSection";
import PromoSection from "@/components/restaurant/PromoSection";
import FaqSection from "@/components/restaurant/FaqSection";
import ContactSection from "@/components/restaurant/ContactSection";

export default function HomePage({ initialMenu = null }) {
  return (
    <>
      <HeroSection />
      <TrustStrip />
      <SpecialSection initialMenu={initialMenu} />
      <MenuSection initialMenu={initialMenu} />
      <PromoSection />
      <AboutSection />
      <FaqSection />
      <ContactSection showForm={false} />
    </>
  );
}
