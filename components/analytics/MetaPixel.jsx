'use client';
import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";

const PIXEL_ID = process.env.NEXT_PUBLIC_META_PIXEL_ID || "";
const CONSENT_KEY = "sh_cookie_consent_v1";

function hasConsent() {
  try {
    return localStorage.getItem(CONSENT_KEY) === "accepted";
  } catch {
    return false;
  }
}

function loadPixel(id) {
  if (window.fbq) return;
  /* Standard Meta Pixel bootstrap */
  const n = (window.fbq = function (...args) {
    n.callMethod ? n.callMethod(...args) : n.queue.push(args);
  });
  if (!window._fbq) window._fbq = n;
  n.push = n;
  n.loaded = true;
  n.version = "2.0";
  n.queue = [];
  const s = document.createElement("script");
  s.async = true;
  s.src = "https://connect.facebook.net/en_US/fbevents.js";
  document.head.appendChild(s);
  window.fbq("init", id);
}

/**
 * Meta Pixel for ad attribution — loads ONLY when NEXT_PUBLIC_META_PIXEL_ID is set and the
 * visitor has accepted non-essential cookies (UK PECR). Fires PageView on each route change;
 * AddToCart / InitiateCheckout / Purchase are sent from lib/track.js.
 */
export default function MetaPixel() {
  const pathname = usePathname();
  const [enabled, setEnabled] = useState(false);

  useEffect(() => {
    if (!PIXEL_ID) return;
    const check = () => setEnabled(hasConsent());
    check();
    window.addEventListener("sh-cookie-consent", check);
    return () => window.removeEventListener("sh-cookie-consent", check);
  }, []);

  useEffect(() => {
    if (!enabled) return;
    loadPixel(PIXEL_ID);
    window.fbq("track", "PageView");
  }, [enabled, pathname]);

  return null;
}
