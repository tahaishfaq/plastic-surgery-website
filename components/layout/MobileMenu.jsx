"use client";

import { useCallback, useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ChevronDown, Phone, X } from "lucide-react";
import { navigationItems } from "@/data/navigation";
import { getTelUrl, getWhatsAppUrl, siteConfig } from "@/data/site";
import Button from "@/components/ui/Button";
import WhatsAppIcon from "@/components/ui/WhatsAppIcon";

export default function MobileMenu({ isOpen, onClose }) {
  const [expandedServices, setExpandedServices] = useState(false);

  const handleClose = useCallback(() => {
    setExpandedServices(false);
    onClose();
  }, [onClose]);

  useEffect(() => {
    if (!isOpen) return undefined;

    const originalOverflow = document.body.style.overflow;
    const closeOnEscape = (event) => {
      if (event.key === "Escape") handleClose();
    };

    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", closeOnEscape);

    return () => {
      document.body.style.overflow = originalOverflow;
      window.removeEventListener("keydown", closeOnEscape);
    };
  }, [isOpen, handleClose]);

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex flex-col bg-brand-paper text-brand-ink xl:hidden"
      role="dialog"
      aria-modal="true"
      aria-label="Mobile navigation"
    >
      <div className="border-b border-brand-line bg-brand-white">
        <div className="flex h-[70px] items-center justify-between px-5 sm:px-8">
          <Link
            className="inline-flex shrink-0 items-center"
            href="/"
            aria-label="Rahman Plastic Surgery home"
            onClick={handleClose}
          >
            <Image
              src="/assets/logo-plastic.png"
              alt="Rahman Plastic Surgery"
              width={2172}
              height={724}
              className="h-auto w-[166px] sm:w-[190px]"
            />
          </Link>
          <button
            className="inline-flex size-11 items-center justify-center rounded-full text-brand-ink transition-colors hover:text-brand-primary-hover"
            type="button"
            aria-label="Close menu"
            onClick={handleClose}
          >
            <X aria-hidden="true" size={22} />
          </button>
        </div>
      </div>

      <div className="flex min-h-0 flex-1 flex-col px-5 sm:px-8">
        <nav className="min-h-0 flex-1 overflow-y-auto py-8" aria-label="Mobile navigation">
          <p className="text-xs font-bold uppercase tracking-[0.22em] text-brand-primary-hover">Menu</p>
          <ul className="mt-6">
            {navigationItems.map((item) => (
              <li key={item.label} className="border-b border-brand-line">
                {item.hasSubmenu ? (
                  <>
                    <button
                      type="button"
                      className="flex min-h-14 w-full items-center justify-between py-4 text-left font-instrument text-[1.75rem] font-semibold tracking-[-0.04em] text-brand-ink transition-colors hover:text-brand-primary-hover"
                      aria-expanded={expandedServices}
                      onClick={() => setExpandedServices((open) => !open)}
                    >
                      {item.label}
                      <ChevronDown
                        aria-hidden="true"
                        size={20}
                        className={`shrink-0 text-brand-muted transition-transform ${expandedServices ? "rotate-180" : ""}`}
                      />
                    </button>
                    {expandedServices ? (
                      <ul className="mb-4 ml-1 border-l border-brand-primary/40 pl-5">
                        {item.submenu.map((subItem) => (
                          <li key={subItem.href}>
                            <Link
                              className="flex min-h-11 items-center text-sm font-bold uppercase tracking-[0.14em] text-brand-body transition-colors hover:text-brand-ink"
                              href={subItem.href}
                              onClick={handleClose}
                            >
                              {subItem.label}
                            </Link>
                          </li>
                        ))}
                      </ul>
                    ) : null}
                  </>
                ) : (
                  <Link
                    className="flex min-h-14 items-center py-4 font-instrument text-[1.75rem] font-semibold tracking-[-0.04em] text-brand-ink transition-colors hover:text-brand-primary-hover"
                    href={item.href}
                    onClick={handleClose}
                  >
                    {item.label}
                  </Link>
                )}
              </li>
            ))}
          </ul>
        </nav>

        <div className="shrink-0 border-t border-brand-line bg-brand-paper pb-[max(1.5rem,env(safe-area-inset-bottom))] pt-5">
          <a
            className="inline-flex min-h-11 items-center gap-2 text-sm text-brand-body transition-colors hover:text-brand-ink"
            href={getTelUrl()}
          >
            <Phone aria-hidden="true" size={16} className="text-brand-primary" strokeWidth={1.5} />
            <span>
              <span className="font-bold text-brand-ink">{siteConfig.phone}</span>
              <span className="text-brand-muted"> · Call us</span>
            </span>
          </a>

          <div className="mt-4 grid grid-cols-2 gap-3">
            <Button
              href={getWhatsAppUrl()}
              variant="soft"
              className="w-full gap-2 px-3 text-xs sm:px-4 sm:text-sm"
              onClick={handleClose}
            >
              <WhatsAppIcon className="size-4 shrink-0" />
              WhatsApp
            </Button>
            <Button
              href="/contact#consultation"
              variant="primary"
              className="w-full px-3 text-xs sm:px-4 sm:text-sm"
              onClick={handleClose}
            >
              Consultation
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
