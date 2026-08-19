import Seo from "../Components/Restaurant/Seo";
import HeroSection from "../Components/Restaurant/HeroSection";
import TrustStrip from "../Components/Restaurant/TrustStrip";
import AboutSection from "../Components/Restaurant/AboutSection";
import MenuSection from "../Components/Restaurant/MenuSection";
import SpecialSection from "../Components/Restaurant/SpecialSection";
import ReviewsSection from "../Components/Restaurant/ReviewsSection";
import ContactSection from "../Components/Restaurant/ContactSection";

function Home() {
  return (
    <>
      <Seo
        title="Sushi London E14 | Sushi Hanabi Canary Wharf | Order Online"
        description="Sushi in London E14. Fresh nigiri, sashimi, rolls and bento at Sushi Hanabi, 123 Meridian Place near Canary Wharf. Dine in, collect or order online. Call 020 7987 7621."
        path="/"
      />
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
