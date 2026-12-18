"use client";

import { useEffect, useId, useState } from "react";
import Image from "next/image";
import { ChevronLeft, ChevronRight, Play, X } from "lucide-react";
import StarRating from "@/components/ui/StarRating";
import { getYouTubeThumbnail, resolveTestimonialImage } from "@/data/testimonials";

function TestimonialThumbnail({ slide }) {
  const [thumbnailSrc, setThumbnailSrc] = useState(() =>
    slide.videoId ? getYouTubeThumbnail(slide.videoId, "maxres") : resolveTestimonialImage(slide.thumbnail),
  );
  const isYouTubeThumbnail = thumbnailSrc.includes("ytimg.com") || thumbnailSrc.includes("youtube.com");

  return (
    <Image
      src={thumbnailSrc}
      alt={slide.thumbnailAlt}
      fill
      sizes="(max-width: 1024px) 100vw, 560px"
      unoptimized={isYouTubeThumbnail}
      {...(isYouTubeThumbnail ? {} : { quality: 95 })}
      className="object-cover outline outline-1 -outline-offset-1 outline-black/10"
      onError={() => {
        if (slide.videoId && thumbnailSrc.includes("maxresdefault")) {
          setThumbnailSrc(getYouTubeThumbnail(slide.videoId, "hq"));
        }
      }}
    />
  );
}

function TestimonialSlide({ slide, onPlay }) {
  const { review } = slide;

  return (
    <article className="grid gap-6 lg:grid-cols-[minmax(0,34rem)_minmax(0,1fr)] lg:items-end lg:gap-10">
      <div className="relative w-full max-w-[34rem] overflow-hidden rounded-[2px] border border-brand-line bg-brand-white">
        <div className="relative aspect-video overflow-hidden bg-brand-paper">
          <TestimonialThumbnail slide={slide} />

          <button
            type="button"
            className="absolute left-1/2 top-1/2 z-10 flex size-14 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border border-white/40 bg-brand-primary text-white shadow-[0_12px_32px_-12px_rgba(43,35,30,0.55)] transition-[background-color,transform] duration-150 ease-out hover:bg-brand-primary-hover active:scale-[0.96] focus-visible:outline focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-brand-primary motion-reduce:active:scale-100"
            aria-label={`Play video testimonial from ${review.name}`}
            onClick={() => onPlay(slide)}
          >
            <Play aria-hidden="true" size={22} fill="currentColor" className="translate-x-px" />
          </button>
        </div>
      </div>

      <div className="min-w-0 border-t border-brand-line pt-5 lg:border-t-0 lg:border-l lg:border-brand-line lg:pt-0 lg:pl-10">
        <div className="flex flex-wrap items-center gap-3">
          <StarRating count={review.rating} size={14} />
          <span className="text-[11px] font-bold uppercase tracking-[0.16em] text-brand-primary-hover">
            {review.source}
          </span>
        </div>

        <blockquote className="mt-4">
          <p className="font-instrument text-xl font-semibold leading-snug tracking-[-0.03em] text-brand-ink sm:text-2xl">
            &ldquo;{review.quote}&rdquo;
          </p>
        </blockquote>

        <div className="mt-5 flex items-center gap-3">
          <div className="relative size-11 shrink-0 overflow-hidden rounded-full border border-brand-line bg-brand-paper">
            <Image
              src={resolveTestimonialImage(review.avatar)}
              alt=""
              fill
              sizes="44px"
              className="object-cover"
            />
          </div>
          <div className="min-w-0">
            <p className="text-sm font-bold text-brand-ink">{review.name}</p>
            <p className="mt-0.5 text-xs font-bold uppercase tracking-[0.12em] text-brand-muted">
              {review.tag}
            </p>
          </div>
        </div>

        <button
          type="button"
          className="mt-6 inline-flex min-h-11 items-center gap-2 rounded-[2px] border border-brand-primary bg-transparent px-5 py-3 text-sm font-bold uppercase tracking-[0.12em] text-brand-ink transition-[color,border-color,background-color,transform] duration-150 ease-out hover:border-brand-primary-hover hover:text-brand-primary-hover active:scale-[0.96] focus-visible:outline focus-visible:outline-3 focus-visible:outline-offset-4 focus-visible:outline-brand-primary motion-reduce:active:scale-100"
          onClick={() => onPlay(slide)}
        >
          <Play aria-hidden="true" size={14} fill="currentColor" className="translate-x-px" />
          Watch video
        </button>
      </div>
    </article>
  );
}

export default function TestimonialVideoSlider({ slides }) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [activeVideo, setActiveVideo] = useState(null);
  const labelId = useId();
  const activeSlide = slides[activeIndex];

  const goToPrevious = () => {
    setActiveIndex((current) => (current - 1 + slides.length) % slides.length);
  };

  const goToNext = () => {
    setActiveIndex((current) => (current + 1) % slides.length);
  };

  useEffect(() => {
    if (!activeVideo) return undefined;

    const onKeyDown = (event) => {
      if (event.key === "Escape") setActiveVideo(null);
    };

    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [activeVideo]);

  if (!activeSlide) return null;

  return (
    <>
      <div className="mt-10 lg:mt-14">
        <div aria-live="polite" aria-atomic="true" aria-labelledby={labelId}>
          <p id={labelId} className="sr-only">
            Testimonial {activeIndex + 1} of {slides.length}
          </p>
          <TestimonialSlide key={activeSlide.id} slide={activeSlide} onPlay={setActiveVideo} />
        </div>

        <div className="mt-8 flex items-center gap-3 lg:mt-10">
          <button
            type="button"
            className="inline-flex size-11 items-center justify-center rounded-[2px] border border-brand-line bg-brand-white text-brand-ink transition-[color,border-color,transform] duration-150 ease-out hover:border-brand-primary hover:text-brand-primary active:scale-[0.96] focus-visible:outline focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-brand-primary motion-reduce:active:scale-100"
            aria-label="Previous testimonial"
            onClick={goToPrevious}
          >
            <ChevronLeft aria-hidden="true" size={18} />
          </button>
          <p className="min-w-16 text-xs font-bold uppercase tracking-[0.14em] text-brand-muted">
            {activeIndex + 1} / {slides.length}
          </p>
          <button
            type="button"
            className="inline-flex size-11 items-center justify-center rounded-[2px] border border-brand-line bg-brand-white text-brand-ink transition-[color,border-color,transform] duration-150 ease-out hover:border-brand-primary hover:text-brand-primary active:scale-[0.96] focus-visible:outline focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-brand-primary motion-reduce:active:scale-100"
            aria-label="Next testimonial"
            onClick={goToNext}
          >
            <ChevronRight aria-hidden="true" size={18} />
          </button>
        </div>
      </div>

      {activeVideo ? (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center overscroll-contain bg-brand-ink/85 p-5"
          role="dialog"
          aria-modal="true"
          aria-label="Patient video testimonial"
          onClick={() => setActiveVideo(null)}
        >
          <div className="relative w-full max-w-4xl" onClick={(event) => event.stopPropagation()}>
            <button
              type="button"
              className="absolute -top-2 right-0 inline-flex size-11 items-center justify-center rounded-full bg-white/10 text-white transition-colors duration-150 hover:bg-white/20 focus-visible:outline focus-visible:outline-3 focus-visible:outline-white"
              aria-label="Close video"
              onClick={() => setActiveVideo(null)}
            >
              <X aria-hidden="true" size={20} />
            </button>
            {activeVideo.embedUrl ? (
              <div className="relative aspect-video overflow-hidden rounded-[2px] bg-black">
                <iframe
                  src={`${activeVideo.embedUrl}?autoplay=1`}
                  title={`Video testimonial from ${activeVideo.review?.name || "patient"}`}
                  className="h-full w-full"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                  allowFullScreen
                />
              </div>
            ) : (
              <div className="rounded-[2px] border border-white/15 bg-brand-ink px-6 py-10 text-center text-white">
                <p className="text-sm font-bold uppercase tracking-[0.14em] text-brand-primary-hover">
                  Video testimonial
                </p>
                <p className="mt-4 text-base leading-7 text-white/80">
                  This patient video will be available here once approved for publication.
                </p>
              </div>
            )}
          </div>
        </div>
      ) : null}
    </>
  );
}
