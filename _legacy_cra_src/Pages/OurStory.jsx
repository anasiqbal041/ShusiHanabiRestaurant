import { Helmet } from "react-helmet-async";
import PageHero from "../Components/Restaurant/PageHero";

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

      <PageHero
        title="Our Story"
        crumb="Story"
        image="https://images.unsplash.com/photo-1546833999-b9f581a1996d?w=1920&q=80"
      />

      <section className="section-paper py-12 md:py-20">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto panel-card p-6 md:p-10">
            <h2 className="font-display text-3xl sm:text-4xl md:text-5xl font-semibold text-gray-800 dark:text-white mb-6 md:mb-8 text-center">
              The journey of <span className="text-brand-crimson">Sushi Hanabi</span>
            </h2>
            <div className="space-y-5 text-gray-600 dark:text-gray-300 text-base sm:text-lg leading-relaxed">
              <p>
                Hanabi means fireworks in Japanese — a burst of flavour, colour and occasion. That idea sits behind our
                kitchen in Meridian Place: precise sushi made for London guests who want something better than a rushed takeaway.
              </p>
              <p>
                We began as a small family table and grew into a neighbourhood restaurant known for fresh fish, generous
                bento and a welcome that works equally well for a weekday lunch or a Friday evening booking.
              </p>
              <p>
                Today we still cook the same way: honest ingredients, careful plating, and a menu that is easy to order
                online or enjoy in the room. Come and see us at 123 Meridian Place, London E14 9FF.
              </p>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

export default OurStory;
