import Seo from "../Components/Restaurant/Seo";
import MenuSection from "../Components/Restaurant/MenuSection";
import PageHero from "../Components/Restaurant/PageHero";

function Menu() {
  return (
    <>
      <Seo
        title="Sushi Menu London | Nigiri, Sashimi & Bento | Sushi Hanabi E14"
        description="Order sushi online in London E14. Nigiri, sashimi, uramaki, temaki and bento from Sushi Hanabi near Canary Wharf. Prices in GBP. Secure Stripe checkout."
        path="/menu"
      />
      <PageHero
        title="Sushi Menu"
        crumb="Menu"
        image="https://images.unsplash.com/photo-1579584425555-c3ce17fd4351?w=1200&q=70&auto=format&fit=crop"
      />
      <MenuSection />
    </>
  );
}

export default Menu;
