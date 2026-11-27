import Link from "next/link";
import PageHero from "@/components/restaurant/PageHero";
import Icon from "@/components/ui/Icon";

export default function OurStoryPage() {
  return (
    <>
      <PageHero
        title="Our Story"
        eyebrow="花火 · Hanabi"
        crumbs={[
          { name: "About", path: "/about/" },
          { name: "Our story", path: "/our-story/" },
        ]}
        lead="Hanabi means fireworks in Japanese — a burst of flavour, colour and occasion."
      />
      <section className="bg-surface py-20 sm:py-24">
        <div className="container grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
          <div className="overflow-hidden rounded-[28px] bg-[#EFE8DC] dark:bg-raised">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/images/editorial/unagi-don.webp"
              alt="Unagi don — glazed grilled eel over rice with pickled ginger"
              width={900}
              height={815}
              loading="lazy"
              className="blend-photo aspect-[4/3] w-full object-cover"
            />
          </div>
          <div className="space-y-5 text-pretty text-lg leading-relaxed text-muted">
            <h2 className="display-md text-fg">The idea behind the kitchen</h2>
            <p>
              Fireworks are a moment people gather for — bright, generous and memorable. That idea sits behind our kitchen
              at Meridian Place: precise sushi made for London guests who want something better than a rushed takeaway.
            </p>
            <p>
              We cook with honest ingredients and careful plating, and keep the menu easy to enjoy — whether you dine in
              with us or order online and collect.
            </p>
            <p>Come and see us at 123 Meridian Place, London E14 9FF.</p>
            <div className="flex flex-col gap-3 pt-2 sm:flex-row">
              <Link href="/menu/" className="btn-primary">
                Explore the menu <Icon name="arrowRight" className="h-4 w-4" />
              </Link>
              <Link href="/contact/" className="btn-outline">
                Find us
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
