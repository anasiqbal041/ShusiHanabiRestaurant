'use client';
import TiltCard from "./TiltCard";
import ScrollReveal from "@/components/motion/ScrollReveal";
import RevealText from "@/components/motion/RevealText";

function ReviewsSection() {
  const reviews = [
    {
      id: 1,
      name: "James Patel",
      area: "Canary Wharf",
      rating: 5,
      comment: "Fresh nigiri and a calm room after work. Easy to book and the staff explained allergens clearly.",
      image: "https://ui-avatars.com/api?name=James+Patel&background=c1121f&color=fff",
    },
    {
      id: 2,
      name: "Sophie Chen",
      area: "Isle of Dogs",
      rating: 5,
      comment: "Our go-to for collection. Rolls arrive neat, fish tastes clean, and checkout online is straightforward.",
      image: "https://ui-avatars.com/api?name=Sophie+Chen&background=c1121f&color=fff",
    },
    {
      id: 3,
      name: "Daniel Okonkwo",
      area: "Poplar",
      rating: 5,
      comment: "Sashimi was properly cut and cold. Proper neighbourhood Japanese — we will be back with the family.",
      image: "https://ui-avatars.com/api?name=Daniel+Okonkwo&background=c1121f&color=fff",
    },
    {
      id: 4,
      name: "Amelia Hughes",
      area: "Greenwich",
      rating: 5,
      comment: "Booked a Friday table. Service was unhurried, bento generous, and the room feels grown-up without being stiff.",
      image: "https://ui-avatars.com/api?name=Amelia+Hughes&background=c1121f&color=fff",
    },
    {
      id: 5,
      name: "Ryan Walsh",
      area: "E14",
      rating: 5,
      comment: "Ordered online, paid by card, collected from Meridian Place. Exactly what we wanted on a weeknight.",
      image: "https://ui-avatars.com/api?name=Ryan+Walsh&background=c1121f&color=fff",
    },
    {
      id: 6,
      name: "Priya Sharma",
      area: "Limehouse",
      rating: 5,
      comment: "Nigiri selection was excellent. Clear prices in pounds and a team that actually listens to dietary notes.",
      image: "https://ui-avatars.com/api?name=Priya+Sharma&background=c1121f&color=fff",
    },
  ];

  return (
    <section id="reviews" className="section-paper py-16 md:py-24">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12 md:mb-16">
          <p className="text-brand-crimson font-semibold tracking-[0.2em] uppercase text-xs mb-3">
            Guest Voices
          </p>
          <RevealText
            text="Customer Reviews"
            className="font-display text-4xl sm:text-5xl md:text-6xl font-semibold text-brand-ink dark:text-white mb-4 justify-center"
          />
          <p className="text-gray-600 dark:text-gray-300 text-base md:text-lg max-w-2xl mx-auto">
            What London diners say about their Sushi Hanabi experience
          </p>
        </div>

        <div className="scene-3d grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 md:gap-6">
          {reviews.map((review, i) => (
            <ScrollReveal key={review.id} delay={(i % 3) * 70} variant="fade-up">
            <TiltCard max={5}>
              <div className="dish-card p-5 md:p-6 h-full">
              <div className="flex items-center mb-4">
                <img
                  src={review.image}
                  alt={review.name}
                  loading="lazy"
                  className="w-11 h-11 rounded-full mr-3 avatar-3d"
                />
                <div className="flex-1">
                  <div className="flex items-center gap-2">
                    <h4 className="font-semibold text-brand-ink dark:text-white text-sm md:text-base">
                      {review.name}
                    </h4>
                    <img
                      src="https://flagcdn.com/w20/gb.png"
                      alt="United Kingdom"
                      className="w-5 h-3 object-cover"
                    />
                  </div>
                  {review.area && (
                    <p className="text-xs text-gray-500 mt-0.5">{review.area}</p>
                  )}
                  <div className="flex text-brand-gold mt-1">
                    {[...Array(review.rating)].map((_, i) => (
                      <svg key={i} className="w-4 h-4 fill-current" viewBox="0 0 20 20">
                        <path d="M10 15l-5.878 3.09 1.123-6.545L.489 6.91l6.572-.955L10 0l2.939 5.955 6.572.955-4.756 4.635 1.123 6.545z" />
                      </svg>
                    ))}
                  </div>
                </div>
              </div>
              <p className="text-gray-600 dark:text-gray-300 leading-relaxed text-sm md:text-base">
                {review.comment}
              </p>
              </div>
            </TiltCard>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}

export default ReviewsSection;
