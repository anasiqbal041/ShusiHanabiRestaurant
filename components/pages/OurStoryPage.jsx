import Link from "next/link";
import PageHero from "@/components/restaurant/PageHero";
import Icon from "@/components/ui/Icon";
import { BUSINESS } from "@/lib/site";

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
      <section className="bg-surface py-16 sm:py-24">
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
          <div className="space-y-5 text-pretty text-base leading-relaxed text-muted sm:text-lg">
            <h2 className="display-md text-fg">The idea behind the kitchen</h2>
            <p>
              Fireworks are a moment people gather for — bright, generous and memorable. That idea sits behind our
              kitchen at {BUSINESS.address.street}: precise sushi made for London guests who want something better than
              a rushed takeaway.
            </p>
            <p>
              We cook with honest ingredients and careful plating, and keep the menu easy to enjoy — whether you dine in
              with us or order online and collect.
            </p>
            <p>
              Our menu brings together classic Japanese formats — delicate nigiri, sliced sashimi, crisp hosomaki, and
              hand-rolled temaki — alongside signature uramaki and crunch rolls such as Red Dragon and Ebi Panko Roll,
              warm don rice bowls, and balanced bento boxes.
            </p>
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

        <div className="container mt-16 grid gap-6 border-t border-line/10 pt-14 md:grid-cols-3">
          <article className="rounded-3xl border border-line/10 bg-page p-7">
            <h3 className="font-display text-2xl text-fg">1. Colour &amp; presentation</h3>
            <p className="mt-2 text-sm leading-relaxed text-muted sm:text-base">
              In Japanese culture, presentation is part of the meal. From Salmon Don fanned over seasoned rice to
              mixed Maki Ura platters, each dish is plated for visual clarity as well as flavour.
            </p>
          </article>
          <article className="rounded-3xl border border-line/10 bg-page p-7">
            <h3 className="font-display text-2xl text-fg">2. Built for Canary Wharf</h3>
            <p className="mt-2 text-sm leading-relaxed text-muted sm:text-base">
              Located at 123 Meridian Place, London E14 9FF, our kitchen serves both local residents and Canary Wharf
              professionals — offering relaxed dine-in seating as well as quick online collection.
            </p>
          </article>
          <article className="rounded-3xl border border-line/10 bg-page p-7">
            <h3 className="font-display text-2xl text-fg">3. Simple, direct ordering</h3>
            <p className="mt-2 text-sm leading-relaxed text-muted sm:text-base">
              No confusing menus or hidden mark-ups. Browse all 13 menu categories online, check GBP prices clearly, pay
              securely by card via Stripe, and collect straight from our counter.
            </p>
          </article>
        </div>
      </section>
    </>
  );
}
