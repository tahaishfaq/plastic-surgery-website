import Image from "next/image";

function ChapterMedia({ step, priority = false }) {
  return (
    <div className="relative aspect-[4/3] w-full overflow-hidden rounded-[2px] border border-brand-line bg-brand-paper sm:aspect-[3/2]">
      <Image
        src={step.src}
        alt={step.alt}
        width={step.width}
        height={step.height}
        priority={priority}
        className="h-full w-full object-cover outline outline-1 -outline-offset-1 outline-black/10"
        sizes="(max-width: 1023px) 100vw, 55vw"
      />
    </div>
  );
}

function ChapterCopy({ step, headingId, index, pullToMedia = false }) {
  const stepNumber = String(index + 1).padStart(2, "0");

  return (
    <div
      className={`flex min-w-0 max-w-md flex-col justify-center ${
        pullToMedia ? "lg:ms-auto" : ""
      }`}
    >
      <p className="text-xs font-bold uppercase tracking-[0.18em] text-brand-primary-hover">
        <span className="sr-only">Step </span>
        {stepNumber}
      </p>
      <span aria-hidden="true" className="mt-3 mb-5 block h-px w-10 bg-brand-primary" />
      <h3
        id={headingId}
        className="font-instrument text-2xl font-semibold leading-[1.1] tracking-[-0.03em] text-brand-ink sm:text-[1.85rem]"
      >
        {step.title}
      </h3>
      <p className="mt-3 text-sm leading-7 text-brand-body sm:mt-4 sm:text-base sm:leading-7">
        {step.description}
      </p>
    </div>
  );
}

function JourneyChapter({ step, index }) {
  const headingId = `journey-gallery-${step.id}`;
  const textOnLeft = index % 2 === 1;

  const media = (
    <div className="min-w-0">
      <ChapterMedia step={step} priority={index === 0} />
    </div>
  );

  const copy = (
    <div className="min-w-0">
      <ChapterCopy
        step={step}
        headingId={headingId}
        index={index}
        pullToMedia={textOnLeft}
      />
    </div>
  );

  return (
    <article
      aria-labelledby={headingId}
      className="py-12 first:pt-0 last:pb-0 lg:py-16"
    >
      <div className="grid min-w-0 items-center gap-8 lg:grid-cols-2 lg:gap-14 xl:gap-16">
        {textOnLeft ? (
          <>
            {copy}
            {media}
          </>
        ) : (
          <>
            {media}
            {copy}
          </>
        )}
      </div>
    </article>
  );
}

export default function JourneyGalleryChapters({ steps }) {
  return (
    <div
      className="divide-y divide-brand-line"
      role="list"
      aria-label="Patient journey gallery stages"
    >
      {steps.map((step, index) => (
        <div key={step.id} role="listitem">
          <JourneyChapter step={step} index={index} />
        </div>
      ))}
    </div>
  );
}
