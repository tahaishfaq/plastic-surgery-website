import Image from "next/image";
import Link from "next/link";
import { doctors } from "@/data/doctors";

const cardImageClass = {
  "nadiya-tariq": "origin-top scale-[1.5] object-top",
  "mufassar-nishat-rana": "object-[center_22%]",
  "muhammad-aamir-adnan": "object-top",
  "rasheed-ullah-khan-khattak": "object-[center_18%]",
};

export default function OurDoctorsSection() {
  return (
    <section id="our-doctors" aria-labelledby="our-doctors-heading" className="scroll-mt-24 bg-brand-white py-20 lg:py-28">
      <div className="mx-auto max-w-[1280px] px-5 sm:px-8 lg:px-12">
        <div className="flex flex-col gap-8 sm:flex-row sm:items-end sm:justify-between sm:gap-12">
          <div className="max-w-2xl">
            <p className="text-xs font-bold uppercase tracking-[0.22em] text-brand-primary-hover">Clinical team</p>
            <h2
              id="our-doctors-heading"
              className="mt-5 font-instrument text-4xl font-semibold leading-[1.02] tracking-[-0.04em] text-brand-ink sm:text-5xl lg:text-[3.25rem]"
            >
              Our Doctors
            </h2>
            <p className="mt-5 max-w-xl text-base leading-7 text-brand-body sm:text-lg">
              Consultant plastic surgeons at the Islamabad, Lahore, and Multan branches, with anesthesia support for
              surgical care.
            </p>
          </div>

          <Link
            href="/doctors"
            className="inline-flex min-h-11 shrink-0 items-center self-start rounded-[2px] border border-brand-primary px-5 py-3 text-sm font-bold uppercase tracking-[0.12em] text-brand-ink transition-[color,border-color,transform] duration-150 ease-out hover:border-brand-primary-hover hover:text-brand-primary-hover active:scale-[0.96] focus-visible:outline focus-visible:outline-3 focus-visible:outline-offset-4 focus-visible:outline-brand-primary motion-reduce:active:scale-100 sm:self-auto"
          >
            Meet the team
          </Link>
        </div>

        <ul className="mt-12 grid grid-cols-1 gap-5 sm:grid-cols-2 sm:gap-6 lg:mt-16 lg:grid-cols-4">
          {doctors.map((doctor) => (
            <li key={doctor.id} className="min-w-0">
              <Link
                href={`/doctors#${doctor.id}`}
                className="flex h-full min-w-0 flex-col overflow-hidden rounded-[2px] border border-brand-line bg-brand-white transition-colors duration-150 hover:border-brand-primary focus-visible:outline focus-visible:outline-3 focus-visible:outline-offset-4 focus-visible:outline-brand-primary"
              >
                <div className="relative aspect-[4/5] overflow-hidden bg-brand-paper">
                  <Image
                    src={doctor.image.src}
                    alt={doctor.image.alt}
                    fill
                    sizes="(max-width: 639px) calc(100vw - 40px), (max-width: 1023px) 46vw, 22vw"
                    className={[
                      "object-cover outline outline-1 -outline-offset-1 outline-black/10",
                      cardImageClass[doctor.id] || doctor.image.className || "object-center",
                    ].join(" ")}
                  />
                </div>

                <div className="flex flex-1 flex-col p-4 sm:p-5">
                  <h3 className="font-instrument text-xl font-semibold leading-tight tracking-[-0.03em] text-brand-ink">
                    {doctor.name}
                  </h3>
                  <div className="mt-3 flex flex-col gap-1.5">
                    <p className="text-[11px] font-bold uppercase leading-4 tracking-[0.14em] text-brand-primary-hover">
                      {doctor.role}
                    </p>
                    {doctor.credentials ? (
                      <p className="text-sm leading-5 text-brand-muted">{doctor.credentials}</p>
                    ) : null}
                    {doctor.branchLabel ? (
                      <p className="text-sm leading-5 text-brand-body">{doctor.branchLabel}</p>
                    ) : null}
                    {doctor.focus ? <p className="text-sm leading-5 text-brand-body">{doctor.focus}</p> : null}
                    {!doctor.branchLabel && !doctor.focus && doctor.bio ? (
                      <p className="text-sm leading-5 text-brand-body">{doctor.bio}</p>
                    ) : null}
                  </div>
                </div>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
