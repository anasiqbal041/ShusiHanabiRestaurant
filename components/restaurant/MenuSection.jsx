'use client';
import { useEffect, useRef, useState, useCallback } from "react";
import { useMenu } from "@/lib/useMenu";
import { BUSINESS } from "@/lib/site";
import Icon from "@/components/ui/Icon";
import ProductCard from "./ProductCard";
import { useCartActions } from "./useCartActions";

const NAV_OFFSET = "calc(var(--site-chrome-h) + 72px)";

function SkeletonCard() {
  return (
    <div className="flex gap-4 rounded-2xl border border-line/10 bg-surface p-3 sm:flex-col sm:gap-0 sm:p-0">
      <div className="order-2 aspect-square w-[112px] animate-pulse rounded-xl bg-fg/[0.06] sm:order-1 sm:aspect-[4/3] sm:w-auto sm:rounded-b-none" />
      <div className="order-1 flex-1 space-y-2.5 sm:p-5">
        <div className="h-5 w-2/3 animate-pulse rounded bg-fg/[0.08]" />
        <div className="h-3.5 w-full animate-pulse rounded bg-fg/[0.06]" />
        <div className="h-3.5 w-4/5 animate-pulse rounded bg-fg/[0.06]" />
        <div className="flex justify-between pt-3">
          <div className="h-5 w-14 animate-pulse rounded bg-fg/[0.08]" />
          <div className="h-10 w-20 animate-pulse rounded-full bg-fg/[0.08]" />
        </div>
      </div>
    </div>
  );
}

function CategoryNav({ categories, activeId, onSelect }) {
  const scroller = useRef(null);

  // Keep the active pill visible without scrolling the page vertically.
  useEffect(() => {
    const wrap = scroller.current;
    const pill = wrap?.querySelector(`[data-cat="${activeId}"]`);
    if (!wrap || !pill) return;
    const left = pill.offsetLeft - wrap.clientWidth / 2 + pill.clientWidth / 2;
    wrap.scrollTo({ left: Math.max(0, left), behavior: "smooth" });
  }, [activeId]);

  const nudge = (dir) => scroller.current?.scrollBy({ left: dir * 280, behavior: "smooth" });

  return (
    <div
      className="sticky z-30 border-y border-line/10 bg-page/95 backdrop-blur-md"
      style={{ top: "var(--site-chrome-h)" }}
    >
      <div className="container flex items-center gap-2">
        <button
          type="button"
          onClick={() => nudge(-1)}
          className="hidden h-9 w-9 flex-shrink-0 items-center justify-center rounded-full border border-line/15 text-fg/70 transition hover:border-fg hover:text-fg md:inline-flex"
          aria-label="Scroll categories left"
        >
          <Icon name="chevronLeft" className="h-4 w-4" />
        </button>
        <nav aria-label="Menu categories" className="min-w-0 flex-1">
          <ul ref={scroller} className="no-scrollbar flex gap-1.5 overflow-x-auto py-3 sm:gap-2">
            {categories.map((cat) => {
              const active = cat.id === activeId;
              return (
                <li key={cat.id} className="flex-shrink-0">
                  <a
                    href={`#category-${cat.id}`}
                    data-cat={cat.id}
                    onClick={(e) => {
                      e.preventDefault();
                      onSelect(cat.id);
                    }}
                    aria-current={active ? "true" : undefined}
                    className={`inline-flex h-10 items-center whitespace-nowrap rounded-full px-4 text-[13.5px] font-medium transition ${
                      active
                        ? "bg-charcoal text-ivory dark:bg-ivory dark:text-charcoal"
                        : "text-fg/70 hover:bg-fg/[0.06] hover:text-fg"
                    }`}
                  >
                    {cat.title}
                  </a>
                </li>
              );
            })}
          </ul>
        </nav>
        <button
          type="button"
          onClick={() => nudge(1)}
          className="hidden h-9 w-9 flex-shrink-0 items-center justify-center rounded-full border border-line/15 text-fg/70 transition hover:border-fg hover:text-fg md:inline-flex"
          aria-label="Scroll categories right"
        >
          <Icon name="chevronRight" className="h-4 w-4" />
        </button>
      </div>
    </div>
  );
}

function MenuSection({ initialMenu = null, showIntro = true, headingAs = "h2" }) {
  const { menuCategories, loading, error, reload } = useMenu(60000, initialMenu);
  const { qtyOf, add, setQty } = useCartActions();
  const [activeId, setActiveId] = useState(menuCategories[0]?.id || "");
  const lockRef = useRef(0);
  const Heading = headingAs;

  // Scroll-spy: highlight the category currently under the sticky bar.
  useEffect(() => {
    if (!menuCategories.length) return;
    if (!activeId) setActiveId(menuCategories[0].id);
    const sections = menuCategories
      .map((c) => document.getElementById(`category-${c.id}`))
      .filter(Boolean);
    const chrome = parseInt(getComputedStyle(document.documentElement).getPropertyValue("--site-chrome-h"), 10) || 110;
    const io = new IntersectionObserver(
      (entries) => {
        if (Date.now() < lockRef.current) return;
        // Above the first category → reset to the first pill.
        if (sections[0] && sections[0].getBoundingClientRect().top > chrome + 80) {
          setActiveId(sections[0].dataset.category);
          return;
        }
        const visible = entries.filter((e) => e.isIntersecting).sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
        if (visible[0]) setActiveId(visible[0].target.dataset.category);
      },
      { rootMargin: `-${chrome + 70}px 0px -55% 0px`, threshold: 0 }
    );
    sections.forEach((s) => io.observe(s));
    return () => io.disconnect();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [menuCategories]);

  const selectCategory = useCallback((id) => {
    const el = document.getElementById(`category-${id}`);
    if (!el) return;
    setActiveId(id);
    lockRef.current = Date.now() + 900;
    el.scrollIntoView({ behavior: "smooth", block: "start" });
    history.replaceState(null, "", `#category-${id}`);
  }, []);

  const hasMenu = menuCategories.length > 0;

  return (
    <section id="menu" className="relative bg-page" aria-labelledby="menu-title" style={{ scrollMarginTop: "var(--site-chrome-h)" }}>
      {showIntro && (
        <div className="container pb-8 pt-16 sm:pt-20 lg:pb-10 lg:pt-24">
          <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
            <div className="max-w-2xl">
              <p className="eyebrow">The menu</p>
              <Heading id="menu-title" className="display-lg mt-4 text-balance">
                Order from our kitchen
              </Heading>
              <p className="mt-4 text-pretty text-base leading-relaxed text-muted sm:text-lg">
                Sushi, sashimi, rolls, don and bento, freshly prepared at Meridian Place. Prices in GBP — add dishes to
                your basket and collect from the restaurant.
              </p>
            </div>
            <a href={BUSINESS.menuPdf} download="Sushi-Hanabi-Menu.pdf" className="btn-outline btn-sm self-start lg:self-auto">
              <Icon name="download" className="h-4 w-4" />
              Download menu (PDF)
            </a>
          </div>
        </div>
      )}
      {!showIntro && <Heading id="menu-title" className="sr-only">Sushi Hanabi menu</Heading>}

      {hasMenu ? (
        <>
          <CategoryNav categories={menuCategories} activeId={activeId} onSelect={selectCategory} />
          <div className="container space-y-14 pb-20 pt-10 sm:space-y-16 sm:pt-12 lg:pb-28">
            {menuCategories.map((category, ci) => (
              <section
                key={category.id}
                id={`category-${category.id}`}
                data-category={category.id}
                aria-labelledby={`category-title-${category.id}`}
                style={{ scrollMarginTop: NAV_OFFSET }}
              >
                <div className="mb-5 flex items-baseline justify-between gap-4 border-b border-line/10 pb-3 sm:mb-7">
                  <h3 id={`category-title-${category.id}`} className="font-display text-[1.75rem] font-medium leading-tight sm:text-[2.1rem]">
                    {category.title}
                  </h3>
                  <span className="text-xs font-medium uppercase tracking-[0.16em] text-muted">
                    {category.items.length} {category.items.length === 1 ? "dish" : "dishes"}
                  </span>
                </div>
                <div className="grid gap-3 sm:grid-cols-2 sm:gap-5 lg:grid-cols-3 xl:grid-cols-4">
                  {category.items.map((item, ii) => (
                    <ProductCard
                      key={`${category.id}-${item.id}`}
                      item={item}
                      categoryId={category.id}
                      qty={qtyOf(item, category.id)}
                      add={add}
                      setQty={setQty}
                      contain={category.id === "drinks"}
                      priority={!showIntro && ci === 0 && ii < 2}
                    />
                  ))}
                </div>
              </section>
            ))}
          </div>
        </>
      ) : (
        <div className="container pb-24 pt-4">
          {loading ? (
            <div className="grid gap-3 sm:grid-cols-2 sm:gap-5 lg:grid-cols-3 xl:grid-cols-4" aria-busy="true" aria-label="Loading menu">
              {Array.from({ length: 8 }, (_, i) => (
                <SkeletonCard key={i} />
              ))}
            </div>
          ) : (
            <div className="mx-auto max-w-xl rounded-2xl border border-line/10 bg-surface p-8 text-center">
              <Icon name="bowl" className="mx-auto h-10 w-10 text-vermilion" />
              <h3 className="mt-4 font-display text-2xl">{error ? "The menu is taking a moment" : "Menu coming soon"}</h3>
              <p className="mt-2 text-muted">
                {error || "Please check back shortly."} You can also call us to order on{" "}
                <a href={BUSINESS.phoneHref} className="font-semibold text-vermilion">
                  {BUSINESS.phoneDisplay}
                </a>
                .
              </p>
              <div className="mt-6 flex flex-col justify-center gap-3 sm:flex-row">
                <button type="button" onClick={() => reload(false)} className="btn-primary">
                  Try again
                </button>
                <a href={BUSINESS.menuPdf} download="Sushi-Hanabi-Menu.pdf" className="btn-outline">
                  Download menu (PDF)
                </a>
              </div>
            </div>
          )}
        </div>
      )}
    </section>
  );
}

export default MenuSection;
