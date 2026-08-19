'use client';
import { useEffect } from "react";

function SmoothScroll() {
  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const coarse = window.matchMedia("(pointer: coarse)").matches;
    if (reduce || coarse) return;

    let current = window.scrollY;
    let target = window.scrollY;
    let rafId = 0;
    let running = false;

    const maxScroll = () =>
      Math.max(0, document.documentElement.scrollHeight - window.innerHeight);

    const tick = () => {
      current += (target - current) * 0.085;
      if (Math.abs(target - current) < 0.35) {
        current = target;
        window.scrollTo(0, current);
        running = false;
        return;
      }
      window.scrollTo(0, current);
      rafId = requestAnimationFrame(tick);
    };

    const start = () => {
      if (running) return;
      running = true;
      rafId = requestAnimationFrame(tick);
    };

    const onWheel = (e) => {
      const native = e.target.closest(
        "textarea, select, [data-native-scroll], .overflow-y-auto, .overflow-auto, .overflow-x-auto"
      );
      if (native) {
        const canY = native.scrollHeight > native.clientHeight + 4;
        const canX = native.scrollWidth > native.clientWidth + 4;
        if (canX && !canY) {
          e.preventDefault();
          native.scrollLeft += e.deltaY + e.deltaX;
          return;
        }
        if (canY || canX) return;
      }

      e.preventDefault();
      let dy = e.deltaY;
      if (e.deltaMode === 1) dy *= 18;
      if (e.deltaMode === 2) dy *= window.innerHeight;
      target = Math.max(0, Math.min(maxScroll(), target + dy * 0.95));
      start();
    };

    const onScroll = () => {
      if (running) return;
      current = window.scrollY;
      target = window.scrollY;
    };

    window.__smoothScrollTo = (top = 0) => {
      target = Math.max(0, Math.min(maxScroll(), top));
      current = window.scrollY;
      start();
    };

    window.addEventListener("wheel", onWheel, { passive: false });
    window.addEventListener("scroll", onScroll, { passive: true });

    return () => {
      window.removeEventListener("wheel", onWheel);
      window.removeEventListener("scroll", onScroll);
      cancelAnimationFrame(rafId);
      delete window.__smoothScrollTo;
    };
  }, []);

  return null;
}

export default SmoothScroll;
