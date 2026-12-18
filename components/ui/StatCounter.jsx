"use client";

import { useEffect, useRef, useState } from "react";

function prefersReducedMotion() {
  if (typeof window === "undefined") return false;
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

function formatCount(value) {
  return new Intl.NumberFormat("en").format(value);
}

function easeOutCubic(t) {
  return 1 - (1 - t) ** 3;
}

export default function StatCounter({
  value,
  suffix = "",
  label,
  variant = "light",
  featured = false,
  className = "",
  duration = 1200,
}) {
  const isDark = variant === "dark";
  const target = typeof value === "number" ? value : Number.parseInt(String(value), 10) || 0;
  const staticSuffix =
    suffix || (typeof value === "string" && value.replace(/[\d,\s]/g, "")) || "";
  const [displayValue, setDisplayValue] = useState(0);
  const hasAnimatedRef = useRef(false);
  const ref = useRef(null);

  useEffect(() => {
    const node = ref.current;
    if (!node || hasAnimatedRef.current) return undefined;

    if (prefersReducedMotion()) {
      hasAnimatedRef.current = true;
      const frame = window.requestAnimationFrame(() => setDisplayValue(target));
      return () => window.cancelAnimationFrame(frame);
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting || hasAnimatedRef.current) return;
        hasAnimatedRef.current = true;
        observer.disconnect();

        const start = performance.now();
        const tick = (now) => {
          const progress = Math.min(1, (now - start) / duration);
          setDisplayValue(Math.round(easeOutCubic(progress) * target));
          if (progress < 1) {
            window.requestAnimationFrame(tick);
          }
        };

        window.requestAnimationFrame(tick);
      },
      { threshold: 0.35, rootMargin: "0px 0px -8% 0px" },
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, [duration, target]);

  return (
    <div
      ref={ref}
      className={["flex min-w-0 flex-col items-start text-left", className].join(" ")}
    >
      <p
        className={[
          "font-instrument font-semibold tracking-[-0.04em] tabular-nums",
          featured ? "text-6xl sm:text-7xl lg:text-[4.5rem]" : "text-5xl sm:text-6xl",
          isDark ? "text-white" : "text-brand-ink",
        ].join(" ")}
        aria-label={`${formatCount(target)}${staticSuffix} ${label}`}
      >
        <span aria-hidden="true">{formatCount(displayValue)}</span>
        {staticSuffix ? <span aria-hidden="true">{staticSuffix}</span> : null}
      </p>
      <div
        className={["mt-4 h-px bg-brand-primary", featured ? "w-20" : "w-14"].join(" ")}
        aria-hidden="true"
      />
      <p
        className={[
          "mt-4 text-sm font-medium leading-6 sm:text-base",
          isDark ? "text-white/70" : "text-brand-body",
        ].join(" ")}
      >
        {label}
      </p>
    </div>
  );
}
