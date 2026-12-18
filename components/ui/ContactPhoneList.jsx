import { Phone } from "lucide-react";
import { contactPhones, getTelUrl, getWhatsAppUrl } from "@/data/site";
import WhatsAppIcon from "@/components/ui/WhatsAppIcon";

export function ContactPhoneList({
  className = "space-y-3",
  linkClassName = "transition-colors duration-200 hover:text-white",
  mutedClassName = "text-white/55",
  iconClassName = "mt-0.5 size-4 shrink-0 text-brand-primary",
  showWhatsAppLabel = true,
  showIcons = false,
}) {
  return (
    <ul className={className}>
      {contactPhones.map((phone) => (
        <li key={phone.id}>
          <a
            className={showIcons ? `inline-flex items-start gap-3 ${linkClassName}` : linkClassName}
            href={phone.isWhatsApp ? getWhatsAppUrl() : getTelUrl(phone)}
          >
            {showIcons ? (
              phone.isWhatsApp ? (
                <WhatsAppIcon className={iconClassName} />
              ) : (
                <Phone aria-hidden="true" className={iconClassName} strokeWidth={1.5} />
              )
            ) : null}
            <span>
              {phone.display}
              {phone.isWhatsApp && showWhatsAppLabel ? (
                <span className={mutedClassName}> · WhatsApp</span>
              ) : null}
            </span>
          </a>
        </li>
      ))}
    </ul>
  );
}
