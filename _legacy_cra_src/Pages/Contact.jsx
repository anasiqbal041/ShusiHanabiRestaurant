import Seo from "../Components/Restaurant/Seo";
import PageHero from "../Components/Restaurant/PageHero";
import ContactSection from "../Components/Restaurant/ContactSection";

function Contact() {
  return (
    <>
      <Seo
        title="Contact Sushi Hanabi London E14 | Book a Table | 020 7987 7621"
        description="Book a table or order sushi in London E14. Sushi Hanabi, 123 Meridian Place, E14 9FF near Canary Wharf. Phone 020 7987 7621. Reservations and collection."
        path="/contact"
      />

      <PageHero title="Contact Us" crumb="Contact" />
      <ContactSection />
    </>
  );
}

export default Contact;
