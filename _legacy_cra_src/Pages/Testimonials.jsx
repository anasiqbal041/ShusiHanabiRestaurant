import { Helmet } from "react-helmet-async";
import PageHero from "../Components/Restaurant/PageHero";
// Navbar is rendered once from SiteChrome — do not add TopBar/Header here.

function Testimonials() {
  const testimonials = [
    {
      id: 1,
      name: "James Patel",
      rating: 5,
      comment: "Fresh nigiri and a calm room after work. Easy to book and the staff explained allergens clearly.",
      image: "https://ui-avatars.com/api?name=James+Patel&background=c1121f&color=fff",
    },
    {
      id: 2,
      name: "Sophie Chen",
      rating: 5,
      comment: "Our go-to for collection. Rolls arrive neat, fish tastes clean, and checkout online is straightforward.",
      image: "https://ui-avatars.com/api?name=Sophie+Chen&background=c1121f&color=fff",
    },
    {
      id: 3,
      name: "Daniel Okonkwo",
      rating: 5,
      comment: "Sashimi was properly cut and cold. Proper neighbourhood Japanese - we will be back with the family.",
      image: "https://ui-avatars.com/api?name=Daniel+Okonkwo&background=c1121f&color=fff",
    },
    {
      id: 4,
      name: "Amelia Hughes",
      rating: 5,
      comment: "Booked a Friday table. Service was unhurried, bento generous, and the room feels grown-up without being stiff.",
      image: "https://ui-avatars.com/api?name=Amelia+Hughes&background=c1121f&color=fff",
    },
    {
      id: 5,
      name: "Ryan Walsh",
      rating: 5,
      comment: "Ordered online, paid by card, collected from Meridian Place. Exactly what we wanted on a weeknight.",
      image: "https://ui-avatars.com/api?name=Ryan+Walsh&background=c1121f&color=fff",
    },
    {
      id: 6,
      name: "Priya Sharma",
      rating: 5,
      comment: "Nigiri selection was excellent. Clear prices in pounds and a team that actually listens to dietary notes.",
      image: "https://ui-avatars.com/api?name=Priya+Sharma&background=c1121f&color=fff",
    },
  ];

  return (
    <>
      <Helmet>
        <title>Testimonials - Customer Reviews | Sushi Hanabi London</title>
        <meta name="description" content="Read customer reviews and testimonials for Sushi Hanabi restaurant in London. See what our satisfied customers say about our food, service, and dining experience." />
        <meta name="keywords" content="sushi hanabi reviews, restaurant reviews london, customer testimonials, japanese restaurant reviews" />
        <link rel="canonical" href="https://sushihanabi.uk/testimonials" />
        <meta property="og:title" content="Testimonials - Sushi Hanabi Restaurant" />
        <meta property="og:description" content="Read customer reviews and testimonials for Sushi Hanabi restaurant in London." />
        <meta property="og:url" content="https://sushihanabi.uk/testimonials" />
      </Helmet>

      <PageHero
        title="Testimonials"
        crumb="Reviews"
        image="https://images.unsplash.com/photo-1546833999-b9f581a1996d?w=1920&q=80"
      />

      <section className="section-paper py-12 md:py-20">
        <div className="container mx-auto px-4">
          <h2 className="font-display text-3xl sm:text-4xl md:text-5xl font-semibold text-gray-800 dark:text-white mb-10 md:mb-14 text-center">
            What Our <span className="text-brand-crimson">Customers Say</span>
          </h2>

          <div className="scene-3d grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 md:gap-8">
            {testimonials.map((review) => (
              <div key={review.id} className="dish-card p-5 md:p-6 h-full flex flex-col">
                <div className="flex items-center mb-4">
                  <img
                    src={review.image}
                    alt={`${review.name} - Customer Review - Sushi Hanabi Restaurant`}
                    className="w-12 h-12 rounded-full mr-4 flex-shrink-0"
                    loading="lazy"
                  />
                  <div className="flex-1 min-w-0">
                    <h4 className="font-semibold text-gray-800 dark:text-white truncate">{review.name}</h4>
                    <div className="flex text-brand-gold mt-1">
                      {[...Array(review.rating)].map((_, i) => (
                        <svg key={i} className="w-4 h-4 fill-current" viewBox="0 0 20 20">
                          <path d="M10 15l-5.878 3.09 1.123-6.545L.489 6.91l6.572-.955L10 0l2.939 5.955 6.572.955-4.756 4.635 1.123 6.545z" />
                        </svg>
                      ))}
                    </div>
                  </div>
                </div>
                <p className="text-gray-600 dark:text-gray-300 leading-relaxed text-sm sm:text-base flex-grow">
                  {review.comment}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}

export default Testimonials;
