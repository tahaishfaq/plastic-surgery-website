"use client";

import { useId, useMemo, useState } from "react";
import { ArrowRight } from "lucide-react";
import BeforeAfterSlider from "@/components/ui/BeforeAfterSlider";
import Button from "@/components/ui/Button";
import {
  beforeAfterCategories,
  beforeAfterContent,
  beforeAfterGallery,
} from "@/data/beforeAfter";

export default function BeforeAfterGallerySection() {
  const [activeCategory, setActiveCategory] = useState(beforeAfterCategories[0].id);
  const tablistId = useId();
  const panelId = `${tablistId}-panel`;

  const activeItem = useMemo(() => {
    return (
      beforeAfterGallery.find((item) => item.category === activeCategory) ?? beforeAfterGallery[0]
    );
  }, [activeCategory]);

  const activeCategoryLabel =
    beforeAfterCategories.find((category) => category.id === activeCategory)?.label ?? "";

  return (
    <section id="before-after" className="scroll-mt-24 bg-brand-ink px-5 py-20 text-white sm:px-8 lg:px-12 lg:py-28">
      <div className="mx-auto max-w-[1280px]">
        <div className="flex flex-col gap-8 border-b border-white/10 pb-10 lg:flex-row lg:items-end lg:justify-between lg:gap-16 lg:pb-12">
          <div className="max-w-2xl">
            <p className="text-xs font-bold uppercase tracking-[0.22em] text-brand-primary-hover">
              {beforeAfterContent.eyebrow}
            </p>
            <h2 className="mt-5 font-instrument text-4xl font-semibold leading-[1.02] tracking-[-0.04em] sm:text-5xl lg:text-[3.25rem]">
              {beforeAfterContent.title}
            </h2>
            <p className="mt-5 max-w-xl text-base leading-7 text-white/72 sm:text-lg">
              {beforeAfterContent.description}
            </p>
          </div>

          <div className="shrink-0">
            <Button href={beforeAfterContent.cta.href} className="ps-5 pe-3.5">
              {beforeAfterContent.cta.label}
              <ArrowRight aria-hidden="true" size={16} strokeWidth={2} />
            </Button>
          </div>
        </div>

        <div className="mt-10 grid gap-8 lg:mt-14 lg:grid-cols-[minmax(0,13rem)_minmax(0,1fr)] lg:items-start lg:gap-12 xl:grid-cols-[minmax(0,15rem)_minmax(0,1fr)] xl:gap-16">
          <div
            id={tablistId}
            className="flex snap-x snap-mandatory gap-2 overflow-x-auto overscroll-x-contain pb-1 [-ms-overflow-style:none] [scrollbar-width:none] lg:flex-col lg:gap-1 lg:overflow-visible lg:pb-0 [&::-webkit-scrollbar]:hidden"
            role="tablist"
            aria-label="Before and after categories"
          >
            {beforeAfterCategories.map((category) => {
              const isActive = category.id === activeCategory;
              const tabId = `${tablistId}-${category.id}`;

              return (
                <button
                  key={category.id}
                  id={tabId}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  aria-controls={panelId}
                  tabIndex={isActive ? 0 : -1}
                  className={`min-h-11 shrink-0 snap-start rounded-[2px] border px-4 py-2.5 text-left text-xs font-bold uppercase tracking-[0.14em] transition-[color,background-color,border-color] duration-150 ease-out active:scale-[0.96] focus-visible:outline focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-brand-primary motion-reduce:active:scale-100 sm:text-[13px] lg:w-full lg:rounded-none lg:border-y-0 lg:border-l-2 lg:border-r-0 lg:px-4 lg:py-3.5 ${
                    isActive
                      ? "border-brand-primary/50 bg-white/[0.08] text-brand-primary-hover lg:border-l-brand-primary"
                      : "border-white/10 text-white/65 hover:border-white/20 hover:bg-white/[0.04] hover:text-white lg:border-l-transparent lg:hover:border-l-white/20"
                  }`}
                  onClick={() => setActiveCategory(category.id)}
                  onKeyDown={(event) => {
                    const horizontal = event.key === "ArrowRight" || event.key === "ArrowLeft";
                    const vertical = event.key === "ArrowDown" || event.key === "ArrowUp";
                    const jump = event.key === "Home" || event.key === "End";

                    if (!horizontal && !vertical && !jump) return;

                    event.preventDefault();
                    const currentIndex = beforeAfterCategories.findIndex((item) => item.id === activeCategory);
                    let nextIndex = currentIndex;

                    if (event.key === "ArrowDown" || event.key === "ArrowRight") {
                      nextIndex = (currentIndex + 1) % beforeAfterCategories.length;
                    } else if (event.key === "ArrowUp" || event.key === "ArrowLeft") {
                      nextIndex = (currentIndex - 1 + beforeAfterCategories.length) % beforeAfterCategories.length;
                    } else if (event.key === "Home") {
                      nextIndex = 0;
                    } else if (event.key === "End") {
                      nextIndex = beforeAfterCategories.length - 1;
                    }

                    setActiveCategory(beforeAfterCategories[nextIndex].id);
                    const nextTab = document.getElementById(`${tablistId}-${beforeAfterCategories[nextIndex].id}`);
                    nextTab?.focus();
                  }}
                >
                  {category.label}
                </button>
              );
            })}
          </div>

          {activeItem ? (
            <div
              id={panelId}
              role="tabpanel"
              aria-labelledby={`${tablistId}-${activeCategory}`}
              className="grid min-w-0 gap-6 sm:gap-8 lg:grid-cols-[minmax(0,26rem)_minmax(0,1fr)] lg:items-end lg:gap-10"
            >
              <div className="w-full max-w-[22rem] overflow-hidden rounded-[2px] border border-white/12 bg-brand-ink sm:max-w-[24rem] lg:max-w-none">
                <BeforeAfterSlider
                  key={activeItem.id}
                  before={activeItem.before}
                  after={activeItem.after}
                  label={activeItem.title}
                />
              </div>

              <div className="min-w-0 border-t border-white/10 pt-5 lg:border-t-0 lg:border-l lg:border-white/10 lg:pt-0 lg:pl-10">
                <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-brand-primary-hover">
                  {activeCategoryLabel}
                  <span className="mx-2 text-white/25" aria-hidden="true">
                    ·
                  </span>
                  Before / After
                </p>
                <h3 className="mt-3 font-instrument text-xl font-semibold leading-snug tracking-[-0.03em] text-white sm:text-2xl">
                  {activeItem.title}
                </h3>
                <p className="mt-3 max-w-md text-sm leading-6 text-white/68 sm:text-[15px] sm:leading-7">
                  {activeItem.description}
                </p>
                {activeItem.provisional ? (
                  <p className="mt-3 text-xs leading-5 text-white/45">
                    Illustrative frames only. Approved patient photography will replace these assets.
                  </p>
                ) : null}
                <p className="mt-5 text-xs leading-5 text-white/45">Drag the slider to compare.</p>
              </div>
            </div>
          ) : null}
        </div>
      </div>
    </section>
  );
}
