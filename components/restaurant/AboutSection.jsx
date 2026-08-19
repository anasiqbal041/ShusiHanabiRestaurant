'use client';
import Link from "next/link";
import TiltCard from "./TiltCard";
import ParallaxImage from "@/components/motion/ParallaxImage";
import ScrollReveal from "@/components/motion/ScrollReveal";
import RevealText from "@/components/motion/RevealText";
import MagneticButton from "@/components/motion/MagneticButton";

function AboutSection() {
  return (
    <section id="about" className="section-paper py-12 sm:py-16 md:py-24 overflow-x-hidden">
      <div className="container mx-auto">
        <div className="grid md:grid-cols-2 gap-8 md:gap-16 items-center">
          <ScrollReveal className="relative order-2 md:order-1 photo-stack my-2 md:my-6" variant="fade-up">
            <ParallaxImage
              src="https://images.unsplash.com/photo-1579871494447-9811cf80d66c?w=900&q=80&auto=format&fit=crop"
              alt="Sushi Hanabi — premium Japanese sushi"
              className="rounded-2xl overflow-hidden frame-3d"
              imgClassName="w-full h-[260px] sm:h-[360px] md:h-[480px] object-cover"
              max={5}
            />
          </ScrollReveal>

          <div className="order-1 md:order-2">
            <p className="text-brand-crimson font-semibold tracking-[0.2em] uppercase text-xs mb-3">
              Our Story
            </p>
            <RevealText
              text="Crafted with fire."
              className="font-display text-3xl sm:text-5xl md:text-6xl font-semibold text-brand-ink dark:text-white mb-2 leading-tight title-3d"
            />
            <h2 className="font-display text-3xl sm:text-5xl md:text-6xl font-semibold text-brand-crimson mb-4 sm:mb-5 leading-tight">
              Served with care.
            </h2>
            <ScrollReveal variant="fade-up" delay={80}>
              <p className="text-gray-600 dark:text-gray-300 mb-4 text-sm sm:text-base md:text-lg leading-relaxed">
                At Sushi Hanabi, every plate celebrates Japanese craft — fresh fish,
                precise cuts, and flavours made for a London table.
              </p>
              <p className="text-gray-600 dark:text-gray-300 mb-6 sm:mb-8 text-sm sm:text-base md:text-lg leading-relaxed">
                Find us at 123 Meridian Place, E14 — dine in, collect, or order online
                with secure card payment.
              </p>
            </ScrollReveal>

            <div className="scene-3d grid grid-cols-3 gap-2 sm:gap-4 mb-6 sm:mb-8 py-2">
              {[
                ["10+", "Years"],
                ["5k+", "Guests"],
                ["100+", "Dishes"],
              ].map(([n, l], i) => (
                <ScrollReveal key={l} delay={i * 70} variant="scale">
                  <TiltCard max={5}>
                    <div className="dish-card p-2.5 sm:p-3 md:p-4 text-center">
                      <div className="font-display text-2xl sm:text-3xl md:text-4xl font-semibold text-brand-crimson">{n}</div>
                      <div className="text-[10px] sm:text-xs md:text-sm text-gray-500 mt-1 uppercase tracking-wide">{l}</div>
                    </div>
                  </TiltCard>
                </ScrollReveal>
              ))}
            </div>

            <MagneticButton
              as={Link}
              href="/about"
              className="inline-flex w-full sm:w-auto justify-center bg-brand-crimson text-white px-7 py-3.5 min-h-[44px] font-semibold tracking-wide hover:bg-brand-deep transition rounded-full shadow-lg"
              data-cursor="discover"
            >
              Learn More
            </MagneticButton>
          </div>
        </div>
      </div>
    </section>
  );
}

export default AboutSection;
