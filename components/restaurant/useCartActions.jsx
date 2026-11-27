'use client';
import { useCallback, useContext, useMemo } from "react";
import Link from "next/link";
import { toast } from "react-toastify";
import { Store, cartItemKey } from "@/lib/store";
import { unitPrice } from "@/lib/cart";
import { trackAddToCart } from "@/lib/track";

/** Shared add / increment / decrement logic for menu cards (keeps cart keys identical to the existing store). */
export function useCartActions() {
  const { state, dispatch } = useContext(Store);
  const cart = state.cart;

  const quantities = useMemo(() => {
    const map = new Map();
    for (const line of cart) map.set(cartItemKey(line), line.quantity);
    return map;
  }, [cart]);

  const lineFor = useCallback(
    (item, categoryId) => ({
      name: item.name,
      price: item.price,
      image: item.image,
      categoryId,
      itemId: String(item.id),
    }),
    []
  );

  const qtyOf = useCallback(
    (item, categoryId) => quantities.get(cartItemKey(lineFor(item, categoryId))) || 0,
    [quantities, lineFor]
  );

  const add = useCallback(
    (item, categoryId) => {
      const line = lineFor(item, categoryId);
      dispatch({ type: "CART_ADD", payload: { ...line, quantity: 1 } });
      trackAddToCart(line, unitPrice(item.price));
      toast.success(
        <span className="flex w-full items-center justify-between gap-3">
          <span>
            <strong className="font-semibold">{item.name}</strong> added
          </span>
          <Link href="/cart/" className="whitespace-nowrap font-semibold text-gold underline-offset-2 hover:underline">
            View basket
          </Link>
        </span>,
        { toastId: `add-${line.categoryId}-${line.itemId}` }
      );
    },
    [dispatch, lineFor]
  );

  const setQty = useCallback(
    (item, categoryId, quantity) => {
      const key = cartItemKey(lineFor(item, categoryId));
      if (quantity <= 0) dispatch({ type: "CART_REMOVE", payload: key });
      else dispatch({ type: "CART_UPDATE_QTY", payload: { key, quantity } });
    },
    [dispatch, lineFor]
  );

  return { qtyOf, add, setQty };
}
