import { Helmet } from "react-helmet-async";
import Header from "../Components/Restaurant/Header";
import TopBar from "../Components/Restaurant/TopBar";
import HeroSection from "../Components/Restaurant/HeroSection";
import AboutSection from "../Components/Restaurant/AboutSection";
import MenuSection from "../Components/Restaurant/MenuSection";
import SpecialSection from "../Components/Restaurant/SpecialSection";
import ReviewsSection from "../Components/Restaurant/ReviewsSection";
import ContactSection from "../Components/Restaurant/ContactSection";

function Home() {
  return (
    <>
      <Helmet>
        <title>Sushi Hanabi - Premium Japanese Sushi Restaurant | London | Order Online</title>
        <meta name="description" content="Premium Japanese sushi restaurant in London. Fresh sushi, sashimi, bento boxes, and more. Order online for delivery or visit us at 53 Skyline Village, Lime Harbour, E14 9TS. Call 07757122223." />
        <meta name="keywords" content="sushi restaurant london, japanese restaurant, sushi delivery london, sashimi, bento box, canary wharf sushi, lime harbour restaurant, sushi hanabi" />
        <link rel="canonical" href="https://sushihanabi.uk/" />
        <meta property="og:title" content="Sushi Hanabi - Premium Japanese Sushi Restaurant | London" />
        <meta property="og:description" content="Premium Japanese sushi restaurant in London serving the finest quality dishes. Order online for delivery or visit us at 53 Skyline Village, Lime Harbour, E14 9TS." />
        <meta property="og:url" content="https://sushihanabi.uk/" />
        <meta property="og:type" content="website" />
        <meta property="og:image" content="https://sushihanabi.uk/sushilogo.png" />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content="Sushi Hanabi - Premium Japanese Sushi Restaurant" />
        <meta name="twitter:description" content="Premium Japanese sushi restaurant in London. Fresh sushi, sashimi, bento boxes, and more." />
        <meta name="twitter:image" content="https://sushihanabi.uk/sushilogo.png" />
      </Helmet>
      
      <TopBar />
      <Header />
      <div className="pt-0">
        <HeroSection />
      </div>
      <AboutSection />
      <MenuSection />
      <SpecialSection />
      <ReviewsSection />
      <ContactSection />
    </>
  );
}

export default Home;
