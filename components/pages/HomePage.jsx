'use client';
import HeroSection from "@/components/restaurant/HeroSection";
import TrustStrip from "@/components/restaurant/TrustStrip";
import AboutSection from "@/components/restaurant/AboutSection";
import MenuSection from "@/components/restaurant/MenuSection";
import SpecialSection from "@/components/restaurant/SpecialSection";
import ReviewsSection from "@/components/restaurant/ReviewsSection";
import ContactSection from "@/components/restaurant/ContactSection";

function Home() {
  return (
    <>
      <HeroSection />
      <TrustStrip />
      <AboutSection />
      <MenuSection />
      <SpecialSection />
      <ReviewsSection />
      <ContactSection />
    </>
  );
}

export default Home;
