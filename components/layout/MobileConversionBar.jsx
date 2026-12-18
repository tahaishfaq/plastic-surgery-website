import { CalendarDays, Phone } from "lucide-react";
import { getTelUrl, getWhatsAppUrl } from "@/data/site";
import WhatsAppIcon from "@/components/ui/WhatsAppIcon";

const actions = [
  { label: "Call", href: getTelUrl(), icon: Phone },
  { label: "WhatsApp", href: getWhatsAppUrl(), Icon: WhatsAppIcon, isBrandIcon: true },
  { label: "Book", href: "/contact#consultation", icon: CalendarDays },
];

export default function MobileConversionBar() {
  return (
    <nav
      className="fixed inset-x-0 bottom-0 z-30 grid h-[72px] grid-cols-3 border-t border-brand-line bg-brand-white shadow-[0_-12px_30px_rgba(11,30,51,0.08)] lg:hidden"
      aria-label="Quick contact actions"
    >
      {actions.map((action) => {
        const LucideIcon = action.icon;
        const BrandIcon = action.Icon;

        return (
          <a
            className="flex min-h-11 flex-col items-center justify-center gap-1 text-xs font-bold text-brand-ink transition-colors hover:bg-brand-soft-blue hover:text-brand-primary-hover"
            href={action.href}
            key={action.label}
          >
            {BrandIcon ? (
              <BrandIcon className="size-[18px]" />
            ) : (
              <LucideIcon aria-hidden="true" size={18} />
            )}
            {action.label}
          </a>
        );
      })}
    </nav>
  );
}
