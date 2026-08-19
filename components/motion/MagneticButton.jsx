"use client";

import { forwardRef, useRef } from "react";
import { canUseMotionFX } from "@/lib/motion";

const MagneticButton = forwardRef(function MagneticButton(
  { children, className = "", as: Comp = "button", strength = 0.28, ...props },
  forwardedRef
) {
  const localRef = useRef(null);

  const setRefs = (node) => {
    localRef.current = node;
    if (typeof forwardedRef === "function") forwardedRef(node);
    else if (forwardedRef) forwardedRef.current = node;
  };

  const onMove = (e) => {
    const el = localRef.current;
    if (!el || !canUseMotionFX()) return;
    const r = el.getBoundingClientRect();
    const x = e.clientX - (r.left + r.width / 2);
    const y = e.clientY - (r.top + r.height / 2);
    el.style.transform = `translate3d(${x * strength}px, ${y * strength}px, 0)`;
  };

  const onLeave = () => {
    if (localRef.current) localRef.current.style.transform = "translate3d(0,0,0)";
  };

  return (
    <Comp
      ref={setRefs}
      className={`magnetic-btn ${className}`}
      onMouseMove={onMove}
      onMouseLeave={onLeave}
      {...props}
    >
      {children}
    </Comp>
  );
});

export default MagneticButton;
