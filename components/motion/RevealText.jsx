"use client";

import { useEffect, useRef } from "react";
import { prefersReducedMotion } from "@/lib/motion";

export default function RevealText({
  text,
  as: Comp = "h2",
  className = "",
  delay = 0,
}) {
  const ref = useRef(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (prefersReducedMotion()) {
      el.classList.add("is-revealed");
      return;
    }
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          el.classList.add("is-revealed");
          io.unobserve(el);
        }
      },
      { threshold: 0.35 }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  const words = String(text).split(" ");

  return (
    <Comp ref={ref} className={`reveal-text ${className}`} style={{ transitionDelay: `${delay}ms` }}>
      {words.map((w, i) => (
        <span key={`${w}-${i}`} className="reveal-word" style={{ transitionDelay: `${delay + i * 55}ms` }}>
          <span className="reveal-word-inner">{w}&nbsp;</span>
        </span>
      ))}
    </Comp>
  );
}
