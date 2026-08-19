import React, { useContext, useEffect } from "react";
import RestaurantFooter from "../Components/Restaurant/Footer";
import SmoothScroll from "../Components/Restaurant/SmoothScroll";
import SiteChrome from "../Components/Restaurant/SiteChrome";
import ScrollToTop from "../Components/Restaurant/ScrollToTop";
import CookieConsent from "../Components/Restaurant/CookieConsent";
import { Store } from "../Utils/Store";

function Base({ children }) {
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
      <ScrollToTop />
      <SmoothScroll />
      <SiteChrome />
      <main id="main-content">{children}</main>
      <RestaurantFooter />
      <CookieConsent />
    </div>
  );
}

export default Base;
