function AboutSection() {
  return (
    <section id="about" className="py-12 md:py-20 bg-white dark:bg-gray-900">
      <div className="container mx-auto px-4">
        <div className="grid md:grid-cols-2 gap-8 md:gap-12 items-center">
          {/* Image Section */}
          <div className="relative order-2 md:order-1">
            <div className="relative z-10">
              <img
                src="https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=600"
                alt="Sushi Hanabi Restaurant Interior - Premium Japanese Restaurant London"
                title="Sushi Hanabi Restaurant Interior"
                loading="lazy"
                className="rounded-lg shadow-2xl w-full"
              />
            </div>
            <div className="absolute -bottom-4 md:-bottom-6 -left-4 md:-left-6 w-full h-full bg-red-600 dark:bg-red-700 rounded-lg -z-10"></div>
          </div>

          {/* Content Section */}
          <div className="order-1 md:order-2">
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-gray-800 dark:text-white mb-4 md:mb-6">
              About Our <span className="text-red-600 dark:text-red-400">Restaurant</span>
            </h2>
            <p className="text-gray-600 dark:text-gray-300 mb-4 text-base sm:text-lg leading-relaxed">
              Welcome to Sushi Hanabi, where culinary excellence meets passion. For over a decade, we have been serving 
              premium quality Japanese sushi that celebrates the art of authentic Japanese cuisine.
            </p>
            <p className="text-gray-600 dark:text-gray-300 mb-6 text-base sm:text-lg leading-relaxed">
              Our master chefs use only the finest ingredients, sourced from trusted suppliers. Each dish is carefully crafted 
              with traditional Japanese techniques and modern innovation to bring you an unforgettable dining experience.
            </p>
            <div className="grid grid-cols-3 gap-4 md:gap-6 mt-6 md:mt-8">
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
            <button className="mt-6 md:mt-8 bg-red-600 text-white px-6 md:px-8 py-2 md:py-3 rounded-full hover:bg-red-700 transition text-sm md:text-base">
              Learn More
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}

export default AboutSection;

