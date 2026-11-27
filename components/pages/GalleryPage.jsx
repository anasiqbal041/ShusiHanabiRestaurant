import Link from "next/link";
import PageHero from "@/components/restaurant/PageHero";
import Icon from "@/components/ui/Icon";

/** Dish photography from the Sushi Hanabi menu — each image shown once, captioned with its dish. */
const PHOTOS = [
  ["salmon-don", "Salmon Don", "lg"],
  ["6-nigiri-sushi-set", "6 Nigiri Sushi Set"],
  ["crunchi-tuna", "Crunchi Tuna"],
  ["prawn-tempura-5-pcs", "Prawn Tempura"],
  ["unagi-don", "Unagi Don", "lg"],
  ["california", "California Roll"],
  ["3-sashimi-set-9-pcs", "3 Sashimi Set"],
  ["salmon-temaki-sake", "Salmon Temaki"],
  ["karega-bento", "Karega Bento"],
  ["maki-ura-platter-24-pieces", "Maki Ura Platter"],
  ["red-dragon", "Red Dragon"],
  ["bara-chirashi-don", "Bara Chirashi Don"],
  ["tuna-crunch", "Tuna Crunch"],
  ["hanabi-special-5-pcs", "Hanabi Special"],
  ["soft-shell-crab-roll-6-pcs", "Soft Shell Crab Roll"],
  ["ebi-panko-roll", "Ebi Panko Roll"],
];

export default function GalleryPage() {
  return (
    <>
      <PageHero
        title="Food Gallery"
        crumbs={[
          { name: "About", path: "/about/" },
          { name: "Gallery", path: "/gallery/" },
        ]}
        lead="A closer look at dishes from our menu — every one available to order online for collection."
      />
      <section className="bg-surface py-16 sm:py-20">
        <div className="container">
          <ul className="grid grid-cols-2 gap-3 sm:gap-5 lg:grid-cols-4">
            {PHOTOS.map(([slug, name, size]) => (
              <li key={slug} className={size === "lg" ? "col-span-2 row-span-2" : ""}>
                <figure className="group relative h-full overflow-hidden rounded-2xl bg-[#EFE8DC] dark:bg-raised">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={`/images/menu/${slug}.webp`}
                    alt={`${name} at Sushi Hanabi, Canary Wharf`}
                    loading="lazy"
                    decoding="async"
                    className="blend-photo aspect-square h-full w-full object-cover transition duration-500 group-hover:scale-[1.03]"
                  />
                  <figcaption className="absolute inset-x-2 bottom-2 rounded-full bg-surface/90 px-3 py-1.5 text-center text-xs font-semibold text-fg backdrop-blur sm:inset-x-auto sm:left-3 sm:text-left">
                    {name}
                  </figcaption>
                </figure>
              </li>
            ))}
          </ul>
          <div className="mt-12 text-center">
            <Link href="/menu/" className="btn-primary">
              Order these dishes online <Icon name="arrowRight" className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
