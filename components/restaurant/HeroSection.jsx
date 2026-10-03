'use client';
import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import MagneticButton from "@/components/motion/MagneticButton";
import { SITE_FEATURES } from "@/lib/features";
import { canUseMotionFX } from "@/lib/motion";

function HeroSection() {
  const [showScrollTop, setShowScrollTop] = useState(false);
  const [currentSlide, setCurrentSlide] = useState(0);
  const layerRef = useRef(null);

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
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    if (!canUseMotionFX()) return;
    const onMove = (e) => {
      const root = layerRef.current;
      if (!root) return;
      const x = (e.clientX / window.innerWidth - 0.5) * 2;
      const y = (e.clientY / window.innerHeight - 0.5) * 2;
      root.style.setProperty("--hx", x.toFixed(3));
      root.style.setProperty("--hy", y.toFixed(3));
    };
    window.addEventListener("pointermove", onMove, { passive: true });
    return () => window.removeEventListener("pointermove", onMove);
  }, []);

  return (
    <section
      ref={layerRef}
      className="hero-cinematic relative min-h-[85svh] sm:min-h-[88vh] md:min-h-screen flex items-end md:items-center text-white overflow-hidden pt-24 sm:pt-28 md:pt-32 pb-16 sm:pb-10 md:pb-14"
    >
      <div className="hero-layer hero-layer-bg absolute inset-0">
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
                className={`absolute inset-0 w-full h-full object-cover scale-110 hero-parallax-img ${
                  index === currentSlide ? "animate-ken-burns" : ""
                }`}
              />
            </div>
          )
        )}
      </div>

      <div className="absolute inset-0 z-[1] bg-gradient-to-t from-black/80 via-black/40 to-black/25 pointer-events-none" />
      <div className="absolute inset-0 z-[1] bg-gradient-to-r from-black/75 via-black/30 to-transparent pointer-events-none" />

      <div className="hero-float orb-a" aria-hidden="true" />
      <div className="hero-float orb-b" aria-hidden="true" />

      <div className="relative z-10 container mx-auto px-4 w-full">
        <div className="hero-copy max-w-2xl w-full">
          <p className="text-brand-gold tracking-[0.22em] sm:tracking-[0.35em] uppercase text-[10px] sm:text-[11px] md:text-xs font-semibold mb-3 sm:mb-4 animate-hero-fade hero-delay-1">
            Japanese dining · Canary Wharf · E14
          </p>
          <h1 className="font-display font-semibold text-4xl sm:text-6xl md:text-7xl lg:text-8xl leading-[0.92] tracking-wide mb-4 sm:mb-6 hero-title-3d animate-hero-fade hero-delay-1">
            SUSHI
            <span className="block text-brand-gold hero-gold-3d">HANABI</span>
          </h1>
          <div className="w-14 sm:w-16 h-px bg-brand-gold mb-4 sm:mb-6 animate-hero-fade hero-delay-2" />
          <p className="text-white/90 text-sm sm:text-base md:text-lg max-w-lg leading-relaxed mb-6 sm:mb-9 animate-hero-fade hero-delay-2 drop-shadow-[0_2px_12px_rgba(0,0,0,0.65)]">
            Sushi restaurant in London E14 near Canary Wharf. Fresh sushi, sashimi and bento at 123 Meridian Place — dine in, collect, or order online.
          </p>
          <div className="flex flex-col sm:flex-row sm:flex-wrap gap-2.5 sm:gap-3 animate-hero-fade hero-delay-3 w-full sm:w-auto max-w-sm sm:max-w-none">
            <MagneticButton
              as="a"
              href="/menudownload/menu.pdf"
              download="Sushi-Hanabi-Menu.pdf"
              className="btn-gold rounded-full w-full sm:w-auto"
              data-cursor="menu"
            >
              Download Menu
            </MagneticButton>
            <MagneticButton as={Link} href="/menu" className="btn-outline-light rounded-full w-full sm:w-auto" data-cursor="order">
              Order online
            </MagneticButton>
            {SITE_FEATURES.tableReservation ? (
              <MagneticButton as={Link} href="/contact" className="btn-outline-light rounded-full w-full sm:w-auto" data-cursor="book">
                Reserve a table
              </MagneticButton>
            ) : null}
          </div>
        </div>
      </div>

      <div className="absolute bottom-7 left-1/2 -translate-x-1/2 z-20 flex flex-col items-center gap-3">
        <div className="flex gap-2">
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
        <div className="scroll-indicator hidden md:flex" aria-hidden="true">
          <span />
        </div>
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
          data-cursor="explore"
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
