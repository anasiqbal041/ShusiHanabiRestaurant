import Seo from "../Components/Restaurant/Seo";
import PageHero from "../Components/Restaurant/PageHero";

function AboutUs() {
  return (
    <>
      <Seo
        title="About Sushi Hanabi | Japanese Sushi Restaurant London E14"
        description="Sushi Hanabi is a Japanese sushi restaurant at 123 Meridian Place, London E14 near Canary Wharf. Fresh sushi, sashimi and bento — dine in or order online."
        path="/about"
      />

      <PageHero
        title="About Us"
        crumb="About"
        image="https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=1200&q=70&auto=format&fit=crop"
      />

      <section className="section-paper py-12 md:py-20">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto panel-card p-6 md:p-10">
            <h2 className="font-display text-3xl sm:text-4xl md:text-5xl font-semibold text-gray-800 dark:text-white mb-6 md:mb-8 text-center">
              Welcome to <span className="text-brand-crimson">Sushi Hanabi</span>
            </h2>
            <div className="space-y-5 text-gray-600 dark:text-gray-300 text-base sm:text-lg leading-relaxed">
              <p>
                Sushi Hanabi is a contemporary Japanese restaurant in London E14, a short walk from Canary Wharf.
                We serve sushi, sashimi, nigiri and bento prepared daily for dine-in, collection and online orders.
              </p>
              <p>
                Our kitchen works with trusted UK suppliers and classic Japanese technique: clean cuts, balanced seasoning,
                and plates that look as considered as they taste.
              </p>
              <p>
                Whether you are booking a table after work, celebrating with family, or ordering in, you will find a calm
                room, clear allergen advice on request, and straightforward service. Call 020 7987 7621 or visit us at
                123 Meridian Place, London E14 9FF.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 md:gap-6 mt-10">
              {[
                ["10+", "Years of craft"],
                ["E14", "London address"],
                ["100+", "Menu dishes"],
              ].map(([n, l]) => (
                <div key={l} className="text-center dish-card py-6">
                  <div className="font-display text-4xl font-semibold text-brand-crimson">{n}</div>
                  <div className="text-sm md:text-base text-gray-600 dark:text-gray-400 mt-2">{l}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

export default AboutUs;
