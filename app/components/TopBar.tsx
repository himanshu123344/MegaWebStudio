import { Clock, Mail, MapPin, Phone } from "lucide-react";
import WhatsAppIcon from "./WhatsAppIcon";

/** Slim contact strip above the main header. Scrolls away; the navbar below stays sticky. */
export default function TopBar({
  phone,
  email,
  address,
  whatsapp,
}: {
  phone: string;
  email: string;
  address: string;
  whatsapp: string | null;
}) {
  const tel = `tel:${phone.replace(/[^\d+]/g, "")}`;
  const area = address.split(",").slice(0, 2).join(",").trim();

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
          {area && (
            <span className="hidden lg:flex items-center gap-1.5 whitespace-nowrap">
              <MapPin className="w-3.5 h-3.5 text-violet-400" aria-hidden />
              {area}
            </span>
          )}
          <span className="hidden xl:flex items-center gap-1.5 whitespace-nowrap">
            <Clock className="w-3.5 h-3.5 text-violet-400" aria-hidden />
            Mon–Sat, 10 AM – 7 PM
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
            <span className="hidden sm:inline">Chat on WhatsApp</span>
            <span className="sm:hidden">WhatsApp</span>
          </a>
        )}
      </div>
    </div>
  );
}
