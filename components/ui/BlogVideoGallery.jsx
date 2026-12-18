"use client";

import { ExternalLink } from "lucide-react";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";

function InstagramIcon({ className = "size-5" }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className={className}>
      <path d="M7.75 2h8.5A5.75 5.75 0 0 1 22 7.75v8.5A5.75 5.75 0 0 1 16.25 22h-8.5A5.75 5.75 0 0 1 2 16.25v-8.5A5.75 5.75 0 0 1 7.75 2Zm0 1.5A4.25 4.25 0 0 0 3.5 7.75v8.5A4.25 4.25 0 0 0 7.75 20.5h8.5a4.25 4.25 0 0 0 4.25-4.25v-8.5A4.25 4.25 0 0 0 16.25 3.5h-8.5Zm8.75 2.25a1 1 0 1 1 0 2 1 1 0 0 1 0-2ZM12 7a5 5 0 1 1 0 10 5 5 0 0 1 0-10Zm0 1.5a3.5 3.5 0 1 0 0 7 3.5 3.5 0 0 0 0-7Z" />
    </svg>
  );
}

function InstagramReelSlide({ video }) {
  return (
    <div className="mx-auto w-full max-w-[328px]">
      {video.label ? (
        <p className="mb-3 text-center text-xs font-bold uppercase tracking-[0.14em] text-brand-primary-hover">
          {video.label}
        </p>
      ) : null}

      <a
        href={video.watchUrl}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={`${video.title || "Instagram reel"}. Opens Instagram in a new tab.`}
        className="group flex aspect-[9/16] flex-col overflow-hidden rounded-[2px] border border-brand-line bg-brand-ink text-white transition-[border-color,transform] duration-150 ease-out hover:border-brand-primary active:scale-[0.99] focus-visible:outline focus-visible:outline-3 focus-visible:outline-offset-4 focus-visible:outline-brand-primary motion-reduce:active:scale-100"
      >
        <div className="relative flex flex-1 flex-col items-center justify-center bg-[radial-gradient(ellipse_at_30%_20%,rgba(168,141,112,0.28),transparent_55%),linear-gradient(160deg,#2B231E_0%,#3D322B_100%)] px-6 text-center">
          <span className="inline-flex size-14 items-center justify-center rounded-full border border-white/20 bg-white/10 text-white transition-colors duration-150 group-hover:bg-brand-primary">
            <InstagramIcon className="size-6" />
          </span>
          <p className="mt-5 max-w-[16ch] font-instrument text-xl font-semibold leading-snug tracking-[-0.03em]">
            {video.title || "Watch on Instagram"}
          </p>
          <p className="mt-3 max-w-[22ch] text-sm leading-6 text-white/70">
            Opens the clinic reel on Instagram.
          </p>
        </div>

        <div className="flex min-h-12 items-center justify-between gap-3 border-t border-white/10 bg-black/25 px-4 py-3">
          <span className="text-xs font-bold uppercase tracking-[0.14em] text-brand-primary-hover">
            Watch reel
          </span>
          <ExternalLink aria-hidden="true" size={14} className="text-white/70" />
        </div>
      </a>
    </div>
  );
}

function YouTubeSlide({ video }) {
  return (
    <div className="mx-auto w-full max-w-[560px]">
      {video.label ? (
        <p className="mb-3 text-center text-xs font-bold uppercase tracking-[0.14em] text-brand-primary-hover">
          {video.label}
        </p>
      ) : null}
      <div className="overflow-hidden rounded-[2px] border border-brand-line bg-black">
        <div className="relative aspect-video">
          <iframe
            src={video.embedUrl}
            title={video.title}
            className="absolute inset-0 h-full w-full"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
            allowFullScreen
            loading="lazy"
            referrerPolicy="strict-origin-when-cross-origin"
          />
        </div>
      </div>
    </div>
  );
}

export default function BlogVideoGallery({ videos = [] }) {
  if (!videos.length) return null;

  const hasInstagram = videos.some((video) => video.provider === "instagram");

  return (
    <section
      aria-label={hasInstagram ? "Related Instagram reels" : "Related videos"}
      className="mt-8 w-full border-y border-brand-line bg-brand-paper py-8 sm:mt-10 sm:py-10"
    >
      <div className="mx-auto mb-6 max-w-[1280px] px-5 sm:px-8 lg:px-12">
        <p className="text-xs font-bold uppercase tracking-[0.22em] text-brand-primary-hover">Watch the series</p>
        <h2 className="mt-3 font-instrument text-3xl font-semibold tracking-[-0.04em] text-brand-ink sm:text-4xl">
          {hasInstagram ? "Instagram reels" : "Related videos"}
        </h2>
      </div>

      <Carousel
        opts={{
          align: "start",
          loop: false,
          dragFree: true,
          containScroll: "trimSnaps",
        }}
        className="relative mx-auto w-full max-w-[1280px] px-5 sm:px-8 lg:px-12"
      >
        <CarouselContent className="-ml-4 sm:-ml-5">
          {videos.map((video) => (
            <CarouselItem
              key={video.watchUrl || video.embedUrl || video.title}
              className="basis-[86%] pl-4 sm:basis-[48%] sm:pl-5 lg:basis-[32%]"
            >
              {video.provider === "instagram" ? (
                <InstagramReelSlide video={video} />
              ) : (
                <YouTubeSlide video={video} />
              )}
            </CarouselItem>
          ))}
        </CarouselContent>
        <CarouselPrevious className="hidden sm:inline-flex" />
        <CarouselNext className="hidden sm:inline-flex" />
      </Carousel>
    </section>
  );
}
