'use client';
import { useEffect, useRef } from "react";
import TopBar from "./TopBar";
import Header from "./Header";

/** Fixed site chrome. Publishes its height as --site-chrome-h for page offsets and anchor scrolling. */
function SiteChrome() {
  const ref = useRef(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const setHeight = () => {
      const h = Math.round(el.getBoundingClientRect().height);
      document.documentElement.style.setProperty("--site-chrome-h", `${h}px`);
    };
    setHeight();
    const ro = new ResizeObserver(setHeight);
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  return (
    <div ref={ref} className="fixed inset-x-0 top-0 z-50">
      <TopBar />
      <Header />
    </div>
  );
}

export default SiteChrome;
