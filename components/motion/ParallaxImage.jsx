"use client";

import { useRef } from "react";
import { canUseMotionFX } from "@/lib/motion";

/** Subtle mouse parallax / tilt for hero & story images (±5deg). */
export default function ParallaxImage({
  src,
  alt,
  className = "",
  imgClassName = "",
  max = 5,
  scale = 1.04,
  priority = false,
}) {
  const wrapRef = useRef(null);
  const imgRef = useRef(null);

  const onMove = (e) => {
    if (!canUseMotionFX()) return;
    const wrap = wrapRef.current;
    const img = imgRef.current;
    if (!wrap || !img) return;
    const r = wrap.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width - 0.5;
    const y = (e.clientY - r.top) / r.height - 0.5;
    wrap.style.transform = `perspective(1000px) rotateX(${(-y * max).toFixed(2)}deg) rotateY(${(x * max).toFixed(2)}deg)`;
    img.style.transform = `translate3d(${x * 10}px, ${y * 10}px, 0) scale(${scale})`;
  };

  const onLeave = () => {
    if (wrapRef.current) wrapRef.current.style.transform = "perspective(1000px) rotateX(0) rotateY(0)";
    if (imgRef.current) imgRef.current.style.transform = "translate3d(0,0,0) scale(1)";
  };

  return (
    <div
      ref={wrapRef}
      className={`parallax-image ${className}`}
      onMouseMove={onMove}
      onMouseLeave={onLeave}
      data-cursor-image
      data-cursor="view"
    >
      <img
        ref={imgRef}
        src={src}
        alt={alt}
        className={`parallax-image-media ${imgClassName}`}
        loading={priority ? "eager" : "lazy"}
        decoding="async"
      />
    </div>
  );
}
