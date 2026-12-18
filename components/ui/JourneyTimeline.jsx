import {
  ClipboardList,
  HeartPulse,
  Plane,
  Upload,
  Video,
} from "lucide-react";

const iconMap = {
  upload: Upload,
  video: Video,
  clipboard: ClipboardList,
  plane: Plane,
  "heart-pulse": HeartPulse,
};

function StepIcon({ name, size = 20, className = "" }) {
  const Icon = iconMap[name] ?? Upload;
  return <Icon aria-hidden="true" size={size} strokeWidth={1.5} className={className} />;
}

function StepCard({ step, align = "left" }) {
  const textAlign = align === "right" ? "text-right" : "text-left";

  return (
    <article
      className={`group relative overflow-hidden rounded-[2px] border border-brand-line bg-brand-paper p-6 transition-[border-color,background-color] duration-150 ease-out hover:border-brand-primary hover:bg-brand-white ${textAlign}`}
    >
      <div className={`relative z-1 flex items-center gap-3 ${align === "right" ? "justify-end" : ""}`}>
        <div className="flex size-10 shrink-0 items-center justify-center rounded-[2px] border border-brand-line bg-brand-white text-brand-primary transition-[border-color,background-color] duration-150 group-hover:border-brand-primary/40 group-hover:bg-brand-soft-blue">
          <StepIcon name={step.icon} />
        </div>
        <h3 className="text-lg font-bold leading-snug text-brand-ink">{step.title}</h3>
      </div>

      <p className={`relative z-1 mt-4 text-sm leading-6 text-brand-body ${align === "right" ? "ml-auto" : ""} max-w-md`}>
        {step.description}
      </p>
    </article>
  );
}

export default function JourneyTimeline({ steps }) {
  return (
    <>
      <ol className="relative mt-12 lg:hidden">
        <span aria-hidden="true" className="absolute bottom-6 left-[11px] top-3 w-px bg-brand-line" />

        {steps.map((step, index) => (
          <li key={step.title} className={`relative pl-12 ${index < steps.length - 1 ? "pb-10" : "pb-2"}`}>
            <span
              aria-hidden="true"
              className="absolute left-[11px] top-6 z-10 size-3.5 -translate-x-1/2 rounded-full border-2 border-brand-white bg-brand-primary"
            />
            <StepCard step={step} />
          </li>
        ))}
      </ol>

      <ol className="relative mx-auto mt-14 hidden max-w-5xl lg:block">
        <span
          aria-hidden="true"
          className="absolute bottom-8 left-1/2 top-8 w-px -translate-x-1/2 bg-brand-line"
        />

        {steps.map((step, index) => {
          const cardOnRight = index % 2 === 0;

          return (
            <li key={step.title} className="relative grid grid-cols-2 items-center gap-10 py-7">
              <span
                aria-hidden="true"
                className="absolute left-1/2 top-1/2 z-20 size-3.5 -translate-x-1/2 -translate-y-1/2 rounded-full border-[3px] border-brand-white bg-brand-primary"
              />

              {cardOnRight ? (
                <>
                  <div aria-hidden="true" />
                  <div className="pl-6">
                    <StepCard step={step} align="left" />
                  </div>
                </>
              ) : (
                <>
                  <div className="pr-6">
                    <StepCard step={step} align="right" />
                  </div>
                  <div aria-hidden="true" />
                </>
              )}
            </li>
          );
        })}
      </ol>
    </>
  );
}
