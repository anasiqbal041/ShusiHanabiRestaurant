import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

function HeroSection() {
  const [showScrollTop, setShowScrollTop] = useState(false);
  const [currentSlide, setCurrentSlide] = useState(0);

  const sliderImages = [
    "https://images.unsplash.com/photo-1579584425555-c3ce17fd4351?w=1200&q=70&auto=format&fit=crop",
    "https://images.unsplash.com/photo-1553621042-f6e147245754?w=1000&q=65&auto=format&fit=crop",
    "https://images.unsplash.com/photo-1617196034796-73dfa7b1fd56?w=1000&q=65&auto=format&fit=crop",
  ];

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % sliderImages.length);
    }, 5500);
    return () => clearInterval(interval);
  }, [sliderImages.length]);

  useEffect(() => {
    const handleScroll = () => setShowScrollTop(window.scrollY > 300);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <section className="relative min-h-[88vh] md:min-h-screen flex items-end md:items-center justify-center text-white overflow-hidden pt-28 md:pt-32 pb-20">
      {sliderImages.map((image, index) =>
        Math.abs(index - currentSlide) > 1 && index !== 0 ? null : (
          <div
            key={image}
            className={`absolute inset-0 transition-opacity duration-[1400ms] ${
              index === currentSlide ? "opacity-100 z-0" : "opacity-0 z-0"
            }`}
          >
            <img
              src={image}
              alt={
                index === 0
                  ? "Fresh sushi platter at Sushi Hanabi Japanese restaurant London E14"
                  : "Japanese sushi dishes at Sushi Hanabi Canary Wharf"
              }
              width={1200}
              height={800}
              decoding="async"
              fetchpriority={index === 0 ? "high" : "low"}
              loading={index === 0 ? "eager" : "lazy"}
              className={`absolute inset-0 w-full h-full object-cover ${
                index === currentSlide ? "animate-ken-burns" : ""
              }`}
            />
          </div>
        )
      )}

      <div className="absolute inset-0 z-[1] bg-gradient-to-t from-black via-black/45 to-black/20" />
      <div className="absolute inset-0 z-[1] bg-gradient-to-r from-black/70 via-black/25 to-transparent" />

      <div className="relative z-10 container mx-auto px-4 w-full">
        <div className="max-w-2xl glass-3d rounded-3xl p-6 sm:p-8 md:p-10 animate-hero-fade hero-delay-1">
          <p className="text-brand-gold tracking-[0.35em] uppercase text-[11px] md:text-xs font-semibold mb-4">
            Japanese dining · Canary Wharf · E14
          </p>
          <h1 className="font-display font-semibold text-5xl sm:text-6xl md:text-7xl lg:text-8xl leading-[0.92] tracking-wide mb-6 hero-title-3d">
            SUSHI
            <span className="block text-brand-gold hero-gold-3d">HANABI</span>
          </h1>
          <div className="w-16 h-px bg-brand-gold mb-6" />
          <p className="text-white/80 text-base md:text-lg max-w-lg leading-relaxed mb-9">
            Sushi restaurant in London E14 near Canary Wharf. Fresh sushi, sashimi and bento at 123 Meridian Place — dine in, collect, or order online.
          </p>
          <div className="flex flex-wrap gap-3">
            <a href="/menudownload/menu.pdf" download="Sushi-Hanabi-Menu.pdf" className="btn-gold rounded-full">
              Download Menu
            </a>
            <Link to="/menu" className="btn-outline-light rounded-full">
              Order online
            </Link>
            <Link to="/contact" className="btn-outline-light rounded-full">
              Reserve a table
            </Link>
          </div>
        </div>
      </div>

      <div className="absolute bottom-7 left-1/2 -translate-x-1/2 z-20 flex gap-2">
        {sliderImages.map((_, index) => (
          <button
            key={index}
            onClick={() => setCurrentSlide(index)}
            className={`h-1.5 rounded-full transition-all duration-300 ${
              index === currentSlide ? "w-9 bg-brand-gold" : "w-2 bg-white/40 hover:bg-white/70"
            }`}
            aria-label={`Go to slide ${index + 1}`}
          />
        ))}
      </div>

      {showScrollTop && (
        <button
          onClick={() =>
            window.__smoothScrollTo
              ? window.__smoothScrollTo(0)
              : window.scrollTo({ top: 0, behavior: "smooth" })
          }
          className="fixed right-4 md:right-8 bottom-4 md:bottom-8 z-50 bg-brand-crimson text-white p-3 rounded-full shadow-xl hover:bg-brand-deep transition hover:-translate-y-1"
          aria-label="Scroll to top"
        >
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 10l7-7m0 0l7 7m-7-7v18" />
          </svg>
        </button>
      )}
    </section>
  );
}

export default HeroSection;
