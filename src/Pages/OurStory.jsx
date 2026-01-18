import { Helmet } from "react-helmet-async";
import Header from "../Components/Restaurant/Header";
import TopBar from "../Components/Restaurant/TopBar";

function OurStory() {
  return (
    <>
      <Helmet>
        <title>Our Story - The Journey of Sushi Hanabi | London</title>
        <meta name="description" content="Discover the story behind Sushi Hanabi. From a small family restaurant to a beloved establishment, bringing authentic Japanese sushi to food lovers in London." />
        <meta name="keywords" content="sushi hanabi story, restaurant history, japanese restaurant london story" />
        <link rel="canonical" href="https://sushihanabi.uk/our-story" />
        <meta property="og:title" content="Our Story - Sushi Hanabi Restaurant" />
        <meta property="og:description" content="Discover the story behind Sushi Hanabi, bringing authentic Japanese sushi to food lovers in London." />
        <meta property="og:url" content="https://sushihanabi.uk/our-story" />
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
            OUR STORY
          </h1>
        </div>
      </section>

      <section className="py-12 md:py-20 bg-white dark:bg-gray-900">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-gray-800 dark:text-white mb-6 md:mb-8 text-center px-4">
              The Journey of <span className="text-red-600 dark:text-red-400">Sushi Hanabi</span>
            </h2>
            <div className="prose prose-lg max-w-none px-4">
              <p className="text-gray-600 dark:text-gray-300 text-base sm:text-lg leading-relaxed mb-4 md:mb-6">
                Sushi Hanabi was born from a simple dream: to bring authentic Japanese sushi to food lovers everywhere. 
                Our founder, a passionate sushi chef with over 20 years of experience, envisioned a place where tradition 
                meets innovation.
              </p>
              <p className="text-gray-600 dark:text-gray-300 text-base sm:text-lg leading-relaxed mb-4 md:mb-6">
                Starting as a small family restaurant, we've grown into a beloved establishment known for our commitment to 
                quality and excellence. Every day, we strive to create dishes that not only satisfy your taste buds but also 
                tell a story of Japanese culinary heritage.
              </p>
              <p className="text-gray-600 dark:text-gray-300 text-base sm:text-lg leading-relaxed mb-4 md:mb-6">
                The name "Hanabi" means "fireworks" in Japanese, symbolizing the burst of flavors and excitement we bring 
                to every dish. Just like fireworks light up the sky, we aim to light up your dining experience with our 
                carefully crafted sushi creations.
              </p>
              <p className="text-gray-600 dark:text-gray-300 text-base sm:text-lg leading-relaxed mb-4 md:mb-6">
                Today, we continue to honor our roots while embracing new techniques and flavors, always keeping our 
                customers at the heart of everything we do.
              </p>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

export default OurStory;

