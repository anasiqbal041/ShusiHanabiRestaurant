function ReviewsSection() {
  const reviews = [
    {
      id: 1,
      name: "John Smith",
      rating: 5,
      comment: "Absolutely amazing! The best sushi I've ever had. The quality and freshness are outstanding.",
      image: "https://ui-avatars.com/api?name=John+Smith&background=ef4444&color=fff"
    },
    {
      id: 2,
      name: "Sarah Johnson",
      rating: 5,
      comment: "Perfect atmosphere and delicious food. The dragon roll was incredible. Highly recommend!",
      image: "https://ui-avatars.com/api?name=Sarah+Johnson&background=ef4444&color=fff"
    },
    {
      id: 3,
      name: "Michael Brown",
      rating: 5,
      comment: "Excellent restaurant! The sashimi was fresh and perfectly prepared. Will definitely come back.",
      image: "https://ui-avatars.com/api?name=Michael+Brown&background=ef4444&color=fff"
    },
    {
      id: 4,
      name: "Emily Davis",
      rating: 5,
      comment: "Outstanding food and service. The Omakase set was a masterpiece. Worth every penny!",
      image: "https://ui-avatars.com/api?name=Emily+Davis&background=ef4444&color=fff"
    },
    {
      id: 5,
      name: "David Wilson",
      rating: 5,
      comment: "Great restaurant with amazing sushi dishes. The premium platter was fantastic. Highly recommended!",
      image: "https://ui-avatars.com/api?name=David+Wilson&background=ef4444&color=fff"
    },
    {
      id: 6,
      name: "Lisa Anderson",
      rating: 5,
      comment: "Perfect dining experience! The nigiri selection was fresh and the service was top-notch.",
      image: "https://ui-avatars.com/api?name=Lisa+Anderson&background=ef4444&color=fff"
    },
    {
      id: 7,
      name: "James Thompson",
      rating: 5,
      comment: "Incredible sushi experience! The chef's special rolls were absolutely divine. Best Japanese restaurant in London!",
      image: "https://ui-avatars.com/api?name=James+Thompson&background=ef4444&color=fff"
    },
    {
      id: 8,
      name: "Olivia Williams",
      rating: 5,
      comment: "Amazing food quality and excellent service! The atmosphere is perfect for a date night. Will definitely return soon!",
      image: "https://ui-avatars.com/api?name=Olivia+Williams&background=ef4444&color=fff"
    }
  ];

  return (
    <section id="reviews" className="py-12 md:py-20 bg-white dark:bg-gray-900">
      <div className="container mx-auto px-4">
        <div className="text-center mb-8 md:mb-16">
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-gray-800 dark:text-white mb-4">
            Customer <span className="text-red-600 dark:text-red-400">Reviews</span>
          </h2>
          <p className="text-gray-600 dark:text-gray-300 text-base sm:text-lg max-w-2xl mx-auto px-4">
            See what our customers have to say about their dining experience
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
          {reviews.map((review) => (
            <div
              key={review.id}
              className="bg-gray-50 dark:bg-gray-800 rounded-lg p-4 md:p-6 shadow-lg hover:shadow-xl transition"
            >
              <div className="flex items-center mb-4">
                <img
                  src={review.image}
                  alt={`${review.name} - Customer Review - Sushi Hanabi Restaurant`}
                  title={`${review.name} - Customer`}
                  loading="lazy"
                  className="w-10 h-10 md:w-12 md:h-12 rounded-full mr-3 md:mr-4"
                />
                <div className="flex-1">
                  <div className="flex items-center gap-2">
                    <h4 className="font-bold text-gray-800 dark:text-white text-sm md:text-base">{review.name}</h4>
                    <img 
                      src="https://flagcdn.com/w20/gb.png" 
                      alt="United Kingdom" 
                      className="w-5 h-3 md:w-6 md:h-4 object-cover rounded-sm"
                      title="United Kingdom"
                    />
                  </div>
                  <div className="flex text-yellow-400 dark:text-yellow-500">
                    {[...Array(review.rating)].map((_, i) => (
                      <svg key={i} className="w-4 h-4 md:w-5 md:h-5 fill-current" viewBox="0 0 20 20">
                        <path d="M10 15l-5.878 3.09 1.123-6.545L.489 6.91l6.572-.955L10 0l2.939 5.955 6.572.955-4.756 4.635 1.123 6.545z" />
                      </svg>
                    ))}
                  </div>
                </div>
              </div>
              <p className="text-gray-600 dark:text-gray-300 leading-relaxed text-sm md:text-base">{review.comment}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default ReviewsSection;

