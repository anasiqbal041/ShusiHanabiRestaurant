import { useState, useMemo, useCallback, memo, useContext, useRef } from "react";
import { toast } from "react-toastify";
import { Store } from "../../Utils/Store";
import { formatMenuPrice, useMenu } from "../../Utils/useMenu";

const MenuSection = memo(function MenuSection() {
  const [activeCategory, setActiveCategory] = useState("all");
  const { menuCategories, loading, error, reload } = useMenu();
  const { dispatch } = useContext(Store);
  const catScrollRef = useRef(null);

  const scrollCats = (dir) => {
    const el = catScrollRef.current;
    if (!el) return;
    el.scrollBy({ left: dir * 240, behavior: "smooth" });
  };

  const handleAddToCart = useCallback(
    (item, categoryId) => {
      dispatch({
        type: "CART_ADD",
        payload: {
          name: item.name,
          price: item.price,
          image: item.image,
          categoryId,
          itemId: String(item.id),
          quantity: 1,
        },
      });
      toast.success(`${item.name} added to cart`);
    },
    [dispatch]
  );

  const visibleCategories = useMemo(
    () =>
      menuCategories.filter(
        (category) => activeCategory === "all" || activeCategory === category.id
      ),
    [menuCategories, activeCategory]
  );

  return (
    <section id="menu" className="section-paper py-16 md:py-24 relative">
      <div className="container mx-auto px-4 relative z-10">
        <div className="text-center mb-12 md:mb-16">
          <p className="text-brand-crimson font-semibold tracking-[0.2em] uppercase text-xs mb-3">
            Fresh Selection
          </p>
          <h2 className="font-display text-4xl sm:text-5xl md:text-6xl font-semibold text-gray-800 dark:text-white mb-4">
            Our <span className="text-brand-crimson">Menu</span>
          </h2>
          <p className="text-gray-600 dark:text-gray-300 text-base sm:text-lg max-w-2xl mx-auto px-4">
            Fresh sushi, sashimi and bento — prices in GBP. Add to basket and pay securely online.
          </p>
          <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
            <a
              href="/menudownload/menu.pdf"
              download="Sushi-Hanabi-Menu.pdf"
              className="inline-flex items-center justify-center gap-2 bg-brand-gold text-[#1a1512] hover:bg-yellow-400 font-semibold px-6 py-3 rounded-full shadow-md"
            >
              Download Menu (PDF)
            </a>
            <button
              type="button"
              onClick={() => reload(false)}
              className="text-sm font-semibold text-brand-crimson hover:underline px-2"
            >
              Refresh menu
            </button>
          </div>
        </div>

        {loading ? (
          <div className="text-center py-16 text-gray-500">Loading menu...</div>
        ) : error ? (
          <div className="text-center py-16">
            <p className="text-red-600 mb-4">{error}</p>
            <button
              type="button"
              onClick={() => reload(false)}
              className="bg-brand-crimson text-white px-5 py-2 font-semibold"
            >
              Try again
            </button>
          </div>
        ) : menuCategories.length === 0 ? (
          <div className="text-center py-16 text-gray-500">
            Menu coming soon. Please check back shortly.
          </div>
        ) : (
          <>
            <div className="relative mb-10 md:mb-14 sticky top-24 md:top-28 z-20 bg-[#f4efe8]/95 dark:bg-gray-900/95 backdrop-blur-sm py-3">
              <button
                type="button"
                onClick={() => scrollCats(-1)}
                className="hidden sm:flex absolute left-0 top-1/2 -translate-y-1/2 z-10 w-9 h-9 items-center justify-center rounded-full bg-white dark:bg-gray-800 shadow border border-gray-200 dark:border-gray-700 text-gray-700 dark:text-gray-200"
                aria-label="Previous categories"
              >
                ‹
              </button>
              <button
                type="button"
                onClick={() => scrollCats(1)}
                className="hidden sm:flex absolute right-0 top-1/2 -translate-y-1/2 z-10 w-9 h-9 items-center justify-center rounded-full bg-white dark:bg-gray-800 shadow border border-gray-200 dark:border-gray-700 text-gray-700 dark:text-gray-200"
                aria-label="Next categories"
              >
                ›
              </button>
              <div
                ref={catScrollRef}
                data-native-scroll
                className="menu-cat-scroll flex flex-nowrap justify-start gap-2 sm:gap-3 overflow-x-auto px-10 sm:px-12"
              >
                <button
                  type="button"
                  onClick={() => setActiveCategory("all")}
                  className={`px-4 md:px-5 py-2.5 font-semibold text-xs sm:text-sm transition whitespace-nowrap flex-shrink-0 border rounded-full shadow-sm ${
                    activeCategory === "all"
                      ? "bg-brand-crimson border-brand-crimson text-white shadow-[0_10px_20px_rgba(193,18,31,0.3)]"
                      : "bg-white dark:bg-gray-900 border-gray-200 dark:border-gray-700 text-gray-700 dark:text-gray-300 hover:border-brand-crimson/50"
                  }`}
                >
                  All Menu
                </button>
                {menuCategories.map((category) => (
                  <button
                    type="button"
                    key={category.id}
                    onClick={(e) => {
                      setActiveCategory(category.id);
                      e.currentTarget.scrollIntoView({
                        behavior: "smooth",
                        inline: "center",
                        block: "nearest",
                      });
                    }}
                    className={`px-4 md:px-5 py-2.5 font-semibold text-xs sm:text-sm transition whitespace-nowrap flex-shrink-0 border rounded-full shadow-sm ${
                      activeCategory === category.id
                        ? "bg-brand-crimson border-brand-crimson text-white shadow-[0_10px_20px_rgba(193,18,31,0.3)]"
                        : "bg-white dark:bg-gray-900 border-gray-200 dark:border-gray-700 text-gray-700 dark:text-gray-300 hover:border-brand-crimson/50"
                    }`}
                  >
                    {category.title}
                  </button>
                ))}
              </div>
            </div>

            <div className="space-y-16 md:space-y-20">
              {visibleCategories.map((category) => (
                <div key={category.id} id={`category-${category.id}`} className="scroll-mt-40">
                  <div className="text-center mb-8 md:mb-10">
                    <h3 className="font-display text-3xl sm:text-4xl font-semibold text-gray-800 dark:text-white mb-3">
                      {category.title}
                    </h3>
                    <div className="w-16 h-0.5 bg-brand-crimson mx-auto" />
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5 md:gap-6">
                    {category.items.map((item) => (
                      <div
                        key={`${category.id}-${item.id}`}
                        id={`${category.id}-item-${item.id}`}
                        className="dish-card group scroll-mt-40 h-full flex flex-col"
                      >
                        <div className="relative h-56 md:h-64 overflow-hidden bg-gray-100 dark:bg-gray-800 rounded-t-[20px]">
                          <img
                            src={item.image}
                            alt={item.name}
                            title={item.name}
                            className="img-pop w-full h-full object-cover"
                            loading="lazy"
                            onError={(e) => {
                              e.target.src =
                                "https://images.unsplash.com/photo-1579584425555-c3ce17fd4351?w=800";
                            }}
                          />
                          <div className="price-badge absolute top-3 right-3 bg-red-600 text-white px-3 py-1.5 text-sm font-semibold tracking-wide rounded-full">
                            {item.priceLabel || formatMenuPrice(item.price)}
                          </div>
                        </div>

                        {item.images?.length > 1 && (
                          <div className="flex gap-1.5 px-3 pt-3 overflow-x-auto">
                            {item.images.slice(0, 5).map((src, idx) => (
                              <img
                                key={`${item.id}-img-${idx}`}
                                src={src}
                                alt=""
                                className="w-14 h-14 object-cover rounded border border-gray-200 flex-shrink-0 bg-gray-50"
                                onError={(e) => {
                                  e.target.style.display = "none";
                                }}
                              />
                            ))}
                          </div>
                        )}

                        <div className="p-5 flex flex-col flex-grow">
                          <h4 className="font-display text-xl font-semibold text-gray-800 dark:text-white mb-2 group-hover:text-red-600 transition-colors">
                            {item.name}
                          </h4>
                          <p className="text-sm text-gray-500 dark:text-gray-400 mb-4 line-clamp-2 leading-relaxed flex-grow">
                            {item.description || "Chef-prepared Japanese favourite."}
                          </p>
                          <button
                            type="button"
                            onClick={() => handleAddToCart(item, category.id)}
                            className="relative z-10 mt-auto w-full shrink-0 bg-red-600 hover:bg-red-700 text-white px-4 py-3 rounded-lg font-semibold text-sm flex items-center justify-center gap-2 transition"
                          >
                            <span>Add to Cart</span>
                            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
                            </svg>
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </>
        )}
      </div>
    </section>
  );
});

export default MenuSection;
