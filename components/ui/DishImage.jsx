"use client";

import { useEffect, useState } from "react";

/**
 * Dish photo with an ordered fallback chain (verified local photo → backend upload).
 * When every source fails, an elegant typographic placeholder is shown — we never
 * substitute another dish's photograph.
 */
export default function DishImage({
  name,
  sources = [],
  className = "",
  imgClassName = "",
  sizes,
  priority = false,
  blend = true,
}) {
  const list = sources.filter(Boolean);
  const key = list.join("|");
  const [index, setIndex] = useState(0);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    setIndex(0);
    setLoaded(false);
  }, [key]);

  const src = list[index];

  return (
    <div className={`relative overflow-hidden bg-[#F3EEE6] dark:bg-raised ${className}`}>
      {src ? (
        // eslint-disable-next-line @next/next/no-img-element
        <img
          key={src}
          ref={(el) => {
            // Prerendered images can finish loading before React attaches onLoad.
            if (el && !loaded && el.complete && el.naturalWidth > 0) setLoaded(true);
          }}
          src={src}
          alt={name}
          sizes={sizes}
          loading={priority ? "eager" : "lazy"}
          decoding="async"
          fetchPriority={priority ? "high" : "auto"}
          onLoad={() => setLoaded(true)}
          onError={() => {
            setLoaded(false);
            setIndex((i) => i + 1);
          }}
          className={`h-full w-full object-cover transition-[opacity,transform] duration-500 ${
            blend ? "blend-photo" : ""
          } ${loaded ? "opacity-100" : "opacity-0"} ${imgClassName}`}
        />
      ) : (
        <DishPlaceholder name={name} />
      )}
    </div>
  );
}

export function DishPlaceholder({ name, compact = false }) {
  return (
    <div
      className="absolute inset-0 flex flex-col items-center justify-center gap-2 bg-[#EFE8DC] text-center dark:bg-raised"
      role="img"
      aria-label={`${name} — photo coming soon`}
    >
      <svg viewBox="0 0 64 64" className={compact ? "h-6 w-6" : "h-10 w-10"} aria-hidden="true">
        <circle cx="32" cy="32" r="26" fill="none" stroke="#B91F2B" strokeWidth="1.5" opacity="0.55" />
        <circle cx="32" cy="32" r="20" fill="none" stroke="#C99A2E" strokeWidth="1" opacity="0.6" />
        <circle cx="32" cy="32" r="3" fill="#B91F2B" opacity="0.6" />
      </svg>
      {!compact && (
        <>
          <span className="font-jp text-lg leading-none text-fg/35" aria-hidden="true">
            花火
          </span>
          <span className="px-4 text-[11px] font-semibold uppercase tracking-[0.18em] text-muted">
            Photo coming soon
          </span>
        </>
      )}
    </div>
  );
}
