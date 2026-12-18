"use client";

import Image from "next/image";
import { useCallback, useEffect, useId, useRef, useState } from "react";

function ArrowLeft({ className = "" }) {
  return (
    <svg viewBox="0 0 10 14" fill="currentColor" aria-hidden="true" className={className}>
      <path d="M8.6 1.2a1 1 0 0 0-1.4-.1L1.3 6.3a1 1 0 0 0 0 1.4l5.9 5.2a1 1 0 1 0 1.3-1.5L3.5 7l5-4.4a1 1 0 0 0 .1-1.4Z" />
    </svg>
  );
}

function ArrowRight({ className = "" }) {
  return (
    <svg viewBox="0 0 10 14" fill="currentColor" aria-hidden="true" className={className}>
      <path d="M1.4 1.2a1 1 0 0 1 1.4-.1L8.7 6.3a1 1 0 0 1 0 1.4l-5.9 5.2a1 1 0 1 1-1.3-1.5L6.5 7l-5-4.4a1 1 0 0 1-.1-1.4Z" />
    </svg>
  );
}

export default function BeforeAfterSlider({ before, after, label }) {
  const [position, setPosition] = useState(50);
  const [isDragging, setIsDragging] = useState(false);
  const containerRef = useRef(null);
  const [containerWidth, setContainerWidth] = useState(0);
  const inputId = useId();
  const isRasterCaseStudy = /\.(png|jpe?g|webp)(\?|$)/i.test(after.src);

  const updateWidth = useCallback(() => {
    if (containerRef.current) {
      setContainerWidth(containerRef.current.offsetWidth);
    }
  }, []);

  useEffect(() => {
    updateWidth();
    const observer = new ResizeObserver(updateWidth);
    if (containerRef.current) observer.observe(containerRef.current);
    return () => observer.disconnect();
  }, [updateWidth]);

  useEffect(() => {
    if (!isDragging) return undefined;

    const endDrag = () => setIsDragging(false);
    window.addEventListener("pointerup", endDrag);
    window.addEventListener("pointercancel", endDrag);
    return () => {
      window.removeEventListener("pointerup", endDrag);
      window.removeEventListener("pointercancel", endDrag);
    };
  }, [isDragging]);

  return (
    <div
      ref={containerRef}
      className="relative aspect-[4/5] w-full overflow-hidden bg-brand-paper outline outline-1 -outline-offset-1 outline-white/10"
    >
      <Image
        src={after.src}
        alt={after.alt}
        fill
        sizes="(max-width: 640px) 88vw, 416px"
        unoptimized={isRasterCaseStudy}
        className="object-cover object-top"
        priority={false}
      />

      <div
        className="absolute inset-y-0 left-0 overflow-hidden"
        style={{ width: `${position}%` }}
        aria-hidden="true"
      >
        <div className="relative h-full" style={{ width: containerWidth || "100%" }}>
          <Image
            src={before.src}
            alt={before.alt}
            fill
            sizes="(max-width: 640px) 88vw, 416px"
            unoptimized={isRasterCaseStudy}
            className="object-cover object-top"
          />
        </div>
      </div>

      <div
        className="pointer-events-none absolute inset-y-0 z-10 -translate-x-1/2"
        style={{ left: `${position}%` }}
        aria-hidden="true"
      >
        <div className="absolute inset-y-0 left-1/2 w-0.5 -translate-x-1/2 bg-white shadow-[0_0_0_1px_rgba(0,0,0,0.08)]" />

        <div
          className={`absolute left-1/2 top-1/2 flex size-12 -translate-x-1/2 -translate-y-1/2 items-center justify-center gap-1 rounded-full border border-black/10 bg-white text-brand-ink shadow-[0_10px_28px_-12px_rgba(0,0,0,0.55),0_2px_8px_-2px_rgba(0,0,0,0.2)] transition-transform duration-150 ease-out motion-reduce:transition-none ${
            isDragging ? "scale-[0.96]" : "scale-100"
          }`}
        >
          <ArrowLeft className="size-2.5 shrink-0 translate-x-px opacity-80" />
          <ArrowRight className="size-2.5 shrink-0 -translate-x-px opacity-80" />
        </div>
      </div>

      <label
        htmlFor={inputId}
        className="absolute inset-0 z-20 cursor-ew-resize [-webkit-tap-highlight-color:transparent]"
        onPointerDown={() => setIsDragging(true)}
      >
        <span className="sr-only">Drag to compare before and after for {label}</span>
        <input
          id={inputId}
          type="range"
          min="0"
          max="100"
          value={position}
          onChange={(event) => setPosition(Number(event.target.value))}
          onFocus={() => setIsDragging(true)}
          onBlur={() => setIsDragging(false)}
          className="absolute inset-0 h-full w-full appearance-none bg-transparent opacity-0"
        />
      </label>
    </div>
  );
}
