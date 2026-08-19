'use client';
import { useEffect } from "react";
import { usePathname } from "next/navigation";

function ScrollToTop() {
  const pathname = usePathname();

  useEffect(() => {
    window.scrollTo(0, 0);
    if (typeof window.__smoothScrollTo === "function") {
      window.__smoothScrollTo(0);
    }
  }, [pathname]);

  return null;
}

export default ScrollToTop;
