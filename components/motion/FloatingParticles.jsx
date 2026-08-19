"use client";

import { useEffect, useRef } from "react";
import { canUseMotionFX } from "@/lib/motion";

/** Lightweight canvas particles — desktop only, no Three.js. */
export default function FloatingParticles({ count = 28 }) {
  const ref = useRef(null);

  useEffect(() => {
    if (!canUseMotionFX()) return;
    const canvas = ref.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    let raf = 0;
    let w = 0;
    let h = 0;
    const mouse = { x: 0.5, y: 0.5 };
    const particles = Array.from({ length: count }, () => ({
      x: Math.random(),
      y: Math.random(),
      r: 0.6 + Math.random() * 1.6,
      s: 0.08 + Math.random() * 0.25,
      a: 0.12 + Math.random() * 0.28,
    }));

    const resize = () => {
      w = canvas.width = window.innerWidth;
      h = canvas.height = window.innerHeight;
    };

    const onMove = (e) => {
      mouse.x = e.clientX / window.innerWidth;
      mouse.y = e.clientY / window.innerHeight;
    };

    const draw = () => {
      ctx.clearRect(0, 0, w, h);
      for (const p of particles) {
        p.y -= p.s * 0.0015;
        if (p.y < -0.02) p.y = 1.02;
        const px = (p.x + (mouse.x - 0.5) * 0.04) * w;
        const py = (p.y + (mouse.y - 0.5) * 0.03) * h;
        ctx.beginPath();
        ctx.fillStyle = `rgba(212, 160, 23, ${p.a})`;
        ctx.arc(px, py, p.r, 0, Math.PI * 2);
        ctx.fill();
      }
      raf = requestAnimationFrame(draw);
    };

    resize();
    window.addEventListener("resize", resize);
    window.addEventListener("pointermove", onMove, { passive: true });
    raf = requestAnimationFrame(draw);

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", resize);
      window.removeEventListener("pointermove", onMove);
    };
  }, [count]);

  return <canvas ref={ref} className="floating-particles" aria-hidden="true" />;
}
