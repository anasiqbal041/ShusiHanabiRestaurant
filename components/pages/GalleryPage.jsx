'use client';
import { useMemo } from "react";
import PageHero from "@/components/restaurant/PageHero";
import TiltCard from "@/components/restaurant/TiltCard";
import ScrollReveal from "@/components/motion/ScrollReveal";
import RevealText from "@/components/motion/RevealText";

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
      <PageHero
        title="Gallery"
        crumb="Gallery"
        image="https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=1920&q=80"
      />

      <section className="section-paper py-12 md:py-20">
        <div className="container mx-auto px-4">
          <RevealText
            text="Our Gallery"
            className="font-display text-3xl sm:text-4xl md:text-5xl font-semibold text-gray-800 dark:text-white mb-10 md:mb-14 justify-center title-3d"
          />

          <div className="scene-3d grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 md:gap-6">
            {galleryImages.map((image, index) => (
              <ScrollReveal key={index} delay={(index % 4) * 60} variant="scale">
                <TiltCard max={5}>
                  <div className="gallery-tile dish-card bg-gray-200 dark:bg-gray-700 overflow-hidden" data-cursor-image>
                    <img
                      src={image}
                      alt={`Sushi Hanabi Restaurant Gallery - Japanese Food ${index + 1} - Premium Sushi London`}
                      title={`Sushi Hanabi Gallery - Image ${index + 1}`}
                      className="img-pop w-full h-48 sm:h-56 md:h-64 lg:h-72 object-cover"
                      loading="lazy"
                      onError={(e) => {
                        e.target.src =
                          "https://images.unsplash.com/photo-1579584425555-c3ce17fd4351?w=800&q=80";
                      }}
                    />
                  </div>
                </TiltCard>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}

export default Gallery;
