import Image from "next/image";
import { Clock3, Mail, MapPin } from "lucide-react";
import { footerContent } from "@/data/footer";
import { navigationItems } from "@/data/navigation";
import { ContactPhoneList } from "@/components/ui/ContactPhoneList";
import SocialLinks from "@/components/ui/SocialLinks";
import { clinicBranches, getMailtoUrl, getMapsSearchUrl, siteConfig } from "@/data/site";

const contactIconClassName = "mt-0.5 size-4 shrink-0 text-brand-primary";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="relative isolate overflow-hidden bg-brand-ink pb-24 text-white lg:pb-12">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_12%_0%,rgba(168,141,112,0.12),transparent_48%)]"
      />

      <div className="relative mx-auto max-w-[1280px] px-5 pt-12 sm:px-8 lg:px-12 lg:pt-20">
        <div className="grid gap-8 border-b border-white/10 pb-10 sm:gap-10 lg:grid-cols-12 lg:gap-10 lg:pb-16">
          <div className="lg:col-span-4">
            <a href="#home" className="inline-block shrink-0">
              <Image
                src="/assets/logo-plastic.png"
                alt={siteConfig.name}
                width={2172}
                height={724}
                className="h-auto w-[150px] brightness-0 invert sm:w-[184px]"
              />
            </a>
            <p className="mt-2.5 max-w-sm text-sm leading-6 text-white/72 sm:mt-4 sm:text-base sm:leading-7">
              {siteConfig.tagline}
            </p>
            <SocialLinks className="mt-3 lg:hidden" compact />
            <div className="mt-6 hidden lg:block">
              <p className="text-sm font-semibold text-white">Follow Us</p>
              <SocialLinks className="mt-3" />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-5 sm:gap-8 lg:col-span-8 lg:grid-cols-3 lg:gap-10">
            <nav aria-label="Footer navigation">
              <p className="text-sm font-semibold text-white">Explore</p>
              <ul className="mt-4 grid gap-y-2.5 sm:mt-5 sm:gap-y-3">
                {navigationItems.map((item) => (
                  <li key={item.href}>
                    <a
                      className="text-sm text-white/70 transition-colors duration-200 hover:text-white"
                      href={item.href}
                    >
                      {item.label}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>

            <div>
              <p className="text-sm font-semibold text-white">Contact</p>
              <ContactPhoneList
                className="mt-4 space-y-2.5 text-sm text-white/70 sm:mt-5 sm:space-y-3"
                linkClassName="transition-colors duration-200 hover:text-white"
                iconClassName={contactIconClassName}
                showIcons
              />
              <ul className="mt-3 space-y-3 text-sm text-white/70 sm:mt-4 sm:space-y-3.5">
                <li>
                  <a
                    className="inline-flex items-start gap-2.5 transition-colors duration-200 hover:text-white sm:gap-3"
                    href={getMailtoUrl()}
                  >
                    <Mail aria-hidden="true" className={contactIconClassName} strokeWidth={1.5} />
                    <span className="break-all">{siteConfig.email}</span>
                  </a>
                </li>
                <li className="inline-flex items-start gap-2.5 sm:gap-3">
                  <Clock3 aria-hidden="true" className={contactIconClassName} strokeWidth={1.5} />
                  <span>{siteConfig.workingHours}</span>
                </li>
              </ul>
            </div>

            <div className="col-span-2 lg:col-span-1">
              <p className="text-sm font-semibold text-white">Locations</p>
              <ul className="mt-4 space-y-3 text-sm text-white/70 sm:mt-5 sm:space-y-3.5">
                {clinicBranches.map((branch) => (
                  <li key={branch.id}>
                    <a
                      className="inline-flex items-start gap-2.5 leading-5 transition-colors duration-200 hover:text-white sm:gap-3 sm:leading-6"
                      href={getMapsSearchUrl(branch.mapsQuery)}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <MapPin aria-hidden="true" className={contactIconClassName} strokeWidth={1.5} />
                      <span>
                        <span className="text-white">{branch.city}</span>
                        <br />
                        {branch.place}, {branch.address}
                      </span>
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        <div className="flex flex-col gap-3 border-t border-white/10 pt-5 text-xs text-white/45 sm:flex-row sm:items-center sm:justify-between sm:gap-4 sm:pt-6">
          <p>
            © {currentYear} {siteConfig.name}. All rights reserved.
          </p>
          <div className="flex flex-wrap gap-x-5 gap-y-2">
            {footerContent.legalLinks.map((link) => (
              <a key={link.href} className="transition-colors duration-200 hover:text-white/75" href={link.href}>
                {link.label}
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
