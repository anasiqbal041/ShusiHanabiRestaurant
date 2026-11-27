'use client';
import { useState } from "react";
import PageHero from "@/components/restaurant/PageHero";

const TEAM = [
  { name: "Shah Khalid", role: "Head Chef", image: "/images/team/shah-khalid.webp" },
  { name: "Jamal", role: "Sous Chef", image: "/images/team/jamal.webp" },
  { name: "Nasir", role: "Restaurant Manager", image: "/images/team/nasir.webp", position: "object-top" },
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
      <section className="bg-surface py-20 sm:py-24">
        <div className="container grid max-w-5xl gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {TEAM.map((m) => (
            <article key={m.name}>
              <Portrait member={m} />
              <h2 className="mt-5 font-display text-2xl">{m.name}</h2>
              <p className="text-sm font-semibold uppercase tracking-[0.16em] text-vermilion">{m.role}</p>
            </article>
          ))}
        </div>
      </section>
    </>
  );
}
