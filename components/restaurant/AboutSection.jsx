import Link from "next/link";
import Icon from "@/components/ui/Icon";

export default function AboutSection() {
  return (
    <section id="about" className="bg-surface py-20 sm:py-24 lg:py-32" aria-labelledby="about-title">
      <div className="container grid items-center gap-12 lg:grid-cols-12 lg:gap-16">
        <div className="relative lg:col-span-6">
          <div className="relative overflow-hidden rounded-[28px] bg-[#EFE8DC] dark:bg-raised">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/images/editorial/sashimi-plate.webp"
              alt="Sashimi of salmon, tuna and scallop with shiso leaf on a hand-glazed plate"
              width={1170}
              height={588}
              loading="lazy"
              decoding="async"
              className="blend-photo aspect-[4/3] w-full object-cover sm:aspect-[16/11]"
            />
          </div>
          <div className="absolute -bottom-6 right-4 hidden w-[38%] overflow-hidden rounded-2xl border-4 border-surface bg-[#EFE8DC] shadow-lift sm:block lg:-right-6">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/images/editorial/prawn-tempura.webp"
              alt="Golden prawn tempura with dipping sauce"
              width={1000}
              height={769}
              loading="lazy"
              decoding="async"
              className="blend-photo aspect-[4/3] w-full object-cover"
            />
          </div>
        </div>

        <div className="lg:col-span-6">
          <p className="eyebrow">About Sushi Hanabi</p>
          <h2 id="about-title" className="display-lg mt-4 text-balance">
            Crafted with Passion. <span className="italic text-vermilion">Served with Care.</span>
          </h2>
          <div className="mt-6 space-y-4 text-pretty text-base leading-relaxed text-muted sm:text-lg">
            <p>
              <em className="font-display text-xl not-italic text-fg">Hanabi</em> means &ldquo;fireworks&rdquo; in
              Japanese — a burst of colour, flavour and occasion. It&apos;s the idea behind every plate we serve at
              Meridian Place, a short walk from Canary Wharf.
            </p>
            <p>
              Our kitchen prepares nigiri, sashimi, maki and uramaki, don rice bowls and bento with clean cuts, balanced
              seasoning and careful plating — for a relaxed meal in the restaurant, or to collect and enjoy at home or
              the office.
            </p>
          </div>

          <dl className="mt-8 grid gap-5 border-t border-line/10 pt-8 sm:grid-cols-3">
            {[
              ["Fresh daily", "Sushi and sashimi prepared in our kitchen"],
              ["Dine in or collect", "At 123 Meridian Place, E14"],
              ["Allergen advice", "Ask our team, or add a note to your order"],
            ].map(([t, d]) => (
              <div key={t}>
                <dt className="font-display text-xl text-fg">{t}</dt>
                <dd className="mt-1 text-sm text-muted">{d}</dd>
              </div>
            ))}
          </dl>

          <div className="mt-9 flex flex-col gap-3 sm:flex-row">
            <Link href="/menu/" className="btn-primary">
              Explore the menu
              <Icon name="arrowRight" className="h-4 w-4" />
            </Link>
            <Link href="/our-story/" className="btn-outline">
              Our story
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
