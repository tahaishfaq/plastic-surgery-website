import Button from "@/components/ui/Button";
import ProceduresSlider from "@/components/ui/ProceduresSlider";
import {
  homepageProcedureCards,
  homepageProceduresContent,
} from "@/data/featuredProcedures";

export default function FeaturedProceduresSection() {
  const { cta } = homepageProceduresContent;

  return (
    <section id="procedures" className="scroll-mt-24 bg-brand-white pb-4 pt-20 lg:pb-6 lg:pt-28">
      <div className="mx-auto max-w-[1280px] px-5 sm:px-8 lg:px-12">
        <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between lg:gap-16">
          <div className="max-w-2xl">
            <p className="text-xs font-bold uppercase tracking-[0.22em] text-brand-primary-hover">
              {homepageProceduresContent.eyebrow}
            </p>
            <h2 className="mt-5 max-w-xl font-instrument text-4xl font-semibold leading-[1.02] tracking-[-0.04em] text-brand-ink sm:text-5xl lg:text-[3.35rem]">
              {homepageProceduresContent.title}
            </h2>
            <p className="mt-5 max-w-xl text-base leading-7 text-brand-body sm:text-lg">
              {homepageProceduresContent.description}
            </p>
          </div>

          <div className="shrink-0">
            <Button href={cta.href} variant="soft">
              {cta.label}
            </Button>
          </div>
        </div>
      </div>

      <ProceduresSlider cards={homepageProcedureCards} />
    </section>
  );
}
