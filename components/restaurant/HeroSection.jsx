import Link from "next/link";
import Icon from "@/components/ui/Icon";
import { ONLINE_OFFER } from "@/lib/promo";

/** Gold "hanabi" (firework) burst drawn behind the hero dish. */
function FireworkBurst({ className = "" }) {
  const rays = Array.from({ length: 48 }, (_, i) => {
    const a = (i / 48) * Math.PI * 2;
    const long = i % 2 === 0;
    const r1 = long ? 70 : 78;
    const r2 = long ? 98 : 90;
    return {
      x1: 100 + Math.cos(a) * r1,
      y1: 100 + Math.sin(a) * r1,
      x2: 100 + Math.cos(a) * r2,
      y2: 100 + Math.sin(a) * r2,
      long,
    };
  });
  return (
    <svg viewBox="0 0 200 200" className={className} aria-hidden="true">
      {rays.map((r, i) => (
        <line
          key={i}
          x1={r.x1.toFixed(2)}
          y1={r.y1.toFixed(2)}
          x2={r.x2.toFixed(2)}
          y2={r.y2.toFixed(2)}
          stroke={r.long ? "#C99A2E" : "#B91F2B"}
          strokeWidth={r.long ? 0.6 : 0.45}
          strokeLinecap="round"
          opacity={r.long ? 0.75 : 0.5}
        />
      ))}
      {rays.filter((r) => r.long).map((r, i) => (
        <circle key={`d${i}`} cx={r.x2.toFixed(2)} cy={r.y2.toFixed(2)} r="0.9" fill="#C99A2E" opacity="0.8" />
      ))}
    </svg>
  );
}

export default function HeroSection() {
  return (
    <section className="relative overflow-hidden bg-page pt-chrome" aria-labelledby="hero-title">
      {/* Vertical Japanese wordmark — 花火 (hanabi, "fireworks") */}
      <span
        className="pointer-events-none absolute right-3 top-[calc(var(--site-chrome-h)+24px)] hidden font-jp text-[15px] tracking-[0.6em] text-fg/30 [writing-mode:vertical-rl] xl:block"
        aria-hidden="true"
      >
        寿司 花火
      </span>

      <div className="container grid items-center gap-6 pb-14 pt-6 sm:pb-16 lg:min-h-[calc(100svh-var(--site-chrome-h))] lg:grid-cols-12 lg:gap-8 lg:pb-20 lg:pt-10">
        {/* Dish composition — first on mobile so the food is the first thing seen */}
        <div className="relative order-1 mx-auto w-full max-w-[min(290px,72vw)] sm:max-w-[480px] lg:order-2 lg:col-span-6 lg:max-w-none">
          <div className="relative aspect-square">
            <FireworkBurst className="absolute inset-[-4%] h-[108%] w-[108%]" />
            <div className="absolute inset-[11%] rounded-full bg-[#EFE7DA] dark:bg-raised" aria-hidden="true" />
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/images/editorial/salmon-don-hero.webp"
              alt="Salmon don at Sushi Hanabi — fresh salmon fanned over seasoned sushi rice with shiso and salmon roe"
              width={880}
              height={880}
              fetchPriority="high"
              decoding="async"
              className="blend-photo absolute inset-[6%] h-[88%] w-[88%] rounded-full object-cover"
            />
          </div>

          <div className="absolute -bottom-2 left-0 hidden w-[42%] max-w-[230px] sm:block">
            <div className="rounded-2xl bg-surface p-2 shadow-lift">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/images/editorial/nigiri-set.webp"
                alt="Selection of nigiri — tuna, white fish, salmon, prawn, eel and salmon roe"
                width={561}
                height={440}
                loading="lazy"
                decoding="async"
                className="blend-photo aspect-[4/3] w-full rounded-xl object-cover"
              />
              <p className="px-1.5 pb-1 pt-2 text-[11px] font-semibold uppercase tracking-[0.18em] text-muted">
                Nigiri · Sashimi · Maki
              </p>
            </div>
          </div>

          <Link
            href="/menu/#category-don"
            className="absolute right-0 top-[6%] hidden items-center gap-2 rounded-full border border-line/10 bg-surface/90 px-4 py-2 text-xs font-semibold text-fg shadow-card backdrop-blur transition hover:border-vermilion hover:text-vermilion sm:inline-flex"
          >
            <span className="h-1.5 w-1.5 rounded-full bg-vermilion" aria-hidden="true" />
            Salmon Don
          </Link>
        </div>

        {/* Copy */}
        <div className="order-2 text-center lg:order-1 lg:col-span-6 lg:text-left">
          <a
            href="#contact"
            className="reveal reveal-1 inline-flex items-center gap-2 rounded-full border border-line/15 bg-surface/70 px-3.5 py-1.5 text-[12px] font-medium text-fg/80 transition hover:border-vermilion hover:text-vermilion sm:text-[13px]"
          >
            <Icon name="pin" className="h-3.5 w-3.5 text-vermilion" />
            Meridian Place, London E14
          </a>

          <h1 id="hero-title" className="reveal reveal-2 display-xl mt-5 text-balance text-fg sm:mt-6">
            An Artful Taste <span className="italic text-vermilion">of Japan.</span>
          </h1>

          <p className="reveal reveal-3 mx-auto mt-5 max-w-xl text-pretty text-base leading-relaxed text-muted sm:text-lg lg:mx-0">
            Discover beautifully crafted sushi, fresh flavours and Japanese-inspired dining at Sushi Hanabi,
            Canary Wharf, London.
          </p>

          <div className="reveal reveal-4 mt-8 flex flex-col items-stretch justify-center gap-3 sm:flex-row sm:items-center lg:justify-start">
            <Link href="#menu" className="btn-primary min-h-[54px] px-8 text-base">
              Explore Our Menu
              <Icon name="arrowRight" className="h-4 w-4" />
            </Link>
            <Link href="/menu/" className="btn-outline min-h-[54px] px-8 text-base">
              <Icon name="bag" className="h-[18px] w-[18px]" />
              Order Online
            </Link>
          </div>

          {ONLINE_OFFER.active && (
            <p className="reveal reveal-4 mt-5 text-sm font-semibold text-vermilion">
              {ONLINE_OFFER.percent}% OFF online orders — {ONLINE_OFFER.redemption}
            </p>
          )}

          <ul className="reveal reveal-4 mt-9 flex flex-wrap justify-center gap-x-6 gap-y-3 border-t border-line/10 pt-6 text-[13px] text-fg/70 lg:justify-start">
            <li className="inline-flex items-center gap-2">
              <Icon name="store" className="h-4 w-4 text-gold-deep dark:text-gold" /> Dine in &amp; collection
            </li>
            <li className="inline-flex items-center gap-2">
              <Icon name="lock" className="h-4 w-4 text-gold-deep dark:text-gold" /> Secure card payment
            </li>
            <li className="inline-flex items-center gap-2">
              <Icon name="clock" className="h-4 w-4 text-gold-deep dark:text-gold" /> Open 7 days
            </li>
          </ul>
        </div>
      </div>
    </section>
  );
}
