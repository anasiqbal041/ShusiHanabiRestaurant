import { Helmet } from "react-helmet-async";
import Header from "../Components/Restaurant/Header";
import TopBar from "../Components/Restaurant/TopBar";

function AboutUs() {
  return (
    <>
      <Helmet>
        <title>About Us - Sushi Hanabi | Premium Japanese Restaurant London</title>
        <meta name="description" content="Learn about Sushi Hanabi, a premium Japanese sushi restaurant in London. Over 10 years of experience serving the finest quality dishes with passion and excellence." />
        <meta name="keywords" content="about sushi hanabi, japanese restaurant london, sushi restaurant history, premium sushi london" />
        <link rel="canonical" href="https://sushihanabi.uk/about" />
        <meta property="og:title" content="About Us - Sushi Hanabi Restaurant | London" />
        <meta property="og:description" content="Learn about Sushi Hanabi, a premium Japanese sushi restaurant in London serving the finest quality dishes." />
        <meta property="og:url" content="https://sushihanabi.uk/about" />
      </Helmet>
      
      <TopBar />
      <Header />
      
      <section className="relative min-h-[50vh] md:min-h-[60vh] flex items-center justify-center bg-gray-900 dark:bg-black text-white pt-24 md:pt-32 pb-12 md:pb-20">
        <div 
          className="absolute inset-0 bg-cover bg-center bg-no-repeat"
          style={{
            backgroundImage: `url("https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=1920&q=80")`,
            opacity: 0.2
          }}
        />
        <div className="absolute inset-0 bg-black opacity-70"></div>

        <div className="relative z-10 container mx-auto px-4 text-center">
          <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-8xl font-bold mb-4 md:mb-6 uppercase tracking-wider">
            ABOUT US
          </h1>
        </div>
      </section>

      <section className="py-12 md:py-20 bg-white dark:bg-gray-900">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-gray-800 dark:text-white mb-6 md:mb-8 text-center px-4">
              Welcome to <span className="text-red-600 dark:text-red-400">Sushi Hanabi</span>
            </h2>
            <div className="prose prose-lg max-w-none px-4">
              <p className="text-gray-600 dark:text-gray-300 text-base sm:text-lg leading-relaxed mb-4 md:mb-6">
                Welcome to Sushi Hanabi, where culinary excellence meets passion. For over a decade, we have been serving 
                premium quality Japanese sushi that celebrates the art of authentic Japanese cuisine.
              </p>
              <p className="text-gray-600 dark:text-gray-300 text-base sm:text-lg leading-relaxed mb-4 md:mb-6">
                Our master chefs use only the finest ingredients, sourced from trusted suppliers. Each dish is carefully crafted 
                with traditional Japanese techniques and modern innovation to bring you an unforgettable dining experience.
              </p>
              <p className="text-gray-600 dark:text-gray-300 text-base sm:text-lg leading-relaxed mb-4 md:mb-6">
                At Sushi Hanabi, we believe that great food brings people together. Our warm and inviting atmosphere, combined 
                with exceptional service, creates the perfect setting for any occasion - whether it's a romantic dinner, family 
                celebration, or business meeting.
              </p>
            </div>
            
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 md:gap-6 mt-8 md:mt-12 px-4">
              <div className="text-center">
                <div className="text-3xl md:text-4xl font-bold text-red-600 dark:text-red-400">10+</div>
                <div className="text-sm md:text-base text-gray-600 dark:text-gray-400 mt-2">Years Experience</div>
              </div>
              <div className="text-center">
                <div className="text-3xl md:text-4xl font-bold text-red-600 dark:text-red-400">5000+</div>
                <div className="text-sm md:text-base text-gray-600 dark:text-gray-400 mt-2">Happy Customers</div>
              </div>
              <div className="text-center">
                <div className="text-3xl md:text-4xl font-bold text-red-600 dark:text-red-400">100+</div>
                <div className="text-sm md:text-base text-gray-600 dark:text-gray-400 mt-2">Menu Items</div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

export default AboutUs;

