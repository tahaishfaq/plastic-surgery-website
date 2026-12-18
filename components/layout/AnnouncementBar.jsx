import { Phone } from "lucide-react";
import { getMainBranch, getTelUrl, getWhatsAppUrl } from "@/data/site";
import WhatsAppIcon from "@/components/ui/WhatsAppIcon";

export default function AnnouncementBar() {
  return (
    <aside className="hidden border-b border-brand-line bg-brand-white text-sm text-brand-ink lg:block">
      <div className="mx-auto flex h-10 max-w-[1280px] items-center justify-between px-12">
        <p className="font-medium tracking-[0.01em]">
          International Patients Welcome <span className="mx-3 text-brand-muted">|</span> Virtual Consultations
          Available
        </p>
        <div className="flex items-center gap-5 text-xs font-bold uppercase tracking-[0.08em]">
          <a className="inline-flex items-center gap-2 transition-colors hover:text-brand-primary-hover" href={getTelUrl()}>
            <Phone aria-hidden="true" size={14} />
            Call
          </a>
          <a
            className="inline-flex items-center gap-2 transition-colors hover:text-brand-primary-hover"
            href={getWhatsAppUrl()}
          >
            <WhatsAppIcon className="size-3.5" />
            WhatsApp
          </a>
          <span className="text-brand-muted">
            {getMainBranch().place}, {getMainBranch().city}
          </span>
        </div>
      </div>
    </aside>
  );
}
