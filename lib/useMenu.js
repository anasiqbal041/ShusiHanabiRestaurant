"use client";

import { useCallback, useEffect, useState } from "react";
import api, { API_ORIGIN } from "./axios";

export function resolveMenuImage(src) {
  if (!src) return "";
  if (src.startsWith("http") || src.startsWith("data:")) return src;
  if (src.startsWith("/uploads") || src.startsWith("/images")) {
    return `${API_ORIGIN}${src}`;
  }
  if (src.startsWith("/")) return `${API_ORIGIN}${src}`;
  return `${API_ORIGIN}/${src}`;
}

export function formatMenuPrice(price) {
  if (typeof price === "string" && price.includes("£")) return price;
  const value =
    typeof price === "number"
      ? price
      : parseFloat(String(price).replace(/[£$,\s]/g, "")) || 0;
  return `£${value.toFixed(2)}`;
}

function mapItem(item) {
  const rawImages =
    Array.isArray(item.images) && item.images.length
      ? item.images
      : item.image
        ? [item.image]
        : [];
  const images = rawImages.map(resolveMenuImage).filter(Boolean);
  const main = resolveMenuImage(item.image) || images[0] || "/sushilogo.png";
  return {
    id: item.id || item._id,
    name: item.name,
    description: item.description || "",
    price: item.price,
    priceLabel: item.priceLabel || formatMenuPrice(item.price),
    image: main,
    images: images.length ? images : [main],
    isSpecial: Boolean(item.isSpecial),
    specialBadge: item.specialBadge || "Chef's Special",
    categoryId: item.categoryId || "",
  };
}

function mapMenuResponse(data) {
  const categories = (data.categories || [])
    .map((cat) => ({
      id: cat.id || cat.slug || String(cat._id),
      title: cat.title,
      items: (cat.items || []).map(mapItem),
    }))
    .filter((cat) => cat.items.length > 0);

  const specials = (data.specials || []).map(mapItem);
  return { categories, specials };
}

let sharedPromise = null;
let sharedData = null;
let sharedAt = 0;
const listeners = new Set();

function notify() {
  listeners.forEach((fn) => fn());
}

async function fetchSharedMenu(force = false) {
  const fresh = Date.now() - sharedAt < 5000;
  if (!force && sharedData && fresh) return sharedData;
  if (!force && sharedPromise) return sharedPromise;

  sharedPromise = api
    .get("/menu")
    .then(({ data }) => {
      if (!data?.success && !data?.categories) {
        throw new Error(data?.message || "Failed to load menu");
      }
      sharedData = mapMenuResponse(data);
      sharedAt = Date.now();
      notify();
      return sharedData;
    })
    .finally(() => {
      sharedPromise = null;
    });

  return sharedPromise;
}

export function useMenu(pollMs = 20000) {
  const [menuCategories, setMenuCategories] = useState(
    sharedData?.categories || []
  );
  const [specials, setSpecials] = useState(sharedData?.specials || []);
  const [loading, setLoading] = useState(!sharedData);
  const [error, setError] = useState("");

  const apply = useCallback((mapped) => {
    setMenuCategories(mapped.categories);
    setSpecials(mapped.specials);
  }, []);

  const loadMenu = useCallback(
    async (silent = false) => {
      if (!silent) {
        setLoading(true);
        setError("");
      }
      try {
        const mapped = await fetchSharedMenu(!silent);
        apply(mapped);
        setError("");
      } catch (err) {
        console.error("Menu fetch error:", err);
        if (!silent) {
          setError(
            err.message === "Network Error"
              ? "Cannot reach server. Please try again shortly."
              : "Unable to load menu right now. Please try again shortly."
          );
        }
      } finally {
        if (!silent) setLoading(false);
      }
    },
    [apply]
  );

  useEffect(() => {
    const onShared = () => {
      if (sharedData) apply(sharedData);
    };
    listeners.add(onShared);
    loadMenu(false);

    const onFocus = () => loadMenu(true);
    window.addEventListener("focus", onFocus);
    const id = setInterval(() => loadMenu(true), pollMs);

    return () => {
      listeners.delete(onShared);
      window.removeEventListener("focus", onFocus);
      clearInterval(id);
    };
  }, [loadMenu, pollMs, apply]);

  return { menuCategories, specials, loading, error, reload: loadMenu };
}
