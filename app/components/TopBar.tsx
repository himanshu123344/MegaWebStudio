import { Clock, Mail, Phone } from "lucide-react";
import WhatsAppIcon from "./WhatsAppIcon";
import type { SiteContent } from "@/lib/cms/docs/site";

/** Slim contact strip above the main header. Scrolls away; the navbar below stays sticky. */
export default function TopBar({
  phone,
  email,
  whatsapp,
  text,
}: {
  phone: string;
  email: string;
  whatsapp: string | null;
  text: SiteContent["topBar"];
}) {
  const tel = `tel:${phone.replace(/[^\d+]/g, "")}`;

  return (
    <div className="bg-slate-950 text-slate-300 text-[13px]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-10 flex items-center justify-between gap-4">
        <div className="flex items-center gap-5 min-w-0">
          {phone && (
            <a href={tel} className="flex items-center gap-1.5 hover:text-white transition whitespace-nowrap">
              <Phone className="w-3.5 h-3.5 text-violet-400" aria-hidden />
              {phone}
            </a>
          )}
          {email && (
            <a href={`mailto:${email}`} className="hidden sm:flex items-center gap-1.5 hover:text-white transition whitespace-nowrap">
              <Mail className="w-3.5 h-3.5 text-violet-400" aria-hidden />
              {email}
            </a>
          )}
          <span className="hidden lg:flex items-center gap-1.5 whitespace-nowrap">
            <Clock className="w-3.5 h-3.5 text-violet-400" aria-hidden />
            {text.hours}
          </span>
        </div>

        {whatsapp && (
          <a
            href={whatsapp}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-1.5 font-semibold text-[#25D366] hover:text-[#4ce685] transition whitespace-nowrap"
          >
            <WhatsAppIcon className="w-4 h-4" />
            <span className="hidden sm:inline">{text.whatsappLabel}</span>
            <span className="sm:hidden">WhatsApp</span>
          </a>
        )}
      </div>
    </div>
  );
}
