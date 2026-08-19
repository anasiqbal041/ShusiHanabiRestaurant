"use client";

import { useContext, useEffect } from "react";
import { Store } from "@/lib/store";
import RestaurantFooter from "@/components/restaurant/Footer";
import SmoothScroll from "@/components/restaurant/SmoothScroll";
import SiteChrome from "@/components/restaurant/SiteChrome";
import ScrollToTop from "@/components/restaurant/ScrollToTop";
import CookieConsent from "@/components/restaurant/CookieConsent";
import ToastContainers from "@/components/ToastContainer";
import PageTransition from "@/components/motion/PageTransition";

export default function Providers({ children }) {
  const { state } = useContext(Store);
  const { darkMode } = state;

  useEffect(() => {
    if (darkMode) {
      document.body.classList.add("dark");
      document.documentElement.classList.add("dark");
      document.body.style.backgroundColor = "#111827";
      document.body.style.color = "#f3f4f6";
    } else {
      document.body.classList.remove("dark");
      document.documentElement.classList.remove("dark");
      document.body.style.backgroundColor = "#f4efe8";
      document.body.style.color = "#1a1512";
    }
  }, [darkMode]);

  return (
    <div className={`page-shell ${darkMode ? "dark" : ""}`}>
      <a href="#main-content" className="skip-link">
        Skip to content
      </a>
      <ToastContainers />
      <ScrollToTop />
      <SmoothScroll />
      <SiteChrome />
      <main id="main-content">
        <PageTransition>{children}</PageTransition>
      </main>
      <RestaurantFooter />
      <CookieConsent />
    </div>
  );
}
