'use client';
import { useMemo } from "react";
import { useMenu } from "@/lib/useMenu";
import { formatMenuPrice } from "@/lib/menuData";
import DishImage from "@/components/ui/DishImage";
import Icon from "@/components/ui/Icon";
import { QtyControl } from "./ProductCard";
import { useCartActions } from "./useCartActions";

/** Chef's specials flagged in the admin panel (isSpecial). Hidden when there are none. */
export default function SpecialSection({ initialMenu = null }) {
  const { specials, menuCategories, loading } = useMenu(60000, initialMenu);
  const { qtyOf, add, setQty } = useCartActions();

  // Use the dish's real menu category so it shares one basket line with the main menu.
  const categoryFor = useMemo(() => {
    const map = new Map();
    for (const cat of menuCategories) for (const item of cat.items) map.set(String(item.id), cat.id);
    return (id) => map.get(String(id)) || "special";
  }, [menuCategories]);

  if (loading || specials.length === 0) return null;

  return (
    <section className="relative overflow-hidden bg-charcoal py-20 text-ivory sm:py-24 lg:py-28" aria-labelledby="specials-title">
      <div className="seigaiha pointer-events-none absolute inset-0 opacity-60" aria-hidden="true" />
      <div className="container relative">
        <div className="mx-auto max-w-2xl text-center">
          <p className="eyebrow eyebrow-light eyebrow-center justify-center">Chef&apos;s specials</p>
          <h2 id="specials-title" className="display-lg mt-4 text-balance text-ivory">
            Signatures from our kitchen
          </h2>
          <p className="mt-4 text-ivory/65 sm:text-lg">The rolls our chefs are proudest of — prepared fresh to order.</p>
        </div>

        <div className={`mx-auto mt-12 grid gap-6 lg:mt-16 ${specials.length > 1 ? "lg:grid-cols-2" : "max-w-2xl"}`}>
          {specials.map((dish) => {
            const categoryId = categoryFor(dish.id);
            const qty = qtyOf(dish, categoryId);
            return (
              <article
                key={dish.id}
                id={`special-item-${dish.id}`}
                className="group grid overflow-hidden rounded-3xl border border-ivory/10 bg-[#1D1916] sm:grid-cols-[1.05fr_1fr]"
              >
                <DishImage
                  name={dish.name}
                  sources={dish.images}
                  blend={false}
                  className="aspect-[4/3] sm:aspect-auto sm:min-h-[300px]"
                  imgClassName="group-hover:scale-[1.03]"
                  sizes="(min-width: 1024px) 320px, 100vw"
                />
                <div className="flex flex-col p-6 sm:p-7">
                  <span className="inline-flex w-fit items-center gap-1.5 rounded-full border border-gold/40 px-3 py-1 text-[10px] font-bold uppercase tracking-[0.16em] text-gold">
                    <Icon name="star" className="h-3 w-3" />
                    {dish.specialBadge || "Chef's Special"}
                  </span>
                  <h3 className="mt-4 font-display text-3xl font-medium leading-tight">{dish.name}</h3>
                  {dish.description && <p className="mt-3 text-sm leading-relaxed text-ivory/65">{dish.description}</p>}
                  <div className="mt-auto flex items-center justify-between gap-3 pt-6">
                    <p className="text-xl font-semibold tabular-nums text-gold">{dish.priceLabel || formatMenuPrice(dish.price)}</p>
                    <QtyControl
                      qty={qty}
                      name={dish.name}
                      tone="light"
                      onAdd={() => add(dish, categoryId)}
                      onChange={(n) => setQty(dish, categoryId, n)}
                    />
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
