import Link from "next/link";
import PageHero from "@/components/restaurant/PageHero";
import Icon from "@/components/ui/Icon";

/** Dish photography from the Sushi Hanabi menu — each image shown once, captioned with its dish and category. */
const PHOTOS = [
  ["salmon-don", "Salmon Don", "Don · Rice Bowl", "lg"],
  ["6-nigiri-sushi-set", "6 Nigiri Sushi Set", "Nigiri"],
  ["crunchi-tuna", "Crunchi Tuna", "Crunch Uramaki"],
  ["prawn-tempura-5-pcs", "Prawn Tempura", "Starters"],
  ["unagi-don", "Unagi Don", "Don · Rice Bowl", "lg"],
  ["california", "California Roll", "Uramaki"],
  ["3-sashimi-set-9-pcs", "3 Sashimi Set", "Sashimi"],
  ["salmon-temaki-sake", "Salmon Temaki", "Hand Roll"],
  ["karega-bento", "Karega Bento", "Bento Box"],
  ["maki-ura-platter-24-pieces", "Maki Ura Platter", "Set Menu · 24 pcs"],
  ["red-dragon", "Red Dragon", "Chef's Special"],
  ["bara-chirashi-don", "Bara Chirashi Don", "Don · Rice Bowl"],
  ["tuna-crunch", "Tuna Crunch", "Crunch Uramaki"],
  ["hanabi-special-5-pcs", "Hanabi Special", "Chef's Special"],
  ["soft-shell-crab-roll-6-pcs", "Soft Shell Crab Roll", "Chef's Special"],
  ["ebi-panko-roll", "Ebi Panko Roll", "Chef's Special"],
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
          <div className="mb-10 max-w-3xl">
            <h2 className="font-display text-2xl text-fg sm:text-3xl">Dishes from our Canary Wharf kitchen</h2>
            <p className="mt-3 text-sm leading-relaxed text-muted sm:text-base">
              Every photograph below shows an actual dish on the Sushi Hanabi menu — from seasoned Salmon Don and
              hand-pressed Nigiri sets to crispy Crunch Uramaki, Bento boxes, and 24-piece sharing platters. Click
              through to our menu to see full descriptions, portions, and GBP prices.
            </p>
          </div>

          <ul className="grid grid-cols-2 gap-3 sm:gap-5 lg:grid-cols-4">
            {PHOTOS.map(([slug, name, style, size]) => (
              <li key={slug} className={size === "lg" ? "col-span-2 row-span-2" : ""}>
                <figure className="group relative h-full overflow-hidden rounded-2xl bg-[#EFE8DC] dark:bg-raised">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={`/images/menu/${slug}.webp`}
                    alt={`${name} (${style}) at Sushi Hanabi, Canary Wharf`}
                    loading="lazy"
                    decoding="async"
                    className="blend-photo aspect-square h-full w-full object-cover transition duration-500 group-hover:scale-[1.03]"
                  />
                  <figcaption className="absolute inset-x-2 bottom-2 flex flex-wrap items-center justify-between gap-1 rounded-2xl bg-surface/90 px-3 py-1.5 text-xs backdrop-blur sm:inset-x-3">
                    <span className="font-semibold text-fg">{name}</span>
                    <span className="text-[11px] text-muted">{style}</span>
                  </figcaption>
                </figure>
              </li>
            ))}
          </ul>

          <div className="mt-12 flex flex-col items-center justify-center gap-3 text-center sm:flex-row">
            <Link href="/menu/" className="btn-primary">
              Order these dishes online <Icon name="arrowRight" className="h-4 w-4" />
            </Link>
            <Link href="/contact/" className="btn-outline">
              Visit 123 Meridian Place
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
