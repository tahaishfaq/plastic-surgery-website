import JourneyGalleryChapters from "@/components/ui/JourneyGalleryChapters";
import { patientJourneyGalleryContent } from "@/data/patientJourneyGallery";

export default function PatientJourneyGallerySection() {
  const { eyebrow, title, description, steps } = patientJourneyGalleryContent;
  const headingId = "patient-journey-gallery-heading";

  return (
    <section
      id="patient-journey-gallery"
      aria-labelledby={headingId}
      className="scroll-mt-24 bg-brand-white px-5 py-20 sm:px-8 lg:px-12 lg:py-28"
    >
      <div className="mx-auto max-w-[1280px]">
        <header className="max-w-2xl border-b border-brand-line pb-10 lg:pb-12">
          {eyebrow ? (
            <p className="text-xs font-bold uppercase tracking-[0.22em] text-brand-primary-hover">
              {eyebrow}
            </p>
          ) : null}
          <h2
            id={headingId}
            className={`font-instrument text-4xl font-semibold leading-[1.02] tracking-[-0.04em] text-brand-ink sm:text-5xl lg:text-[3.25rem] ${
              eyebrow ? "mt-5" : ""
            }`}
          >
            {title}
          </h2>
          <p className="mt-5 max-w-xl text-base leading-7 text-brand-body sm:text-lg">
            {description}
          </p>
        </header>

        <div className="mt-10 lg:mt-14">
          <JourneyGalleryChapters steps={steps} />
        </div>
      </div>
    </section>
  );
}
