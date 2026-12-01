'use client';
import { useState } from "react";
import Link from "next/link";
import PageHero from "@/components/restaurant/PageHero";
import { BUSINESS } from "@/lib/site";

const TEAM = [
  {
    name: "Shah Khalid",
    role: "Head Chef",
    image: "/images/team/shah-khalid.webp",
    bio: "Leads the Sushi Hanabi kitchen at Meridian Place — overseeing fish preparation, sushi rice seasoning, knife work, and the consistency of every nigiri, sashimi, and signature roll.",
  },
  {
    name: "Jamal",
    role: "Sous Chef",
    image: "/images/team/jamal.webp",
    bio: "Works alongside the Head Chef on daily kitchen preparation, roll craft, hot starters, and bento boxes — ensuring both dine-in plates and collection orders leave the pass on time.",
  },
  {
    name: "Nasir",
    role: "Restaurant Manager",
    image: "/images/team/nasir.webp",
    position: "object-top",
    bio: "Oversees front-of-house hospitality, dine-in service, online collection handovers, and guest enquiries — including allergen guidance and group orders.",
  },
];

function Portrait({ member }) {
  const [failed, setFailed] = useState(false);
  return (
    <div className="relative aspect-[4/5] overflow-hidden rounded-3xl bg-[#EFE8DC] dark:bg-raised">
      {failed ? (
        <div className="absolute inset-0 flex items-center justify-center font-display text-6xl text-vermilion/50">
          {member.name.charAt(0)}
        </div>
      ) : (
        // eslint-disable-next-line @next/next/no-img-element
        <img
          src={member.image}
          alt={`${member.name}, ${member.role} at Sushi Hanabi`}
          loading="lazy"
          onError={() => setFailed(true)}
          className={`h-full w-full object-cover ${member.position || "object-center"}`}
        />
      )}
    </div>
  );
}

export default function OurTeamPage() {
  return (
    <>
      <PageHero
        title="Our Team"
        crumbs={[
          { name: "About", path: "/about/" },
          { name: "Our team", path: "/our-team/" },
        ]}
        lead="The people behind every plate at Meridian Place."
      />
      <section className="bg-surface py-16 sm:py-24">
        <div className="container grid max-w-5xl gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {TEAM.map((m) => (
            <article key={m.name} className="flex flex-col">
              <Portrait member={m} />
              <h2 className="mt-5 font-display text-2xl">{m.name}</h2>
              <p className="text-sm font-semibold uppercase tracking-[0.16em] text-vermilion">{m.role}</p>
              <p className="mt-3 text-sm leading-relaxed text-muted">{m.bio}</p>
            </article>
          ))}
        </div>

        <div className="container mt-16 max-w-5xl">
          <div className="grid gap-6 rounded-3xl border border-line/10 bg-page p-6 sm:p-10 md:grid-cols-2">
            <div>
              <h2 className="font-display text-2xl text-fg sm:text-3xl">Behind the counter at Meridian Place</h2>
              <p className="mt-3 text-sm leading-relaxed text-muted sm:text-base">
                Every online collection order and dine-in meal is coordinated directly between our kitchen and
                front-of-house team. Preparing sushi to order takes care — from keeping sashimi chilled and slicing to
                portion, to timing warm tempura and gyoza so they stay crisp when you arrive.
              </p>
            </div>
            <div className="flex flex-col justify-between">
              <p className="text-sm leading-relaxed text-muted sm:text-base">
                Have a question about an ingredient, an allergy, or a larger office order? Speak directly with our team
                on{" "}
                <a href={BUSINESS.phoneHref} className="font-semibold text-vermilion hover:underline">
                  {BUSINESS.phoneDisplay}
                </a>{" "}
                or visit us at {BUSINESS.address.street}, London {BUSINESS.address.postcode}.
              </p>
              <div className="mt-6 flex flex-wrap gap-3">
                <Link href="/menu/" className="btn-primary btn-sm">
                  View the menu
                </Link>
                <Link href="/contact/" className="btn-outline btn-sm">
                  Contact &amp; hours
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
