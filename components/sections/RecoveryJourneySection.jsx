import Image from "next/image";
import Button from "@/components/ui/Button";
import RecoveryRoadmap from "@/components/ui/RecoveryRoadmap";
import { recoveryJourneyContent } from "@/data/recoveryJourney";

export default function RecoveryJourneySection() {
  const { image } = recoveryJourneyContent;

  return (
    <section id="recovery-journey" className="scroll-mt-24 bg-brand-paper px-5 py-20 sm:px-8 lg:px-12 lg:py-28">
      <div className="mx-auto max-w-[1280px]">
        <div className="grid gap-10 border-b border-brand-line pb-10 lg:grid-cols-[minmax(0,1fr)_auto] lg:items-end lg:gap-16 lg:pb-12">
          <div className="max-w-2xl">
            <p className="text-xs font-bold uppercase tracking-[0.22em] text-brand-primary-hover">
              {recoveryJourneyContent.eyebrow}
            </p>
            <h2 className="mt-5 font-instrument text-4xl font-semibold leading-[1.02] tracking-[-0.04em] text-brand-ink sm:text-5xl lg:text-[3.25rem]">
              {recoveryJourneyContent.title}
            </h2>
            <p className="mt-5 max-w-xl text-base leading-7 text-brand-body sm:text-lg">
              {recoveryJourneyContent.description}
            </p>
          </div>

          <div className="shrink-0">
            <Button href={recoveryJourneyContent.cta.href}>
              {recoveryJourneyContent.cta.label}
            </Button>
          </div>
        </div>

        <div className="mt-10 grid gap-10 lg:mt-14 lg:grid-cols-[minmax(0,1.05fr)_minmax(0,0.95fr)] lg:items-start lg:gap-14 xl:gap-16">
          <RecoveryRoadmap steps={recoveryJourneyContent.steps} />

          <aside className="min-w-0 lg:sticky lg:top-28">
            <div className="relative aspect-[4/5] overflow-hidden rounded-[2px] border border-brand-line bg-brand-paper sm:aspect-[3/4]">
              <Image
                src={image.src}
                alt={image.alt}
                fill
                sizes="(max-width: 1024px) 100vw, 40vw"
                className="object-cover outline outline-1 -outline-offset-1 outline-black/10"
              />
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
}
