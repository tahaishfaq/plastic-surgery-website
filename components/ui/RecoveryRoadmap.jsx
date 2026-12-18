import {
  CircleCheck,
  ClipboardList,
  HeartPulse,
  LampCeiling,
  MessagesSquare,
} from "lucide-react";

const iconMap = {
  consultation: MessagesSquare,
  planning: ClipboardList,
  procedure: LampCeiling,
  recovery: HeartPulse,
  results: CircleCheck,
};

function RoadmapStep({ step, isLast }) {
  const Icon = iconMap[step.icon] ?? MessagesSquare;

  return (
    <li className="relative flex gap-4 sm:gap-5">
      <div className="relative flex w-10 shrink-0 flex-col items-center">
        <span className="flex size-10 items-center justify-center rounded-[2px] border border-brand-line bg-brand-white text-brand-primary">
          <Icon aria-hidden="true" size={18} strokeWidth={1.5} />
        </span>
        {!isLast ? (
          <span
            aria-hidden="true"
            className="mt-2 w-px flex-1 bg-brand-line"
          />
        ) : null}
      </div>

      <article className={`min-w-0 flex-1 pb-8 ${isLast ? "pb-0" : ""}`}>
        <h3 className="pt-1.5 text-lg font-bold leading-snug text-brand-ink">{step.title}</h3>
        <p className="mt-2 max-w-md text-sm leading-6 text-brand-body">{step.description}</p>
      </article>
    </li>
  );
}

export default function RecoveryRoadmap({ steps }) {
  return (
    <ol className="relative" aria-label="Care pathway stages">
      {steps.map((step, index) => (
        <RoadmapStep key={step.id} step={step} isLast={index === steps.length - 1} />
      ))}
    </ol>
  );
}
