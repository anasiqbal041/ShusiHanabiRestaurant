'use client';
import { useRef } from "react";
import { canUseMotionFX } from "@/lib/motion";

function TiltCard({ children, className = "", max = 5 }) {
  const ref = useRef(null);

  const onMove = (e) => {
    const el = ref.current;
    if (!el || !canUseMotionFX()) return;

    const r = el.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width;
    const y = (e.clientY - r.top) / r.height;
    const rx = (0.5 - y) * max;
    const ry = (x - 0.5) * max;
    el.style.transform = `perspective(1100px) rotateX(${rx}deg) rotateY(${ry}deg) translateZ(10px) scale(1.015)`;
    el.style.setProperty("--tilt-x", `${x * 100}%`);
    el.style.setProperty("--tilt-y", `${y * 100}%`);
  };

  const onLeave = () => {
    if (!ref.current) return;
    ref.current.style.transform =
      "perspective(1100px) rotateX(0deg) rotateY(0deg) translateZ(0) scale(1)";
  };

  return (
    <div
      ref={ref}
      onMouseMove={onMove}
      onMouseLeave={onLeave}
      className={`tilt-3d ${className}`}
      data-cursor="view"
    >
      {children}
    </div>
  );
}

export { TiltCard };
export default TiltCard;
