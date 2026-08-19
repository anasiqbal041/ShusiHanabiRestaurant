import { Link } from "react-router-dom";

function AboutSection() {
  return (
    <section id="about" className="section-paper py-16 md:py-24">
      <div className="container mx-auto px-4">
        <div className="grid md:grid-cols-2 gap-10 md:gap-16 items-center">
          <div className="relative order-2 md:order-1 photo-stack my-4 md:my-6">
            <div>
              <img
                src="https://images.unsplash.com/photo-1579871494447-9811cf80d66c?w=900&q=80&auto=format&fit=crop"
                alt="Sushi Hanabi — premium Japanese sushi"
                title="Sushi Hanabi Restaurant"
                loading="lazy"
                className="w-full h-[360px] md:h-[480px] object-cover"
              />
            </div>
          </div>

          <div className="order-1 md:order-2">
            <p className="text-brand-crimson font-semibold tracking-[0.2em] uppercase text-xs mb-3">
              Our Story
            </p>
            <h2 className="font-display text-4xl sm:text-5xl md:text-6xl font-semibold text-brand-ink dark:text-white mb-5 leading-tight">
              Crafted with fire.
              <br />
              <span className="text-brand-crimson">Served with care.</span>
            </h2>
            <p className="text-gray-600 dark:text-gray-300 mb-4 text-base md:text-lg leading-relaxed">
              At Sushi Hanabi, every plate celebrates Japanese craft — fresh fish,
              precise cuts, and flavours made for a London table.
            </p>
            <p className="text-gray-600 dark:text-gray-300 mb-8 text-base md:text-lg leading-relaxed">
              Find us at 123 Meridian Place, E14 — dine in, collect, or order online
              with secure card payment.
            </p>

            <div className="grid grid-cols-3 gap-4 mb-8 py-2">
              <div className="dish-card p-3 md:p-4 text-center">
                <div className="font-display text-3xl md:text-4xl font-semibold text-brand-crimson">10+</div>
                <div className="text-xs md:text-sm text-gray-500 mt-1 uppercase tracking-wide">Years</div>
              </div>
              <div className="dish-card p-3 md:p-4 text-center">
                <div className="font-display text-3xl md:text-4xl font-semibold text-brand-crimson">5k+</div>
                <div className="text-xs md:text-sm text-gray-500 mt-1 uppercase tracking-wide">Guests</div>
              </div>
              <div className="dish-card p-3 md:p-4 text-center">
                <div className="font-display text-3xl md:text-4xl font-semibold text-brand-crimson">100+</div>
                <div className="text-xs md:text-sm text-gray-500 mt-1 uppercase tracking-wide">Dishes</div>
              </div>
            </div>

            <Link
              to="/about"
              className="inline-block bg-brand-crimson text-white px-7 py-3 font-semibold tracking-wide hover:bg-brand-deep transition rounded-full shadow-lg hover:-translate-y-1"
            >
              Learn More
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}

export default AboutSection;
