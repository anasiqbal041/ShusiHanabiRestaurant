"use client";

import { useCallback, useEffect, useState } from "react";
import api from "./axios";
import { mapMenuResponse, formatMenuPrice, resolveMenuImage } from "./menuData";

// Re-exported for existing imports.
export { formatMenuPrice, resolveMenuImage };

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
  if (sharedPromise) return sharedPromise;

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

/**
 * Live menu from the backend API.
 * @param {number} pollMs   background refresh interval
 * @param {object} initial  menu prerendered at build time (shown instantly, then refreshed)
 */
export function useMenu(pollMs = 60000, initial = null) {
  if (!sharedData && initial?.categories?.length) {
    sharedData = initial; // sharedAt stays 0 → treated as stale, refreshed on mount
  }
  const [menuCategories, setMenuCategories] = useState(sharedData?.categories || []);
  const [specials, setSpecials] = useState(sharedData?.specials || []);
  const [loading, setLoading] = useState(!sharedData);
  const [error, setError] = useState("");

  const apply = useCallback((mapped) => {
    setMenuCategories(mapped.categories);
    setSpecials(mapped.specials);
  }, []);

  const loadMenu = useCallback(
    async (silent = false) => {
      // With data already on screen, refreshes are always silent: never replace a
      // visible menu with a spinner or an error.
      const quiet = silent || Boolean(sharedData);
      if (!quiet) {
        setLoading(true);
        setError("");
      }
      try {
        const mapped = await fetchSharedMenu(!silent);
        apply(mapped);
        setError("");
      } catch (err) {
        console.error("Menu fetch error:", err);
        if (!quiet) {
          setError(
            err.message === "Network Error"
              ? "We couldn't reach our kitchen's menu just now. Please try again in a moment."
              : "Our menu is temporarily unavailable. Please try again shortly."
          );
        }
      } finally {
        setLoading(false);
      }
    },
    [apply]
  );

  useEffect(() => {
    const onShared = () => {
      if (sharedData) apply(sharedData);
    };
    listeners.add(onShared);
    loadMenu(Date.now() - sharedAt < 5000);

    const onFocus = () => loadMenu(true);
    window.addEventListener("focus", onFocus);
    const id = setInterval(() => {
      if (document.visibilityState === "visible") loadMenu(true);
    }, pollMs);

    return () => {
      listeners.delete(onShared);
      window.removeEventListener("focus", onFocus);
      clearInterval(id);
    };
  }, [loadMenu, pollMs, apply]);

  return { menuCategories, specials, loading, error, reload: loadMenu };
}
