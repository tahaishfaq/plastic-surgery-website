import StatCounter from "@/components/ui/StatCounter";
import { statisticsContent } from "@/data/statistics";

export default function StatisticsSection() {
  return (
    <section
      id="clinic-overview"
      className="scroll-mt-24 bg-brand-ink px-5 py-20 text-white sm:px-8 lg:px-12 lg:py-28"
    >
      <div className="mx-auto max-w-[1280px]">
        <header className="max-w-2xl border-b border-white/10 pb-10 lg:pb-12">
          <p className="text-xs font-bold uppercase tracking-[0.22em] text-brand-primary-hover">
            {statisticsContent.eyebrow}
          </p>
          <h2 className="mt-5 font-instrument text-4xl font-semibold leading-[1.02] tracking-[-0.04em] sm:text-5xl lg:text-[3.25rem]">
            {statisticsContent.title}
          </h2>
          <p className="mt-5 max-w-xl text-base leading-7 text-white/72 sm:text-lg">
            {statisticsContent.description}
          </p>
        </header>

        <div className="mt-10 grid gap-8 sm:grid-cols-3 sm:gap-0 lg:mt-14">
          {statisticsContent.stats.map((stat, index) => (
            <div
              key={stat.id}
              className={`min-w-0 sm:px-6 sm:first:pl-0 sm:last:pr-0 lg:px-8 ${
                index > 0 ? "border-t border-white/10 pt-8 sm:border-l sm:border-t-0 sm:pt-0" : ""
              }`}
            >
              <StatCounter
                value={stat.value}
                suffix={stat.suffix}
                label={stat.label}
                variant="dark"
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
