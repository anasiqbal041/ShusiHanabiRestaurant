"use client";

import { useContext, useEffect } from "react";
import { Store } from "@/lib/store";
import Footer from "@/components/restaurant/Footer";
import SiteChrome from "@/components/restaurant/SiteChrome";
import ScrollToTop from "@/components/restaurant/ScrollToTop";
import CookieConsent from "@/components/restaurant/CookieConsent";
import MobileOrderBar from "@/components/restaurant/MobileOrderBar";
import PendingOrderWatcher from "@/components/restaurant/PendingOrderWatcher";
import MetaPixel from "@/components/analytics/MetaPixel";
import ToastContainers from "@/components/ToastContainer";

export default function Providers({ children }) {
  const { state } = useContext(Store);
  const { darkMode } = state;

  useEffect(() => {
    document.documentElement.classList.toggle("dark", Boolean(darkMode));
    const meta = document.querySelector('meta[name="theme-color"]');
    if (meta) meta.setAttribute("content", darkMode ? "#151210" : "#F5F0E8");
  }, [darkMode]);

  return (
    <div className="flex min-h-screen flex-col">
      <a href="#main-content" className="skip-link">
        Skip to content
      </a>
      <ToastContainers />
      <ScrollToTop />
      <SiteChrome />
      <main id="main-content" className="flex-1">
        {children}
      </main>
      <Footer />
      <MobileOrderBar />
      <PendingOrderWatcher />
      <CookieConsent />
      <MetaPixel />
    </div>
  );
}
