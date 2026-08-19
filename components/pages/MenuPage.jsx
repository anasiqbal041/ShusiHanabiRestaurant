'use client';
import MenuSection from "@/components/restaurant/MenuSection";
import PageHero from "@/components/restaurant/PageHero";

function Menu() {
  return (
    <>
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
