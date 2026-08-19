import { useRef } from "react";

function TiltCard({ children, className = "", max = 12 }) {
  const ref = useRef(null);

  const onMove = (e) => {
    const el = ref.current;
    if (!el || window.matchMedia("(pointer: coarse)").matches) return;
    const r = el.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width;
    const y = (e.clientY - r.top) / r.height;
    const rx = (0.5 - y) * max;
    const ry = (x - 0.5) * max;
    el.style.transform = `perspective(1100px) rotateX(${rx}deg) rotateY(${ry}deg) translateZ(12px)`;
  };

  const onLeave = () => {
    if (ref.current) {
      ref.current.style.transform =
        "perspective(1100px) rotateX(0deg) rotateY(0deg) translateZ(0)";
    }
  };

  return (
    <div
      ref={ref}
      onMouseMove={onMove}
      onMouseLeave={onLeave}
      className={`tilt-3d ${className}`}
    >
      {children}
    </div>
  );
}

export { TiltCard };
export default TiltCard;
