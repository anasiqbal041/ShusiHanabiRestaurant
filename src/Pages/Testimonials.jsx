import { Helmet } from "react-helmet-async";
import Header from "../Components/Restaurant/Header";
import TopBar from "../Components/Restaurant/TopBar";

function Testimonials() {
  const testimonials = [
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
    }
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
      
      <TopBar />
      <Header />
      
      <section className="relative min-h-[50vh] md:min-h-[60vh] flex items-center justify-center bg-gray-900 dark:bg-black text-white pt-24 md:pt-32 pb-12 md:pb-20">
        <div 
          className="absolute inset-0 bg-cover bg-center bg-no-repeat"
          style={{
            backgroundImage: `url("https://images.unsplash.com/photo-1546833999-b9f581a1996d?w=1920&q=80")`,
            opacity: 0.2
          }}
        />
        <div className="absolute inset-0 bg-black opacity-70"></div>

        <div className="relative z-10 container mx-auto px-4 text-center">
          <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-8xl font-bold mb-4 md:mb-6 uppercase tracking-wider">
            TESTIMONIALS
          </h1>
        </div>
      </section>

      <section className="py-12 md:py-20 bg-white dark:bg-gray-900">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-gray-800 dark:text-white mb-8 md:mb-12 text-center px-4">
            What Our <span className="text-red-600 dark:text-red-400">Customers Say</span>
          </h2>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6 md:gap-8">
            {testimonials.map((review) => (
              <div
                key={review.id}
                className="bg-gray-50 dark:bg-gray-800 rounded-lg p-4 sm:p-5 md:p-6 shadow-lg hover:shadow-xl transition h-full flex flex-col"
              >
                <div className="flex items-center mb-3 sm:mb-4">
                  <img
                    src={review.image}
                    alt={`${review.name} - Customer Review - Sushi Hanabi Restaurant`}
                    title={`${review.name} - Customer`}
                    className="w-10 h-10 sm:w-12 sm:h-12 rounded-full mr-3 sm:mr-4 flex-shrink-0"
                    loading="lazy"
                  />
                  <div className="flex-1 min-w-0">
                    <h4 className="font-bold text-gray-800 dark:text-white text-sm sm:text-base truncate">{review.name}</h4>
                    <div className="flex text-yellow-400 dark:text-yellow-500 mt-1">
                      {[...Array(review.rating)].map((_, i) => (
                        <svg key={i} className="w-3 h-3 sm:w-4 sm:h-4 md:w-5 md:h-5 fill-current" viewBox="0 0 20 20">
                          <path d="M10 15l-5.878 3.09 1.123-6.545L.489 6.91l6.572-.955L10 0l2.939 5.955 6.572.955-4.756 4.635 1.123 6.545z" />
                        </svg>
                      ))}
                    </div>
                  </div>
                </div>
                <p className="text-gray-600 dark:text-gray-300 leading-relaxed text-sm sm:text-base flex-grow">{review.comment}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}

export default Testimonials;

