import Link from "next/link";
import PageHero from "@/components/restaurant/PageHero";
import AboutSection from "@/components/restaurant/AboutSection";
import TrustStrip from "@/components/restaurant/TrustStrip";
import Icon from "@/components/ui/Icon";
import { BUSINESS } from "@/lib/site";

export default function AboutPage() {
  return (
    <>
      <PageHero
        title="About Sushi Hanabi"
        eyebrow="Japanese restaurant · Canary Wharf"
        crumbs={[{ name: "About", path: "/about/" }]}
        lead="A contemporary Japanese restaurant at 123 Meridian Place, London E14 — a short walk from Canary Wharf. Sushi, sashimi, rolls, don and bento, for dine-in, collection and online orders."
      />
      <AboutSection />
      <TrustStrip />
      <section className="bg-page py-20 sm:py-24">
        <div className="container grid gap-6 md:grid-cols-3">
          {[
            { href: "/our-story/", title: "Our story", body: "What “Hanabi” means to us, and the idea behind the kitchen." },
            { href: "/our-team/", title: "Our team", body: "Meet the chefs and team at Meridian Place." },
            { href: "/gallery/", title: "Food gallery", body: "A closer look at dishes from our menu." },
          ].map((c) => (
            <Link key={c.href} href={c.href} className="group rounded-3xl border border-line/10 bg-surface p-7 transition hover:shadow-lift">
              <h2 className="font-display text-2xl">{c.title}</h2>
              <p className="mt-2 text-muted">{c.body}</p>
              <span className="mt-5 inline-flex items-center gap-1 text-sm font-semibold text-vermilion">
                Read more <Icon name="arrowRight" className="h-4 w-4 transition group-hover:translate-x-1" />
              </span>
            </Link>
          ))}
        </div>
        <p className="container mt-10 text-center text-muted">
          Questions? Call{" "}
          <a href={BUSINESS.phoneHref} className="font-semibold text-vermilion">
            {BUSINESS.phoneDisplay}
          </a>{" "}
          or visit us at 123 Meridian Place, London E14 9FF.
        </p>
      </section>
    </>
  );
}
