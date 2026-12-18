"use client";

import { useEffect, useState } from "react";
import { InstagramEmbed } from "react-social-media-embed";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";

function processInstagramEmbeds() {
  if (typeof window === "undefined") return;
  window.instgrm?.Embeds?.process?.();
}

function InstagramReelSlide({ video }) {
  useEffect(() => {
    const timer = window.setTimeout(processInstagramEmbeds, 300);
    return () => window.clearTimeout(timer);
  }, [video.watchUrl]);

  return (
    <div className="mx-auto w-full max-w-[328px]">
      {video.label ? (
        <p className="mb-3 text-center text-xs font-bold uppercase tracking-[0.14em] text-brand-primary-hover">
          {video.label}
        </p>
      ) : null}
      <div className="min-h-[480px] overflow-hidden rounded-[2px] border border-brand-line bg-brand-white">
        <InstagramEmbed url={video.watchUrl} width="100%" />
      </div>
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
  const [emblaApi, setEmblaApi] = useState(null);

  useEffect(() => {
    if (!videos.length) return undefined;

    const timers = [200, 800, 1600].map((delay) => window.setTimeout(processInstagramEmbeds, delay));
    return () => timers.forEach((timer) => window.clearTimeout(timer));
  }, [videos]);

  useEffect(() => {
    if (!emblaApi) return undefined;

    const handleSelect = () => {
      window.setTimeout(processInstagramEmbeds, 150);
    };

    emblaApi.on("select", handleSelect);
    emblaApi.on("reInit", handleSelect);

    return () => {
      emblaApi.off("select", handleSelect);
      emblaApi.off("reInit", handleSelect);
    };
  }, [emblaApi]);

  if (!videos.length) return null;

  return (
    <section
      aria-label="Related Instagram reels"
      className="mt-8 w-full border-y border-brand-line bg-brand-paper py-8 sm:mt-10 sm:py-10"
    >
      <div className="mx-auto mb-6 max-w-[1280px] px-5 sm:px-8 lg:px-12">
        <p className="text-xs font-bold uppercase tracking-[0.22em] text-brand-primary-hover">Watch the series</p>
        <h2 className="mt-3 font-instrument text-3xl font-semibold tracking-[-0.04em] text-brand-ink sm:text-4xl">
          Instagram reels
        </h2>
      </div>

      <Carousel
        setApi={setEmblaApi}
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
