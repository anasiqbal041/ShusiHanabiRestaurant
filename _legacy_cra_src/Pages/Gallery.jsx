import { Helmet } from "react-helmet-async";
import { useMemo } from "react";
import PageHero from "../Components/Restaurant/PageHero";

function Gallery() {
  const galleryImages = useMemo(
    () => [
      "https://images.unsplash.com/photo-1579584425555-c3ce17fd4351?w=600&q=75&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1546833999-b9f581a1996d?w=600&q=75&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=600&q=75&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1611143669185-af224c5e3252?w=600&q=75&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1579952363873-27f3bade9f55?w=600&q=75&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1617196034183-421b4917c92d?w=600&q=75&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1579584425555-c3ce17fd4351?w=600&q=75&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1611143669185-af224c5e3252?w=600&q=75&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1579952363873-27f3bade9f55?w=600&q=75&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1617196034183-421b4917c92d?w=600&q=75&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1546833999-b9f581a1996d?w=600&q=75&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=600&q=75&auto=format&fit=crop",
    ],
    []
  );

  return (
    <>
      <Helmet>
        <title>Gallery - Food Photos & Restaurant Images | Sushi Hanabi London</title>
        <meta name="description" content="View our gallery showcasing delicious sushi, sashimi, and Japanese dishes from Sushi Hanabi restaurant in London. See the quality and presentation of our cuisine." />
        <meta name="keywords" content="sushi hanabi gallery, restaurant photos, japanese food images, sushi photos london" />
        <link rel="canonical" href="https://sushihanabi.uk/gallery" />
        <meta property="og:title" content="Gallery - Sushi Hanabi Restaurant" />
        <meta property="og:description" content="View our gallery showcasing delicious sushi and Japanese dishes from Sushi Hanabi." />
        <meta property="og:url" content="https://sushihanabi.uk/gallery" />
      </Helmet>

      <PageHero
        title="Gallery"
        crumb="Gallery"
        image="https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=1920&q=80"
      />

      <section className="section-paper py-12 md:py-20">
        <div className="container mx-auto px-4">
          <h2 className="font-display text-3xl sm:text-4xl md:text-5xl font-semibold text-gray-800 dark:text-white mb-10 md:mb-14 text-center">
            Our <span className="text-brand-crimson">Gallery</span>
          </h2>

          <div className="scene-3d grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 md:gap-6">
            {galleryImages.map((image, index) => (
              <div key={index} className="gallery-tile dish-card bg-gray-200 dark:bg-gray-700">
                <img
                  src={image}
                  alt={`Sushi Hanabi Restaurant Gallery - Japanese Food ${index + 1} - Premium Sushi London`}
                  title={`Sushi Hanabi Gallery - Image ${index + 1}`}
                  className="w-full h-48 sm:h-56 md:h-64 lg:h-72 object-cover"
                  loading="lazy"
                  onError={(e) => {
                    e.target.src = "https://images.unsplash.com/photo-1579584425555-c3ce17fd4351?w=800&q=80";
                  }}
                />
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}

export default Gallery;
