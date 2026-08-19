'use client';
import Link from "next/link";

export default function PageHero({ title, crumb, image }) {
  return (
    <section className="page-hero relative min-h-[32vh] sm:min-h-[38vh] md:min-h-[48vh] flex items-center justify-center text-white pt-24 sm:pt-28 md:pt-36 pb-10 sm:pb-14 overflow-hidden">
      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{
          backgroundImage: `url("${
            image ||
            "https://images.unsplash.com/photo-1579584425555-c3ce17fd4351?w=1200&q=70&auto=format&fit=crop"
          }")`,
        }}
      />
      <div className="absolute inset-0 bg-gradient-to-b from-black/80 via-black/55 to-[#f4efe8] dark:to-[#111827]" />

        <div className="relative z-10 container mx-auto text-center px-2">
          <p className="text-brand-gold tracking-[0.2em] sm:tracking-[0.28em] uppercase text-[10px] sm:text-[11px] font-semibold mb-2 sm:mb-3">
            Sushi Hanabi · London E14
          </p>
          <h1 className="font-display text-3xl sm:text-5xl md:text-6xl font-semibold tracking-wide mb-3 sm:mb-4 title-3d break-words">
            {title}
          </h1>
          <nav aria-label="Breadcrumb" className="inline-flex items-center gap-2 text-xs sm:text-sm text-white/70">
            <Link href="/" className="hover:text-brand-gold transition">
              Home
            </Link>
            <span className="text-white/35">/</span>
            <span className="text-brand-gold">{crumb || title}</span>
          </nav>
        </div>
    </section>
  );
}
