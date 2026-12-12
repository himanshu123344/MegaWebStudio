import WhatsAppIcon from "./WhatsAppIcon";

export default function WhatsAppButton({ href, raised = false }: { href: string; raised?: boolean }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with me on WhatsApp"
      className={`fixed ${raised ? "bottom-[5.5rem]" : "bottom-5"} right-5 z-40 w-14 h-14 rounded-full bg-[#25D366] text-white flex items-center justify-center shadow-xl shadow-emerald-900/30 hover:scale-105 transition`}
    >
      <WhatsAppIcon className="w-7 h-7" />
    </a>
  );
}
