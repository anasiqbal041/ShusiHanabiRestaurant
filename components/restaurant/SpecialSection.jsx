'use client';
import { useContext } from "react";
import { toast } from "react-toastify";
import { Store } from "@/lib/store";
import { formatMenuPrice, useMenu } from "@/lib/useMenu";
import TiltCard from "./TiltCard";

function SpecialSection() {
  const { dispatch } = useContext(Store);
  const { specials, loading } = useMenu();

  const handleAddToCart = (dish) => {
    dispatch({
      type: "CART_ADD",
      payload: {
        name: dish.name,
        price: dish.price,
        image: dish.image,
        categoryId: "special",
        itemId: String(dish.id),
        quantity: 1,
      },
    });
    toast.success(`${dish.name} added to cart`);
  };

  if (!loading && specials.length === 0) {
    return null;
  }

  return (
    <section
      id="special"
      className="py-12 sm:py-16 md:py-24 text-white relative overflow-hidden"
      style={{
        background:
          "linear-gradient(145deg, #1a1512 0%, #3b0a0f 45%, #1a1512 100%)",
      }}
    >
      <div
        className="absolute inset-0 opacity-20 pointer-events-none"
        style={{
          backgroundImage:
            "radial-gradient(circle at 20% 20%, rgba(212,160,23,0.35), transparent 40%), radial-gradient(circle at 80% 70%, rgba(193,18,31,0.4), transparent 45%)",
        }}
      />

      <div className="container mx-auto px-4 relative z-10">
        <div className="text-center mb-12 md:mb-16">
          <p className="text-brand-gold tracking-[0.25em] uppercase text-xs font-semibold mb-3">
            Tonight&apos;s Picks
          </p>
          <h2 className="font-display text-4xl sm:text-5xl md:text-6xl font-semibold mb-4">
            Chef <span className="text-brand-gold">Special</span>
          </h2>
          <p className="text-white/70 text-base md:text-lg max-w-2xl mx-auto">
            Signature rolls prepared fresh — add to cart and checkout in minutes.
          </p>
        </div>

        {loading ? (
          <div className="text-center text-white/60 py-10">Loading specials...</div>
        ) : (
          <div className="scene-3d grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8">
            {specials.map((dish) => (
              <TiltCard key={dish.id} max={10}>
                <div
                  id={`special-item-${dish.id}`}
                  className="special-3d group bg-[#241c18]/90 border border-white/10 overflow-hidden scroll-mt-20 rounded-[20px] shadow-[0_24px_50px_rgba(0,0,0,0.35)]"
                >
                  <div className="relative h-64 md:h-72 overflow-hidden bg-black/40">
                    <img
                      src={dish.image}
                      alt={dish.name}
                      loading="lazy"
                      className="img-pop w-full h-full object-cover"
                      onError={(e) => {
                        e.target.src =
                          "https://images.unsplash.com/photo-1579584425555-c3ce17fd4351?w=800";
                      }}
                    />
                    <div className="absolute top-4 left-4 bg-brand-crimson text-white px-3 py-1 text-xs font-semibold tracking-wide uppercase">
                      {dish.specialBadge || "Chef's Special"}
                    </div>
                  </div>
                  <div className="p-6">
                    <div className="flex items-start justify-between gap-3 mb-2">
                      <h3 className="font-display text-2xl font-semibold">{dish.name}</h3>
                      <div className="text-brand-gold font-semibold whitespace-nowrap">
                        {dish.priceLabel || formatMenuPrice(dish.price)}
                      </div>
                    </div>
                    <p className="text-white/65 text-sm mb-5 leading-relaxed">
                      {dish.description}
                    </p>
                    <button
                      type="button"
                    onClick={() => handleAddToCart(dish)}
                    data-cursor="order"
                    className="relative z-10 w-full bg-red-600 hover:bg-red-700 text-white px-6 py-3 font-semibold tracking-wide rounded-lg transition"
                    >
                      Add to Cart
                    </button>
                  </div>
                </div>
              </TiltCard>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}

export default SpecialSection;
