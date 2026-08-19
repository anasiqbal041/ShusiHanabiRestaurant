'use client';
import { useEffect, useRef } from "react";
import TopBar from "./TopBar";
import Header from "./Header";

function SiteChrome() {
  const ref = useRef(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const setHeight = () => {
      // floor (not ceil) — ceil was leaving a 1px light gap under the chrome
      const h = Math.floor(el.getBoundingClientRect().height);
      document.documentElement.style.setProperty("--site-chrome-h", `${h}px`);
    };

    setHeight();
    const ro = new ResizeObserver(setHeight);
    ro.observe(el);
    window.addEventListener("resize", setHeight);
    return () => {
      ro.disconnect();
      window.removeEventListener("resize", setHeight);
    };
  }, []);

  return (
    <div
      ref={ref}
      className="fixed top-0 left-0 right-0 z-50 bg-[#1a1512]"
    >
      <TopBar />
      <Header />
      {/* Covers any sub-pixel hairline under the chrome */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 -bottom-1 h-2 bg-[#1a1512]" />
    </div>
  );
}

export default SiteChrome;
