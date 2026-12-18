import Image from "next/image";
import SiteShell from "@/components/layout/SiteShell";
import PageHero from "@/components/ui/PageHero";
import Button from "@/components/ui/Button";
import { aboutPageContent } from "@/data/about";

export const metadata = {
  title: "About Us | Rahman Plastic Surgery",
  description:
    "Learn about Rahman Plastic Surgery, one of Pakistan's largest plastic surgery teams offering cosmetic, reconstructive, and international patient VIP services.",
};

function SectionEyebrow({ children }) {
  return (
    <p className="text-xs font-bold uppercase tracking-[0.22em] text-brand-primary-hover">
      {children}
    </p>
  );
}

function AboutList({ items, tone = "light" }) {
  const isDark = tone === "dark";

  return (
    <ul
      className={`mt-8 max-w-3xl space-y-0 border-t ${
        isDark ? "border-white/10" : "border-brand-line"
      }`}
    >
      {items.map((item) => (
        <li
          key={item}
          className={`flex gap-4 border-b py-4 text-base leading-7 first:pt-5 last:border-b-0 sm:py-5 ${
            isDark ? "border-white/10 text-white/85" : "border-brand-line text-brand-body"
          }`}
        >
          <span
            className="mt-2.5 size-1.5 shrink-0 rounded-full bg-brand-primary"
            aria-hidden="true"
          />
          <span className="min-w-0">{item}</span>
        </li>
      ))}
    </ul>
  );
}

export default function AboutPage() {
  const {
    hero,
    intro,
    procedures,
    approach,
    international,
    whyChoose,
    closing,
    vision,
    mission,
    tagline,
    cta,
  } = aboutPageContent;

  return (
    <SiteShell>
      <PageHero
        eyebrow={hero.eyebrow}
        title={hero.title}
        description={hero.description}
        className="border-b border-brand-line bg-brand-white px-5 py-20 sm:px-8 lg:px-12 lg:py-28"
      />

      <section className="bg-brand-paper px-5 py-20 sm:px-8 lg:px-12 lg:py-28">
        <div className="mx-auto max-w-[1280px]">
          <div className="max-w-3xl border-b border-brand-line pb-10 lg:pb-12">
            <SectionEyebrow>{intro.eyebrow}</SectionEyebrow>
            <div className="mt-8 space-y-5">
              {intro.paragraphs.map((paragraph) => (
                <p key={paragraph} className="text-base leading-7 text-brand-body sm:text-lg sm:leading-8">
                  {paragraph}
                </p>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="bg-brand-white px-5 py-20 sm:px-8 lg:px-12 lg:py-28">
        <div className="mx-auto max-w-[1280px]">
          <div className="max-w-3xl">
            <SectionEyebrow>{procedures.eyebrow}</SectionEyebrow>
            <h2 className="mt-5 font-instrument text-3xl font-semibold leading-[1.05] tracking-[-0.03em] text-brand-ink sm:text-4xl lg:text-[2.75rem]">
              {procedures.heading}
            </h2>
            <p className="mt-5 text-base leading-7 text-brand-body sm:text-lg">{procedures.intro}</p>
          </div>
          <AboutList items={procedures.items} />
        </div>
      </section>

      <section className="bg-brand-paper px-5 py-20 sm:px-8 lg:px-12 lg:py-28">
        <div className="mx-auto grid max-w-[1280px] gap-10 lg:grid-cols-2 lg:items-center lg:gap-16 xl:gap-20">
          <div className="min-w-0 max-w-xl">
            <SectionEyebrow>{approach.eyebrow}</SectionEyebrow>
            <h2 className="mt-5 font-instrument text-3xl font-semibold leading-[1.05] tracking-[-0.03em] text-brand-ink sm:text-4xl lg:text-[2.75rem]">
              {approach.heading}
            </h2>
            <p className="mt-5 text-base leading-7 text-brand-body sm:text-lg">{approach.body}</p>
          </div>

          <div className="relative aspect-[4/3] min-w-0 overflow-hidden rounded-[2px] border border-brand-line bg-brand-white">
            <Image
              src={approach.image.src}
              alt={approach.image.alt}
              fill
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="object-cover outline outline-1 -outline-offset-1 outline-black/10"
            />
          </div>
        </div>
      </section>

      <section className="bg-brand-white px-5 py-20 sm:px-8 lg:px-12 lg:py-28">
        <div className="mx-auto max-w-[1280px]">
          <div className="max-w-3xl">
            <SectionEyebrow>{international.eyebrow}</SectionEyebrow>
            <h2 className="mt-5 font-instrument text-3xl font-semibold leading-[1.05] tracking-[-0.03em] text-brand-ink sm:text-4xl lg:text-[2.75rem]">
              {international.heading}
            </h2>
            <p className="mt-5 text-base leading-7 text-brand-body sm:text-lg">{international.intro}</p>
          </div>
          <AboutList items={international.items} />
          <p className="mt-8 max-w-3xl border-t border-brand-line pt-8 text-base leading-7 text-brand-body sm:text-lg">
            {international.closing}
          </p>
        </div>
      </section>

      <section className="bg-brand-ink px-5 py-20 text-white sm:px-8 lg:px-12 lg:py-28">
        <div className="mx-auto max-w-[1280px]">
          <div className="max-w-3xl border-b border-white/10 pb-10 lg:pb-12">
            <SectionEyebrow>{whyChoose.eyebrow}</SectionEyebrow>
            <h2 className="mt-5 font-instrument text-3xl font-semibold leading-[1.05] tracking-[-0.03em] sm:text-4xl lg:text-[2.75rem]">
              {whyChoose.heading}
            </h2>
          </div>
          <AboutList items={whyChoose.items} tone="dark" />
        </div>
      </section>

      <section className="bg-brand-paper px-5 py-20 sm:px-8 lg:px-12 lg:py-28">
        <div className="mx-auto max-w-[1280px]">
          <p className="max-w-3xl text-base leading-7 text-brand-body sm:text-lg sm:leading-8">{closing}</p>

          <div className="mt-14 grid gap-10 border-t border-brand-line pt-14 lg:mt-16 lg:grid-cols-2 lg:gap-16 lg:pt-16">
            <div className="min-w-0">
              <SectionEyebrow>{vision.eyebrow}</SectionEyebrow>
              <h2 className="mt-5 font-instrument text-3xl font-semibold leading-[1.05] tracking-[-0.03em] text-brand-ink sm:text-4xl">
                {vision.heading}
              </h2>
              <p className="mt-5 text-base leading-7 text-brand-body sm:text-lg">{vision.body}</p>
            </div>
            <div className="min-w-0 border-t border-brand-line pt-10 lg:border-t-0 lg:border-l lg:pt-0 lg:pl-16">
              <SectionEyebrow>{mission.eyebrow}</SectionEyebrow>
              <h2 className="mt-5 font-instrument text-3xl font-semibold leading-[1.05] tracking-[-0.03em] text-brand-ink sm:text-4xl">
                {mission.heading}
              </h2>
              <p className="mt-5 text-base leading-7 text-brand-body sm:text-lg">{mission.body}</p>
            </div>
          </div>

          <blockquote className="mt-14 max-w-3xl border-t border-brand-line pt-14 lg:mt-16 lg:pt-16">
            <span aria-hidden="true" className="mb-5 block h-px w-10 bg-brand-primary" />
            <p className="font-instrument text-2xl font-semibold leading-snug tracking-[-0.03em] text-brand-ink sm:text-3xl">
              &ldquo;{tagline}&rdquo;
            </p>
          </blockquote>

          <div className="mt-10">
            <Button href={cta.href}>{cta.label}</Button>
          </div>
        </div>
      </section>
    </SiteShell>
  );
}
