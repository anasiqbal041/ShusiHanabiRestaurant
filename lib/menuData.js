/**
 * Menu API → UI mapping. Server-safe (no "use client") so it can run at build time
 * for prerendering and in the browser for live updates.
 */
import { verifiedDishImage } from "./menuImages";
import menuFallback from "./menuFallback.json";

// Never fall back to localhost: if the env var is missing at build time (e.g. on the
// hosting provider), the live site would call the visitor's own machine and fail.
const DEFAULT_API_ORIGIN = "https://sushihanabibackend-production.up.railway.app";

export const API_ORIGIN = (
  process.env.NEXT_PUBLIC_API_URL ||
  process.env.NEXT_PUBLIC_SERVER_ADDRESS ||
  DEFAULT_API_ORIGIN
)
  .replace(/\/$/, "")
  .replace(/\/api$/, "");

export function resolveMenuImage(src) {
  if (!src) return "";
  if (src.startsWith("http") || src.startsWith("data:")) return src;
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

/** Backend photos for an item. Legacy `/images/...` seed paths are skipped: they 404 on the
 *  API host and were cross-assigned between different dishes. */
function backendImages(item) {
  const raw = [item.image, ...(Array.isArray(item.images) ? item.images : [])].filter(Boolean);
  return [...new Set(raw.filter((src) => !String(src).startsWith("/images/")).map(resolveMenuImage))];
}

function mapItem(item, sharedUrls) {
  const verified = verifiedDishImage(item.name);
  const remote = backendImages(item).filter((url) => !sharedUrls.has(url));
  // Verified self-hosted photo first (fast, correct, survives backend redeploys),
  // then any backend upload as a fallback. Empty list → designed placeholder.
  const images = [...new Set([verified, ...remote].filter(Boolean))];
  return {
    id: item.id || item._id,
    name: item.name,
    description: item.description || "",
    price: item.price,
    priceLabel: item.priceLabel || formatMenuPrice(item.price),
    image: images[0] || "",
    images,
    isSpecial: Boolean(item.isSpecial),
    specialBadge: item.specialBadge || "Chef's Special",
    categoryId: item.categoryId || "",
  };
}

/** URLs attached to more than one distinct dish — never show one photo for two dishes. */
function findSharedUrls(categories) {
  const owners = new Map();
  for (const cat of categories) {
    for (const item of cat.items || []) {
      const id = String(item.id || item._id || item.name);
      for (const url of backendImages(item)) {
        if (!owners.has(url)) owners.set(url, new Set());
        owners.get(url).add(id);
      }
    }
  }
  return new Set([...owners].filter(([, ids]) => ids.size > 1).map(([url]) => url));
}

export function mapMenuResponse(data) {
  const rawCategories = data?.categories || [];
  const sharedUrls = findSharedUrls(rawCategories);
  const categories = rawCategories
    .map((cat) => ({
      id: cat.id || cat.slug || String(cat._id),
      title: cat.title,
      items: (cat.items || []).map((item) => mapItem(item, sharedUrls)),
    }))
    .filter((cat) => cat.items.length > 0);

  const specials = (data?.specials || []).map((item) => mapItem(item, sharedUrls));
  return { categories, specials };
}

/** Build-time fetch used to prerender the menu. Falls back to the verified menu snapshot
 *  if the API is temporarily unreachable during a build, so static HTML never ships empty. */
export async function fetchMenuForBuild() {
  try {
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), 20000);
    // Static export: fetched once per build; browsers then refresh it live via useMenu().
    const res = await fetch(`${API_ORIGIN}/api/menu`, { signal: controller.signal, cache: "force-cache" });
    clearTimeout(timer);
    if (res.ok) {
      const data = await res.json();
      if (data?.success || data?.categories) {
        const mapped = mapMenuResponse(data);
        if (mapped.categories.length) return mapped;
      }
    }
  } catch {
    // Fall through to verified build snapshot below.
  }
  const fallback = mapMenuResponse(menuFallback);
  return fallback.categories.length ? fallback : null;
}
