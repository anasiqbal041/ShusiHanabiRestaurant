import { useEffect } from "react";
import { useLocation } from "react-router-dom";

function ScrollToTop() {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo(0, 0);
    if (typeof window.__smoothScrollTo === "function") {
      window.__smoothScrollTo(0);
    }
  }, [pathname]);

  return null;
}

export default ScrollToTop;
