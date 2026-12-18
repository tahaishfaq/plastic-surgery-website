import HomepageBranchMap from "@/components/sections/HomepageBranchMap";
import { branchesShowcaseContent } from "@/data/branches";

export default function LocationMapSection() {
  return (
    <section id="locations" className="scroll-mt-24 bg-brand-paper">
      <div className="mx-auto max-w-[1280px] px-5 pt-20 sm:px-8 lg:px-12 lg:pt-28">
        <div className="max-w-2xl">
          <p className="text-xs font-bold uppercase tracking-[0.22em] text-brand-primary-hover">
            {branchesShowcaseContent.eyebrow}
          </p>
          <h2 className="mt-5 font-instrument text-4xl font-semibold leading-[1.02] tracking-[-0.04em] text-brand-ink sm:text-5xl lg:text-[3.25rem]">
            {branchesShowcaseContent.title}
          </h2>
          <p className="mt-5 text-base leading-7 text-brand-body sm:text-lg">
            {branchesShowcaseContent.description}
          </p>
        </div>
      </div>

      <HomepageBranchMap />
    </section>
  );
}
