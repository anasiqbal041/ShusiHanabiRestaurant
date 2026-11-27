'use client';
import { memo } from "react";
import DishImage from "@/components/ui/DishImage";
import Icon from "@/components/ui/Icon";
import { formatMenuPrice } from "@/lib/menuData";

export function QtyControl({ qty, onAdd, onChange, name, size = "md", tone = "auto" }) {
  const h = size === "sm" ? "h-10" : "h-11";
  const stepperTone =
    tone === "light"
      ? "bg-ivory text-charcoal [&_button:hover]:bg-black/10"
      : "bg-charcoal text-ivory dark:bg-ivory dark:text-charcoal";
  if (qty <= 0) {
    return (
      <button
        type="button"
        onClick={onAdd}
        className={`btn-primary ${h} min-h-0 px-4 text-sm`}
        aria-label={`Add ${name} to basket`}
      >
        <Icon name="plus" className="h-4 w-4" strokeWidth={2} />
        Add
      </button>
    );
  }
  return (
    <div className={`inline-flex ${h} items-center rounded-full ${stepperTone}`} role="group" aria-label={`${name} quantity`}>
      <button
        type="button"
        onClick={() => onChange(qty - 1)}
        className={`inline-flex ${h} w-10 items-center justify-center rounded-full transition hover:bg-white/10 dark:hover:bg-black/10`}
        aria-label={qty === 1 ? `Remove ${name} from basket` : `Decrease ${name} quantity`}
      >
        <Icon name={qty === 1 ? "trash" : "minus"} className="h-4 w-4" strokeWidth={qty === 1 ? 1.6 : 2} />
      </button>
      <span className="min-w-[1.75rem] text-center text-sm font-semibold tabular-nums" aria-live="polite">
        {qty}
      </span>
      <button
        type="button"
        onClick={() => onChange(qty + 1)}
        className={`inline-flex ${h} w-10 items-center justify-center rounded-full transition hover:bg-white/10 dark:hover:bg-black/10`}
        aria-label={`Increase ${name} quantity`}
      >
        <Icon name="plus" className="h-4 w-4" strokeWidth={2} />
      </button>
    </div>
  );
}

/**
 * Menu product card.
 * Mobile: compact horizontal row (photo right) for fast scanning and one-thumb ordering.
 * ≥ sm: editorial card with a 4:3 photo.
 */
function ProductCard({ item, categoryId, qty, add, setQty, contain = false, priority = false }) {
  const price = item.priceLabel || formatMenuPrice(item.price);
  const onAdd = (e) => {
    add(item, categoryId);
    // On mobile the sticky basket bar (≈90px) slides in after the first add — keep this
    // card's quantity stepper clear of it.
    const r = e?.currentTarget?.getBoundingClientRect?.();
    if (r && window.innerWidth < 1024 && r.bottom > window.innerHeight - 110) {
      window.scrollBy({ top: r.bottom - (window.innerHeight - 120), behavior: "smooth" });
    }
  };
  const onChange = (n) => setQty(item, categoryId, n);
  const anchorId = `${categoryId}-item-${item.id}`;

  return (
    <article
      id={anchorId}
      className="group relative flex gap-4 rounded-2xl border border-line/10 bg-surface p-3 transition-shadow duration-300 hover:shadow-lift sm:flex-col sm:gap-0 sm:p-0"
      style={{ scrollMarginTop: "calc(var(--site-chrome-h) + 80px)" }}
    >
      <div className="order-2 w-[112px] flex-shrink-0 sm:order-1 sm:w-auto">
        <DishImage
          name={item.name}
          sources={item.images?.length ? item.images : [item.image]}
          className="aspect-square rounded-xl sm:aspect-[4/3] sm:rounded-b-none sm:rounded-t-2xl"
          imgClassName={`${contain ? "!object-contain p-3" : ""} sm:group-hover:scale-[1.03]`}
          sizes="(min-width: 1280px) 300px, (min-width: 640px) 45vw, 112px"
          priority={priority}
        />
      </div>

      <div className="order-1 flex min-w-0 flex-1 flex-col sm:order-2 sm:p-5">
        {item.isSpecial && (
          <span className="mb-1.5 inline-flex w-fit items-center gap-1 rounded-full bg-gold/15 px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-[0.14em] text-gold-deep dark:text-gold">
            <Icon name="star" className="h-3 w-3" /> {item.specialBadge || "Chef's Special"}
          </span>
        )}
        <h4 className="font-display text-[1.2rem] font-semibold leading-snug text-fg sm:text-[1.35rem]">{item.name}</h4>
        {item.description ? (
          <p className="mt-1 line-clamp-2 text-[13.5px] leading-relaxed text-muted sm:line-clamp-3 sm:text-sm" title={item.description}>
            {item.description}
          </p>
        ) : null}

        <div className="mt-auto flex items-center justify-between gap-3 pt-3 sm:pt-4">
          <p className="text-[1.05rem] font-semibold tabular-nums text-fg sm:text-lg">
            <span className="sr-only">Price: </span>
            {price}
          </p>
          <QtyControl qty={qty} name={item.name} onAdd={onAdd} onChange={onChange} size="sm" />
        </div>
      </div>
    </article>
  );
}

export default memo(ProductCard);
